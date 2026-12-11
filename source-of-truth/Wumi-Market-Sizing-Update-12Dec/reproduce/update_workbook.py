# Applies the 12 Dec 2026 update to the market-sizing workbook: SAM_v2, SOM_v2 (with US), Pakistan payments,
# procurement relabel + DRAP retailer discount, new sources (UPD_Sources), new QC tests, Headline rewired.
# Usage: python3 update_workbook.py in.xlsx out.xlsx   (then recalculate in LibreOffice/Excel)
import sys, openpyxl
from openpyxl.styles import Font, PatternFill

B = Font(bold=True)
YEL = PatternFill('solid', fgColor='FFF2CC')   # sourced input
ORG = PatternFill('solid', fgColor='FCE4D6')   # assumption
GRN = PatternFill('solid', fgColor='E2EFDA')   # calculated
ACC = '2026-12-12'
wb = openpyxl.load_workbook(sys.argv[1])

# ---------------------------------------------------------------- new sources
us = wb.create_sheet('UPD_Sources', index=wb.sheetnames.index('GAP_Sources'))
us.append(['ID', 'Title', 'Publisher', 'URL', 'Ref year', 'Tier', 'Confidence', 'Figures used (as stated on the page)', 'Accessed'])
SRC = [
 ('SBP-APSR-FY26', 'Annual Payment Systems Review FY26', 'State Bank of Pakistan', 'https://www.sbp.org.pk/assets/document/publications/Annual-Payment-Systems-Review-FY26.pdf', 'FY26 (Jul 2025-Jun 2026)', 1, 'High',
  'Digital = 92% of retail payment volume (13,192.4m of 14,297.5m) and 38% of value (PKR 257.1T of 672.7T). "Digital" includes ATM/CDM transactions: 1,056m ATM transactions, PKR 18.4T. POS-based merchant payments 564m, PKR 3.1T; e-commerce card payments 65m, PKR 0.3T. No MDR stated in the part read.'),
 ('SBP-PR-FY26', 'Press release: payment systems FY26', 'State Bank of Pakistan', 'https://www.sbp.org.pk/assets/documents/press-release/PR-06-October-2026.pdf', 'FY26', 1, 'High',
  '92% of retail payment transactions digital; 13.2bn digital transactions; 14.3bn retail transactions worth PKR 673T.'),
 ('IPA-CASH', "Why Pakistan's shopkeepers and customers keep choosing cash over digital payments", 'Innovations for Poverty Action', 'https://poverty-action.org/why-pakistans-shopkeepers-and-customers-keep-choosing-cash-over-digital-payments', '2024 / Apr 2026', 2, 'Medium',
  '"In 2024, only 4.3 percent of individuals paid a merchant digitally." Cash remains the dominant method in small retail shops (Punjab sample of 1,192 merchants).'),
 ('DAWN-SBP-Q2FY26', 'Digital channels account for 92pc of retail payments', 'Dawn (SBP Q2 FY26 data)', 'https://www.dawn.com/news/1983912', 'Oct-Dec 2025', 2, 'Medium',
  'POS and e-commerce card payments about 1.7m transactions a day; app-based payments 83% of digital volume.'),
 ('TRIB-SBP-Q2FY26', 'Cash grip persists despite digital surge: SBP', 'Express Tribune (SBP Q2 FY26 data)', 'https://tribune.com.pk/story/2598527/cash-grip-persists-despite-digital-surge-sbp', 'Oct-Dec 2025', 2, 'Medium',
  '66.7m cards in circulation of which 3.1m credit cards; 95% of e-commerce account-based; "ATM withdrawals still dominating transaction values".'),
 ('PBS-NHA-2122', 'National Health Accounts Pakistan 2021-22', 'Pakistan Bureau of Statistics', 'https://www.pbs.gov.pk/wp-content/uploads/2020/07/NHA-Pakistan-2021-22.pdf', 'FY2021-22', 1, 'High',
  'Total health expenditure Rs 1,962bn; CHE per capita Rs 8,526 (US$48.05); private sector ~52.6% of spending, of which 89% out of pocket (implies OOP ~47% of total).'),
 ('DAWN-OOP-2024', 'OOP health expenditures (op-ed citing PBS OOPHE survey 2021-22)', 'Dawn', 'https://www.dawn.com/news/1872505', 'FY2021-22', 2, 'Medium',
  'OOP over Rs 983bn (Rs 4,334 per capita); medicines 50.63%, doctor fees 12.93%, lab tests 8.22% of OOP.'),
 ('APP-PES-2026', 'Health sector spending rises 1.9% to Rs 942.2 billion (Economic Survey 2025-26)', 'Associated Press of Pakistan', 'https://www.app.com.pk/national/health-sector-spending-rises-1-9-to-rs-942-2-billion-economic-survey/', 'FY2025', 2, 'Medium',
  'Public health expenditure Rs 942.2bn FY2025 vs Rs 924.9bn FY2024 (+1.9%). Survey PDF itself could not be fetched.'),
 ('CMS-NHE', 'National Health Expenditure Fact Sheet', 'US Centers for Medicare & Medicaid Services', 'https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet', '2024', 1, 'High',
  'NHE $5.3T in 2024 ($15,474 per person, 18.0% of GDP); out-of-pocket $556.6B (11% of NHE).'),
 ('ONS-UKHA', 'UK Health Accounts: 2024 and 2025', 'Office for National Statistics', 'https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthcaresystem/bulletins/ukhealthaccounts/2024and2025', '2025 (provisional)', 1, 'High',
  'About GBP 345bn healthcare spend 2025; out-of-pocket 14.1% (GBP 49bn); government-financed 81%.'),
 ('EUROSTAT-HCE', 'Healthcare expenditure statistics', 'Eurostat', 'https://ec.europa.eu/eurostat/statistics-explained/SEPDF/cache/123242.pdf', '2023', 1, 'High',
  'EU current healthcare expenditure EUR 1,720bn (10.0% of GDP); household out-of-pocket 14.9%.'),
 ('ALPEN-GCC', 'GCC Healthcare Industry Report 2025 (summary page)', 'Alpen Capital', 'https://alpencapital.com/report/gcc-healthcare-industry-report-2025/', '2024E-2029F', 2, 'Medium',
  'GCC current health expenditure US$109.1bn (2024E) to US$159bn (2029F), CAGR 7.8%.'),
 ('DRAP-DPP-2018', 'Drug Pricing Policy 2018 (as amended up to 30 Sep 2024)', 'Drug Regulatory Authority of Pakistan', 'https://dra.gov.pk/wp-content/uploads/2025/04/Drug-Pricing-Policy-2018.pdf', '2018, amended 2024', 1, 'High',
  'Retailer discount "calculated at the rate of fifteen per cent on maximum retail price"; trade price = MRP minus retailer discount. No distributor/wholesale margin set. No provision on online sale or marketplaces. MRPs regulated for National Essential Medicines List.'),
 ('DRUGS-ACT-1976', 'The Drugs Act, 1976', 'Government of Pakistan (via DRAP)', 'https://www.dra.gov.pk/wp-content/uploads/2022/10/Drugs-Act-1976.pdf', '1976 (amended 2002)', 1, 'High',
  's.23(1)(c): no one may "sell any drug except under ... a licence"; s.3(za): "sell" includes offer for sale and distribution; s.23 applies to acts by any person on another\'s behalf. No marketplace provision.'),
 ('DRAP-GDP-DRAFT', 'Good Distribution Practices for Pharmaceutical Products (draft for comments)', 'Drug Regulatory Authority of Pakistan', 'https://www.dra.gov.pk/wp-content/uploads/2022/05/Guidelines-on-Good-Distribution-Practices-for-Pharamceutical-Products-DRAP-GDP-28-May2020.pdf', 'draft, uploaded 28 May 2022', 1, 'Medium',
  'Draft guidance only; defines "E-Commerce" but sets no operative online rules; distribution through MAHs and authorised distributors to licensed outlets.'),
 ('TRIB-MARGINS', 'Drug margins put under scrutiny', 'Express Tribune', 'https://tribune.com.pk/story/2626336/drug-margins-put-under-scrutiny', 'Aug 2026', 2, 'Low',
  'Minister objected to dealer margins "up to 40%" on essential medicines; Health Secretary: no decision taken. Not a DRAP figure.'),
 ('BOL-DRAP-ONLINE', 'DRAP warns of strict action over unauthorized online drug promotion', 'BOL News', 'https://www.bolnews.com/health/drap-warns-of-strict-action-over-unauthorized-online-drug-promotion/', 'Apr 2026', 2, 'Medium',
  'DRAP notice of illegal online sale and advertisement of medicines; asked PTA to block sites; prior approval mandatory for pharma advertisements.'),
 ('CRV-CHURN', 'SaaS Churn Rate Benchmarks for Investors (2026)', 'CRV', 'https://crv.com/content/saas-churn-rate', 'Jun 2026', 2, 'Medium',
  '"Monthly logo churn in the $500 to $5,000 ACV band runs around 4.1 percent, annualizing to roughly 39 percent." Seed stage: 3-5% monthly.'),
 ('FOUNDAMENTAL-B2B', "Foundamental's B2B commerce benchmarks", 'Foundamental', 'https://www.foundamental.com/perspectives/foundamentals-b2b-commerce-benchmarks', 'Jul 2026', 3, 'Low',
  'Context only: commodity B2B marketplaces cited at ~3-6% contribution margin; no take-rate table.'),
]
for s in SRC:
    us.append(list(s) + [ACC])
for c in us[1]:
    c.font = B
for col, w in zip('ABCDEFGHI', [18, 44, 26, 60, 18, 6, 10, 90, 11]):
    us.column_dimensions[col].width = w

# ---------------------------------------------------------------- new inputs
ui = wb.create_sheet('UPD_Inputs', index=wb.sheetnames.index('GAP_Inputs'))
ui.append(['Name', 'Value', 'Source / status', 'What it is'])
INP = [
 ('PK_CARD_LO', 0.05, 'ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH', 'Share of Pakistan OOP health spend paid by card - low'),
 ('PK_CARD_BASE', 0.075, 'ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH', 'base'),
 ('PK_CARD_HI', 0.10, 'ASSUMPTION bounded by SBP-APSR-FY26 and IPA-CASH', 'high'),
 ('PK_POS_CARD_PKR', 3.1e12, 'SBP-APSR-FY26', 'All POS card payments in Pakistan FY26, PKR (whole economy)'),
 ('DRAP_RET_DISC', 0.15, 'DRAP-DPP-2018', 'Retailer discount = 15% of MRP (pharmacy buys at MRP x 85%)'),
 ('US_OOP_CMS', 556.6e9, 'CMS-NHE', 'US out-of-pocket 2024 (cross-check of WHO GHED value)'),
 ('CHURN_SMB_BENCH', 0.39, 'CRV-CHURN', 'Annual SMB logo churn benchmark ($500-5,000 ACV)'),
]
for i in INP:
    ui.append(list(i))
for r in range(2, ui.max_row + 1):
    ui.cell(r, 2).fill = ORG if 'ASSUMPTION' in ui.cell(r, 3).value else YEL
for c in ui[1]:
    c.font = B
for col, w in zip('ABCD', [18, 18, 46, 70]):
    ui.column_dimensions[col].width = w
U = {row[0].value: f"UPD_Inputs!$B${row[0].row}" for row in ui.iter_rows(min_row=2)}

# ---------------------------------------------------------------- SAM_v2
SEG = ['N01', 'N02', 'N03', 'N04', 'N05', 'N06', 'N07', 'N08', 'N09', 'N10', 'N11']
GEO_COL = dict(zip(SEG, 'EFGHIJKLMNO'))
BUILT = {'N01': 1, 'N02': 1, 'N03': 1, 'N04': 1, 'N05': 1, 'N09': 1}
s2 = wb.create_sheet('SAM_v2', index=wb.sheetnames.index('SAM'))
s2.append(['Segment', 'Name', 'Current-product flag (built today)', 'Full-vision flag (all products, built or not)',
           'Pakistan core TAM (public + private)', 'GCC six core TAM', 'US core TAM',
           'Current-product SAM - Pakistan', 'Current-product SAM - Pakistan excl. hospital',
           'Current-product SAM - US excl. hospital (from US entry)',
           'Full-vision SAM - Pakistan', 'Full-vision SAM - GCC', 'Full-vision SAM - US', 'Full-vision SAM - total'])
for i, sg in enumerate(SEG):
    r = i + 2
    s2.append([sg, f'=SAM!B{r}', BUILT.get(sg, 0), 1,
               f'=SAM!G{r}', f'=SAM!I{r}', f'=Geo_Bridge!${GEO_COL[sg]}$9',
               f'=C{r}*E{r}', f'=IF(A{r}="N01",0,H{r})', f'=IF(A{r}="N01",0,C{r}*G{r})',
               f'=D{r}*E{r}', f'=D{r}*F{r}', f'=D{r}*G{r}', f'=K{r}+L{r}+M{r}'])
    for c in 'CD':
        s2[f'{c}{r}'].fill = ORG
    for c in 'EFGHIJKLMN':
        s2[f'{c}{r}'].fill = GRN
s2.append(['', 'TOTAL'] + [''] * 2 + [f'=SUM({c}2:{c}12)' for c in 'EFGHIJKLMN'])
for c in s2[13]:
    c.font = B
notes = [
 'Changes from SAM v1 (12 Dec 2026, owner decision): public AND private facilities are counted (no private-share filter); the US is a serviceable market; the full-vision SAM counts products not yet built.',
 'Current-product SAM = segments Wumi has built today (clinic OS, dental, lab, pharmacy, patient app; hospital = pilot from 12 Dec 2026). AI scribe, WhatsApp/voice automation and interoperability remain [UNVERIFIED] and are flagged 0 here except N09 (patient app built; WhatsApp/voice part [UNVERIFIED]).',
 'Full-vision SAM = Pakistan + GCC + US core TAM for all 11 segments. Because no buyer filter is applied it equals the regional TAM: the only filter is geography. GCC requires NPHIES/DHA/DoH/MOHAP licensing, Arabic and in-country hosting; US requires HIPAA BAAs, US hosting and (for many clinics) certified-EHR status. None exists yet.',
 '[PENDING LEGAL] Pakistan SAM assumes Pakistani patient data may be hosted in Mumbai (ap-south-1).',
 'Public facilities buy through tenders: public demand is inside SAM, but SOM lines for public buyers need longer sales cycles.',
 'SAM (v1) sheet is kept unchanged for audit; Headline now reads SAM_v2.',
]
for k, n in enumerate(notes):
    s2.cell(15 + k, 2, n)
for col, w in zip('ABCDEFGHIJKLMN', [8, 44, 14, 14, 16, 16, 16, 16, 16, 18, 16, 16, 16, 16]):
    s2.column_dimensions[col].width = w

# ---------------------------------------------------------------- SOM_v2
som = wb.create_sheet('SOM_v2', index=wb.sheetnames.index('SOM'))
hdr = ['Line', 'Market', 'Scenario', 'ACV USD/yr (ILLUSTRATIVE ASSUMPTION)', 'Annual churn after year 1 (ASSUMPTION)',
       "Churn in a customer's first year (ASSUMPTION)", 'New Y1', 'New Y2', 'New Y3', 'New Y4', 'New Y5',
       'Active Y1', 'Active Y2', 'Active Y3', 'Active Y4', 'Active Y5',
       'ARR Y1', 'ARR Y2', 'ARR Y3', 'ARR Y4', 'ARR Y5', 'Price benchmark (evidence for the assumption)', 'Benchmark URL']
som.append(hdr)
XMED = 'https://xmed.pk/pricing.html'
LINES = [
 # line, market, benchmark, url, {scenario: (acv, churn, first, [new])}
 ('PK clinics (N02)', 'Pakistan', 'xMed Basic+ Rs 7,500/mo (~$326/yr; billing unit not stated on page)', XMED,
  {'Conservative': (150, .20, .39, [30, 100, 200, 350, 500]), 'Base': (250, .15, .30, [60, 200, 450, 800, 1200]), 'Upside': (400, .10, .10, [100, 400, 900, 1600, 2500])}),
 ('PK dental (N03)', 'Pakistan', 'No Pakistan dental PMS price found; Open Dental outside-US $89/location/mo', 'https://opendental.com/site/fees.html',
  {'Conservative': (150, .20, .39, [5, 15, 30, 50, 70]), 'Base': (250, .15, .30, [10, 40, 90, 150, 220]), 'Upside': (400, .10, .10, [20, 80, 180, 300, 450])}),
 ('PK labs (N04)', 'Pakistan', 'No Pakistan LIS price found; CrelioHealth US LIS Smart $600/mo', 'https://creliohealth.com/pricing/',
  {'Conservative': (600, .20, .39, [3, 8, 15, 25, 35]), 'Base': (900, .15, .30, [5, 20, 45, 80, 120]), 'Upside': (1500, .10, .10, [10, 40, 90, 160, 240])}),
 ('PK pharmacies (N05)', 'Pakistan', 'xMed pharmacy add-on Rs 1,000/mo (~$43/yr)', XMED,
  {'Conservative': (60, .25, .39, [10, 40, 100, 180, 250]), 'Base': (100, .18, .30, [20, 100, 250, 450, 700]), 'Upside': (180, .12, .12, [50, 250, 600, 1000, 1500])}),
 ('PK hospitals (N01, public + private)', 'Pakistan', 'Healthray hospital basic INR 54,000/yr (~$575); public hospitals buy by tender (longer cycle)', 'https://healthray.com/pricing/',
  {'Conservative': (3000, .10, .10, [1, 1, 2, 3, 4]), 'Base': (6000, .08, .08, [1, 3, 6, 10, 15]), 'Upside': (12000, .05, .05, [2, 6, 12, 20, 30])}),
 ('GCC clinics (N02)', 'GCC', 'Clinicea $59-89 per practitioner/mo', 'https://clinicea.com/pricing',
  {'Conservative': (1000, .15, .39, [0, 0, 0, 10, 30]), 'Base': (1500, .12, .30, [0, 0, 20, 60, 120]), 'Upside': (2400, .08, .08, [0, 10, 50, 150, 300])}),
 ('GCC labs (N04)', 'GCC', 'CrelioHealth UAE Standard $900/mo, Advanced $1,800/mo', 'https://creliohealth.com/ae/lab-software/lims-pricing/',
  {'Conservative': (8000, .15, .39, [0, 0, 0, 2, 5]), 'Base': (10800, .12, .30, [0, 0, 3, 8, 15]), 'Upside': (16000, .08, .08, [0, 2, 6, 15, 30])}),
 ('US clinics (N02)', 'US', 'Tebra $349 (low volume) to $599-799 per provider/mo; Cliniko $95/practice/mo (2-5 practitioners)', 'https://www.tebra.com/pricing/overview',
  {'Conservative': (1800, .20, .39, [0, 0, 10, 40, 100]), 'Base': (3000, .15, .30, [0, 20, 80, 200, 400]), 'Upside': (4800, .10, .10, [0, 50, 200, 500, 1000])}),
 ('US dental (N03)', 'US', 'Open Dental $149-199/location/mo', 'https://opendental.com/site/fees.html',
  {'Conservative': (1000, .20, .39, [0, 0, 2, 10, 25]), 'Base': (1500, .15, .30, [0, 5, 20, 50, 100]), 'Upside': (2400, .10, .10, [0, 10, 50, 120, 250])}),
 ('US labs (N04)', 'US', 'CrelioHealth US LIS Smart $600/mo, Optimized $1,400/mo', 'https://creliohealth.com/pricing/',
  {'Conservative': (4000, .20, .39, [0, 0, 1, 3, 6]), 'Base': (6000, .15, .30, [0, 2, 5, 10, 20]), 'Upside': (9600, .10, .10, [0, 4, 10, 25, 50])}),
]
r = 2
for line, mkt, bench, url, sc in LINES:
    for scen in ('Conservative', 'Base', 'Upside'):
        acv, ch, first, new = sc[scen]
        row = [line, mkt, scen, acv, ch, first] + new
        row += [f'=G{r}',
                f'=(L{r}-G{r})*(1-$E{r})+G{r}*(1-$F{r})+H{r}',
                f'=(M{r}-H{r})*(1-$E{r})+H{r}*(1-$F{r})+I{r}',
                f'=(N{r}-I{r})*(1-$E{r})+I{r}*(1-$F{r})+J{r}',
                f'=(O{r}-J{r})*(1-$E{r})+J{r}*(1-$F{r})+K{r}']
        row += [f'={a}{r}*$D{r}' for a in 'LMNOP']
        row += [bench, url]
        som.append(row)
        for c in 'DEFGHIJK':
            som[f'{c}{r}'].fill = ORG
        for c in 'LMNOPQRSTU':
            som[f'{c}{r}'].fill = GRN
        r += 1
last = r - 1  # 31
r += 1
tot_rows = {}
for scen in ('Conservative', 'Base', 'Upside'):
    som.cell(r, 1, f'TOTAL {scen}').font = B
    for a in 'QRSTU':
        som[f'{a}{r}'] = f'=SUMIF($C$2:$C${last},"{scen}",{a}$2:{a}${last})'
    tot_rows[scen] = r
    r += 1
for scen in ('Conservative', 'Base', 'Upside'):
    som.cell(r, 1, f'of which US - {scen}')
    for a in 'QRSTU':
        som[f'{a}{r}'] = f'=SUMIFS({a}$2:{a}${last},$C$2:$C${last},"{scen}",$B$2:$B${last},"US")'
    tot_rows['US ' + scen] = r
    r += 1
for scen in ('Conservative', 'Base', 'Upside'):
    som.cell(r, 1, f'of which Pakistan - {scen}')
    for a in 'QRSTU':
        som[f'{a}{r}'] = f'=SUMIFS({a}$2:{a}${last},$C$2:$C${last},"{scen}",$B$2:$B${last},"Pakistan")'
    tot_rows['PK ' + scen] = r
    r += 1
r += 1
cap = r
som.cell(r, 1, 'Capacity check (base): total new logos Y5'); som[f'F{r}'] = f'=SUMIF($C$2:$C${last},"Base",K$2:K${last})'; r += 1
som.cell(r, 1, 'Go-lives per implementer per year (ASSUMPTION)'); som[f'F{r}'] = 250; som[f'F{r}'].fill = ORG; r += 1
som.cell(r, 1, 'Implied implementation FTE in Y5'); som[f'F{r}'] = f'=F{r-2}/F{r-1}'; r += 1
som.cell(r, 1, 'Base SOM Y5 / Full-vision SAM'); som[f'F{r}'] = f'=U{tot_rows["Base"]}/SAM_v2!$N$13'; r += 1
som.cell(r, 1, 'Base SOM Y5 Pakistan / Current-product SAM Pakistan'); som[f'F{r}'] = f'=U{tot_rows["PK Base"]}/SAM_v2!$H$13'; r += 1
som.cell(r, 1, 'Base SOM Y5 US / Current-product SAM US'); som[f'F{r}'] = f'=U{tot_rows["US Base"]}/SAM_v2!$J$13'; r += 1
r += 1
for n in [
 'Model: active(t) = [active(t-1) - new(t-1)] x (1 - churn) + new(t-1) x (1 - first-year churn) + new(t). ARR = active x ACV. Year 1 = calendar 2027.',
 "First-year churn reflects SMB benchmark CRV-CHURN (~39%/yr at $500-5,000 ACV): base 30%, conservative 39%, upside = normal churn. Hospitals keep 8% (base) with no first-year step because of switching cost.",
 'Entry: GCC year 3 base (4 conservative, 2 upside) - needs licensing, Arabic, in-country hosting. US year 2 base (3 conservative, 2 upside) - needs HIPAA BAAs, US hosting, e-prescribing/claims connections, US sales team. Sales cost (CAC) is NOT modelled.',
 'Products not yet built may be added as lines only from the year they ship on the roadmap (owner rule, 12 Dec 2026). Public-sector lines need tender-length sales cycles.',
 'All ACVs, churn and new-customer counts are ILLUSTRATIVE ASSUMPTIONS, never added to TAM or SAM. SOM (v1) sheet kept unchanged for audit.',
]:
    som.cell(r, 1, n); r += 1
for col, w in zip('ABCDEFGHIJKLMNOPQRSTUVW', [30, 10, 12, 12, 11, 11] + [7] * 5 + [9] * 5 + [11] * 5 + [60, 40]):
    som.column_dimensions[col].width = w

# ---------------------------------------------------------------- payments: Pakistan card share
gi = wb['GAP_Payments']
gi['C10'] = f'=B10*{U["PK_CARD_LO"]}*GAP_Inputs!$B$5'
gi['D10'] = f'=B10*{U["PK_CARD_BASE"]}*GAP_Inputs!$B$5'
gi['E10'] = f'=B10*{U["PK_CARD_HI"]}*GAP_Inputs!$B$5'
gi['F10'] = 'Pakistan uses its own card share (5% / 7.5% / 10%, UPD_Inputs): SBP FY26 POS card payments total ~PKR 3.1T for the whole economy and only 4.3% of people paid a merchant digitally (IPA). Fee 2.9% kept as an upper bound; Raast/wallet rails charge far less.'
for c, k in (('C', 'GAP_Inputs!$B$6'), ('D', 'GAP_Inputs!$B$7'), ('E', 'GAP_Inputs!$B$8')):
    gi[f'{c}11'] = f'=(B11-B10)*{k}*GAP_Inputs!$B$5+{c}10'
gi['A15'] = 'Pakistan + GCC card-fee pool, base (gross fees, NOT a Wumi SAM)'
gi['A17'] = 'Check: Pakistan health card spend implied at the old 75% card share, as % of ALL Pakistan POS card payments FY26'
gi['D17'] = f'=B10*GAP_Inputs!$B$7/({U["PK_POS_CARD_PKR"]}/FX!$B$2)'
gi['F17'] = 'Old assumption would need about a third of all card spending at shops in Pakistan to be health spending - implausible.'
gi['A18'] = 'Check: Pakistan health card spend at new base share, as % of all POS card payments'
gi['D18'] = f'=B10*{U["PK_CARD_BASE"]}/({U["PK_POS_CARD_PKR"]}/FX!$B$2)'
gi['A19'] = 'Cross-check: US OOP, WHO GHED vs CMS NHE 2024'
gi['D19'] = f'=B6/{U["US_OOP_CMS"]}'

# ---------------------------------------------------------------- procurement
pr = wb['GAP_Procurement']
pr['B7'] = f'=GAP_Inputs!$B$16*(1-{U["DRAP_RET_DISC"]})'
pr['F7'] = 'Pharmacy: DRAP/industry retail sales FY26 x (1 - 15% DRAP retailer discount) = what pharmacies pay; devices: global x Pakistan health-spend share (PROXY)'
pr['A18'] = 'ILLUSTRATIVE REVENUE OPPORTUNITY (not SAM) - Pakistan + GCC, base: goods value x 10% on platform x 3% take (all Wumi assumptions)'
pr['F18'] = '[DESIGN ONLY] [PENDING LEGAL] No DRAP rule covers online B2B medicine marketplaces; Drugs Act s.23 requires a licence to sell (incl. offering for sale/distribution). Needs marketplace build, supplier onboarding, legal review.'
pr['A19'] = 'Retail value includes the pharmacy margin; Pakistan row is now at purchase value (MRP x 85%, DRAP-DPP-2018). US/UK/EU/GCC rows remain retail value (upper bound) - no equivalent regulated discount sourced.'

# ---------------------------------------------------------------- Headline
h = wb['Headline']
h['A5'] = 'Current-product SAM - Pakistan (public + private, built products incl. hospital pilot)'; h['C5'] = '=SAM_v2!$H$13'
h['A6'] = 'Full-vision SAM - Pakistan + GCC + US (public + private, all products incl. not yet built)'; h['C6'] = '=SAM_v2!$N$13'
h['A7'] = 'Current-product SAM - US (built products excl. hospital; from US entry, year 2)'; h['C7'] = '=SAM_v2!$J$13'
h['A8'] = 'Year-1 SOM (ARR, illustrative pricing, incl. US)'
h['A9'] = 'Year-3 SOM (ARR, illustrative pricing, incl. US)'
h['A10'] = 'Year-5 SOM (ARR, illustrative pricing, incl. US)'
for row, col in ((8, 'Q'), (9, 'S'), (10, 'U')):
    h[f'B{row}'] = f'=SOM_v2!${col}${tot_rows["Conservative"]}'
    h[f'C{row}'] = f'=SOM_v2!${col}${tot_rows["Base"]}'
    h[f'D{row}'] = f'=SOM_v2!${col}${tot_rows["Upside"]}'
h['A14'] = 'Current-product SAM - Pakistan excl. hospital'; h['C14'] = '=SAM_v2!$I$13'
h['A15'] = 'Year-5 SOM - US lines only (ARR)'
h['B15'] = f'=SOM_v2!$U${tot_rows["US Conservative"]}'; h['C15'] = f'=SOM_v2!$U${tot_rows["US Base"]}'; h['D15'] = f'=SOM_v2!$U${tot_rows["US Upside"]}'
h['A18'] = '[PENDING LEGAL] Pakistan SAM assumes Pakistani PHI hosting in Mumbai passes legal review; GCC and US entry assume in-country / US hosting not yet built. Updated 12 Dec 2026: SAM_v2 and SOM_v2 replace SAM and SOM (kept for audit).'
for rr in (5, 6, 7, 14, 15):
    for c in 'BCD':
        if h[f'{c}{rr}'].value:
            h[f'{c}{rr}'].fill = GRN

# old sheets: mark superseded
for name, new in (('SAM', 'SAM_v2'), ('SOM', 'SOM_v2')):
    ws = wb[name]
    ws.cell(ws.max_row + 2, 2, f'SUPERSEDED on 12 Dec 2026 by {new} (public + private, US included, first-year churn). Kept unchanged for audit; QC tests 5, 6 and 13 still check this version.')

# ---------------------------------------------------------------- QC tests
qc = wb['QC_Tests']
qc['B16'] = 'No rejected input used (live formula of TAM_TopDown!F6 does not reference the $116B input B29)'
qc['C16'] = '=IF(ISNUMBER(SEARCH("B$29",FORMULATEXT(TAM_TopDown!F6))),0,1)'
PASS = '=IF(ABS(C{r}-D{r})<=MAX(1,ABS(D{r})*0.000000001),"PASS","FAIL")'
new_tests = [
 ('SAM_v2 full-vision total = Pakistan + GCC + US core TAM', '=SAM_v2!N13', '=SAM_v2!E13+SAM_v2!F13+SAM_v2!G13'),
 ('Current-product SAM (Pakistan) <= full-vision SAM (Pakistan)', '=IF(SAM_v2!H13<=SAM_v2!K13,1,0)', '=1'),
 ('SOM_v2 base Y5 below full-vision SAM', f'=IF(SOM_v2!U{tot_rows["Base"]}<SAM_v2!N13,1,0)', '=1'),
 ('SOM_v2 US lines earn nothing in year 1 (entry year 2 or later)', f'=SOM_v2!Q{tot_rows["US Base"]}+SOM_v2!Q{tot_rows["US Conservative"]}+SOM_v2!Q{tot_rows["US Upside"]}', '=0'),
 ('SOM_v2 regional parts sum to total (base Y5)', f'=SOM_v2!U{tot_rows["US Base"]}+SOM_v2!U{tot_rows["PK Base"]}+SUMIFS(SOM_v2!U2:U{last},SOM_v2!C2:C{last},"Base",SOM_v2!B2:B{last},"GCC")', f'=SOM_v2!U{tot_rows["Base"]}'),
 ('Conservative <= Base <= Upside (SOM_v2 Y5)', f'=IF(AND(SOM_v2!U{tot_rows["Conservative"]}<=SOM_v2!U{tot_rows["Base"]},SOM_v2!U{tot_rows["Base"]}<=SOM_v2!U{tot_rows["Upside"]}),1,0)', '=1'),
 ('Pakistan payments uses its own card share (not the 75% default)', '=IF(ISNUMBER(SEARCH("UPD_Inputs",FORMULATEXT(GAP_Payments!D10))),1,0)', '=1'),
]
for k, (name, c, d) in enumerate(new_tests):
    r = 17 + k
    qc[f'A{r}'] = 16 + k
    qc[f'B{r}'] = name
    qc[f'C{r}'] = c
    qc[f'D{r}'] = d
    qc[f'E{r}'] = PASS.format(r=r)

# ---------------------------------------------------------------- README
rd = wb['README']
rd['A1'] = 'WUMI HEALTH - TAM / SAM / SOM MASTER WORKBOOK (re-evaluation 11 Dec 2026, updated 12 Dec 2026)'
rd.cell(rd.max_row + 2, 1, 'UPDATE 12 Dec 2026: SAM_v2 (public + private, US, full-vision and current-product SAM), SOM_v2 (US lines, first-year churn), '
        'Pakistan payment card share (UPD_Inputs), procurement at purchase value for Pakistan and relabelled as illustrative revenue opportunity, '
        'new sources in UPD_Sources, QC tests 16-23. SAM and SOM (v1) kept for audit.')

wb.save(sys.argv[2])
print('saved', sys.argv[2], 'SOM total rows', tot_rows, 'last line row', last, 'capacity row', cap)
