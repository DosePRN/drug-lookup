# Canadian Drug Lookup

Search every marketed drug product in Canada (Health Canada Drug Product Database). The site shows each product's
Ontario Drug Benefit coverage (General Benefit, Limited Use criteria, EAP), private-plan considerations, and
printable visual patient leaflets.

## How it stays up to date
- **Every Monday**, the GitHub Action in `.github/workflows/update-and-deploy.yml`:
  1. downloads the latest DPD extract, ODB formulary XML and EAP DIN list (`scripts/fetch_sources.py`),
  2. rebuilds `data/` (`scripts/build_data.py`),
  3. refreshes drug shortages from Health Product Shortages Canada (`scripts/fetch_shortages.py`,
     `scripts/build_shortages.py`) — only once the `DSC_EMAIL` and `DSC_PASSWORD` repository secrets are set,
  4. refreshes health-product recalls and safety alerts from the Government of Canada Recalls and Safety Alerts open
     data (`scripts/fetch_alerts.py`, `scripts/build_alerts.py`; last 3 years, matched to drugs by name),
  5. commits the changes and republishes the site on GitHub Pages.
  If a source is down, the site keeps last week's data and the run shows a warning.
- **Every week**, a scheduled Claude task adds about 10 new leaflets to `handouts-auto.js` (see `LEAFLETS.md`). They
  are marked draft until reviewed.
- To refresh right now: go to **Actions → Update data and deploy site → Run workflow**.

## One-time setup
Go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.

For drug shortages: register a free account at healthproductshortages.ca, verify the email, then add two repository
secrets under **Settings → Secrets and variables → Actions**: `DSC_EMAIL` and `DSC_PASSWORD`. Until then the site
shows "Shortage data: not set up yet" and everything else works.

## Install as an app
On the website (not inside Claude) the page is installable and works offline: Chrome/Edge/Android show an
**Install app** button; on iPhone/iPad use Safari → Share → **Add to Home Screen**. `sw.js` caches the page, `lib/`
and `data/` (data refreshes in the background each time it opens online).

## Run locally
`python3 -m http.server` inside this folder, then open http://localhost:8000.

## Files
| File | What |
|---|---|
| `index.html` | the app |
| `handouts*.js` | leaflet content |
| `data/products.json`, `data/odb.json`, `data/shortages.json`, `data/alerts.json` | built data (don't edit by hand) |
| `flags.js` | clinical flags (SADMANS, renal, high-alert, Beers 2023, ACB) — draft until reviewed |
| `manifest.webmanifest`, `sw.js`, `icons/` | installable app and offline cache |
| `scripts/` | data refresh and leaflet-gap tools |
| `lib/` | html2canvas and jsPDF, for PDF export |

Data: Health Canada DPD (Open Government Licence – Canada); Ontario Drug Benefit Formulary and EAP list
(Open Government Licence – Ontario); drug shortage reports from Health Product Shortages Canada (formerly Drug
Shortages Canada), via its public API; recalls and safety alerts from the Government of Canada Recalls and Safety
Alerts open data (Open Government Licence – Canada). Other public plans (NIHB, BC, Alberta, Saskatchewan, Manitoba,
Québec) are links only: none publishes a downloadable formulary file. This is a reference for pharmacy professionals, not medical advice.
