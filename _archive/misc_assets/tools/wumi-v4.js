/* WUMI Home v4 runtime — "The Living Ledger"
   Vanilla JS. CSP-safe (self-hosted). GSAP-free scroll choreo (IntersectionObserver + rAF scroll).
   52-lib + microkit behaviors ported: magnetic, tilt, spotlight, text reveal, border-trail (CSS), marquee,
   accordion, palette, lightbox, toasts, QR, form, boot, block counter, spine, seam/aurora/guilloché WebGL2. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var R = document.querySelector(".wumi-root"); if (!R) return;
  R.classList.add("w-scope-host");
  var $ = function (s, c) { return (c || R).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || R).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var outExpo = function (t) { return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t); };

  /* ═══ TOASTS (52-lib 12) ═══ */
  var toastHost = document.createElement("div"); toastHost.className = "w-toasts"; R.appendChild(toastHost);
  var toast = function (msg) {
    var t = document.createElement("div"); t.className = "w-toast"; t.textContent = msg;
    toastHost.appendChild(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add("on"); }); });
    setTimeout(function () { t.classList.remove("on"); setTimeout(function () { t.remove(); }, 260); }, 1800);
  };
  window.__wumiToast = toast;

  /* ═══ BOOT ═══ (once per session) ═══ */
  var boot = $(".w-boot");
  if (boot && !reduced && !sessionStorage.getItem("wumi-booted")) {
    sessionStorage.setItem("wumi-booted", "1");
    var bl = $(".w-boot-line", boot), mark = $(".w-boot-mark span", boot);
    if (mark) requestAnimationFrame(function () { boot.classList.add("on"); });
    var msg = "> init record … 0x9f3c…a71d ok";
    if (bl) {
      var i = 0; bl.innerHTML = "<span></span><i></i>";
      var sp = bl.firstChild;
      var ti = setInterval(function () {
        sp.textContent = msg.slice(0, ++i);
        if (i >= msg.length) { clearInterval(ti); setTimeout(done, 240); }
      }, 26);
    } else setTimeout(done, 700);
    function done() {
      if (!boot) return;
      boot.classList.add("done");
      setTimeout(function () { boot.remove(); }, 480);
    }
  } else if (boot) boot.remove();

  /* ═══ WEBGL2 ═══ */
  var glOK = false;
  try { glOK = !!document.createElement("canvas").getContext("webgl2"); } catch (e) {}
  if (!glOK) doc.classList.add("no-webgl"), R.classList.add("w-nogpu");

  var VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var AURORA_FRAG = [
    "#version 300 es","precision highp float;",
    "uniform vec2 uRes;uniform float uTime;uniform float uSwell;uniform vec2 uPointer;out vec4 o;",
    "float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}",
    "float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);",
    " return mix(mix(h21(i),h21(i+vec2(1,0)),u.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),u.x),u.y);}",
    "float fbm(vec2 p){float v=0.,a=.5;for(int k=0;k<5;k++){v+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}",
    "void main(){float asp=uRes.x/max(uRes.y,1.);",
    " vec2 p=vec2(gl_FragCoord.x/uRes.x*asp,gl_FragCoord.y/uRes.y);",
    " float t=uTime*.035;",
    " vec2 w=vec2(fbm(p*1.35+t),fbm(p*1.35+vec2(5.2,1.3)-t));",
    " float f=fbm(p*2.1+w*1.5+t*.4);",
    " float d=distance(p,vec2(uPointer.x*asp,uPointer.y));",
    " float br=exp(-d*1.8)*.10;",
    " vec3 base=vec3(.031,.035,.039),lag=vec3(.035,.094,.106),tide=vec3(0.,.808,.788);",
    " vec3 c=mix(base,lag,smoothstep(.22,.85,f));",
    " float wa=smoothstep(.60,.98,f)*(.30+uSwell*.55+br);",
    " c=mix(c,tide*.22+lag,clamp(wa,0.,.85));",
    " float vig=smoothstep(1.25,.35,length(p-vec2(.5,.45)));",
    " c*=mix(.6,1.,vig);",
    " o=vec4(c,1.);}"
  ].join("\n");
  var SEAM_FRAG = [
    "#version 300 es","precision highp float;",
    "uniform vec2 uRes;uniform float uTime;uniform float uFire;uniform vec2 uOrigin;uniform float uHue;out vec4 o;",
    "void main(){float asp=uRes.x/max(uRes.y,1.);",
    " vec2 p=vec2(gl_FragCoord.x/uRes.x*asp,gl_FragCoord.y/uRes.y);",
    " vec2 q=vec2(uOrigin.x*asp,uOrigin.y);",
    " float r=distance(p,q);float ang=atan(p.y-q.y,p.x-q.x);",
    " float fp=(1.-uFire)*1.25;float fr=exp(-abs(r-fp)*22.);",
    " float rays=pow(max(0.,sin(ang*24.+uTime*3.)),3.);",
    " float e=uFire*clamp(fr*(.55+rays*.55),0.,1.);",
    " vec3 tide=vec3(0.,.808,.788),deny=vec3(.898,.282,.302);",
    " vec3 c=mix(tide,deny,clamp(uHue,0.,1.));",
    " o=vec4(c*e,e);}"
  ].join("\n");
  var GUIL_FRAG = [
    "#version 300 es","precision highp float;",
    "uniform vec2 uRes;uniform float uD;out vec4 o;",
    "void main(){float asp=uRes.x/max(uRes.y,1.);",
    " vec2 p=vec2(gl_FragCoord.x/uRes.x*asp,gl_FragCoord.y/uRes.y)*(uD*8.);",
    " float v=sin(p.x*1.2+sin(p.y*.9)*2.)+sin((p.x+p.y)*1.05+1.7)+sin(p.y*1.4-sin(p.x*.8)*1.5+.6);",
    " v/=3.;float l=smoothstep(.03,0.,abs(v));",
    " o=vec4(vec3(.78,.92,.90),l*.08);}"
  ].join("\n");

  function mkGL(canvas, frag) {
    var gl = canvas.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) return null;
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, frag);
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p");
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(pr);
    var U = {}; ["uRes","uTime","uSwell","uPointer","uFire","uOrigin","uHue","uD"].forEach(function (n) {
      U[n] = gl.getUniformLocation(pr, n);
    });
    return { gl: gl, pr: pr, U: U, size: function () {
      var dpr = Math.min(devicePixelRatio || 1, 1.5);
      var w = canvas.clientWidth * dpr | 0, h = canvas.clientHeight * dpr | 0;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    }};
  }

  /* — guilloché plate: render once → dataURL singleton — */
  var guilURL = null;
  function guillocheURL() {
    if (guilURL !== null) return guilURL;
    if (!glOK) return (guilURL = false);
    var c = document.createElement("canvas"); c.width = c.height = 1200;
    var g = mkGL(c, GUIL_FRAG);
    if (!g) return (guilURL = false);
    g.size();
    g.gl.uniform2f(g.U.uRes, c.width, c.height); g.gl.uniform1f(g.U.uD, 1.0);
    g.gl.drawArrays(g.gl.TRIANGLES, 0, 3);
    try { guilURL = c.toDataURL("image/png"); } catch (e) { guilURL = false; }
    return guilURL;
  }
  function applyGuilloche() {
    var url = guillocheURL();
    $$(".w-guilloche").forEach(function (el) {
      if (url) el.style.backgroundImage = "url(" + url + ")";
      else el.style.background = "repeating-linear-gradient(135deg,transparent 0 6px,rgba(255,255,255,.055) 6px 7px)";
    });
  }

  /* — surface runner w/ IO pause — */
  function runner(canvas, frag, tick) {
    var g = mkGL(canvas, frag); if (!g) return null;
    var on = false, raf = 0;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        on = e.isIntersecting && !reduced && !document.hidden;
        if (on && !raf) loop(); 
      });
    }, { threshold: 0 });
    io.observe(canvas);
    document.addEventListener("visibilitychange", function () { if (document.hidden) on = false; else if (!raf) loop(); });
    function loop() {
      if (!on) { raf = 0; return; }
      raf = requestAnimationFrame(loop);
      g.size(); tick(g);
    }
    return g;
  }

  /* — aurora hero + closing — */
  var pointer = { x: .5, y: .45 }, pt = { x: .5, y: .45 };
  addEventListener("pointermove", function (e) { pt.x = e.clientX / innerWidth; pt.y = 1 - e.clientY / innerHeight; }, { passive: true });
  var swells = [];
  $$(".w-aurora").forEach(function (cvs) {
    var st = { swell: 0, target: 0 };
    swells.push(st);
    runner(cvs, AURORA_FRAG, function (g) {
      pointer.x = lerp(pointer.x, pt.x, .06); pointer.y = lerp(pointer.y, pt.y, .06);
      st.swell = lerp(st.swell, st.target, .04);
      g.gl.uniform2f(g.U.uRes, cvs.width, cvs.height);
      g.gl.uniform1f(g.U.uTime, performance.now() / 1000 % 3600);
      g.gl.uniform1f(g.U.uSwell, st.swell);
      g.gl.uniform2f(g.U.uPointer, pointer.x, pointer.y);
      g.gl.drawArrays(g.gl.TRIANGLES, 0, 3);
    });
  });
  /* hero swell bloom on load; closing swell on scroll proximity */
  if (swells[0]) setTimeout(function () { swells[0].target = 1; }, 900);
  var closeSec = $(".w-close");
  if (closeSec && swells.length > 1) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { swells[1].target = e.intersectionRatio > .35 ? 1 : .25; });
    }, { threshold: [0, .35, .7] });
    io2.observe(closeSec);
  }

  /* — gate seam (event-driven; hero + platform + playground) — */
  function seamFire(canvas, originUV, hue) {
    if (!glOK || reduced || !canvas) return cssSeam(canvas.parentElement, hue);
    if (canvas.__wumiSeamGL === undefined) canvas.__wumiSeamGL = mkGL(canvas, SEAM_FRAG) || false;
    var g = canvas.__wumiSeamGL; if (!g) return cssSeam(canvas.parentElement, hue);
    var st = canvas.__wumiSeam || (canvas.__wumiSeam = { fire: 0, t0: 0, o: originUV, hue: hue });
    st.fire = 1; st.t0 = performance.now(); st.o = originUV; st.hue = hue;
    if (!canvas.__wumiSeamRun) {
      canvas.__wumiSeamRun = true;
      (function frame() {
        var el = (performance.now() - st.t0) / 600;
        if (el >= 1) { st.fire = 0; canvas.__wumiSeamRun = false; g.gl.clear(g.gl.COLOR_BUFFER_BIT); return; }
        st.fire = 1 - outExpo(el);
        requestAnimationFrame(frame);
        g.size();
        g.gl.uniform2f(g.U.uRes, canvas.width, canvas.height);
        g.gl.uniform1f(g.U.uTime, performance.now() / 1000 % 3600);
        g.gl.uniform1f(g.U.uFire, st.fire);
        g.gl.uniform2f(g.U.uOrigin, st.o.x, st.o.y);
        g.gl.uniform1f(g.U.uHue, st.hue);
        g.gl.drawArrays(g.gl.TRIANGLES, 0, 3);
      })();
    }
  }
  function cssSeam(panel, hue) {
    if (!panel) return;
    var b = panel.style.transition; panel.style.transition = "none";
    panel.style.boxShadow = "inset 0 0 0 1px " + (hue ? "rgba(229,72,77,.55)" : "rgba(0,206,201,.55)");
    setTimeout(function () { panel.style.transition = "box-shadow .24s cubic-bezier(.22,1,.36,1)"; panel.style.boxShadow = "none"; }, 30);
  }
  function fireFromBtn(canvas, btn, hue) {
    var r = btn.getBoundingClientRect(), c = canvas.getBoundingClientRect();
    seamFire(canvas, { x: (r.left + r.width / 2 - c.left) / Math.max(c.width, 1), y: 1 - (r.top + r.height / 2 - c.top) / Math.max(c.height, 1) }, hue);
  }

  /* ═══ CONSENT ENGINE (hero + playground shared) ═══ */
  var ACTORS = { diagnostics: "City General Labs", pharmacy: "Wumi Pharmacy", referrals: "Referral desk", emergency: "City General ER", "mental-health": "Off-network clinic", "reproductive-health": "Off-network clinic" };
  function stamp() {
    var d = new Date();
    return [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (n) { return (n < 10 ? "0" : "") + n; }).join(":");
  }
  function consentBoard(root) {
    var scopes = $$(".w-scope[data-scope]", root), ledger = $(".w-ledger", root), status = $(".w-board-status", root), seamCvs = $(".w-seam", root);
    if (!scopes.length) return;
    function count() { return scopes.filter(function (s) { return s.dataset.state === "grant"; }).length; }
    function setStatus() {
      if (!status) return;
      var n = count();
      if (n === 0) { status.textContent = "all denied — denial always wins"; status.style.color = "var(--deny)"; }
      else { status.textContent = n + (n === 1 ? " scope" : " scopes") + " granted · ledger appended"; status.style.color = ""; }
    }
    function append(scope, state, actor) {
      if (!ledger) return;
      var el = document.createElement("div");
      el.className = "w-lrow new";
      el.innerHTML = '<span class="w-lt">' + stamp() + '</span>' +
        '<span class="w-lb"><span class="sc">' + scope + '</span> ' + (state === "grant" ? "granted by" : "denied by") + ' <span class="ac">' + (actor || "patient") + '</span></span>' +
        '<span class="w-badge ' + (state === "grant" ? "grant" : "deny") + '">' + (state === "grant" ? "granted" : "denied") + "</span>";
      ledger.insertBefore(el, ledger.firstChild);
      var olds = $$(".w-lrow", ledger);
      if (olds.length > 7) { var last = olds[olds.length - 1]; last.classList.add("dying"); setTimeout(function () { last.remove(); }, 300); }
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.remove("new"); }); });
    }
    function setScope(row, state, log, fromBtn) {
      if (row.dataset.state === state) return;
      row.dataset.state = state;
      $$(".w-segb", row).forEach(function (b) {
        var on = b.dataset.act === (state === "grant" ? "allow" : "deny");
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (fromBtn && seamCvs) fireFromBtn(seamCvs, fromBtn, state === "grant" ? 0 : 1);
      if (log) append(row.dataset.scope, state);
      setStatus();
    }
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".w-segb"); if (b) {
        var row = b.closest(".w-scope");
        setScope(row, b.dataset.act === "allow" ? "grant" : "deny", true, b);
        return;
      }
      var da = e.target.closest(".w-denyall"); if (da) {
        var any = false;
        scopes.forEach(function (row, idx) {
          if (row.dataset.state !== "deny") {
            setTimeout(function () { setScope(row, "deny", false); }, idx * 80);
            any = true;
          }
        });
        append("all scopes", "deny", "patient");
        if (seamCvs) seamFire(seamCvs, { x: .5, y: .5 }, 1);
        setStatus();
        var h = $(".w-flip-cta .w-period", root.parentElement) || $(".w-flip-cta .w-period");
        if (h) { h.classList.add("warn"); setTimeout(function () { h.classList.remove("warn"); }, 900); }
        return;
      }
      var sw = e.target.closest(".w-scope[data-scope]"); if (sw && sw.classList.contains("w-sw-row")) {
        setScope(sw, sw.dataset.state === "grant" ? "deny" : "grant", true, sw);
      }
    });
    setStatus();
    return { append: append, count: count };
  }
  var heroBoard = consentBoard($(".w-hero") || R);
  var playBoard = consentBoard($(".w-play-board") || R);

  /* hero idle self-writing loop */
  var IDLE = [
    ["diagnostics", "read by", "City General Labs", "grant"],
    ["mental-health", "requested by", "Off-network clinic", "deny"],
    ["pharmacy", "read by", "Wumi Pharmacy", "grant"],
    ["reproductive-health", "requested by", "Off-network clinic", "deny"],
    ["referrals", "written by", "Referral desk", "grant"],
    ["emergency", "reviewed by", "City General ER", "grant"],
    ["diagnostics", "read by", "City General Labs", "grant"],
    ["pharmacy", "interaction check by", "Wumi Pharmacy", "grant"]
  ];
  var idleI = 0;
  function idleTick() {
    if (reduced || document.hidden) return;
    var s = IDLE[idleI++ % IDLE.length];
    if (heroBoard && !document.hidden) heroBoard.append(s[0], s[3] === "grant" ? "grant" : "deny", s[2]);
  }
  if (!reduced) {
    var heroVis = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        clearInterval(idleTimer);
        if (e.isIntersecting) { idleTimer = setInterval(idleTick, 9000); setTimeout(idleTick, 2500); }
      });
    });
    heroVis.observe($(".w-hero") || R);
    var idleTimer = 0;
  }

  /* ═══ REVEALS (in-view, mask-wipe) ═══ */
  var revs = $$(".w-wipe,.w-rise,.w-mask");
  if (reduced || !("IntersectionObserver" in window)) revs.forEach(function (el) { el.classList.add("in"); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px", threshold: .08 });
    revs.forEach(function (el) { io.observe(el); });
    $$(".w-stagger").forEach(function (g) { $$(":scope > *", g).forEach(function (c, i) { c.style.setProperty("--i", i); }); });
  }

  /* ═══ NAV: hide/show, scrolled, dot glide, counter, spine ═══ */
  var top = $(".w-top"), lastY = 0;
  var spine = $(".w-spine");
  var counter = $(".w-counter");
  var secs = $$("section[data-block]").filter(function (s) { return s.getBoundingClientRect().width > 0 || true; });
  onScroll();
  function onScroll() {
    var y = scrollY;
    if (top) {
      top.classList.toggle("scrolled", y > 8);
      if (y > lastY + 6 && y > 200) top.classList.add("hide");
      else if (y < lastY - 6) top.classList.remove("hide");
      if (top.classList.contains("hide") && y < lastY) top.classList.remove("hide");
    }
    lastY = y;
    if (spine) {
      var h = document.documentElement.scrollHeight - innerHeight;
      spine.style.transform = "scaleY(" + clamp(h > 0 ? y / h : 0, 0, 1) + ")";
    }
    if (counter && !reduced && !counter.classList.contains("sealed")) {
      var cur = 0, tot = secs.length || 12;
      secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < innerHeight * .5) cur = i + 1; });
      setCounter(clamp(cur, 1, tot), tot);
    }
    /* nav active dot */
    var dot = $("#w-navDot");
    if (dot) {
      var act = null;
      $$(".w-nav > a").forEach(function (a) {
        var id = a.getAttribute("href");
        var sec = id && id[0] === "#" ? $(id) : null;
        if (sec && sec.getBoundingClientRect().top <= innerHeight * .4) act = a;
      });
      $$(".w-nav > a").forEach(function (a) { a.classList.toggle("on", a === act); });
      if (act) {
        dot.style.opacity = 1;
        dot.style.left = act.offsetLeft + act.offsetWidth / 2 - 2 + "px";
      } else dot.style.opacity = 0;
    }
    platScrub();
  }
  var scRaf = 0;
  addEventListener("scroll", function () {
    if (scRaf) return; scRaf = requestAnimationFrame(function () { scRaf = 0; onScroll(); });
  }, { passive: true });

  function setCounter(cur, tot) {
    $$("b", counter).forEach(function () {});
    var b = $("b", counter); if (!b) return;
    b.textContent = "block " + String(cur).padStart(4, "0") + " / " + String(tot).padStart(4, "0");
  }

  /* seal at footer */
  var foot = $(".w-foot");
  if (foot && counter) {
    var ioF = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          counter.classList.add("sealed");
          var b = $("b", counter); if (b) b.textContent = "sealed · 0x9f3c…a71d";
          var d = $(".w-dotk", counter); if (d) d.style.background = "var(--tide)";
        }
      });
    }, { threshold: .2 });
    ioF.observe(foot);
  }

  /* ═══ PLATFORM scrub (pinned scene beats) ═══ */
  var plat = $(".w-plat"), platHead = null;
  if (plat) {
    platHead = $(".w-plat-head", plat);
    var recs = $$(".w-recline", plat);
    if (recs.length && !reduced) {
      var ioR = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            recs.forEach(function (r, i) { setTimeout(function () { r.classList.add("in"); }, i * 120); });
            ioR.disconnect();
          }
        });
      }, { threshold: .3 });
      ioR.observe($(".w-dgate", plat) || plat);
      /* one-shot seam at gate */
      var ioG = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) {
            var cvs = $(".w-seam", plat); if (cvs) seamFire(cvs, { x: .5, y: .5 }, 0);
            ioG.disconnect();
          }
        });
      }, { threshold: .5 });
      ioG.observe($(".w-dgate", plat) || plat);
    } else recs.forEach(function (r) { r.classList.add("in"); });
    /* rail svg draw on view */
    var svg = $(".w-rails-svg", plat);
    if (svg) {
      var paths = $$("path", svg);
      paths.forEach(function (p) {
        var L = p.getTotalLength();
        p.style.strokeDasharray = L; p.style.strokeDashoffset = reduced ? 0 : L;
      });
      var ioS = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && !reduced) {
            paths.forEach(function (p, i) {
              var L = p.getTotalLength();
              p.style.transition = "stroke-dashoffset 1s " + (i * .18) + "s cubic-bezier(.22,1,.36,1)";
              p.style.strokeDashoffset = 0;
            });
            ioS.disconnect();
          }
        });
      }, { threshold: .35 });
      ioS.observe(svg);
    }
  }
  function platScrub() {
    if (!plat || !platHead || reduced || innerWidth < 1024) return;
    var r = plat.getBoundingClientRect();
    var prog = clamp(-r.top / Math.max(r.height - innerHeight, 1), 0, 1);
    var beats = $$(".w-beat", platHead);
    if (beats.length) {
      var bi = Math.min(beats.length - 1, Math.floor(prog * beats.length * .999));
      beats.forEach(function (b, i) { b.style.opacity = i === bi ? 1 : 0; });
    }
  }

  /* ═══ MARQUEE (52-lib 14: drag/fling + lenis-less velocity boost) ═══ */
  $$(".w-mq").forEach(function (mq) {
    var track = $(".w-mq-track", mq); if (!track) return;
    var content = track.innerHTML;
    track.innerHTML = content + content + content;
    var x = 0, v = -.4, dragging = false, lastX = 0, lastT = 0, vis = true, w = 0;
    function measure() { w = track.scrollWidth / 3; }
    measure(); addEventListener("resize", measure);
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis = e.isIntersecting; }); });
    io.observe(mq);
    var lastScroll = scrollY, scrollBoost = 0;
    addEventListener("scroll", function () {
      scrollBoost = clamp(scrollBoost + Math.abs(scrollY - lastScroll) * .02, 0, 3);
      lastScroll = scrollY;
    }, { passive: true });
    mq.addEventListener("pointerdown", function (e) {
      dragging = true; lastX = e.clientX; lastT = performance.now(); mq.classList.add("drag");
    });
    addEventListener("pointermove", function (e) {
      if (!dragging) return;
      v = (e.clientX - lastX); lastX = e.clientX;
    });
    addEventListener("pointerup", function () { dragging = false; mq.classList.remove("drag"); });
    (function tick() {
      requestAnimationFrame(tick);
      if (!vis || document.hidden || reduced) return;
      if (!dragging) {
        v = lerp(v, -.4 - scrollBoost, .05);
        scrollBoost = lerp(scrollBoost, 0, .08);
        x += v; if (x <= -w) x += w; if (x > 0) x -= w;
      } else x += 0;
      track.style.transform = "translateX(" + x + "px)";
    })();
  });

  /* ═══ PRODUCT WINDOW: surfaces, spotlight, tilt, tabs ═══ */
  var win = $("#w-prodwin");
  if (win) {
    /* surface tabs */
    var surfBtns = $$("[data-surface]", win), panes = $$(".w-pane", win);
    surfBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        surfBtns.forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b ? "true" : "false"); });
        panes.forEach(function (p) { p.classList.toggle("on", p.dataset.pane === b.dataset.surface); });
      });
    });
    /* spotlight + tilt */
    if (matchMedia("(pointer:fine)").matches && !reduced) {
      win.addEventListener("pointermove", function (e) {
        var r = win.getBoundingClientRect();
        win.style.setProperty("--sx", (e.clientX - r.left) + "px");
        win.style.setProperty("--sy", (e.clientY - r.top) + "px");
        win.classList.add("spot");
        var dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
        win.style.transform = "perspective(1400px) rotateX(" + (-dy * 3) + "deg) rotateY(" + (dx * 3) + "deg)";
      });
      win.addEventListener("pointerleave", function () {
        win.classList.remove("spot"); win.style.transform = "";
      });
    }
    /* inner encounter tabs */
    var etabs = $$(".w-ptab", win);
    etabs.forEach(function (t) {
      t.addEventListener("click", function () {
        etabs.forEach(function (x) { x.classList.toggle("on", x === t); });
        var panes2 = $$(".w-enc-pane", win);
        panes2.forEach(function (p) { p.style.display = p.dataset.enc === t.dataset.enc ? "block" : "none"; });
      });
    });
    /* verify chain */
    var vb = $(".w-verifyb button", win);
    if (vb) vb.addEventListener("click", function () {
      var wrap = $(".w-scanwrap", win), stampEl = $(".w-chainstamp", win);
      if (wrap && !reduced) {
        var sl = document.createElement("div"); sl.className = "w-scanline"; wrap.appendChild(sl);
        sl.animate([{ top: "-4px" }, { top: "100%" }], { duration: 900, easing: "cubic-bezier(.22,1,.36,1)" }).onfinish = function () { sl.remove(); };
      }
      setTimeout(function () { if (stampEl) stampEl.classList.add("on"); toast("chain intact · 0 mutations"); }, reduced ? 0 : 900);
    });
    /* hash tooltips */
    var tip = document.createElement("div"); tip.className = "w-hash-tip"; R.appendChild(tip);
    $$(".w-chhash .h", win).forEach(function (h) {
      h.addEventListener("pointerenter", function () {
        tip.textContent = "sha-256 · first 8 · immutable"; tip.classList.add("on");
      });
      h.addEventListener("pointermove", function (e) { tip.style.left = e.clientX + 10 + "px"; tip.style.top = e.clientY - 30 + "px"; });
      h.addEventListener("pointerleave", function () { tip.classList.remove("on"); });
    });
    /* card tilt + flip + lightbox */
    var card = $(".w-card", win);
    if (card) {
      var wrapC = $(".w-cardwrap", win);
      if (matchMedia("(pointer:fine)").matches && !reduced) {
        wrapC.addEventListener("pointermove", function (e) {
          if (card.classList.contains("flipped")) return;
          var r = card.getBoundingClientRect();
          var dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
          card.style.transform = "rotateX(" + (-dy * 10) + "deg) rotateY(" + (dx * 10) + "deg)";
        });
        wrapC.addEventListener("pointerleave", function () { if (!card.classList.contains("flipped")) card.style.transform = ""; });
      }
      card.addEventListener("click", function (e) {
        if (e.target.closest(".w-qr")) return openLBX();
        card.classList.toggle("flipped"); card.style.transform = "";
      });
      var lbx = $(".w-lbx"), lbxQr = $(".w-lbx .w-qr");
      function openLBX() {
        var qrSvg = $(".w-qr", card).innerHTML;
        if (lbx && lbxQr) { lbxQr.innerHTML = qrSvg; lbx.classList.add("open"); lbx.setAttribute("aria-hidden", "false"); }
        var sl = lbx && $(".w-lbx-scan", lbx);
        if (sl && !reduced) sl.animate([{ top: "-4px" }, { top: "100%" }, { top: "-4px" }], { duration: 1400, easing: "cubic-bezier(.22,1,.36,1)" });
      }
      if (lbx) {
        $(".w-lbx-x", lbx).addEventListener("click", function () { lbx.classList.remove("open"); lbx.setAttribute("aria-hidden", "true"); });
        lbx.addEventListener("click", function (e) { if (e.target === lbx) { lbx.classList.remove("open"); lbx.setAttribute("aria-hidden", "true"); } });
      }
    }
  }

  /* ═══ MAGNETIC (acid CTA + k chip) ═══ */
  if (matchMedia("(pointer:fine)").matches && !reduced) {
    $$(".w-acid.w-magnet, .w-kchip.w-magnet").forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var dx = clamp((e.clientX - r.left - r.width / 2) * .18, -6, 6);
        var dy = clamp((e.clientY - r.top - r.height / 2) * .3, -6, 6);
        el.style.transform = "translate(" + dx + "px," + dy + "px)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transition = "transform .3s cubic-bezier(.22,1,.36,1)";
        el.style.transform = "";
        setTimeout(function () { el.style.transition = ""; }, 320);
      });
    });
  }

  /* ═══ FAQ (microkit motion-accordion grammar) ═══ */
  $$(".w-faq-it").forEach(function (it) {
    var q = $(".w-faq-q", it), a = $(".w-faq-a", it);
    if (!q || !a) return;
    q.setAttribute("aria-expanded", "false");
    q.addEventListener("click", function () {
      var open = it.classList.contains("on");
      $$(".w-faq-it").forEach(function (o) {
        o.classList.remove("on"); $(".w-faq-q", o).setAttribute("aria-expanded", "false");
        var oa = $(".w-faq-a", o); if (oa) oa.style.maxHeight = "";
      });
      if (!open) {
        it.classList.add("on"); q.setAttribute("aria-expanded", "true");
        a.style.maxHeight = a.scrollHeight + "px";
      }
    });
  });

  /* ═══ THESIS ROLLING PHRASE ═══ */
  var roll = $(".w-roll-in");
  if (roll) {
    var spans = $$("span", roll), ri = 0;
    if (reduced) spans[0].classList.add("on");
    else {
      spans[0].classList.add("on");
      setInterval(function () {
        spans.forEach(function (s) { s.classList.remove("on"); });
        spans[ri = (ri + 1) % spans.length].classList.add("on");
      }, 2600);
    }
  }

  /* ═══ FORM (closing) ═══ */
  var form = $(".w-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      $$(".w-field", form).forEach(function (f) {
        var inp = $("input", f);
        var bad = !inp.value.trim() || (inp.type === "email" && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(inp.value));
        f.classList.toggle("invalid", bad);
        if (bad) { ok = false; f.classList.remove("shake"); void f.offsetWidth; f.classList.add("shake"); }
      });
      if (!ok) return;
      var g = function (n) { return $("[data-f=" + n + "]", form).value; };
      location.href = "mailto:hello@wumihealth.com?subject=" + encodeURIComponent("Request access — Wumi Health") +
        "&body=" + encodeURIComponent("Clinic: " + g("clinic") + "\nName: " + g("name") + "\nEmail: " + g("email"));
      toast("request drafted · seal it in your mail app");
    });
  }

  /* ═══ EMAIL EXPAND + COPY ═══ */
  var em = $(".w-emailexp");
  if (em) em.addEventListener("click", function () {
    em.classList.add("expanded");
    try { navigator.clipboard.writeText("hello@wumihealth.com"); toast("copied · hello@"); }
    catch (e) { toast("hello@wumihealth.com"); }
  });

  /* ═══ COMMAND PALETTE (52-lib 20) ═══ */
  var scrim = $(".w-scrim"), palItems = $$(".w-pal-it");
  var palSel = 0;
  function palOpen() {
    if (!scrim) return;
    scrim.classList.add("open"); scrim.setAttribute("aria-hidden", "false");
    palItems.forEach(function (it, i) { it.style.transitionDelay = (40 * i) + "ms"; it.setAttribute("aria-selected", i === 0 ? "true" : "false"); });
    palSel = 0; var first = palItems[0]; if (first) first.focus();
  }
  function palClose() { if (scrim) { scrim.classList.remove("open"); scrim.setAttribute("aria-hidden", "true"); } }
  var kchip = $(".w-kchip");
  if (kchip) kchip.addEventListener("click", palOpen);
  if (scrim) {
    scrim.addEventListener("click", function (e) { if (e.target === scrim) palClose(); });
    palItems.forEach(function (it, i) {
      it.addEventListener("click", function () {
        palClose();
        var act = it.dataset.act;
        if (act && act[0] === "#") { var t = $(act); if (t) scrollTo({ top: t.offsetTop - 70, behavior: reduced ? "auto" : "smooth" }); }
        else if (act === "mailto") location.href = "mailto:hello@wumihealth.com?subject=Request%20access%20—%20Wumi%20Health";
        else if (act === "copy") { try { navigator.clipboard.writeText("hello@wumihealth.com"); toast("copied · hello@"); } catch (e) {} }
        else if (act === "deny") { var da = $(".w-denyall", $(".w-play-board") || R); if (da) da.click(); toast("all denied — denial always wins"); }
      });
      it.addEventListener("pointerenter", function () {
        palItems.forEach(function (x) { x.setAttribute("aria-selected", "false"); });
        it.setAttribute("aria-selected", "true"); palSel = i;
      });
    });
    addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); scrim.classList.contains("open") ? palClose() : palOpen(); }
      if (!scrim.classList.contains("open")) return;
      if (e.key === "Escape") palClose();
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        palSel = (palSel + (e.key === "ArrowDown" ? 1 : -1) + palItems.length) % palItems.length;
        palItems.forEach(function (x, i) { x.setAttribute("aria-selected", i === palSel ? "true" : "false"); });
        palItems[palSel].focus();
      }
      if (e.key === "Enter") { e.preventDefault(); palItems[palSel].click(); }
    });
  }

  /* ═══ MOBILE MENU ═══ */
  var mn = $(".w-mnbtn"), mnav = $(".w-mnav");
  if (mn && mnav) {
    mn.addEventListener("click", function () {
      var open = mnav.classList.toggle("open");
      mn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", mnav).forEach(function (a) { a.addEventListener("click", function () { mnav.classList.remove("open"); mn.setAttribute("aria-expanded", "false"); }); });
  }

  /* ═══ ANCHORS smooth (offset -70) ═══ */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var t = $(id); if (!t) return;
      e.preventDefault();
      scrollTo({ top: t.offsetTop - 70, behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* ═══ COPY FIELDS ═══ */
  $$(".w-copybtn").forEach(function (b) {
    b.addEventListener("click", function () {
      var t = b.dataset.copy || "0x9f3c…a71d";
      try { navigator.clipboard.writeText(t); } catch (e) {}
      toast("copied · block " + (b.dataset.short || t.slice(2, 6)));
    });
  });

  /* ═══ QR deterministic (ported from approved variant) ═══ */
  $$(".w-qr[data-gen]").forEach(function (qr) {
    if (qr.innerHTML.trim() !== "") return;
    var N = 25, seed = 0x2f6b;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function finder(dx, dy) {
      return (dx === 0 || dx === 6 || dy === 0 || dy === 6) || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4);
    }
    var rects = "";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var on = rnd() > .52, handled = false;
      var f = [[0, 0], [N - 7, 0], [0, N - 7]];
      for (var i = 0; i < f.length; i++) {
        var dx = x - f[i][0], dy = y - f[i][1];
        if (dx >= 0 && dx < 7 && dy >= 0 && dy < 7) { on = finder(dx, dy); handled = true; }
      }
      if (!handled) { if (x === 6) on = (y % 2 === 0); if (y === 6) on = (x % 2 === 0); }
      if (on) rects += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    qr.innerHTML = '<svg viewBox="0 0 ' + N + " " + N + '" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" shape-rendering="crispEdges"><g fill="#0a0b0c">' + rects + "</g></svg>";
  });

  /* ═══ GUILLOCHE APPLY + FINAL ═══ */
  applyGuilloche();
  onScroll();
})();
