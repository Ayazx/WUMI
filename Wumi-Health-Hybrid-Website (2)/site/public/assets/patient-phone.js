// A local fixture of the Flutter AccessHistoryScreen. The sample never requests patient data.
(() => {
  const filters = [
    {label: 'All', icon: 'list'},
    {label: 'Views', icon: 'visibility'},
    {label: 'Changes', icon: 'edit'},
    {label: 'Emergency', icon: 'emergency'}
  ];
  const receipts = [
    {group: 'Views', icon: 'visibility', actor: 'Dr. Ayesha Khan (Doctor · City Clinic)', action: 'viewed your record', time: '14 Jun 2026, 3:09 PM'},
    {group: 'Changes', icon: 'add_circle', actor: 'Ali Noor (Lab technician · City Labs)', action: 'added to your record', time: '14 Jun 2026, 11:42 AM'},
    {group: 'Changes', icon: 'key', actor: 'Sara Malik (Patient)', action: 'changed who can access your record', time: '13 Jun 2026, 4:18 PM'},
    {group: 'Views', icon: 'visibility', actor: 'Dr. Ayesha Khan (Doctor · City Clinic)', action: 'viewed your record', time: '12 Jun 2026, 9:16 AM'}
  ];
  function icon(name) {
    return '<span class="pp-symbol" aria-hidden="true">' + name + '</span>';
  }
  function hydrate(host) {
    const controls = filters.map(f => '<button type="button" aria-pressed="' + (f.label === 'All') + '" data-pp-filter="' + f.label + '">' + icon(f.icon) + f.label + '</button>').join('');
    host.innerHTML = '<figure class="pp-exhibit"><div class="pp-rim"><div class="pp-display">' +
        '<div class="pp-appbar"><div class="pp-system" aria-hidden="true"><span>15:09</span><span class="pp-lens"></span><span>' + icon('signal_cellular_alt') + icon('wifi') + icon('battery_full') + '</span></div>' +
        '<h3>Access history</h3></div><div class="pp-filters" role="group" aria-label="Filter sample access history">' + controls + '</div>' +
        '<div class="pp-feed" tabindex="0" role="region" aria-label="Sample access receipts"></div><span class="pp-announcement" role="status"></span>' +
        '<div class="pp-system-end" aria-hidden="true"><i></i></div></div></div><figcaption>Patient app <span aria-hidden="true">·</span> In flight <span aria-hidden="true">·</span> Fictional access history</figcaption></figure>';
    const feed = host.querySelector('.pp-feed');
    const buttons = host.querySelectorAll('[data-pp-filter]');
    function select(label, announce) {
      const visible = receipts.filter(r => label === 'All' || label === r.group);
      for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.ppFilter === label));
      const rows = visible.map(r => '<li><div class="pp-tile">' + icon(r.icon) + '</div><div class="pp-receipt-copy"><p>' + r.actor + ' ' + r.action + '.</p><small>' + r.time + '</small></div></li>');
      feed.innerHTML = rows.length ? '<ul>' + rows.join('') + '</ul>' : '<div class="pp-empty">' + icon('filter_alt_off') + '<p>No access of this kind yet. Switch to All to see everything, or check back later.</p></div>';
      feed.scrollTop = 0;
      if (announce) host.querySelector('.pp-announcement').textContent = label + ', ' + visible.length + ' sample receipts.';
    }
    host.querySelector('.pp-filters').addEventListener('click', event => {
      const button = event.target.closest('[data-pp-filter]');
      if (button && button.getAttribute('aria-pressed') !== 'true') select(button.dataset.ppFilter, true);
    });
    select('All', false);
  }
  document.querySelectorAll('[data-patient-phone]').forEach(hydrate);
})();
