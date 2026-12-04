# Canadian Drug Lookup: conventions for Claude

Owner: Humzah, a pharmacy student in Toronto. He wants **Canadian sources and guidelines cited for all clinical
content**. If no Canadian guideline exists, look for primary literature (PubMed) first, then the best
international guideline, and say it is not Canadian.

## Architecture
- Static site, no build step. `index.html` holds all the UI and logic (vanilla JS, one script block, run in an IIFE-style `{ }` block).
- The same `index.html` runs in two places:
  1. GitHub Pages: https://doseprn.github.io/drug-lookup/, deployed by `.github/workflows/update-and-deploy.yml` on every push to main.
  2. A Claude artifact: slug `7c6e1def-d69b-4f9c-9f96-9bfa015fddbf`. Inside Claude, `IN_CLAUDE` is true. There, files save through
     `saveFile()` (the Claude downloads capability), there is no `window.print`, no service worker and no fetch to
     other hosts. Feature-detect, and keep both working.
- Data: `data/products.json` (Health Canada DPD) and `data/odb.json` (ODB + LU + EAP), rebuilt weekly by
  `scripts/build_data.py` from `scripts/fetch_sources.py`. Add new weekly data sources the same way: a fetch step plus a
  build step writing `data/<name>.json`, with sanity asserts, and wired into the workflow.
  The page may fetch only its own files; it must never fetch other hosts at runtime.
- Leaflets: `handouts.js`, `handouts2.js` and `handouts-auto.js` (format in `LEAFLETS.md`). New clinical content is marked
  `draft:true` until Humzah reviews it.
- **Standing rule from Humzah:** every leaflet, and all other clinical content (flags, calculators, translations), must be
  double-checked against the current Health Canada product monograph AND the relevant clinical guideline before it is
  published. Follow the Verification section of LEAFLETS.md and record the `verified` field. Translations are made
  only from verified English leaflets.
- Offline app: `sw.js` (registered only outside Claude). Bump its `VERSION` whenever `lib/`, `icons/` or the shell file
  list changes; add any new served file to `SHELL` or `DATA` there.
- Treat every value from data files as text (`esc()` or textContent).

## Working rules
- Test before pushing. Serve with `python3 -m http.server`, drive with Playwright (Python), and check: no page errors,
  search works, a covered drug (atorvastatin), an LU drug (celecoxib), a non-covered drug (bilastine), the packet (#packet),
  the patient view (#p-atorvastatin), and a phone-width (390px) screenshot you actually look at.
- Syntax check: `node -e "const h=require('fs').readFileSync('index.html','utf8');new Function(h.split('<script>').pop().split('</script>')[0])"`.
- Keep the existing look: Atkinson Hyperlegible, cobalt #2346d1, 44px touch targets, light and dark themes.
- Commit messages say what changed for Humzah. End them with `Co-Authored-By: Claude <noreply@anthropic.com>`.
- After pushing, republish the Claude artifact with `publish_files` in mode `patch`, sending every changed served
  file (index.html, handouts*.js, lib/*, data/*, and any new ones). Get the current version with `get_artifact` first.
- Never handle passwords, API keys or tokens. If a data source needs credentials, read them from GitHub Actions
  secrets, and tell Humzah exactly which secret to add and where. He enters it himself.
- Nothing here gives doses for specific patients. Calculators show the formula and its source, and say
  "verify clinically".
