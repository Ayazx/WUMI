(() => {
  const header = document.querySelector('[data-wumi-header]');
  const footer = document.querySelector('[data-wumi-footer]');
  if (!header) return;

  // Built pages and the local Vite server embed the shared HTML. This fallback
  // also supports an HTTP server serving the source public/ directory directly.
  async function fillIfEmpty(element, name) {
    if (!element || element.firstElementChild) return;
    const response = await fetch('/assets/shell-' + name + '.html');
    if (response.ok) element.innerHTML = await response.text();
  }

  async function initialize() {
    await fillIfEmpty(header, 'header');
    const navigation = header.querySelector('.wumi-pages');
    const toggle = header.querySelector('.wumi-menu-toggle');
    const theme = header.querySelector('.wumi-theme');
    if (!navigation || !toggle || !theme) return;
    const root = document.documentElement;
    const compact = window.matchMedia('(max-width:760px)');
    // Only the last path segment is read, so the same script works at the site root,
    // under a sub-path and from the portable (relative-link) build.
    const last = location.pathname.replace(/\/(index\.html)?$/, '').split('/').pop().replace(/\.html$/, '');
    const route = ['security', 'about', 'contact', 'request-demo'].includes(last) ? '/' + last : '/';
    const isHome = route === '/';
    const product = isHome && document.getElementById('product');
    let productVisible = false;

    function markLinks() {
      const page = isHome ? (location.hash === '#product' || productVisible ? 'product' : '') : route.slice(1);
      header.querySelectorAll('[data-page]').forEach((a) => {
        if (a.dataset.page === page) a.setAttribute('aria-current', isHome ? 'location' : 'page');
        else a.removeAttribute('aria-current');
      });
    }
    function syncTheme() {
      const label = root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
      theme.setAttribute('aria-label', label);
      theme.title = label;
    }
    function setMenu(open, focusToggle = false) {
      header.toggleAttribute('data-menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      if (focusToggle && compact.matches) toggle.focus();
    }
    function syncSize() {
      const hiddenLinkFocused = !header.hasAttribute('data-menu-open') && navigation.contains(document.activeElement);
      toggle.hidden = !compact.matches;
      setMenu(false, hiddenLinkFocused);
    }

    header.setAttribute('data-shell-ready', '');
    theme.hidden = false;
    markLinks();
    syncSize();
    syncTheme();
    if (product && window.IntersectionObserver) {
      const observer = new IntersectionObserver(([entry]) => {
        productVisible = entry.isIntersecting;
        markLinks();
      }, {rootMargin:'-15% 0px -45% 0px'});
      observer.observe(product);
    }
    // One lime action per viewport (Wumi Preview Offline): the header button is an
    // outline while the page's own primary action is on screen. The product demo redraws
    // its buttons, so the whole demo counts while any of it is in view.
    const request = header.querySelector('.wumi-request');
    const primary = [...document.querySelectorAll('[data-primary-cta], [data-product-demo]')];
    if (request && primary.length && window.IntersectionObserver) {
      const shown = new Set();
      const quiet = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) shown.add(entry.target);
          else shown.delete(entry.target);
        }
        request.toggleAttribute('data-quiet', shown.size > 0);
      }, {rootMargin:'-' + header.offsetHeight + 'px 0px 0px 0px'});
      primary.forEach((element) => quiet.observe(element));
    }
    toggle.addEventListener('click', () => {
      const open = !header.hasAttribute('data-menu-open');
      setMenu(open);
      if (open) navigation.querySelector('a').focus();
    });
    navigation.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link) return;
      setMenu(false);
      if (compact.matches && isHome && link.dataset.page === 'product') {
        if (product) {
          product.tabIndex = -1;
          product.focus({preventScroll:true});
        }
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.hasAttribute('data-menu-open')) {
        setMenu(false, true);
      }
    });
    document.addEventListener('pointerdown', (event) => {
      if (!header.contains(event.target)) setMenu(false);
    });
    header.addEventListener('focusout', (event) => {
      if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
    });
    theme.addEventListener('click', () => {
      const next = root.dataset.theme === 'light' ? 'dark' : 'light';
      if (window.__wumiWriteThemeCookie) window.__wumiWriteThemeCookie(next);
      else root.dataset.theme = next;
    });
    new MutationObserver(syncTheme).observe(root, {attributes:true, attributeFilter:['data-theme']});
    window.addEventListener('hashchange', markLinks);
    compact.addEventListener('change', syncSize);
  }
  initialize().catch(() => { /* Embedded links remain available. */ });
  fillIfEmpty(footer, 'footer').catch(() => {});
})();
