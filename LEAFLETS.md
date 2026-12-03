# Writing patient leaflets

Leaflets live in three files that all add to `window.HANDOUTS`:
- `handouts.js`, `handouts2.js`: the first batches
- `handouts-auto.js`: weekly batches. **New leaflets go here.**

## Weekly batch procedure (for the scheduled Claude task)
1. `node scripts/leaflet_gaps.js 30` lists the drugs that still have no leaflet, ranked by importance.
2. Take the top **10** that a community pharmacy dispenses to patients. Skip hospital-only drugs, diagnostic
   reagents and devices. A class template is fine when the drugs share their counselling, e.g. one leaflet for
   several HIV integrase inhibitors.
3. Before writing a leaflet, read the drug's Health Canada product monograph (Part III, Patient Medication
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
 draft:true, added:"YYYY-MM-DD"}
```
   For combination products use `combo:[...]` (exact ingredient set) instead of `mol`.
   Molecule names must match the `m` values in `data/products.json` exactly (upper case, salts removed).
5. Rules: plain language with no jargon; Canadian phone numbers (911, 9-8-8, Ontario Poison Centre
   1-800-268-9017); never give a dose (the pharmacist types it on the leaflet); add no claim that isn't in the
   monograph or guideline.
6. Check your work: `node -e "global.window={};['handouts.js','handouts2.js','handouts-auto.js'].forEach(f=>eval(require('fs').readFileSync(f,'utf8')));console.log(window.HANDOUTS.length)"`
   must run without errors. Re-run `leaflet_gaps.js` to confirm the new drugs dropped off the list.
7. Commit with the message `Weekly leaflets YYYY-MM-DD: <names>` and push to `main`. The site redeploys
   automatically.

## Reviewing
Every leaflet shows a "Draft — not yet reviewed" banner until it has `reviewed:true`. After a pharmacist
checks a leaflet, change `draft:true` to `reviewed:true`, or ask Claude to do it.
