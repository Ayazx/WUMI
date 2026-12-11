"""Build the 12 Dec deliverable folder: CSVs, slide, README. Usage: python3 -I finalize.py <baseline_dir> <values.xlsx> <deliver_dir>"""
import sys, csv, shutil, os, openpyxl
from pptx import Presentation
base, vx, d = sys.argv[1:4]
w = openpyxl.load_workbook(vx, data_only=True)

def dump(sheet, fn):
    ws = w[sheet]; n = ws.max_column
    with open(f'{d}/{fn}.csv', 'w', newline='') as f:
        cw = csv.writer(f, lineterminator='\n')
        for r in ws.iter_rows(values_only=True, max_col=n):
            if any(x is not None for x in r): cw.writerow(['' if x is None else x for x in r])

for sh, fn in [('GAP_Payments', 'Deliverable-13-Payments'), ('GAP_Procurement', 'Deliverable-11-Procurement'),
               ('GAP_Check', 'Deliverable-9-Gap-Check'), ('SAM_v2', 'Deliverable-14-SAM-v2'),
               ('SOM_v2', 'Deliverable-15-SOM-v2'), ('UPD_Sources', 'Deliverable-7d-Sources-12Dec'),
               ('UPD_Inputs', 'Deliverable-7e-Inputs-12Dec'), ('QC_Tests', 'Deliverable-16-QC-Tests')]:
    dump(sh, fn)

H = {r[0].value: r[2].value for r in w['Headline'].iter_rows() if r[0].value}
Hc = {r[0].value: r[1].value for r in w['Headline'].iter_rows() if r[0].value}
som = w['SOM_v2']
row = {som.cell(r, 1).value: r for r in range(2, 60) if som.cell(r, 1).value}
U = lambda lab, col: som.cell(row[lab], col).value  # col 21 = ARR Y5
y5 = [U('TOTAL Conservative', 21), U('TOTAL Base', 21), U('TOTAL Upside', 21)]
us5, pk5 = U('of which US - Base', 21), U('of which Pakistan - Base', 21)
gcc5 = y5[1] - us5 - pk5
sam_full = H['Full-vision SAM - Pakistan + GCC + US (public + private, all products incl. not yet built)']
sam_pk = H['Current-product SAM - Pakistan (public + private, built products incl. hospital pilot)']
assert abs(y5[1] - H['Year-5 SOM (ARR, illustrative pricing, incl. US)']) < 1
M = lambda v: f"${v/1e9:.1f}B" if v >= 1e9 else f"${v/1e6:.2f}M"

p = Presentation(f'{base}/Wumi-Market-Opportunity-Slide-Revised.pptx'); s = p.slides[0]
sh = list(s.shapes)
def put(i, text, expect=None):
    tf = sh[i].text_frame
    if expect: assert expect in tf.text, (i, tf.text)
    ps = tf.paragraphs
    for e in ps[1:]: e._p.getparent().remove(e._p)
    rs = ps[0].runs
    for e in rs[1:]: e._r.getparent().remove(e._r)
    rs[0].text = text
put(0, f"A $79.4B global software market. Wumi can serve {M(sam_pk)} a year in Pakistan today, and {M(sam_full)} with the full vision (Pakistan, GCC, US).", 'global software market')
put(59, 'Method: TAM = published 2026 software-market sizes, scope-checked, overlapping reports removed (services, ads and payments shown separately). Regions split by WHO health-spending share. SAM = TAM of segments Wumi serves, public + private buyers (built products only, or full vision). SOM = customer cohorts × illustrative prices.', 'Method:')
put(18, 'Current SAM: Pakistan, built products', 'Initial SAM'); put(20, M(sam_pk), '$28.30M')
put(25, 'Full-vision SAM: Pakistan + GCC + US', 'Expansion SAM'); put(27, M(sam_full), '$237.82M')
put(32, 'Year-5 SOM (ARR, incl. US)', 'Year-5 SOM')
put(33, M(y5[0]), '$0.36M'); put(34, M(y5[1]), '$1.78M'); put(35, M(y5[2]), '$6.45M')
put(37, f"{(y5[1]/18.69e6-1)*100:+.0f}%", '-90%')
put(47, M(pk5), '$1.24M'); put(52, M(gcc5), '$0.55M')
put(54, '3. United States (clinics, dental, labs)', 'US / UK / EU'); put(56, 'Year 2, if funded', 'Not in 5-yr plan'); put(57, M(us5), '—')
put(2, "Sources: Grand View Research, Mordor Intelligence; WHO GHED 2024; vendor list prices (Tebra, Open Dental, CrelioHealth, xMed). SOM: illustrative prices, 30% first-year churn [ASSUMPTION]. [PENDING LEGAL] Mumbai PHI hosting review; US needs HIPAA hosting. Model: Wumi-Market-Sizing-Reevaluation.xlsx", 'Sources:')
notes = (f"Here is the market. The provider-software market Wumi is building for is about 79 billion dollars a year worldwide, "
         f"between 52 and 120 billion depending on definitions. We cross-checked it against an independent medical-software estimate and it lands within 3 percent. "
         f"With the products we have built today, our serviceable market in Pakistan, counting public and private facilities, is about {sam_pk/1e6:.0f} million dollars a year. "
         f"With the full product vision across Pakistan, the six GCC countries and the US, it is about {sam_full/1e9:.1f} billion, almost all of it the US. "
         f"What we model Wumi earning is about {y5[1]/1e6:.1f} million dollars of annual recurring revenue in year five, between {y5[0]/1e6:.1f} and {y5[2]/1e6:.0f} million depending on volumes, prices and churn. "
         f"About {us5/1e6:.1f} million of that comes from US clinics, dental practices and labs, starting in year two once we are funded. "
         f"These are illustrative prices at or below competitors', with 30 percent churn in a customer's first year, and we will replace them with pilot data.")
s.notes_slide.notes_text_frame.text = notes
p.save(f'{d}/Wumi-Market-Opportunity-Slide-Revised.pptx')

readme = f"""# Wumi market sizing, updated 12 Dec 2026

This folder replaces nothing: the 11 Dec files are still in the parent folder. Start with `Wumi-Complete-Market-Sizing-Report.docx`. Its "Update, 12 December 2026" section, just before section 0, lists every change, the new numbers, how SOM is calculated and all new sources with links.

**Headline, base case (2026 USD):**
- Core software TAM: $79.4B (range $52.2–119.8B). Unchanged.
- Full-vision SAM (Pakistan + GCC + US; public + private; all products, built or not): {M(sam_full)}.
- Current-product SAM, Pakistan (public + private): {M(sam_pk)}. Excluding the hospital pilot: {M(H['Current-product SAM - Pakistan excl. hospital'])}.
- Current-product SAM, US (excluding hospitals): {M(H['Current-product SAM - US (built products excl. hospital; from US entry, year 2)'])}.
- Year-5 SOM: {M(y5[1])} ARR (range {M(y5[0])} to {M(y5[2])}), of which US {M(us5)}, Pakistan {M(pk5)}, GCC {M(gcc5)}.

**What changed:** public facilities counted; two SAM versions; US in SAM and SOM from year 2; 30% first-year churn (CRV benchmark 39%); Pakistan card share 5–10% (SBP, IPA); procurement relabelled an illustrative revenue opportunity (not a SAM) with Pakistan pharmacy at purchase value (DRAP 15% retailer discount).

**Workbook:** 42 sheets. New: `SAM_v2`, `SOM_v2`, `UPD_Sources` (19 sources with links), `UPD_Inputs`. Old `SAM` and `SOM` kept, marked SUPERSEDED. Recalculated in LibreOffice: 0 error cells, 22 of 22 `QC_Tests` PASS.

**New CSVs:** Deliverable-14 (SAM v2), 15 (SOM v2), 16 (QC tests), 7d (new sources), 7e (new inputs). Regenerated: 9, 11, 13. Others unchanged.

**[PENDING LEGAL]** Pakistan SAM assumes Mumbai hosting of patient data passes legal review. US entry needs HIPAA-compliant US hosting and a US entity. The procurement marketplace needs a Drugs Act s.23 licence view.

**[UNVERIFIED]** Current-product flags for patient engagement (N09) and the hospital pilot (N01) are not checked against the code. Churn and US volumes are assumptions until pilot data exists.

**Reproduce:** run the 11 Dec steps in `reproduce/`, then `python3 reproduce/update_workbook.py final.xlsx final_v2.xlsx`, recalculate, and run `reproduce/update_docs.py` and `reproduce/finalize.py`.
"""
open(f'{d}/README.md', 'w').write(readme)
print('y5', y5, 'us', us5, 'pk', pk5, 'gcc', gcc5)
