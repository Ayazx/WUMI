/* The fixture hashes were computed independently from the stored records. */
(() => {
  'use strict';
  const root = document.querySelector('[data-chain]');
  if (!root) return;
  const genesis = '0'.repeat(64);
  const expectedLength = 3;
  const expectedHead = 'bd61ccea725cbb0f23e11776d162ac64be976934e2198d486fa8dc557bd3bd5a';
  const fixture = [
    { sequence:1, time:'09:41:00', actor:'Sample clinic', scope:'Labs', event:'Read requested', previous:genesis, hash:'965708062a58e3d4e4bc9bf2106627796f12589c5a487d84b0ceaf2b1bad2651' },
    { sequence:2, time:'09:41:09', actor:'Sample patient', scope:'Labs', event:'Access granted', previous:'965708062a58e3d4e4bc9bf2106627796f12589c5a487d84b0ceaf2b1bad2651', hash:'709c1a7d24fee1ec2a5b18849564aa8fdaa4f3bae39fab3138d116116d9b640f' },
    { sequence:3, time:'09:41:14', actor:'Sample clinic', scope:'Labs', event:'Read permitted', previous:'709c1a7d24fee1ec2a5b18849564aa8fdaa4f3bae39fab3138d116116d9b640f', hash:'bd61ccea725cbb0f23e11776d162ac64be976934e2198d486fa8dc557bd3bd5a' }
  ];
  const list = root.querySelector('[data-chain-entries]');
  const status = root.querySelector('[data-chain-status]');
  const verify = root.querySelector('[data-chain-verify]');
  let records;
  let revision = 0;
  function element(tag, text, css) {
    const node = document.createElement(tag);
    if (css) node.className = css;
    node.textContent = text;
    return node;
  }
  function setSample(altered) {
    revision++;
    records = fixture.map(record => ({...record}));
    if (altered) records[1].event = 'Access denied';
    list.replaceChildren();
    for (const record of records) {
      const item = document.createElement('li');
      const details = document.createElement('details');
      const summary = element('summary', '', 'sp-entry-summary');
      const title = element('strong',record.event);
      title.append(element('span','','sp-proof'));
      summary.append(title,element('small',record.time+' · '+record.actor+' · '+record.scope));
      const digests = element('dl','','sp-entry-digests');
      digests.append(element('dt','Stored SHA-256 digest'),element('dd',record.hash),element('dt','Previous digest'),element('dd',record.previous));
      details.append(summary, digests);
      item.append(details);
      list.append(item);
    }
    status.textContent = altered ? 'The second entry has been edited. Ready to verify.' : 'Ready to verify.';
    delete status.dataset.result;
    verify.disabled = false;
  }
  async function checkChain(entries) {
    let previous = genesis;
    if (entries.length !== expectedLength) return { error:'Unexpected number of entries.', verified:0 };
    for (const [index, entry] of entries.entries()) {
      const label = 'Entry '+(index+1);
      if (entry.sequence !== index+1 || entry.previous !== previous) return { error:label+' has a broken chain link.', verified:index, mismatch:index };
      const payload = JSON.stringify([entry.sequence,entry.time,entry.actor,entry.scope,entry.event,entry.previous]);
      const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(payload));
      const actual = Array.from(new Uint8Array(bytes),value => value.toString(16).padStart(2,'0')).join('');
      if (entry.hash !== actual) return { error:label+' has a digest mismatch.', verified:index, mismatch:index };
      previous = actual;
    }
    return previous === expectedHead
      ? { error:'', verified:entries.length }
      : { error:'The final digest differs from the pinned head.', verified:entries.length-1, mismatch:entries.length-1 };
  }
  for (const input of root.querySelectorAll('input[name="chain-sample"]')) {
    input.addEventListener('change',() => { if (input.checked) setSample(input.value === 'altered'); });
  }
  verify.addEventListener('click',async () => {
    const version = revision;
    verify.disabled = true;
    delete status.dataset.result;
    if (!globalThis.crypto?.subtle) {
      status.textContent = 'Verification unavailable. Open this page on HTTPS or localhost.';
      verify.disabled = false;
      return;
    }
    status.textContent = 'Verifying digests…';
    try {
      const result = await checkChain(records);
      if (revision !== version) return;
      Array.from(list.children).forEach((item,index) => {
        const proof = item.querySelector('.sp-proof');
        if (index < result.verified) {
          item.dataset.proof = 'verified';
          proof.textContent = 'Verified';
        } else if (index === result.mismatch) {
          item.dataset.proof = 'mismatch';
          proof.textContent = 'Mismatch';
        }
      });
      status.dataset.result = result.error ? 'failed' : 'ok';
      status.textContent = result.error ? 'Verification failed. '+result.error : 'Verified. All 3 entries match the pinned chain.';
    } catch {
      if (revision === version) status.textContent = 'The browser could not complete verification.';
    } finally {
      if (revision === version) verify.disabled = false;
    }
  });
  setSample(root.querySelector('input[value="altered"]').checked);
})();
