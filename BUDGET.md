# Personal budget & spending sandbox (development preview)

Open Household_Forecast.html as usual and select Personal budget. CSV/JSON, manual transactions, editable review, categories, monthly allowances, history and spending simulations work without additional dependencies in principle; browser integration testing is pending. Export a JSON project to retain work. Actual and fictional records should be kept in separate project files. No automatic persistence or synchronization with the existing forecasting engine. Exports are unencrypted: protect them.

CSV needs headers; map date, description and signed amount or separate debit/credit columns. Negative = expense; positive = income/refund. JSON accepts an array of objects. Dates are ISO YYYY-MM-DD or US MM/DD/YYYY. Verify the sign convention and classify credit card payments and account transfers as Transfer to avoid double counting. Categorization is heuristic and editable. Potential duplicates match normalized merchant and signed amount within three days; recurring payments match merchant, amount and account in consecutive months. Neither is proof. No records are automatically deleted. Partial months may distort comparisons. The ledger displays up to 500 records per view; totals and exports include all.

## Optional OCR and PDF

Install modern Node.js LTS with npm. From the extracted repository directory, once while online:

```sh
node setup-ocr.mjs
```

Then run (including offline):

```sh
node serve-local.mjs
```

Open http://127.0.0.1:8765/ in a modern browser. Ctrl+C stops the local server. The server is bound to loopback, serves only the application and public dependencies, accepts no uploads, and does not read statements. No automatic CDN fallback. Financial records are processed in the browser. The one-time setup downloads pinned Tesseract.js 6.0.1, core 6.1.0, English data 1.0.0 and PDF.js 4.10.38. Third-party license/notice files are copied when available; review dependencies and their licenses before distributing a bundle. Local vendor assets are not committed. OCR and PDF imports will not work on a plain file:// launch or an ordinary GitHub Pages deployment without the assets. This setup and browser OCR/PDF are not yet integration tested.

Select images or PDFs, or paste screenshots while the budget tab is focused. English OCR; native PDF text extraction, with OCR fallback on pages with little text, or force OCR for all pages. Editable extraction accepts one dated transaction per line: date, description, amount (two decimals). MM/DD requires the statement year. Signed values, parentheses, CR/DR are accepted. Unsigned amounts remain unmatched unless the user selects the expense convention. Column layouts, wrapped descriptions, balances and ambiguous signs may require correcting the extracted text. Unmatched lines stay visible. Review all dates, signs, amounts and categories before accepting; OCR can make errors. Limits: 20 files per extraction, 20 MB each, 30 PDF pages each.

## Validation and boundaries

Seven core logic checks passed for CSV quoting, totals/refunds/transfers, duplicate and recurring flags, date validation, conservative OCR text parsing, unsigned amounts. Browser interactions and dependency setup still require integration tests. The existing forecast script is unchanged. This is educational and entertainment software, not financial or investment advice; see DISCLAIMER.md.
