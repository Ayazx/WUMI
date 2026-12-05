#!/usr/bin/env python3
"""OpenDesign variant builder v2. Durable: lives in workspace.
Dynamic daemon port (daemon log tail). Harvest from disk. 2 lanes."""
import subprocess, json, time, sys, os, threading, queue, urllib.request, re, glob

BASE = "/Users/mac/Founder-OS/WUMI/.od_batch"
CLI = ["/usr/local/bin/node", "/Applications/Open Design.app/Contents/Resources/app/prebundled/daemon/daemon-cli.mjs"]
DLOG = "/Users/mac/Library/Application Support/Open Design/namespaces/release-stable-intel/logs/daemon/latest.log"
PROJ_ROOT = "/Users/mac/Library/Application Support/Open Design/namespaces/release-stable-intel/data/projects"
MODEL = os.environ.get("OD_MODEL", "nvidia/moonshotai/kimi-k3")
OUTDIR = "/Users/mac/Founder-OS/WUMI/wumi-health-launchpad/docs/design-system"
LOGF = f"{BASE}/batch.log"
STATEF = f"{BASE}/state.json"

VARIANTS = [
    ("08", "night-circuit", "hud", "navy/cyan-glow HUD cockpit"),
    ("09", "sandstone-editorial", "warm-editorial", "warm artisanal paper, bronze accents"),
    ("11", "hospital-blue", "cisco", "Cerner-class enterprise clinical blue, dense and rigorous"),
    ("12", "acid-maximal", "neon", "black canvas drenched in acid neon, maximal intensity"),
    ("13", "material-matte", "material", "Google Material 3 matte clinic cards"),
    ("14", "shadcn-stone", "shadcn", "neutral stone shadcn/ui system"),
    ("15", "notion-paper", "notion", "calm docs-style productivity"),
    ("16", "supabase-forest", "supabase", "dark slate + emerald dashboard"),
    ("17", "stripe-spectrum", "stripe", "refined gradients, payment-grade precision"),
    ("18", "vercel-eclipse", "vercel", "pure black-white geometric minimal"),
    ("19", "intercom-blue", "intercom", "friendly SaaS blue, chat-native"),
    ("20", "raycast-violet", "raycast", "dark violet command-bar aesthetic"),
    ("21", "framer-play", "framer", "playful modern marketing-site energy"),
    ("22", "glass-frost", "glassmorphism", "frosted glass panels, blur, translucency"),
    ("23", "elegant-ivory", "elegant", "ivory serif editorial luxury"),
    ("24", "ibm-carbon", "ibm", "Carbon design system, cool-gray enterprise grid"),
    ("25", "hashicorp-vault", "hashicorp", "dark security-infrastructure console"),
    ("26", "retro-amber", "retro", "CRT amber phosphor terminal nostalgia"),
    ("27", "minimal-monolith", "minimal", "extreme reduction, single ink"),
]

PROMPT_TMPL = '''CRITICAL EXECUTION RULE: Your FIRST action must be invoking your file-write tool to create "variant-{num}-{slug}.html". Do not reply with plans, descriptions, or meta text. Do not ask questions. Write the complete HTML file, then reply with a one-line confirmation only.

Build ONE full design-system showcase page as a single self-contained HTML file: "variant-{num} · {slug}" for Wumi Health (Pakistan digital health: clinic OS + CNIC-anchored consent-governed patient records). Design system: {ds} — {desc}.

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

Self-contained: inline CSS only, system/web-safe fonts only, no external requests, no JS frameworks. Status vocabulary: exactly two labels — "Live" / "In flight". No fabricated numbers: 748 security assertions, 40 tables RLS, 26 immutable audit tables only.'''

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

def build(mcp, num, slug, ds, desc):
    proj = mcp.call("create_project", {"name": f"Wumi DS {num} {slug}",
                                       "designSystem": ds, "skill": "frontend-skill"})
    pid = (proj.get("project") or {}).get("id")
    if not pid: return False, f"no pid {str(proj)[:150]}"
    log(f"[{num}] proj {pid[-4:]} start")
    run = mcp.call("start_run", {"project": pid, "skill": "frontend-skill",
        "agent": "opencode", "model": MODEL,
        "prompt": PROMPT_TMPL.format(num=num, slug=slug, ds=ds, desc=desc)})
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
        num, slug, ds, desc = v
        if state.get(num, {}).get("ok"):
            q.task_done(); continue
        try:
            for attempt in (1, 2, 3):
                try:
                    if mcp is None or not mcp.alive(): mcp = MCP()
                    ok, info = build(mcp, num, slug, ds, desc)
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
    for v in todo: q.put(v)
    log(f"batch start: {len(todo)} todo, model {MODEL}")
    ts = [threading.Thread(target=worker, args=(q, state, i), daemon=True) for i in range(2)]
    [t.start() for t in ts]
    q.join()
    ok = sum(1 for k in state if state[k].get("ok"))
    log(f"BATCH END ok={ok}/{len(VARIANTS)}")

if __name__ == "__main__":
    main()
