/* Wumi Health — The Living Ledger runtime.
   Extracted from the prototype's inline scripts (CMS strips inline JS).
   Loaded with defer after vendored gsap/ScrollTrigger/ScrollToPlugin/lenis. */

'use strict';
/* ============================================================
   WUMI — LIVING LEDGER ENGINE
   ============================================================ */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TOUCH = matchMedia('(hover: none), (pointer: coarse)').matches;
const OUT_EXPO = 'cubic-bezier(0.22,1,0.36,1)';
document.body.classList.remove('no-js');
if (REDUCED) document.body.classList.add('reduced');

const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, mn, mx) => Math.min(mx, Math.max(mn, v));

/* ============================================================
   WEBGL2 HARNESS
   ============================================================ */
const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG_AURORA = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uSwell; uniform vec2 uPointer; uniform float uLight;
out vec4 fragColor;
float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
float vnoise(vec2 p){
  vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1.0,0.0)),u.x),
             mix(hash21(i+vec2(0.0,1.0)),hash21(i+vec2(1.0,1.0)),u.x),u.y);
}
float fbm(vec2 p){ float v=0.0,a=0.5; for(int k=0;k<5;k++){ v+=a*vnoise(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return v; }
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x, 1.0-gl_FragCoord.y/uRes.y);
  p.x *= asp;
  float t = uTime*0.035 + 5.2;
  vec2 w = vec2(fbm(p*1.35+t), fbm(p*1.35+vec2(5.2,1.3)-t));
  float f = fbm(p*2.1 + w*1.5 + t*0.4);
  float d = distance(p, vec2(uPointer.x*asp, 1.0-uPointer.y));
  float breathe = exp(-d*1.8)*0.10;
  vec3 base = mix(vec3(0.043,0.051,0.055), vec3(0.949,0.957,0.941), uLight);
  vec3 lagoon = mix(vec3(0.035,0.094,0.106), vec3(0.784,0.882,0.867), uLight);
  vec3 tide = vec3(0.0,0.808,0.788);
  vec3 col = mix(base, lagoon, smoothstep(0.22,0.85,f));
  float washAmt = smoothstep(0.60,0.98,f)*(0.38+uSwell*0.62+breathe);
  vec3 wash = mix(tide*0.30+lagoon, tide*0.42+vec3(0.575,0.668,0.652), uLight);
  col = mix(col, wash, clamp(washAmt,0.0,0.92));
  /* permanent color floor — the field never opens on plain black/paper */
  col = mix(col, mix(tide*0.16+lagoon, tide*0.20+vec3(0.72,0.80,0.78), uLight), 0.30);
  float vig = smoothstep(1.25,0.35,length(vec2(gl_FragCoord.x/uRes.x, gl_FragCoord.y/uRes.y)-vec2(0.5,0.55)));
  col *= mix(mix(0.6,1.0,vig), mix(0.94,1.0,vig), uLight);
  fragColor = vec4(col,1.0);
}`;

const FRAG_SEAM = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform float uFire; uniform vec2 uOrigin; uniform float uHue;
out vec4 fragColor;
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x*asp, 1.0-gl_FragCoord.y/uRes.y);
  vec2 o = vec2(uOrigin.x*asp, 1.0-uOrigin.y);
  float r = distance(p,o);
  float ang = atan(p.y-o.y, p.x-o.x);
  float frontPos = (1.0-uFire)*1.25;
  float front = exp(-abs(r-frontPos)*22.0);
  float rays = pow(max(0.0, sin(ang*24.0 + uTime*3.0)), 3.0);
  float e = uFire * clamp(front*(0.55+rays*0.55), 0.0, 1.0);
  vec3 tide = vec3(0.0,0.808,0.788);
  vec3 deny = vec3(0.898,0.282,0.302);
  vec3 col = mix(tide, deny, clamp(uHue,0.0,1.0));
  fragColor = vec4(col*e, e);
}`;

const FRAG_GUILLOCHE = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDensity;
out vec4 fragColor;
void main(){
  float asp = uRes.x/max(uRes.y,1.0);
  vec2 p = vec2(gl_FragCoord.x/uRes.x*asp, 1.0-gl_FragCoord.y/uRes.y) * (uDensity*8.0);
  float v = sin(p.x*1.2 + sin(p.y*0.9)*2.0)
          + sin((p.x+p.y)*1.05 + 1.7)
          + sin(p.y*1.4 - sin(p.x*0.8)*1.5 + 0.6);
  v /= 3.0;
  float line = smoothstep(0.03, 0.0, abs(v));
  fragColor = vec4(vec3(0.78,0.92,0.90), line*0.08);
}`;

function makeGL(canvas, fragSrc, opts = {}) {
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); return null; }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); return null; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'aPos');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uniforms = {};
  const nU = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < nU; i++) { const u = gl.getActiveUniform(prog, i); uniforms[u.name] = gl.getUniformLocation(prog, u.name); }
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  let rT; new ResizeObserver(() => { clearTimeout(rT); rT = setTimeout(resize, 120); }).observe(canvas);
  return { gl, uniforms, canvas, resize };
}

/* animated surface manager: pause offscreen / hidden tab */
function animSurface(canvas, fragSrc, drawFn) {
  const ctx = makeGL(canvas, fragSrc);
  if (!ctx) { canvas.style.display = 'none'; document.body.classList.add('no-webgl'); return null; }
  let running = false, raf = 0, visible = false;
  const t0 = performance.now();
  const frame = () => {
    if (!running) return;
    drawFn(ctx, (performance.now() - t0) / 1000);
    ctx.gl.drawArrays(ctx.gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  };
  const start = () => { if (running || REDUCED || document.hidden || !visible) return; running = true; raf = requestAnimationFrame(frame); };
  const stop = () => { if (!running) return; running = false; cancelAnimationFrame(raf); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }, { rootMargin: '80px' }).observe(canvas);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  if (REDUCED) { canvas.style.display = 'none'; document.body.classList.add('no-webgl'); }
  return { ctx, start, stop };
}

/* ============================================================
   AURORA SURFACES
   ============================================================ */
const auroraState = { hero: { swell: 0, px: .5, py: .5, tx: .5, ty: .5 }, close: { swell: 0, px: .5, py: .5, tx: .5, ty: .5 } };
function mountAurora(id, state) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  animSurface(canvas, FRAG_AURORA, (ctx, t) => {
    const { gl, uniforms } = ctx;
    state.px = lerp(state.px, state.tx, 0.06);
    state.py = lerp(state.py, state.ty, 0.06);
    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uTime, t);
    gl.uniform1f(uniforms.uSwell, state.swell);
    gl.uniform2f(uniforms.uPointer, state.px, state.py);
    gl.uniform1f(uniforms.uLight, document.documentElement.getAttribute('data-theme') === 'light' ? 1 : 0);
  });
}
mountAurora('auroraHero', auroraState.hero);
mountAurora('auroraClose', auroraState.close);

if (!TOUCH) {
  addEventListener('pointermove', (e) => {
    auroraState.hero.tx = e.clientX / innerWidth;
    auroraState.hero.ty = e.clientY / innerHeight;
  }, { passive: true });
}

/* ============================================================
   GATE SEAM SURFACES
   ============================================================ */
function mountSeam(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  const ctx = makeGL(canvas, FRAG_SEAM);
  if (!ctx || REDUCED) { if (canvas) canvas.style.display = 'none'; return null; }
  const state = { fire: 0, hue: 0, ox: .5, oy: .5, raf: 0, active: false };
  const t0 = performance.now();
  const draw = () => {
    const { gl, uniforms } = ctx;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(uniforms.uRes, canvas.width, canvas.height);
    gl.uniform1f(uniforms.uTime, (performance.now() - t0) / 1000);
    gl.uniform1f(uniforms.uFire, state.fire);
    gl.uniform2f(uniforms.uOrigin, state.ox, state.oy);
    gl.uniform1f(uniforms.uHue, state.hue);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (state.fire > 0.001) state.raf = requestAnimationFrame(draw);
    else { state.active = false; gl.clear(gl.COLOR_BUFFER_BIT); }
  };
  return {
    fire(originEl, hue) {
      const cr = canvas.getBoundingClientRect();
      if (originEl) {
        const br = originEl.getBoundingClientRect();
        state.ox = clamp((br.left + br.width / 2 - cr.left) / cr.width, 0, 1);
        state.oy = clamp((br.top + br.height / 2 - cr.top) / cr.height, 0, 1);
      } else { state.ox = .5; state.oy = .5; }
      state.hue = hue;
      state.fire = 1;
      if (!state.active) { state.active = true; ctx.resize(); state.raf = requestAnimationFrame(draw); }
      // envelope 1→0 over 600ms outExpo
      const start = performance.now();
      const env = () => {
        const p = clamp((performance.now() - start) / 600, 0, 1);
        const e = 1 - Math.pow(2, -10 * p); // outExpo
        state.fire = p >= 1 ? 0 : 1 - e;
        if (p < 1 && state.active) requestAnimationFrame(env);
      };
      requestAnimationFrame(env);
    }
  };
}
const seamHero = mountSeam('seamHero');
const seamGate = mountSeam('seamGate');

/* ============================================================
   LENIS SMOOTH SCROLL
   ============================================================ */
let lenis = null;
if (!REDUCED && typeof Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', () => { if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.update(); });
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

function scrollToEl(el) {
  if (lenis) lenis.scrollTo(el, { offset: -76, duration: 0.7, easing: (t) => 1 - Math.pow(2, -10 * t) });
  else el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
}
document.querySelectorAll('[data-scroll]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || !id.startsWith('#')) return;
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) scrollToEl(el);
    closeMobileMenu();
  });
});


'use strict';
/* ============================================================
   BOOT MOMENT — ≤1.1s, once per session
   ============================================================ */
(function boot() {
  const el = document.getElementById('boot');
  const seen = sessionStorage.getItem('wumi-booted');
  if (REDUCED || seen) { el.classList.add('gone'); return; }
  sessionStorage.setItem('wumi-booted', '1');
  document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => el.classList.add('play'));
  const line = '> init record … ok';
  const target = document.getElementById('bootType');
  let i = 0;
  const type = () => {
    if (i <= line.length) { target.textContent = line.slice(0, i); i++; setTimeout(type, 18); }
  };
  setTimeout(type, 200);
  setTimeout(() => {
    el.classList.add('done');
    document.documentElement.style.overflow = '';
    heroEnter();
    setTimeout(() => el.classList.add('gone'), 450);
  }, 1050);
})();
if (REDUCED || sessionStorage.getItem('wumi-booted')) {
  // hero must still enter when boot is skipped
  setTimeout(heroEnter, 60);
}

/* ============================================================
   HERO ENTRANCE
   ============================================================ */
let heroEntered = false;
function heroEnter() {
  if (heroEntered) return; heroEntered = true;
  const hero = document.getElementById('hero');
  // per-word split for h1 lines
  document.querySelectorAll('#heroH1 .rv-line > span').forEach(line => {
    const words = line.textContent.split(' ');
    line.innerHTML = words.map(w => `<span class="rv-w"><span>${w}</span></span>`).join(' ');
  });
  hero.classList.add('in');
  // stagger words
  document.querySelectorAll('#heroH1 .rv-w > span').forEach((w, i) => {
    w.style.transitionDelay = (i * 60) + 'ms';
  });
  document.querySelectorAll('#hero [data-rise]').forEach((el, i) => {
    el.style.transitionDelay = (300 + i * 90) + 'ms';
  });
  // aurora swell
  const s = auroraState.hero;
  const t0 = performance.now();
  const swell = () => {
    const p = clamp((performance.now() - t0) / 700, 0, 1);
    s.swell = 1 - Math.pow(2, -10 * p);
    if (p < 1) requestAnimationFrame(swell);
  };
  if (!REDUCED) requestAnimationFrame(swell); else s.swell = 1;
  // window assemble
  const win = document.getElementById('heroWindow');
  if (!REDUCED) {
    win.style.opacity = '0';
    win.style.transform = 'scale(.97)';
    win.style.clipPath = 'inset(0 0 100% 0)';
    win.style.transition = 'none';
    requestAnimationFrame(() => {
      win.style.transition = `opacity .7s ${OUT_EXPO} .35s, transform .7s ${OUT_EXPO} .35s, clip-path .7s ${OUT_EXPO} .35s`;
      win.style.opacity = '1';
      win.style.transform = 'scale(1)';
      win.style.clipPath = 'inset(0 0 0% 0)';
      setTimeout(() => { win.style.clipPath = ''; win.style.transition = ''; }, 1200);
    });
  }
}

/* ============================================================
   NAV — hide/show, scrolled state, tide dot, mobile menu
   ============================================================ */
const nav = document.getElementById('nav');
const navCta = document.getElementById('navCta');
const heroPrimaryCta = document.getElementById('heroPrimaryCta');
function onScrollNav() {
  const y = scrollY;
  nav.classList.toggle('scrolled', y > 8);
  /* the nav stays visible at all times */
  /* one acid CTA per viewport: the nav CTA lights up only once the hero CTA has scrolled out */
  if (navCta && heroPrimaryCta) {
    const past = heroPrimaryCta.getBoundingClientRect().bottom < 84;
    navCta.classList.toggle('btn-acid', past);
    navCta.classList.toggle('btn-ghost', !past);
  }
}
addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

const navDot = document.getElementById('navDot');
const navLinks = [...document.querySelectorAll('#navLinks a')];
function moveNavDot(link) {
  if (!link) { navDot.classList.remove('on'); return; }
  navDot.style.transform = `translateX(${link.offsetLeft + link.offsetWidth / 2 - 2}px)`;
  navDot.classList.add('on');
  navLinks.forEach(a => a.classList.toggle('active', a === link));
}

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
let menuFocusReturn = null;
function closeMobileMenu() {
  menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false');
  mobileMenu.classList.remove('open'); mobileMenu.setAttribute('aria-hidden', 'true');
  if (menuFocusReturn) { menuFocusReturn.focus(); menuFocusReturn = null; }
}
menuBtn.addEventListener('click', () => {
  const open = !mobileMenu.classList.contains('open');
  menuBtn.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open));
  mobileMenu.classList.toggle('open', open); mobileMenu.setAttribute('aria-hidden', String(!open));
  if (open) {
    menuFocusReturn = document.activeElement;
    const firstLink = mobileMenu.querySelector('a');
    if (firstLink) setTimeout(() => firstLink.focus(), 120);
  } else if (menuFocusReturn) { menuFocusReturn.focus(); menuFocusReturn = null; }
});
mobileMenu.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeMobileMenu(); return; }
  if (e.key !== 'Tab') return;
  const f = [...mobileMenu.querySelectorAll('a'), menuBtn];
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* magnetic buttons */
if (!TOUCH && !REDUCED) {
  document.querySelectorAll('.magnetic').forEach(btn => {
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx = lerp(cx, tx, 0.14); cy = lerp(cy, ty, 0.14);
      btn.style.transform = `translate(${cx.toFixed(2)}px, ${cy.toFixed(2)}px)`;
      if (Math.abs(cx - tx) > 0.05 || Math.abs(cy - ty) > 0.05) raf = requestAnimationFrame(tick);
      else { btn.style.transform = tx === 0 && ty === 0 ? '' : btn.style.transform; raf = 0; }
    };
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      tx = clamp((e.clientX - r.left - r.width / 2) * 0.18, -6, 6);
      ty = clamp((e.clientY - r.top - r.height / 2) * 0.18, -6, 6);
      if (!raf) raf = requestAnimationFrame(tick);
    });
    btn.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(tick); });
  });
}

const SECTION_ORDER = ['hero', 'marquee', 'problem', 'platform', 'product', 'thesis', 'faq', 'closing'];
/* section spy: nav dot + block counter */
const secSpy = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id;
    const link = navLinks.find(a => a.dataset.sec === id);
    if (link) moveNavDot(link);
    else if (id === 'hero' || id === 'thesis' || id === 'faq' || id === 'closing' || id === 'problem') moveNavDot(null);
  });
}, { rootMargin: '-38% 0px -55% 0px' });
SECTION_ORDER.forEach(id => { const el = document.getElementById(id); if (el) secSpy.observe(el); });

/* spine progress */
const spineBar = document.querySelector('#spine i');
function spineUpdate() {
  const max = document.documentElement.scrollHeight - innerHeight;
  spineBar.style.transform = `scaleY(${max > 0 ? scrollY / max : 0})`;
}
addEventListener('scroll', spineUpdate, { passive: true });
spineUpdate();

/* ============================================================
   SCROLL REVEALS — mask wipes, staggered
   ============================================================ */
(function reveals() {
  // split data-masklines headings into lines (by <br> or natural single line)
  document.querySelectorAll('[data-masklines]').forEach(h => {
    if (h.querySelector('.rv-line')) return;
    h.innerHTML = `<span class="rv-line"><span>${h.innerHTML}</span></span>`;
  });
  const io = new IntersectionObserver((entries) => {
    const batch = entries.filter(e => e.isIntersecting);
    batch.forEach((e, i) => {
      const el = e.target;
      setTimeout(() => el.classList.add('in'), REDUCED ? 0 : Math.min(i, 4) * 90);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.1 });

  document.querySelectorAll('[data-masklines], #thesisH2, .wipe-row, .tenet, .acc-item, .spec, .surface-pane .d3').forEach(el => {
    if (el.classList.contains('wipe-row')) el.classList.add('wipe');
    if (el.classList.contains('tenet') || el.classList.contains('acc-item') || el.classList.contains('spec')) el.classList.add('rise');
    io.observe(el);
  });

  /* safety net: force-reveal anything already inside the viewport the observer missed */
  addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll('.rv-line, .wipe, .rise').forEach(el => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < innerHeight && r.bottom > 0) el.classList.add('in');
      });
    }, 1400);
  });
})();

/* scroll fallback — reveal failures are impossible, not just rare */
(function () {
  let raf = 0;
  const check = () => {
    raf = 0;
    document.querySelectorAll('.rv-line:not(.in), .rise:not(.in), .wipe:not(.in), [data-masklines]:not(.in)').forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight - 24 && r.bottom > 0) el.classList.add('in');
    });
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  addEventListener('resize', () => { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  check();
})();

/* ============================================================
   TOASTS
   ============================================================ */
const toasts = document.getElementById('toasts');
function toast(msg, deny = false) {
  const t = document.createElement('div');
  t.className = 'toast' + (deny ? ' deny' : '');
  t.innerHTML = `<span class="tdot"></span><span>${msg}</span>`;
  toasts.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('in')));
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, 1800);
}

async function copyText(text, msg) {
  try { await navigator.clipboard.writeText(text); } catch { /* clipboard permission — toast still confirms intent */ }
  toast(msg);
}


'use strict';
/* ============================================================
   CONSENT ENGINE — shared by hero window + playground
   (ported from hand-built components 13/18: toggle causality,
   ledger append, denial-wins)
   ============================================================ */
const SCOPES = [
  { id: 'diagnostics',   name: 'Diagnostics & labs',        sub: 'Lab results, imaging, vitals',        grant: true  },
  { id: 'pharmacy',      name: 'Pharmacy & prescriptions',  sub: 'Dispensing, interaction checks',      grant: true  },
  { id: 'referrals',     name: 'Specialist referrals',      sub: 'Outbound referral summaries',         grant: true  },
  { id: 'emergency',     name: 'Emergency override',        sub: 'Break-glass, logged and reviewed',    grant: true  },
  { id: 'mental',        name: 'Mental health',             sub: 'Encounter notes, prescriptions',      grant: false },
  { id: 'reproductive',  name: 'Reproductive health',       sub: 'Encounters, procedures',              grant: false },
];

const IDLE_EVENTS = [
  ['diagnostics', 'read by', 'City General Labs', true],
  ['pharmacy', 'read by', 'Wumi Pharmacy', true],
  ['mental-health', 'requested by', 'Off-network clinic', false],
  ['referrals', 'written by', 'Referral desk', true],
  ['reproductive-health', 'requested by', 'Off-network clinic', false],
  ['diagnostics', 'read by', 'City General Labs', true],
  ['pharmacy', 'interaction check', 'Wumi Pharmacy', true],
  ['emergency-override', 'reviewed by', 'Clinical board', true],
  ['labs', 'published to', 'Patient record', true],
  ['mental-health', 'requested by', 'Off-network clinic', false],
];

function nowTime() {
  const d = new Date();
  return [d.getHours(), d.getMinutes(), d.getSeconds()].map(n => String(n).padStart(2, '0')).join(':');
}

function makeConsentBoard({ scopesEl, ledgerEl, statusEl, seam, mode, olderEl }) {
  const state = SCOPES.map(s => ({ ...s, on: s.grant }));
  let olderCount = 0;

  /* build scope rows */
  state.forEach((s, i) => {
    const row = document.createElement('div');
    if (mode === 'segmented') {
      row.className = 'scope-row';
      row.innerHTML = `
        <div><div class="sname">${s.name}</div><div class="ssub">${s.sub}</div></div>
        <div class="seg ${s.on ? 'grant' : 'deny'}" data-seg="${s.id}">
          <span class="seg-thumb"></span>
          <button type="button" aria-pressed="${s.on}" data-val="grant">Allow</button>
          <button type="button" aria-pressed="${!s.on}" data-val="deny">Deny</button>
        </div>`;
      scopesEl.appendChild(row);
      const seg = row.querySelector('.seg');
      const btns = [...seg.querySelectorAll('button')];
      const thumb = seg.querySelector('.seg-thumb');
      const paint = () => {
        const active = btns.find(b => b.getAttribute('aria-pressed') === 'true');
        thumb.style.width = active.offsetWidth + 'px';
        thumb.style.transform = `translateX(${active.offsetLeft - 2}px)`;
      };
      requestAnimationFrame(paint);
      btns.forEach(b => b.addEventListener('click', () => {
        const want = b.dataset.val === 'grant';
        if (want === s.on) return;
        setScope(i, want, b);
      }));
      row._paint = paint;
    } else {
      row.className = 'rswitch-row';
      row.innerHTML = `
        <div><div class="sname">${s.name}</div><div class="ssub">${s.sub}</div></div>
        <label class="rswitch">
          <input type="checkbox" ${s.on ? 'checked' : ''} aria-label="${s.name} scope">
          <span class="track"></span>
          <span class="knob"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4L18 7.5"></path></svg></span>
        </label>`;
      scopesEl.appendChild(row);
      const input = row.querySelector('input');
      input.addEventListener('change', () => setScope(i, input.checked, row.querySelector('.rswitch')));
    }
  });

  function appendRow(text, granted, stamp) {
    const row = document.createElement('div');
    row.className = 'lrow new';
    row.innerHTML = `<span class="lt">${stamp || nowTime()}</span><span class="lx">${text}</span><span class="lb ${granted ? 'g' : 'd'}">${granted ? 'granted' : 'denied'}</span>`;
    ledgerEl.prepend(row);
    const cap = mode === 'segmented' ? 6 : 9;
    while (ledgerEl.children.length > cap) {
      ledgerEl.lastElementChild.remove();
      olderCount++;
    }
    if (olderEl) olderEl.textContent = olderCount > 0 ? `+${olderCount} older · append-only` : '';
  }

  function updateStatus(allDenied) {
    const g = state.filter(s => s.on).length;
    const d = state.length - g;
    if (allDenied) {
      statusEl.textContent = 'all denied — denial always wins';
      statusEl.classList.add('denied');
    } else {
      statusEl.classList.remove('denied');
      statusEl.textContent = mode === 'segmented'
        ? `${g} scopes granted · ledger appended`
        : `${g} scopes granted · ${d} denied · ledger appended`;
    }
  }

  function setScope(i, on, originEl) {
    const s = state[i];
    if (s.on === on) return;
    s.on = on;
    if (mode === 'segmented') {
      const seg = scopesEl.children[i].querySelector('.seg');
      seg.classList.toggle('grant', on);
      seg.classList.toggle('deny', !on);
      seg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String((b.dataset.val === 'grant') === on)));
      scopesEl.children[i]._paint();
    }
    if (seam) seam.fire(originEl, on ? 0 : 1);
    appendRow(`${s.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')} ${on ? 'granted' : 'denied'} by patient`, on);
    updateStatus(false);
  }

  function denyAll() {
    let k = 0;
    state.forEach((s, i) => {
      if (!s.on) return;
      setTimeout(() => {
        const origin = mode === 'segmented'
          ? scopesEl.children[i].querySelector('[data-val="deny"]')
          : scopesEl.children[i].querySelector('.rswitch');
        if (mode !== 'segmented') scopesEl.children[i].querySelector('input').checked = false;
        setScope(i, false, origin);
      }, REDUCED ? 0 : k++ * 80);
    });
    const delay = REDUCED ? 0 : (k - 1) * 80 + 100;
    setTimeout(() => {
      if (seam) seam.fire(null, 1);
      appendRow('patient revoked all scopes', false);
      updateStatus(true);
    }, delay);
  }

  /* seed ledger */
  const SEED = mode === 'segmented' ? [
    ['09:41:07', 'diagnostics read by City General Labs', true],
    ['09:38:52', 'mental-health requested by Off-network clinic', false],
    ['09:22:14', 'pharmacy read by Wumi Pharmacy', true],
    ['08:57:33', 'reproductive-health requested by Off-network clinic', false],
    ['08:44:01', 'referrals written by Referral desk', true],
    ['08:31:22', 'vitals written by Clinic OS', true],
  ] : [
    ['09:41:07', 'diagnostics read by City General Labs', true],
    ['09:38:52', 'mental-health requested by Off-network clinic', false],
    ['09:22:14', 'pharmacy read by Wumi Pharmacy', true],
    ['08:57:33', 'reproductive-health requested by Off-network clinic', false],
  ];
  SEED.forEach(([t, x, g]) => appendRow(x, g, t));
  updateStatus(false);

  return { setScope, denyAll, appendRow, state };
}

const heroBoard = makeConsentBoard({
  scopesEl: document.getElementById('scopesHero'),
  ledgerEl: document.getElementById('ledgerHero'),
  statusEl: document.getElementById('heroStatus'),
  seam: seamHero,
  mode: 'segmented',
});
document.getElementById('denyAllHero').addEventListener('click', () => heroBoard.denyAll());
/* hero idle loop: new ledger row every 7–11s, pauses offscreen */
(function idleLoop() {
  if (REDUCED) return;
  let idx = 0, timer = 0, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, {}).observe(document.getElementById('heroWindow'));
  const tick = () => {
    if (visible && !document.hidden) {
      const [scope, verb, actor, granted] = IDLE_EVENTS[idx % IDLE_EVENTS.length];
      heroBoard.appendRow(`${scope} ${verb} ${actor}`, granted);
      idx++;
    }
    timer = setTimeout(tick, 7000 + Math.random() * 4000);
  };
  timer = setTimeout(tick, 2500);
})();

/* window pointer: tide spotlight border + ≤3° tilt */
if (!TOUCH && !REDUCED) {
  ['heroWindow', 'productWindow'].forEach(id => {
    const win = document.getElementById(id);
    if (!win) return;
    let raf = 0, tx = 0, ty = 0, cx = 0, cy = 0, glowX = 50, glowY = 50, tgx = 50, tgy = 50;
    const tick = () => {
      cx = lerp(cx, tx, 0.08); cy = lerp(cy, ty, 0.08);
      glowX = lerp(glowX, tgx, 0.12); glowY = lerp(glowY, tgy, 0.12);
      win.style.transform = `perspective(1400px) rotateX(${(-cy * 3).toFixed(2)}deg) rotateY(${(cx * 3).toFixed(2)}deg)`;
      win.style.borderColor = 'transparent';
      win.style.background = `
        radial-gradient(200px circle at ${glowX}% ${glowY}%, rgba(0,206,201,.14), transparent 70%) padding-box,
        linear-gradient(var(--s1), var(--s1)) padding-box,
        radial-gradient(220px circle at ${glowX}% ${glowY}%, rgba(0,206,201,.55), var(--line) 75%) border-box`;
      if (Math.abs(cx - tx) > .001 || Math.abs(cy - ty) > .001 || Math.abs(glowX - tgx) > .05) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    win.addEventListener('pointermove', (e) => {
      const r = win.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - .5) * 2;
      ty = ((e.clientY - r.top) / r.height - .5) * 2;
      tgx = ((e.clientX - r.left) / r.width) * 100;
      tgy = ((e.clientY - r.top) / r.height) * 100;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    win.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
      setTimeout(() => { win.style.background = ''; win.style.borderColor = ''; win.style.transform = ''; }, 400);
    });
  });
}

/* ============================================================
   VERB MARQUEE — drag/fling + scroll-velocity boost
   (ported from component 14)
   ============================================================ */
(function marquee() {
  const glide = document.getElementById('mqGlide');
  const mq = document.getElementById('marquee');
  const VERBS = ['GRANT', 'REVOKE', 'PUBLISH', 'REFUSE', 'WRITE', 'SEAL', 'AUDIT', 'ENCRYPT', 'ROUTE', 'SCAN', 'DENY', 'APPEND'];
  const run = `<span class="mq-run">${VERBS.map(v => `<span class="v">${v}</span><span class="td"></span>`).join('')}</span>`;
  glide.innerHTML = run + run;
  if (REDUCED) return;

  let x = 0, vel = 0.55, halfW = 0, dragging = false, lastPX = 0, fling = 0, boost = 0, visible = true;
  const measure = () => { halfW = glide.scrollWidth / 2; };
  measure(); addEventListener('resize', measure);
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(mq);

  mq.addEventListener('pointerdown', (e) => {
    dragging = true; lastPX = e.clientX; fling = 0;
    mq.classList.add('dragging'); mq.setPointerCapture(e.pointerId);
  });
  mq.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastPX; lastPX = e.clientX;
    x += dx; fling = dx;
    if (x > 0) x -= halfW; if (x <= -halfW) x += halfW;
    glide.style.transform = `translateX(${x.toFixed(2)}px)`;
  });
  const endDrag = () => {
    if (!dragging) return; dragging = false;
    mq.classList.remove('dragging');
    vel = clamp(fling, -8, 8);
  };
  ['pointerup', 'pointercancel'].forEach(ev => mq.addEventListener(ev, endDrag));

  /* scroll velocity boost from Lenis/native */
  let lastScroll = scrollY;
  addEventListener('scroll', () => {
    boost = clamp(Math.abs(scrollY - lastScroll) * 0.03, 0, 2.4);
    lastScroll = scrollY;
  }, { passive: true });

  const tick = () => {
    if (visible && !document.hidden) {
      if (!dragging) {
        const target = 0.55 + boost;
        vel = lerp(vel, Math.sign(vel || -1) * target, 0.06);
        vel *= 0.94 + 0.06 * (Math.abs(vel) < target ? 1.04 : 0.94); // friction settle
        if (Math.abs(vel) < 0.2) vel = -0.55;
        x -= Math.abs(vel) >= 0 ? vel : 0.55;
        boost *= 0.9;
        if (x <= -halfW) x += halfW;
        if (x > 0) x -= halfW;
        glide.style.transform = `translateX(${x.toFixed(2)}px)`;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();


'use strict';
/* ============================================================
   PLATFORM — pinned scene (300vh, scrub, reversible)
   ============================================================ */
(function platformScene() {
  const stage = document.getElementById('platformStage');
  const pin = document.getElementById('platformPin');
  const beats = [...document.querySelectorAll('.beat')];
  const rails = ['rail1', 'rail2', 'rail3'].map(id => document.getElementById(id));
  const flows = ['flow1', 'flow2', 'flow3'].map(id => document.getElementById(id));
  const tags = ['tag1', 'tag2', 'tag3'].map(id => document.getElementById(id));
  const pulses = ['pulse1', 'pulse2', 'pulse3'].map(id => document.getElementById(id));
  const rlines = [...document.querySelectorAll('[data-rl]')];
  const gatePanel = document.getElementById('gatePanel');
  const railLens = rails.map(r => r.getTotalLength());
  let seamLatched = false;

  rails.forEach((r, i) => {
    r.style.strokeDasharray = railLens[i];
    r.style.strokeDashoffset = railLens[i];
  });
  rlines.forEach(l => { l.style.clipPath = 'inset(0 100% 0 0)'; });

  const mqDesktop = matchMedia('(min-width: 1024px)');

  function applyProgress(p) {
    /* beats crossfade per third */
    const bi = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2;
    beats.forEach((b, i) => b.classList.toggle('on', i === bi));

    /* p 0→.30: rails draw */
    const dp = clamp(p / 0.30, 0, 1);
    rails.forEach((r, i) => {
      const local = clamp((dp - i * 0.18) / 0.64, 0, 1);
      const e = 1 - Math.pow(1 - local, 3);
      r.style.strokeDashoffset = railLens[i] * (1 - e);
      tags[i].setAttribute('opacity', local >= 0.99 ? '1' : '0');
    });

    /* p .30→.55: pulses travel */
    const pp = clamp((p - 0.30) / 0.25, 0, 1);
    pulses.forEach((c, i) => {
      if (pp <= 0 || pp >= 1) { c.setAttribute('opacity', '0'); flows[i].style.opacity = pp > 0 && pp < 1 ? '.8' : '0'; return; }
      const local = clamp(pp * 1.15 - i * 0.08, 0, 1);
      const pt = rails[i].getPointAtLength(local * railLens[i]);
      c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y);
      c.setAttribute('opacity', local > 0 && local < 1 ? '1' : '0');
      flows[i].style.opacity = local > 0 && local < 1 ? '.8' : '0';
    });

    /* p .50 one-shot: gate seam */
    if (p >= 0.5 && !seamLatched) {
      seamLatched = true;
      if (seamGate) seamGate.fire(null, 0);
      gatePanel.classList.add('flash');
      setTimeout(() => gatePanel.classList.remove('flash'), 700);
    }
    if (p < 0.4) seamLatched = false;

    /* p .55→.85: record lines wipe in */
    const rp = clamp((p - 0.55) / 0.30, 0, 1);
    rlines.forEach((l, i) => {
      const local = clamp((rp - i * 0.14) / 0.4, 0, 1);
      l.style.clipPath = `inset(0 ${(1 - local) * 100}% 0 0)`;
    });
  }

  if (REDUCED) {
    applyProgress(1);
    beats.forEach((b, i) => b.classList.toggle('on', true));
    return;
  }

  if (mqDesktop.matches) {
    gsap.to({ p: 0 }, {
      p: 1, ease: 'none',
      scrollTrigger: { trigger: stage, start: 'top top', end: '+=200%', pin: pin, scrub: true },
      onUpdate: function () { applyProgress(this.targets()[0].p); },
    });
    gsap.set({}, { scrollTrigger: { trigger: stage, start: 'top top', end: '+=200%' } });
    stage.style.height = '300vh';
    ScrollTrigger.refresh();
  } else {
    /* stacked beats: draw once per beat in view */
    applyProgress(1);
    beats.forEach(b => b.classList.add('on'));
    const io = new IntersectionObserver((es) => {
      es.forEach(e => {
        if (!e.isIntersecting) return;
        if (seamGate) seamGate.fire(null, 0);
        gatePanel.classList.add('flash');
        setTimeout(() => gatePanel.classList.remove('flash'), 700);
        io.disconnect();
      });
    }, { threshold: 0.4 });
    io.observe(gatePanel);
  }
})();

/* vitals count-up — declared before first call (surfaces IIFE runs at eval) */
let countersRan = false;

/* ============================================================
   PRODUCT — surface switcher (window-bar tabs)
   ============================================================ */
(function surfaces() {
  const tabs = [...document.querySelectorAll('.wb-tab')];
  const thumb = document.querySelector('.wb-thumb');
  const views = [...document.querySelectorAll('.surface-view')];
  const panes = [...document.querySelectorAll('.surface-pane')];
  const pill = document.getElementById('surfacePill');
  const SURF_META = [
    ['Encounter / ENC-4471', 'Live'],
    ['Chain / LEDGER', 'Live'],
    ['Card / PT-42201', 'Live'],
  ];
  function move(tab, focus) {
    const i = +tab.dataset.surface;
    tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
    thumb.style.width = tab.offsetWidth + 'px';
    thumb.style.transform = `translateX(${tab.offsetLeft - 2}px)`;
    views.forEach(v => { v.hidden = +v.dataset.view !== i; });
    panes.forEach(p => p.classList.toggle('on', +p.dataset.surf === i));
    const [title, status] = SURF_META[i];
    pill.innerHTML = `<span class="dot"></span>${status}`;
    pill.className = 'pill ' + (status === 'Live' ? 'live' : 'flight');
    if (i === 0) runCounters();
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => move(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); move(tabs[(i + 1) % tabs.length], true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(tabs[(i - 1 + tabs.length) % tabs.length], true); }
    });
  });
  thumb.style.transition = 'none';
  move(tabs[0]);
  requestAnimationFrame(() => thumb.style.transition = '');
})();

/* inner tabs — sliding pill indicator (ported from component 22) */
(function innerTabs() {
  const list = document.getElementById('innerTabs');
  const tabs = [...list.querySelectorAll('.inner-tab')];
  const thumb = list.querySelector('.inner-thumb');
  const panes = [...document.querySelectorAll('.itab-pane')];
  function move(tab, focus) {
    tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
    panes.forEach(p => { p.hidden = +p.dataset.ipane !== +tab.dataset.itab; });
    thumb.style.width = tab.offsetWidth + 'px';
    thumb.style.transform = `translateX(${tab.offsetLeft}px)`;
    if (+tab.dataset.itab === 0) runCounters();
    if (focus) tab.focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => move(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); move(tabs[(i + 1) % tabs.length], true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(tabs[(i - 1 + tabs.length) % tabs.length], true); }
    });
  });
  thumb.style.transition = 'none'; move(tabs[0]);
  requestAnimationFrame(() => thumb.style.transition = '');
})();

function runCounters() {
  if (countersRan) return; countersRan = true;
  const els = [...document.querySelectorAll('[data-count]')];
  const start = () => {
    els.forEach(el => {
      const target = parseFloat(el.dataset.count);
      const dec = +(el.dataset.dec || 0);
      if (REDUCED) { el.textContent = target.toFixed(dec); return; }
      el.textContent = (0).toFixed(dec);
      const t0 = performance.now();
      const tick = () => {
        const p = clamp((performance.now() - t0) / 900, 0, 1);
        const e = 1 - Math.pow(2, -10 * p);
        el.textContent = (target * e).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };
  if (REDUCED) { start(); return; }
  const win = document.getElementById('productWindow');
  if (!win) { start(); return; }
  const io = new IntersectionObserver((es) => {
    if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); }
  }, { threshold: 0.25 });
  io.observe(win);
}

/* ============================================================
   CHAIN SURFACE — deterministic hash chain (ported from 19)
   ============================================================ */
(function chain() {
  const EVENTS = [
    ['#00412', '14:02:19', 'diagnostics read', 'City General Labs', true],
    ['#00411', '13:58:44', 'mental-health requested', 'Off-network clinic', false],
    ['#00410', '13:31:07', 'pharmacy read', 'Wumi Pharmacy', true],
    ['#00409', '12:47:52', 'referrals written', 'Referral desk', true],
    ['#00408', '11:15:26', 'record anchored', 'CNIC identity match', true],
  ];
  let h = 0x9e3779b9;
  const hash = (s) => {
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x85ebca6b) >>> 0; h ^= h << 13; h >>>= 0; }
    return h.toString(16).padStart(8, '0');
  };
  const wrap = document.getElementById('chainRows');
  let prev = '0x71e0…4b92';
  EVENTS.forEach(([id, time, what, actor, granted]) => {
    const mine = '0x' + hash(what + prev).slice(0, 4) + '…' + hash(prev + what).slice(0, 4);
    const row = document.createElement('div');
    row.className = 'crow2';
    row.innerHTML = `
      <span class="ct"><span class="cid">${id} · ${time}</span> · ${what} · ${actor} · <span class="lb ${granted ? 'g' : 'd'}" style="font-size:9.5px; letter-spacing:.08em; text-transform:uppercase; padding:1px 6px; border-radius:4px;">${granted ? 'granted' : 'denied'}</span></span>
      <span class="ch">
        <span class="tip"><span class="hv" tabindex="0">hash ${mine}</span><span class="bubble">sha-256 · first 8 · immutable</span></span>
        <span class="tip"><span class="hv" tabindex="0">prev ${prev}</span><span class="bubble">sha-256 · first 8 · immutable</span></span>
      </span>`;
    wrap.appendChild(row);
    prev = mine;
  });

  document.getElementById('verifyChain').addEventListener('click', () => {
    const scan = document.getElementById('chainScan');
    const rows = wrap.querySelectorAll('.crow2');
    const status = document.getElementById('chainStatus');
    if (REDUCED) { status.textContent = 'chain intact · 5 entries · 0 mutations'; return; }
    scan.style.transition = 'none';
    scan.style.top = '0'; scan.style.opacity = '1';
    requestAnimationFrame(() => {
      scan.style.transition = `top .9s ${OUT_EXPO}, opacity .2s ease .85s`;
      scan.style.top = 'calc(100% - 2px)';
      scan.style.opacity = '0';
    });
    rows.forEach((r, i) => {
      r.style.transition = `background-color .18s ease ${(i * 140)}ms`;
      r.style.backgroundColor = 'var(--tide-soft)';
      setTimeout(() => { r.style.backgroundColor = ''; }, i * 140 + 500);
    });
    setTimeout(() => { status.textContent = 'chain intact · 5 entries · 0 mutations'; }, 950);
  });
  document.getElementById('copyChain').addEventListener('click', () => copyText('0x4f2a91c0', 'copied · block 4f2a'));
})();

/* ============================================================
   HEALTH CARD — deterministic QR, 3D tilt, flip, lightbox
   (ported from component 03)
   ============================================================ */
(function healthCard() {
  /* deterministic QR — LCG seed 0x2f6b, 25×25 with finder patterns */
  function qrSVG(el, size) {
    let seed = 0x2f6b;
    const next = () => (seed = (seed * 1664525 + 1013904223) >>> 0);
    const N = 25, cell = 100 / N;
    const finder = (r, c) => (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);
    let rects = '';
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
      if (finder(r, c)) continue;
      if ((next() >>> 8) % 100 < 46) rects += `<rect x="${(c * cell).toFixed(2)}" y="${(r * cell).toFixed(2)}" width="${cell}" height="${cell}"/>`;
    }
    const fp = (x, y) => `
      <rect x="${x}" y="${y}" width="${7 * cell}" height="${7 * cell}" fill="#101312"/>
      <rect x="${x + cell}" y="${y + cell}" width="${5 * cell}" height="${5 * cell}" fill="#ffffff"/>
      <rect x="${x + 2 * cell}" y="${y + 2 * cell}" width="${3 * cell}" height="${3 * cell}" fill="#101312"/>`;
    el.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="Deterministic QR code for record routing">
      <g fill="#101312">${rects}</g>
      ${fp(0, 0)}${fp(100 - 7 * cell, 0)}${fp(0, 100 - 7 * cell)}
      <rect x="34" y="34" width="32" height="32" rx="5" fill="#ffffff"/>
      <image href="assets/logo-mark.png" x="38.5" y="38.5" width="23" height="23" preserveAspectRatio="xMidYMid meet" style="filter:brightness(0)"/>
    </svg>`;
  }
  qrSVG(document.getElementById('hcQr'));
  qrSVG(document.getElementById('hcQrBack'));
  qrSVG(document.getElementById('lbQr'));

  const card = document.getElementById('healthCard');
  const stage = document.getElementById('cardStage');
  let flipped = false;

  /* 3D tilt ≤10°, lerp .08, 4 depth layers — off on touch/reduced */
  if (!TOUCH && !REDUCED) {
    let raf = 0, trx = 0, try_ = 0, crx = 0, cry = 0;
    const tick = () => {
      crx = lerp(crx, trx, 0.08); cry = lerp(cry, try_, 0.08);
      if (!flipped) card.style.transform = `rotateX(${crx.toFixed(2)}deg) rotateY(${cry.toFixed(2)}deg)`;
      if (Math.abs(crx - trx) > .01 || Math.abs(cry - try_) > .01) raf = requestAnimationFrame(tick);
      else raf = 0;
    };
    stage.addEventListener('pointermove', (e) => {
      const b = card.getBoundingClientRect();
      const px = clamp((e.clientX - b.left) / b.width, 0, 1);
      const py = clamp((e.clientY - b.top) / b.height, 0, 1);
      try_ = (px - 0.5) * 20; trx = (0.5 - py) * 20;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    stage.addEventListener('pointerleave', () => { trx = 0; try_ = 0; if (!raf) raf = requestAnimationFrame(tick); });
  }

  function flip() {
    flipped = !flipped;
    card.classList.toggle('flipped', flipped);
  }
  card.addEventListener('click', (e) => {
    if (e.target.closest('.hc-qr') && !flipped) return; // QR click → lightbox
    flip();
  });
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
  });

  /* QR lightbox */
  const lb = document.getElementById('qrLightbox');
  let lastFocus = null;
  function openLb() {
    lastFocus = document.activeElement;
    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function closeLb() {
    lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  const qrFront = document.getElementById('hcQr');
  qrFront.addEventListener('click', (e) => { e.stopPropagation(); openLb(); });
  qrFront.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); openLb(); } });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  lb.addEventListener('pointerdown', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
    if (e.key === 'Tab') { e.preventDefault(); document.getElementById('lbClose').focus(); }
  });
})();


'use strict';
/* ============================================================
   THESIS — rolling phrase (heavy spring feel, 2.6s interval)
   ============================================================ */
(function thesisRoller() {
  const roller = document.getElementById('phraseRoller');
  const PHRASES = ['the person it describes', 'the patient', 'no clinic', 'no database'];
  if (REDUCED) return;
  let idx = 0;
  const rin = roller.querySelector('.r-in');
  const rout = roller.querySelector('.r-out');
  setInterval(() => {
    idx = (idx + 1) % PHRASES.length;
    const nextText = PHRASES[idx];
    const cur = rin;
    // measure new width with hidden sizer
    rout.textContent = nextText;
    const w = rout.offsetWidth;
    roller.style.transition = `width .5s ${OUT_EXPO}`;
    roller.style.width = w + 'px';
    // animate out old, in new — slide + rotateX + blur
    const old = cur.cloneNode(true);
    old.style.cssText = 'position:absolute;left:0;top:0;color:var(--tide);';
    roller.appendChild(old);
    cur.style.transition = 'none';
    cur.style.transform = 'translateY(110%) rotateX(-40deg)';
    cur.style.filter = 'blur(4px)';
    cur.style.opacity = '0';
    cur.textContent = nextText;
    old.style.transition = `transform .55s ${OUT_EXPO}, opacity .4s, filter .55s ${OUT_EXPO}`;
    old.style.transform = 'translateY(-110%) rotateX(40deg)';
    old.style.filter = 'blur(4px)';
    old.style.opacity = '0';
    requestAnimationFrame(() => {
      cur.style.transition = `transform .55s ${OUT_EXPO} .08s, opacity .45s ease .08s, filter .55s ${OUT_EXPO} .08s`;
      cur.style.transform = 'none';
      cur.style.filter = 'blur(0)';
      cur.style.opacity = '1';
    });
    setTimeout(() => old.remove(), 700);
  }, 2600);
})();

/* ============================================================
   FAQ ACCORDION — one-open, grid-rows spring
   (ported from component 23)
   ============================================================ */
(function faq() {
  const items = [...document.querySelectorAll('#faqAcc .acc-item')];
  items.forEach(item => {
    const q = item.querySelector('.acc-q');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => { i.classList.remove('open'); i.querySelector('.acc-q').setAttribute('aria-expanded', 'false'); });
      if (!isOpen) { item.classList.add('open'); q.setAttribute('aria-expanded', 'true'); }
    });
  });
})();

/* ============================================================
   COMMAND PALETTE (ported from component 20)
   ============================================================ */
(function palette() {
  const CMDS = [
    { sec: 'Sections' },
    { label: 'Platform — three rails, one gate', meta: '', run: () => scrollToEl(document.getElementById('platform')) },
    { label: 'Product — real software', meta: '', run: () => scrollToEl(document.getElementById('product')) },
    { label: 'Thesis — who owns the record', meta: '', run: () => scrollToEl(document.getElementById('thesis')) },
    { label: 'Questions — what clinics ask', meta: '', run: () => scrollToEl(document.getElementById('faq')) },
    { sec: 'Actions' },
    { label: 'Request access', meta: 'mailto', run: () => { location.href = 'mailto:hello@wumihealth.com?subject=Request%20access%20—%20Wumi%20Health'; } },
    { label: 'Copy hello@wumihealth.com', meta: 'clipboard', run: () => copyText('hello@wumihealth.com', 'copied · hello@') },
    { label: 'Deny everything', meta: 'easter egg', run: () => {
      heroBoard.denyAll();
      toast('all denied — denial always wins', true);
    } },
  ];
  const pal = document.getElementById('palette');
  const input = document.getElementById('palInput');
  const body = document.getElementById('palBody');
  let sel = -1, lastFocus = null;

  function render(q = '') {
    const t = q.trim().toLowerCase();
    body.innerHTML = '';
    const hits = [];
    CMDS.forEach(c => { if (!c.sec && (!t || c.label.toLowerCase().includes(t) || (c.meta || '').toLowerCase().includes(t))) hits.push(c); });
    if (!hits.length) {
      body.innerHTML = '<div class="pal-empty">nothing in the ledger for this query</div>';
      sel = -1; return;
    }
    let section = null, idx = 0;
    const frag = document.createDocumentFragment();
    CMDS.forEach(c => {
      if (c.sec) {
        if (t) return;
        const group = CMDS.slice(CMDS.indexOf(c) + 1).filter(x => !x.sec && hits.includes(x));
        if (!group.length && !t) return;
        const p = document.createElement('p'); p.className = 'pal-sec'; p.textContent = c.sec;
        frag.appendChild(p); return;
      }
      if (!hits.includes(c)) return;
      const btn = document.createElement('button');
      btn.className = 'pal-item';
      btn.style.transitionDelay = (idx * 40) + 'ms';
      btn.innerHTML = `<span class="glyph"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h9"/></svg></span><b>${c.label}</b><span class="meta">${c.meta || ''}</span>`;
      btn.addEventListener('click', () => { close(); c.run && c.run(); });
      frag.appendChild(btn);
      idx++;
    });
    body.appendChild(frag);
    sel = -1;
  }

  const items = () => [...body.querySelectorAll('.pal-item')];
  function setSel(i) {
    const list = items();
    if (!list.length) return;
    sel = (i + list.length) % list.length;
    list.forEach((b, j) => b.classList.toggle('sel', j === sel));
    list[sel].scrollIntoView({ block: 'nearest' });
  }
  function open() {
    lastFocus = document.activeElement;
    pal.classList.add('open'); pal.setAttribute('aria-hidden', 'false');
    input.value = ''; render();
    document.documentElement.style.overflow = 'hidden';
    setTimeout(() => input.focus(), 30);
  }
  function close() {
    pal.classList.remove('open'); pal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.getElementById('palTrigger')?.addEventListener('click', open);
  pal.addEventListener('pointerdown', (e) => { if (e.target === pal) close(); });
  input.addEventListener('input', () => render(input.value));
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      pal.classList.contains('open') ? close() : open();
      return;
    }
    if (!pal.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel(sel + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel(sel - 1); }
    if (e.key === 'Enter') { e.preventDefault(); const list = items(); if (list[sel]) list[sel].click(); else if (list.length === 1) list[0].click(); }
    if (e.key === 'Tab') {
      const f = [input, ...items()];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();

/* ============================================================
   CLOSING — aurora swell scrub + hello@ + form
   ============================================================ */
(function closing() {
  const sec = document.getElementById('closing');
  if (!REDUCED) {
    ScrollTrigger.create({
      trigger: sec, start: 'top bottom', end: 'center center', scrub: true,
      onUpdate: (self) => { auroraState.close.swell = self.progress; },
    });
  } else auroraState.close.swell = 1;

  document.getElementById('helloRow').addEventListener('click', () => copyText('hello@wumihealth.com', 'copied · hello@'));
  document.getElementById('footEmail')?.addEventListener('click', () => copyText('hello@wumihealth.com', 'copied · hello@'));

  const form = document.getElementById('requestForm');
  if (form) form.addEventListener('submit', (e) => {
    e.preventDefault();
    const hp = document.getElementById('fWebsite');
    if (hp && hp.value) return; /* honeypot filled: silently drop */
    const clinic = document.getElementById('fClinic');
    const name = document.getElementById('fName');
    const email = document.getElementById('fEmail');
    let ok = true;
    [clinic, name, email].forEach(f => f.closest('.ffield').classList.remove('invalid'));
    if (!clinic.value.trim()) { clinic.closest('.ffield').classList.add('invalid'); ok = false; }
    if (!name.value.trim()) { name.closest('.ffield').classList.add('invalid'); ok = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.closest('.ffield').classList.add('invalid'); ok = false; }
    if (!ok) return;
    const subject = encodeURIComponent('Request access — Wumi Health');
    const body = encodeURIComponent(`Clinic: ${clinic.value.trim()}\nName: ${name.value.trim()}\nEmail: ${email.value.trim()}`);
    location.href = `mailto:hello@wumihealth.com?subject=${subject}&body=${body}`;
    toast('request drafted · seal it in your mail app');
  });
  if (form) form.querySelectorAll('input').forEach(i => i.addEventListener('input', () => i.closest('.ffield').classList.remove('invalid')));
})();

/* ============================================================
   REDUCED-MOTION FINAL PASS — everything visible, no residue
   ============================================================ */
if (REDUCED) {
  document.querySelectorAll('.wipe, .rise, .rv-line > span, .rv-w > span').forEach(el => {
    el.style.clipPath = 'none'; el.style.opacity = '1'; el.style.transform = 'none'; el.style.filter = 'none';
  });
  document.getElementById('hero').classList.add('in');
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = parseFloat(el.dataset.count).toFixed(+(el.dataset.dec || 0)); });
  countersRan = true;
}


/* ============================================================
   THEME TOGGLE — dark default; light via [data-theme="light"]
   (assets/theme.js applied the stored choice before first paint)
   ============================================================ */
(function themeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const meta = document.querySelector('meta[name="theme-color"]');
  const apply = (light) => {
    if (light) document.documentElement.setAttribute('data-theme', 'light');
    else document.documentElement.removeAttribute('data-theme');
    btn.setAttribute('aria-pressed', String(light));
    btn.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    if (meta) meta.setAttribute('content', light ? '#f1f4ef' : '#0b0d0e');
  };
  apply(document.documentElement.getAttribute('data-theme') === 'light');
  btn.addEventListener('click', () => {
    const light = document.documentElement.getAttribute('data-theme') !== 'light';
    apply(light);
    try { localStorage.setItem('wumi-theme', light ? 'light' : 'dark'); } catch (e) {}
    toast(light ? 'light theme · ink on paper' : 'dark theme');
  });
})();
