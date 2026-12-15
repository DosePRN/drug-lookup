# Writing patient leaflets

Leaflets live in three files that all add to `window.HANDOUTS`:
- `handouts.js`, `handouts2.js`: the first batches
- `handouts-auto.js`: weekly batches. **New leaflets go here.**

## Weekly batch procedure (for the scheduled Claude task)
1. `node scripts/leaflet_gaps.js 30` lists the drugs that still have no leaflet, ranked by importance.
2. Take the top **10** that a community pharmacy dispenses to patients. Skip hospital-only drugs, diagnostic
   reagents and devices. A class template is fine when the drugs share their counselling, e.g. one leaflet for
   several HIV integrase inhibitors.
3. Before writing a leaflet, read the drug's current Health Canada product monograph (Part III, Patient Medication
   Information) and the current Canadian guideline. Search the web for these. If no Canadian guideline exists,
   cite the best international one and say "(no current Canadian guideline)".
4. Add each leaflet to `handouts-auto.js` in this shape:

```js
{id:"unique-id", title:"Plain title", mol:["GENERIC NAME AS IN data/products.json 'm' field"],
 route:["Oral"],            // optional: Health Canada route names
 for:"One sentence, grade 6 reading level.",
 when:"morning|evening|bedtime|twice|any|withmeals|weekly|asneeded|course|asdirected|once",
 food:"with|either|empty|before|beforemeals|after",
 how:["Short imperative steps"], notes:{"MOLECULE":"molecule-specific line"},
 expect:"When it starts working. First sentence shows on the icon row.",
 common:["3–4 mild effects"], urgent:["Red-flag signs, each a full instruction"],
 avoid:["Interactions / pregnancy / alcohol"], tips:["Practical tips"],
 ref:["Health Canada product monograph","Canadian guideline citation"],
 draft:true, added:"YYYY-MM-DD",
 verified:{on:"YYYY-MM-DD", pm:"Brand PM, rev. date", gl:"Guideline cite", changes:"none"}}
```
   For combination products use `combo:[...]` (exact ingredient set) instead of `mol`.
   Molecule names must match the `m` values in `data/products.json` exactly (upper case, salts removed).
5. Rules: plain language with no jargon; Canadian phone numbers (911, 9-8-8, Ontario Poison Centre
   1-800-268-9017); never give a dose (the pharmacist types it on the leaflet); add no claim that isn't in the
   monograph or guideline.
6. Run the Verification steps below on each new leaflet and fill in `verified`. A leaflet without `verified` must not be pushed.
7. Check your work: `node -e "global.window={};['handouts.js','handouts2.js','handouts-auto.js'].forEach(f=>eval(require('fs').readFileSync(f,'utf8')));console.log(window.HANDOUTS.length)"`
   must run without errors. Re-run `leaflet_gaps.js` to confirm the new drugs dropped off the list.
8. Commit with the message `Weekly leaflets YYYY-MM-DD: <names>` and push to `main`. The site redeploys
   automatically.

## Verification (mandatory: Humzah's standing rule)
**Every leaflet, new or existing, must be checked against the current Health Canada product monograph AND the relevant
clinical guideline before it counts as verified.** For each leaflet:
1. Open the current product monograph for the main molecule. Find it through the DPD product page
   (`https://health-products.canada.ca/dpd-bdpp/info?lang=eng&code=<drug_code>`) or pdf.hres.ca. Read Part III, the
   Patient Medication Information, plus the Warnings, Contraindications, Interactions and Dosage/Administration sections.
2. Open the current relevant Canadian guideline. If none exists, check primary literature on PubMed first, then the best
   international guideline, labelled as not Canadian.
3. Check **every line**: what it's for; when, food and administration directions; onset; common effects; urgent signs;
   avoid/interactions; pregnancy; storage; missed dose; and molecule-specific `notes`. Fix anything wrong, outdated or
   unsupported. Remove claims you can't source. Add anything clinically important that is missing, such as a boxed warning
   or a new Health Canada advisory.
4. Record it on the leaflet:
   `verified:{on:"YYYY-MM-DD", pm:"<brand> product monograph, <date of revision>", gl:"<guideline short cite>", changes:"<what you fixed, or 'none'>"}`
   and update `ref` to the exact sources used.
5. `verified` means checked against the sources. It does NOT mean pharmacist-reviewed. Keep `draft:true` until
   Humzah marks it `reviewed:true`.

`node scripts/leaflet_gaps.js --unverified` lists leaflets not yet verified.

## Reviewing
Every leaflet shows a "Draft — not yet reviewed" banner until it has `reviewed:true`. After a pharmacist
checks a leaflet, change `draft:true` to `reviewed:true`, or ask Claude to do it.

## Translations (i18n/<lang>.js)
- Machine translations (`draft:true, machine:true`) of the **verified** English leaflets: French for every leaflet; Simplified
  Chinese, Punjabi, Tamil, Arabic, Tagalog, Urdu and Spanish for the 40 most-dispensed leaflet classes.
- Each translated leaflet stores `from` = the English leaflet's `verified.on`. If the English leaflet is re-verified or changed,
  the page shows English for it until it is re-translated (translate only from verified English).
- `i18n/review/<lang>.md` lists terms the translators flagged for a fluent speaker. After a fluent speaker checks a language,
  set `meta.machine:false` and record who checked it in that file.
