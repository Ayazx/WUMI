"""Re-run the Wumi full-vision market model with researched prices for S01, S07, S09, R01.
Method = the model's own: BU TAM = quantity x price; SAM = TAM x the model's SAM/TAM ratio for that
stream and region; SOM = paid units x price, capped by SAM. Top-down TAM/SAM use published market
sizes, not prices, so they do not change. Only price inputs change; all quantities stay at model base."""
import csv, sys, collections
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

bridge_path, out = sys.argv[1], sys.argv[2]
REG = ['Pakistan', 'MENA', 'US', 'Rest']
B = collections.defaultdict(dict)   # (method, stream) -> region -> (tam, sam, y3, y5)
for r in csv.DictReader(open(bridge_path, encoding='utf-8-sig')):
    if r['Scope'] == 'Full vision' and r['Stream'] != 'TOTAL':
        B[(r['Method'], r['Stream'])][r['Geography']] = tuple(float(r[k] or 0) for k in
            ['TAM USD', 'SAM USD', 'Year 3 SOM USD full vision only', 'SOM USD at stated horizon'])
totals = {(r['Method'], r['Geography']): r for r in csv.DictReader(open(bridge_path, encoding='utf-8-sig'))
          if r['Scope'] == 'Full vision' and r['Stream'] == 'TOTAL'}

# Model's own prices (Editable TAM inputs / Editable SAM SOM): low, base, high
MODEL = {
    'S01_BU': (55000, 175000, 360000),          # annual hospital suite per site, whole BU term
    'S07_BU': (650, 1200, 2200),                # core pharmacy software/POS per pharmacy per year
    'S09_BU': (190000, 300000, 430000),         # hospital implementation project value
    'R01_BU': (160000, 310000, 500000),         # fee per commissioned study
    'S01_SOM': (60000, 95000, 160000), 'S07_SOM': (2800, 7300, 21000),
    'S09_SOM': (15000, 28000, 70000), 'R01_SOM': (50000, 130000, 300000),
}
# Share of each stream's global base BU that the priced term carries (Editable TAM inputs, base)
W = {'S01': 1.0, 'R01': 1.0, 'S07': 2190517200 / 60750343680, 'S09': 7152120000 / 29715484290}
# Researched prices (price-research-findings.md); regions without matching evidence use the model's own prices
EVID = {
    ('S01', 'US'): (25000, 100000, 300000),       # Oracle Health annual licence small / medium / large
    ('S01', 'Pakistan'): (2300, 9100, 45000),     # India SaaS HMS bands as proxy (Rs2L / Rs4-12L mid / Rs40L at 88/US$)
    ('S07', 'US'): (1800, 2400, 3600),            # independent pharmacy software $150 / ~$200 / $300 a month
    ('S09', 'US'): (50000, 225000, 800000),       # Cerner hospital implementation small / medium mid / large
    ('S09', 'Pakistan'): (6000, 14500, 39000),    # India customisation packages as proxy
    ('R01', 'ALL'): (80000, 125000, 500000),      # retrospective RWE low / single-country study / retrospective high
}
SOM_EVID = {('S01', 'US'), ('S01', 'Pakistan'), ('R01', 'ALL')}  # same unit as the SOM price

def price(s, r, k, kind):
    e = EVID.get((s, r)) or EVID.get((s, 'ALL'))
    if kind == 'BU':
        return e[k] if e else MODEL[f'{s}_BU'][k]
    return e[k] if e and ((s, r) in SOM_EVID or (s, 'ALL') in SOM_EVID) else MODEL[f'{s}_SOM'][k]

def run(k, prices=price):
    """k: 0 low, 1 base, 2 high. Returns region -> dict of measures."""
    res = {r: collections.Counter() for r in REG}
    per_stream = collections.Counter()  # global year-5 SOM by stream
    streams = sorted({s for (_, s) in B})
    for s in streams:
        for r in REG:
            td, bu = B[('TD', s)][r], B[('BU', s)][r]
            bu_tam, bu_sam = bu[0], bu[1]
            y3, y5 = td[2], td[3]
            if s in W:
                f = 1 - W[s] + W[s] * prices(s, r, k, 'BU') / MODEL[f'{s}_BU'][1]
                bu_tam, bu_sam = bu[0] * f, bu[1] * f
                g = prices(s, r, k, 'SOM') / MODEL[f'{s}_SOM'][1]
                cap = (td[1] + bu_sam) / 2
                y3, y5 = min(td[2] * g, cap), min(td[3] * g, cap)
            per_stream[s] += y5
            res[r].update({'TAM TD': td[0], 'TAM BU': bu_tam, 'SAM TD': td[1], 'SAM BU': bu_sam, 'SOM Y3': y3, 'SOM Y5': y5})
    res['Global'] = sum((res[r] for r in REG), collections.Counter())
    for r in list(res):
        res[r]['TAM mid'] = (res[r]['TAM TD'] + res[r]['TAM BU']) / 2
        res[r]['SAM mid'] = (res[r]['SAM TD'] + res[r]['SAM BU']) / 2
    res['_stream'] = per_stream
    return res

# self-check: model prices everywhere reproduce the model's published base totals
chk = run(1, prices=lambda s, r, k, kind: MODEL[f'{s}_{kind}'][1])
for m, col in [('TAM TD', 'TAM USD'), ('SAM TD', 'SAM USD')]:
    assert abs(chk['Global'][m] - float(totals[('TD', 'Global')][col])) < 1e3
assert abs(chk['Global']['TAM BU'] - float(totals[('BU', 'Global')]['TAM USD'])) < 1e3
assert abs(chk['Global']['SAM BU'] - float(totals[('BU', 'Global')]['SAM USD'])) < 1e3
assert abs(chk['Global']['SOM Y5'] - 50687650) < 1 and abs(chk['Pakistan']['SOM Y5'] - 14436930) < 1

scen = {'Low prices': run(0), 'Base prices': run(1), 'High prices': run(2)}
MEAS = ['TAM TD', 'TAM BU', 'TAM mid', 'SAM TD', 'SAM BU', 'SAM mid', 'SOM Y3', 'SOM Y5']
REGS = ['Global', 'Pakistan', 'MENA', 'US', 'Rest']
LABEL = {'Rest': 'Rest of world', 'US': 'United States'}

wb = openpyxl.Workbook(); ws = wb.active; ws.title = 'Results'
bold, hdr = Font(bold=True), PatternFill('solid', fgColor='DCEFEA')
ws.append(['Wumi full-vision market model, re-priced with researched prices (USD a year). Quantities, SAM filters and the other 39 streams stay at model base.'])
ws.append([])
ws.append(['Region', 'Measure', 'Model as published (base)'] + list(scen))
for c in ws[3]: c.font, c.fill = bold, hdr
for r in REGS:
    for m in MEAS:
        ws.append([LABEL.get(r, r), m, chk[r][m]] + [scen[k][r][m] for k in scen])
for row in ws.iter_rows(min_row=4, min_col=3):
    for c in row: c.number_format = '$#,##0.00,,"M"' if c.value < 1e9 else '$#,##0.00,,,"B"'
for col, w in zip('ABCDEF', [16, 10, 26, 18, 18, 18]): ws.column_dimensions[col].width = w

wp = wb.create_sheet('Prices used')
wp.append(['Stream', 'Price', 'Region', 'Low', 'Base', 'High', 'Basis'])
for c in wp[1]: c.font, c.fill = bold, hdr
rows = [
 ('S01 Hospital HIS core', 'per hospital per year (BU and SOM)', 'United States', *EVID[('S01','US')], 'Oracle Health annual licence: small $25-45K, medium $75-125K, large $150-300K (Arkenea, vendor blog)'),
 ('S01 Hospital HIS core', 'per hospital per year (BU and SOM)', 'Pakistan', *EVID[('S01','Pakistan')], 'India SaaS HMS bands as proxy, Rs2L to Rs40L at Rs88/US$ (Codingclave); PESSI tender ~$11K per hospital one-off'),
 ('S01 Hospital HIS core', 'BU per hospital per year', 'MENA, Rest of world', *MODEL['S01_BU'], 'No matching evidence: model prices kept'),
 ('S01 Hospital HIS core', 'SOM per hospital per year', 'MENA, Rest of world', *MODEL['S01_SOM'], 'No matching evidence: model prices kept'),
 ('S07 Pharmacy', 'BU core software/POS per pharmacy per year', 'United States', *EVID[('S07','US')], '$150 / ~$200 / $300 a month (Fit Small Business, 2023)'),
 ('S07 Pharmacy', 'BU core software/POS per pharmacy per year', 'Other regions', *MODEL['S07_BU'], 'No matching evidence: model prices kept'),
 ('S07 Pharmacy', 'automation, fulfilment, support terms', 'All', '', 'unchanged', '', 'No price found: model base kept (96% of S07 bottom-up)'),
 ('S07 Pharmacy', 'SOM per pharmacy contract', 'All', *MODEL['S07_SOM'], 'Contract bundles software, automation and fulfilment; no matching evidence: model prices'),
 ('S09 Implementation', 'BU hospital project value', 'United States', *EVID[('S09','US')], 'Cerner implementation: small $50-100K, medium $150-300K, large $400-800K (Arkenea)'),
 ('S09 Implementation', 'BU hospital project value', 'Pakistan', *EVID[('S09','Pakistan')], 'India customisation packages Rs5.25L-34.5L as proxy (Healthray)'),
 ('S09 Implementation', 'BU hospital project value', 'MENA, Rest of world', *MODEL['S09_BU'], 'No matching evidence: model prices kept'),
 ('S09 Implementation', 'managed support and clinic onboarding terms', 'All', '', 'unchanged', '', 'No price found: model base kept (76% of S09 bottom-up)'),
 ('S09 Implementation', 'SOM per contract', 'All', *MODEL['S09_SOM'], 'Mixed contract unit; no matching evidence: model prices'),
 ('R01 Research', 'per study (BU and SOM)', 'All', *EVID[('R01','ALL')], 'Retrospective RWE $80-500K (ProPharma); single-country study ~$125K (Vitaccess)'),
]
for r in rows: wp.append(list(r))
for col, w in zip('ABCDEFG', [22, 40, 20, 12, 12, 12, 90]): wp.column_dimensions[col].width = w

wm = wb.create_sheet('Method')
for line in [
 'Top-down TAM and SAM come from published market sizes, not unit prices, so they do not change.',
 'Bottom-up TAM: the priced term of each stream is scaled by new price / model base price. Other terms of the stream are unchanged.',
 'Regional bottom-up uses the model\'s own regional split of quantities; only the price per unit changes by region.',
 'Bottom-up SAM keeps the model\'s SAM-to-TAM ratio for that stream and region.',
 'SOM: the model\'s paid units by region x new price, capped at that stream\'s midpoint SAM in that region.',
 'Low, base and high vary prices only. Quantities, attach rates, SAM filters and paid units stay at model base.',
 'Regions with no matching price evidence (MENA, Rest of world) use the model\'s own low/base/high prices.',
 'Pakistan uses Indian prices as a proxy. No Pakistan price list was found apart from one 2022 government tender.',
 'The model has no UK, EU-27 or India split, so they stay inside Rest of world.',
 'Exchange rate assumed: Rs88 per US$ for Indian rupees. Check before use.',
]: wm.append([line])
wm.column_dimensions['A'].width = 130
wb.save(out)
if len(sys.argv) > 3:  # figures for the deck builder
    import json
    d = {k: {r: dict(v) for r, v in sc.items()} for k, sc in scen.items()}
    d['som_price'] = {f'{st}|{r}': [price(st, r, k, 'SOM') for k in range(3)] for st in W for r in REG}
    json.dump(d, open(sys.argv[3], 'w'), indent=1)

def fm(v): return f"${v/1e9:,.2f}B" if v >= 1e9 else f"${v/1e6:,.2f}M"
for r in REGS:
    print(LABEL.get(r, r))
    for m in MEAS:
        print(f"  {m:8} model {fm(chk[r][m]):>10} | " + " | ".join(f"{k.split()[0]} {fm(scen[k][r][m]):>10}" for k in scen))
