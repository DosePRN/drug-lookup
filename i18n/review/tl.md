# Tagalog reviewer notes: batch tl-rest (15 leaflets + _ui.json)

Terminology follows statin.json: "doctor", "dose", "pharmacist", "nagreseta sa inyo" (prescriber),
"humingi agad ng tulong" (get help right away), "tumawag sa 911", "Nakalimutang dose".
Note: older opioid.json uses "doktor"/"dosis"; this batch uses "doctor"/"dose" like statin. Pick one across all files.

## Terms to check
- "pagduduwal" (nausea) used throughout; opioid.json uses "pagkaduwal". Harmonize.
- "hirap dumumi" for constipation; "malambot na dumi" for loose stools.
- "kabag" used for both gas and (in glp1) bloating; metformin bloating = "pakiramdam na namamaga o puno ang tiyan (bloating)".
- "pulikat ng kalamnan" for muscle cramps; "muscle spasm" kept in English in benzo with gloss.
- "pagpapasa (bruising)" for bruising.
- "Seizure (kombulsyon)" glossed once per leaflet; check "kombulsyon" is the preferred lay word.
- "pampalabnaw ng dugo (blood thinner)": common but not literally accurate; confirm acceptable.
- "water pill (pampaihi)" for diuretic.
- "sentro para sa pagkalason" as gloss for Ontario Poison Centre (same as existing files).
- "Health811 (payo ng nurse, 24/7)" and "Crisis line (para sa krisis)" in _ui.json.
- "pagiging makakalimutin" (forgetfulness) in benzo.
- "kulani" for swollen glands (clobazam note).
- "apdo / gallbladder" in glp1.
- "parang ‘kuryente’ sa katawan" for 'electric shock' feelings (ssri, snri).
- "Pagtayo ng ari (erection)" in trazodone: check tone/acceptability.
- "Fournier’s gangrene" area: "bahagi sa pagitan ng ari at puwit" — check it is clear and not too blunt.
- "boxed warning — pinakamahigpit na babala": gloss added for clarity; confirm not seen as an addition.
- "dependent (nasasanay at umaasa)" in gaba/benzo.
- "matatas sa wikang ito" (fluent speaker) in _ui machine string.

## Sentences to check
- loop tips missed dose: "late in the day" rendered "huli na sa araw (hapon o gabi na)".
- levo urgent: "crushing chest pain" rendered "parang dinudurog ang dibdib sa sakit".
- glp1 urgent: "get urgent care" rendered "magpatingin agad"; confirm it is urgent enough.
- glp1 how: "screw-on needles" rendered "karayom na ikinakabit (screw-on)".
- basal avoid: "diluting it" rendered with an explanation (adding water or other liquid).
- ppi esomeprazole: "plain (not fizzy) water" rendered "plain na tubig (hindi may bula/soda)".
- ssri how: "Morning is best if it keeps you awake" rendered with "pinupuyat kayo nito".
- _ui "either": "Your choice — be consistent" rendered "Kayo ang bahala — gawin nang pare-pareho".
