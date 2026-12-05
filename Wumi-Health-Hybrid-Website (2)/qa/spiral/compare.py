"""Compile the before/after metrics and package the actual traces and reproduction scripts."""

import csv
import hashlib
import json
from pathlib import Path
import zipfile
from measure import quant

HERE = Path(__file__).resolve().parent
NAMES = {
    "hover_enter": "Hover enter",
    "sustained_circles": "Sustained circles",
    "rapid_reversals": "Rapid reversals",
    "leave_reenter": "Leave and re-enter",
    "stationary_scroll": "Scroll, pointer still",
}


def load_result(tag):
    folder = HERE / tag
    summary = json.loads((folder / "summary.json").read_text())
    with (folder / "trace-detail.csv").open() as stream:
        summary["traceRows"] = list(csv.DictReader(stream))
    with (folder / "presentation-samples.csv").open() as stream:
        summary["presentation"] = list(csv.DictReader(stream))
    return summary


def write_phase_csv(results):
    cols = [
        "phase",
        "version",
        "median_ms",
        "p95_ms",
        "worst_ms",
        "measured_intervals",
        "missed_60hz_slots",
        "missed_slot_pct",
        "long_tasks",
    ]
    with (HERE / "comparison.csv").open("w") as stream:
        writer = csv.writer(stream)
        writer.writerow(cols)
        for phase, label in NAMES.items():
            for tag, result in results.items():
                phase_stats = result["phaseSummary"][phase]
                missed = phase_stats["missed60HzSlots"]
                intervals = phase_stats["intervals"]
                writer.writerow(
                    [
                        label,
                        tag,
                        phase_stats["p50"],
                        phase_stats["p95"],
                        phase_stats["max"],
                        intervals,
                        missed,
                        round(100 * missed / (missed + intervals), 2),
                        phase_stats["longTasks"],
                    ]
                )


def build_summary(results):
    before, after = results.values()
    rows = []
    for phase, label in NAMES.items():
        a, b = [result["phaseSummary"][phase] for result in (before, after)]
        rows.append(
            f"| {label} | {a['p50']:.1f} / {a['p95']:.1f} | {b['p50']:.1f} / {b['p95']:.1f} | {a['missed60HzSlots']} / {b['missed60HzSlots']} | {a['longTasks']} / {b['longTasks']} |"
        )

    step_rows = []
    for field, label in [
        ("fromEventToDispatchMs", "Pointer event to listener"),
        ("first5pctMs", "First 5% of displacement"),
        ("halfMs", "50% of displacement"),
        ("settled95pctMs", "95% of displacement"),
    ]:
        a, b = [result["stepResponseMs"][field] for result in (before, after)]
        step_rows.append(
            f"| {label} | {a['p50']:.1f} / {a['p95']:.1f} | {b['p50']:.1f} / {b['p95']:.1f} |"
        )

    latency_rows = []
    for phase in ("sustained_circles", "rapid_reversals"):
        cells = []
        for result in (before, after):
            samples = [
                float(r["input_to_trace_display_ms"])
                for r in result["presentation"]
                if r["phase"] == phase
            ]
            cells.append(
                f"{quant(samples, .5):.1f} / {quant(samples, .95):.1f} ({len(samples)})"
            )
        latency_rows.append(f"| {NAMES[phase]} | {cells[0]} | {cells[1]} |")

    trace_rows = []

    def span(result, field):
        values = [
            float(r[field])
            for r in result["traceRows"]
            if r["phase"] == "sustained_circles"
        ]
        fmt = lambda value: f"{value:.2f}".rstrip("0").rstrip(".")
        if min(values) == max(values):
            return fmt(values[0])
        return fmt(min(values)) + "–" + fmt(max(values))

    for field, label in [
        ("Layout_events", "Layout events"),
        ("Paint_events", "Paint events"),
        ("style_element_median", "Median elements per style update"),
        ("UpdateLayoutTree_ms", "Total style-update time (ms)"),
        (
            "mouse_to_trace_display_p50",
            "Median pointer-to-compositor presentation (ms)",
        ),
        ("dropped_markers", "Chrome dropped-frame markers, includes partial updates"),
    ]:
        trace_rows.append(f"| {label} | {span(before,field)} | {span(after,field)} |")

    return "\n".join(
        [
            "# Homepage hero interaction profile",
            "",
            "Three runs per production build. Each ran in Chromium 156 at 1440 × 900 CSS px using the same headless software compositor and 60 Hz virtual display timing. The baseline is the previous published preview. The candidate is the rebuilt website.",
            "",
            "## Animation-frame cadence",
            "",
            "| Gesture | Baseline median / p95 (ms) | Candidate median / p95 (ms) | Missed refresh slots, before / after | Long tasks, before / after |",
            "| --- | ---: | ---: | ---: | ---: |",
            *rows,
            "",
            "Slot estimates use successive rAF timestamps, pooled across the three runs. Elapsed gesture lengths can differ because the driver waits for each dispatched input. The CSV includes interval counts and missed-slot percentages. Long tasks are main-thread tasks of at least 50 ms.",
            "",
            "## Pointer step response",
            "",
            "Twelve settled 300 px jumps per build. Values measure time from the browser pointer event to the sampled geometry of the visible engraving.",
            "",
            "| Milestone | Baseline median / p95 (ms) | Candidate median / p95 (ms) |",
            "| --- | ---: | ---: |",
            *step_rows,
            "",
            "## Pointer-to-presentation latency",
            "",
            "Chrome associates individual mouse events with a compositor frame. The intervals below run from those events to the linked headless display presentation. Geometry sampling above measures a separate property of the engraving, using step inputs.",
            "",
            "| Gesture | Baseline median / p95 in ms (events) | Candidate median / p95 in ms (events) |",
            "| --- | ---: | ---: |",
            *latency_rows,
            "",
            "## Chrome trace diagnostics",
            "",
            "The table gives the range across three runs, each with 150 circle input points. The presentation estimate uses Chrome’s paired mouse EventLatency slices that carry a display trace ID.",
            "",
            "| During sustained circles | Baseline | Candidate |",
            "| --- | ---: | ---: |",
            *trace_rows,
            "",
            "The raw CDP traces retain each phase marker. The per-run trace CSV includes the number of contributing presentation-linked events and the count of partial frame updates. See METHOD.md for workload, host details and reproduction steps.",
            "",
        ]
    )


def build_intro(results):
    before, after = results.values()

    def circle_stats(result):
        samples = [
            float(row["input_to_trace_display_ms"])
            for row in result["presentation"]
            if row["phase"] == "sustained_circles"
        ]
        layouts = [
            int(row["Layout_events"])
            for row in result["traceRows"]
            if row["phase"] == "sustained_circles"
        ]
        counts = (
            str(min(layouts))
            if min(layouts) == max(layouts)
            else f"{min(layouts)}–{max(layouts)}"
        )
        return (
            result["stepResponseMs"]["settled95pctMs"]["p50"],
            quant(samples, 0.5),
            counts,
        )

    b_step, b_mouse, b_layout = circle_stats(before)
    a_step, a_mouse, a_layout = circle_stats(after)
    return (
        f"<p>A quick pointer step took a median <strong>{a_step:.1f} ms</strong> to reach 95% of its final position on the candidate, down from {b_step:.1f} ms on the approved version. The foreground consent controls stay still as the engraved plate and its rim reflection follow the pointer.</p>\n"
        f"<p>During circles, median input-to-compositor presentation fell from {b_mouse:.1f} to {a_mouse:.1f} ms. Each 150-point circle run generated {b_layout} layout events on the approved page and {a_layout} on the candidate. Three runs per build used the same input path at 1440 × 900 in Chromium 156, with a headless software compositor and virtual 60 Hz timing. Physical displays and phone GPUs can behave differently.</p>\n"
    )


def main():
    results = {tag: load_result(tag) for tag in ("baseline", "candidate")}
    write_phase_csv(results)
    (HERE / "comparison.md").write_text(build_summary(results))
    (HERE / "perf-intro.html").write_text(build_intro(results))
    paths = [
        HERE / name
        for name in (
            "perf-intro.html",
            "comparison.md",
            "comparison.csv",
            "METHOD.md",
            "measure.py",
            "trace_detail.py",
            "compare.py",
        )
    ]
    for tag in results:
        paths.extend(sorted((HERE / tag).glob("*")))
    package = HERE / "hero-performance-evidence.zip"
    with zipfile.ZipFile(package, "w") as archive:
        for path in paths:
            archive.write(
                path,
                path.relative_to(HERE),
                compress_type=(
                    zipfile.ZIP_STORED if path.suffix == ".gz" else zipfile.ZIP_DEFLATED
                ),
            )
    digest = hashlib.sha256(package.read_bytes()).hexdigest()
    print(f"{package.name} {package.stat().st_size:,} bytes sha256 {digest}")


if __name__ == "__main__":
    main()
