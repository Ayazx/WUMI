/* Ordinary category-scoped access, demonstrated entirely in the current tab. */
(() => {
  'use strict';

  const scopes = [
    // Category names as the patient portal lists them. Each entry is one sample request.
    { name: 'Labs', record: 'Signed lab reports', actor: 'Sample clinic', type: 'Facility' },
    { name: 'Prescriptions', record: 'Prescription history', actor: 'Sample pharmacy', type: 'Facility' },
    { name: 'Encounters', record: 'Visit notes', actor: 'Sample specialist', type: 'Clinician' }
  ];
  const grantWindow = 7 * 24 * 60 * 60 * 1000;   // the portal offers 7, 30 or 90 days, or no expiry
  const clock = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const states = { pending: 'Pending', allow: 'Access granted', deny: 'Access denied', expired: 'Grant expired' };
  const basis = { pending: 'No active grant', allow: 'Consent', deny: 'Request declined', expired: 'Grant expired' };
  const paths = {
    shield: '<path d="m12 3-7 3v5c0 4.8 2.8 7.7 7 10 4.2-2.3 7-5.2 7-10V6z"/><path d="m8.7 11.8 2.2 2.2 4.4-4.7"/>',
    clinic: '<path d="M3 21h18M5 21V5h10v16m0-12h4v12M8 9h4m-2-2v4m-2 4h1m2 0h1m-4 3h1m2 0h1"/>',
    scope: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v5h4M9 12h6m-6 4h4"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/>',
    time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    allow: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.7 3 5.3-6"/>',
    deny: '<circle cx="12" cy="12" r="9"/><path d="m9.5 9.5 5 5m0-5-5 5"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    user: '<circle cx="12" cy="8" r="3.2"/><path d="M5 20a7 7 0 0 1 14 0"/>'
  };
  function icon(name) {
    return '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
  }
  function element(tag, name, text) {
    const node = document.createElement(tag);
    node.className = name;
    node.textContent = text;
    return node;
  }
  function mount(root) {
    if (root.hasAttribute('data-wc-mounted')) return;
    root.setAttribute('data-wc-mounted','');
    const grants = scopes.map(() => ({ decision: 'pending', expires: 0, requested: false }));
    let selected = 0;
    let eventCount = 0;
    root.classList.add('w-consent');
    root.innerHTML = [
      '<div class="wc-chrome"><div class="wc-identity"><img src="/assets/logo-mark.png" alt="" width="29" height="29"><span><b>WUMI</b><small>Patient portal</small></span></div><span class="wc-vault">'+icon('shield')+'Private Vault</span></div>',
      '<div class="wc-page-head"><h3>Consents &amp; Vault</h3><span class="wc-demo"><span>Interactive </span>sample</span></div>',
      '<section class="wc-request"><div class="wc-band"><h4 data-wc-heading>Pending consent request</h4><span class="wc-state" data-wc-state></span></div>',
      '<div class="wc-request-body"><div class="wc-grantee"><span class="wc-avatar" data-wc-grantee-icon></span><div><strong data-wc-actor></strong><small data-wc-grantee-type></small></div></div>',
      '<div class="wc-fields"><label class="wc-field"><span>Requested scope</span><span class="wc-select"><select aria-label="Requested scope, choose a sample request"></select>'+icon('down')+'</span></label>',
      '<div class="wc-field wc-level"><span>Access level</span><b>'+icon('eye')+'Read only</b></div></div>',
      '<div class="wc-meta"><span>'+icon('scope')+'<strong data-wc-title></strong></span><span>'+icon('time')+'7-day example grant</span></div>',
      '<div class="wc-actions"><button type="button" data-wc-deny>'+icon('deny')+'<span>Decline</span></button><button type="button" data-wc-allow>'+icon('allow')+'<span>Approve request</span></button></div></div></section>',
      '<section class="wc-log"><div class="wc-band"><h4>'+icon('eye')+'Who Viewed My Record</h4><button type="button" class="wc-read" data-wc-read><span class="wc-read-long">Try a provider read</span><span class="wc-read-short">Test read</span> '+icon('arrow')+'</button></div>',
      '<div data-wc-latest></div><details class="wc-history"><summary>Receipt history <span data-wc-count></span>'+icon('down')+'</summary>',
      '<div class="wc-history-scroll"><table><caption class="wc-sr">Sample access receipts, newest first</caption><thead><tr><th scope="col">Actor &amp; time</th><th scope="col">Action &amp; basis</th><th scope="col">Outcome</th></tr></thead><tbody data-wc-history></tbody></table></div></details></section>',
      '<span class="wc-sr" aria-live="polite" aria-atomic="true" data-wc-announce></span>'
    ].join('');
    // On Home the compact sample sits directly under the h1, so its headings read one level up.
    if (root.dataset.consentDemo === 'compact') root.querySelectorAll('h3,h4').forEach(h => h.setAttribute('aria-level', h.tagName === 'H3' ? '2' : '3'));
    const get = name => root.querySelector('[data-wc-'+name+']');
    const select = root.querySelector('select');
    scopes.forEach((scope, i) => select.add(new Option(scope.name, String(i))));

    function notify(action) {
      root.dispatchEvent(new CustomEvent('wumi:consent', {
        bubbles: true,
        detail: { action, decision: grants[selected].decision, scope: scopes[selected].name }
      }));
    }
    function outcome(event) {
      return element('span','wc-outcome wc-'+event.tone,event.result);
    }
    function log(action, result, tone, actor, basis, kind, receipt = true) {
      const event = { action, result, tone, actor, basis, time: clock.format(new Date()) };
      const row = element('div','wc-receipt','');
      const info = element('div','wc-receipt-info','');
      const eventIcon = element('span','wc-event-icon','');
      eventIcon.innerHTML = icon(kind === 'read' ? 'eye' : kind === 'request' ? 'clinic' : 'shield');
      info.append(element('strong','wc-event',action),element('small','wc-when',actor+' · '+event.time+(receipt ? '' : ' · no receipt')));
      row.append(eventIcon,info,outcome(event));
      if (eventCount) row.classList.add('wc-new');
      get('latest').replaceChildren(row);
      get('announce').textContent = [action,result,scopes[selected].name].join('. ')+'.';
      if (!receipt) return;

      const history = element('tr','','');
      const actorCell = element('td','','');
      actorCell.append(element('strong','',actor),element('small','',event.time));
      const actionCell = element('td','','');
      actionCell.append(element('strong','',action),element('small','',scopes[selected].name+' · '+basis));
      const verdict = element('td','','');
      verdict.append(outcome(event));
      history.append(actorCell,actionCell,verdict);
      get('history').prepend(history);
      eventCount++;
      get('count').textContent = '('+eventCount+')';
    }
    function update() {
      const scope = scopes[selected], grant = grants[selected];
      if (grant.decision === 'allow' && Date.now() >= grant.expires) {
        grant.decision = 'expired';
        log('Example grant expired','Expired','neutral','Sample system','Grant duration elapsed','decision',false);
        notify('decision');
      }
      get('title').textContent = scope.record;
      get('actor').textContent = scope.actor;
      get('grantee-type').textContent = scope.type+' request';
      get('grantee-icon').innerHTML = icon(scope.type === 'Facility' ? 'clinic' : 'user');
      get('heading').textContent = grant.decision === 'pending' ? 'Pending consent request' : grant.decision === 'allow' ? 'Active consent' : 'Consent request';
      get('state').textContent = states[grant.decision];
      get('state').dataset.decision = grant.decision;
      get('deny').querySelector('span').textContent = grant.decision === 'allow' ? 'Revoke' : 'Decline';
      get('deny').disabled = grant.decision === 'deny';
      get('allow').disabled = grant.decision === 'allow';
    }
    function showRequest() {
      update();
      if (!grants[selected].requested) {
        grants[selected].requested = true;
        log('Provider requested access','Requested','neutral',scopes[selected].actor,'Consent change','request');
      }
    }
    select.addEventListener('change', () => {
      selected = Number(select.value);
      showRequest();
      notify('scope');
    });
    get('allow').addEventListener('click', () => {
      const grant = grants[selected];
      grant.decision = 'allow';
      grant.expires = Date.now() + grantWindow;
      log('Patient approved this request','Allowed','positive','Sample patient','Consent change · read only, 7 days','decision');
      update();
      notify('decision');
    });
    get('deny').addEventListener('click', () => {
      const grant = grants[selected];
      const revoked = grant.decision === 'allow';
      grant.decision = 'deny';
      grant.expires = 0;
      log(revoked ? 'Patient revoked access' : 'Patient declined this request',revoked ? 'Revoked' : 'Declined','negative','Sample patient','Consent change','decision');
      update();
      notify('decision');
    });
    get('read').addEventListener('click', () => {
      update();
      const allowed = grants[selected].decision === 'allow';
      // A permitted read is a receipt. A refused attempt opens nothing, so the patient's list gains no row.
      if (allowed) log('Provider viewed '+scopes[selected].record.toLowerCase(),'Granted','positive',scopes[selected].actor,'Consent','read');
      else log('Provider read refused','Blocked','negative',scopes[selected].actor,basis[grants[selected].decision],'read',false);
      notify('read');
    });
    root.addEventListener('focusin',update);
    showRequest();
  }
  document.querySelectorAll('[data-consent-demo]').forEach(mount);
})();
