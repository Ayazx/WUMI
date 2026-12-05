"""Summarize Chromium trace counters between user timing marks, restricted to the tested page."""

import argparse
import csv
import gzip
import json
from pathlib import Path
from measure import quant


def summarize(path, run, presentation_samples):
    with gzip.open(path) as stream:
        events = json.load(stream)["traceEvents"]
    marks = sorted(
        (e for e in events if e["name"].startswith("wumi:")), key=lambda e: e["ts"]
    )
    main = marks[0]
    tracked = {}
    display_latencies = []
    for e in sorted(
        (x for x in events if x["name"] == "EventLatency"), key=lambda e: e["ts"]
    ):
        key = (e["pid"], e["id2"].get("local", e["id2"].get("global")))
        if e["ph"] == "b":
            tracked[key] = e
        elif e["ph"] == "e" and key in tracked:
            start = tracked.pop(key)
            detail = start["args"].get("event_latency", {})
            if (
                "display_trace_id" in detail
                and detail.get("event_type") == "MOUSE_MOVED_EVENT"
            ):
                display_latencies.append(
                    (
                        start["ts"],
                        (e["ts"] - start["ts"]) / 1000,
                        detail.get("vsync_interval_ms"),
                    )
                )
    for mark, stop in zip(marks, marks[1:]):
        phase = mark["name"].removeprefix("wumi:")
        window = [e for e in events if mark["ts"] <= e["ts"] < stop["ts"]]
        thread = [
            e for e in window if (e["pid"], e["tid"]) == (main["pid"], main["tid"])
        ]
        row = {"phase": phase}
        drawn = sorted(
            e["ts"] for e in window if e["name"] == "Display::FrameDisplayed"
        )
        intervals = [(b - a) / 1000 for a, b in zip(drawn, drawn[1:])]
        matching = [
            sample
            for sample in display_latencies
            if mark["ts"] <= sample[0] < stop["ts"]
        ]
        latencies = [sample[1] for sample in matching]
        presentation_samples.extend(
            (run, phase, start, latency) for start, latency, _ in matching
        )
        row.update(
            presentation_linked_mouse_count=len(matching),
            mouse_to_trace_display_p50=quant(latencies, 0.5),
            mouse_to_trace_display_p95=quant(latencies, 0.95),
            trace_vsync_interval=quant(
                [sample[2] for sample in matching if sample[2]], 0.5
            ),
        )
        row.update(
            display_p50=quant(intervals, 0.5),
            display_p95=quant(intervals, 0.95),
            displayed=len(drawn),
        )
        dropped = [
            e for e in window if e["name"] == "DroppedFrame" and e["pid"] == main["pid"]
        ]
        row["dropped_markers"] = len(dropped)
        row["partial_drop_markers"] = sum(
            bool(e["args"].get("hasPartialUpdate")) for e in dropped
        )
        for name in [
            "UpdateLayoutTree",
            "Layout",
            "PrePaint",
            "Paint",
            "FireAnimationFrame",
        ]:
            spans = [e for e in thread if e["name"] == name and e["ph"] == "X"]
            row[name + "_events"] = len(spans)
            row[name + "_ms"] = round(sum(e["dur"] / 1000 for e in spans), 2)
        element_counts = [
            e["args"].get("elementCount", 0)
            for e in thread
            if e["name"] == "UpdateLayoutTree"
        ]
        row["style_element_sum"] = sum(element_counts)
        row["style_element_median"] = quant(element_counts, 0.5)
        row["style_element_max"] = max(element_counts, default=0)
        yield row


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dirs", nargs="+", type=Path)
    args = parser.parse_args()
    for folder in args.dirs:
        rows = []
        presentation_samples = []
        for n, trace in enumerate(sorted(folder.glob("trace-*.json.gz")), 1):
            rows.extend(
                dict(run=n, **row) for row in summarize(trace, n, presentation_samples)
            )
        with (folder / "trace-detail.csv").open("w") as stream:
            writer = csv.DictWriter(stream, fieldnames=rows[0])
            writer.writeheader()
            writer.writerows(rows)
        with (folder / "presentation-samples.csv").open("w") as stream:
            writer = csv.writer(stream)
            writer.writerow(
                ["run", "phase", "trace_input_ts_us", "input_to_trace_display_ms"]
            )
            writer.writerows(presentation_samples)
        print(folder.name)
        for row in rows:
            if row["phase"] == "sustained_circles":
                print(row)


if __name__ == "__main__":
    main()
