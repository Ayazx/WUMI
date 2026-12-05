/* Loaded before styles so the saved appearance is applied before first paint. */
(() => {
  const root = document.documentElement;
  root.setAttribute('data-wumi-js', '');
  const key = 'wumi-theme';
  const isTheme = (value) => value === 'dark' || value === 'light';
  function savedTheme() {
    try {
      const stored = localStorage.getItem(key);
      if (isTheme(stored)) return stored;
    } catch { /* Storage may be disabled. */ }
    try {
      const match = document.cookie.match(/(?:^|;\s*)wumi_site_theme=(light|dark)(?:;|$)/);
      return match ? match[1] : 'dark';
    } catch { return 'dark'; }
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#0b0d0e' : '#f2fafc';
  }
  function remember(theme) {
    if (!isTheme(theme)) return;
    apply(theme);
    try { localStorage.setItem(key, theme); } catch { /* The current tab still works. */ }
    try {
      const shared = location.hostname === 'wumihealth.com' || location.hostname.endsWith('.wumihealth.com');
      document.cookie = 'wumi_site_theme=' + theme + '; Path=/; Max-Age=31536000; SameSite=Lax' +
        (shared ? '; Domain=.wumihealth.com; Secure' : location.protocol === 'https:' ? '; Secure' : '');
    } catch { /* Cookies may be disabled. */ }
  }
  apply(savedTheme());
  // Text reveals (type-motion.js) start hidden only when motion is welcome. If that
  // script has not taken over shortly after load, the text is shown as authored.
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.setAttribute('data-tm', '');
    const release = () => { if (root.getAttribute('data-tm') === '') root.removeAttribute('data-tm'); };
    setTimeout(release, 2500);
    window.addEventListener('error', (event) => {
      if (/type-motion\.js/.test(event.target?.src || '')) release();
    }, true);
  }
  // Keep the existing theme handoff contract for previously shipped entry points.
  window.__wumiWriteThemeCookie = remember;
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(savedTheme());
  });
  // A page restored by Back keeps its old state, so pick up a theme chosen on the page just left.
  window.addEventListener('pageshow', (event) => { if (event.persisted) apply(savedTheme()); });
})();
