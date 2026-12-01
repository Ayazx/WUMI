#!/usr/bin/env python3
"""WUMI-DD-HIVE PDF factory. Wraps HTML in the corporate template, renders with
headless Chrome, then stamps confidentiality footer + page numbers via qpdf overlay.
Source files are never modified. Usage: python3 pdf_factory.py <input.html> <output.pdf> [title] [version]
"""
import sys, subprocess, re, os
from pathlib import Path

CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP = Path("/private/var/folders/28/ghdcqp2j5td9wyd4t5dxmd2m0000gn/T/opencode")

CSS = """
@page { size: A4; margin: 22mm 20mm 20mm 20mm; }
* { box-sizing: border-box; }
body { margin:0; font-family: Georgia,'Times New Roman',serif; font-size:10.5pt;
  line-height:1.55; color:#1b2b33; orphans:3; widows:3; }
.cover { page-break-after: always; padding-top: 32mm; }
.cover .bar { width:48mm; height:3px; background:#073651; margin-bottom:18mm; }
.cover .kicker { font-family:'Helvetica Neue',Arial,sans-serif; font-size:8.5pt;
  letter-spacing:.22em; text-transform:uppercase; color:#5b7276; margin:0 0 8mm 0; }
h1 { font-family:'Iowan Old Style','Palatino Linotype',Georgia,serif; font-size:31pt;
  font-weight:normal; color:#073651; line-height:1.1; margin:0 0 5mm 0; }
.cover .sub { font-family:'Helvetica Neue',Arial,sans-serif; font-size:13.5pt;
  font-weight:300; color:#3d5a5f; margin:0 0 22mm 0; }
.meta { border-top:1px solid #b5c6c6; padding-top:6mm; max-width:110mm; }
.meta-row { display:flex; margin-bottom:3mm; }
.meta-label { font-family:'Helvetica Neue',Arial,sans-serif; font-size:8pt;
  letter-spacing:.12em; text-transform:uppercase; color:#73888b; width:38mm; flex:none; }
.meta-value { font-size:10pt; color:#1c3b44; }
h2 { font-family:'Helvetica Neue',Arial,sans-serif; font-size:11.8pt; font-weight:600;
  letter-spacing:.075em; text-transform:uppercase; color:#073651; border-top:1px solid #a9bebc;
  padding-top:5mm; margin:11mm 0 5mm 0; page-break-after:avoid; }
h3 { font-family:'Helvetica Neue',Arial,sans-serif; font-size:10pt; font-weight:600;
  color:#14625a; margin:6mm 0 2mm 0; page-break-after:avoid; }
h4 { font-family:'Helvetica Neue',Arial,sans-serif; font-size:8.9pt; font-weight:600;
  letter-spacing:.04em; text-transform:uppercase; color:#5a7075; margin:4mm 0 1.5mm 0;
  page-break-after:avoid; }
p { margin:0 0 3mm 0; }
.lead { font-size:11.6pt; line-height:1.48; color:#173a44; }
.pull { font-family:'Iowan Old Style',Georgia,serif; font-size:13.2pt; color:#0b4a52;
  border-left:2px solid #3db598; padding-left:5mm; margin:4mm 0 6mm 1mm; }
table { width:100%; border-collapse:collapse; margin:3mm 0 5mm 0; font-size:9pt; }
th { text-align:left; font-family:'Helvetica Neue',Arial,sans-serif; font-size:8pt;
  letter-spacing:.06em; text-transform:uppercase; color:#0a4a4f; border-bottom:1.5px solid #3db598;
  padding:2mm 1.5mm; overflow-wrap:break-word; }
td { border-bottom:1px solid #d7e3e1; padding:2mm 1.5mm; vertical-align:top; overflow-wrap:break-word; }
tr { page-break-inside:avoid; }
td:first-child, th:first-child { min-width:20mm; }
.nowrap { white-space:nowrap; }
.newpage { page-break-before:always; }
.small { font-size:8.8pt; color:#566b6e; }
.tag { font-family:'Helvetica Neue',Arial,sans-serif; font-size:7.6pt; letter-spacing:.07em;
  text-transform:uppercase; color:#0b6b60; }
ul,ol { margin:2mm 0 3mm 0; padding-left:5mm; }
li { margin-bottom:1.5mm; }
"""


def page_count(pdf):
    d = Path(pdf).read_bytes()
    return len(re.findall(rb'/Type\s*/Page[^s]', d))


def make_overlay(path, n, title):
    """Minimal PDF with one page per output page carrying a confidentiality footer."""
    objs = {}
    font_id = 3
    objs[1] = b"<< /Type /Catalog /Pages 2 0 R >>"
    kids = []
    page_ids = []
    next_id = 4
    for i in range(n):
        page_ids.append((next_id, next_id + 1))
        kids.append(f"{next_id} 0 R".encode())
        next_id += 2
    objs[2] = b"<< /Type /Pages /Kids [" + b" ".join(kids) + b"] /Count " + str(n).encode() + b" >>"
    objs[font_id] = b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"
    left = "WUMI HEALTH  /  CONFIDENTIAL"
    right = f"Page {n and 1} of {n}"  # replaced per page below
    for idx, (pid, cid) in enumerate(page_ids, start=1):
        txt_right = f"Page {idx} of {n}"
        content = (
            "BT /F1 7.6 Tf 0.36 0.45 0.47 rg 51 26 Td (" + left + ") Tj ET\n"
            "BT /F1 7.6 Tf 0.36 0.45 0.47 rg 485 26 Td (" + txt_right + ") Tj ET\n"
        ).encode('latin-1', 'replace')
        objs[pid] = (b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] "
                     b"/Resources << /Font << /F1 3 0 R >> >> /Contents " + str(cid).encode() + b" 0 R >>")
        objs[cid] = b"<< /Length " + str(len(content)).encode() + b" >>\nstream\n" + content + b"endstream"
    out = bytearray(b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n")
    offsets = {}
    for oid in sorted(objs):
        offsets[oid] = len(out)
        out += str(oid).encode() + b" 0 obj\n" + objs[oid] + b"\nendobj\n"
    xref = len(out)
    maxid = max(objs)
    out += b"xref\n0 " + str(maxid + 1).encode() + b"\n0000000000 65535 f \n"
    for oid in range(1, maxid + 1):
        out += (f"{offsets.get(oid,0):010d} 00000 n \n").encode()
    out += b"trailer\n<< /Size " + str(maxid + 1).encode() + b" /Root 1 0 R >>\nstartxref\n" + str(xref).encode() + b"\n%%EOF\n"
    Path(path).write_bytes(out)


def build(html, output, title, version):
    html = Path(html).read_text()
    if "<style>" not in html:
        html = html.replace("<head>", "<head><style>" + CSS + "</style>")
    work = TMP / (Path(output).stem + ".wrapped.html")
    work.write_text(html)
    base = TMP / (Path(output).stem + ".base.pdf")
    cmd = [CHROME, "--headless", "--disable-gpu", "--no-sandbox", "--no-pdf-header-footer",
           "--virtual-time-budget=8000", f"--print-to-pdf={base}", work.as_uri()]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    n = page_count(base)
    overlay = TMP / (Path(output).stem + ".overlay.pdf")
    make_overlay(overlay, n, title)
    subprocess.run(["qpdf", "--overlay", str(overlay), "--", str(base), str(output)],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    print(f"built {output} | {n} pages | {len(Path(output).read_bytes())} bytes")


if __name__ == "__main__":
    build(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "Wumi Health",
          sys.argv[4] if len(sys.argv) > 4 else "v1.0")
