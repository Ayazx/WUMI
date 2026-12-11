# Builds the coding/claims/denials deep-dive workbook (formulas). Run, then recalc with LibreOffice.
import openpyxl
from openpyxl.styles import Font, PatternFill
import sys; wb=openpyxl.load_workbook(sys.argv[1]); B=Font(bold=True); ORG=PatternFill('solid',fgColor='FCE4D6')
ACC='2026-12-11'
S=[ # id,title,publisher,url,ref_year,tier,confidence,notes
("RCM-MOR","Revenue Cycle Management Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/revenue-cycle-management-market","2025/2026",2,"Medium","$95.22B 2026; services 77.30%; claims & denial management 33.40% of 2025 revenue; hospitals 65.40%; NA 47.20%"),
("CODE-MOR","Medical Coding Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/medical-coding-market","2025/2026",2,"Medium","$27.15B 2026; outsourced 60.32% (page also says 59.71%); NA 54.20-55%; scope: software, tools and service hours for ICD/CPT/HCPCS coding"),
("AICODE-MOR","AI in Medical Coding Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/ai-in-medical-coding-market","2025/2026",2,"Medium","$3.38B 2026; outsourced 72.60%; providers 57.90%; NA 51.42%"),
("AICODE-GVR","AI in Medical Coding Market","Grand View Research","https://www.grandviewresearch.com/industry-analysis/artificial-intelligence-ai-medical-coding-market-report","2025/2026",2,"Medium","$3.2B 2026 (chart $3.26B); outsourced 68.25%; NA 36.6%"),
("CAC-MOR","Computer-assisted Coding Market","Mordor Intelligence","https://mordorintelligence.com/industry-reports/computer-assisted-coding-market","2025",3,"Low","$6.36B 2025; page last updated Nov 2024 (stale); software + services, no split"),
("CODE-MNM","Medical Coding Market (press release)","MarketsandMarkets via GlobeNewswire","https://www.globenewswire.com/news-release/2026/02/04/3232180/0/en/Global-Medical-Coding-Market.html","2025",3,"Low","$8.91B 2025 - much narrower definition than Mordor; context only"),
("CLAIM-MOR","Healthcare Claims Management Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/healthcare-claims-management-market","2025/2026",2,"Medium","$32.17B 2026; software 62.65%; payers 53.70% of claims volume; NA 45.90%; denial rate 11.8% (2024)"),
("DEN-FBI","Denials Management Software Market","Fortune Business Insights","https://www.fortunebusinessinsights.com/denials-management-software-market-115401","2025/2026",2,"Medium","$1.49B 2026; NA 61.36%; US 56.48%; UK 2.86%; Germany 4.78%; Europe $0.28B 2026; GCC 1.34%"),
("DEN-ARZ","US Healthcare Denial Management Market","Arizton","https://www.arizton.com/market-reports/us-healthcare-denial-management-market","2024",3,"Low","$5.13B 2024 (US, incl. services)"),
("PREMIER-FH","Providers potentially wasted almost $18B in 2023 overturning denials (Premier)","Fierce Healthcare","https://www.fiercehealthcare.com/providers/providers-potentially-wasted-almost-18b-2023-overturning-claims-denials-premier-estimates","2023",2,"Medium","$25.7B spent contesting denials 2023; ~$57 per claim; 15% denial rate; 3B claims/yr (CAQH 2020)"),
("PREMIER-TT","Private payers initially deny nearly 15% of claims (Premier survey)","TechTarget","https://www.techtarget.com/revcyclemanagement/news/366599884/Private-payers-initially-deny-nearly-15-of-medical-claims","2023/2024",2,"Medium","~15% initial denials; $43.84 average cost to fight a denial; ~3B claims/yr; $19.7B/yr reviewing denials"),
("CAQH-2025","2025 CAQH Index Executive Report","CAQH","https://index.caqh.org/hubfs/Index/CAQH_IndexReport_2025_Executive%20Report_v6.pdf","2025",1,"High","Medical admin transaction spend $75.3B (2025); 68.8B medical transactions; claim submission 98% electronic"),
("BLS-OOH","Medical Records Specialists, Occupational Outlook Handbook","US Bureau of Labor Statistics","https://www.bls.gov/ooh/healthcare/medical-records-and-health-information-technicians.htm","2025",1,"High","200,700 jobs 2025; median pay $51,140"),
("BLS-OEWS23","OEWS May 2023, 29-2072","US Bureau of Labor Statistics","https://www.bls.gov/oes/2023/May/oes292072.htm","2023",1,"High","185,690 employed; mean $53,690; hospitals 47,530; physician offices 35,910"),
("DHA-2026","Dubai health insurance 2025 results","Dubai Health Authority","https://www.dha.gov.ae/en/media/news/991","2025",1,"High","~49.6M claims 2025; 4.9M+ beneficiaries; 3,936 providers"),
("IA-KSA-2025","The Saudi Insurance Market Report 2025","Insurance Authority (KSA)","https://www.ia.gov.sa/SectorReports/The%20Saudi%20Insurance%20Market%20Report%202025.pdf","2025",1,"High","Health GWP SAR 47.8B; 14.47M insured lives; claims ratio 83.0%; no claim counts"),
("KEN-GCC","Saudi Arabia Healthcare Claims Management Market","Ken Research","https://www.kenresearch.com/industry-reports/saudi-arabia-healthcare-claims-management-market","2025",3,"Low","Modelled: KSA $243M & 102M claims; UAE $210M/75M; Qatar $45M/15M; Oman $28M/10M; Bahrain $20M/7M; software 17%; $2.382 admin per claim. Page calls these illustrative estimates"),
("NHS-HES","Hospital Admitted Patient Care Activity 2024-25","NHS England Digital","https://digital.nhs.uk/data-and-information/publications/statistical/hospital-admitted-patient-care-activity/2024-25","2024-25",1,"High","22.6M finished consultant episodes, England"),
("CHARM","CharmHealth eClaims clearinghouse charges","CharmHealth","https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html","2026",2,"High","$0.25 per transaction, $25/mo minimum"),
("CLAIMMD","Claim.MD pricing","Claim.MD","https://www.claim.md/pricing","2026",2,"High","$30/$60/$120 per practice per month"),
("GHED","Global Health Expenditure Database (via main workbook Geo_Bridge)","WHO","https://apps.who.int/nha/database","2024",1,"High","CHE shares: US 45.16%, UK 3.67%, EU-27 17.78%, GCC 1.03%"),
]
ws=wb.create_sheet('RC_Sources')
ws.append(['ID','Title','Publisher','URL','Reference year','Tier','Confidence','Figures used','Accessed'])
for s in S: ws.append(list(s)+[ACC])
for c in ws[1]: c.font=B
# ---------------- Inputs
I=[ # name,value,source,note
("RCM_2026",95.22e9,"RCM-MOR","Global RCM market 2026 (software+services)"),
("RCM_SERV",0.773,"RCM-MOR","Services share 2025"),
("RCM_CDM",0.334,"RCM-MOR","Claims & denial management share of RCM revenue 2025"),
("RCM_HOSP",0.654,"RCM-MOR","Hospital share of RCM revenue 2025"),
("CODE_2026",27.15e9,"CODE-MOR","Medical coding market 2026"),
("CODE_OUT",0.6032,"CODE-MOR","Outsourced share 2025 (page also prints 59.71%)"),
("CODE_HOSP",0.4012,"CODE-MOR","Hospital end-user share 2025"),
("AICODE_MOR",3.38e9,"AICODE-MOR","AI in medical coding 2026"),
("AICODE_OUT",0.726,"AICODE-MOR","Outsourced share 2025"),
("CAC_2025",6.36e9,"CAC-MOR","Computer-assisted coding 2025 (stale page)"),
("CLAIM_2026",32.17e9,"CLAIM-MOR","Claims management 2026 (provider+payer)"),
("CLAIM_SW",0.6265,"CLAIM-MOR","Software share 2025"),
("DEN_2026",1.49e9,"DEN-FBI","Denials management software 2026"),
("SH_US",0.5648,"DEN-FBI","US share of denials software 2026"),
("SH_UK",0.0286,"DEN-FBI","UK share"),
("SH_EUROPE",0.28/1.49,"DEN-FBI","Europe share ($0.28B / $1.49B, 2026)"),
("SH_GCC",0.0134,"DEN-FBI","GCC share"),
("CHE_US",0.4516,"GHED","US share of world health spending"),
("CHE_UK",0.0367,"GHED","UK share"),
("CHE_EU",0.1778,"GHED","EU-27 share"),
("CHE_GCC",0.0103,"GHED","GCC six share"),
("US_CLAIMS",3e9,"PREMIER-FH","US medical claims per year (CAQH 2020 figure via Premier)"),
("US_DENRATE",0.15,"PREMIER-TT","Initial denial rate, private payers"),
("US_DENCOST",43.84,"PREMIER-TT","Average cost to fight one denial"),
("US_DENCOST_HI",57,"PREMIER-FH","2023: ~$57 admin cost per contested claim"),
("US_CODERS",200700,"BLS-OOH","Medical records specialists 2025"),
("US_CODER_PAY",51140,"BLS-OOH","Median annual pay 2025 (wages only, no benefits)"),
("CLR_FEE",0.25,"CHARM","Clearinghouse fee per transaction (public list price)"),
("GCC_CLAIMS_KSA",102e6,"KEN-GCC","Saudi claims 2025 (modelled, Tier 3)"),
("GCC_CLAIMS_UAE",75e6,"KEN-GCC","UAE claims 2025 (modelled; Dubai alone 49.6M official)"),
("GCC_CLAIMS_OTH",15e6+10e6+7e6,"KEN-GCC","Qatar+Oman+Bahrain claims (modelled; Kuwait not covered)"),
("GCC_COST_CLAIM",2.382,"KEN-GCC","Admin spend per claim, software+services (modelled)"),
("GCC_SW",0.17,"KEN-GCC","Software share of GCC claims-management spend (modelled)"),
("DXB_CLAIMS",49.6e6,"DHA-2026","Dubai claims 2025 (official)"),
("DXB_PROV",3936,"DHA-2026","Dubai network providers"),
("UK_FCE",22.6e6,"NHS-HES","England finished consultant episodes 2024-25"),
("PRIV_US",0.4692,"GHED","US private share of health spending"),
("PRIV_UK",0.1827,"GHED","UK private share"),
("PRIV_EU",0.2515,"GHED","EU-27 private share"),
("PRIV_GCC",0.2785,"GHED","GCC private share (CHE-weighted, main workbook SAM)"),
]
wi=wb.create_sheet('RC_Inputs'); wi.append(['Name','Value','Source ID','What it is']); 
REF={}
for i,(n,v,s,d) in enumerate(I,start=2):
    wi.append([n,v,s,d]); REF[n]=f"RC_Inputs!$B${i}"; wi.cell(i,2).fill=ORG
for c in wi[1]: c.font=B
R=lambda n: REF[n]
# ---------------- Top-down global
wt=wb.create_sheet('RC_TD_Global')
wt.append(['Pool','Line','Conservative','Base','High','Formula logic','Sources'])
rows=[
("A Software","Claims & denial software (provider RCM software x claims/denial share)",
 f"={R('RCM_2026')}*(1-{R('RCM_SERV')})*{R('RCM_CDM')}*(1-{R('RCM_HOSP')})",
 f"={R('RCM_2026')}*(1-{R('RCM_SERV')})*{R('RCM_CDM')}",
 f"={R('CLAIM_2026')}*{R('CLAIM_SW')}",
 "Cons: non-hospital only. Base: all providers. High: claims-management software incl. payer-side","RCM-MOR, CLAIM-MOR"),
("A Software","Coding software (CAC / AI coding tools)",
 f"={R('AICODE_MOR')}*(1-{R('AICODE_OUT')})",
 f"={R('CAC_2025')}",
 f"={R('CAC_2025')}+{R('AICODE_MOR')}*(1-{R('AICODE_OUT')})",
 "Cons: in-house (tool) share of AI coding. Base: CAC market 2025 (no growth added). High: CAC + AI in-house (some overlap - upper bound)","AICODE-MOR, CAC-MOR"),
("B Automatable labour","Outsourced medical coding services",
 f"={R('CODE_2026')}*{R('CODE_OUT')}*(1-{R('CODE_HOSP')})",f"={R('CODE_2026')}*{R('CODE_OUT')}",f"={R('CODE_2026')}*{R('CODE_OUT')}",
 "Base/high: Mordor outsourced share. Cons: non-hospital end users only (publisher split)","CODE-MOR"),
("B Automatable labour","Outsourced claims & denial services",
 f"={R('RCM_2026')}*{R('RCM_SERV')}*{R('RCM_CDM')}*(1-{R('RCM_HOSP')})",f"={R('RCM_2026')}*{R('RCM_SERV')}*{R('RCM_CDM')}",f"={R('RCM_2026')}*{R('RCM_SERV')}*{R('RCM_CDM')}",
 "RCM services x claims & denial share (ASSUMPTION: function share same for services as total). Cons: non-hospital only","RCM-MOR"),
]
for r in rows: wt.append(list(r))
wt.append(['A','TOTAL SOFTWARE (pool A)','=SUM(C2:C3)','=SUM(D2:D3)','=SUM(E2:E3)','Already inside the core TAM (N07 RCM software includes billing, coding, claims, denials) - NOT additive',''])
wt.append(['B','TOTAL AUTOMATABLE OUTSOURCED LABOUR (pool B)','=SUM(C4:C5)','=SUM(D4:D5)','=SUM(E4:E5)','Services spend AI automation competes for. Outside the core TAM; overlaps the $41B services layer (N12 high case)',''])
wt.append(['A+B','STREAM TOTAL (software + automatable outsourced spend)','=C6+C7','=D6+D7','=E6+E7','Total existing spend this revenue stream competes for',''])
wt.append([]);wt.append(['Checks'])
wt.append(['','Denials software (Fortune) as share of base claims & denial software',f'={R("DEN_2026")}/D2','','','Narrow pure-play slice; should be well below 100%'])
wt.append(['','MarketsandMarkets medical coding 2025 (narrow definition), context only',8.91e9,'','','Not used; definition narrower than Mordor'])
wt.append(['','Arizton US denial management 2024 (incl. services), context only',5.13e9,'','',''])
for c in wt[1]: c.font=B
# ---------------- Regions (top-down)
wr=wb.create_sheet('RC_TD_Regions')
wr.append(['Region','Share base (Fortune denials, this stream\'s own geography)','Share alt (WHO health-spend share)','Software base','Software range (cons-high, base share)','Automatable labour base','Labour range (cons-high)','Stream total base','Stream total - alt share (sensitivity)'])
regs=[('United States',R('SH_US'),R('CHE_US')),('United Kingdom',R('SH_UK'),R('CHE_UK')),('EU-27',f"{R('SH_EUROPE')}-{R('SH_UK')}",R('CHE_EU')),('GCC (6)',R('SH_GCC'),R('CHE_GCC'))]
for i,(n,a,b) in enumerate(regs,start=2):
    wr.append([n,f"={a}",f"={b}",f"=B{i}*RC_TD_Global!$D$6",f'=TEXT(B{i}*RC_TD_Global!$C$6/1e9,"0.00")&" - "&TEXT(B{i}*RC_TD_Global!$E$6/1e9,"0.00")&" $B"',f"=B{i}*RC_TD_Global!$D$7",f'=TEXT(B{i}*RC_TD_Global!$C$7/1e9,"0.00")&" - "&TEXT(B{i}*RC_TD_Global!$E$7/1e9,"0.00")&" $B"',f"=D{i}+F{i}",f"=C{i}*RC_TD_Global!$D$8"])
wr.append(['Global','=1','=1','=RC_TD_Global!D6','','=RC_TD_Global!D7','','=RC_TD_Global!D8','=RC_TD_Global!D8'])
wr.append([]);wr.append(['EU-27 share = Fortune Europe minus UK (ASSUMPTION: rest of non-EU Europe small). Fortune is the only source with country shares for this stream; WHO health-spend shares shown as a sensitivity.'])
for c in wr[1]: c.font=B
# ---------------- Bottom-up
wbu=wb.create_sheet('RC_BottomUp')
wbu.append(['Region','Line','Volume','Unit','Price / cost per unit (USD)','Annual spend (USD)','Pool','Source / note','Confidence'])
bu=[
("United States","Denial rework labour (claims x denial rate x cost to fight)",f"={R('US_CLAIMS')}*{R('US_DENRATE')}","denied claims/yr",f"={R('US_DENCOST')}","=C2*E2","B","Premier/CAQH. Reconciles with Premier's own $19.7B/yr","Medium"),
("United States","Denial rework labour - high ($57/claim, 2023)","=C2","denied claims/yr",f"={R('US_DENCOST_HI')}","=C3*E3","B","Premier 2023 ($25.7B reported)","Medium"),
("United States","In-house coding labour (coders x median wage)",f"={R('US_CODERS')}","medical records specialists",f"={R('US_CODER_PAY')}","=C4*E4","B (in-house)","BLS 2025. Wages only (no benefits); not all are coders - upper-bound proxy","Medium"),
("United States","Claims software floor (clearinghouse fee per claim)",f"={R('US_CLAIMS')}","claims/yr",f"={R('CLR_FEE')}","=C5*E5","A","CharmHealth list price; excludes scrubbing, coding & denial tools - floor only","Medium"),
("GCC (6)","All claims-admin spend (software+services)",f"={R('GCC_CLAIMS_KSA')}+{R('GCC_CLAIMS_UAE')}+{R('GCC_CLAIMS_OTH')}","claims/yr (Kuwait excluded)",f"={R('GCC_COST_CLAIM')}","=C6*E6","A+B","Ken Research modelled volumes & cost; UAE volume consistent with Dubai official 49.6M","Low"),
("GCC (6)","  of which software","=C6","claims/yr",f"={R('GCC_COST_CLAIM')}*{R('GCC_SW')}","=C7*E7","A","Ken Research software share 17%","Low"),
("GCC (6)","Claims software at US clearinghouse list price (cross-check)","=C6","claims/yr",f"={R('CLR_FEE')}","=C8*E8","A","Proxy price","Low"),
("United Kingdom","Volume only: NHS England coded episodes",f"={R('UK_FCE')}","finished consultant episodes","UNRESOLVED","","B","No public UK cost per coded episode found; NHS pays by coded activity (HRG) but has no insurer claims. BU not computed.","n/a"),
("EU-27","Volume and price not obtained","","hospital discharges","UNRESOLVED","","","Eurostat discharge totals not retrievable in this run; DRG coding (G-DRG, GHM) prices not public. BU not computed.","n/a"),
]
for r in bu: wbu.append(list(r))
wbu.append([])
wbu.append(['Reconciliation','US automatable labour: BU (denials base + in-house coding) vs TD base (pool B x US share)','=F2+F4','','=RC_TD_Regions!F2','=C12/E12','','Ratio >1 expected: BU includes in-house labour that TD services (outsourced only) excludes','' ])
wbu.append(['Reconciliation','GCC total: BU (Ken) vs TD base stream total','=F6','','=RC_TD_Regions!H5','=C13/E13','','',''])
for c in wbu[1]: c.font=B
# ---------------- SAM
wsm=wb.create_sheet('RC_SAM')
wsm.append(['Region','Wumi readiness for this stream','Serviceable filter','Filter value','SAM software (pool A)','SAM automatable labour (pool B)','SAM total','Tier','Preconditions'])
sam=[
("United States","Not built","Non-hospital providers (1 - hospital share of RCM)",f"=1-{R('RCM_HOSP')}","=RC_TD_Regions!D2*D2","=RC_TD_Regions!F2*D2","=E2+F2","Long-term","Clearinghouse partner, X12 837/835, CPT/ICD-10-CM coding engine, HIPAA/SOC2, payer rules"),
("United Kingdom","Not built","Private share of health spending",f"={R('PRIV_UK')}","=RC_TD_Regions!D3*D3","=RC_TD_Regions!F3*D3","=E3+F3","Long-term","OPCS-4/ICD-10 coding, PMI insurer connections, UK GDPR/DSPT"),
("EU-27","Not built","Private share of health spending",f"={R('PRIV_EU')}","=RC_TD_Regions!D4*D4","=RC_TD_Regions!F4*D4","=E4+F4","Long-term","Country DRG systems (G-DRG, GHM...), languages, GDPR/EHDS"),
("GCC (6)","Not built (billing only)","Private share of health spending (insured private providers)",f"={R('PRIV_GCC')}","=RC_TD_Regions!D5*D5","=RC_TD_Regions!F5*D5","=E5+F5","Expansion","NPHIES (KSA), eClaimLink/Shafafiya (UAE) integration, Arabic, in-country hosting [PENDING LEGAL]"),
]
for r in sam: wsm.append(list(r))
wsm.append(['TOTAL (4 regions)','','','','=SUM(E2:E5)','=SUM(F2:F5)','=SUM(G2:G5)','',''])
wsm.append([]);wsm.append(['Initial SAM (Pakistan) = 0: minimal electronic insurance claiming; this stream is not in Wumi\'s current product. Every SAM here requires a product not yet built [DESIGN ONLY].'])
for c in wsm[1]: c.font=B
# ---------------- SOM
wso=wb.create_sheet('RC_SOM')
wso.append(['Scenario','GCC Wumi customers Y5 (from main SOM)','Attach rate (ASSUMPTION)','Claims per provider per year','Price per claim (ILLUSTRATIVE ASSUMPTION)','ARR per customer','Y5 ARR','Y3 ARR (GCC customers Y3 x attach x ARR/cust)','GCC customers Y3','Note'])
dxb=f"{R('DXB_CLAIMS')}/{R('DXB_PROV')}"
som=[("Conservative",45.2,0.4,0.25,0),("Base",212.7,0.6,0.40,23),("Upside",538.5,0.8,0.60,67)]
for i,(n,c5,a,p,c3) in enumerate(som,start=2):
    wso.append([n,c5,a,f"={dxb}",p,f"=D{i}*E{i}",f"=B{i}*C{i}*F{i}",f"=I{i}*C{i}*F{i}",c3,"US/UK/EU: 0 within 5 years (no product, no payer connectivity)"])
    for col in (2,3,5,9): wso.cell(i,col).fill=ORG
wso.append([])
wso.append(['Claims per provider = Dubai official claims / network providers (DHA 2025); average includes hospitals, so small clinics will be lower.'])
wso.append(['Price benchmark: CharmHealth $0.25/claim (clearinghouse only). Coding + denial automation priced higher. Wumi has NO validated price - all prices illustrative.'])
wso.append(['GCC customer counts = active GCC clinic + lab customers in the main model SOM (Y5: cons 38.5+6.7, base 188.3+24.4, upside 488.1+50.4; Y3 base 20+3).'])
wso.append(['SOM is Layer 3 (Wumi revenue at assumed prices) and is never added to TAM.'])
for c in wso[1]: c.font=B
# ---------------- Headline
wh=wb.create_sheet('RC_Headline')
wh.append(['Automated coding, billing, claims & denials - market sizing (USD, 2026)','Conservative','Base','High / Upside'])
wh.append(['GLOBAL TAM - software (pool A; already inside the core TAM)','=RC_TD_Global!C6','=RC_TD_Global!D6','=RC_TD_Global!E6'])
wh.append(['GLOBAL - automatable outsourced labour (pool B; NOT in core TAM)','=RC_TD_Global!C7','=RC_TD_Global!D7','=RC_TD_Global!E7'])
wh.append(['GLOBAL - stream total (A+B)','=RC_TD_Global!C8','=RC_TD_Global!D8','=RC_TD_Global!E8'])
for i,(n,r) in enumerate([('United States',2),('United Kingdom',3),('EU-27',4),('GCC (6)',5)]):
    wh.append([f'{n} - stream total TD (base share)',f'=RC_TD_Regions!B{r}*RC_TD_Global!C8',f'=RC_TD_Regions!H{r}',f'=RC_TD_Regions!B{r}*RC_TD_Global!E8'])
wh.append(['US bottom-up automatable labour (denial rework + in-house coding)','=RC_BottomUp!F2+RC_BottomUp!F4','=RC_BottomUp!F2+RC_BottomUp!F4','=RC_BottomUp!F3+RC_BottomUp!F4'])
wh.append(['GCC bottom-up claims-admin spend (Ken Research, modelled)','','=RC_BottomUp!F6',''])
wh.append(['SAM total, 4 regions (base)','','=RC_SAM!G6',''])
for i,r in enumerate([2,3,4,5]): wh.append([f'SAM - {["United States","United Kingdom","EU-27","GCC (6)"][i]}','',f'=RC_SAM!G{r}',''])
wh.append(['SOM Y3 ARR (GCC only)','=RC_SOM!H2','=RC_SOM!H3','=RC_SOM!H4'])
wh.append(['SOM Y5 ARR (GCC only)','=RC_SOM!G2','=RC_SOM!G3','=RC_SOM!G4'])
wh.append([])
wh.append(['Pool A is software and is already counted in segment N07 of the main core TAM - do not add it again. Pool B is outsourced labour that automation competes for; it overlaps the main services layer (N12 high case) and is shown separately, never added to TAM.'])
wh.append(['[PENDING LEGAL] GCC SAM/SOM assume in-country hosting and NPHIES/eClaimLink integration - neither exists today. Product status: [DESIGN ONLY].'])
for c in wh[1]: c.font=B
for w in [x for x in wb.worksheets if x.title.startswith('RC_')]:
    w.column_dimensions['A'].width=55
    for col in 'BCDEFGHI': w.column_dimensions[col].width=22
    for row in w.iter_rows(min_row=2):
        for c in row:
            if isinstance(c.value,(int,float)) or (isinstance(c.value,str) and c.value.startswith('=') and 'TEXT(' not in c.value):
                c.number_format='#,##0.00' if (isinstance(c.value,float) and c.value<10) else '#,##0'
wb.save(sys.argv[2])
