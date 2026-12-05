#!/usr/bin/env python3
"""OpenDesign variant builder v2. Durable: lives in workspace.
Dynamic daemon port (daemon log tail). Harvest from disk. 2 lanes."""
import subprocess, json, time, sys, os, threading, queue, urllib.request, re, glob

BASE = "/Users/mac/Founder-OS/WUMI/.od_batch"
CLI = ["/usr/local/bin/node", "/Applications/Open Design.app/Contents/Resources/app/prebundled/daemon/daemon-cli.mjs"]
DLOG = "/Users/mac/Library/Application Support/Open Design/namespaces/release-stable-intel/logs/daemon/latest.log"
PROJ_ROOT = "/Users/mac/Library/Application Support/Open Design/namespaces/release-stable-intel/data/projects"
MODEL = os.environ.get("OD_MODEL", "default")
OUTDIR = "/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system"
LOGF = f"{BASE}/batch_v3.log"
STATEF = f"{BASE}/state_v3.json"

VARIANTS = [
    # clinical-trust lens (Wumi-original, care rituals)
    ("01", "wumi-triage-tag", "6-of-13 phase triage board, Live tagged, rest In flight", "#0E3B2E #F6F1E7 #C62F2B", "condensed grotesk + tabular numerals", "triage-tag phase board", "tag-flip transition"),
    ("02", "wumi-consent-ledger", "patient decides who sees what, denial always wins", "#102A43 #FDFBF5 #1B7A4D", "ledger serif + mono consent log", "denial-wins consent switch", "toggle slide transition"),
    ("03", "wumi-prescription-pad", "CNIC-anchored records with scannable QR health card", "#1A3A5F #FFFFFF #2A9D8F", "prescription serif + dose mono", "QR health-card pad header", "focus-ring transition on QR"),
    ("04", "wumi-vitals-pulse", "PHI encrypted at rest, monitored like live vitals", "#0B1E2D #E8F6F1 #E63946", "mono vitals + calm sans body", "encrypted-rest vitals monitor strip", "pulse keyframes"),
    ("05", "wumi-lab-stamp", "748 security assertions passing, stamped Live", "#23395B #F2EFE6 #C1121F", "stamped mono + dense sans labels", "748-assertion lab stamp seal", "stamp-press scale keyframes"),
    ("06", "wumi-vaccination-card", "40 tables under row-level security, stamped dates", "#1D4D3A #FFF8E7 #D4A017", "card serif + stamped date mono", "40-table RLS vaccination grid", "dose-dot fill transition"),
    ("07", "wumi-ward-board", "26 immutable audit tables on the ward board", "#14213D #F4F1EA #2A9D8F", "ward-board sans + chalk mono", "26-table immutable audit board", "board-slide transition"),
    ("08", "wumi-qrcnic-card", "CNIC anchors record, patient controls every share", "#0F2A24 #FAF6EE #0E7C5A", "ID-card grotesk + QR mono", "scannable QR CNIC health card", "tilt-on-hover transition only"),
    ("09", "wumi-audit-suture", "denial always wins across every consent ledger", "#2B2D42 #FEFAE0 #9D0208", "suture mono + ledger serif", "immutable audit suture timeline", "thread draw via dashed-offset"),
    # pakistan-roots lens (heritage, premium, never kitsch)
    ("10", "indus-seal-grid", "Indus seals gridded for clinical trust", "#12395B #1B7FA6 #E9E1CC", "grotesk caps + neutral text sans", "seal-grid Live/In flight board", "staggered opacity-translate delays"),
    ("11", "charbagh-care-quarters", "charbagh quarters organize care calmly", "#0E4D3C #D9C5A0 #F7F3E8", "soft serif + neutral sans", "four-quarter 6-of-13 dashboard", "grid fade-scale 180ms ease-out"),
    ("12", "jali-consent-lattice", "jali lattice guards consent choices", "#0B2E4F #0E7C6B #EFF6F1", "tight sans + mono labels", "consent lattice, denial wins", "backdrop-blur toggle transition"),
    ("13", "nastaliq-flow-latin", "nastaliq rhythm softens Latin clinical text", "#14342B #2A9D8F #F5EFE0", "high-contrast flowing serif italics + sans", "patient-maxim banner", "underline draw via background-size"),
    ("14", "truck-floral-minimal", "truck florals distilled to precise accents", "#7A1E2B #0E4D3C #F6EEDD", "humanist sans + mono micro-labels", "QR card with motif border", "border-glow hover only"),
    ("15", "bahi-khata-ledger", "bahi-khata ledgers make audits legible", "#5C3D1E #D9C5A0 #FFFDF5", "book serif + tabular mono", "26-audit-table ledger", "row-highlight background transition"),
    ("16", "stamp-border-record", "postage borders frame records crisply", "#0F3A5D #B98A2F #F7F3E8", "grotesk + tight sans", "perforated shield, 40 RLS tables", "dashed border-offset march"),
    ("17", "monsoon-ward-rail", "monsoon green cools sandstone clinical surfaces", "#0E4D3C #C2A878 #EAF2EC", "calm sans + news serif", "ward status rail, In flight label", "sticky blur-background transition"),
    ("18", "denial-wins-trust", "maxim trust strip citing 748 assertions", "#102A43 #1B7FA6 #D9E8E2", "grotesk + neutral sans", "748-assertion trust strip", "shimmer via opacity transition"),
    # motion-material lens (CSS-only motion defines system)
    ("19", "ledger-ink-draw", "paper clinic ledger redraws itself live in ink", "#101E1A #EDE6D3 #C9A227", "transitional serif + mono", "748-assertion ledger masthead", "stroke-dashoffset draw-in reveals"),
    ("20", "breath-ward-rail", "interface breathes with patient vitals rhythm", "#071C1E #E6F2ED #00C2A8", "grotesk + reading serif", "Live vitals rail with pulse dot", "ECG pulse-ring keyframes"),
    ("21", "wax-seal-consent", "consent stamped like wax, denial always wins", "#1A0F0F #F3E9D7 #B02A1E", "old-style serif + neutral sans", "consent-maxim wax-seal card", "stamp-press scale plus ink-bleed"),
    ("22", "dossier-paper-stack", "patient dossiers stack, shuffle, stamp in order", "#1E1B12 #F2EBD8 #2D5A3D", "source serif + mono", "CNIC+QR dossier card with tabs", "stacked-cards translate plus shadow"),
    ("23", "oscilloscope-signal", "records travel as oscilloscope signals", "#050D14 #D7E8E0 #3DFFA2", "mono + serif display", "40-RLS-tables signal-grid map", "dash-march traces plus marquee ticks"),
    ("24", "qr-scan-sweep", "every check-in opens with a QR scan sweep", "#0C1411 #FFFFFF #0EA472", "tight sans + mono", "CNIC+QR card with scanline", "scanline sweep plus focus-blur"),
    ("25", "audit-trail-timeline", "26 audit tables unspool as timeline thread", "#14110A #F5EFE0 #8A6D1B", "source serif + mono", "26-table timeline rail", "line-grow plus dot-pop"),
    ("26", "prescription-slip-tear", "prescriptions tear off like paper slips", "#FFFFFF #1B2A22 #E4572E", "hand serif + grotesk", "prescription-slip encounter card", "perforation tear translate-rotate"),
    ("27", "pharmacy-crossfade", "pharmacy rails crossfade script to dispense", "#0E1F2A #EAF4F1 #4EA8FF", "general sans + serif italic", "In flight pharmacy tracker", "opacity-blur crossfade plus marquee"),
]

PROMPT_TMPL = '''CRITICAL EXECUTION RULE: Your FIRST action must be invoking your file-write tool to create "variant-{num}-{slug}.html". Do not reply with plans, descriptions, or meta text. Do not ask questions. Write the complete HTML file, then reply with a one-line confirmation only.

Build ONE full design-system showcase page as a single self-contained HTML file: "variant-{num} · {slug}" for Wumi Health (Pakistan digital health: clinic OS + CNIC-anchored consent-governed patient records + labs/pharmacy rails).

ORIGINALITY BAN (hard rule): this must be a Wumi-original system. NEVER clone, echo, or restyle Vercel, Supabase, Stripe, Notion, shadcn, Material, IBM Carbon, Linear, Intercom, Raycast, Framer, GitHub-dark, or generic monochrome-minimal / dark-purple-SaaS aesthetics. If it could pass for one of those brands, it fails.

VARIANT IDENTITY (follow exactly):
- Narrative: {nar}
- Palette: {pal} (derive supporting neutrals yourself; show every hex used)
- Type: {typ} — system and web-safe font stacks ONLY, never webfonts
- Signature component: {sig}
- Signature motion: {mot} — CSS keyframes/transitions only, honor prefers-reduced-motion.

CRAFT BAR (non-negotiable — a 3rd-grader could NOT build this):
- CUSTOM COMPONENTS ONLY. Every component is a bespoke composition: layered pseudo-elements,
  CSS-drawn motifs (stamps, seals, lattices, threads, pulse rings, scanlines, perforations),
  conic/radial-gradient textures, box-shadow stacking, clip-path shapes, counter-animation,
  or a structural pattern no library ships. ZERO stock-looking buttons/cards/inputs. If a
  component could be copied from a basic HTML tutorial, it FAILS — rebuild it.
- 30+ named CSS classes per component family; 12+ distinct text classes with custom
  line-heights/letter-spacing/weights; 8+ section-scoped keyframe/transition patterns.
- Signature motif: ONE motif from the variant identity (seal, lattice, suture, triage tag,
  scanline...) used 3+ times at different scales — nameable in one word.
- Real interactions where CSS allows: hover state changes on EVERY interactive element,
  animated data displays, simulated live states, focus-visible rings.
- Density: content-rich, no dead whitespace, no empty heroes. Real Wumi numbers only.

MANDATORY SECTIONS (every one required, in order):
1. Masthead: "Wumi Health — Design System", variant label "variant-{num} · {slug}", generated-in-OpenDesign tag
2. Principles: 4 design principles rows
3. Palette: full swatch grid with hex codes
4. Type scale: display/h1/h2/body/small/mono specimens with px values
5. Spacing, radii, elevation tokens
6. Buttons: primary/secondary/ghost/pill/small/icon/disabled — all states
7. Inputs: text/email/select/textarea/search/checkbox/radio/toggle + CNIC format mask 42201-1234567-1
8. Badges: Live (green), In flight (amber), Alert (red)
9. Progress, spinner, pulse, skeleton loaders
10. Data: stat "748" mono (security assertions passing), patient-queue table with rows A. Raza/S. Malik/M. Iqbal, masked CNICs, avatar initials
11. Nav: pill navbar, tabs, breadcrumbs, pagination
12. Feedback: alert banner, toast, modal, empty state, tooltip
13. Marketing: hero panel, editorial row, 6-module bento (Live + In flight modules only), stats band, marquee "One record · CNIC-anchored · Consent-governed · Immutable audit · Patient-owned", footer
14. Product frame: dashboard mock — chrome + sidebar + patient queue
15. Wumi-specific: consent-ledger entry "Consent granted — clinician access" + QR health-card chip
16. Do/Don't rules: 6 pairs
17. Footer meta: "variant-{num} · {slug} · generated in OpenDesign"

Self-contained: inline CSS only, system/web-safe fonts only, no external requests, no JS frameworks (motion via CSS keyframes/transitions only, with prefers-reduced-motion fallbacks). Status vocabulary: exactly two labels — "Live" / "In flight". No fabricated numbers: 748 security assertions, 40 tables RLS, 26 immutable audit tables, 6 of 13 phases only.'''

lock = threading.Lock()
def log(msg):
    with lock:
        line = f"{time.strftime('%m-%d %H:%M:%S')} {msg}"
        print(line, flush=True)
        open(LOGF, "a").write(line + "\n")

def daemon_port():
    try:
        t = open(DLOG).read()
        m = re.findall(r'"url": "http://127\.0\.0\.1:(\d+)"', t)
        if m: return m[-1]
    except: pass
    return None

class MCP:
    def __init__(self):
        port = None
        for _ in range(30):
            port = daemon_port()
            if port:
                try:
                    urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=3).read()
                    break
                except: pass
            time.sleep(5)
        if not port: raise RuntimeError("no daemon")
        self.url = f"http://127.0.0.1:{port}"
        self.port = port
        self.p = subprocess.Popen(CLI + ["mcp", "--daemon-url", self.url],
            stdin=subprocess.PIPE, stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL, text=True, bufsize=1)
        self.send({"jsonrpc":"2.0","id":1,"method":"initialize","params":{
            "protocolVersion":"2024-11-05","capabilities":{},
            "clientInfo":{"name":"batch","version":"2"}}})
        self.recv()
        self.send({"jsonrpc":"2.0","method":"notifications/initialized"})
        log(f"mcp up on :{port}")
    def send(self, o):
        self.p.stdin.write(json.dumps(o)+"\n"); self.p.stdin.flush()
    def recv(self):
        while True:
            line = self.p.stdout.readline()
            if not line: raise RuntimeError("mcp eof")
            try: return json.loads(line)
            except: continue
    def call(self, name, args):
        self.send({"jsonrpc":"2.0","id":99,"method":"tools/call",
                   "params":{"name":name,"arguments":args}})
        r = self.recv()
        if "result" not in r: return {"error": str(r)[:200]}
        txt = r["result"]["content"][0]["text"]
        try: return json.loads(txt)
        except: return {"text": txt}
    def alive(self):
        return self.p.poll() is None

def build(mcp, num, slug, nar, pal, typ, sig, mot):
    project_name = f"Wumi Variant {num} — {slug.replace('-', ' ').title()}"
    proj = mcp.call("create_project", {"name": project_name,
                                       "skill": "frontend-skill"})
    pid = (proj.get("project") or {}).get("id")
    if not pid: return False, f"no pid {str(proj)[:150]}"
    log(f"[{num}] proj {pid[-4:]} start")
    run = mcp.call("start_run", {"project": pid, "skill": "frontend-skill",
        "skills": ["emilkowalski-motion", "theme-factory"],
        "agent": "opencode", "model": MODEL,
        "prompt": PROMPT_TMPL.format(num=num, slug=slug, nar=nar, pal=pal, typ=typ, sig=sig, mot=mot)})
    rid = run.get("runId") or (run.get("run") or {}).get("id")
    if not rid: return False, f"no runId {str(run)[:150]}"
    last = None
    for i in range(240):  # 40 min cap
        time.sleep(10)
        try:
            st = mcp.call("get_run", {"runId": rid})
        except Exception as e:
            return False, f"mcp died {e}"
        s = st.get("status") or (st.get("run") or {}).get("status")
        if s != last: log(f"[{num}] {i*10}s {s}"); last = s
        if s in ("succeeded", "success"): return harvest(pid, num, slug)
        if s in ("failed", "cancelled", "error"): return False, f"run {s}"
        if not mcp.alive(): return False, "mcp proc died"
    return False, "timeout"

def harvest(pid, num, slug):
    # scan disk — daemon writes artifacts into project dir
    for _ in range(6):
        time.sleep(5)
        cands = glob.glob(f"{PROJ_ROOT}/{pid}/**/*.html", recursive=True)
        cands = [c for c in cands if os.path.getsize(c) > 8000]
        if cands:
            src = max(cands, key=os.path.getsize)
            blob = open(src, "rb").read()
            out = f"{OUTDIR}/variant-{num}-{slug}.html"
            open(out, "wb").write(blob)
            log(f"[{num}] DONE {len(blob)}B <- {os.path.basename(src)}")
            return True, f"{len(blob)}B"
    # fallback: API fetch
    port = daemon_port()
    if port:
        try:
            files = json.loads(urllib.request.urlopen(
                f"http://127.0.0.1:{port}/api/projects/{pid}/files", timeout=20).read())
            htmls = sorted([f for f in files.get("files", []) if f["name"].endswith(".html")],
                           key=lambda f: f.get("size", 0), reverse=True)
            if htmls:
                blob = urllib.request.urlopen(
                    f"http://127.0.0.1:{port}/api/projects/{pid}/files/{htmls[0]['name']}",
                    timeout=30).read()
                if len(blob) > 8000:
                    open(f"{OUTDIR}/variant-{num}-{slug}.html", "wb").write(blob)
                    log(f"[{num}] DONE(api) {len(blob)}B")
                    return True, f"{len(blob)}B api"
        except Exception as e:
            pass
    return False, "no artifact"

def worker(q, state, wid):
    mcp = None
    while True:
        try: v = q.get_nowait()
        except queue.Empty: return
        num, slug, nar, pal, typ, sig, mot = v
        if state.get(num, {}).get("ok"):
            q.task_done(); continue
        try:
            for attempt in (1, 2, 3):
                try:
                    if mcp is None or not mcp.alive(): mcp = MCP()
                    ok, info = build(mcp, num, slug, nar, pal, typ, sig, mot)
                except Exception as e:
                    ok, info = False, f"exc {str(e)[:120]}"
                    mcp = None
                if ok: break
                log(f"[{num}] fail a{attempt}: {info}")
                time.sleep(15)
            state[num] = {"ok": ok, "info": info, "slug": slug}
            with lock: json.dump(state, open(STATEF, "w"), indent=1)
        except Exception as e:
            log(f"[{num}] OUTER {e}"); mcp = None
        q.task_done()

def main():
    os.makedirs(BASE, exist_ok=True)
    state = json.load(open(STATEF)) if os.path.exists(STATEF) else {}
    q = queue.Queue()
    todo = [v for v in VARIANTS if not state.get(v[0], {}).get("ok")]
    limit = int(os.environ.get("OD_LIMIT", "0"))
    if limit: todo = todo[:limit]
    for v in todo: q.put(v)
    log(f"batch start: {len(todo)} todo, model {MODEL}")
    ts = [threading.Thread(target=worker, args=(q, state, i), daemon=True) for i in range(2)]
    [t.start() for t in ts]
    q.join()
    ok = sum(1 for k in state if state[k].get("ok"))
    log(f"BATCH END ok={ok}/{len(VARIANTS)}")

if __name__ == "__main__":
    main()
