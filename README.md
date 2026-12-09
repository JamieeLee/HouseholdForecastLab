# Household Forecast Lab

An offline, open-source household economic forecasting and simulation tool. Compare conventional ownership, rental housing, and recurring-access costs using transparent, editable assumptions instead of a predetermined conclusion.

> **Important disclaimer:** For educational and entertainment purposes only. Not financial, investment, tax or legal advice. Do not rely on this tool for financial decisions. See the [full disclaimer](DISCLAIMER.md).

## Download

**[Download Household Forecast Lab 1.0.0 (ZIP)](https://github.com/JamieeLee/HouseholdForecastLab/raw/refs/heads/main/downloads/HouseholdForecastLab-1.0.0.zip)**

Extract the ZIP and open `Household_Forecast.html` in your browser. No installer, account, or internet connection is required. Includes the stable application, sample data, research archive, original project, documentation, MIT license, and disclaimer. The experimental personal budget/OCR branch is not included.

## Quick start

1. Download or clone this repository.
2. Open [Household_Forecast.html](Household_Forecast.html) in a modern browser.
3. Adjust household inputs, scenario choices and research assumptions. Export projects or forecasts to save your work.

No build step, backend, API key or internet connection is required. For GitHub Pages, the root index opens the same application.

## Features

- Household scenarios: single adults and parents, married and unmarried couples, linked divorced households, independent wages and hours, children, child support, childcare and remote work.
- Estimated federal income and payroll taxes, child credits, editable local taxes and benefits.
- Compare access-based and conventional housing, transportation and technology costs.
- Up to 30 years of deterministic wage and cost growth projections.
- Import weighted household cohorts from CSV or JSON; export population and household forecasts and project configurations.
- Embedded research register and historical calculation archive.

## Interface preview

### Household forecast

![Household forecast workspace](screenshots/household-forecast.webp)

### Population model

![Population cohort modeling workspace — illustrative sample, not national population estimates](screenshots/population-model.webp)

### Editable assumptions

![Editable research assumptions workspace](screenshots/editable-assumptions.webp)

### Research data register

![Research data register workspace](screenshots/research-data-register.webp)

### Methodology and limitations

![Methodology and limitations workspace](screenshots/methodology-and-limitations.webp)

## Data files

| File | Purpose |
|---|---|
| [research_data.csv](research_data.csv) | Archived benchmark values, assumptions and source links |
| [conversation_archive.csv](conversation_archive.csv) | Historical scenario calculations, preserved for reproducibility |
| [cohort_template.csv](cohort_template.csv) | Example import schema |
| [illustrative_population.csv](illustrative_population.csv) | 185 illustrative household permutations; not a representative population |
| [original_project.json](original_project.json) | Restorable original model |
| [README.txt](README.txt) | Detailed usage and methodology |

## Reproducibility and limitations

The original two-earner, two-child scenario at $20/hour reproduces $83,200 gross wages, $75,611.20 estimated net income, $80,996.48 modeled expenses and a $5,385.28 deficit. These are **scenario outputs**, not a finding about the typical US household.

Archived source links and price benchmarks should be independently checked before research or policy use. Provider prices, national averages and hypothetical costs are mixed and labeled in the register. Historical calculations may differ from the live engine. The tax model is approximate; dependent-care credits are not implemented. National conventional costs are not geographically matched. The model does not simulate assets, debt, interest, or economic feedback. Raw Census/PUMS data must be transformed into the cohort schema; illustrative weights are not national population estimates.

The MIT license applies to the project code; third-party source data may carry their own terms.

## Disclaimer

Household Forecast Lab is provided for educational, entertainment and hypothetical scenario-analysis purposes only. It is not financial, investment, accounting, tax or legal advice, and is not a substitute for advice from a qualified professional. Do not use its outputs as the sole basis for financial, investment, tax, legal or other consequential decisions.

Calculations, forecasts and third-party data are estimates or illustrative assumptions and may contain errors, omissions, outdated information or incomplete coverage. No guarantee is made regarding accuracy, completeness, suitability or future results. Users are responsible for independently verifying inputs and outputs and obtaining appropriate professional advice before acting.

The software is provided as is, without warranties, as described in the MIT license. To the extent permitted by applicable law, the authors, contributors and distributors disclaim liability for losses, damages or other claims arising from use of, inability to use, or reliance on the software, its data or its outputs. Use is at your own risk. Nothing in this notice limits liability that cannot lawfully be excluded.

See [DISCLAIMER.md](DISCLAIMER.md) and [LICENSE](LICENSE).

## License

[MIT](LICENSE). Contributions, corrections and reproducible alternative scenarios are welcome.
