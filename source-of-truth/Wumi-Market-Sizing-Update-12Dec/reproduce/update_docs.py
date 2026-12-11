"""Apply the 12 Dec 2026 update to the three markdown reports.
Usage: python3 -I update_docs.py <baseline_dir> <formulas.xlsx> <values.xlsx> <update_block.md> <out_dir>"""
import sys, re, openpyxl
base, fx, vx, blockp, out = sys.argv[1:6]
block = open(blockp).read()
wf = openpyxl.load_workbook(fx); wv = openpyxl.load_workbook(vx, data_only=True)

def rep(t, a, b, n=1):
    c = t.count(a)
    assert c == n, (a[:60], c)
    return t.replace(a, b)

def insert_before(t, anchor, text):
    i = t.index(anchor)
    return t[:i] + text + t[i:]

def fmt(v):
    if isinstance(v, bool) or v is None: return str(v)
    if isinstance(v, (int, float)):
        a = abs(v)
        if a >= 1e9: return f"${v/1e9:,.2f}B"
        if a >= 1e6: return f"${v/1e6:,.2f}M"
        if a < 1 and v != 0: return f"{v:.4g}"
        return f"{v:,.4g}" if a < 1000 else f"{v:,.0f}"
    return str(v).replace('|', '/').replace('\n', ' ')

def trace(sheet, rows=None):
    f, v = wf[sheet], wv[sheet]
    hdr = {c.column: c.value for c in f[1]}
    lines = ['| Cell | Row | Column | Formula | Value |', '|---|---|---|---|---|']
    n = 0
    for row in f.iter_rows():
        for c in row:
            if isinstance(c.value, str) and c.value.startswith('=') and (rows is None or c.row in rows):
                lab = f.cell(c.row, 1).value
                lines.append(f"| {c.coordinate} | {fmt(lab)[:70]} | {fmt(hdr.get(c.column))[:40]} | `{c.value[1:].replace('|','/')}` | {fmt(v[c.coordinate].value)} |")
                n += 1
    return n, '\n'.join(lines)

def table(sheet):
    rows = [r for r in wv[sheet].iter_rows(values_only=True) if any(x is not None for x in r)]
    w = len(rows[0])
    out_ = ['| ' + ' | '.join(fmt(x) for x in rows[0]) + ' |', '|' + '---|' * w]
    for r in rows[1:]:
        out_.append('| ' + ' | '.join('' if x is None else (str(x) if isinstance(x, str) else repr(x)).replace('|', '/') for x in r) + ' |')
    return '\n'.join(out_)

# ---------- Complete report ----------
p = 'Wumi-Complete-Market-Sizing-Report.md'
t = open(f'{base}/{p}').read()
t = rep(t, '*Prepared 11 December 2026.', '*Prepared 11 December 2026; SAM and SOM updated 12 December 2026 (see the update section before section 0).')
t = insert_before(t, '## 0. How to trace any number in this report', block)
# 1.1
t = rep(t, "| **Initial SAM: Pakistan private sector, current product** | | **$28.3M** | | Pakistan excluded |\n| **Expansion SAM: six GCC countries + Pakistan public sector** | | **$237.8M** | | \"MENA/GCC\" $3.80B |\n| Long-term SAM: US, UK, EU small-practice segments | | $21.7B | | Global SAM $39.1B |\n| Year-5 SOM (ARR) | $0.36M | **$1.78M** | $6.45M | $18.69M |",
        "| **Full-vision SAM: Pakistan + GCC + US, public + private, all products** | | **$36.72B** | | Global SAM $39.1B |\n| **Current-product SAM: Pakistan, public + private** | | **$46.9M** | | Pakistan excluded |\n| Current-product SAM: United States (excl. hospitals) | | $14.16B | | not modelled |\n| Year-5 SOM (ARR), incl. US from year 2 | $0.62M | **$3.86M** | $16.14M | $18.69M |")
t = rep(t, "| Patient payments: card-fee pool | $41.6B | $12.1B | $6.5B | $1.3B | $0.25B | $0.11B |",
        "| Patient payments: card-fee pool | $41.5B | $12.1B | $6.5B | $1.3B | $0.25B | $0.011B |")
t = rep(t, "| Procurement: value of goods bought (medicines + devices, equipment, instruments, lab, dental) | – | $677B | $392B | $57B | $20.7B | $4.9B |",
        "| Procurement: value of goods bought (medicines + devices, equipment, instruments, lab, dental) | – | $677B | $392B | $57B | $20.7B | $4.3B |")
t = rep(t, "| Procurement: Wumi revenue opportunity (illustrative fee + supplier ads) | – | $2.0B | $1.18B | $0.17B | $0.06B | $0.015B |",
        "| Procurement: Wumi revenue opportunity (illustrative fee + supplier ads; not a SAM) | – | $2.0B | $1.18B | $0.17B | $0.06B | $0.013B |")
t = rep(t, "3. **Wumi's market today is small.** Pakistan's private sector is a $28M-a-year software pool. With the GCC it grows to about $238M.",
        "3. **Wumi's market today is small; the full vision is large.** With the products built today, Pakistan (public + private) is a $47M-a-year software pool. With every product in the vision and Pakistan, the GCC and the US, the SAM is about $36.7B, almost all of it the US.")
t = rep(t, "5. **For Pakistan and the GCC, the most realistic near-term add-ons** are the procurement marketplace (about $77M SAM at illustrative fees) and GCC claims automation (about $0.20B SAM). Both are **[DESIGN ONLY]**.",
        "5. **For Pakistan and the GCC, the most realistic near-term add-ons** are the procurement marketplace (about $75M illustrative revenue opportunity, not a SAM) and GCC claims automation (about $0.20B SAM). Both are **[DESIGN ONLY]**.")
t = rep(t, "## 9. SAM\n", "## 9. SAM (11 December version: SUPERSEDED)\n\n> Replaced by the 12 December update before section 0: public and private buyers, full-vision and current-product SAM, US included. Kept for audit (sheet `SAM`).\n")
t = rep(t, "## 10. SOM\n", "## 10. SOM (11 December version: SUPERSEDED)\n\n> Replaced by the 12 December update before section 0: first-year churn step and US lines. Kept for audit (sheet `SOM`).\n")
# 11.2
t = rep(t, "**Bottom-up (card-fee pool):** patients' out-of-pocket spend (WHO GHED 2024) × share paid by card (50% / 75% / 100%, ASSUMPTION) × 2.9% card fee.",
        "**Bottom-up (card-fee pool):** patients' out-of-pocket spend (WHO GHED 2024) × share paid by card (50% / 75% / 100%, ASSUMPTION; **Pakistan 5% / 7.5% / 10%** from 12 Dec, bounded by SBP-APSR-FY26 and IPA-CASH) × 2.9% card fee.")
t = rep(t, "| Pakistan | $5.04B | $0.07B | $0.11B | $0.15B |\n| Global | $1,914B | $27.75B | $41.63B | $55.51B |",
        "| Pakistan | $5.04B | $0.007B | $0.011B | $0.015B |\n| Global | $1,914B | $27.69B | $41.53B | $55.38B |")
t = rep(t, "**SAM:** Pakistan + GCC pool $0.36B; Wumi would earn only a reseller share via a licensed payment partner. **SOM: not modelled.** **[DESIGN ONLY]**",
        "**Card-fee pool, Pakistan + GCC: $0.26B (base). This is not a Wumi SAM:** Wumi would earn only a reseller share via a licensed payment partner. **SOM: not modelled.** **[DESIGN ONLY]** Check: at the old 75% card share, Pakistan health card spend would be about 34% of all POS card payments in the country (PKR 3.1T, SBP FY26); at 7.5% it is about 3.4%.")
# 11.3
t = rep(t, "| Pharmacy purchasing (retail medicines) | $467B | $257B | $37B | $12.3B | $4.45B |",
        "| Pharmacy purchasing (retail medicines; Pakistan at purchase value) | $467B | $257B | $37B | $12.3B | $3.78B |")
t = rep(t, "| **Total** | **$677B** | **$392B** | **$57B** | **$20.7B** | **$4.9B** |",
        "| **Total** | **$677B** | **$392B** | **$57B** | **$20.7B** | **$4.3B** |")
t = rep(t, "- **Pharmacy, Pakistan:** retail sales FY26 Rs 1.251 trillion (DRAP/industry) ÷ PKR rate.",
        "- **Pharmacy, Pakistan:** retail sales FY26 Rs 1.251 trillion (DRAP/industry) ÷ PKR rate × (1 − 15% DRAP retailer discount, DRAP-DPP-2018) = what pharmacies pay.")
t = rep(t, "| Fee + supplier ads | $2.03B | $1.18B | $0.17B | $0.062B | $0.015B |",
        "| Fee + supplier ads | $2.03B | $1.18B | $0.17B | $0.062B | $0.013B |")
t = rep(t, "**SAM for Wumi (Pakistan + GCC): about $77M a year** (base). Sensitivity: $26M to $256M for 5–20% of purchasing on the platform at 2–5% total take.",
        "**Illustrative revenue opportunity, Pakistan + GCC: about $75M a year** (base). **Not a SAM:** it rests on Wumi's own assumed share and fee, so under the pricing rule it is labelled ILLUSTRATIVE. Sensitivity: about $25M to $250M for 5–20% of purchasing on the platform at 2–5% total take. **[DESIGN ONLY] [PENDING LEGAL]** DRAP sets no rule for online B2B medicine marketplaces; the Drugs Act 1976 s.23 requires a licence to sell, including distribution.")
t = rep(t, "To raise confidence: test fees with suppliers, check DRAP and SFDA distribution rules.",
        "To raise confidence: test fees with suppliers; get legal advice on the Drugs Act s.23 licence (Pakistan) and SFDA distribution rules (Saudi).")
# 16
t = rep(t, "| Mumbai hosting fails legal review | Initial SAM on hold |",
        "| Mumbai hosting fails legal review | Pakistan current-product SAM on hold |\n| First-year churn is 39% (benchmark), not 30% | Base year-5 SOM falls (conservative case uses 39%) |\n| US entry slips from year 2 to year 3 | Base year-5 SOM loses roughly half of the $2.20M US share |")
t = rep(t, "| Marketplace captures 20% at 5% take instead of 10% at 3% | Pakistan + GCC marketplace SAM $256M instead of $77M |",
        "| Marketplace captures 20% at 5% take instead of 10% at 3% | Pakistan + GCC illustrative marketplace revenue about $250M instead of $75M |")
t = rep(t, "| GCC entry slips a year | Year-5 SOM loses part of the $0.54M GCC share |",
        "| GCC entry slips a year | Year-5 SOM loses part of the $0.50M GCC share |")
# 17
t = rep(t, "Its **serviceable market today is ~$28M a year** in Pakistan's private sector, rising to **~$238M** with GCC entry. A realistic base case reaches **~$1.8M ARR by year 5** at illustrative prices.",
        "With the products built today, its **serviceable market is ~$47M a year** in Pakistan (public + private). With the full product vision across Pakistan, the GCC and the US, the **SAM is ~$36.7B**. A base case with US entry in year 2 reaches **~$3.9M ARR by year 5** at illustrative prices (range $0.6M–$16.1M).")
t = rep(t, "5. Test marketplace fees with suppliers before using the $77M SAM externally.",
        "5. Test marketplace fees with suppliers, and get the Drugs Act licence view, before using the ~$75M illustrative marketplace revenue externally.\n6. Measure real churn from pilot customers; plan at 30% first-year churn until there is data.\n7. Set up a US entity and HIPAA-compliant hosting before the US lines in SOM can start.")
# Appendices
n_s, tr_sam = trace('SAM_v2'); n_o, tr_som = trace('SOM_v2')
app = ("### A.4 Sources added 12 December 2026 (`UPD_Sources` sheet)\n\n" + table('UPD_Sources') + "\n\n")
t = insert_before(t, "## Appendix B. Every input value", app)
t = insert_before(t, "### B.4 Exchange rates", "### B.5 Inputs added 12 December 2026 (`UPD_Inputs` sheet)\n\n" + table('UPD_Inputs') + "\n\nSOM_v2 inputs (ACV, churn, first-year churn, new customers by year, for every line and case) are typed in `SOM_v2` columns D–K and printed in C.22 through the formulas that use them.\n\n")
_, tr_pay = trace('GAP_Payments', rows={10, 11, 15, 17, 18, 19})
_, tr_proc = trace('GAP_Procurement', rows={7, 18})
_, tr_head = trace('Headline', rows=set(range(2, 16)))
_, tr_qc = trace('QC_Tests', rows=set(range(16, 24)))
c_new = (f"### C.21 `SAM_v2` ({n_s} formulas, added 12 Dec 2026)\n\n{tr_sam}\n\n"
         f"### C.22 `SOM_v2` ({n_o} formulas, added 12 Dec 2026)\n\n{tr_som}\n\n"
         f"### C.23 Cells changed on 12 Dec 2026 in `GAP_Payments`, `GAP_Procurement`, `Headline` and `QC_Tests`\n\n"
         f"{tr_pay}\n\n{tr_proc}\n\n{tr_head}\n\n{tr_qc}\n\n")
t = insert_before(t, "## Appendix D. Competitor prices with links", c_new)
open(f'{out}/{p}', 'w').write(t)

notes = {
 "### C.1 `Headline` (25 formulas)\n": "Headline rows 5–15 and 18 were rewired on 12 Dec 2026; this table shows the 11 Dec state. Current formulas: C.23.",
 "### C.5 `SAM` (98 formulas)\n": "SUPERSEDED on 12 Dec 2026 by `SAM_v2` (C.21). Kept for audit.",
 "### C.6 `SOM` (181 formulas)\n": "SUPERSEDED on 12 Dec 2026 by `SOM_v2` (C.22). Kept for audit.",
 "### C.14 `GAP_Payments` (29 formulas)\n": "Rows 10, 11, 15 and 17–19 changed on 12 Dec 2026. Current formulas: C.23.",
 "### C.15 `GAP_Procurement` (32 formulas)\n": "Rows 7, 18 and 19 changed on 12 Dec 2026. Current formulas: C.23.",
 "### C.19 `QC_Tests` (45 formulas)\n": "Test 15 was replaced and tests 16–22 added on 12 Dec 2026 (22 tests, all PASS). Current formulas: C.23.",
}
p = 'Wumi-Complete-Market-Sizing-Report.md'
t = open(f'{out}/{p}').read()
for h, n in notes.items():
    t = rep(t, h, h + "\n> **12 Dec 2026:** " + n + "\n")
t = rep(t, "| `Wumi-Market-Sizing-Reevaluation.xlsx` | Workbook with every formula (38 sheets) |", "| `Wumi-Market-Sizing-Reevaluation.xlsx` | Workbook with every formula (42 sheets; `SAM_v2`, `SOM_v2`, `UPD_Sources`, `UPD_Inputs` added 12 Dec) |")
t = rep(t, "5. Open `QC_Tests`: all 15 tests should show PASS.", "5. `python3 update_workbook.py final.xlsx final_v2.xlsx` applies the 12 December changes (SAM_v2, SOM_v2, new sources and inputs, payments and procurement fixes, new tests). Recalculate again.\n6. Open `QC_Tests`: all 22 tests should show PASS.")
open(f'{out}/{p}', 'w').write(t)

# ---------- shared edits for the two companion docs ----------
def companion(t):
    t = t.replace("| Card-fee pool, base (75% paid by card) | $41.6B | $12.1B | $6.5B | $1.3B | $0.25B | $0.11B |",
                  "| Card-fee pool, base (75% paid by card; Pakistan 7.5% from 12 Dec) | $41.5B | $12.1B | $6.5B | $1.3B | $0.25B | $0.011B |")
    t = t.replace("**SAM for Wumi (Pakistan + GCC) is about $77M a year** in the base case. Sensitivity range: $26M to $256M, for 5–20% of purchasing on the platform at 2–5% total take.",
                  "**Illustrative revenue opportunity (not a SAM), Pakistan + GCC: about $75M a year** in the base case (12 Dec: Pakistan pharmacy at purchase value). Sensitivity range: about $25M to $250M, for 5–20% of purchasing on the platform at 2–5% total take. **[DESIGN ONLY] [PENDING LEGAL]**")
    t = t.replace("Procurement marketplace: about $77M SAM, at illustrative fees.",
                  "Procurement marketplace: about $75M illustrative revenue opportunity (not a SAM).")
    return t

p = 'Wumi-How-The-Numbers-Were-Built.md'
t = open(f'{base}/{p}').read()
t = rep(t, "*11 December 2026. One-document explainer", "*11 December 2026, SAM and SOM updated 12 December 2026. One-document explainer")
t = insert_before(t, "## 1. The short version", block)
t = rep(t, "| **SAM**: the part Wumi can sell into | $39.1B \"global\" | **$28.3M** today (Pakistan), **$238M** with the GCC | n/a |",
        "| **SAM**: the part Wumi can sell into | $39.1B \"global\" | **$36.72B** full vision (Pakistan + GCC + US); **$46.9M** current product, Pakistan (12 Dec) | n/a |")
t = rep(t, "| **SOM**: revenue Wumi could realistically have in year 5 | $18.69M | **$1.78M** | $0.36M to $6.45M |",
        "| **SOM**: revenue Wumi could realistically have in year 5 | $18.69M | **$3.86M** incl. US (12 Dec) | $0.62M to $16.14M |")
t = rep(t, "### SAM (what Wumi can actually sell into)\n", "### SAM (what Wumi can actually sell into): 11 December version, SUPERSEDED by the 12 December update above\n")
t = rep(t, "### SOM (what Wumi could earn in 5 years)\n", "### SOM (what Wumi could earn in 5 years): 11 December version, SUPERSEDED by the 12 December update above\n")
open(f'{out}/{p}', 'w').write(companion(t))

p = 'Wumi-Market-Sizing-Reevaluation-Report.md'
t = open(f'{base}/{p}').read()
t = rep(t, "Prepared 11 December 2026.", "Prepared 11 December 2026; SAM and SOM updated 12 December 2026.")
t = insert_before(t, "## 1. Executive summary", block)
t = rep(t, "| **Initial SAM: Pakistan, private sector, current product** | – | **$28.3M** | – | Pakistan excluded |\n| **Expansion SAM: GCC six + Pakistan public** | – | **$237.8M** | – | \"MENA/GCC\" SAM $3.80B TD |\n| Long-term SAM: US/UK/EU, SMB-type segments | – | $21.7B | – | Global SAM $39.1B TD |",
        "| **Full-vision SAM: Pakistan + GCC + US, public + private (12 Dec)** | – | **$36.72B** | – | Global SAM $39.1B TD |\n| **Current-product SAM: Pakistan, public + private (12 Dec)** | – | **$46.9M** | – | Pakistan excluded |\n| Current-product SAM: US excl. hospitals (12 Dec) | – | $14.16B | – | not modelled |")
t = rep(t, "| **Year-5 SOM (ARR)** | $0.36M | **$1.78M** | $6.45M |", "| **Year-5 SOM (ARR), incl. US (12 Dec)** | $0.62M | **$3.86M** | $16.14M |")
t = rep(t, "## 8. SAM\n", "## 8. SAM (11 December version: SUPERSEDED by the 12 December update above)\n")
t = rep(t, "## 9. SOM\n", "## 9. SOM (11 December version: SUPERSEDED by the 12 December update above)\n")
open(f'{out}/{p}', 'w').write(companion(t))
print('ok', n_s, n_o)
