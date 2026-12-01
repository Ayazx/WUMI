(() => {
  const root = document.querySelector('.wumi-root');
  if (!root) return;
  root.classList.add('w-ready');

  const header = root.querySelector('.w-top');
  let last = 0;
  addEventListener('scroll', () => {
    const y = scrollY;
    header?.classList.toggle('w-solid', y > 12);
    if (header) header.classList.toggle('w-hide', y > last + 6 && y > 160);
    if (Math.abs(y - last) > 6 || y < 160) last = y;
  }, { passive: true });

  const reveal = () => {
    const els = [...root.querySelectorAll('.w-reveal')];
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('w-in')); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('w-in'); io.unobserve(entry.target); }
    }), { threshold: .14, rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  };
  reveal();

  const render = (scopeRoot, statusId, countId) => {
    const rows = [...scopeRoot.querySelectorAll('.w-scope')];
    const granted = rows.filter((row) => row.classList.contains('w-granted')).length;
    rows.forEach((row) => {
      const on = row.classList.contains('w-granted');
      const state = row.querySelector('.w-state');
      if (state) state.textContent = on ? 'Granted' : 'Denied';
      row.setAttribute('aria-pressed', String(on));
    });
    const status = root.querySelector('#' + statusId);
    const count = countId ? root.querySelector('#' + countId) : null;
    if (status) status.textContent = granted === 0 ? 'all denied · denial always wins' : `${granted} scope${granted > 1 ? 's' : ''} granted · ledger appended`;
    if (count) count.textContent = `${granted} of ${rows.length} granted`;
  };

  // Event delegation survives Instatic canvas hydration and breakpoint remounts.
  root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const row = target?.closest('.w-scope');
    if (row && root.contains(row)) {
      row.classList.toggle('w-granted');
      row.classList.toggle('w-denied');
      const scopeRoot = row.closest('#heroScopes, #demoScopes');
      if (scopeRoot?.id === 'heroScopes') render(scopeRoot, 'heroStatus', null);
      if (scopeRoot?.id === 'demoScopes') render(scopeRoot, 'demoStatus', 'demoCount');
      return;
    }
    const deny = target?.closest('#heroDeny, #demoDeny');
    if (deny) {
      const scopeRoot = deny.id === 'heroDeny' ? root.querySelector('#heroScopes') : root.querySelector('#demoScopes');
      if (!scopeRoot) return;
      scopeRoot.querySelectorAll('.w-scope').forEach((item) => { item.classList.remove('w-granted'); item.classList.add('w-denied'); });
      render(scopeRoot, deny.id === 'heroDeny' ? 'heroStatus' : 'demoStatus', deny.id === 'demoDeny' ? 'demoCount' : null);
    }
  });
  root.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target instanceof Element ? event.target : null;
    const row = target?.closest('.w-scope');
    if (row) { event.preventDefault(); row.click(); }
  });
})();
