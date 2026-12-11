# Adds GAP_* sheets (payments, procurement, advertising, capability gap check) to the main workbook.
import sys, openpyxl
from openpyxl.styles import Font, PatternFill
B=Font(bold=True); ORG=PatternFill('solid',fgColor='FCE4D6')
wb=openpyxl.load_workbook(sys.argv[1])
gs=wb.create_sheet('GAP_Sources')
gs.append(['ID','Title','Publisher','URL','Ref year','Tier','Confidence','Figures used','Accessed'])
SRC=[
("PAY-GVR","Healthcare Digital Payment Market","Grand View Research","https://www.grandviewresearch.com/industry-analysis/healthcare-digital-payment-market-report","2022 base; 2026 est.",3,"Low","$24.5B 2026 revenue; NA 39.0% (2022); payment processing >22% (2022); published Nov 2023, upd. Jul 2026"),
("FIN-MOR","Healthcare Fintech Market","Mordor Intelligence","https://mordorintelligence.com/industry-reports/global-healthcare-fintech-market","2026/2027",2,"Medium","$13.75B 2026 net provider revenue; healthcare payments 52% (2027); NA 87.56% (2027)"),
("PFIN-MOR","Medical Patient Financing Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/medical-patient-financing-market","2025/2026",2,"Low","$22.2B 2026; measure (loan value vs revenue) not stated - context only"),
("STRIPE-US","Stripe pricing (US)","Stripe","https://stripe.com/pricing","2026",2,"High","2.9% + $0.30 per domestic card transaction"),
("HSUP-GVR","Hospital Supplies Market","Grand View Research","https://www.grandviewresearch.com/industry-analysis/hospital-supplies-market","2025/2026",2,"Medium","$97.0B 2026; NA 40.8% (2025); hospitals 63.4%"),
("MSUP-MNM","Medical Supplies Market","MarketsandMarkets","https://www.marketsandmarkets.com/Market-Reports/medical-supplies-market-64344238.html","2025/2026",2,"Medium","$194.76B 2026"),
("PB2B-360","Pharma B2B E-commerce Market","360iResearch via GII","https://www.giiresearch.com/report/ires1978717-pharma-b2b-ecommerce-market-by-products.html","2025/2026",3,"Low","$3.90B 2026; CAGR 13.21%"),
("ADS-FIERCE","2026 forecast: pharma ad dollars shifting from TV (eMarketer data)","Fierce Pharma","https://www.fiercepharma.com/marketing/2026-forecast-pharma-ad-dollars-will-continue-shifting-away-traditional-tv","2025/2026",2,"Medium","US healthcare & pharma digital ads $26.2B 2026; traditional $6.9B 2026"),
("ADS-B2B-EMKT","Pharma's digital HCP investment rises","eMarketer","https://www.emarketer.com/content/pharma-s-digital-hcp-investment-rises-marketers-pair-ads-with-rep-outreach","2026",2,"Medium","US healthcare & pharma B2B digital ads $2.63B 2026"),
("PDM-BRI","Pharmaceutical Marketing Digital Platform Market","Business Research Insights","https://www.businessresearchinsights.com/market-reports/pharmaceutical-marketing-digital-platform-market-117512","2026",3,"Low","$9.45B 2026; North America >45%; Europe 30% (shares used as a proxy only)"),
("POC-EMKT","Pharma increases point-of-care spending (POCMA data)","eMarketer","https://www.emarketer.com/content/pharma-increases-point-of-care-spending-digital-formats-patient-trust-strengthen","2025",2,"Medium","US point-of-care pharma marketing ~$1.2B 2025 (POCMA members; floor - not all report)"),
("RMN-MOR","Retail Media Networks Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/retail-media-networks-market","2025/2026",2,"Medium","Global retail media $25.53B 2026; NA 36.62%; no health/pharmacy share - context only"),
("PK-PHARMA","Pharma sales hit record Rs 1.251 trillion (DRAP/industry data)","ProPakistani","https://propakistani.pk/2026/10/01/pharma-sales-hit-record-rs-1-251-trillion-yet-pakistanis-buy-fewer-medicines/","FY26",3,"Medium","Pakistan retail pharma market Rs 1.251T (~$4.45B) FY26"),
("KSA-PHARMA-OW","Saudi generics growth","Oliver Wyman","https://www.oliverwyman.com/our-expertise/insights/2026/aug/saudi-arabia-generic-pharmaceuticals-growth.html","2024",2,"Medium","Saudi pharma market $14-16B (2024)"),
("ME-PHARMA-GVR","Middle East Pharmaceutical Market","Grand View Research","https://www.grandviewresearch.com/industry-analysis/middle-east-pharmaceutical-market-report","2024",2,"Medium","ME $54.28B 2024; hospital pharmacies 53.98% of revenue (2024); Saudi 36.12%"),
("GHED-HP51","WHO GHED: spending at pharmacies (HP.5.1) / medicines (HC.5.1) share of CHE","WHO","https://apps.who.int/nha/database","2022-2024",1,"High","Country retail-pharmacy spend = CHE x HP.5.1 share (HC.5.1 where HP.5.1 missing). Retail value, includes pharmacy margin"),
("SW-ARTW","Top 10 Healthcare Software Vendors and Market Forecast","Apps Run The World","https://www.appsruntheworld.com/top-10-healthcare-software-vendors-and-market-forecast/","2025",2,"Medium","Healthcare applications (provider) vendor product revenue $40.9B 2025; top 10 = 42.8%"),
("SW-TBRC","Medical Software Market Report 2026","The Business Research Company via Research and Markets","https://www.researchandmarkets.com/report/global-healthcare-software-market","2025/2026",3,"Low","Medical software $77.35B 2026 (incl. related goods/services)"),
("SAAS-MOR","Healthcare Software as a Service Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/healthcare-software-as-a-service-market","2025/2026",2,"Medium","Healthcare SaaS $37.68B 2026; NA 54.88%"),
("MD-FBI","Medical Devices Market","Fortune Business Insights","https://www.fortunebusinessinsights.com/industry-reports/medical-devices-market-100085","2025/2026",2,"Medium","$604.99B 2026 incl. IVD (13.53%), dental, orthopedic, cardiovascular, imaging, surgical, wound care etc.; hospitals & ASCs 48.97%; US $210.45B, UK $20.04B, Europe $154.82B, GCC $8.31B (2025)"),
("IVD-MOR","In Vitro Diagnostic Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/in-vitro-diagnostics-market","2026",2,"Medium","$113.08B 2026; reagents & kits 54.28% - cross-check of the IVD slice inside MD-FBI"),
("DENT-EQ-MOR","Dental Equipment Market","Mordor Intelligence","https://www.mordorintelligence.com/industry-reports/global-dental-equipment-market-industry","2026",2,"Medium","$12.56B 2026 incl. consumables & implants - cross-check (inside MD-FBI dental devices)"),
("EU-2001-83","Directive 2001/83/EC Art. 88 (ban on advertising prescription medicines to the public)","European Union","https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:32001L0083","2001",1,"High","Rx advertising to the public prohibited in the EU; HCP advertising permitted"),
]
for s in SRC: gs.append(list(s)+['2026-12-11'])
gi=wb.create_sheet('GAP_Inputs'); gi.append(['Name','Value','Source / status','What it is'])
I=[("PAY_FIN",13.75e9,"FIN-MOR","Healthcare fintech net revenue 2026"),("PAY_FIN_SH",0.52,"FIN-MOR","Payments share (2027 share applied to 2026)"),
("PAY_GVR",24.5e9,"PAY-GVR","Healthcare digital payment revenue 2026"),("FEE",0.029,"STRIPE-US","Card fee rate (percentage part; Stripe UAE also 2.9%)"),
("CARD_LO",0.5,"ASSUMPTION (scenario bound)","Share of patient out-of-pocket paid by card/digital - low"),("CARD_BASE",0.75,"ASSUMPTION (scenario bound)","base"),("CARD_HI",1.0,"ASSUMPTION (scenario bound)","high = every OOP payment by card"),
("HSUP",97.0e9,"HSUP-GVR","Hospital supplies 2026 (goods value, not revenue)"),("HSUP_NA",0.408,"HSUP-GVR","North America share 2025"),("MSUP",194.76e9,"MSUP-MNM","Medical supplies 2026 (goods value)"),
("PB2B",3.90e9,"PB2B-360","Pharma B2B e-commerce 2026"),
("PH_US",466967781129,"GHED-HP51","US retail pharmacy spend (CHE x HP.5.1)"),("PH_UK",37089890240,"GHED-HP51","UK medicines spend (CHE x HC.5.1; HP.5.1 missing)"),("PH_EU",257235625008,"GHED-HP51","EU-27 sum (HP.5.1, else HC.5.1; missing: none)"),
("PH_PK",4.45e9,"PK-PHARMA","Pakistan retail pharma FY26"),("PH_KSA",15e9,"KSA-PHARMA-OW","Saudi pharma market midpoint of $14-16B (2024)"),("ME_HOSP",0.5398,"ME-PHARMA-GVR","Hospital-pharmacy share of ME pharma (2024)"),("CHE_KSA",'=Geo_Bridge!C3',"GHED","Saudi share of world CHE"),
("MD_2026",604.99e9,"MD-FBI","Medical devices, equipment, instruments, IVD, dental 2026"),("MD_US",210.45e9,"MD-FBI","US 2026"),("MD_UK",20.04e9,"MD-FBI","UK 2026"),("MD_EUROPE",154.82e9,"MD-FBI","Europe 2026 (incl. UK and non-EU Europe)"),("MD_GCC",8.31e9,"MD-FBI","GCC 2025"),
("POC_US",1.2e9,"POC-EMKT","US point-of-care pharma marketing 2025"),
("MKT_ADOPT",0.10,"ASSUMPTION (illustrative)","Share of purchasing on the Wumi marketplace (base)"),("MKT_FEE",0.02,"ASSUMPTION (illustrative Wumi price)","Transaction fee on marketplace GMV (base)"),("MKT_ADS",0.01,"ASSUMPTION (illustrative Wumi price)","Supplier promotion revenue as % of marketplace GMV (base)"),
("SW_ARTW",40.9e9,"SW-ARTW","Provider healthcare applications 2025"),("SW_TBRC",77.35e9,"SW-TBRC","Medical software 2026"),("SW_SAAS",37.68e9,"SAAS-MOR","Healthcare SaaS 2026"),
("ADS_US_DIG",26.2e9,"ADS-FIERCE","US healthcare & pharma digital ad spend 2026"),("ADS_US_TRAD",6.9e9,"ADS-FIERCE","US traditional 2026"),("ADS_US_HCP",2.63e9,"ADS-B2B-EMKT","US B2B (clinician-facing) digital 2026"),
("PDM_NA",0.45,"PDM-BRI","NA share of pharma digital marketing platforms (proxy)"),("PDM_EU",0.30,"PDM-BRI","Europe share (proxy)"),
("CHE_US",'=Geo_Bridge!C9',"GHED","US share of world CHE"),("CHE_UK",'=Geo_Bridge!C10',"GHED","UK"),("CHE_EU",'=Geo_Bridge!C11',"GHED","EU-27"),("CHE_GCC",'=SUM(Geo_Bridge!C3:C8)',"GHED","GCC six"),("CHE_PK",'=Geo_Bridge!C2',"GHED","Pakistan"),("CHE_USCA",'=Geo_Bridge!B22',"GHED","US+Canada share"),
]
R={}
for i,(n,v,s,d) in enumerate(I,start=2):
    gi.append([n,v,s,d]); R[n]=f"GAP_Inputs!$B${i}"
    if not (isinstance(v,str)): gi.cell(i,2).fill=ORG
r=lambda n:R[n]
OOP=lambda reg: f'SUMIF(Countries!$C$2:$C$238,"{reg}",Countries!$I$2:$I$238)'
REG=[("United States",OOP("United States")),("United Kingdom",OOP("United Kingdom")),("EU-27",OOP("EU-27")),
     ("GCC (6)","+".join(OOP(x) for x in ["Saudi Arabia","UAE","Qatar","Kuwait","Bahrain","Oman"])),("Pakistan",OOP("Pakistan")),("Global","SUM(Countries!$I$2:$I$238)")]
# ---------------- Payments
p=wb.create_sheet('GAP_Payments')
p.append(['N13 Patient payments & wallet - provider card/digital fee pool (USD, 2026)'])
p.append(['Top-down (published revenue)','Conservative','Base','High','Note'])
p.append(['Healthcare payments revenue',f"={r('PAY_FIN')}*{r('PAY_FIN_SH')}",f"={r('PAY_GVR')}",f"={r('PAY_GVR')}",'Cons: Mordor fintech x payments share (net revenue). Base/high: GVR healthcare digital payment revenue. NA share conflicts: GVR 39% vs Mordor 88% - regional TD not used.'])
p.append([])
p.append(['Bottom-up by region','Patient out-of-pocket spend (WHO GHED 2024)','Fee pool low (OOP x 50% card x 2.9%)','Fee pool base (x75%)','Fee pool high (x100%)','Note'])
for i,(n,f) in enumerate(REG,start=6):
    p.append([n,f"={f}",f"=B{i}*{r('CARD_LO')}*{r('FEE')}",f"=B{i}*{r('CARD_BASE')}*{r('FEE')}",f"=B{i}*{r('CARD_HI')}*{r('FEE')}",''])
p.append([])
p.append(['Reconciliation: global BU base / TD base','','',f"=D11/C3",'','BU is the gross card-fee pool paid by providers; TD is vendor revenue. Gross fees include interchange passed to banks, so BU > vendor revenue is expected.'])
p.append(['Not included: payer-to-provider remittance (ACH/virtual cards), patient financing ($22.2B, Mordor - measure unclear), wallet float/credit (needs banking licence).'])
p.append(['SAM for Wumi: Pakistan + GCC fee pool, base',None,None,'=D10+D9','','Wumi would earn only a reseller share via a licensed PSP partner - share unknown. [DESIGN ONLY]'])
p.append(['SOM: NOT MODELLED - no Wumi payment product, no PSP agreement, no evidence of card volume per Wumi customer.'])
for row in (2,5): 
    for c in p[row]: c.font=B
p['A1'].font=B
# ---------------- Procurement
q=wb.create_sheet('GAP_Procurement')
q.append(['N14 Procurement marketplace - Layer 1 = goods bought (GMV, not revenue); Layer 3 = illustrative Wumi revenue (transaction fee + supplier promotion)'])
q.append(['Region','Pharmacy purchasing (retail medicines)','Medical devices, equipment, instruments, lab (IVD) & dental (Fortune $605B)','Total GMV pool','Wumi revenue opportunity - base (GMV x 10% on platform x (2% fee + 1% supplier ads))','Pharmacy GMV method'])
ksa_ret=f"{r('PH_KSA')}*(1-{r('ME_HOSP')})"
regs=[("United States",f"={r('PH_US')}",f"={r('MD_US')}","WHO GHED HP.5.1 (Tier 1); devices: Fortune US value"),
("United Kingdom",f"={r('PH_UK')}",f"={r('MD_UK')}","WHO GHED HC.5.1 (HP.5.1 missing); devices: Fortune UK value"),
("EU-27",f"={r('PH_EU')}",f"={r('MD_EUROPE')}-{r('MD_UK')}","WHO GHED 27-country sum; devices: Fortune Europe minus UK (includes non-EU Europe - upper bound)"),
("GCC (6)",f"={ksa_ret}*{r('CHE_GCC')}/{r('CHE_KSA')}",f"={r('MD_GCC')}","Devices: Fortune GCC (2025). Pharmacy: Saudi pharma (Oliver Wyman) x retail share (GVR ME) scaled to GCC by health spend - PROXY"),
("Pakistan",f"={r('PH_PK')}",f"={r('MD_2026')}*{r('CHE_PK')}","DRAP/industry retail sales FY26; devices: global x Pakistan health-spend share (PROXY)")]
for i,(n,a,b,m) in enumerate(regs,start=3):
    q.append([n,a,b,f"=B{i}+C{i}",f"=D{i}*{r('MKT_ADOPT')}*({r('MKT_FEE')}+{r('MKT_ADS')})",m])
q.append([])
q.append(['Global medical devices incl. IVD & dental (Fortune)',f"={r('MD_2026')}",'','','','Replaces hospital supplies ($97.0B GVR), which sits inside it - not added separately to avoid double counting. Cross-checks: IVD $113.1B (Mordor), dental equipment $12.6B (Mordor).'])
q.append(['Only published platform-level figure: pharma B2B e-commerce 2026',f"={r('PB2B')}",'','','','360iResearch, Tier 3'])
q.append([])
q.append(['Sensitivity - Pakistan + GCC revenue opportunity (Layer 3, every input an ASSUMPTION)'])
q.append(['Platform share of purchasing \\ fee + ads take',0.02,0.03,0.05])
for j,sh in enumerate([0.05,0.10,0.20],start=14):
    q.append([sh]+[f"=($D$6+$D$7)*$A{j}*{c}$13" for c in 'BCD'])
q.append([])
q.append(['SAM for Wumi (base) = Pakistan + GCC revenue opportunity','','','','=E6+E7','Requires marketplace build, supplier onboarding, DRAP/SFDA distribution rules [DESIGN ONLY]'])
q.append(['Retail value includes pharmacy margin, so wholesale purchase value is lower. Fees, ad rates and platform share are illustrative Wumi assumptions; no public benchmark for B2B health marketplace take rates was found.'])
for c in q[2]: c.font=B
q['A1'].font=B
# ---------------- Advertising
a=wb.create_sheet('GAP_Advertising')
a.append(['N15 Health-platform advertising: pharma, device and health brands paying platforms to reach clinicians, pharmacies and patients (USD, 2026)'])
a.append(['Region','Clinician-facing digital','Point-of-care (patients & pharmacies at clinic/pharmacy)','Patient-facing digital (all health & pharma)','Pharmacy-facing trade promotion','Platform ad pool - base (clinician + point-of-care)','Platform ad pool - high (+ patient digital)','Method / legal note'])
a.append(['United States',f"={r('ADS_US_HCP')}",f"={r('POC_US')}",f"={r('ADS_US_DIG')}",'UNSIZED','=B3+C3','=B3+C3+D3','eMarketer B2B $2.63B; POCMA $1.2B (2025, floor); all digital $26.2B. Rx ads to patients legal.'])
a.append(['Europe (UK + EU)',f"=B3*{r('PDM_EU')}/{r('PDM_NA')}",f"=C3*{r('PDM_EU')}/{r('PDM_NA')}",'UNSIZED','UNSIZED','=B4+C4','=F4','Proxy: US x Europe/NA platform-spend ratio. Rx ads to public banned (Dir. 2001/83/EC); point-of-care limited to OTC, devices, disease awareness.'])
a.append(['  United Kingdom',f"=B4*{r('CHE_UK')}/({r('CHE_UK')}+{r('CHE_EU')})",f"=C4*{r('CHE_UK')}/({r('CHE_UK')}+{r('CHE_EU')})",'UNSIZED','UNSIZED','=B5+C5','=F5','Europe proxy split by health spend'])
a.append(['  EU-27','=B4-B5','=C4-C5','UNSIZED','UNSIZED','=B6+C6','=F6','Remainder'])
a.append(['GCC (6)',f"=B3*{r('CHE_GCC')}/{r('CHE_US')}",f"=C3*{r('CHE_GCC')}/{r('CHE_US')}",'UNSIZED','UNSIZED','=B7+C7','=F7','Proxy: US scaled by health spend. Rx ads to public not permitted.'])
a.append(['Global (proxy)',f"=B3/{r('PDM_NA')}",f"=C3/{r('PDM_NA')}",'=D3','UNSIZED','=B8+C8','=F8+D8','US / NA share (proxy); patient-facing digital = US only'])
a.append([])
a.append(['Context: global retail media (all categories) $25.53B 2026 (Mordor); no pharmacy/health share published.'])
a.append(['Supplier promotion on the procurement marketplace is counted in GAP_Procurement, not here (no double count).'])
a.append(['Wumi SAM/SOM: needs audience scale (clinicians, pharmacies, patients on Wumi) and compliance review (DRAP, SFDA, MOHAP rules on pharma promotion). Not modelled.'])
for c in a[2]: c.font=B
a['A1'].font=B
# ---------------- Software cross-check
x=wb.create_sheet('GAP_Crosscheck')
x.append(['Check','Value','Revised core TAM base','Ratio','Reading'])
x.append(['Apps Run The World: provider healthcare applications 2025 (vendor product revenue)',f"={r('SW_ARTW')}",'=TAM_TopDown!F19','=C2/B2','Core TAM above vendor-tracked revenue: expected, ARTW tracks named vendors and excludes much of dental/pharmacy/lab/AI'])
x.append(['TBRC medical software 2026 (incl. related goods/services)',f"={r('SW_TBRC')}",'=TAM_TopDown!F19','=C3/B3','Close to core TAM'])
x.append(['Mordor healthcare SaaS 2026 (cloud subset)',f"={r('SW_SAAS')}",'=TAM_TopDown!F19','=C4/B4','SaaS is a subset of all software'])
for c in x[1]: c.font=B
# ---------------- Gap check
g=wb.create_sheet('GAP_Check',1)
g.append(['Capability in the brief','Where sized','Global base (USD)','Status after gap check','US / UK / EU-27 / GCC'])
rows=[
("Hospital information systems, inpatient EHR","N01","=TAM_TopDown!F2","Covered","Geo_Bridge"),
("Ambulatory EHR, practice management, registration & scheduling","N02","=TAM_TopDown!F3","Covered","Geo_Bridge"),
("Dental practice management","N03","=TAM_TopDown!F4","Covered","Geo_Bridge"),
("Laboratory information systems","N04","=TAM_TopDown!F5","Covered","Geo_Bridge"),
("Pharmacy management systems","N05","=TAM_TopDown!F6","REVISED: base raised from $1.78B to $5.14B (Growth Market Reports software share)","Geo_Bridge"),
("Interoperability / data exchange","N06","=TAM_TopDown!F7","Covered","Geo_Bridge"),
("Billing, RCM, claims, clearinghouse, payer reconciliation (software)","N07","=TAM_TopDown!F8","Covered","Geo_Bridge"),
("Automated medical coding (software)","RC_TD_Global","=RC_TD_Global!D3","ADDED - was not sized as its own line","RC_TD_Regions"),
("Outsourced coding, claims & denial work automation can replace","RC_TD_Global","=RC_TD_Global!D7","ADDED - outside core TAM (labour, not software)","RC_TD_Regions"),
("AI scribe / clinical documentation","N08","=TAM_TopDown!F9","Covered","Geo_Bridge"),
("Voice/WhatsApp automation, patient comms, triage & navigation","N09","=TAM_TopDown!F10","Covered","Geo_Bridge"),
("Clinical decision support, evidence search","N10","=TAM_TopDown!F11","Covered","Geo_Bridge"),
("Inventory, facility ERP, finance","N11","=TAM_TopDown!F12","Covered","Geo_Bridge"),
("Implementation, migration, managed services","N12","=TAM_TopDown!F13","Covered (separate layer)","Geo_Bridge"),
("Patient payments, collections, wallet","N13","=GAP_Payments!C3","ADDED - was NOT SIZED","GAP_Payments"),
("Procurement, pharmacy/lab purchasing, supplier marketplace (GMV)","N14","=GAP_Procurement!D3+GAP_Procurement!D4+GAP_Procurement!D5+GAP_Procurement!D6+GAP_Procurement!D7","ADDED: GMV pool for US/UK/EU/GCC/PK; revenue = illustrative Wumi fee + supplier ads","GAP_Procurement"),
("Health-platform advertising (clinicians, point-of-care, patients)","N15","=GAP_Advertising!F8","REBUILT: clinician + point-of-care pools by region; US patient digital in high case","GAP_Advertising"),
("Research partnerships, RWE, data products","N16","=TAM_TopDown!F17","Covered (separate layer)","Geo_Bridge"),
("Patient financing / credit, insurance, float","-","=0","EXCLUDED - needs banking/insurance licences; Mordor patient financing $22.2B shown for context only","GAP_Payments"),
("Bottom-up checks for UK and EU","-","=0","STILL MISSING for most segments (only England pharmacy done)","TAM_BottomUp"),
]
for x in rows: g.append(list(x))
for c in g[1]: c.font=B
for w in [x for x in wb.worksheets if x.title.startswith('GAP_')]:
    w.column_dimensions['A'].width=60
    for col in 'BCDEF': w.column_dimensions[col].width=24
    for row in w.iter_rows(min_row=2):
        for c in row:
            if c.column>1 and (isinstance(c.value,(int,float)) or (isinstance(c.value,str) and c.value.startswith('='))):
                c.number_format='#,##0.000' if isinstance(c.value,float) and c.value<1 else '#,##0'
wb.save(sys.argv[2])
