"""Full-vision repricing with competitor prices, all 43 streams, US / UK / EU / GCC research scope.
Method is reprice.py's: BU TAM = units x attach x price, so the priced term of a stream scales by
new price / model base price (other terms unchanged); BU SAM keeps the model's SAM/TAM ratio per stream
and region; SOM = paid units x earned price, capped at that stream's midpoint SAM in that region.
TD TAM/SAM come from published market sizes and never change. Pakistan is excluded from research and results.
Usage: python3 reprice_full.py <bridge.csv> <streams.csv> <out_dir>"""
import csv, sys, collections, statistics as st
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

bridge_path, streams_path, out_dir = sys.argv[1:4]
READ = '2026-12-10/11'
FX = {'USD': 1.0, 'GBP': 1.3050, 'EUR': 1.0880, 'AED': 1 / 3.6725, 'SAR': 1 / 3.75}
FX_NOTE = ('FX to USD: GBP 1.3050 (Bank of England 4pm, 9 Dec 2026), EUR 1.0880 (ECB reference, 9 Dec 2026), '
           'both read via poundsterlinglive.com history pages on 11 Dec 2026; AED 3.6725 and SAR 3.75 per USD (official pegs).')

NAMES = {r['ID']: r['Revenue stream'] for r in csv.DictReader(open(streams_path, encoding='utf-8-sig'))}
SIDS = list(NAMES)

# ---- price evidence: (stream, region, competitor, plan, as stated, currency, unit, low, base, high (stated, per period),
#      x-to-annual, setup, url, date, status, used, notes)
P = []
def add(s, reg, comp, plan, stated, cur, unit, lo, ba, hi, mult, setup, url, date, status, used, notes):
    P.append(dict(s=s, reg=reg, comp=comp, plan=plan, stated=stated, cur=cur, unit=unit, lo=lo, ba=ba, hi=hi,
                  mult=mult, setup=setup, url=url, date=date, status=status, used=used, notes=notes))
V2 = 'not re-read in this run (lead from v2 price list)'
# S01
add('S01', 'US', 'Oracle Health (Cerner)', 'Annual licence by hospital size', 'small $25-45K, medium $75-125K, large $150-300K a year', 'USD', 'per hospital per year', 25000, 100000, 300000, 1, 'not stated', 'https://arkenea.com/blog/cost-of-ehr-implementation/', V2, 'secondary', 'Yes', 'Vendor-price blog, not Oracle. Only US figure found; base = medium band midpoint.')
add('S01', 'UK', 'Oracle Health (NHS trust EPR)', 'Contract totals: Sheffield GBP 85m', 'GBP 85m total contract', 'GBP', 'contract total', None, None, None, 1, '', 'https://www.digitalhealth.net/2023/02/sheffield-teaching-hospitals-invests-85m-in-new-oracle-cerner-epr/', V2, 'secondary', 'No', 'Contract total, not a per-hospital price. UK not separable in model.')
add('S01', 'GCC', 'Codingclave', 'Ready HMS UAE configuration', 'AED 17,000-127,500 one time, excl. VAT', 'AED', 'one-time configuration', 17000, 72250, 127500, 1, '', 'https://codingclave.com/blog/hospital-management-software-uae', V2, 'secondary', 'No', 'One-time fee, not annual; India-based vendor, UAE customers not verified.')
# S03
add('S03', 'US', 'Tebra', 'EHR Starter (single solution)', 'starting at $99 non-physician / $199 physician per provider per month; <100 claims/month', 'USD', 'per provider per month', 99, 149, 199, 12, 'none stated', 'https://www.tebra.com/pricing/overview', READ, 'found', 'Yes', 'EHR-only tier matches the model S03 unit (EHR billed separately; S04 excludes EHR). One provider per site. Base = midpoint.')
add('S03', 'US', 'Tebra', 'Practice Essentials bundle', '$199-$399 non-physician, $349-$599 physician per provider per month', 'USD', 'per provider per month', 199, 399, 599, 12, 'none stated', 'https://www.tebra.com/pricing/overview', READ, 'found', 'No', 'Bundle includes billing and patient experience; would double count S04/F06. v2 used this bundle.')
add('S03', 'UK', 'Cliniko', '1 practitioner to 200 practitioners', '$45/mo (1 practitioner) to $395/mo (26-200)', 'USD', 'per account per month', 45, 45, 45, 12, 'none', 'https://cliniko.com/pricing/', READ, 'found', 'No', 'Global USD price list (used in UK, AU); bundle of notes and booking. UK not separable in model.')
add('S03', 'UK', 'WriteUpp', 'Flex / Solo / Group', 'from GBP 19.95 per user; Solo from GBP 27.95; Group from GBP 45.95 (2+ clinicians), excl. tax', 'GBP', 'per month', 19.95, 27.95, 45.95, 12, 'none shown', 'https://writeupp.com/pricing', READ, 'found', 'No', 'UK private-practice EHR plus booking; 50% promo until Jan 2027 ignored. UK not separable in model.')
add('S03', 'EU', 'tomedo', 'One-practitioner plan, excl. VAT', 'from EUR 89.80 per month', 'EUR', 'per month', 89.8, 169.55, 249.3, 12, 'not stated', 'https://pabau.com/de/blog/medxsmart-preise/', V2, 'secondary', 'No', 'Comparison blog. EU not separable in model.')
add('S03', 'EU', 'MEDICAL OFFICE', 'Light / Professional, excl. VAT', 'EUR 59 / 109 per month', 'EUR', 'per month', 59, 84, 109, 12, 'not stated', 'https://pabau.com/de/blog/indamed-preise/', V2, 'secondary', 'No', 'Comparison blog. EU not separable in model.')
add('S03', 'EU', 'ETERNO Cloud', 'Teilzeit / Vollzeit per doctor', 'EUR 159 / 299 per doctor per month', 'EUR', 'per doctor per month', 159, 229, 299, 12, 'EUR 7,500 with migration', 'https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt', V2, 'secondary', 'No', 'Comparison blog. EU not separable in model.')
add('S03', 'GCC', 'Clinicea', 'Starter / PRO / Enterprise', '$59 / $69 / $89 per practitioner per month; Dubai page says AED 99 signup offer', 'USD', 'per practitioner per month', 59, 69, 89, 12, 'add-ons extra', 'https://clinicea.com/pricing', READ, 'found', 'No', 'Vendor names 13 Dubai clinics (clinicea.com/clinic-management-software-dubai): vendor claim, not verified. Bundle of EMR and scheduling, so not used for the EHR-only unit.')
# S04
add('S04', 'US', 'Tebra', 'Patient Experience + Marketing (single solution)', 'starting at $49 non-physician / $99 physician per provider per month', 'USD', 'per provider per month', 49, 74, 99, 12, 'none stated', 'https://www.tebra.com/pricing/overview', READ, 'found', 'Yes', 'Booking, reminders and reputation without EHR: matches the model unit (ACV excluding EHR, ERP, RCM). Base = midpoint.')
add('S04', 'US', 'Zocdoc', 'Pay per booking', 'charged per new-patient booking; amount varies by specialty and location', 'USD', 'per booking', None, None, None, 1, 'none', 'https://www.zocdoc.com/about/newpricing', READ, 'no price found', 'No', 'No amount published.')
add('S04', 'UK', 'WriteUpp', 'Online booking add-on', 'GBP 4.95 per clinic per month', 'GBP', 'per clinic per month', 4.95, 4.95, 4.95, 12, 'none', 'https://writeupp.com/pricing', READ, 'found', 'No', 'Add-on only. UK not separable in model.')
add('S04', 'EU', 'Doctolib (France)', 'Doctor subscription', 'about EUR 135 incl. VAT per month (practitioner reports)', 'EUR', 'per doctor per month', 135, 135, 135, 12, 'not stated', 'https://pabau.com/fr/blog/doctolib-tarif/', READ, 'secondary', 'No', 'Doctolib publishes no price; competitor blog, updated 15 Oct 2026. EU not separable in model.')
add('S04', 'EU', 'Doctolib Praxis (Germany)', 'Praxismanagement per doctor, excl. VAT', 'EUR 339 (EUR 499 all-in-one)', 'EUR', 'per doctor per month', 339, 419, 499, 12, 'EUR 399 install', 'https://hackceleration.com/de/labs/vergleich/praxissoftware-hausarzt', V2, 'secondary', 'No', 'Bundle; EU not separable in model.')
# S05
add('S05', 'US', 'Open Dental', 'Software License and Support', '$199/month/location first 12 months, then $149', 'USD', 'per location per month', 149, 174, 199, 12, 'first month only', 'https://opendental.com/site/fees.html', READ, 'found', 'Yes', 'Up to 3 providers per location; +$20/provider beyond. Base = midpoint.')
add('S05', 'UK', 'Dentally', 'Starter / Essentials / Pro, excl. VAT', 'GBP 134 / 238 / 346 per month at the lowest surgery step (up to GBP 618 / 778 / 1,021)', 'GBP', 'per site per month', 134, 238, 346, 12, 'none shown', 'https://www.dentally.com/en-gb/pricing', READ, 'found', 'No', 'Slider positions are not labelled in the page text; lowest step used. UK not separable in model.')
add('S05', 'EU', 'Dentally (Ireland)', 'Starter / Essentials / Pro', 'Contact us', 'EUR', '', None, None, None, 1, '', 'https://www.dentally.com/en-ie/pricing', READ, 'no price found', 'No', 'No EUR price published.')
add('S05', 'GCC', 'Open Dental', 'Other countries rate', '$89/month/location first 12 months', 'USD', 'per location per month', 89, 89, 89, 12, 'first month only', 'https://opendental.com/site/fees.html', READ, 'found', 'No', 'Generic rest-of-world rate; no GCC customers verified, so not used for MENA.')
# S06
add('S06', 'US', 'CrelioHealth', 'Smart / Optimized / Pro / Power, billed annually', '$600 / $1,400 / $2,750 / $4,900 per month', 'USD', 'per lab per month', 600, 2075, 4900, 12, '$0 / $7,500 / $12,000 / $18,000 onboarding', 'https://creliohealth.com/pricing/', READ, 'found', 'Yes', 'Base = median of the four published tiers; Power tier added since v2. Onboarding not annualised.')
add('S06', 'UK', 'CrelioHealth', 'Standard / Advanced / Premium', 'GBP 750 / 1,200 / 1,500 per month', 'GBP', 'per lab per month', 750, 1200, 1500, 12, 'GBP 2,000 / 3,500 / 5,000 onboarding', 'https://creliohealth.com/uk/lab-software/lims-pricing/', READ, 'found', 'No', 'UK not separable in model.')
add('S06', 'GCC', 'CrelioHealth', 'Standard / Advanced (UAE / Middle East)', '$900 / $1,800 per month', 'USD', 'per lab per month', 900, 1350, 1800, 12, '$3,000 / $5,000 onboarding', 'https://creliohealth.com/ae/lab-software/lims-pricing/', READ, 'found', 'Yes', 'GCC customer: Saudi Ministry of Health, 16 regional labs (vendor case study, Feb 2026, https://blog.creliohealth.com/how-creliohealth-unified-automated-order-management-for-moh-ksa/). Applied to the MENA row. Base = midpoint.')
# S07
add('S07', 'US', 'PrimeRx (via Fit Small Business)', 'Pharmacy management', '$150 per month (call for quote; POSQuote listing)', 'USD', 'per pharmacy per month', 150, 150, 150, 12, 'initial fee, amount not stated', 'https://fitsmallbusiness.com/best-pharmacy-pos-system/', READ, 'secondary', 'Yes', 'Article updated 23 Jun 2025. Core software term only.')
add('S07', 'US', 'BestRx (via Fit Small Business)', 'POS + Rx', '$300 per month ($90 POS + $210 Rx)', 'USD', 'per pharmacy per month', 300, 300, 300, 12, '$2,750 software + $3,250-4,250 POS', 'https://fitsmallbusiness.com/best-pharmacy-pos-system/', READ, 'secondary', 'Yes', 'Article updated 23 Jun 2025. Core software term only; setup excluded.')
add('S07', 'US', 'PioneerRx', 'Pharmacy POS', 'call for quote', 'USD', '', None, None, None, 1, '', 'https://fitsmallbusiness.com/best-pharmacy-pos-system/', READ, 'no price found', 'No', 'Quote only.')
add('S07', 'UK', 'Cegedim Rx', 'Core / Advanced / Ultimate', 'GBP 350 / 400 / 475 per month, per pharmacy', 'GBP', 'per pharmacy per month', 350, 400, 475, 12, 'not stated; 12-month minimum', 'https://cegedimrx.co.uk/pharmacy-management-system-pricing', READ, 'found', 'No', 'UK not separable in model.')
add('S07', 'GCC', 'Clinicea', 'Pharmacy add-on', '$19 per month per pharmacist', 'USD', 'per pharmacist per month', 19, 19, 19, 12, '', 'https://clinicea.com/pricing', READ, 'found', 'No', 'Add-on to a clinic system, not a pharmacy system. Not used.')
# S08
add('S08', 'US', 'eHealth Exchange', 'Core participation fee (providers, non-profit HINs)', '$5,000 (<$1M revenue) to $41,000 ($5B+) a year', 'USD', 'per participating organisation per year', 5000, 19000, 41000, 1, 'one-time testing fees may apply', 'https://ehealthexchange.org/pricing-providers-non-profit-health-information-exchanges-or-networks/', READ, 'found', 'No', 'Network membership tiered by organisation revenue, not a per-hospital interface bundle. Base = $10M-$100M tier. Candidate for S08 if the unit is mapped.')
add('S08', 'US', 'Metriport', 'Medical API', 'quoted on patient volume; pricing page 404', 'USD', '', None, None, None, 1, '', 'https://apis.io/plans/metriport/metriport-plans-pricing/', READ, 'no price found', 'No', 'No published price.')
# S09
add('S09', 'US', 'Oracle Health (Cerner)', 'Hospital implementation project', 'small $50-100K, medium $150-300K, large $400-800K', 'USD', 'one-off per hospital project', 50000, 225000, 800000, 1, '', 'https://arkenea.com/blog/cost-of-ehr-implementation/', V2, 'secondary', 'Yes', 'Vendor-price blog. Hospital project term only (24% of S09 BU).')
# F01 / F02 (payments)
for s in ('F01', 'F02'):
    add(s, 'US', 'Stripe', 'Standard domestic cards', '2.9% + $0.30', 'USD', '% of payment', 2.9, 2.9, 2.9, 1, 'none', 'https://stripe.com/pricing', READ, 'found', 'No', 'Gross processor fee; model unit is net retained fee after processing (0.18%). Unit mismatch.')
    add(s, 'UK', 'Stripe', 'Standard UK cards', '1.5% + GBP 0.20', 'GBP', '% of payment', 1.5, 1.5, 1.5, 1, 'none', 'https://stripe.com/gb/pricing', READ, 'found', 'No', 'Gross fee; unit mismatch. UK not separable.')
    add(s, 'EU', 'Stripe', 'Standard EEA cards (Germany)', '1.5% + EUR 0.25', 'EUR', '% of payment', 1.5, 1.5, 1.5, 1, 'none', 'https://stripe.com/de/pricing', READ, 'found', 'No', 'Gross fee; unit mismatch. EU not separable.')
    add(s, 'GCC', 'Stripe', 'Domestic UAE cards', '2.9% + AED 1.00', 'AED', '% of payment', 2.9, 2.9, 2.9, 1, 'none', 'https://stripe.com/ae/pricing', READ, 'found', 'No', 'Gross fee; unit mismatch.')
# F05
add('F05', 'US', 'Claim.MD', 'Basic / Small Volume additional claims', '$0.30 / $0.50 per additional electronic claim; plans $30-$120 a month', 'USD', 'per claim', 0.30, 0.30, 0.50, 1, 'none', 'https://www.claim.md/pricing', READ, 'found', 'Yes', 'Column mapping of $0.50/$0.30 not labelled on page; Basic plan pays per claim.')
add('F05', 'US', 'CharmHealth clearinghouse', 'Per transaction above 50', '$0.25 per transaction (claim, eligibility, status); $25 monthly minimum', 'USD', 'per claim event', 0.25, 0.25, 0.25, 1, '', 'https://www.charmhealth.com/charmtracker/resources/eclaims/clearinghouse-charges.html', READ, 'found', 'Yes', 'Same event unit as the model.')
add('F05', 'US', 'Enter.health (citing EDI Report)', 'Market range', '$0.25 to $1.00 per claim', 'USD', 'per claim', 0.25, None, 1.00, 1, '', 'https://www.enter.health/post/medical-billing-clearinghouse-fees-per-claim-flat-fee-all-in-one', READ, 'secondary', 'No', 'Secondary range, no named competitor; context only.')
# F06
add('F06', 'US', 'AdvancedMD (RCM)', 'Managed RCM', '4% to 8% of collections', 'USD', '% of collections', 4, 6, 8, 1, '', 'https://www.advancedmd.com/software-pricing/standard/revenue-cycle-management-pricing/', V2, 'found', 'No', 'Percent of collections; model unit is ACV per buyer. Unit mismatch.')
# C01
add('C01', 'US', 'Weave (via Quo)', 'Pro', 'starting from $249 per month', 'USD', 'per practice per month', 249, 249, 249, 12, 'training $199 per session', 'https://www.quo.com/blog/weave-pricing/', READ, 'secondary', 'Yes', 'Single secondary price (competitor blog, May 2026) used for low, base and high. Phones, texting and reminders for practices.')
# C02
add('C02', 'US', 'UpToDate (Wolters Kluwer)', 'UpToDate / Pro Plus individual', '$579 / $699 per year starting price', 'USD', 'per user per year', 579, 579, 699, 1, '', 'https://www.wolterskluwer.com/en/solutions/uptodate/pro', READ, 'found', 'Yes', 'Individual clinician price.')
add('C02', 'US', 'BMJ Best Practice', 'Complete, physician', '$435 billed annually ($315 other HCP)', 'USD', 'per user per year', 435, 435, 435, 1, '', 'https://bestpractice.bmj.com/info/subscribe', READ, 'found', 'Yes', 'US region page.')
add('C02', 'UK', 'UpToDate (Wolters Kluwer)', 'UK page', 'same $579 / $699 table; no GBP figure', 'USD', 'per user per year', 579, 579, 699, 1, '', 'https://www.wolterskluwer.com/en-gb/solutions/uptodate/pro', READ, 'found', 'No', 'UK not separable in model.')
# C03
add('C03', 'US', 'Commure Scribe', 'Monthly / annual billing', '$89 monthly or $59 a month billed annually', 'USD', 'per provider per month', 59, 74, 89, 12, '', 'https://commure.com/blog-scribe/scribe-pricing', READ, 'found', 'Yes', 'Vendor page, checked 4 Dec 2026.')
add('C03', 'US', 'Freed', 'Starter / Core / Premier', '$39-$59 Starter, $59-$79 Core, $104-$119 Premier per clinician per month', 'USD', 'per clinician per month', 39, 69, 119, 12, '', 'https://getfreed.ai/pricing', READ, 'found', 'Yes', 'Monthly vs annual labels not explicit; base = Core midpoint.')
add('C03', 'US', 'Tebra', 'AI Note Assist add-on', '$99 per provider per month', 'USD', 'per provider per month', 99, 99, 99, 12, '', 'https://www.tebra.com/pricing/overview', READ, 'found', 'Yes', 'Add-on to Tebra EHR.')
add('C03', 'US', 'DAX Copilot (via Commure)', 'Enterprise', 'approximately $600 per provider per month', 'USD', 'per provider per month', 600, 600, 600, 12, '', 'https://commure.com/blog-scribe/scribe-pricing', READ, 'secondary', 'Yes', 'Competitor-quoted figure citing Nuance; used as the high case only via median.')
add('C03', 'US', 'Heidi Health', 'Clinician / Teams', 'no amounts on own pricing page', 'USD', '', None, None, None, 1, '', 'https://www.heidihealth.com/pricing', READ, 'no price found', 'No', 'G2 and Commure figures conflict; not used.')
add('C03', 'UK', 'WriteUpp', 'AI Medical Scribe add-on', 'GBP 23.95 per user per month', 'GBP', 'per user per month', 23.95, 23.95, 23.95, 12, '', 'https://writeupp.com/pricing', READ, 'found', 'No', 'UK not separable in model.')
# C04
add('C04', 'US', 'Bola AI', 'Voice perio charting', 'contact vendor for pricing', 'USD', '', None, None, None, 1, '', 'https://www.capterra.com/p/10003273/Bola-AI/', READ, 'no price found', 'No', 'Quote only.')
# A09
add('A09', 'US', 'Zocdoc', 'Sponsored results', 'fee up to provider bid; amount not published', 'USD', '', None, None, None, 1, '', 'https://www.zocdoc.com/provider-help/en/articles/10859404-understanding-zocdoc-pricing-and-billing', READ, 'no price found', 'No', 'No amount.')
add('A09', 'UK', 'Doctify', 'Provider subscription', 'no current price published', 'GBP', '', None, None, None, 1, '', 'https://www.iatrox.com/blog/is-doctify-worth-it-doctors-costs-roi', READ, 'no price found', 'No', 'Page gives an illustrative GBP 300/month that it says is not a Doctify price.')
# A01
add('A01', 'US', 'OptimizeRx / Doximity', '', 'no price stated', 'USD', '', None, None, None, 1, '', 'https://www.optimizerx.com/blog/rethinking-hcp-digital-reach-transparency-layer', V2, 'no price found', 'No', '')
# R01
add('R01', 'US', 'ProPharma', 'Retrospective RWE study', '$80K to $500K', 'USD', 'per study', 80000, None, 500000, 1, '', 'https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies', 'read 8 Dec 2026 (earlier research)', 'secondary', 'Yes', 'Research-services vendor ballpark, no method. Applied to all regions (per-study fee, not geographic).')
add('R01', 'UK', 'Vitaccess', 'Single-country cross-sectional study', 'about GBP 100K', 'GBP', 'per study', 100000, 100000, 100000, 1, '', 'https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/', 'read 8 Dec 2026 (earlier research)', 'secondary', 'Yes', 'Vendor ballpark; base price for R01.')

def annual(p, k):
    v = p[k]
    return None if v is None or p['unit'].startswith('%') else v * p['mult'] * FX[p['cur']]

# ---- prices used in sizing (USD/yr): low = lowest used low, base = median of used bases, high = highest used high
USED = collections.defaultdict(list)
for p in P:
    if p['used'] == 'Yes':
        USED[(p['s'], 'MENA' if p['reg'] == 'GCC' else p['reg'])].append(p)
EVID = {}
for key, ps in USED.items():
    lo = min(annual(p, 'lo') for p in ps if p['lo'] is not None)
    hi = max(annual(p, 'hi') for p in ps if p['hi'] is not None)
    bs_ = [annual(p, 'ba') for p in ps if p['ba'] is not None]
    ba = st.median(bs_) if bs_ else None
    EVID[key] = (lo, ba, hi)
# R01 pooled across US and UK sources, applied everywhere (per-study fee)
r = [p for p in P if p['s'] == 'R01' and p['used'] == 'Yes']
EVID = {k: v for k, v in EVID.items() if k[0] != 'R01'}
EVID[('R01', 'ALL')] = (min(annual(p, 'lo') for p in r), annual(r[1], 'ba'), max(annual(p, 'hi') for p in r))

# model base prices for the priced term (Editable TAM inputs) and SOM price (Editable SAM SOM)
MODEL_BU = {'S01': 175000, 'S03': 580, 'S04': 570, 'S05': 1430, 'S06': 5500, 'S07': 1200, 'S09': 300000,
            'F05': 0.32, 'C01': 780, 'C02': 540, 'C03': 780, 'R01': 310000}
MODEL_SOM = {'S01': 95000, 'S03': 650, 'S04': 550, 'S05': 780, 'S06': 4600, 'F05': 0.32,
             'C01': 300, 'C02': 350, 'C03': 575, 'R01': 130000}   # S07, S09 SOM units are bundles: unchanged
W = {s: 1.0 for s in MODEL_BU}
W['S07'] = 2190517200 / 60750343680   # core software term share of S07 BU
W['S09'] = 7152120000 / 29715484290   # hospital project term share of S09 BU

B = collections.defaultdict(dict)
for row in csv.DictReader(open(bridge_path, encoding='utf-8-sig')):
    if row['Scope'] == 'Full vision' and row['Stream'] != 'TOTAL':
        B[(row['Method'], row['Stream'])][row['Geography']] = tuple(float(row[k] or 0) for k in
            ['TAM USD', 'SAM USD', 'Year 3 SOM USD full vision only', 'SOM USD at stated horizon'])
REG = ['US', 'MENA', 'Rest', 'Pakistan']

def ev(s, r):
    return EVID.get((s, r)) or EVID.get((s, 'ALL'))

def run(k, use_evidence=True):
    out = {}
    for s in SIDS:
        if ('TD', s) not in B: continue   # W01 is zero by design and absent from the bridge
        for r in REG:
            td, bu = B[('TD', s)][r], B[('BU', s)][r]
            bt, bs, y3, y5 = bu[0], bu[1], td[2], td[3]
            e = ev(s, r) if (use_evidence and r != 'Pakistan') else None
            if e:
                f = 1 - W[s] + W[s] * e[k] / MODEL_BU[s]
                bt, bs = bt * f, bs * f
                if s in MODEL_SOM:
                    g = e[k] / MODEL_SOM[s]
                    cap = (td[1] + bs) / 2
                    y3, y5 = min(td[2] * g, cap), min(td[3] * g, cap)
            out[(s, r)] = dict(TDT=td[0], BUT=bt, TDS=td[1], BUS=bs, Y3=y3, Y5=y5)
    return out

def agg(res, regions, streams=None):
    c = collections.Counter()
    for (s, r), v in res.items():
        if r in regions and (streams is None or s in streams):
            c.update(v)
    c['MIDT'] = (c['TDT'] + c['BUT']) / 2; c['MIDS'] = (c['TDS'] + c['BUS']) / 2
    return c

base0 = run(1, use_evidence=False)
g = agg(base0, REG)
# reconciliation to the report's published base totals (all regions incl. Pakistan, model prices)
for key, want in [('TDT', 252.10e9), ('BUT', 183.96e9), ('MIDT', 218.03e9), ('MIDS', 34.06e9), ('Y3', 13.01e6), ('Y5', 50.69e6)]:
    assert abs(g[key] - want) / want < 0.001, (key, g[key], want)
S = {'Low': run(0), 'Base': run(1), 'High': run(2)}
XP = ['US', 'MENA', 'Rest']   # ex-Pakistan

# ---------------- price workbook ----------------
REGIONS4 = ['US', 'UK', 'EU', 'GCC']
wb = openpyxl.Workbook(); ws = wb.active; ws.title = 'Prices'
bold, hdr = Font(bold=True), PatternFill('solid', fgColor='DCEFEA')
cols = ['Stream ID', 'Stream', 'Region', 'Competitor', 'Plan', 'Price as stated', 'Currency', 'Unit',
        'Annualised USD low', 'Annualised USD base', 'Annualised USD high', 'Setup fee', 'Source URL', 'Date read',
        'Status', 'Used in sizing', 'Notes']
ws.append(cols)
for c in ws[1]: c.font, c.fill = bold, hdr
have = {(p['s'], p['reg']) for p in P}
for s in SIDS:
    for reg in REGIONS4:
        rows = [p for p in P if p['s'] == s and p['reg'] == reg]
        if not rows:
            status = 'unchanged' if s == 'W01' else 'no price found'
            note = 'W01 tracks origin only; zero incremental revenue by design.' if s == 'W01' else \
                   'No live competitor with a published price in Wumi scope found in this run; model price kept.'
            ws.append([s, NAMES[s], reg, '', '', '', '', '', None, None, None, '', '', READ, status, 'No', note])
        for p in rows:
            ws.append([s, NAMES[s], reg, p['comp'], p['plan'], p['stated'], p['cur'], p['unit'],
                       annual(p, 'lo'), annual(p, 'ba'), annual(p, 'hi'), p['setup'], p['url'], p['date'],
                       p['status'], p['used'], p['notes']])
for row in ws.iter_rows(min_row=2, min_col=9, max_col=11):
    for c in row: c.number_format = '#,##0.00'
for col, w in zip('ABCDEFGHIJKLMNOPQ', [8, 34, 7, 28, 30, 44, 8, 22, 12, 12, 12, 22, 60, 16, 14, 9, 70]):
    ws.column_dimensions[col].width = w
ws.freeze_panes = 'A2'
wu = wb.create_sheet('Prices used in sizing')
wu.append(['Stream ID', 'Stream', 'Model region', 'Model BU price (base)', 'Low USD/yr', 'Base USD/yr', 'High USD/yr', 'Model SOM price', 'SOM repriced', 'Priced share of stream BU', 'Rule'])
for c in wu[1]: c.font, c.fill = bold, hdr
for (s, r), e in sorted(EVID.items()):
    wu.append([s, NAMES[s], 'All regions except Pakistan' if r == 'ALL' else ('MENA (GCC proxy)' if r == 'MENA' else r),
               MODEL_BU[s], *e, MODEL_SOM.get(s, 'bundle unit: unchanged'), 'Yes' if s in MODEL_SOM else 'No', W[s],
               'low = lowest used low; base = median of used bases; high = highest used high'])
wn = wb.create_sheet('Notes')
for line in [FX_NOTE, 'Monthly prices x 12. One-off fees are not annualised and appear in Setup fee. Percent fees are not converted to USD.',
             'Status: found = vendor page or vendor-owned blog; secondary = third party quoting the vendor, or a vendor ballpark with no method; no price found; unchanged.',
             'Customer counts and named customers are vendor claims unless stated otherwise. None were independently verified.',
             'Pakistan excluded entirely. No India prices used.']:
    wn.append([line])
wn.column_dimensions['A'].width = 150
wb.save(f'{out_dir}/competitor-prices-full.xlsx')

# ---------------- impact workbook ----------------
LAB = {'TDT': 'TAM top-down', 'BUT': 'TAM bottom-up', 'MIDT': 'TAM midpoint', 'TDS': 'SAM top-down', 'BUS': 'SAM bottom-up',
       'MIDS': 'SAM midpoint', 'Y3': 'SOM year 3', 'Y5': 'SOM year 5'}
M = list(LAB)
wi = openpyxl.Workbook(); w1 = wi.active; w1.title = 'Summary'
w1.append(['Wumi full-vision market, before and after competitor repricing (USD a year). Global = US + MENA + Rest of world; Pakistan excluded.'])
w1.append(['Measure', 'Before (model)', 'After: base prices', 'After: low prices', 'After: high prices', 'Change at base', 'Change %'])
for c in w1[2]: c.font, c.fill = bold, hdr
b0 = agg(base0, XP); A = {k: agg(v, XP) for k, v in S.items()}
for m in M:
    w1.append([LAB[m], b0[m], A['Base'][m], A['Low'][m], A['High'][m], A['Base'][m] - b0[m], (A['Base'][m] / b0[m] - 1) if b0[m] else 0])
w1.append([])
w1.append(['Reconciliation to the report (includes Pakistan at model values, not researched)'])
pk = agg(base0, ['Pakistan'])
for m in M:
    w1.append([LAB[m] + ' incl. Pakistan', g[m], A['Base'][m] + pk[m], None, None, None, None])
w1.append(['Report base totals: TD $252.10B, BU $183.96B, midpoint $218.03B, SAM midpoint $34.06B, Year 3 SOM $13.01M, Year 5 SOM $50.69M. The "Before" incl. Pakistan reproduces them (checked in the build script).'])

w2 = wi.create_sheet('Stream BU')
w2.append(['Stream ID', 'Stream', 'Repriced', 'BU TAM before', 'BU TAM after low', 'BU TAM after base', 'BU TAM after high', 'Change % at base', 'Moved >25%?', 'TD TAM (unchanged)', 'Midpoint before', 'Midpoint after base'])
for c in w2[1]: c.font, c.fill = bold, hdr
movers = []
for s in SIDS:
    b = agg(base0, XP, {s}); a = {k: agg(v, XP, {s}) for k, v in S.items()}
    ch = (a['Base']['BUT'] / b['BUT'] - 1) if b['BUT'] else 0
    if abs(ch) > 0.25: movers.append((s, ch, b['BUT'], a['Base']['BUT']))
    w2.append([s, NAMES[s], 'Yes' if any(k[0] == s for k in EVID) else 'No', b['BUT'], a['Low']['BUT'], a['Base']['BUT'], a['High']['BUT'],
               ch, 'Yes' if abs(ch) > 0.25 else '', b['TDT'], b['MIDT'], a['Base']['MIDT']])

w3 = wi.create_sheet('Regions')
w3.append(['Region', 'Measure', 'Before (model)', 'After: base', 'After: low', 'After: high', 'Note'])
for c in w3[1]: c.font, c.fill = bold, hdr
RN = [('United States', ['US'], 'Repriced with US competitor prices.'),
      ('United Kingdom', None, 'Not sized: the model has no UK split; UK sits inside Rest of world. UK prices are in the price workbook only.'),
      ('EU-27', None, 'Not sized: the model has no EU split; EU sits inside Rest of world.'),
      ('GCC (model MENA row)', ['MENA'], 'The model has one MENA row (Saudi, Dubai, Kuwait, Qatar, Israel); used as the GCC proxy. Only S06 repriced (CrelioHealth Middle East).'),
      ('MENA', ['MENA'], 'Same model row as GCC above; not additive.'),
      ('Rest of world', ['Rest'], 'Unchanged except R01 (per-study fee applied in all regions). Contains UK, EU, India, China.'),
      ('Global ex-Pakistan', XP, 'US + MENA + Rest of world.')]
for name, regs, note in RN:
    if regs is None:
        w3.append([name, 'all', None, None, None, None, note]); continue
    b = agg(base0, regs); a = {k: agg(v, regs) for k, v in S.items()}
    for i, m in enumerate(M):
        w3.append([name, LAB[m], b[m], a['Base'][m], a['Low'][m], a['High'][m], note if i == 0 else None])

w4 = wi.create_sheet('SAM and SOM')
w4.append(['Stream ID', 'Stream', 'Region', 'SAM/TAM ratio (BU, model)', 'BU SAM before', 'BU SAM after base', 'Midpoint SAM after base', 'Model SOM price', 'New SOM price (base)', 'Y3 SOM before', 'Y3 SOM after', 'Y5 SOM before', 'Y5 SOM after', 'Capped at midpoint SAM?'])
for c in w4[1]: c.font, c.fill = bold, hdr
for s in SIDS:
    for r in XP:
        if (s, r) not in base0: continue
        b, a = base0[(s, r)], S['Base'][(s, r)]
        e = ev(s, r)
        newp = e[1] if (e and s in MODEL_SOM) else None
        capped = a['Y5'] < (b['Y5'] * (newp / MODEL_SOM[s]) - 1) if newp else False
        w4.append([s, NAMES[s], r, (b['BUS'] / b['BUT']) if b['BUT'] else 0, b['BUS'], a['BUS'], (a['TDS'] + a['BUS']) / 2,
                   MODEL_SOM.get(s), newp, b['Y3'], a['Y3'], b['Y5'], a['Y5'], 'Yes' if capped else ''])

w5 = wi.create_sheet('Changes')
w5.append(['Stream ID', 'Model input', 'Region', 'Before', 'After low', 'After base', 'After high', 'Source(s)'])
for c in w5[1]: c.font, c.fill = bold, hdr
for (s, r), e in sorted(EVID.items()):
    srcs = '; '.join(sorted({p['url'] for p in P if p['s'] == s and p['used'] == 'Yes'}))
    w5.append([s, 'BU price (priced term)' + (' and SOM price' if s in MODEL_SOM else ''), 'All ex-Pakistan' if r == 'ALL' else r,
               MODEL_BU[s], *e, srcs])
w5.append(['', 'Units, attach rates, corridor shares, SAM filters, TD figures', 'All', 'unchanged', '', '', '', 'No source contradicted them; not changed.'])

w6 = wi.create_sheet('Gaps')
w6.append(['Stream ID', 'Stream', 'BU TAM ex-Pakistan (model base)', 'Share of global BU', 'Gap'])
for c in w6[1]: c.font, c.fill = bold, hdr
tot = b0['BUT']; gaps = []
for s in SIDS:
    b = agg(base0, XP, {s})['BUT']
    priced = [k[1] for k in EVID if k[0] == s]
    if s == 'W01': continue
    if not priced: gaps.append((b, s, 'No competitor price in any region; model price kept.'))
    elif s == 'S07': gaps.append((b * (1 - W[s]), s, 'Automation, fulfilment and support terms (96% of S07 BU) have no price.'))
    elif s == 'S09': gaps.append((b * (1 - W[s]), s, 'Managed support and clinic onboarding terms (76% of S09 BU) have no price.'))
for b, s, gtxt in sorted(gaps, reverse=True):
    w6.append([s, NAMES[s], b, b / tot, gtxt])
w6.append(['all', 'UK and EU', None, None, 'Prices found but not sized: no country split of Rest of world in the model.'])
w6.append(['all', 'GCC', None, None, 'Only S06 has a GCC price with a named GCC customer. MENA row includes Israel.'])

for wsx in wi.worksheets:
    for row in wsx.iter_rows(min_row=2):
        for c in row:
            if isinstance(c.value, float):
                c.number_format = '0.0%' if abs(c.value) < 5 and wsx.cell(1, c.column).value and ('%' in str(wsx.cell(1, c.column).value) or 'ratio' in str(wsx.cell(1, c.column).value) or 'Share' in str(wsx.cell(1, c.column).value)) else '#,##0'
    for col in 'ABCDEFGHIJKLMN': wsx.column_dimensions[col].width = 18
    wsx.column_dimensions['B'].width = 34
wi.save(f'{out_dir}/market-impact-full.xlsx')

def fm(v): return f"${v/1e9:,.2f}B" if abs(v) >= 1e9 else f"${v/1e6:,.2f}M"
print('EVID', {k: tuple(round(x) if x > 5 else round(x, 2) for x in v) for k, v in EVID.items()})
for m in M: print(f"{LAB[m]:14} before {fm(b0[m]):>10}  base {fm(A['Base'][m]):>10}  low {fm(A['Low'][m]):>10}  high {fm(A['High'][m]):>10}  {A['Base'][m]/b0[m]-1:+.1%}")
print('incl PK before', {m: fm(g[m]) for m in M})
print('movers', [(s, f'{c:+.0%}', fm(b), fm(a)) for s, c, b, a in movers])
print('top gaps', [(s, fm(b)) for b, s, _ in sorted(gaps, reverse=True)[:8]])
for name, regs, _ in RN:
    if regs:
        b = agg(base0, regs); a = agg(S['Base'], regs)
        print(name, 'BU', fm(b['BUT']), '->', fm(a['BUT']), 'SAMmid', fm(b['MIDS']), '->', fm(a['MIDS']), 'Y5', fm(b['Y5']), '->', fm(a['Y5']))
