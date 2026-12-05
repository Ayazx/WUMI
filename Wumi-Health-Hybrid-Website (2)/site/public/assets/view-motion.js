/* Purely visual scroll progress for the patient folder and Security frames. */
(() => {
  'use strict';
  const frame = document.querySelector('[data-align-on-entry]');
  const receipts = document.querySelector('.sp-entries[data-chain-entries]');
  const folder = document.querySelector('[data-folder-scroll]');
  const details = folder?.querySelector('details');
  const targets = [frame, receipts, folder].filter(Boolean);
  if (!targets.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let pending = 0;
  let running = false;
  const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(schedule) : null;

  function manualFolder() {
    details.setAttribute('data-folder-manual', '');
    folder.removeAttribute('data-scroll-ready');
    folder.style.removeProperty('--view-progress');
    if (!frame && !receipts) stop();
  }
  if (details) {
    details.addEventListener('toggle', manualFolder, { once:true });
    if (details.open) manualFolder();
  }

  function progress(value) {
    return Math.min(1, Math.max(0, value)).toFixed(3);
  }
  function setValue(node, key, value) {
    if (node.style.getPropertyValue(key) !== value) node.style.setProperty(key, value);
  }
  function update() {
    pending = 0;
    const height = window.innerHeight;
    const readings = [];
    if (frame) {
      const top = frame.getBoundingClientRect().top;
      readings.push([frame, progress((height * .91 - top) / (height * .35))]);
    }
    if (receipts) {
      const first = receipts.firstElementChild?.querySelector('summary');
      const last = receipts.lastElementChild?.querySelector('summary');
      if (first && last && first !== last) {
        const firstBox = first.getBoundingClientRect();
        const lastBox = last.getBoundingClientRect();
        const start = firstBox.top + firstBox.height / 2;
        const end = lastBox.top + lastBox.height / 2;
        const length = Math.max(1, end - start);
        const offset = start - receipts.getBoundingClientRect().top;
        readings.push([receipts, progress((height * .73 - start) / length), offset, length]);
      }
    }
    if (folder && !details.hasAttribute('data-folder-manual')) {
      const box = folder.getBoundingClientRect();
      const center = box.top + box.height / 2;
      // A hero folder that starts in view lifts as the reader leaves the top.
      const startsAt = Math.min(height * .86, center + window.scrollY);
      readings.push([folder, progress((startsAt - center) / Math.max(160, Math.min(height * .52, box.height)))]);
    }
    for (const [node, fraction, offset, length] of readings) {
      if (length !== undefined) {
        setValue(node, '--sp-link-top', offset.toFixed(1) + 'px');
        setValue(node, '--sp-link-height', length.toFixed(1) + 'px');
      }
      setValue(node, '--view-progress', fraction);
      if (!node.hasAttribute('data-scroll-ready')) node.setAttribute('data-scroll-ready', '');
    }
  }
  function schedule() {
    if (running && !pending) pending = requestAnimationFrame(update);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(pending);
    pending = 0;
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    window.removeEventListener('pageshow', schedule);
    resize?.disconnect();
  }
  function configure() {
    stop();
    for (const node of targets) {
      node.removeAttribute('data-scroll-ready');
      node.style.removeProperty('--view-progress');
    }
    if (reduced.matches || (folder && details.hasAttribute('data-folder-manual') && !frame && !receipts)) return;
    running = true;
    window.addEventListener('scroll', schedule, { passive:true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    targets.forEach(node => resize?.observe(node));
    schedule();
  }
  configure();
  reduced.addEventListener('change', configure);
})();
