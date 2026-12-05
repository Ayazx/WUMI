(() => {
  'use strict';

  // Each object is drawn in the same axonometric coordinate system. Its ports are
  // measured from the responsive HTML layout, so the routing also works vertically.
  const project = (x, y, z = 0) => [72 + (x - y) * .94, 70 + (x + y) * .43 - z * .89];
  const coords = point => point.map(n => Number(n.toFixed(2))).join(' ');
  const plane = (points, style) => `<path class="${style}" d="M${points.map(p => coords(project(...p))).join(' L')} Z"/>`;
  const line = (points, style) => `<path class="${style}" d="M${points.map(p => coords(project(...p))).join(' L')}"/>`;

  function block(x, y, width, depth, bottom, top, style = '') {
    const right = x + width, front = y + depth;
    return `<g class="${style}">${plane([[x,front,top],[right,front,top],[right,front,bottom],[x,front,bottom]], 'wrd-face')}
      ${plane([[right,y,top],[right,front,top],[right,front,bottom],[right,y,bottom]], 'wrd-side')}
      ${plane([[x,y,top],[right,y,top],[right,front,top],[x,front,top]], 'wrd-top')}</g>`;
  }

  function clinicArt() {
    const windows = [-14, -4, 6].map(x => line([[x,18,16],[x + 4,18,16]], 'wrd-lit')).join('');
    const glazing = [-14, -4, 6].map(y => line([[15.2,y,27],[15.2,y + 4,27]], 'wrd-detail')).join('');
    return block(-30,-25,60,50,0,4,'wrd-foundation') + block(-23,-18,38,36,4,40) +
      block(-25,-20,42,40,40,43,'wrd-rim') + block(-13,-14,13,12,43,46) +
      block(16,-13,11,23,4,19) + block(15,-14,13,25,19,21,'wrd-rim') +
      line([[-13,18.4,30],[-1,18.4,30]], 'wrd-signal') + line([[-7,18.4,24],[-7,18.4,36]], 'wrd-signal') +
      line([[-11,18.4,4],[-11,18.4,11],[-4,18.4,11],[-4,18.4,4]], 'wrd-detail') + windows + glazing;
  }

  function vial(x, y, height, level) {
    const [cx, floor] = project(x, y, 13);
    const top = floor - height, fluid = floor - level;
    return `<g transform="translate(${cx} 0)">
      <path class="wrd-glass" d="M-4.5 ${top}v${height - 2}q0 4 4.5 4t4.5-4v-${height - 2}z"/>
      <path class="wrd-fluid" d="M-3.3 ${fluid}q3.3 2.5 6.6 0v${level - 1.5}q0 3.4-3.3 3.4t-3.3-3.4z"/>
      <ellipse class="wrd-rim-light" cy="${top}" rx="4.7" ry="2"/><path class="wrd-glint" d="M-2.4 ${top + 4}v6"/>
    </g>`;
  }

  function labsArt() {
    return block(-27,-20,54,40,1,5,'wrd-foundation') + block(-23,-15,45,30,5,13) +
      block(-25,-17,49,34,13,16,'wrd-rim') +
      vial(-13,-7,37,15) + vial(3,-7,29,12) + vial(-9,7,27,11) + vial(12,6,39,19);
  }

  function capsule(cx, cy, angle) {
    return `<g transform="translate(${cx} ${cy}) rotate(${angle})"><rect class="wrd-capsule-light" x="-12" y="-5.5" width="24" height="11" rx="5.5"/><path class="wrd-fluid" d="M0-5.5h6.5a5.5 5.5 0 1 1 0 11H0z"/><path class="wrd-glint" d="M-7-2.8h4"/></g>`;
  }

  function pharmacyArt() {
    return block(-29,-20,58,41,1,3,'wrd-foundation') + block(-26,-18,51,36,6,10) +
      block(-24,-18,50,35,12,15,'wrd-rim') +
      [[-14,-6],[7,-6],[-14,8],[7,8]].map(([x,y]) => {
        const [cx,cy] = project(x,y,17);
        return `<ellipse class="wrd-well" cx="${cx}" cy="${cy + 1}" rx="12" ry="5.2" transform="rotate(-24 ${cx} ${cy + 1})"/>` + capsule(cx,cy-2,-24);
      }).join('');
  }

  function gateArt() {
    const grille = [-12,-6,0,6,12].map(x => line([[x,-1,8],[x,-1,42]], 'wrd-field-line')).join('');
    return block(-32,-18,64,36,0,5,'wrd-foundation') + block(-25,-6,9,13,5,48) +
      `<g class="wrd-security-field">${plane([[-16,-1,5],[16,-1,5],[16,-1,44],[-16,-1,44]],'wrd-field')}${grille}</g>` +
      block(16,-6,9,13,5,48) + block(-26,-7,52,15,45,55,'wrd-rim') +
      line([[-22,8.4,49],[20,8.4,49]], 'wrd-signal') +
      line([[21,7.3,39],[21,7.3,34]], 'wrd-traffic') + line([[21,7.3,31],[21,7.3,28]], 'wrd-detail');
  }

  function recordArt() {
    const sheets = [2,10,18].map((z,i) => `<g class="wrd-sheet" style="--sheet:${i + 1}">${block(-27,-20,54,40,z,z + 3,i === 2 ? 'wrd-rim' : '')}
      ${line([[-20,20.4,z + 1],[-10,20.4,z + 1]],'wrd-lit')}</g>`).join('');
    return block(-31,-24,62,48,0,2,'wrd-foundation') + sheets +
      `<g class="wrd-record-ink">${line([[-18,-11,22],[-3,-11,22]], 'wrd-lit')}
      ${line([[-18,-5,22],[15,-5,22]], 'wrd-detail')}
      ${line([[-18,7,22],[-12,7,22],[-7,2,22],[-3,12,22],[3,4,22],[7,7,22],[16,7,22]], 'wrd-wave')}</g>`;
  }

  const nodes = {
    clinic: ['Clinic OS','Places the order',clinicArt],
    labs: ['Labs','Diagnostic results',labsArt],
    pharmacy: ['Pharmacy','Prescription orders',pharmacyArt],
    gate: ['Consent gate','Checks the scope',gateArt],
    record: ['Patient record','Held by the patient',recordArt]
  };
  const ids = ['clinic-labs','clinic-pharmacy','labs-gate','pharmacy-gate','gate-record'];
  const route = ['clinic-labs','labs-gate','gate-record'];
  const captions = {
    ready: ['No grant assumed','No read attempted'], checking: ['Checking diagnostics access','No read attempted'],
    passed: ['Matching grant found','Read in progress'], granted: ['Matching grant found','Diagnostics read recorded'],
    denied: ['No matching grant','Read stopped at the gate']
  };
  const clamp = n => Math.max(0, Math.min(1,n));
  const portion = (at, from, to) => clamp((at - from) / (to - from));

  let instance = 0;
  function component([key, [name, description, art]], prefix) {
    const material = `${prefix}-${key}`;
    const details = key === 'record' ? `<dl class="wrd-chart-summary"><div><dt>Holder</dt><dd>Patient</dd></div><div><dt>Scope</dt><dd>Diagnostics</dd></div></dl>` : `<span>${description}</span>`;
    return `<div class="wrd-node wrd-${key}" data-wrd-node="${key}" style="--wrd-material:url(#${material})">
      <svg class="wrd-art" viewBox="7 3 130 90" aria-hidden="true"><defs>
        <linearGradient id="${material}" x1="0%" x2="90%" y1="0%" y2="100%"><stop class="wrd-metal-light"/><stop offset=".58" class="wrd-metal-mid"/><stop offset="1" class="wrd-metal-dark"/></linearGradient>
      </defs><ellipse class="wrd-shadow" cx="73" cy="74" rx="47" ry="14"/>
        <g class="wrd-model">${art()}</g></svg>
      <div class="wrd-label"><strong>${name}</strong>${details}</div>
    </div>`;
  }

  function initialize(root) {
    if (root.dataset.wrdInit) return;
    root.dataset.wrdInit = 'true';
    root.classList.add('wrd');
    const prefix = `wrd-material-${++instance}`;
    root.innerHTML = `<div class="wrd-head"><span>Order and access workflow</span><span>Fictional diagnostics request</span></div>
      <div class="wrd-board" role="group" aria-label="The clinic sends orders to labs or pharmacy. Before a record can be read, the consent gate checks the patient’s permission.">
        <svg class="wrd-lines" aria-hidden="true"><g class="wrd-wires"></g>
          <g class="wrd-packet" visibility="hidden"><circle r="7.8" class="wrd-packet-ring"/><circle r="3.3" class="wrd-packet-dot"/></g>
        </svg>${Object.entries(nodes).map(entry => component(entry,prefix)).join('')}
      </div>
      <div class="wrd-foot"><div class="wrd-actions" role="group" aria-label="Run a fictional diagnostics request">
        <button type="button" data-wrd-run="denied"><span aria-hidden="true">⊣</span>Run denied example</button>
        <button type="button" data-wrd-run="granted"><span aria-hidden="true">→</span>Run granted example</button>
      </div><dl class="wrd-status" aria-live="polite" aria-atomic="true">
        <div><dt>Access check</dt><dd data-wrd-check></dd></div>
        <div><dt>Record read</dt><dd data-wrd-read></dd></div></dl></div>`;

    const board = root.querySelector('.wrd-board');
    for (const detail of board.querySelectorAll('.wrd-art :is(.wrd-detail,.wrd-lit,.wrd-signal,.wrd-wave,.wrd-field-line)')) {
      detail.setAttribute('pathLength','1');
    }
    const node = Object.fromEntries([...board.querySelectorAll('[data-wrd-node]')].map(el => [el.dataset.wrdNode,el]));
    const statusCheck = root.querySelector('[data-wrd-check]');
    const statusRead = root.querySelector('[data-wrd-read]');
    const wires = root.querySelector('.wrd-wires');
    const packet = root.querySelector('.wrd-packet');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const paths = {};
    wires.innerHTML = ids.map(id => `<g data-wire="${id}"><path class="wrd-wire-shadow"/><path class="wrd-wire-base"/><path class="wrd-wire-build"/><path class="wrd-wire-trace"/><circle class="wrd-build-tip" r="2.4"/></g>`).join('');
    for (const group of wires.children) {
      const [shadow,base,build,trace,tip] = group.children;
      paths[group.dataset.wire] = {shadow,base,build,trace,tip,length:0};
    }
    let lastStage, outcome = null, frame = 0, scrollFrame = 0, started = 0, elapsed = 0;
    let lastProgress = -1, visible = true;
    const segmentTime = 420;
    const nodeRanges = {clinic:[0,.24],labs:[.15,.48],pharmacy:[.20,.53],gate:[.40,.76],record:[.70,1]};
    const wireRanges = [[.10,.40],[.15,.47],[.36,.70],[.40,.73],[.68,.96]];

    function announce(stage) {
      if (stage === lastStage) return;
      root.dataset.wrdStage = stage;
      [statusCheck.textContent,statusRead.textContent] = captions[stage];
      lastStage = stage;
    }

    function drawLine(wire, path) {
      for (const el of [wire.base,wire.shadow,wire.build,wire.trace]) el.setAttribute('d',path);
      wire.length = wire.base.getTotalLength();
      for (const el of [wire.build,wire.trace]) el.style.strokeDasharray = `${wire.length} ${wire.length + 2}`;
    }

    function draw() {
      const b = board.getBoundingClientRect();
      if (!b.width || !b.height) return;
      const vertical = getComputedStyle(board).getPropertyValue('--wrd-direction').trim() === 'vertical';
      const geometry = Object.fromEntries(Object.entries(node).map(([key,el]) => {
        const r = el.getBoundingClientRect();
        return [key,{x:r.left-b.left,y:r.top-b.top,w:r.width,h:r.height,art:el.firstElementChild.getBoundingClientRect().height}];
      }));
      for (const id of ids) {
        const [from,to] = id.split('-');
        const a = geometry[from], dest = geometry[to];
        let path;
        if (vertical) {
          const ax = a.x + a.w/2, ay = a.y + a.h + 3;
          const bx = dest.x + dest.w/2, by = dest.y + dest.art*.29, mid = (ay + by)/2;
          path = `M${ax},${ay} C${ax},${mid} ${bx},${mid} ${bx},${by}`;
        } else {
          const ax = a.x + a.w*.74, ay = a.y + a.art*.73;
          const bx = dest.x + dest.w*.26, by = dest.y + dest.art*.73, mid = (ax + bx)/2;
          path = `M${ax},${ay} C${mid},${ay} ${mid},${by} ${bx},${by}`;
        }
        drawLine(paths[id],path);
      }
      lastProgress = -1;
      paintMap();
      paintExample();
    }

    function paintMap() {
      scrollFrame = 0;
      const rect = board.getBoundingClientRect();
      const start = innerHeight*.83;
      const distance = Math.max(innerHeight*.45, rect.height*.9 + innerHeight*.07);
      const progress = reducedMotion.matches ? 1 : clamp((start-rect.top)/distance);
      if (Math.abs(progress-lastProgress) < .0002) return;
      lastProgress = progress;
      root.style.setProperty('--wrd-progress', progress.toFixed(4));
      for (const [key,el] of Object.entries(node)) {
        const lift = portion(progress,...nodeRanges[key]);
        el.style.setProperty('--wrd-assembled',lift.toFixed(4));
      }
      ids.forEach((id,i) => {
        const wire = paths[id], amount = portion(progress,...wireRanges[i]);
        wire.build.style.strokeDashoffset = String(wire.length * (1-amount));
        wire.build.style.opacity = amount > 0 ? '1':'0';
        const show = amount > 0 && amount < 1;
        wire.tip.style.opacity = show ? '1':'0';
        if (show) {
          const p = wire.base.getPointAtLength(wire.length*amount);
          wire.tip.setAttribute('cx',p.x); wire.tip.setAttribute('cy',p.y);
        }
      });
    }

    function requestMap() {
      if (visible && !scrollFrame && !reducedMotion.matches) scrollFrame = requestAnimationFrame(paintMap);
    }

    function paintExample() {
      const count = outcome === 'granted' ? 3:2;
      const step = Math.min(elapsed/segmentTime,count);
      route.forEach((id,i) => {
        const wire = paths[id], amount = outcome && i < count ? clamp(step-i):0;
        wire.trace.style.strokeDashoffset = String(wire.length*(1-amount));
        wire.trace.style.opacity = amount > 0 ? '1':'0';
      });
      if (!outcome || step >= count) {
        packet.setAttribute('visibility','hidden'); announce(outcome || 'ready'); return;
      }
      const i = Math.floor(step), wire = paths[route[i]];
      const p = wire.base.getPointAtLength(wire.length*(step-i));
      packet.setAttribute('transform',`translate(${p.x} ${p.y})`);
      packet.setAttribute('visibility','visible'); announce(i === 2 ? 'passed':'checking');
    }

    function tick(now) {
      elapsed = Math.max(0,now-started);
      paintExample();
      if (elapsed < segmentTime*(outcome === 'granted' ? 3:2)) frame = requestAnimationFrame(tick);
      else frame = 0;
    }

    function complete() {
      cancelAnimationFrame(frame); frame = 0; elapsed = segmentTime*3; paintExample();
    }

    root.querySelector('.wrd-actions').addEventListener('click',event => {
      const trigger = event.target.closest('[data-wrd-run]');
      if (!trigger) return;
      cancelAnimationFrame(frame);
      outcome = trigger.dataset.wrdRun; root.dataset.wrdExample = outcome;
      elapsed = 0;
      if (reducedMotion.matches) { complete(); return; }
      started = performance.now(); paintExample(); frame = requestAnimationFrame(tick);
    });
    reducedMotion.addEventListener('change',() => { if (reducedMotion.matches && outcome) complete(); paintMap(); });
    new IntersectionObserver(entries => { visible = entries[0].isIntersecting; paintMap(); }, {rootMargin:'100px'}).observe(board);
    new ResizeObserver(draw).observe(board);
    addEventListener('scroll',requestMap,{passive:true});
    addEventListener('resize',requestMap,{passive:true});
    draw();
  }
  const start = () => document.querySelectorAll('[data-rails-demo]').forEach(initialize);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
})();
