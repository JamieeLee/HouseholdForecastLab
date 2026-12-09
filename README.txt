HOUSEHOLD ECONOMICS & ACCESS FORECAST LAB 1.0
Snapshot: December 9, 2026

IMPORTANT DISCLAIMER
Household Forecast Lab is provided for educational, entertainment and hypothetical scenario-analysis purposes only. It is not financial, investment, accounting, tax or legal advice, and is not a substitute for advice from a qualified professional. Do not use its outputs as the sole basis for financial, investment, tax, legal or other consequential decisions.

Calculations, forecasts and third-party data are estimates or illustrative assumptions and may contain errors, omissions, outdated information or incomplete coverage. No guarantee is made regarding accuracy, completeness, suitability or future results. Users are responsible for independently verifying inputs and outputs and obtaining appropriate professional advice before acting.

The software is provided as is, without warranties, as described in the MIT license. To the extent permitted by applicable law, the authors, contributors and distributors disclaim liability for losses, damages or other claims arising from use of, inability to use, or reliance on the software, its data or its outputs. Use is at your own risk. Nothing in this notice limits liability that cannot lawfully be excluded.

QUICK START
1. Extract this ZIP to a folder on your computer.
2. Double-click Household_Forecast.html. Open it in Edge, Chrome, Firefox or another modern browser. No installation, server or internet connection is needed. If a managed browser blocks local HTML files, open the file in another permitted browser.
3. The original two-parent, two-child $20/hour scenario is preloaded. Scenario A is the original access-only model; Scenario B uses national gross rent and broad conventional transportation spending.
4. Use the Household forecast and Assumptions tabs to change wages, hours, children, housing, transportation, costs, credits, and growth rates. Export project JSON to preserve your changes. Browser storage may be limited for local files; JSON export works without depending on browser storage.
5. Population model: import cohort_template.csv or your own CSV/JSON following its schema. A row represents a mutually exclusive household cohort (or linked divorced pair); weight is the number of units represented. The included sample is a sensitivity grid, NOT a representative national sample. For an actual population forecast, use actual household weights, not equal weights or counts of people.

FILES
Household_Forecast.html — complete application and embedded data; works independently of all companion files.
research_data.csv — original inputs and benchmark/source register.
conversation_archive.csv — historical calculation outputs preserved separately from the live model.
cohort_template.csv — two example records illustrating the import format.
illustrative_population.csv — sample permutations across household arrangements, wages, and child support situations. Equal weights are illustrative.
original_project.json — restorable starting project.
README.txt — this file.

METHOD & VALIDATION
The live engine reproduces the original family baseline: $83,200 gross, $75,611.20 estimated net, $80,996.48 expenses, $5,385.28 deficit. Calculation checks and Chromium rendering/import/export tests were performed. The test environment blocked direct file:// navigation, so the browser tests loaded the same HTML content directly. No browser-specific integrations or external dependencies are required.

Historical data include a mixture of official benchmarks, assumed costs and earlier provider-price examples. They are not all newly verified current prices. Some earlier outputs were approximate and differ from the live model. The archive deliberately retains them. The current model uses approximate 2026 federal tax rules; dependent-care credits are not implemented, and tax eligibility is simplified. The forecast assumes fixed family composition, wage and price growth, and fixed nominal support transfers; no assets, loans, interest, or policy feedback are modeled. Conventional benchmark costs are national and not geographically or household-size matched. See Methodology inside the app for details. The app does not automatically map raw Census ACS or PUMS files; preprocess them into the cohort schema first. Data sources are linked in the register. No network requests, except if you choose to open a source link.

PERSONAL BUDGET (DEVELOPMENT PREVIEW)
See BUDGET.md for import, review, allowances, and optional local OCR/PDF setup. Budget data is independent of the forecast model; export JSON to retain it.
