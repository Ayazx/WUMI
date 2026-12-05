// Runs the walkthrough intake function (a Deno edge function) under Node with its database and mail
// calls replaced, so its checks are tested without contacting Supabase or sending mail.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { transform } from 'esbuild';

const rows = [];
const mails = [];
const supabase = {
  from() {
    const filters = [];
    let head = false, inserted = null;
    const query = {
      select: (_columns, options) => { head = Boolean(options?.head); return query; },
      eq: (key, value) => { filters.push((row) => row[key] === value); return query; },
      gte: (key, value) => { filters.push((row) => row[key] >= value); return query; },
      limit: () => query,
      insert: (row) => { inserted = { id: 'row-' + (rows.length + 1), created_at: new Date().toISOString(), ...row }; rows.push(inserted); return query; },
      single: async () => ({ data: inserted, error: null }),
      then: (resolve) => { const hit = rows.filter((row) => filters.every((keep) => keep(row))); return resolve(head ? { count: hit.length } : { data: hit }); },
    };
    return query;
  },
};
const env = { SUPABASE_URL: 'https://db.example.invalid', SUPABASE_SERVICE_ROLE_KEY: 'k', RESEND_API_KEY: 'k', ADMIN_NOTIFY_EMAILS: 'team@example.invalid' };
globalThis.Deno = { env: { get: (key) => env[key] } };
globalThis.intake = { serve: (handler) => { globalThis.intake.handler = handler; }, createClient: () => supabase };
globalThis.fetch = async (_url, init) => { mails.push(JSON.parse(init.body)); return new Response('{}'); };

const source = fs.readFileSync(new URL('../supabase/functions/submit-demo-request/index.ts', import.meta.url), 'utf8')
  .replace(/^import .*$/gm, '');
const { code } = await transform('const { serve, createClient } = globalThis.intake;\n' + source, { loader: 'ts', format: 'esm' });
await import('data:text/javascript,' + encodeURIComponent(code));

const post = async (body) => {
  const response = await globalThis.intake.handler(new Request('https://fn.example.invalid/', {
    method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body),
  }));
  return { status: response.status, ...(await response.json()) };
};
const valid = { name: '  Dr <img src=x onerror=1>  ', email: 'Front.Desk@Clinic.example', org: 'Clinic\r\nBcc: x@y.example', notes: 'Show <b>consent</b> & "vault"' };

test('a valid request is stored trimmed, and nothing typed reaches the visitor receipt', async () => {
  const result = await post({ ...valid, phone: '123' });
  assert.equal(result.status, 200);
  assert.equal(result.ok, true);
  assert.equal(rows.length, 1);
  assert.deepEqual({ ...rows[0], id: 0, created_at: 0 }, {
    id: 0, created_at: 0, name: 'Dr <img src=x onerror=1>', email: 'front.desk@clinic.example', org: valid.org,
    notes: valid.notes, user_id: null, status: 'pending', source: 'website',
  });
  const [receipt, notice] = mails;
  assert.deepEqual(receipt.to, ['front.desk@clinic.example']);
  assert.doesNotMatch(receipt.html, /img|Clinic|consent/);
  assert.deepEqual(notice.to, ['team@example.invalid']);
  assert.doesNotMatch(notice.subject, /[\r\n]/);
  assert.match(notice.html, /Dr &lt;img src=x onerror=1&gt;/);
  assert.match(notice.html, /Show &lt;b&gt;consent&lt;\/b&gt; &amp; &quot;vault&quot;/);
  assert.doesNotMatch(notice.html, /<img|<b>/);
});

test('a second request from the same address within the hour is answered but not stored or mailed again', async () => {
  const result = await post({ ...valid, email: 'FRONT.DESK@clinic.example' });
  assert.equal(result.ok, true);
  assert.ok(result.request_id);
  assert.equal(rows.length, 1);
  assert.equal(mails.length, 2);
});

test('oversized bodies and invalid fields store nothing and send nothing', async () => {
  const other = { ...valid, email: 'other@clinic.example' };
  assert.equal((await post('x'.repeat(8193))).status, 413);
  for (const bad of ['not json', '[]', { ...other, name: 7 }, { ...other, name: ' ' }, { ...other, org: undefined },
    { ...other, notes: 'n'.repeat(1501) }, { ...other, name: 'n'.repeat(131) }, { ...other, email: 'a@b' },
    { ...other, email: 'a b@c.example' }, { ...other, email: '<a@c.example>' }]) {
    assert.equal((await post(bad)).status, 400, JSON.stringify(bad));
  }
  assert.equal(rows.length, 1);
  assert.equal(mails.length, 2);
});

test('the form stops accepting requests after twenty in ten minutes', async () => {
  for (let n = 0; n < 19; n++) rows.push({ id: 'fill-' + n, email: n + '@x.example', created_at: new Date().toISOString() });
  const result = await post({ ...valid, email: 'late@clinic.example' });
  assert.equal(result.status, 429);
  assert.equal(rows.length, 20);
});

test('control characters in an address are refused, and a failed receipt does not stop the team notice', async () => {
  rows.length = 0; mails.length = 0;
  assert.equal((await post({ ...valid, email: 'a\u001b[31m@clinic.example' })).status, 400);
  assert.equal((await post({ ...valid, email: 'a​@clinic.example' })).status, 400);
  assert.equal(rows.length, 0);
  const realFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async (url, init) => { if (calls++ === 0) throw new Error('timeout'); return realFetch(url, init); };
  try {
    const result = await post({ ...valid, email: 'timeout@clinic.example' });
    assert.equal(result.status, 200);
  } finally { globalThis.fetch = realFetch; }
  assert.deepEqual(mails.map((m) => m.to[0]), ['team@example.invalid']);
});

test('at the ceiling every address gets the same 429, including one that already wrote in', async () => {
  rows.length = 0; mails.length = 0;
  rows.push({ id: 'known', email: 'known@clinic.example', created_at: new Date().toISOString() });
  for (let n = 0; n < 19; n++) rows.push({ id: 'fill-' + n, email: n + '@x.example', created_at: new Date().toISOString() });
  assert.equal((await post({ ...valid, email: 'known@clinic.example' })).status, 429);
  assert.equal((await post({ ...valid, email: 'new@clinic.example' })).status, 429);
  assert.equal(rows.length, 20);
});
