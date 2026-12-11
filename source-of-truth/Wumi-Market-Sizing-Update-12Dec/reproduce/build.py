"""Builds the master workbook (formulas) for the Wumi market-sizing re-evaluation."""
import csv, sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter as L
sys.path.insert(0, os.path.dirname(__file__))
import data as D

W = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1]
SRC = W + '/src'
PRIOR = W + '/prior/market/global-countries.csv'

wb = Workbook()
HB = Font(bold=True, color='FFFFFF'); HF = PatternFill('solid', fgColor='1F3A5F')
INP = PatternFill('solid', fgColor='FFF2CC'); ASSUME = PatternFill('solid', fgColor='FCE4D6'); OUTF = PatternFill('solid', fgColor='E2EFDA')
USD = '#,##0;[Red]-#,##0'; BN = '#,##0.00,,,"B";[Red]-#,##0.00,,,"B"'; MN = '#,##0.00,,"M"'; PCT = '0.0%'

def sheet(name, headers, widths=None):
    ws = wb.create_sheet(name)
    ws.append(headers)
    for i, _ in enumerate(headers, 1):
        c = ws.cell(1, i); c.font = HB; c.fill = HF; c.alignment = Alignment(wrap_text=True, vertical='top')
        ws.column_dimensions[L(i)].width = (widths[i-1] if widths and i <= len(widths) else 16)
    ws.freeze_panes = 'A2'
    return ws

wb.remove(wb.active)
readme = wb.create_sheet('README')

# ------------------------------------------------------------------ Sources
ws = sheet('Sources', ['Source ID','Title','Publisher','URL','Published / updated','Data reference year','Tier (1 best)','Confidence','What it measures (exact figures extracted)','Limitations','Date accessed'], [14,40,26,50,16,16,8,11,60,60,12])
for s in D.SOURCES:
    ws.append(list(s) + [D.ACCESSED])

# ------------------------------------------------------------------ FX
fx = sheet('FX', ['Currency','Units per USD','Source ID','Note'], [10,14,12,60])
FXROW = {}
for i, (cur, val, sid, note) in enumerate(D.FX, start=2):
    fx.append([cur, val, sid, note]); FXROW[cur] = f"FX!$B${i}"; fx.cell(i, 2).fill = INP

# ------------------------------------------------------------------ Inputs
inp = sheet('Market_Inputs', ['Key','Value','Source ID','Description'], [20,18,14,70])
IN = {}
for i, (k, v, sid, desc) in enumerate(D.INPUTS, start=2):
    inp.append([k, v, sid, desc]); IN[k] = f"Market_Inputs!$B${i}"
    c = inp.cell(i, 2); c.fill = INP; c.number_format = PCT if v < 1 else USD

# ------------------------------------------------------------------ TAM top-down
F = {
 'N01': (f"={IN['EHR_GVR_2026']}*{IN['EHR_GVR_ACUTE']}", f"={IN['HIS_GVR_2026']}*{IN['HIS_GVR_SW']}", f"={IN['HIS_MOR_2026']}*(1-{IN['HIS_MOR_SERV']})",
         "Cons: acute EHR software+services (GVR EHR x acute 45.2%). Base: GVR HIS x software share 45%. High: Mordor HIS minus services (includes hardware, not separable)."),
 'N02': (f"={IN['EHR_GVR_2026']}*(1-{IN['EHR_GVR_ACUTE']})*(1-{IN['EHR_GVR_PROFSERV']})",
         f"={IN['EHR_GVR_2026']}*(1-{IN['EHR_GVR_ACUTE']})*(1-{IN['EHR_GVR_PROFSERV']})+{IN['PMS_MOR_2026']}*{IN['PMS_MOR_SW']}*(1-{IN['PMS_MOR_HOSP']})*(1-{IN['PMS_MOR_INTEG']})",
         f"={IN['EHR_GVR_2026']}*(1-{IN['EHR_GVR_ACUTE']})*(1-{IN['EHR_GVR_PROFSERV']})+{IN['PMS_MOR_2026']}*{IN['PMS_MOR_SW']}*(1-{IN['PMS_MOR_HOSP']})",
         "Non-acute EHR software (includes post-acute care; outpatient-only split not published) + non-hospital PM software. Base adds only standalone PM (1 - integrated 61.88%); cons assumes all PM embedded; high assumes none embedded."),
 'N03': (f"={IN['DENT_MOR_2026']}*{IN['DENT_MOR_CLINIC']}", f"={IN['DENT_MOR_2026']}*{IN['DENT_MOR_CLINIC']}", f"={IN['DENT_MOR_2026']}",
         "Mordor dental PMS; base keeps dental-clinic end users (85.13%), high all end users."),
 'N04': (f"={IN['LIS_MOR_2026']}*(1-{IN['LIS_MOR_SERV']})*(1-{IN['LIS_MOR_HOSP']})", f"={IN['LIS_MOR_2026']}*(1-{IN['LIS_MOR_SERV']})", f"={IN['LIS_MOR_2026']}",
         "Mordor LIS software (1 - services 60.05%). Cons drops hospital/clinic labs (possible HIS overlap). High includes LIS services."),
 'N05': (f"={IN['PHINV_GVR_2026']}*(1-{IN['PHINV_GVR_CAB']})", f"={IN['PHSW_GMR_2025']}*{IN['PHSW_GMR_SW']}", f"={IN['PHINV_GVR_2026']}",
         "Mordor/Introspective 'pharmacy management system' estimates ($58-116B) REJECTED (fail plausibility). Cons: GVR pharmacy inventory software (1 - cabinets 76.92%). Base (revised 11 Dec): Growth Market Reports pharmacy software x software share 63.5% (2025 value). High: GVR incl. cabinets."),
 'N06': ("=0", f"={IN['INTEROP_MOR_2026']}*{IN['INTEROP_MOR_SW']}", f"={IN['INTEROP_MOR_2026']}",
         "Cons treats exchange as embedded in EHR/HIS. Base: Mordor interoperability software (46.02%). High incl. services."),
 'N07': (f"={IN['RCM_MOR_2026']}*(1-{IN['RCM_MOR_SERV']})*(1-{IN['RCM_MOR_HOSP']})",
         f"={IN['RCM_MOR_2026']}*(1-{IN['RCM_MOR_SERV']})*((1-{IN['RCM_MOR_HOSP']})+{IN['RCM_MOR_HOSP']}*(1-{IN['RCM_GVR_INTEG']}))",
         f"={IN['RCM_MOR_2026']}*(1-{IN['RCM_MOR_SERV']})",
         "Mordor RCM software (1 - services 77.3%). Cons: non-hospital only. Base: + standalone share of hospital RCM (1 - integrated 71.3%, GVR). High: all RCM software. Outsourced billing services excluded. Claims-management reports not added (overlap)."),
 'N08': (f"={IN['AICONV_GVR_2026']}*{IN['AICONV_GVR_SW']}", f"={IN['AIDOC_MOR_2026']}", f"={IN['AIDOC_MOR_2026']}",
         "Cons: GVR AI clinical-conversation software. Base/high: Mordor AI clinical documentation (incl. services/devices)."),
 'N09': (f"={IN['PE_GVR_2026']}*{IN['PE_GVR_AI']}*{IN['PE_MOR_PROV']}", f"={IN['PE_MOR_2026']}*{IN['PE_MOR_SW']}*{IN['PE_MOR_PROV']}*(1-{IN['PE_MOR_POPH']})", f"={IN['PE_MOR_2026']}*{IN['PE_MOR_SW']}*{IN['PE_MOR_PROV']}",
         "Base: Mordor patient engagement x software x providers x (1 - population health). Shares multiplied assume independence (not published as cross-tabs). Cons: GVR AI-driven engagement x provider share (mixed publishers)."),
 'N10': ("=0", f"={IN['CDSS_FBI_2026']}*{IN['CDSS_FBI_SW']}", f"={IN['CDSS_FBI_2026']}",
         "Cons treats CDS as embedded in HIS/EHR (CDSS is an HIS type in GVR). Base: Fortune CDSS software."),
 'N11': (f"={IN['ERP_MOR_2026']}*{IN['ERP_MOR_SW']}", f"={IN['ERP_MOR_2026']}*{IN['ERP_MOR_SW']}", f"={IN['ERP_GVR_2026']}",
         "Mordor healthcare ERP software licences (61%). High: GVR total."),
 'N12': (f"={IN['HIS_MOR_2026']}*{IN['HIS_MOR_SERV']}",
         f"={IN['HIS_MOR_2026']}*{IN['HIS_MOR_SERV']}+{IN['LIS_MOR_2026']}*{IN['LIS_MOR_SERV']}+{IN['PMS_MOR_2026']}*(1-{IN['PMS_MOR_SW']})+{IN['ERP_MOR_2026']}*(1-{IN['ERP_MOR_SW']})+{IN['INTEROP_MOR_2026']}*(1-{IN['INTEROP_MOR_SW']})",
         f"={IN['HIS_MOR_2026']}*{IN['HIS_MOR_SERV']}+{IN['LIS_MOR_2026']}*{IN['LIS_MOR_SERV']}+{IN['PMS_MOR_2026']}*(1-{IN['PMS_MOR_SW']})+{IN['ERP_MOR_2026']}*(1-{IN['ERP_MOR_SW']})+{IN['INTEROP_MOR_2026']}*(1-{IN['INTEROP_MOR_SW']})+{IN['RCM_MOR_2026']}*{IN['RCM_MOR_SERV']}",
         "Services shares of the same publisher reports (never added on top of a total that already contains them). Mixes one-time implementation and recurring support - publishers do not split. High adds outsourced RCM/billing services (BPO)."),
 'N13': (None, None, None, "NOT SIZED. No independent estimate of healthcare payment-processing revenue by geography. Context only: gross OOP spend (transaction value, not revenue) on Countries sheet."),
 'N14': (None, None, None, "NOT SIZED. Commission pool on supplier GMV; no independent market estimate; GMV is not revenue."),
 'N15': ("=0", f"={IN['ADSB2B_US_2026']}", f"={IN['ADS_US_2026']}",
         "US ONLY, not global. Base: US pharma B2B (clinician) digital ads. High: all US healthcare & pharma digital ads. Cons 0 = not addressable before regulatory review [PENDING LEGAL]."),
 'N16': (f"={IN['RWE_MOR_2026']}*(1-{IN['RWE_MOR_SERV']})", f"={IN['RWE_MOR_2026']}", f"={IN['RWE_GMI_2026']}",
         "Mordor RWE solutions; cons = non-services portion; high = GMI."),
}
td = sheet('TAM_TopDown', ['Segment','Name','Layer','Original streams','Conservative USD','Base USD','High USD','Method and carve-outs','Sources','Confidence'], [8,44,10,22,16,16,16,90,30,11])
CONF = {'N01':'Medium','N02':'Medium-Low','N03':'Medium','N04':'Medium','N05':'Low','N06':'Low','N07':'Medium-Low','N08':'Medium','N09':'Low','N10':'Low','N11':'Medium','N12':'Low','N13':'n/a','N14':'n/a','N15':'Low (US only)','N16':'Medium'}
SRCS = {'N01':'HIS-GVR, EHR-GVR, HIS-MOR','N02':'EHR-GVR, PMS-MOR','N03':'DENT-MOR','N04':'LIS-MOR','N05':'PHINV-GVR, PHSW-GMR (PHARM-* rejected)','N06':'INTEROP-MOR','N07':'RCM-MOR, RCM-GVR','N08':'AIDOC-MOR, AICONV-GVR','N09':'PE-MOR, PE-GVR','N10':'CDSS-FBI','N11':'ERP-MOR, ERP-GVR','N12':'HIS-MOR, LIS-MOR, PMS-MOR, ERP-MOR, INTEROP-MOR, RCM-MOR','N13':'-','N14':'-','N15':'ADS-EMKT, ADSB2B-EMKT','N16':'RWE-MOR, RWE-GMI'}
TDROW = {}
for i, seg in enumerate(D.SEGMENTS, start=2):
    sid = seg[0]; c, b, h, m = F[sid]
    td.append([sid, seg[1], seg[2], seg[3], c if c else 'NOT SIZED', b if b else 'NOT SIZED', h if h else 'NOT SIZED', m, SRCS[sid], CONF[sid]])
    TDROW[sid] = i
    for col in (5, 6, 7): td.cell(i, col).number_format = USD; td.cell(i, col).fill = OUTF
r = len(D.SEGMENTS) + 3
td.cell(r, 2, 'CORE PROVIDER SOFTWARE TAM (N01-N11) - headline').font = Font(bold=True)
for col in (5, 6, 7):
    td.cell(r, col, f"=SUM({L(col)}{TDROW['N01']}:{L(col)}{TDROW['N11']})").number_format = USD
td.cell(r+1, 2, 'Services layer (N12) - not in headline')
for col in (5, 6, 7): td.cell(r+1, col, f"={L(col)}{TDROW['N12']}").number_format = USD
td.cell(r+2, 2, 'Core software + services')
for col in (5, 6, 7): td.cell(r+2, col, f"={L(col)}{r}+{L(col)}{r+1}").number_format = USD
td.cell(r+3, 2, 'Ecosystem sized (N15 US-only + N16 global) - not in headline')
for col in (5, 6, 7): td.cell(r+3, col, f"={L(col)}{TDROW['N15']}+{L(col)}{TDROW['N16']}").number_format = USD
td.cell(r+4, 2, 'Ecosystem NOT sized: N13 payments, N14 procurement')
CORE = {k: f"TAM_TopDown!${L(c)}${r}" for k, c in (('cons',5),('base',6),('high',7))}
SERV = {k: f"TAM_TopDown!${L(c)}${r+1}" for k, c in (('cons',5),('base',6),('high',7))}
ECO = {k: f"TAM_TopDown!${L(c)}${r+3}" for k, c in (('cons',5),('base',6),('high',7))}
TDB = lambda s: f"TAM_TopDown!$F${TDROW[s]}"
td.cell(r+6, 2, 'Vendor-revenue floor check (Tier 1/2): Epic 2024 + Waystar FY2025 + Veradigm FY2025')
td.cell(r+6, 6, f"={IN['EPIC_REV_2024']}+{IN['WAY_REV_2025']}+{IN['VRDM_REV_2025']}").number_format = USD
td.cell(r+7, 2, 'Floor as share of base core TAM (three vendors only)')
td.cell(r+7, 6, f"=F{r+6}/F{r}").number_format = PCT
td.cell(r+8, 2, 'REJECTED input kept for audit: Mordor pharmacy management system 2026 / Mordor HIS 2026 (ratio)')
td.cell(r+8, 6, f"={IN['PHARM_MOR_2026']}/{IN['HIS_MOR_2026']}").number_format = '0.00"x"'
VENDOR_ROW = r + 6

# ------------------------------------------------------------------ Countries & geography
REG_EU = set('AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split())
GCC = {'SAU':'Saudi Arabia','ARE':'UAE','QAT':'Qatar','KWT':'Kuwait','BHR':'Bahrain','OMN':'Oman'}
MENA = set('DZA EGY IRN IRQ ISR JOR LBN LBY MAR PSE SYR TUN YEM DJI MRT SDN'.split())
LATAM_EXCL = {'USA','CAN','BMU','GRL','SPM'}
def region(iso, m49, sub):
    if iso == 'PAK': return 'Pakistan'
    if iso in GCC: return GCC[iso]
    if iso == 'USA': return 'United States'
    if iso == 'GBR': return 'United Kingdom'
    if iso in REG_EU: return 'EU-27'
    if iso == 'IND': return 'India'
    if iso == 'CHN': return 'China'
    if iso in MENA: return 'Other MENA'
    if m49 == 'Africa': return 'Africa'
    if m49 == 'Americas' and iso not in LATAM_EXCL: return 'Latin America'
    if m49 in ('Asia', 'Oceania'): return 'Other Asia-Pacific'
    return 'Other markets'
REGIONS = ['Pakistan','Saudi Arabia','UAE','Qatar','Kuwait','Bahrain','Oman','United States','United Kingdom','EU-27','India','China','Other Asia-Pacific','Other MENA','Africa','Latin America','Other markets']
rows = list(csv.DictReader(open(PRIOR)))
cty = sheet('Countries', ['ISO3','Country / area','Wumi region','UN M49 region','CHE 2024 USD (WHO GHED)','Private share of CHE','OOP share of CHE','Share of world CHE','OOP spend USD (context, not revenue)','CHE status','Base core TAM allocated USD','Private CHE USD'], [7,34,18,12,18,12,12,12,18,30,18,16])
n = len(rows); last = n + 1
for i, x in enumerate(rows, start=2):
    che = float(x['health_spend_usd']) if x['health_spend_usd'] else None
    cty.append([x['iso3'], x['country_or_area'], region(x['iso3'], x['un_m49_region'], x['un_m49_subregion']), x['un_m49_region'], che,
                float(x['private_share']) if x['private_share'] else None, float(x['oop_share']) if x['oop_share'] else None,
                f"=IF(E{i}=\"\",0,E{i}/SUM($E$2:$E${last}))", f"=IF(OR(E{i}=\"\",G{i}=\"\"),0,E{i}*G{i})", x['che_coverage_detail'], f"=H{i}*{CORE['base']}", f"=IF(OR(E{i}=\"\",F{i}=\"\"),0,E{i}*F{i})"])
    cty.cell(i, 5).number_format = USD; cty.cell(i, 8).number_format = '0.000%'; cty.cell(i, 9).number_format = USD; cty.cell(i, 11).number_format = USD
cty.cell(last+2, 2, 'World total'); cty.cell(last+2, 5, f"=SUM(E2:E{last})").number_format = USD; cty.cell(last+2, 9, f"=SUM(I2:I{last})").number_format = USD
cty.cell(last+3, 2, 'Countries/areas listed'); cty.cell(last+3, 5, f"=COUNTA(A2:A{last})")
cty.cell(last+4, 2, 'Rows assigned to a Wumi region'); cty.cell(last+4, 5, f"=COUNTA(C2:C{last})")
CTY_LAST = last
CTYREF = lambda col: f"Countries!${col}$2:${col}${last}"
def iso_row(iso): return next(i for i, x in enumerate(rows, start=2) if x['iso3'] == iso)

geo = sheet('Geo_Bridge', ['Wumi region','CHE USD','Share of world CHE','Private share (CHE-weighted)'] + [f"{s[0]} base" for s in D.SEGMENTS[:11]] + ['Core TAM cons','Core TAM base','Core TAM high','Services N12 base'], [20,16,10,10] + [13]*11 + [15,15,15,15])
GEOROW = {}
for i, rg in enumerate(REGIONS, start=2):
    row = [rg, f"=SUMIF({CTYREF('C')},A{i},{CTYREF('E')})", f"=B{i}/Countries!$E${last+2}",
           f"=IFERROR(SUMIF({CTYREF('C')},A{i},{CTYREF('L')})/B{i},0)"]
    for k, s in enumerate(D.SEGMENTS[:11]):
        row.append(f"=$C{i}*{TDB(s[0])}")
    row += [f"=$C{i}*{CORE['cons']}", f"=$C{i}*{CORE['base']}", f"=$C{i}*{CORE['high']}", f"=$C{i}*{TDB('N12')}"]
    geo.append(row); GEOROW[rg] = i
    for col in range(2, len(row)+1): geo.cell(i, col).number_format = USD
    geo.cell(i, 3).number_format = PCT; geo.cell(i, 4).number_format = PCT
gl = len(REGIONS) + 2
geo.cell(gl, 1, 'Global (sum of regions)').font = Font(bold=True)
for col in range(2, 4 + 11 + 5):
    if col == 4: continue
    geo.cell(gl, col, f"=SUM({L(col)}2:{L(col)}{gl-1})").number_format = USD if col != 3 else PCT
geo.cell(gl+2, 1, 'Cross-check: US + Canada share of CHE vs publisher North America shares')
geo.cell(gl+3, 1, 'US + Canada CHE share'); geo.cell(gl+3, 2, f"=(Countries!E{iso_row('USA')}+Countries!E{iso_row('CAN')})/Countries!$E${last+2}").number_format = PCT
for j, k in enumerate(['HIS_MOR_NA','EHR_GVR_NA','PMS_MOR_NA','DENT_MOR_NA','LIS_MOR_NA','RCM_MOR_NA']):
    geo.cell(gl+4+j, 1, f"Publisher NA share: {k}"); geo.cell(gl+4+j, 2, f"={IN[k]}").number_format = PCT
geo.cell(gl+11, 1, 'Method: country share of base TAM = country CHE / world CHE (WHO GHED 2024). Validated only at the North America level (above). For low-income countries, software spend per health dollar is probably lower than this assumes - Low confidence below region level.')
GEO = lambda rg, col: f"Geo_Bridge!${col}${GEOROW[rg]}"

# ------------------------------------------------------------------ Facility census
fc = sheet('Facility_Census', ['Region','ISO3','Facility type / counting unit','Count','Public / private','Source ID','Reference year','Definition','Official or estimated','Adjustment','Confidence','Duplication note'], [16,6,44,12,14,14,12,30,22,10,11,40])
FROW = {}
for i, f in enumerate(D.FACILITIES, start=2):
    fc.append(list(f)); fc.cell(i, 4).number_format = USD; FROW[(f[1], f[2])] = i
FC = lambda iso, t: f"Facility_Census!$D${FROW[(iso, t)]}"

# ------------------------------------------------------------------ Prices
pr = sheet('Prices', ['#','Vendor','Product / plan','Country','Currency','Price as stated','Billing unit','Basis','Setup / implementation (one-time, not annualised)','Notes','Source URL','Public / quoted','Confidence','Pricing unit class','Annual USD (formula)','Date accessed'], [4,14,30,14,8,10,34,12,30,36,44,10,10,14,14,12])
PROW = {}
for i, p in enumerate(D.PRICES, start=2):
    vendor, prod, country, cur, price, unit, basis, setup, notes, url, kind, conf, uclass = p
    ann = ''
    if price is not None and cur in FXROW and basis in ('monthly', 'annual', 'monthly (12-mo contract)', 'not stated'):
        mult = 12 if ('month' in unit) else 1
        ann = f"=F{i}*{mult}/{FXROW[cur]}"
    pr.append([i-1, vendor, prod, country, cur, price, unit, basis, setup, notes, url, kind, conf, uclass, ann, D.ACCESSED])
    if ann: pr.cell(i, 15).number_format = USD
    PROW[(vendor, prod, country)] = f"Prices!$O${i}"
def P(v, p, c=None):
    m = [k for k in PROW if k[0] == v and k[1] == p and (c is None or k[2] == c)]
    assert len(m) == 1, (v, p, c, m)
    return PROW[m[0]]

# ------------------------------------------------------------------ Bottom-up (priority countries with counts and prices)
bu = sheet('TAM_BottomUp', ['Country','Segment','Facilities (formula ref)','Counting unit','Price low (annual USD)','Price base','Price high','BU low USD','BU base USD','BU high USD','TD base allocated to country USD','TD / BU base (implied paid coverage at list price)','Price evidence and caveats'], [10,8,14,30,12,12,12,14,14,14,16,14,80])
def share(iso): return f"Countries!$H${iso_row(iso)}"
BU = [
 ("USA","N02",FC('USA','Offices of physicians (employer establishments)'),"physician office establishments",P('Cliniko','2-5 practitioners'),P('Tebra','Practice Essentials (physician)'),P('Tebra','Practice Automation (physician)'),"Low = Cliniko 2-5 practitioner tier per practice; base/high = Tebra price for ONE physician per office (offices average more than one, so BU understates). Count unverified this run."),
 ("USA","N03",FC('USA','Dental offices'),"dental office establishments","=149*12",P('Open Dental','Licence and support','US'),f"=1021*12/{FXROW['GBP']}","Open Dental $149 (after yr 1) / $199; high = Dentally UK Pro as proxy. Up to 3 providers per location."),
 ("USA","N04",FC('USA','Medical laboratories'),"independent lab establishments",P('CrelioHealth','LIS Smart'),P('CrelioHealth','LIS Optimized'),P('CrelioHealth','LIS Power'),"CrelioHealth US list; onboarding fees excluded (one-time)."),
 ("USA","N05",FC('USA','Pharmacies & drug stores'),"pharmacy establishments",P('Cegedim Rx','Pharmacy PMS Core'),f"=400*12/{FXROW['GBP']}",P('Cegedim Rx','Pharmacy PMS Ultimate'),"No US public pharmacy PMS price found; UK Cegedim list used as PROXY."),
 ("GBR","N05",FC('GBR','Community pharmacies (England)'),"community pharmacies (England only)",P('Cegedim Rx','Pharmacy PMS Core'),f"=400*12/{FXROW['GBP']}",P('Cegedim Rx','Pharmacy PMS Ultimate'),"UK list price; England only (Wales/Scotland/NI missing). Count unverified this run."),
 ("PAK","N02",FC('PAK','PHC clinics and centres - private'),"private clinics",P('xMed','Basic clinic EMR'),P('xMed','Basic+ clinic EMR'),f"=12500*12/{FXROW['PKR']}","xMed Pakistan list (unit implied per clinic); Standard Rs 12,500 unit not stated."),
 ("PAK","N05",f"={FC('PAK','Pharmacies - private')}","private pharmacies",P('xMed','Pharmacy add-on'),f"=2500*12/{FXROW['PKR']}",f"=7500*12/{FXROW['PKR']}","No standalone Pakistani pharmacy PMS price found; low = xMed add-on; base/high reuse xMed clinic tiers as PROXY (Low confidence)."),
 ("PAK","N04",FC('PAK','Diagnostic facilities - private'),"private diagnostic facilities","=100*12","=300*12","=600*12","No Pakistan LIS price found; CrelioHealth lowest US tiers ($100 collector, $300 POL, $600 Smart) as PROXY."),
 ("OMN","N02",FC('OMN','Private clinics'),"private clinics",P('Clinicea','Starter / Pro / Enterprise'),f"=69*12*2",f"=89*12*3","Clinicea per practitioner; low = 1, base = 2, high = 3 practitioners per clinic (ASSUMPTION)."),
 ("OMN","N05",FC('OMN','Private pharmacies'),"private pharmacies",P('Cegedim Rx','Pharmacy PMS Core'),f"=400*12/{FXROW['GBP']}",P('Cegedim Rx','Pharmacy PMS Ultimate'),"UK list as PROXY; no GCC pharmacy PMS price found."),
]
for i, (iso, seg, cnt, unit, lo, ba, hi, note) in enumerate(BU, start=2):
    lo = lo if str(lo).startswith('=') else f"={lo}"; ba = ba if str(ba).startswith('=') else f"={ba}"; hi = hi if str(hi).startswith('=') else f"={hi}"
    cnt = cnt if str(cnt).startswith('=') else f"={cnt}"
    bu.append([iso, seg, cnt, unit, lo, ba, hi, f"=C{i}*E{i}", f"=C{i}*F{i}", f"=C{i}*G{i}", f"={share(iso)}*{TDB(seg)}", f"=IFERROR(K{i}/I{i},\"\")", note])
    for col in range(5, 12): bu.cell(i, col).number_format = USD
    bu.cell(i, 3).number_format = USD; bu.cell(i, 12).number_format = '0.00"x"'
bl = len(BU) + 3
bu.cell(bl, 1, 'Hospitals (N01), RCM (N07), interoperability, ERP: NO public price exists for hospital-grade contracts; bottom-up is UNRESOLVED for these segments. Evidence required: public tender awards or vendor disclosures per bed/site.')
bu.cell(bl+1, 1, 'Reading the ratio: >1 means top-down allocation exceeds facility x list price (multi-provider practices, add-ons, larger chains, or TD over-allocation); <1 means list-price potential exceeds measured spend (low paid adoption, or TD under-allocation in low-income markets).')
BUROW = {(b[0], b[1]): i for i, b in enumerate(BU, start=2)}

# ------------------------------------------------------------------ SAM
CAP = {'N01':('Partial - clinic OS used in hospital pilot (12 Dec 2026)',1,1,0),'N02':('Built - clinic workstation',1,1,1),'N03':('Built - dental module',1,1,1),'N04':('Built - lab module',1,1,1),
       'N05':('Built - pharmacy module',1,1,1),'N06':('Not sold separately [UNVERIFIED]',0,1,0),'N07':('Partial - billing; no claims/clearinghouse (Pakistan has little electronic claiming; billing counted in N02)',0,1,0),'N08':('Not confirmed [UNVERIFIED]',0,1,1),
       'N09':('Partial - patient app/portal booking; WhatsApp/voice [UNVERIFIED]',1,1,1),'N10':('Not built',0,0,0),'N11':('Not built (stock modules only)',0,1,0)}
sam = sheet('SAM', ['Segment','Name','Wumi capability (current)','Initial SAM flag (Pakistan)','Expansion SAM flag (GCC + PK public)','Long-term SAM flag (US/UK/EU SMB)','Pakistan TD base','Initial SAM base','GCC TD base','GCC private-share weighted','PK public portion','Expansion SAM base','US+UK+EU TD base','Long-term SAM base'], [7,40,44,10,10,10,14,14,14,14,14,14,16,16])
gcc_rg = ['Saudi Arabia','UAE','Qatar','Kuwait','Bahrain','Oman']
for i, s in enumerate(D.SEGMENTS[:11], start=2):
    sid = s[0]; cap, f1, f2, f3 = CAP[sid]
    col = L(5 + i - 2)  # Geo_Bridge segment column (E..O)
    pk = f"Geo_Bridge!${col}${GEOROW['Pakistan']}"
    gcc_sum = '+'.join(f"Geo_Bridge!${col}${GEOROW[g]}" for g in gcc_rg)
    gcc_priv = '+'.join(f"Geo_Bridge!${col}${GEOROW[g]}*Geo_Bridge!$D${GEOROW[g]}" for g in gcc_rg)
    lt = '+'.join(f"Geo_Bridge!${col}${GEOROW[g]}" for g in ['United States','United Kingdom','EU-27'])
    sam.append([sid, s[1], cap, f1, f2, f3, f"={pk}", f"=D{i}*G{i}*Geo_Bridge!$D${GEOROW['Pakistan']}", f"={gcc_sum}", f"={gcc_priv}",
                f"=G{i}*(1-Geo_Bridge!$D${GEOROW['Pakistan']})", f"=E{i}*(J{i}+K{i}*D{i})", f"={lt}", f"=F{i}*M{i}"])
    for c in (4, 5, 6): sam.cell(i, c).fill = ASSUME
    for c in range(7, 15): sam.cell(i, c).number_format = USD
sl = 13
sam.cell(sl, 2, 'TOTAL').font = Font(bold=True)
for c in range(7, 15): sam.cell(sl, c, f"=SUM({L(c)}2:{L(c)}12)").number_format = USD
SAMREF = {'initial': f"SAM!$H${sl}", 'expansion': f"SAM!$L${sl}", 'longterm': f"SAM!$N${sl}", 'pk_td': f"SAM!$G${sl}", 'gcc_td': f"SAM!$I${sl}"}
notes = ["Initial SAM = Pakistan base TD x capability flag x private share of Pakistan health spending (GHED 60.3%) - proxy for privately procured software; public procurement excluded at start.",
         "Expansion SAM = GCC base TD weighted by each country's private share of health spending, for segments Wumi could serve after Arabic, NPHIES (Saudi), DHA/DoH/MOHAP licensing and in-country hosting; plus Pakistan public-sector demand.",
         "[PENDING LEGAL] Hosting Pakistani PHI in Mumbai (ap-south-1) is flagged in the regulatory matrix as needing legal review. Initial SAM is conditional on that review. GCC expansion assumes in-country hosting (Saudi PDPL / UAE health-data rules) - not yet built.",
         "Long-term SAM = US, UK and EU-27 for SMB-type segments only (clinics, dental, labs, pharmacy, AI scribe, engagement). Enterprise hospital, RCM and ERP excluded (incumbent-dominated, certification-heavy).",
         "Flags are editable (orange). Capability statuses come from the project's standing description of surfaces; items marked [UNVERIFIED] were not confirmed in code during this job."]
for j, t in enumerate(notes): sam.cell(sl+2+j, 2, t)
sam.cell(sl+8, 2, 'Initial SAM / Pakistan core TAM'); sam.cell(sl+8, 8, f"=H{sl}/G{sl}").number_format = PCT
sam.cell(sl+9, 2, 'Expansion SAM / (GCC + PK) core TAM'); sam.cell(sl+9, 12, f"=L{sl}/(I{sl}+G{sl})").number_format = PCT

# ------------------------------------------------------------------ SOM
som = sheet('SOM', ['Line','Market','Scenario','ACV USD/yr (ILLUSTRATIVE ASSUMPTION)','Annual churn (ASSUMPTION)','New Y1','New Y2','New Y3','New Y4','New Y5','Active Y1','Active Y2','Active Y3','Active Y4','Active Y5','ARR Y1','ARR Y3','ARR Y5','Price benchmark (evidence for the assumption)'], [22,10,12,14,10,8,8,8,8,8,9,9,9,9,9,13,13,13,70])
SC = ['Conservative','Base','Upside']
r = 2; SOMROWS = {s: [] for s in SC}
for line, mkt, acv, churn, new, note in D.SOM:
    for k, scn in enumerate(SC):
        row = [line, mkt, scn, acv[k], churn[k]] + list(new[k])
        som.append(row)
        som.cell(r, 11, f"=F{r}")
        for t in range(1, 5):
            som.cell(r, 11+t, f"={L(10+t)}{r}*(1-$E{r})+{L(5+t+1)}{r}")
        som.cell(r, 16, f"=K{r}*D{r}"); som.cell(r, 17, f"=M{r}*D{r}"); som.cell(r, 18, f"=O{r}*D{r}")
        som.cell(r, 19, note)
        for c in range(4, 11): som.cell(r, c).fill = ASSUME
        som.cell(r, 5).number_format = PCT
        for c in (16, 17, 18): som.cell(r, c).number_format = USD
        for c in range(11, 16): som.cell(r, c).number_format = '#,##0'
        SOMROWS[scn].append(r); r += 1
r += 1
SOMTOT = {}
for scn in SC:
    som.cell(r, 1, f"TOTAL {scn}").font = Font(bold=True)
    for c in (16, 17, 18):
        som.cell(r, c, '=' + '+'.join(f"{L(c)}{x}" for x in SOMROWS[scn])).number_format = USD
    SOMTOT[scn] = r; r += 1
r += 1
som.cell(r, 1, 'Capacity check (base): total new logos Y5'); som.cell(r, 6, '=' + '+'.join(f"J{x}" for x in SOMROWS['Base'])); cap_r = r
som.cell(r+1, 1, 'Go-lives per implementer per year (ASSUMPTION)'); som.cell(r+1, 6, 250); som.cell(r+1, 6).fill = ASSUME
som.cell(r+2, 1, 'Implied implementation FTE in Y5'); som.cell(r+2, 6, f"=F{r}/F{r+1}").number_format = '0.0'
som.cell(r+3, 1, 'Base SOM Y5 / Initial+Expansion SAM'); som.cell(r+3, 6, f"=R{SOMTOT['Base']}/({SAMREF['initial']}+{SAMREF['expansion']})").number_format = '0.00%'
som.cell(r+4, 1, 'Base SOM Y5 / Initial SAM (Pakistan lines only)'); som.cell(r+4, 6, f"=({'+'.join(f'R{x}' for x in SOMROWS['Base'][:5])})/{SAMREF['initial']}").number_format = '0.00%'
som.cell(r+6, 1, "Year 1 = calendar 2027 (first full year after the 12 Dec 2026 pilot). ARR = year-end active customers x ACV. ACVs are illustrative Wumi price assumptions benchmarked to the competitor prices in column S - Wumi has no validated pricing. Not added to TAM. Hospitals beyond the pilot are assumptions; GCC starts in Y3 base (Y2 upside) after licensing and in-country hosting.")
SOMREF = {s: {y: f"SOM!${c}${SOMTOT[s]}" for y, c in (('y1','P'),('y3','Q'),('y5','R'))} for s in SC}

# ------------------------------------------------------------------ Growth
gr = sheet('Growth', ['Segment','Source','2025 USD','2026 USD (base year used)','Forecast year','Forecast USD','CAGR (source)','Horizon','Implied CAGR check'], [8,14,16,16,10,16,10,12,12])
for i, g in enumerate(D.GROWTH, start=2):
    gr.append(list(g) + [f"=(F{i}/D{i})^(1/(E{i}-2026))-1"])
    for c in (3, 4, 6): gr.cell(i, c).number_format = USD
    gr.cell(i, 7).number_format = PCT; gr.cell(i, 9).number_format = PCT
gr.cell(len(D.GROWTH)+3, 1, "Current (2026) sizes drive the TAM. Forecasts are shown separately and are never used to inflate current TAM. Horizons differ by publisher (2031-2035); the common horizon available is 2031 for Mordor-sourced segments only.")

# ------------------------------------------------------------------ Original model (preserved)
orig = sheet('Original_Model', ['ID','Family','Revenue stream','TD low','TD base','TD high','BU low','BU base','BU high','TAM mid base','SAM mid base','SOM Y3 base','SOM Y5 base','Original scope note','Evidence IDs'], [6,22,40]+[14]*10+[60,20])
streams = list(csv.DictReader(open(SRC + '/Wumi-43-Revenue-Streams-Global-Market.csv', encoding='utf-8-sig')))
OROW = {}
for i, x in enumerate(streams, start=2):
    orig.append([x['ID'], x['Family'], x['Revenue stream']] + [float(x[k]) for k in ['TD low USD','TD base USD','TD high USD','BU low USD','BU base USD','BU high USD','TAM midpoint base USD','SAM midpoint base USD','SOM yr3 base USD','SOM yr5 base USD']] + [x['Scope'], x['Evidence IDs']])
    for c in range(4, 14): orig.cell(i, c).number_format = USD
    OROW[x['ID']] = i
ol = len(streams) + 2
orig.cell(ol, 3, 'TOTAL (reproduces Executive sheet of original workbook)').font = Font(bold=True)
for c in range(4, 14): orig.cell(ol, c, f"=SUM({L(c)}2:{L(c)}{ol-1})").number_format = USD
ah = [('Appendix: TAM top-down, global ex-Pakistan', 250.64e9), ('Appendix: TAM bottom-up low', 177.07e9), ('Appendix: SAM top-down', 39.11e9), ('Appendix: SAM bottom-up low', 25.06e9), ('Appendix: SOM Y5 served streams', 18.69e6), ('Appendix: SOM Y5 all streams', 35.20e6)]
for j, (t, v) in enumerate(ah):
    orig.cell(ol+2+j, 3, t); orig.cell(ol+2+j, 5, v).number_format = USD
ORIG_TD = f"Original_Model!$E${ol}"

# ------------------------------------------------------------------ Formula audit of original
fa = sheet('Formula_Audit', ['#','Issue (brief s.15 or new)','Original value / treatment','Finding','Corrected treatment','Verdict on appendix diagnosis','Evidence'], [4,40,30,70,50,20,40])
FA = [
 ("S07 96% of BU value had no competitor price","BU base $60.2B; TD $104.8B","The unpriced terms are robots ($23.7B) and outsourced fulfilment ($33.3B) - not software. The TD input ($116.45B Mordor) also fails plausibility: 1.78x Mordor's own HIS market.","Software only (N05 $1.78B base); TD input rejected","Correct but understated - the TD was the bigger error","Editable TAM inputs rows 43-47; Market_Inputs PHARM_MOR_2026"),
 ("S09 76% unpriced","TD $30.8B; BU $29.6B","S09 TD = HIS services 45.3% (already a share of HIS) + 8.5% of PMS. BU adds vendor-change projects + managed services: overlapping layers; implementation is one-time.","Moved to services layer N12 using publisher service shares only","Correct","Rows 67-71"),
 ("S02 inpatient EHR had no price","BU $5.94B","S01 (77%) + S02 (23%) split one HIS tech pool; S02 is not a separate market.","Merged into N01","Correct, but the real issue is double structure not price","Rows 2-13"),
 ("F06 billing/RCM had no price","TD $8.16B","TD = 12.5% of a claims total (unsourced). No vendor price used.","N07 from RCM software share; claims reports not added","Correct","Row 109"),
 ("E02 ERP had no price","BU $3.52B","160,000 buyers x $22,000 - both assumed. E01 and E02 drew on the same $6.6B ERP pool (29% + 26%).","Merged N11 = ERP software share","Correct","Rows 133-140"),
 ("E03 pharmacy procurement had no price","TD $4.72B","Global CHE x 10.5% x 47% x 0.9% - all factors assumed; GMV-based commission is not a software market.","Ecosystem N14, not sized","Correct","Row 145"),
 ("W04 wallet economics no price","TD $2.73B","World population x 6.5% x $5.20 - no evidence; regulated finance.","Excluded","Correct","Row 127"),
 ("A01 pharma clinician campaigns no price","TD $4.90B","US $26.2B x 1.65 world multiplier x 0.42 x 0.45 x 0.6 - multipliers unsourced; A01-A08 slice one pool.","N15 ecosystem, US-only","Correct","Rows 217-259"),
 ("C05 enterprise clinical AI no price","TD $1.96B","Built from genAI ($3.74B) and agentic ($1.83B) envelopes that also feed C01/C03/C06.","Removed as separate stream","Correct","Rows 203-205"),
 ("W02 wallet administration no price","BU $2.33B","HealthEquity service revenue x 4.8 'network equivalents' - unsourced multiplier on a US HSA business.","Excluded","Correct","Row 116"),
 ("C06 triage no price","TD $3.18B","World population x 4.7% x $0.70 PMPM x 12.","Merged into N09 (published patient-engagement market)","Correct","Row 211"),
 ("E01 inventory ERP no price","BU $2.21B","4.63M 'non-overlapping providers' x 14% x $3,400 - assumed.","Merged into N11","Correct","Row 134"),
 ("R02 research partnerships no price","TD $2.67B","43% of RWE solutions (unsourced share).","N16 ecosystem from RWE market","Correct","Row 277"),
 ("E04 hospital procurement no price","TD $5.72B","Same procurement formula as E03.","N14 not sized","Correct","Row 151"),
 ("S08 interop price not mapped","eHealth Exchange / Metriport prices","Model term is per-hospital interface bundle $16k; vendor prices are per-network/per-API - unlike units.","N06 from published interop market; no BU","Correct","Row 56-58"),
 ("UK and EU not represented","Inside 'Rest of world' $198.9B","Confirmed.","Separate rows in Geo_Bridge","Correct","Geographic bridge CSV"),
 ("MENA proxy included Israel and was treated as GCC","MENA row = Saudi, Dubai, Kuwait, Qatar, Israel","Confirmed; Dubai is not whole UAE; Oman/Bahrain absent.","Six GCC countries separate; Israel in Other MENA","Correct","Supplied facility counts row 3"),
 ("Pakistan excluded","Headline 'global ex-Pakistan'","Confirmed in appendix; the original 43-stream CSV did include Pakistan ($2.94B TD).","Pakistan separate (it is the initial market)","Correct","Bridge CSV"),
 ("Regional Y5 SOM included non-served streams; headline excluded them","$35.20M vs $18.69M","Confirmed: two different scopes presented side by side.","Single SOM definition: bottom-up adoption model","Correct","Appendix s.4"),
 ("Headline served SOM vs stream sum differ","$18.69M vs $18.68M","Rounding of stream-level values (sum of displayed $M values). Immaterial.","n/a","Correct (rounding)","Appendix s.3"),
 ("S09 one-time implementation treated as annual","BU row 69: 15% vendor-change rate x $300k project","Annualised via a change-rate assumption without evidence; still one-time revenue.","Flagged in N12; not in headline","Correct","Row 69"),
 ("NEW: equal-weight TD/BU midpoint","Midpoint TAM $218.0B","Averaging contradictory estimates (S07 TD $104.8B vs BU $60.2B) hides the error.","No averaging; scenarios defined by definitions","New finding","Executive sheet row 4"),
 ("NEW: SAM = TAM x product of three unsourced shares","e.g. S01 0.42 x 0.67 x 0.55","Corridor, fit and distribution shares are assumptions applied to every stream; not country-level.","Country-level SAM from Geo_Bridge with explicit capability flags","New finding","Editable SAM SOM sheet"),
 ("NEW: SOM per-unit prices are Wumi prices","e.g. S01 $95,000/hospital","Hypothetical Wumi prices drove SOM without being labelled assumptions; S01 at $95k vs Pakistan market evidence far lower.","SOM ACVs labelled ASSUMPTION with local benchmarks","New finding","Editable SAM SOM col I"),
 ("NEW: bottom-up counts used modelled gap-fill as if census","Base hospitals 158,936 (95,470 named + 63,466 modelled)","40% of hospital count and 51% of medical sites in base were modelled, not counted.","Bottom-up limited to countries with official counts","New finding","Count bridge sheet"),
 ("NEW: original TD summed overlapping publisher pools","HIS $65.47B used by S01, S02, S08, S09 (4x)","The same HIS total feeds four streams with unsourced shares summing to >100% of its tech pool plus its services.","Each publisher pool used once (see Overlap_Notes)","New finding","Rows 2-13, 56, 67"),
]
for i, f in enumerate(FA, start=1): fa.append([i] + list(f))

# ------------------------------------------------------------------ 43-stream audit
au = sheet('Stream_Audit_43', ['ID','Original stream','Original definition','Revised segment','Revised definition','Treatment','Independent market?','Paying customer','Revenue type','Unit count defensible?','Attach rate supported?','Price supported?','Overlaps with','Addressable by Wumi now?','Original TD base USD','Original BU base USD','Revised TAM base USD (lead stream carries segment)','Revised SAM (initial+expansion) base USD','Revised SOM Y5 base USD','Best source','Confidence','Explanation'],
           [6,30,40,8,40,26,22,18,18,22,14,22,30,20,15,15,16,16,14,22,10,70])
SEGDEF = {s[0]: s for s in D.SEGMENTS}
SAMROW = {s[0]: i for i, s in enumerate(D.SEGMENTS[:11], start=2)}
SOMSEG = {'N02': [0, 5], 'N03': [1], 'N04': [2, 6], 'N05': [3], 'N01': [4]}  # SOM line indices
for i, x in enumerate(streams, start=2):
    sid = x['ID']; a = D.AUDIT[sid]; seg = a[0]; sd = SEGDEF[seg]; lead = sd[4] == sid
    if lead and seg in TDROW and F[seg][1]:
        tam = f"={TDB(seg)}"
    elif lead:
        tam = 'NOT SIZED'
    else:
        tam = 0
    samv = f"=SAM!$H${SAMROW[seg]}+SAM!$L${SAMROW[seg]}" if (lead and seg in SAMROW) else 0
    if lead and seg in SOMSEG:
        somv = '=' + '+'.join(f"SOM!$R${SOMROWS['Base'][k]}" for k in SOMSEG[seg])
    else:
        somv = 0
    au.append([sid, x['Revenue stream'], x['Scope'], seg, sd[5], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8], a[9],
               f"=Original_Model!E{OROW[sid]}", f"=Original_Model!H{OROW[sid]}", tam, samv, somv, SRCS.get(seg, ''), a[10], a[11]])
    for c in (15, 16, 17, 18, 19): au.cell(i, c).number_format = USD
al = len(streams) + 2
au.cell(al, 2, 'TOTAL').font = Font(bold=True)
for c in (15, 16, 17, 18, 19): au.cell(al, c, f"=SUM({L(c)}2:{L(c)}{al-1})").number_format = USD
AUDIT_TOT = {'tam': f"Stream_Audit_43!$Q${al}", 'sam': f"Stream_Audit_43!$R${al}", 'som': f"Stream_Audit_43!$S${al}"}

# ------------------------------------------------------------------ Overlap matrix
ids = [x['ID'] for x in streams]
seg_of = {k: D.AUDIT[k][0] for k in ids}
fam_of = {x['ID']: x['Family'] for x in streams}
pair = {}
for a, b, code, *_ in D.OVERLAPS:
    pair[(a, b)] = code; pair[(b, a)] = code
om = wb.create_sheet('Overlap_Matrix')
om.cell(1, 1, 'Row\\Col').font = Font(bold=True)
FILL = {'D': 'F4B084', 'E': 'FFD966', 'P': 'FFF2CC', 'A': 'DDEBF7', '0': 'FFFFFF', 'U': 'D9D9D9', '-': '808080'}
for j, b in enumerate(ids, start=2):
    om.cell(1, j, b).font = Font(bold=True); om.column_dimensions[L(j)].width = 4.2
for i, a in enumerate(ids, start=2):
    om.cell(i, 1, a).font = Font(bold=True)
    for j, b in enumerate(ids, start=2):
        if a == b: code = '-'
        elif (a, b) in pair: code = pair[(a, b)]
        elif seg_of[a] == seg_of[b]: code = 'D'
        elif fam_of[a] == fam_of[b]: code = 'A'
        else: code = '0'
        c = om.cell(i, j, code); c.fill = PatternFill('solid', fgColor=FILL[code]); c.alignment = Alignment(horizontal='center')
om.freeze_panes = 'B2'
lg = len(ids) + 3
for k, t in enumerate(["Legend: D = direct revenue overlap (same spend counted twice); E = embedded functionality (sold inside another product); P = partial functional overlap; A = adjacent markets, distinct revenue pools; 0 = no meaningful overlap; U = unknown / insufficient evidence; - = diagonal.",
                       "Rules: explicit pairs from Overlap_Notes override; otherwise streams merged into the same revised segment are D (they drew on one publisher pool); same original family = A; otherwise 0.",
                       "Elimination method: each publisher pool is used once, in one revised segment; carve-outs use only published shares; residual overlaps that cannot be measured are listed as UNRESOLVED in Overlap_Notes and are not given invented percentages."]):
    om.cell(lg+k, 1, t)
on = sheet('Overlap_Notes', ['Stream A','Stream B','Code','Basis (functional / customer / revenue)','What is duplicated','Source definitions showing it','Resolution in revised model'], [8,8,6,14,60,50,70])
for o in D.OVERLAPS: on.append(list(o))
cnt_r = len(D.OVERLAPS) + 3
on.cell(cnt_r, 1, 'Matrix code counts (off-diagonal cells):')
for k, code in enumerate(['D', 'E', 'P', 'A', '0', 'U']):
    on.cell(cnt_r+1+k, 1, code); on.cell(cnt_r+1+k, 2, f"=COUNTIF(Overlap_Matrix!B2:{L(len(ids)+1)}{len(ids)+1},\"{code}\")")

# ------------------------------------------------------------------ Audit trail
at = sheet('Audit_Trail', ['Model ID','Original value (TD base USD)','Revised value (USD)','Change','Reason','Source','Evidence','Formula','Confidence','Reviewer note'], [8,16,16,12,60,22,50,50,10,50])
for i, x in enumerate(streams, start=2):
    sid = x['ID']; a = D.AUDIT[sid]; seg = a[0]; lead = SEGDEF[seg][4] == sid
    rev = f"=Stream_Audit_43!Q{i}"
    change = f"=IF(ISNUMBER(C{i}),IF(C{i}=0,\"Merged / removed\",IF(C{i}>B{i},\"Increase\",\"Decrease\")),\"Not sized\")"
    formula = (F[seg][3] if (lead and seg in F) else f"Value carried on lead stream {SEGDEF[seg][4]} ({seg})")
    at.append([sid, f"=Original_Model!E{OROW[sid]}", rev, change, a[1] + '. ' + a[11], SRCS.get(seg, ''), SEGDEF[seg][5], formula, a[10], 'UNRESOLVED residual overlap - see Overlap_Notes' if any('UNRESOLVED' in o[6] and sid in (o[0], o[1]) for o in D.OVERLAPS) else ''])
    at.cell(i, 2).number_format = USD; at.cell(i, 3).number_format = USD
at.append([])
at.append(['HEADLINE', f"={ORIG_TD}", f"={CORE['base']}", 'Decrease', 'Old TD TAM (all 43 streams) vs new core provider-software TAM (base). Services, ecosystem and unsized streams now shown separately.', 'TAM_TopDown', '', 'Sum N01-N11 base', 'Medium', ''])
at.cell(at.max_row, 2).number_format = USD; at.cell(at.max_row, 3).number_format = USD

# ------------------------------------------------------------------ Assumptions register
asr = sheet('Assumptions', ['#','Assumption','Value / rule','Where used','Why / evidence','Status'], [4,40,30,20,70,16])
AS = [
 ("2025 publisher shares apply to 2026 values","shares as published for 2025","TAM_TopDown","Publishers state component/end-user shares for 2025 only","ASSUMPTION"),
 ("Published shares are independent when multiplied","e.g. software x provider x non-pop-health (N09)","N02, N04 cons, N07, N09","No cross-tabs published","ASSUMPTION (flagged)"),
 ("Country share of software TAM = share of world health spending","CHE share (WHO GHED 2024)","Geo_Bridge","Validated at North America level only","ASSUMPTION"),
 ("Private share of health spending = privately procurable software demand","GHED private share","SAM","No country data on software procurement by sector","ASSUMPTION"),
 ("Capability flags","see SAM sheet","SAM","Project standing description; [UNVERIFIED] items not checked in code","ASSUMPTION"),
 ("All SOM ACVs, churn and new-logo counts","see SOM sheet","SOM","Wumi has no validated pricing; benchmarks are local competitor list prices","ASSUMPTION - illustrative Wumi prices"),
 ("Implementer throughput 250 go-lives/yr","250","SOM capacity check","SMB clinic onboarding ~1 per working day per implementer","ASSUMPTION"),
 ("GCC start year","Y3 base / Y2 upside / Y4 conservative","SOM","Needs licensing, Arabic, in-country hosting [PENDING LEGAL]","ASSUMPTION"),
 ("Bottom-up = facilities x list price (full-potential)","list prices; one provider per US office in base","TAM_BottomUp","Measures potential at list price, not current paid adoption","ASSUMPTION"),
 ("UK pharmacy price as US/GCC proxy","Cegedim £350-475/mo","TAM_BottomUp","No US/GCC public pharmacy PMS price found","PROXY - Low"),
]
for i, a in enumerate(AS, start=1): asr.append([i] + list(a))

# ------------------------------------------------------------------ Headline
hd = wb.create_sheet('Headline', 1)
hd.column_dimensions['A'].width = 62
for c in 'BCDE': hd.column_dimensions[c].width = 18
hd.append(['Measure (annual, nominal USD, 2026)', 'Conservative', 'Base', 'High / Upside', 'Previous model (base)'])
for c in range(1, 6): hd.cell(1, c).font = HB; hd.cell(1, c).fill = HF
H = [
 ('Global TAM - core provider software (N01-N11), top-down', CORE['cons'], CORE['base'], CORE['high'], f"={ORIG_TD}"),
 ('Services layer (N12) - shown separately', SERV['cons'], SERV['base'], SERV['high'], None),
 ('Ecosystem sized (RWE global + US-only advertising) - shown separately', ECO['cons'], ECO['base'], ECO['high'], None),
 ('Initial SAM - Pakistan, current product, private sector', None, SAMREF['initial'], None, None),
 ('Expansion SAM - GCC + Pakistan public sector', None, SAMREF['expansion'], None, None),
 ('Long-term SAM - US/UK/EU, SMB-type segments', None, SAMREF['longterm'], None, None),
 ('Year-1 SOM (ARR, illustrative pricing)', SOMREF['Conservative']['y1'], SOMREF['Base']['y1'], SOMREF['Upside']['y1'], None),
 ('Year-3 SOM (ARR, illustrative pricing)', SOMREF['Conservative']['y3'], SOMREF['Base']['y3'], SOMREF['Upside']['y3'], 13010150),
 ('Year-5 SOM (ARR, illustrative pricing)', SOMREF['Conservative']['y5'], SOMREF['Base']['y5'], SOMREF['Upside']['y5'], 18.69e6),
 ('Pakistan core TAM (base, top-down allocation)', None, SAMREF['pk_td'], None, None),
 ('GCC six-country core TAM (base)', None, SAMREF['gcc_td'], None, None),
 ('United States core TAM (base)', None, GEO('United States', 'Q'), None, None),
]
for i, (t, c, b, h, o) in enumerate(H, start=2):
    hd.cell(i, 1, t)
    for col, v in ((2, c), (3, b), (4, h), (5, o)):
        if v is not None:
            hd.cell(i, col, v if isinstance(v, (int, float)) else (v if str(v).startswith('=') else f"={v}")).number_format = USD
hd.cell(16, 1, 'Previous-model column: TD TAM base all 43 streams ($252.10B, incl. Pakistan); appendix ex-Pakistan $250.64B. Previous SOM Y5 = appendix served-stream headline. Previous Y3 = original workbook base.')
hd.cell(17, 1, 'TAM measures existing industry spend (Layer 1). SOM uses illustrative Wumi prices (Layer 3) and is never added to TAM.')
hd.cell(18, 1, '[PENDING LEGAL] Initial SAM assumes Pakistani PHI hosting in Mumbai passes legal review; GCC expansion assumes in-country hosting.')

# ------------------------------------------------------------------ QC
qc = sheet('QC_Tests', ['#','Test','Value','Expected','Pass?'], [4,70,18,18,8])
QC = [
 ("Regional base core TAM sums to global", f"=Geo_Bridge!Q{gl}", f"={CORE['base']}"),
 ("Regional share of CHE sums to 100%", f"=Geo_Bridge!C{gl}", "=1"),
 ("Every country row assigned to a Wumi region", f"=Countries!E{CTY_LAST+4}", f"=Countries!E{CTY_LAST+3}"),
 ("Stream-audit revised TAM = core + services + ecosystem sized (N16) + N15 base", f"={AUDIT_TOT['tam']}", f"={CORE['base']}+{SERV['base']}+{TDB('N16')}+{TDB('N15')}"),
 ("Stream-audit SAM total = Initial + Expansion SAM", f"={AUDIT_TOT['sam']}", f"={SAMREF['initial']}+{SAMREF['expansion']}"),
 ("Stream-audit SOM total = base SOM Y5", f"={AUDIT_TOT['som']}", f"={SOMREF['Base']['y5']}"),
 ("Core TAM = sum of segment rows N01-N11 (base)", f"={CORE['base']}", '=' + '+'.join(TDB(s[0]) for s in D.SEGMENTS[:11])),
 ("Pakistan represented separately (count of PAK rows in Countries)", f"=COUNTIF({CTYREF('C')},\"Pakistan\")", "=1"),
 ("Israel not in any GCC region", f"=IF(Countries!C{iso_row('ISR')}=\"Other MENA\",1,0)", "=1"),
 ("Each GCC country has its own region", f"=COUNTIF({CTYREF('C')},\"Saudi Arabia\")+COUNTIF({CTYREF('C')},\"UAE\")+COUNTIF({CTYREF('C')},\"Qatar\")+COUNTIF({CTYREF('C')},\"Kuwait\")+COUNTIF({CTYREF('C')},\"Bahrain\")+COUNTIF({CTYREF('C')},\"Oman\")", "=6"),
 ("UK separate", f"=COUNTIF({CTYREF('C')},\"United Kingdom\")", "=1"),
 ("EU-27 has 27 members", f"=COUNTIF({CTYREF('C')},\"EU-27\")", "=27"),
 ("SOM base Y5 below Initial + Expansion SAM", f"=IF({SOMREF['Base']['y5']}<{SAMREF['initial']}+{SAMREF['expansion']},1,0)", "=1"),
 ("Conservative <= Base <= High (core TAM)", f"=IF(AND({CORE['cons']}<={CORE['base']},{CORE['base']}<={CORE['high']}),1,0)", "=1"),
 ("No rejected input used (pharmacy PMS $116B not referenced in N05)", f"=IF(ISNUMBER(SEARCH(\"PHARM_MOR\",\"{F['N05'][1]}\")),0,1)", "=1"),
]
for i, (t, v, e) in enumerate(QC, start=1):
    r = i + 1
    qc.append([i, t, v, e, f"=IF(ABS(C{r}-D{r})<=MAX(1,ABS(D{r})*1E-9),\"PASS\",\"FAIL\")"])
    qc.cell(r, 3).number_format = USD; qc.cell(r, 4).number_format = USD


# ------------------------------------------------------------------ QA challenges (adversarial review)
qa = sheet('QA_Challenges', ['#','Investor challenge','Test','Result (formula where possible)','Conclusion / action'], [4,50,60,18,70])
QA = [
 ("Is the core TAM inflated by overlapping publisher pools?", "Three named vendors' revenue as share of base core TAM (vendors also sell services)", f"=TAM_TopDown!F{VENDOR_ROW+1}", "Epic + Waystar + Veradigm = ~10% of base core TAM. Epic alone is the largest EHR vendor; a $76B global software pool is plausible but not proven. Residual HIS/EHR overlap remains (Overlap_Notes)."),
 ("What if we had used total HIS (incl. services and hardware) for N01?", "Mordor HIS 2026 total minus base N01", f"={IN['HIS_MOR_2026']}-{TDB('N01')}", "Would add ~$39B, but that is services + hardware - already in N12 or outside scope. Rejected."),
 ("What drove the old $252B?", "Old S07 + S09 TD base as share of old TD total", f"=(Original_Model!E{OROW['S07']}+Original_Model!E{OROW['S09']})/{ORIG_TD}", "54% of the old TAM came from a rejected pharmacy input and services. Removing them alone explains most of the change."),
 ("Is the geographic allocation defensible?", "US+Canada CHE share minus average publisher NA share", f"=Geo_Bridge!B{gl+3}-AVERAGE(Geo_Bridge!B{gl+4}:B{gl+9})", "CHE allocation gives North America ~3 points more than publishers do - slight US over-allocation; acceptable at region level, Low confidence for single small countries."),
 ("Does Pakistan's top-down allocation survive a bottom-up test?", "Pakistan N02 TD / bottom-up base (private clinics x xMed Basic+)", f"=TAM_BottomUp!L{BUROW[('PAK','N02')]}", "TD is about half of list-price potential: consistent with partial paid adoption. Pakistan TAM is not overstated by the CHE method for clinics."),
 ("Is the US bottom-up consistent with top-down?", "US N02 TD / BU base", f"=TAM_BottomUp!L{BUROW[('USA','N02')]}", "TD is ~4.6x one-physician-per-office list price: consistent with multi-physician practices. Not averaged - explained by unit (per provider vs per office)."),
 ("Is pharmacy software understated?", "US pharmacy BU base / N05 US TD", f"=TAM_BottomUp!I{BUROW[('USA','N05')]}/TAM_BottomUp!K{BUROW[('USA','N05')]}", "US community pharmacies alone at UK list price = ~1/3 of the US N05 allocation; base revised to $5.14B on Growth Market Reports software share (11 Dec). Flagged Low; range $1.78-7.7B."),
 ("Is SOM achievable with the implied team?", "Implementation FTE needed in Y5 (base)", f"=SOM!F{cap_r+2}", "~10 implementers at 250 go-lives each per year; plus sales. Feasible for a funded seed-stage team; not feasible pre-seed without hiring."),
 ("Does SOM rely on Wumi prices that look like competitors'?", "Base PK clinic ACV vs xMed Basic+ annual", f"=SOM!D{SOMROWS['Base'][0]}/{P('xMed','Basic+ clinic EMR')}", "Base ACV is ~0.8x a local competitor's Basic+ list price. Illustrative only - Wumi pricing is unvalidated."),
 ("Is anything in TAM that Wumi cannot legally sell?", "Advertising, payments, RWE", "-", "All kept OUT of the headline TAM: payments/wallet need licences; Rx advertising banned to consumers in many markets [PENDING LEGAL]; RWE needs consent/ethics/residency [PENDING LEGAL]."),
]
for i, q in enumerate(QA, start=1):
    qa.append([i] + list(q))
    c = qa.cell(i+1, 4)
    c.number_format = PCT if i in (1, 3) else ('0.00"x"' if i in (5, 6, 7, 9) else ('0.0' if i == 8 else USD))

# ------------------------------------------------------------------ README
for t in [
 "WUMI HEALTH - INDEPENDENT TAM / SAM / SOM RE-EVALUATION - MASTER WORKBOOK (11 Dec 2026)",
 "",
 "Baseline audited: Wumi-Mature-Vision-TAM-SAM-SOM.xlsx (8 Dec 2026, from uploads), 43-stream CSV, geographic bridge CSV, report .md, and the 11 Dec appendix + repricing files in investor-deck-full-vision-market/.",
 "Colour key: yellow = sourced input; orange = ASSUMPTION (editable); green = calculated output. All calculated cells are formulas.",
 "Layers: TAM (Layer 1, industry spend, published markets) -> bottom-up check (Layer 2, facilities x competitor list prices) -> SOM (Layer 3, illustrative Wumi prices, labelled ASSUMPTION). Layer 3 is never added to TAM.",
 "Sheets: Headline | TAM_TopDown | Market_Inputs | TAM_BottomUp | Geo_Bridge | Countries | SAM | SOM | Growth | Facility_Census | Prices | FX | Stream_Audit_43 | Overlap_Matrix | Overlap_Notes | Original_Model | Formula_Audit | Audit_Trail | Assumptions | QC_Tests | Sources",
 "Tags: [UNVERIFIED] not confirmed in this run; [PENDING LEGAL] needs legal review; PROXY = foreign price used where no local price exists; REJECTED = source failed plausibility.",
]:
    readme.append([t])
readme.column_dimensions['A'].width = 160

wb.save(OUT)
print('saved', OUT)
