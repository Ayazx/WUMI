/* Native scrolling and pointer input share one paint. Only the etched plate and its
   backing glass follow a pointer; the foreground stays under the visitor's hand. */
(() => {
  const hero = document.querySelector('.hp-hero');
  if (!hero) return;

  const stage = hero.querySelector('.hp-stage');
  const seal = stage.querySelector('.hp-seal');
  const glass = stage.querySelector('.hp-glass');
  const aurora = hero.querySelector('.hp-atmos');
  const face = stage.querySelector('[data-consent-demo]');
  const reflection = document.createElement('span');
  reflection.className = 'hp-rim-focus';
  stage.querySelector('.hp-engraving').append(reflection);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Only the hero and sections with a scroll-driven layer are observed and measured.
  const tracks = new Map([...document.querySelectorAll('[data-home-track]')].map(section => [
    section, [...section.querySelectorAll('.hp-closing-imprint, .hp-closing .hp-atmos')]
  ]).filter(([section, layers]) => section === hero || layers.length));
  const visible = new Set();
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let frame = 0;
  let release;
  let echo;
  let pointer = null;
  let box;
  let measure = true;
  let scroll = true;
  let travel = 0;
  let rimAngle = 38;
  let arrived = false;
  let steering = false;
  let nearHero = true;

  function startArrival() {
    if (arrived || reduced.matches || document.hidden) return;
    arrived = true;
    if (!steering) hero.dataset.arrival = '';
  }

  function takeControl() {
    if (steering) return;
    steering = true;
    // Steering has its own transform. Finish the independent light sweep promptly,
    // preserving its current pose while the pointer takes over the plate.
    for (const layer of [seal, aurora]) {
      for (const animation of layer.getAnimations()) {
        if (animation.animationName?.startsWith('hp-')) animation.updatePlaybackRate(7);
      }
    }
    // The specimen's short assemble finishes at once, so its buttons are where the hand expects.
    for (const animation of [...face.getAnimations(), ...glass.getAnimations()]) {
      if (animation.animationName?.startsWith('hp-')) animation.updatePlaybackRate(7);
    }
  }

  function render() {
    frame = 0;
    if (reduced.matches || document.hidden) return;
    const offset = window.scrollY;
    if (measure || !box) {
      const rect = hero.getBoundingClientRect();
      const stageRect = stage.getBoundingClientRect();
      box = {
        left:rect.left, top:rect.top + offset, width:rect.width, height:rect.height,
        centerX:stageRect.left + stageRect.width / 2,
        centerY:stageRect.top + offset + stageRect.height / 2
      };
      measure = false;
    }
    const progress = [];
    if (scroll) {
      travel = clamp((offset - box.top) / box.height, 0, 1);
      const height = window.innerHeight;
      // Read all visible geometry before writing any transforms.
      for (const section of visible) {
        if (section === hero) continue;
        const rect = section.getBoundingClientRect();
        const value = clamp((height * .88 - rect.top) / (height * .68 + rect.height * .52), 0, 1);
        progress.push([section, value.toFixed(3)]);
      }
    }
    if (nearHero) {
      const x = pointer ? clamp((pointer.x - box.left) * 2 / box.width - 1, -1, 1) : 0;
      const y = pointer ? clamp((pointer.y + offset - box.top) * 2 / box.height - 1, -1, 1) : 0;
      const fixed = value => value.toFixed(2);
      const turn = -22 + x * 9 + travel * 18;
      const pose = 'perspective(1100px) translate3d(' + fixed(x * 15) + 'px, ' +
        fixed(y * 12 - travel * 23) + 'px, 0) rotateX(' + fixed(13 + y * 5) +
        'deg) rotateY(' + fixed(-12 + x * 7) + 'deg) rotateZ(' + fixed(turn) + 'deg)';
      seal.style.transform = pose;
      if (pointer) {
        const dx = pointer.x - box.centerX;
        const dy = pointer.y + offset - box.centerY;
        if (Math.hypot(dx, dy) > 26) rimAngle = Math.atan2(dy, dx) * 180 / Math.PI + 90 - turn;
      } else {
        rimAngle = 38 + travel * 26;
      }
      reflection.style.transform = pose + ' scaleY(.9) rotateZ(' + fixed(rimAngle) +
        'deg) translate(-50%, -652.0833%)';
      glass.style.transform = 'translate3d(' + fixed(x * 3) + 'px, ' + fixed(y * 3) + 'px, 0)';
      if (scroll) aurora.style.transform = 'translate3d(0, ' + fixed(travel * 12) + 'px, 0)';
    }
    for (const [section, value] of progress) {
      for (const layer of tracks.get(section)) layer.style.setProperty('--hp-travel', value);
    }
    scroll = false;
  }

  function schedule() {
    if (!frame && !reduced.matches && !document.hidden) frame = requestAnimationFrame(render);
  }

  function track(event) {
    if (reduced.matches || event.isPrimary === false) return;
    clearTimeout(release);
    takeControl();
    pointer = { x: event.clientX, y: event.clientY };
    schedule();
  }

  function center() {
    clearTimeout(release);
    pointer = null;
    schedule();
  }

  function refresh() {
    measure = scroll = true;
    schedule();
  }

  hero.addEventListener('pointermove', track, { passive:true });
  hero.addEventListener('pointerdown', track, { passive:true });
  hero.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse') center();
  }, { passive:true });
  hero.addEventListener('pointerup', event => {
    if (event.pointerType !== 'mouse') {
      clearTimeout(release);
      release = setTimeout(center, 350);
    }
  }, { passive:true });
  hero.addEventListener('pointercancel', center, { passive:true });
  hero.addEventListener('focusin', () => { if (!reduced.matches) takeControl(); });

  stage.addEventListener('wumi:consent', event => {
    const { decision, action } = event.detail || {};
    const next = ['allow', 'deny'].includes(decision) ? decision : 'pending';
    if (stage.dataset.optic !== next) stage.dataset.optic = next;
    if (reduced.matches || !nearHero || !seal.animate || (action !== 'decision' && action !== 'read')) return;
    takeControl();
    echo?.cancel();
    echo = seal.animate([{opacity:1}, {opacity:.65, offset:.16}, {opacity:1}],
      {duration:430, easing:'ease-out'});
  });

  // Start the arrival in the same task that mounts the specimen, so it never shows and then hides.
  if (window.scrollY < hero.offsetHeight) startArrival();
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        if (entry.target === hero) {
          nearHero = entry.isIntersecting;
          hero.toggleAttribute('data-optics-visible', nearHero);
          if (nearHero) startArrival();
          else center();
        }
      }
      scroll = true;
      schedule();
    });
    tracks.forEach((_, section) => observer.observe(section));
  } else {
    startArrival();
  }

  window.addEventListener('scroll', () => {
    scroll = true;
    if (nearHero && window.scrollY > 6 && !reduced.matches) takeControl();
    schedule();
  }, {passive:true});
  window.addEventListener('resize', refresh, {passive:true});
  if ('ResizeObserver' in window) new ResizeObserver(refresh).observe(hero);

  function resetMotion() {
    clearTimeout(release);
    cancelAnimationFrame(frame);
    frame = 0;
    pointer = null;
    echo?.cancel();
    hero.removeAttribute('data-arrival');
    for (const layer of [seal, glass, aurora, reflection]) layer.style.removeProperty('transform');
    for (const layers of tracks.values()) {
      for (const layer of layers) layer.style.removeProperty('--hp-travel');
    }
  }

  reduced.addEventListener('change', () => {
    if (reduced.matches) resetMotion();
    else refresh();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) resetMotion();
    else refresh();
  });
})();
