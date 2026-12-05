/* Standalone sample workspaces. Each mount owns its state and never persists it. */
(() => {
  'use strict';

  const views = [
    { id: 'encounter', label: 'Clinician encounter', icon: 'pulse', role: 'Doctor' },
    { id: 'consent', label: 'Consents & Vault', icon: 'shield', role: 'Patient' },
    { id: 'pharmacy', label: 'Pharmacy inbox', icon: 'pill', role: 'Pharmacist' }
  ];
  // Lucide stroke paths match the workstation navigation and telemetry modules.
  const paths = {
  "pulse": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>",
  "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"m9 12 2 2 4-4\"></path>",
  "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"></path><path d=\"m8.5 8.5 7 7\"></path>",
  "lock": "<circle cx=\"12\" cy=\"16\" r=\"1\"></circle><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"></rect><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"></path>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><polyline points=\"12 6 12 12 16.5 12\"></polyline>",
  "file": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"></path><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"></path><path d=\"M10 9H8\"></path><path d=\"M16 13H8\"></path><path d=\"M16 17H8\"></path>",
  "vial": "<path d=\"M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2\"></path><path d=\"M8.5 2h7\"></path><path d=\"M7 16h10\"></path>",
  "warn": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"M12 8v4\"></path><path d=\"M12 16h.01\"></path>",
  "reset": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path><path d=\"M3 3v5h5\"></path>",
  "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>",
  "arrow": "<path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path>",
  "check": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path>",
  "user": "<circle cx=\"12\" cy=\"8\" r=\"5\"></circle><path d=\"M20 21a8 8 0 0 0-16 0\"></path>",
  "overview": "<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"></rect><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"></rect><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"></rect><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"></rect>",
  "analytics": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"></path><path d=\"M18 17V9\"></path><path d=\"M13 17V5\"></path><path d=\"M8 17v-3\"></path>",
  "reception": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><polyline points=\"16 11 18 13 22 9\"></polyline>",
  "queue": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
  "schedule": "<path d=\"M8 2v4\"></path><path d=\"M16 2v4\"></path><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"></rect><path d=\"M3 10h18\"></path>",
  "worklist": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"M12 11h4\"></path><path d=\"M12 16h4\"></path><path d=\"M8 11h.01\"></path><path d=\"M8 16h.01\"></path>",
  "sessions": "<path d=\"M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16\"></path>",
  "offline": "<path d=\"M12 13v8\"></path><path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"></path><path d=\"m8 17 4-4 4 4\"></path>",
  "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"></path><path d=\"M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27\"></path>",
  "wind": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\"></path><path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\"></path><path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\"></path>",
  "temp": "<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"></path>",
  "template": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"></path><path d=\"M20 3v4\"></path><path d=\"M22 5h-4\"></path><path d=\"M4 17v2\"></path><path d=\"M5 18H3\"></path>",
  "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><polyline points=\"7 10 12 15 17 10\"></polyline><line x1=\"12\" x2=\"12\" y1=\"15\" y2=\"3\"></line>",
  "menu": "<line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line>",
  "chevron": "<path d=\"m7 15 5 5 5-5\"></path><path d=\"m7 9 5-5 5 5\"></path>",
  "qr": "<rect width=\"5\" height=\"5\" x=\"3\" y=\"3\" rx=\"1\"></rect><rect width=\"5\" height=\"5\" x=\"16\" y=\"3\" rx=\"1\"></rect><rect width=\"5\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"></rect><path d=\"M21 16h-3a2 2 0 0 0-2 2v3\"></path><path d=\"M21 21v.01\"></path><path d=\"M12 7v3a2 2 0 0 1-2 2H7\"></path><path d=\"M3 12h.01\"></path><path d=\"M12 3h.01\"></path><path d=\"M12 16v.01\"></path><path d=\"M16 12h1\"></path><path d=\"M21 12v.01\"></path><path d=\"M12 21v-1\"></path>",
  "receipt": "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"></path><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></path><path d=\"M12 17.5v-11\"></path>",
  "key": "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"></path><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"></circle>",
  "pin": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"></rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path>",
  "filter": "<path d=\"M3 6h18\"></path><path d=\"M7 12h10\"></path><path d=\"M10 18h4\"></path>"
};
  const brandMark = `<svg aria-hidden="true" width="25" height="25" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8972.53 8972.53" fill-rule="nonzero">
  <path d="M7343.43 1597.57C7343.43 1188.16 7675.33 856.259 8084.74 856.259C8494.16 856.259 8826.05 1188.16 8826.05 1597.57C8826.05 2006.99 8494.16 2338.88 8084.74 2338.88C7675.33 2338.88 7343.43 2006.99 7343.43 1597.57Z" fill="#073651"/>
  <path d="M207.698 5674.37C207.698 5674.37 42.3366 5690.66 18.4686 5397.31C-5.39944 5103.96-138.748 1874.08 3213.17 589.408C3213.17 589.408 4910.48 96.4162 6543.76 761.914C6543.76 761.914 7060.94 956.986 6948.61 1274.99C6869.81 1485.11 6475.82 1274.99 6475.82 1274.99C6475.82 1274.99 3358.75-194.789 1170.6 2744.26C1170.6 2744.26 445.866 3590.81 445.866 5397.31C445.866 5397.31 469.604 5674.37 207.698 5674.37Z" fill="#3db597"/>
  <path d="M8655 2790.02C8638.64 2790.61 8621.39 2793.35 8603.36 2798.44C8603.36 2798.44 8377.68 2827.5 8423.69 3008.09C8423.69 3008.09 8704.22 5148.5 7437.93 7035.38C6363.04 8463.17 5590.3 7579.17 5520.9 7487.07C5395.61 7345.02 5074.54 6882.28 5420.78 6511.92C5420.78 6511.92 6647.47 4850.6 6495.83 3850.73C6275.37 3053.47 5661.06 3256.99 5345.39 3471.59C5345.39 3471.59 5073.59 3694.51 4944.81 3967.26C4424.66 5033.89 4558.45 6081.68 4558.45 6081.68C4622.93 6948.39 4375.53 7035.39 4360.84 7069.08C4140.45 7322.48 2718.73 8566.31 2258.23 7544.73C1959.15 6938.04 2447.95 5061.63 2662.65 4612.95C2877.35 4164.26 3170.01 3609.13 2965.08 3471.59C2965.08 3471.59 2754.89 3228.68 2301.67 4135.11C1848.46 5041.54 1134.41 7085.57 1959.19 8130.67C2783.97 9175.78 4305.4 8058.31 4716.01 7421.2C4716.01 7421.2 5214.01 8483.51 6081.79 8419.32C6081.79 8419.32 8108.28 8549.61 8886.1 4850.61C8886.1 4850.61 9162.37 2771.81 8655 2790.02ZM5861.74 3727.96C5868.63 3728.19 5875.57 3728.74 5882.53 3729.6C6079.9 3815.79 5952.01 4405.27 5952.01 4405.27C5952.01 4405.27 5659.8 5352.46 5031.14 6107.94C5031.14 6107.94 5142.99 5236.43 5148.88 5082.9C5154.67 4931.78 5427.87 3713.36 5861.74 3727.96Z" fill="#3db597"/>
</svg>`;
  const icon = name => `<svg class="wd-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  const badge = (text, tone = 'neutral') => `<span class="wd-badge wd-${tone}">${text}</span>`;
  const action = (id, label, main = false, glyph = '') => `<button type="button" class="wd-action${main ? ' wd-primary' : ''}" data-wd-action="${id}">${glyph ? icon(glyph) : ''}${label}</button>`;
  const pair = (label, value) => `<div class="wd-pair"><span>${label}</span><strong>${value}</strong></div>`;
  const notice = (text, glyph = 'check') => `<p class="wd-result">${icon(glyph)} ${text}</p>`;
  const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const card = (title, body, {detail='', right='', compact=false, danger=false, id=''} = {}) => `
    <section class="wd-card${compact ? ' wd-compact' : ''}${danger ? ' wd-danger-card' : ''}"${id ? ` data-wd-section="${id}"` : ''}>
      <div class="wd-card-cap"><div><h4>${title}</h4>${detail ? `<p>${detail}</p>` : ''}</div>${right}</div>
      <div class="wd-card-body">${body}</div>
    </section>`;
  const baseline = () => ({
    grant: 'pending', reportOpen: false, encounter: 'draft', pharmacy: 'unclaimed',
    reason: 'Blood pressure follow-up', note: 'Review home readings and recent lab results.', events: []
  });
  const labels = {pending:'Pending', granted:'Access granted', denied:'Request declined', revoked:'Access revoked', expired:'Grant expired'};
  // Sample dates follow the visitor's calendar, so the 7-day grant never reads as already expired.
  const now = new Date(), two = (n) => String(n).padStart(2, '0');
  const today = now.getFullYear() + '-' + two(now.getMonth() + 1) + '-' + two(now.getDate());
  const expiry = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7).toLocaleDateString('en-GB', {day:'numeric', month:'short'});
  const vitalReadings = [
    ['Blood pressure','124/79','mmHg','pulse'], ['Heart rate','72','beats/min','heart'],
    ['SpO₂','99','%','wind'], ['Temperature','—','','temp']
  ];

  function recordHeader(s) {
    const granted = s.grant === 'granted';
    return `<div class="wd-record">
      <div class="wd-record-top">
        <div class="wd-patient"><span class="wd-avatar" aria-hidden="true">AM</span><div><h3>Ayla Mir</h3>
          <p><b>WMH-4KD0184</b><span>·</span>Female<span>·</span>born 1984-04-12</p></div></div>
        <div class="wd-actions">${action('see-access','Consent &amp; Access',false,'shield')}${action('download','Download record',false,'download')}</div>
      </div>
      <div class="wd-allergies"><span class="wd-label">Allergy alert</span>${badge('House dust mite','danger')}${badge('Penicillin','danger')}</div>
      <div class="wd-posture"><span>consent posture: <b>private</b></span><i>·</i><span>encounters <em>granted</em></span><i>·</i>
        <span>labs <em class="${granted ? '' : 'wd-muted'}">${granted ? 'granted' : 'not granted'}</em></span><i>·</i><span>prescriptions <em>granted</em></span></div>
    </div>`;
  }

  function vitals() {
    return `<div class="wd-telemetry"><h4 class="wd-label">Vitals telemetry</h4><div class="wd-vitals">${vitalReadings.map(([label, value, unit, glyph]) => `
      <div class="wd-vital"><div class="wd-vital-head"><span class="wd-label">${label}</span>${icon(glyph)}</div>
        <p><b>${value}</b> <small>${unit}</small></p>
        <span class="wd-count">${unit ? '1 reading' : 'No readings yet'}</span>
        <time>${unit ? today + ' 09:45' : '—'}</time></div>`).join('')}</div></div>`;
  }

  const soapTemplates = {
    urti: ['URTI / Viral Fever','S: Describe respiratory symptoms and duration.\nO: Record observations.\nA: Document assessment.\nP: Record the follow-up plan.'],
    htn: ['Hypertension Follow-up','S: Review home blood pressure readings.\nO: Record seated blood pressure.\nA: Document assessment.\nP: Record the agreed follow-up.'],
    t2dm: ['Type 2 Diabetes Review','S: Review symptoms and glucose log.\nO: Record current observations.\nA: Document assessment.\nP: Record the agreed follow-up.']
  };

  function encounter(s) {
    let visit;
    if (s.encounter === 'draft') {
      visit = `<label class="wd-input-label">Reason for visit<input data-wd-field="reason" maxlength="80" value="${escape(s.reason)}"></label>
        <div class="wd-soap"><span class="wd-label">${icon('template')} SOAP templates</span>
          ${Object.entries(soapTemplates).map(([id,[label]]) => `<button type="button" data-wd-template="${id}">${label}</button>`).join('')}</div>
        <label class="wd-input-label">Clinical note<textarea data-wd-field="note" maxlength="400" rows="2">${escape(s.note)}</textarea></label>
        ${action('review','Save encounter',true)}`;
    } else if (s.encounter === 'review') {
      visit = `${pair('Reason',escape(s.reason) || '—')}${pair('Clinical note',escape(s.note) || '—')}
        <p class="wd-small">Signing closes this visit. Later updates use an addendum.</p>
        <div class="wd-actions">${action('sign','Sign and close encounter',true)}${action('back','Back to draft')}</div>`;
    } else {
      visit = `${notice('Encounter signed and closed.')}${pair('Visit summary',escape(s.note) || '—')}
        <p class="wd-small">In the product, signing also closes this chart to the clinician. The note stays under Visit summary.</p>`;
    }
    let lab = `<p>labs not granted. Prior lab reports stay closed until the patient approves the request.</p>${action('see-access','View patient’s access controls')}`;
    if (s.grant === 'granted') {
      lab = s.reportOpen ? `${notice('Signed report opened')}<p>Complete blood count · North Clinic laboratory</p><p class="wd-small">The patient can review this read in access history.</p>`
        : `<p>labs granted, read only, until ${expiry}.</p>${action('read','Open signed report')}`;
    }
    const progress = s.encounter === 'signed' ? 'Signed &amp; closed' : 'In progress';
    const list = entries => `<ul class="wd-list">${entries.map(x=>`<li>${x}</li>`).join('')}</ul>`;
    return `${recordHeader(s)}${vitals()}<div class="wd-visit-grid">
      <div>${card(s.encounter === 'signed' ? 'Visit summary' : 'Continue open visit',visit,{compact:true,right:`<span class="wd-progress">● ${progress}</span>`,id:'visit'})}
        ${card('Recent results',lab,{compact:true,id:'reports'})}</div>
      <div>${card('Active problems · 2',list(['Essential (primary) hypertension','Seasonal allergic rhinitis']),{compact:true})}
        ${card('Allergies · 2',list(['House dust mite','Penicillin']),{compact:true,danger:true})}
        ${card('Current medications · 2',list(['Amlodipine tablet','Clarithromycin tablet']),{compact:true})}</div>
    </div>`;
  }

  function consents(s) {
    const active = s.grant === 'granted';
    const request = `<div class="wd-request-person"><div><strong>North Clinic</strong><p>Requested scope: Labs</p></div>
      ${badge(labels[s.grant],active ? 'success' : s.grant === 'pending' ? 'accent' : 'neutral')}</div>
      ${pair('Access level','Read only')}${pair(active ? 'Expires' : s.grant === 'expired' ? 'Expired on' : 'Expires in',active || s.grant === 'expired' ? expiry : '7 days')}
      ${s.grant === 'pending' ? `<div class="wd-actions">${action('deny','Decline')}${action('allow','Approve request',true)}</div>` : active ? action('revoke','Revoke') : ''}`;
    const vault = `<div class="wd-box-pair"><div class="wd-box"><span class="wd-label">Vault PIN status</span><strong>${icon('pin')} PIN configured</strong></div>
      <div class="wd-box"><span class="wd-label">Protected items</span><b>1</b></div></div><p class="wd-small">Vaulted entries appear as “Protected record” in timelines and stay hidden from routine provider reads.</p>`;
    const posture = `<div class="wd-box wd-lockbox">${icon('lock')}<div><strong>Private by default</strong><p>Only explicitly consented facilities or providers can read your history.</p></div></div>`;
    const events = s.events.length ? `<ol class="wd-events">${s.events.map(([glyph,label,category])=>`<li>${icon(glyph)}<span>${label}</span><small>${category}</small></li>`).join('')}</ol>`
      : `<p class="wd-small">Whenever a clinician or facility views or updates your record, a receipt appears here.</p>`;
    return `<div class="wd-pagetitle"><span class="wd-label">Patient sovereignty</span><h3>Consents &amp; Vault</h3><p>Manage who can access your record and review the items protected by your Privacy Vault.</p></div>
      <div class="wd-two-up">${card('Global record sharing posture',posture,{detail:'Switching between Private and Open requires your account password.'})}
      ${card('Privacy Vault posture',vault,{detail:'Sensitive items remain hidden even from consented providers until you explicitly unlock them.'})}</div>
      ${card(s.grant === 'pending' ? 'Pending consent requests' : active ? 'Active consents' : 'Consent request',request,{detail:s.grant === 'pending' ? '1 facility request awaiting approval.' : 'Facility permissions for your record.',id:'requests'})}
      ${card('Who Viewed My Record',events,{detail:'Access receipts',id:'history'})}`;
  }

  function pharmacy(s) {
    const claimed = s.pharmacy !== 'unclaimed', held = s.pharmacy === 'held';
    const metrics = [['Waiting (unclaimed)',claimed ? 0 : 1,'Medication masked until claimed','warn'],['Claimed & ready',0,'Ready for safety-checked dispense','success'],
      ['Safety holds',claimed ? 1 : 0,'Contraindicated or check failed','danger'],['Total in inbox',1,'Routed prescriptions','neutral']];
    const stats = `<div class="wd-rx-metrics">${metrics.map(([label,n,desc,tone])=>`<div class="wd-rx-stat wd-stripe-${tone}"><strong>${label}</strong><b>${n}</b><p>${desc}</p></div>`).join('')}</div>`;
    const alert = !claimed ? '' : `<div class="wd-alert">${icon('warn')}<div><b class="wd-label">Clinical safety posture · Active hard-stop holds</b>
      <p>Dispensing blocked. The sample record also lists clarithromycin. This combination requires prescriber review.</p></div>${badge('1 hard-stop','danger')}</div>`;
    const med = claimed ? `${icon('pill')} <strong>Simvastatin 20 mg tablet</strong>` : `${icon('lock')} <span>Medication masked</span>`;
    const rowAction = !claimed ? action('claim','Accept',true,'check') : held ? notice('Prescription placed on hold.') : `<div class="wd-actions">${badge('Blocked — contact prescriber','danger')}${action('hold','Hold',false,'warn')}</div>`;
    const table = `<table class="wd-table"><thead><tr>${['Patient','Medication & category','Priority','Status','Action'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead>
      <tbody><tr><td data-col="Patient">WMH-4KD0184</td><td data-col="Medication & category"><div class="wd-med">${med}</div><small>Cardiovascular</small></td>
      <td data-col="Priority">${badge('Routine')}</td><td data-col="Status">${badge(claimed ? 'Claimed' : 'Active',claimed ? 'warn' : 'neutral')}</td><td data-col="Action">${rowAction}</td></tr></tbody></table>`;
    return `<div class="wd-pagetitle"><span class="wd-label">Dispensary · Clinical pharmacy</span><h3>Pharmacy inbox</h3><p>${claimed ? '0' : '1'} waiting to be claimed · 1 in the inbox</p></div>
      ${stats}${alert}${card('Prescription queue',table,{detail:'Medication names remain masked until claimed. Claimed prescriptions undergo a clinical safety check before dispensing.',id:'queue'})}`;
  }

  const staffNav = [
    ['overview','Overview'],['analytics','Analytics'],['reception','Reception'],['queue','Queue'],
    ['schedule','Schedule'],['worklist','Worklist'],['sessions','Sessions'],['offline','Offline queue']
  ];
  const patientNav = [
    ['group','Health'],['pulse','Health Insights'],['qr','Health Card & QR'],['file','Medical Timeline'],['vial','Lab Reports'],['pill','Medications & Info'],
    ['group','Care & billing'],['schedule','Appointments'],['receipt','Invoices & Receipts'],
    ['group','Privacy & account'],['shield','Consents & Vault','requests'],['eye','Who Viewed My Record','history']
  ];
  const drugNav = [staffNav[0],staffNav[1],['pill','Pharmacy','queue'],staffNav[6],staffNav[7]];
  const themeNames = {light:'Clinic Paper', dark:'Lagoon Ink', sky:'Sky Clinical'};

  function navigation(view) {
    const entries = view === 'encounter' ? staffNav : view === 'consent' ? patientNav : drugNav;
    return entries.map(([glyph,label,target]) => {
      if (glyph === 'group') return `<li class="wd-nav-group">${label}</li>`;
      const current = (view === 'pharmacy' && label === 'Pharmacy') || (view === 'consent' && glyph === 'shield');
      const content = `${icon(glyph)}<span>${label}</span>`;
      return `<li class="${current ? 'wd-nav-current' : ''}">${target ? `<button type="button" data-wd-to="${target}">${content}</button>` : `<span>${content}</span>`}</li>`;
    }).join('');
  }
  function sidebar(view, theme) {
    const portal = view === 'consent';
    const mark = `<span class="wd-brand"><span class="wd-mark">${brandMark}</span><span><b>WUMI</b><small>${portal ? 'Patient Portal' : 'Health OS'}</small></span></span>`;
    const options = Object.entries(themeNames).map(([id,label])=>`<option value="${id}"${theme === id ? ' selected' : ''}>${label}</option>`).join('');
    return `<div class="wd-nav-brand">${mark}</div><details class="wd-nav-mobile"><summary>${mark}<span>${icon('menu')} Menu</span></summary>
      <ul class="wd-nav-list">${navigation(view)}</ul></details>
      <ul class="wd-nav-list wd-nav-desktop">${navigation(view)}</ul><div class="wd-theme-control"><span aria-hidden="true"></span><select aria-label="Workspace color theme" data-wd-theme-select>${options}</select></div>`;
  }
  function rolebar(view) {
    if (view === 'consent') return `<div><i></i><b>Ayla Mir</b><span>·</span>${badge('WMH-4KD0184')}</div><span class="wd-private">${icon('shield')} Private vault</span>`;
    return `<div><i></i><b>Facility: ${view === 'pharmacy' ? 'North Pharmacy' : 'North Clinic'}</b><span>·</span>${badge(view === 'pharmacy' ? 'Pharmacist' : 'Doctor')}</div>
      <span class="wd-shell-clock">${icon('clock')} 10:00</span>`;
  }

  function mount(root, index) {
    if (root.hasAttribute('data-wd-mounted')) return;
    root.setAttribute('data-wd-mounted','');
    const prefix = `wumi-demo-${index}`;
    let view = views.some(v => v.id === root.dataset.productDemo) ? root.dataset.productDemo : 'encounter';
    let state = baseline();
    const hostTheme = () => document.documentElement.dataset.theme === 'dark' ? 'dark' : (view === 'pharmacy' ? 'sky' : 'light');
    let customTheme = '';
    root.innerHTML = `
      <div class="wd-demo">
        <div class="wd-demo-bar"><div class="wd-tablist" role="tablist" aria-label="Explore product workspaces">
          ${views.map(v=>`<button type="button" id="${prefix}-${v.id}" role="tab" data-wd-view="${v.id}" aria-controls="${prefix}-screen">${icon(v.icon)}<span>${v.label}</span></button>`).join('')}
        </div><span class="wd-example">Fictional demo</span></div>
        <div class="wd-workstation"><aside class="wd-rail" aria-label="Workspace navigation"></aside>
          <div class="wd-workspace"><div class="wd-role"></div>
          <div id="${prefix}-screen" class="wd-screen" role="tabpanel" tabindex="0"></div></div>
        </div>
        <div class="wd-foot"><span>${icon('lock')} Sample data stays in this page.</span><div class="wd-actions">
          <button type="button" data-wd-action="expire" hidden>Advance demo 7 days</button>
          <button type="button" data-wd-action="reset">${icon('reset')} Reset demo</button></div>
        </div><div class="wd-sr" aria-live="polite" aria-atomic="true"></div>
      </div>`;
    const screen = root.querySelector('.wd-screen');
    const tabs = Array.from(root.querySelectorAll('[data-wd-view]'));
    const live = root.querySelector('.wd-sr');
    function render() {
      tabs.forEach(tab => {
        const selected = tab.dataset.wdView === view;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      screen.setAttribute('aria-labelledby',`${prefix}-${view}`);
      const theme = customTheme || hostTheme();
      root.querySelector('.wd-demo').dataset.wdTheme = theme;
      root.querySelector('.wd-rail').innerHTML = sidebar(view,theme);
      root.querySelector('.wd-role').innerHTML = rolebar(view);
      screen.innerHTML = {encounter,consent:consents,pharmacy}[view](state);
      root.querySelector('[data-wd-action=expire]').hidden = view !== 'consent' || state.grant !== 'granted';
    }
    function select(next, focus = false) {
      view = next;
      render();
      if (focus) tabs.find(tab => tab.dataset.wdView === next).focus();
    }
    function log(kind, label, category) {
      state.events.unshift([kind, label, category]);
    }
    // Follow the site palette until the visitor chooses a workstation theme.
    new MutationObserver(() => {
      customTheme = '';
      const theme = hostTheme();
      root.querySelector('.wd-demo').dataset.wdTheme = theme;
      root.querySelector('[data-wd-theme-select]').value = theme;
    }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    root.addEventListener('change', event => {
      if (!event.target.matches('[data-wd-theme-select]')) return;
      customTheme = event.target.value;
      root.querySelector('.wd-demo').dataset.wdTheme = customTheme;
    });
    root.addEventListener('input', event => {
      const field = event.target.dataset.wdField;
      if (field === 'reason' || field === 'note') state[field] = event.target.value;
    });
    root.addEventListener('keydown', event => {
      const tab = event.target.closest('[data-wd-view]');
      if (!tab) return;
      const i = tabs.indexOf(tab);
      const indexByKey = {
        ArrowRight: (i + 1) % tabs.length,
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!(event.key in indexByKey)) return;
      event.preventDefault();
      select(views[indexByKey[event.key]].id, true);
    });
    root.addEventListener('click', event => {
      const tab = event.target.closest('[data-wd-view]');
      if (tab) {
        select(tab.dataset.wdView);
        return;
      }
      const template = event.target.closest('[data-wd-template]');
      if (template) {
        const [title,note] = soapTemplates[template.dataset.wdTemplate];
        state.reason = title;
        state.note = note;
        screen.querySelector('[data-wd-field="reason"]').value = title;
        screen.querySelector('[data-wd-field="note"]').value = note;
        live.textContent = title + ' draft inserted. Review and edit before signing.';
        return;
      }
      const jump = event.target.closest('[data-wd-to]');
      if (jump) {
        const target = screen.querySelector(`[data-wd-section="${jump.dataset.wdTo}"]`);
        if (target) {
          target.tabIndex = -1;
          target.focus({preventScroll:true});
          target.scrollIntoView({block:'nearest'});
        }
        return;
      }
      const button = event.target.closest('[data-wd-action]');
      if (!button) return;
      let message = '';
      switch (button.dataset.wdAction) {
        case 'download': {
          const summary = ['WUMI | Fictional record', 'Ayla Mir | WMH-4KD0184', 'Allergies: House dust mite, Penicillin',
            'Blood pressure 124/79 mmHg | Heart rate 72 bpm | SpO₂ 99%', 'Reason: ' + state.reason, 'Note: ' + state.note,
            'Visit status: ' + state.encounter].join('\n');
          const url = URL.createObjectURL(new Blob([summary],{type:'text/plain;charset=utf-8'}));
          const file = document.createElement('a');
          file.href = url;
          file.download = 'wumi-fictional-visit.txt';
          file.click();
          setTimeout(() => URL.revokeObjectURL(url),1000);
          live.textContent = 'Fictional visit summary downloaded.';
          return;
        }
        case 'reset':
          state = baseline();
          render();
          live.textContent = 'Sample workspaces reset.';
          return;
        case 'see-access':
          select('consent', true);
          return;
        case 'review':
          state.encounter = 'review';
          message = 'Visit summary ready to sign.';
          break;
        case 'back':
          state.encounter = 'draft';
          message = 'Draft encounter reopened.';
          break;
        case 'sign':
          state.encounter = 'signed';
          message = 'Sample visit signed and closed.';
          break;
        case 'allow':
          state.grant = 'granted';
          log('shield', 'North Clinic · Labs request approved', 'Consent change');
          message = 'Lab access granted for seven sample days.';
          break;
        case 'deny':
          state.grant = 'denied';
          log('shield', 'North Clinic · Labs request declined', 'Consent change');
          message = 'Lab request declined.';
          break;
        case 'revoke':
          state.grant = 'revoked';
          state.reportOpen = false;
          log('lock', 'North Clinic · Labs consent revoked', 'Consent change');
          message = 'Lab access revoked.';
          break;
        case 'expire':
          if (state.grant !== 'granted') return;
          state.grant = 'expired';
          state.reportOpen = false;
          message = 'Demo time advanced. The grant expired and the report is closed.';
          break;
        case 'read':
          if (state.grant !== 'granted') return;
          state.reportOpen = true;
          log('eye', 'North Clinic · Viewed signed lab report', 'Viewed · Consent');
          message = 'Signed report opened. Read recorded in the patient’s access history.';
          break;
        case 'claim':
          state.pharmacy = 'claimed';
          message = 'Prescription claimed. A safety finding blocks dispensing.';
          break;
        case 'hold':
          state.pharmacy = 'held';
          message = 'Prescription placed on hold. The prescriber is notified.';
          break;
        default:
          return;
      }
      render();
      screen.focus({preventScroll: true});
      live.textContent = message;
    });
    render();
  }
  const init = () => document.querySelectorAll('[data-product-demo]').forEach(mount);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once: true});
  } else {
    init();
  }
})();
