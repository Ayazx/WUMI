import "./site.css";
import { mountInk } from "./ink";

document.documentElement.classList.add("js");

mountInk(document.getElementById("ink") as HTMLCanvasElement);

/* Reveal: sections blend in once, no per-row cadence */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }
}, { threshold: 0.18 });
document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

/* Header: hide on scroll down, show on scroll up; solid once past hero top */
(() => {
  const header = document.querySelector("header")!;
  let last = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    header.classList.toggle("scrolled", y > 24);
    header.classList.toggle("hidden", y > last + 4 && y > 120);
    if (Math.abs(y - last) > 4 || y < 120) last = y;
  }, { passive: true });
})();

/* Consent demo matrix */
(() => {
  const root = document.getElementById("consentMatrix");
  if (!root) return;
  const grants = new Set<string>(["encounter", "chemistry"]);
  const rows = [...root.querySelectorAll<HTMLButtonElement>("[data-scope]")];
  const denyBtn = document.getElementById("denyAll")!;
  const status = document.getElementById("consentStatus")!;
  const render = () => {
    rows.forEach((r) => {
      const on = grants.has(r.dataset.scope!);
      r.setAttribute("aria-pressed", String(on));
      r.classList.toggle("on", on);
    });
    const n = grants.size;
    status.textContent = n === 0 ? "all denied — denial always wins" : `${n} scope${n > 1 ? "s" : ""} granted · ledger appended`;
  };
  rows.forEach((r) => r.addEventListener("click", () => {
    const s = r.dataset.scope!;
    grants.has(s) ? grants.delete(s) : grants.add(s);
    render();
  }));
  denyBtn.addEventListener("click", () => { grants.clear(); render(); });
  render();
})();
