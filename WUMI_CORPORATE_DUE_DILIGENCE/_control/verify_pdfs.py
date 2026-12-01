#!/usr/bin/env python3
"""PDF acceptance sweep for the WUMI-DD-HIVE data room. Read-only."""
import re, subprocess
from pathlib import Path

ROOT = Path('/Users/mac/Founder-OS/WUMI/WUMI_CORPORATE_DUE_DILIGENCE')
BAD = ['Lorem ipsum', 'TODO', 'PLACEHOLDER HERE', 'XXX-XXX', '[INSERT']

def pages(p):
    return len(re.findall(rb'/Type\s*/Page[^s]', p.read_bytes()))

def text(p):
    r = subprocess.run(['pdftotext', str(p), '-'], capture_output=True, text=True)
    return r.stdout

rows = []
for pdf in sorted(ROOT.rglob('*.pdf')):
    if '_control' in pdf.parts:
        continue
    t = text(pdf)
    n = pages(pdf)
    issues = []
    if n < 2:
        issues.append('short document')
    if 'WUMI HEALTH / CONFIDENTIAL' not in t:
        issues.append('footer missing')
    if not re.search(r'Page\s+1\s+of\s+' + str(n), t):
        issues.append('page numbering mismatch')
    for b in BAD:
        if b.lower() in t.lower():
            issues.append('placeholder: ' + b)
    rows.append((str(pdf.relative_to(ROOT)), n, len(t.split()), '; '.join(issues) or 'PASS'))

out = ROOT / '00_HIVE_CONTROL' / 'pdf_acceptance_sweep.csv'
with out.open('w') as f:
    f.write('pdf,pages,words,result\n')
    for r in rows:
        f.write(','.join('"' + str(x).replace('"', '') + '"' for x in r) + '\n')
print(f'checked {len(rows)} PDFs')
for r in rows:
    print(r[0], '|', r[1], 'pp |', r[3])
