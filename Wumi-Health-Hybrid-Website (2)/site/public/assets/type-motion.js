/* Wumi type in motion — ported from Wumi Preview Offline (assets/wumi.js):
   heroEnter() word rise, the [data-masklines] line masks, the .wipe row and .rise reveals,
   the thesis phrase roller and the ledger-verb marquee. Native scrolling is kept;
   nothing here needs GSAP or Lenis.

   Markup contract
     [data-entry]      page-entry group: its [data-words] heading rises word by word,
                       then each [data-rise] follows. Two Offline tunings are kept:
                       data-entry="hero" is index.html heroEnter() (35 ms a word, followers
                       at 180 ms + 70 ms steps); plain data-entry is the secondary pages'
                       .te reveal (45 ms a word, followers in 90 ms steps).
     [data-masklines]  heading revealed line by line (authored <br> = one mask each).
     [data-wipe]       a row wiped in from the left (Offline .wipe-row).
     [data-rise]       outside an entry group: fades up 2 px when it enters the viewport.
     [data-roller]     rolling phrase; data-phrases is a JSON array.
     [data-marquee]    drag / fling / scroll-velocity marquee around one <ul class="mq-run">. */
(() => {
  const root = document.documentElement;
  // theme.js sets data-tm before first paint when motion is welcome. If its failsafe
  // already removed the attribute, the text is visible and stays put.
  const live = root.hasAttribute('data-tm');
  const all = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const tidy = (text) => text.replace(/\s+/g, ' ').trim();
  const EXPO = 'cubic-bezier(0.22,1,0.36,1)';

  /* ---------- splitting ---------- */
  function splitLines(heading) {
    if (heading.querySelector('.rv-line')) return;
    heading.innerHTML = heading.innerHTML.split(/<br\s*\/?>/i).map((line, index) =>
      '<span class="rv-line" style="--tm-delay:' + index * 90 + 'ms"><span>' + line.trim() + '</span></span>').join(' ');
  }

  // Each word gets its own mask. The whole phrase is exposed once, on the heading.
  function splitWords(heading, step) {
    // An authored line break is a space when the phrase is read aloud.
    const phrase = heading.cloneNode(true);
    phrase.querySelectorAll('br').forEach(br => br.replaceWith(' '));
    heading.setAttribute('aria-label', tidy(phrase.textContent));
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) if (walker.currentNode.nodeValue.trim()) texts.push(walker.currentNode);
    let count = 0;
    for (const node of texts) {
      const piece = document.createDocumentFragment();
      const lead = /^\s/.test(node.nodeValue), trail = /\s$/.test(node.nodeValue);
      if (lead) piece.append(' ');
      tidy(node.nodeValue).split(' ').forEach((word, index) => {
        if (index) piece.append(' ');
        const mask = document.createElement('span');
        mask.className = 'rv-w';
        mask.setAttribute('aria-hidden', 'true');
        const inner = document.createElement('span');
        inner.textContent = word;
        inner.style.setProperty('--tm-delay', count++ * step + 'ms');
        mask.append(inner);
        piece.append(mask);
      });
      if (trail) piece.append(' ');
      node.replaceWith(piece);
    }
    return count;
  }

  const settle = (element, after) => setTimeout(() => element.classList.add('rv-done'), after);

  /* ---------- page entry (Offline heroEnter) ---------- */
  for (const group of all('[data-entry]')) {
    const tuning = group.dataset.entry === 'hero' ? { word: 35, first: 180, step: 70 } : { word: 45, first: 90, step: 90 };
    const heading = group.querySelector('[data-words]');
    const words = heading ? splitWords(heading, tuning.word) : 0;
    const followers = all('[data-rise]', group);
    followers.forEach((element, index) => {
      element.classList.add('rise');
      element.style.setProperty('--tm-delay', tuning.first + index * tuning.step + 'ms');
    });
    const enter = () => {
      group.classList.add('in');
      settle(group, words * tuning.word + 700);
      // The entry stagger belongs to the entrance only; later reveals start at once.
      setTimeout(() => followers.forEach(element => element.style.removeProperty('--tm-delay')), tuning.first + followers.length * tuning.step + 400);
    };
    // Two frames: the hidden state must be painted before the transition starts.
    if (live) requestAnimationFrame(() => requestAnimationFrame(enter)); else enter();
  }

  /* ---------- scroll reveals (Offline reveals()) ---------- */
  all('[data-masklines]').forEach(splitLines);
  all('[data-wipe]').forEach(element => element.classList.add('wipe'));
  all('[data-rise]').filter(element => !element.closest('[data-entry]')).forEach(element => element.classList.add('rise'));
  const pending = new Set(all('[data-masklines], .wipe, .rise').filter(element => !element.closest('[data-entry]')));

  function reveal(element, delay = 0) {
    if (!pending.delete(element)) return;
    observer?.unobserve(element);
    const show = () => { element.classList.add('in'); settle(element, 900); };
    if (delay && live) setTimeout(show, delay); else show();
    if (!pending.size) removeEventListener('scroll', queueCheck);
  }

  const observer = live && 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.filter(entry => entry.isIntersecting).forEach((entry, index) => reveal(entry.target, Math.min(index, 4) * 90));
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 }) : null;

  if (observer) pending.forEach(element => observer.observe(element));
  else [...pending].forEach(element => reveal(element));

  // Scroll fallback: once scrolling pauses, anything on screen that the observer has
  // not revealed is revealed. Fast scrolling, deep links and back navigation always
  // land on readable text, and no layout is read during scroll frames.
  let checking = 0;
  function check() {
    checking = 0;
    const height = innerHeight;
    // Read every position first, then write.
    const due = [...pending].filter(element => {
      const box = element.getBoundingClientRect();
      return box.top < height - 24 && box.bottom > 0;
    });
    due.forEach(element => reveal(element));
  }
  function queueCheck() { clearTimeout(checking); checking = setTimeout(check, 120); }
  if (pending.size) {
    addEventListener('scroll', queueCheck, { passive: true });
    addEventListener('resize', queueCheck, { passive: true });
    addEventListener('load', () => setTimeout(check, 1400), { once: true });
    addEventListener('pageshow', check);
    addEventListener('hashchange', queueCheck);
    addEventListener('beforeprint', () => [...pending].forEach(element => reveal(element)));
    queueCheck();
  }

  /* ---------- motion that runs by itself: one pause control, and the system setting ---------- */
  // Each looping effect adds the function that starts or stops it.
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const loops = [];
  let paused = false, resting = false;
  // Reduced motion switched on while the page is open: stop for this visit and show everything at
  // rest. Checked here as well as on the change event, which a page with no frames left may not get.
  const still = () => {
    if (calm.matches && !resting) { resting = true; root.removeAttribute('data-tm'); }
    return paused || resting;
  };
  // Checks the setting first, so a change mid-visit stops the loops that are off screen too.
  const refresh = () => { still(); loops.forEach((sync) => sync()); };

  /* ---------- rolling phrase (Offline thesisRoller) ---------- */
  for (const roller of all('[data-roller]')) {
    const phrases = JSON.parse(roller.dataset.phrases || '[]');
    const current = roller.querySelector('.r-in');
    if (!live || !current || phrases.length < 2) continue;
    let index = 0, timer = 0, seen = false, held = false;
    const step = () => {
      if (still()) return sync();
      index = (index + 1) % phrases.length;
      const old = current.cloneNode(true);
      old.className = 'r-old';
      roller.append(old);
      current.style.transition = 'none';
      current.style.transform = 'translateY(110%) rotateX(-40deg)';
      current.style.filter = 'blur(4px)';
      current.style.opacity = '0';
      current.textContent = phrases[index];
      void current.offsetWidth; // commit the start state, or the first change can land as a cut
      old.style.transition = 'transform .55s ' + EXPO + ', opacity .4s, filter .55s ' + EXPO;
      requestAnimationFrame(() => {
        old.style.transform = 'translateY(-110%) rotateX(40deg)';
        old.style.filter = 'blur(4px)';
        old.style.opacity = '0';
        current.style.transition = 'transform .55s ' + EXPO + ' .08s, opacity .45s ease .08s, filter .55s ' + EXPO + ' .08s';
        current.style.transform = 'none';
        current.style.filter = 'blur(0)';
        current.style.opacity = '1';
      });
      setTimeout(() => old.remove(), 700);
    };
    // The phrase rolls only while it is on screen and nothing nearby is being used.
    const sync = () => {
      const run = seen && !held && !document.hidden && !still();
      if (run && !timer) timer = setInterval(step, 2600);
      else if (!run && timer) { clearInterval(timer); timer = 0; }
    };
    new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; sync(); }, { threshold: 0.6 }).observe(roller);
    document.addEventListener('visibilitychange', sync);
    loops.push(sync);
    const neighbour = roller.dataset.rollerHold && document.querySelector(roller.dataset.rollerHold);
    if (neighbour) {
      const hold = (value) => () => { held = value; sync(); };
      neighbour.addEventListener('pointerenter', hold(true));
      neighbour.addEventListener('pointerleave', hold(false));
      neighbour.addEventListener('focusin', hold(true));
      neighbour.addEventListener('focusout', hold(false));
    }
  }

  /* ---------- ledger-verb marquee (Offline marquee) ---------- */
  for (const band of all('[data-marquee]')) {
    const glide = band.querySelector('.mq-glide');
    const run = glide?.querySelector('.mq-run');
    if (!live || !run) continue;
    let x = 0, velocity = 0.55, runWidth = 0, dragging = false, lastX = 0, fling = 0, boost = 0, frame = 0, visible = false;
    const measure = () => {
      runWidth = run.getBoundingClientRect().width;
      if (!runWidth) return;
      // Enough copies to cover the band at any width; only the first is read aloud.
      const copies = Math.ceil(band.clientWidth / runWidth) + 1;
      while (glide.children.length < copies) {
        const copy = run.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        glide.append(copy);
      }
    };
    const place = () => {
      if (x <= -runWidth) x += runWidth;
      if (x > 0) x -= runWidth;
      glide.style.transform = 'translateX(' + x.toFixed(2) + 'px)';
    };
    const tick = () => {
      frame = 0;
      if (!visible || document.hidden || !runWidth || still()) return;
      if (!dragging) {
        const target = 0.55 + boost;
        velocity = lerp(velocity, Math.sign(velocity || -1) * target, 0.06);
        velocity *= 0.94 + 0.06 * (Math.abs(velocity) < target ? 1.04 : 0.94);
        if (Math.abs(velocity) < 0.2) velocity = -0.55;
        x -= velocity;
        boost *= 0.9;
        place();
      }
      frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible && !document.hidden && !still()) frame = requestAnimationFrame(tick); };
    loops.push(wake);
    measure();
    addEventListener('resize', measure, { passive: true });
    document.fonts?.ready.then(measure);
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(band);
    document.addEventListener('visibilitychange', wake);

    band.addEventListener('pointerdown', (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true; lastX = event.clientX; fling = 0;
      band.classList.add('dragging');
      band.setPointerCapture(event.pointerId);
    });
    band.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX; x += dx; fling = dx;
      place();
    });
    const release = () => {
      if (!dragging) return;
      dragging = false;
      band.classList.remove('dragging');
      velocity = clamp(-fling, -8, 8) || velocity;
    };
    band.addEventListener('pointerup', release);
    band.addEventListener('pointercancel', release);

    let lastScroll = scrollY;
    addEventListener('scroll', () => {
      if (visible) boost = clamp(Math.abs(scrollY - lastScroll) * 0.03, 0, 2.4);
      lastScroll = scrollY;
    }, { passive: true });
  }

  const pause = document.querySelector('[data-tm-pause]');
  if (pause && loops.length) {
    pause.hidden = false;
    pause.addEventListener('click', () => {
      paused = !paused;
      pause.setAttribute('aria-pressed', String(paused));
      refresh();
    });
  }
  calm.addEventListener('change', refresh);

  if (live) root.setAttribute('data-tm', 'ready');
})();
