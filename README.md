# Canadian Drug Lookup

Search every marketed drug product in Canada (Health Canada Drug Product Database). The site shows each product's
Ontario Drug Benefit coverage (General Benefit, Limited Use criteria, EAP), private-plan considerations, and
printable visual patient leaflets.

## How it stays up to date
- **Every Monday**, the GitHub Action in `.github/workflows/update-and-deploy.yml`:
  1. downloads the latest DPD extract, ODB formulary XML and EAP DIN list (`scripts/fetch_sources.py`),
  2. rebuilds `data/` (`scripts/build_data.py`),
  3. commits the changes and republishes the site on GitHub Pages.
  If a source is down, the site keeps last week's data and the run shows a warning.
- **Every week**, a scheduled Claude task adds about 10 new leaflets to `handouts-auto.js` (see `LEAFLETS.md`). They
  are marked draft until reviewed.
- To refresh right now: go to **Actions → Update data and deploy site → Run workflow**.

## One-time setup
Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

## Run locally
`python3 -m http.server` inside this folder, then open http://localhost:8000.

## Files
| File | What |
|---|---|
| `index.html` | the app |
| `handouts*.js` | leaflet content |
| `data/products.json`, `data/odb.json` | built data (don't edit by hand) |
| `scripts/` | data refresh and leaflet-gap tools |
| `lib/` | html2canvas and jsPDF, for PDF export |

Data: Health Canada DPD (Open Government Licence – Canada); Ontario Drug Benefit Formulary and EAP list
(Open Government Licence – Ontario). This is a reference for pharmacy professionals, not medical advice.
