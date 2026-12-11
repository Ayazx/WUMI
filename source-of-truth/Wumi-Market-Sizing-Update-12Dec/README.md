# Wumi market sizing, updated 12 Dec 2026

This folder replaces nothing: the 11 Dec files are still in the parent folder. Start with `Wumi-Complete-Market-Sizing-Report.docx`. Its "Update, 12 December 2026" section, just before section 0, lists every change, the new numbers, how SOM is calculated and all new sources with links.

**Headline, base case (2026 USD):**
- Core software TAM: $79.4B (range $52.2–119.8B). Unchanged.
- Full-vision SAM (Pakistan + GCC + US; public + private; all products, built or not): $36.7B.
- Current-product SAM, Pakistan (public + private): $46.91M. Excluding the hospital pilot: $25.64M.
- Current-product SAM, US (excluding hospitals): $14.2B.
- Year-5 SOM: $3.86M ARR (range $0.62M to $16.14M), of which US $2.20M, Pakistan $1.15M, GCC $0.50M.

**What changed:** public facilities counted; two SAM versions; US in SAM and SOM from year 2; 30% first-year churn (CRV benchmark 39%); Pakistan card share 5–10% (SBP, IPA); procurement relabelled an illustrative revenue opportunity (not a SAM) with Pakistan pharmacy at purchase value (DRAP 15% retailer discount).

**Workbook:** 42 sheets. New: `SAM_v2`, `SOM_v2`, `UPD_Sources` (19 sources with links), `UPD_Inputs`. Old `SAM` and `SOM` kept, marked SUPERSEDED. Recalculated in LibreOffice: 0 error cells, 22 of 22 `QC_Tests` PASS.

**New CSVs:** Deliverable-14 (SAM v2), 15 (SOM v2), 16 (QC tests), 7d (new sources), 7e (new inputs). Regenerated: 9, 11, 13. Others unchanged.

**[PENDING LEGAL]** Pakistan SAM assumes Mumbai hosting of patient data passes legal review. US entry needs HIPAA-compliant US hosting and a US entity. The procurement marketplace needs a Drugs Act s.23 licence view.

**[UNVERIFIED]** Current-product flags for patient engagement (N09) and the hospital pilot (N01) are not checked against the code. Churn and US volumes are assumptions until pilot data exists.

**Reproduce:** run the 11 Dec steps in `reproduce/`, then `python3 reproduce/update_workbook.py final.xlsx final_v2.xlsx`, recalculate, and run `reproduce/update_docs.py` and `reproduce/finalize.py`.
