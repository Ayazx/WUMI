# Research prompt: average global prices for Wumi's four largest year-5 revenue streams

You are a healthcare market researcher. Find real, sourced prices for the four services below, so a startup can replace assumed prices in its revenue model. Use web search. Prefer evidence from 2023 to 2026.

## The four services, and the unit to price

For each one, find what one customer pays the vendor in one year, in US dollars.

1. **Hospital information system (HIS) core suite.** Unit: one hospital site, per year. Includes the core hospital software (admissions, inpatient records, orders, billing, embedded pharmacy and lab modules) and any hospital IT equipment billed with it. The model currently assumes **$95,000 per hospital per year**.
2. **Implementation, migration, integration and managed services for health IT.** Unit: one contract (a rollout project or a yearly support or managed-IT contract). The model currently assumes **$28,000 per contract**.
3. **Pharmacy systems, automation and fulfillment.** Unit: one pharmacy site, per year, covering pharmacy software and POS, automation equipment on an annual basis, and paid fulfillment or handling services. The model currently assumes **$7,300 per pharmacy per year**.
4. **Commissioned clinical and dental research.** Unit: one paid study commissioned by a sponsor (pharma, device maker or payer), using real-world or clinic data. The model currently assumes **$130,000 per project**.

## What to find for each service

- The price per unit, as a **low, typical (median) and high** figure.
- Separate figures for **(a) the United States, (b) Gulf countries (Saudi Arabia, UAE), (c) Pakistan or comparable lower-middle-income countries such as India**, and **(d) a global weighted average** if a source gives one or if you can build one, showing your weights.
- Whether the figure is a **list price, a negotiated contract value, or an industry average**, and whether it is **recurring or one-off**.
- How hospital size affects the price (for example small under 100 beds, mid-sized 100 to 300 beds, large over 300 beds), where relevant.

## Acceptable sources, best first

1. Public company filings (10-K, annual reports) that give revenue per customer, per site or per contract, such as Oracle Health, Veradigm, Omnicell, BD, IQVIA, Waystar, or regional vendors.
2. Government or public procurement records and tenders, such as hospital HIS tenders in Pakistan, India, Saudi Arabia or the UAE, and US public hospital contracts.
3. Published vendor price lists.
4. Analyst or industry reports (KLAS, Gartner, Mordor, Fortune Business Insights) that state price per site or average contract value. A total market size alone is **not** a price.
5. Trade press reporting specific deal values, such as "hospital X signed a $Y, Z-year HIS contract".

## Rules

- Give a working link for every number, with the publisher and date.
- Convert everything to **US dollars per unit per year**. Show the conversion, for example a 5-year $2.5M contract = $500K a year, and the exchange rate and date you used.
- Do not invent or estimate a number without a source. If you can't find evidence for a cell, write "no source found".
- Flag any figure older than 2022 or from a single anecdote.
- Note where the evidence suggests the model's current assumption is too high or too low.

## Output

1. One table per service with columns: Region · Low · Typical · High · Unit · List or contract · Recurring or one-off · Source (link, date).
2. A summary table: Service · Model assumption today · Evidence-based typical global price · Recommended range · Confidence (high, medium or low) and why.
3. A short note on the biggest gaps in the evidence.
