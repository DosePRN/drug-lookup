# Roadmap (agreed with Humzah, 2026-12-03)

Done 2026-12-03: (1) covered alternatives, (2) patient packet with pill chart, (3) QR codes and patient view (#p-<slug>).

## Day 2: Dec 4
4. **Favourites, recents, copy LU code.** A star button on the molecule header. The home page shows a "Favourites" grid
   and "Recent" (last 12) above the common picks, both in localStorage behind the existing `store` helper. Each LU code
   gets a "Copy" button that copies "LU <code>" via the clipboard, with a toast.
5. **Installable app / offline.** Add `manifest.webmanifest` (name, short_name "Rx Lookup", theme #2346d1, 192 and 512 px PNG
   icons that you generate: a white cross on a cobalt rounded square) and `sw.js`. The service worker caches the app shell,
   lib/ and data/ (stale-while-revalidate for data). Register it only when not `IN_CLAUDE` and `'serviceWorker' in navigator`.
   Add a small "Install app" hint for iOS (Share → Add to Home Screen). Test offline in Playwright (context.set_offline).
6. **Drug shortages.** Source: Drug Shortages Canada (drugshortagescanada.ca). First find out how its data can be
   accessed: a public export, or the API, which needs an account. If it needs an account, write the fetch script to read
   GitHub secrets `DSC_EMAIL` and `DSC_PASSWORD`. Don't block on it: if the secrets are missing, the workflow skips the
   step without failing, and your summary tells Humzah how to register and add the secrets. Build
   `data/shortages.json` keyed by DIN (status, reason, anticipated end date, report URL). In the UI: a red
   "Shortage" badge on product rows and on strength chips, and a coverage-panel line: "Shortage reported — interchangeable
   products in stock:" listing same-strength DINs without a shortage. Show the data date.

## Day 3: Dec 5 (built 2026-12-05; flags draft, see commit notes)
7. **Recalls and safety alerts.** Source: the Government of Canada Recalls and Safety Alerts open data / API
   (recalls-rappels.canada.ca). Find the documented feed. Weekly fetch of health-product recalls and advisories from
   the last 3 years → `data/alerts.json`, matched to molecules by generic and brand name (conservative; prefer
   precision). In the UI: a "Safety alerts (n)" details block on the molecule page with date, title and link, and a
   badge for anything under 90 days old.
8. **Other public plans.** The NIHB Drug Benefit List (Indigenous Services Canada) comes first: it matters for First
   Nations and Inuit patients in Ontario. Then any provincial formularies with machine-readable downloads
   (check BC PharmaCare, Alberta Drug Benefit List, Saskatchewan, Manitoba, Quebec RAMQ). For each one that has data,
   add it to the weekly build, matched by DIN. For the rest, add a deep link to that plan's search. In the UI: a
   "Other public plans" details block in the coverage panel.
9. **Clinical flags** (written content, `draft:true`), a new file `flags.js`:
   - SADMANS sick-day drugs (Diabetes Canada)
   - renal dose adjustment needed (yes/no plus the threshold, from the Canadian product monograph)
   - high-alert medication (ISMP Canada high-alert list)
   - 2023 AGS Beers Criteria for 65+ (US; say so) with STOPP/START where relevant
   - anticholinergic burden score (ACB scale; cite)
   Show them as small chips under the molecule title with tooltips and references. Cover at least the 150 molecules
   that have leaflets. Verify each fact against the monograph or source with web search.

## Day 4: Dec 6 (built 2026-12-15; practice.js and all translations draft, see commit notes)
10. **Calculators** (new view `#tools`, linked in the header): CrCl by Cockcroft-Gault (actual, ideal and adjusted
    body weight, with guidance on which to use), oral morphine equivalents using the ratios in the 2017 Canadian Opioid
    Guideline (show the table and its source; warn that equivalents are approximate and conversions need
    cross-tolerance reduction), corticosteroid equivalents, and days' supply (quantity / dose / frequency, including
    inhalers and insulin pens). Each shows its formula and references and says "verify clinically".
11. **Ontario pharmacist scope** (`#scope` view): the current OCP-listed minor ailments that pharmacists can prescribe for,
    each with key red flags (verify the current list and dates on ocpinfo.com), renewals and adaptations, vaccines, and
    Paxlovid. Billing quick reference for MedsCheck (all variants), the Pharmaceutical Opinion Program and minor ailment
    assessment fees (verify the current amounts on ontario.ca; show the "as of" date). Link out to the official pages.
12. **Compounding** (`#compounding` view): ODB rules for paying for extemporaneous and compounded products (verify in
    the current ODB Executive Officer Notices and Ontario Drug Programs Reference Manual), links to the NAPRA Model
    Standards for Pharmacy Compounding (non-sterile, sterile non-hazardous, hazardous) and the OCP implementation pages,
    a beyond-use-date quick reference based on USP <795> categories (say it is US, adopted through NAPRA), and a
    "compounded product?" note on molecules with no marketed oral liquid. This is Humzah's practice setting, so make
    it practical.
13. **Leaflets in other languages:** French for every leaflet first (Ontario has French-language obligations), then
    Simplified Chinese, Punjabi, Tamil, Arabic, Tagalog, Urdu and Spanish for the 40 most-used leaflets. Store them in
    `i18n/<lang>.js`, with a language picker on the leaflet and packet. Mark every translation
    `draft:true, machine:true`, with a banner: "Translation — have a fluent speaker check before use." Use correct
    fonts (Noto Sans for each script, from Google Fonts) and right-to-left layout for Arabic and Urdu.
14. **Accessibility:** a "Large print" toggle (leaflet body 22px+, simplified 1-column layout, pictograms enlarged)
    and "Read aloud" on the leaflet and patient view. Read aloud uses the browser's `speechSynthesis` where available;
    inside Claude, use the `tts` capability if declared (declare it with declare_capabilities, then publish).
