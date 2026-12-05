"""Real CDP mouse/wheel input, a passive rAF cadence pass and an isolated step-response pass."""

import argparse, asyncio, base64, csv, gzip, hashlib, json, math, platform, threading, time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re
from playwright.async_api import async_playwright

HERE = Path(__file__).resolve().parent
W, H = 1440, 900
PERIOD = 1000 / 60
CHROME = "/opt/pw-browsers/chromium-1243/chrome-linux64/chrome"
CATEGORIES = "devtools.timeline,blink.user_timing,benchmark,latencyInfo,disabled-by-default-devtools.timeline.frame"
PHASES = (
    "hover_enter",
    "sustained_circles",
    "rapid_reversals",
    "leave_reenter",
    "stationary_scroll",
)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def quant(data, q):
    if not data:
        return None
    s = sorted(data)
    pos = (len(s) - 1) * q
    a = int(pos)
    b = math.ceil(pos)
    return round(s[a] * (1 - (pos - a)) + s[b] * (pos - a), 2)


def sha(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()


def homepage_hashes(dist):
    index = dist / "index.html"
    linked = set(
        re.findall(r'(?:src|href)="(/(?:assets|fonts)/[^"?#]+)', index.read_text())
    )
    files = ["index.html", *(uri.lstrip("/") for uri in sorted(linked))]
    return {name: sha(dist / name) for name in files if (dist / name).is_file()}


def stats(d):
    return {
        "p50": quant(d, 0.5),
        "p95": quant(d, 0.95),
        "max": round(max(d), 2) if d else None,
    }


PASSIVE = """()=>{
 const out=window.__probe={frame:[],event:[],phases:[],long:[],phase:null};
 new PerformanceObserver(list=>{for(const e of list.getEntries())out.long.push([e.startTime,e.duration])}).observe({type:'longtask',buffered:true});
 const seen=e=>out.event.push([out.phase,e.type,e.timeStamp,performance.now(),e.clientX,e.clientY]);
 window.addEventListener('pointermove',seen,{passive:true,capture:true});
 window.addEventListener('wheel',seen,{passive:true,capture:true});
 out.switch=name=>{let now=performance.now();out.phase=name;out.phases.push([name,now]);performance.mark('wumi:'+name)};
 function sample(t){out.frame.push([out.phase,t]);requestAnimationFrame(sample)}requestAnimationFrame(sample);
}"""


async def to(session, x, y):
    await session.send(
        "Input.dispatchMouseEvent",
        {"type": "mouseMoved", "x": x, "y": y, "pointerType": "mouse"},
    )


async def wheel(session, dy):
    await session.send(
        "Input.dispatchMouseEvent",
        {"type": "mouseWheel", "x": 1030, "y": 385, "deltaX": 0, "deltaY": dy},
    )


async def sequence(page, session):
    await to(session, 5, 8)
    await page.wait_for_timeout(150)

    async def phase(n):
        await page.evaluate("name=>__probe.switch(name)", n)

    await phase("hover_enter")
    await to(session, 1060, 340)
    await asyncio.sleep(0.75)

    async def points(path, n, dt):
        # A browser can back-pressure dispatch. Keep the exact sample count and report received events.
        for i in range(n):
            t0 = time.perf_counter()
            x, y = path(i)
            await to(session, x, y)
            await asyncio.sleep(max(0, dt - (time.perf_counter() - t0)))

    await phase("sustained_circles")
    await points(
        lambda i: (
            1020 + 185 * math.cos(i * 2 * math.pi / 45),
            360 + 110 * math.sin(i * 2 * math.pi / 45),
        ),
        150,
        1 / 60,
    )
    await phase("rapid_reversals")
    await points(
        lambda i: (
            820 + 350 * ((i % 12) / 6 if i % 12 <= 6 else (12 - i % 12) / 6),
            360,
        ),
        108,
        1 / 60,
    )
    await phase("leave_reenter")
    for i in range(4):
        await to(session, 1110, 360)
        await asyncio.sleep(0.12)
        await to(session, 1110, 16)
        await asyncio.sleep(0.12)
    await phase("stationary_scroll")
    await to(session, 1030, 385)
    for dy in [24] * 10 + [-24] * 10:
        await wheel(session, dy)
        await asyncio.sleep(0.045)
    await asyncio.sleep(0.30)
    await phase("finish")


async def trace_start(session):
    await session.send(
        "Tracing.start",
        {
            "categories": CATEGORIES,
            "transferMode": "ReturnAsStream",
            "options": "record-until-full",
        },
    )


async def trace_end(session, path):
    finished = asyncio.get_running_loop().create_future()
    session.once("Tracing.tracingComplete", lambda d: finished.set_result(d))
    await session.send("Tracing.end")
    stream = (await asyncio.wait_for(finished, 15))["stream"]
    with gzip.open(path, "wb", compresslevel=5) as w:
        while True:
            chunk = await session.send("IO.read", {"handle": stream, "size": 1048576})
            w.write(
                base64.b64decode(chunk["data"])
                if chunk.get("base64Encoded")
                else chunk["data"].encode()
            )
            if chunk["eof"]:
                break
    await session.send("IO.close", {"handle": stream})


def metrics(data):
    windows = {}
    phases = data["phases"]
    for i, (name, start) in enumerate(phases[:-1]):
        end = phases[i + 1][1]
        frames = [t for _, t in data["frame"] if start <= t < end]
        intervals = [b - a for a, b in zip(frames, frames[1:])]
        longs = [
            duration for t, duration in data["long"] if t < end and t + duration > start
        ]
        events = [e for e in data["event"] if e[0] == name]
        windows[name] = {
            "frames": len(frames),
            "durationMs": round(end - start, 1),
            "frameMs": stats(intervals),
            "missed60HzSlots": sum(max(0, round(dt / PERIOD) - 1) for dt in intervals),
            "over25ms": sum(dt > 25 for dt in intervals),
            "longTasks": len(longs),
            "maxLongTaskMs": max(longs, default=0),
            "events": len(events),
        }
    return windows


# For settled jumps only, read a fixed point pair from the actual etched SVG. This samples
# layout-observable position, not display photons. These reads are excluded from cadence runs.
async def step_pass(page, session):
    await page.evaluate("window.scrollTo(0,0)")
    await to(session, 870, 360)
    await asyncio.sleep(0.9)
    readings = []
    for x in (1170, 870, 1170, 870):
        await page.evaluate(
            """()=>{const target=document.querySelector('.hp-seal .hp-threads')||document.querySelector('.hp-seal');
    const get=()=>{const m=target.getScreenCTM();return [m.a*120+m.c*50+m.e,m.b*120+m.d*50+m.f,m.e,m.f]};
    const p=window.__step={start:get(),samples:[],event:null,dispatch:null,until:0};
    function probe(){p.samples.push([performance.now(),...get()]);if(!p.event||performance.now()<p.until)requestAnimationFrame(probe)}
    window.addEventListener('pointermove',e=>{p.event=e.timeStamp;p.dispatch=performance.now();p.until=p.dispatch+700;requestAnimationFrame(probe)},{once:true,passive:true,capture:true});
  }"""
        )
        await to(session, x, 360)
        await asyncio.sleep(0.79)
        v = await page.evaluate("window.__step")
        start = v["start"]
        samples = v["samples"]
        end = samples[-1][1:]
        delta = [b - a for a, b in zip(start, end)]
        norm = sum(d * d for d in delta)
        assert norm > 1, (start, end)
        fractions = [
            (
                row[0] - v["event"],
                sum((k - a) * d for k, a, d in zip(row[1:], start, delta)) / norm,
            )
            for row in samples
        ]

        def lag(threshold):
            return next((round(t, 2) for t, f in fractions if f >= threshold), None)

        readings.append(
            {
                "fromEventToDispatchMs": round(v["dispatch"] - v["event"], 2),
                "first5pctMs": lag(0.05),
                "halfMs": lag(0.5),
                "settled95pctMs": lag(0.95),
                "frameSamples": len(samples),
                "normPx": round(math.sqrt(norm), 2),
            }
        )
    return readings


async def do(args, addr):
    outdir = HERE / args.tag
    outdir.mkdir(exist_ok=True)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(
            executable_path=CHROME,
            headless=True,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        machine = await browser.new_browser_cdp_session()
        system = await machine.send("SystemInfo.getInfo")
        info = {
            "chromium": browser.version,
            "platform": platform.platform(),
            "gpu": system["gpu"]["devices"],
            "gpuStatus": system["gpu"]["featureStatus"],
            "renderer": system["gpu"]["auxAttributes"].get("glRenderer"),
            "commandLine": system.get("commandLine", ""),
            "source": str(args.dist),
            "inputViewport": [W, H],
            "dpr": 1,
            "timerModelHz": 60,
            "inputTargetHz": 60,
            "cpuThrottle": 1,
            "reducedMotion": "no-preference",
            "theme": "dark",
            "network": "loopback, direct static assets",
            "hostCPUQuota": (Path("/sys/fs/cgroup/cpu.max").read_text().strip() if Path("/sys/fs/cgroup/cpu.max").exists() else "cgroup v1; 4 CPUs"),
            "sourceHashes": homepage_hashes(args.dist),
        }
        (outdir / "environment.json").write_text(json.dumps(info, indent=2))
        runs = []
        for rep in range(args.runs):
            ctx = await browser.new_context(
                viewport={"width": W, "height": H},
                device_scale_factor=1,
                color_scheme="dark",
                reduced_motion="no-preference",
                service_workers="block",
            )
            pg = await ctx.new_page()
            session = await ctx.new_cdp_session(pg)
            await pg.goto(addr + "/", wait_until="load")
            await pg.evaluate("document.fonts.ready")
            await pg.wait_for_timeout(3650)
            await pg.evaluate(PASSIVE)
            await trace_start(session)
            await sequence(pg, session)
            await trace_end(session, outdir / f"trace-{rep+1}.json.gz")
            data = await pg.evaluate(
                "()=>({frame:__probe.frame,event:__probe.event,long:__probe.long,phases:__probe.phases})"
            )
            ms = metrics(data)
            steps = await step_pass(pg, session)
            entry = {"run": rep + 1, "phases": ms, "stepResponse": steps}
            (outdir / f"run-{rep+1}.json").write_text(json.dumps(entry, indent=2))
            (outdir / f"samples-{rep+1}.json.gz").write_bytes(
                gzip.compress(json.dumps(data, separators=(",", ":")).encode())
            )
            runs.append(entry)
            print(
                "run",
                rep + 1,
                "circles",
                ms["sustained_circles"],
                "settle-ms",
                [s["settled95pctMs"] for s in steps],
                flush=True,
            )
            await ctx.close()
        await browser.close()
    with (outdir / "phases.csv").open("w") as f:
        w = csv.writer(f)
        w.writerow(
            [
                "run",
                "phase",
                "duration_ms",
                "frames",
                "p50_ms",
                "p95_ms",
                "max_ms",
                "missed_60_hz_slots",
                "long_tasks",
                "events",
            ]
        )
        for r in runs:
            for name, m in r["phases"].items():
                w.writerow(
                    [
                        r["run"],
                        name,
                        m["durationMs"],
                        m["frames"],
                        *m["frameMs"].values(),
                        m["missed60HzSlots"],
                        m["longTasks"],
                        m["events"],
                    ]
                )
    summaries = {}
    for name in PHASES:
        raw = [
            json.loads(
                gzip.decompress((outdir / f"samples-{r+1}.json.gz").read_bytes())
            )
            for r in range(args.runs)
        ]
        d = []
        for data in raw:
            idx = next(i for i, (p, _) in enumerate(data["phases"]) if p == name)
            start = data["phases"][idx][1]
            end = data["phases"][idx + 1][1]
            f = [v for _, v in data["frame"] if start <= v < end]
            d.extend(bb - aa for aa, bb in zip(f, f[1:]))
        summaries[name] = {
            **stats(d),
            "intervals": len(d),
            "missed60HzSlots": sum(max(0, round(dt / PERIOD) - 1) for dt in d),
            "longTasks": sum(r["phases"][name]["longTasks"] for r in runs),
        }
    steps = [s for r in runs for s in r["stepResponse"]]
    result = {
        "runs": args.runs,
        "phaseSummary": summaries,
        "stepResponseMs": {
            k: stats([x[k] for x in steps if x[k] is not None])
            for k in [
                "fromEventToDispatchMs",
                "first5pctMs",
                "halfMs",
                "settled95pctMs",
            ]
        },
    }
    (outdir / "summary.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result), flush=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("tag")
    ap.add_argument("dist", type=Path)
    ap.add_argument("--runs", type=int, default=3)
    args = ap.parse_args()
    args.dist = args.dist.resolve()
    http = ThreadingHTTPServer(("127.0.0.1", 0), partial(Quiet, directory=args.dist))
    th = threading.Thread(target=http.serve_forever, daemon=True)
    th.start()
    try:
        asyncio.run(do(args, "http://127.0.0.1:" + str(http.server_port)))
    finally:
        http.shutdown()
        http.server_close()
        th.join()


if __name__ == "__main__":
    main()
