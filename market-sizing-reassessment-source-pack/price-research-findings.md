# Price research: the four year-5 SOM prices

8–9 December 2026. First pass using web sources. Conversions use about ₹88 and Rs280 per US$. These are approximate rates I assumed, so check them before use. Figures marked "my arithmetic" are not stated in the source.

**Bottom line:** none of the four model prices can be traced to a source. Real prices vary up to 20 times by region. The hospital price ($95K a year) is close to US mid-size hospital licence fees, but 7 to 40 times above what Indian hospitals pay for SaaS, and Pakistan is 28% of year-5 SOM. Most of the evidence is vendor blogs. Company filings and government tenders were thin.

## 1. Hospital system, per hospital per year (model: $95,000)

| Region | Low | Typical / range | High | Unit | Source |
|---|---|---|---|---|---|
| US, small community hospitals | | ~$228K per client organisation (my arithmetic: $342.6M revenue / "more than 1,500 healthcare organizations"; includes RCM services; 97% of hospital clients have <100 beds) | | per org per year | [TruBridge FY2024 10-K](https://sec.gov/Archives/edgar/data/1169445/000116944525000042/tbrg-20241231.htm) |
| US, Oracle Health (Cerner) | $25K–45K (small) | $75K–125K (medium) | $150K–300K (large) | annual licence | [Arkenea, 2026, vendor blog, unsourced](https://arkenea.com/blog/cost-of-ehr-implementation/) |
| US, Cerner projects | $3.5M | $15M | $65M (238-bed hospital) | one-off project | [EMR Guides, Nov 2026](https://emrguides.com/cerner-emr-pricing-unveiled-real-life-quotes-and-costs/) |
| India, SaaS HMS by size | ₹2L–5L ≈ $2.3K–5.7K (20–50 beds) | ₹4L–12L ≈ $4.5K–13.6K (50–150 beds) | ₹15L–40L ≈ $17K–45K (200–500 beds) | per year | [Codingclave, Oct 2026, vendor blog](https://codingclave.com/guides/hospital-management-software-cost-india-2026) |
| India, Healthray list price | | ₹54,000 ≈ $610 per care centre (up to 10 users) | | per year | [Healthray pricing](https://healthray.com/pricing/) |
| Pakistan, PESSI public tender | | Rs50.1M for 16 hospitals ≈ Rs3.1M ≈ $11K per hospital (my arithmetic) | | one-off project, 2022 plan | [Express Tribune, Apr 2022](https://tribune.com.pk/story/2351649/pessi-to-spend-over-rs50-million-on-hmis) |
| GCC | no source found | | | | |

**Read:** $95K a year is plausible for a US mid-size hospital but far too high for Pakistan or India, where the evidence points to about $2K–15K a year for small and mid-size hospitals.

## 2. Implementation and support, per contract (model: $28,000)

| Region | Low | Typical / range | High | Unit | Source |
|---|---|---|---|---|---|
| US, practices | $23K–68K (1–3 physicians) | $83K–185K (4–10) | $210K–485K (11+) | first-year total | [Arkenea, vendor blog](https://arkenea.com/blog/cost-of-ehr-implementation/) |
| US, 5-physician practice | | $162K incl. $85K first-year maintenance (Health Affairs, cited second-hand) | | one-off + year 1 | [SelectHub](https://www.selecthub.com/ehr/ehr-implementation-cost/) |
| US, hospital (Cerner) | $50K–100K (small) | $150K–300K (medium) | $400K–800K (large) | one-off | [Arkenea](https://arkenea.com/blog/cost-of-ehr-implementation/) |
| Custom EHR build | $120K | | $2M | one-off | [ScienceSoft](https://www.scnsoft.com/healthcare/ehr/implementation/costs) |
| India | ₹1L ≈ $1.1K a month (shared consultant) | Customisation ₹5.25L–34.5L ≈ $6K–39K | | per month / one-off | [Healthray pricing](https://healthray.com/pricing/) |
| Pakistan, GCC | no source found | | | | |

**Read:** $28K fits a small US practice rollout or a mid-size Indian customisation. It is low for any hospital implementation in the US.

## 3. Pharmacy systems, automation and fulfilment, per pharmacy per year (model: $7,300)

| Region | Low | Typical / range | High | Unit | Source |
|---|---|---|---|---|---|
| US, independent pharmacy software | $150/month (PrimeRx) | $200–300/month ≈ $2.4K–3.6K a year | setup $3K–7K one-off | monthly + one-off | [Fit Small Business, Aug 2023](https://fitsmallbusiness.com/best-pharmacy-pos-system/) |
| US, PioneerRx | | "Contact vendor" | | | [Capterra](https://www.capterra.com/p/106400/PioneerRx/) |
| Automation robots | no purchase or lease price found. The only figure is an operating cost of ~$12/hour (2019) | | | | [Drug Topics](https://www.drugtopics.com/article/future-pharmacy-automation) |
| Pakistan, India, GCC | no source found | | | | |

**Read:** software alone is about $2K–4K a year in the US. The model's $7,300 needs automation or fulfilment on top of that, and I found no sourced price for those.

## 4. Commissioned research, per project (model: $130,000)

| Type | Low | Typical / range | High | Source |
|---|---|---|---|---|
| Retrospective RWE (existing data) | $80K | | $500K | [ProPharma, Jun 2024](https://propharmaresearch.com/en/resources/diffusion/unveiling-cost-factors-real-world-evidence-rwe-studies) |
| Single-country cross-sectional | | ~£100K ≈ $125K | | [Vitaccess, Jan 2024](https://vitaccess.com/blogs/how-much-does-a-real-world-study-cost/) |
| Two-year longitudinal | | < £500K ≈ $635K | | Vitaccess |
| Prospective / international | $500K | | $2M+ | ProPharma; Vitaccess |

**Read:** $130K sits at the low end of retrospective studies, so it is plausible. Both sources are vendor ballparks with no method.

## Summary

| Service | Model today | What the evidence supports | Confidence |
|---|---|---|---|
| Hospital system, per hospital per year | $95,000 | US: $25K–300K by size. India/Pakistan: ~$2K–15K (small to mid-size). GCC: no data | Low–medium (vendor blogs, one filing, one tender) |
| Implementation / support contract | $28,000 | US practice: $23K–185K. US hospital: $50K–800K. India: $6K–39K | Low (vendor blogs) |
| Pharmacy, per pharmacy per year | $7,300 | US software: ~$2K–4K. Automation/fulfilment: no price found | Low |
| Research project | $130,000 | $80K–500K retrospective | Low–medium |

## Gaps to close next

- GCC prices for all four services.
- Pakistan prices for implementation, pharmacy and research.
- Pharmacy automation purchase or lease prices (BD, Omnicell, ScriptPro quotes or filings).
- Better-quality sources: KLAS reports, government tenders in Pakistan, Saudi Arabia and the UAE, and per-customer revenue in vendor filings.
