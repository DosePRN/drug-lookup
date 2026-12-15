/* Practice reference content for the #tools, #scope and #compounding views — DRAFT, not yet pharmacist-reviewed
   (Humzah: change draft to false after review). Built 2026-12-15 from the sources cited on each item.
   Fee amounts and PINs come from Ontario Executive Officer (EO) notices and the Ontario Drug Programs Reference Manual (ODPRM);
   each block carries an "asof" date. Re-check them whenever a new EO notice or ODPRM revision is posted. */
window.PRACTICE={
meta:{draft:true,built:"2026-12-15",checked:"2026-12-15"},

/* ---------------- calculators ---------------- */
calc:{
 opioid:{
  /* Busse JW et al. Guideline for opioid therapy and chronic noncancer pain. CMAJ 2017;189(18):E659-66, Table 2
     (= 2017 Canadian Guideline, Table 5), adapted from Nielsen et al. Factors are TO oral morphine equivalents (MED). */
  rows:[
   {id:"morphine",n:"Morphine (oral)",f:1,to:"1",m50:"50 mg/d",m90:"90 mg/d"},
   {id:"codeine",n:"Codeine (oral)",f:0.15,lo:0.1,hi:0.2,to:"6.67",m50:"334 mg/d",m90:"600 mg/d"},
   {id:"hydromorphone",n:"Hydromorphone (oral)",f:5,to:"0.2",m50:"10 mg/d",m90:"18 mg/d"},
   {id:"oxycodone",n:"Oxycodone (oral)",f:1.5,to:"0.667",m50:"33 mg/d",m90:"60 mg/d"},
   {id:"tapentadol",n:"Tapentadol (oral)",f:0.35,lo:0.3,hi:0.4,to:"2.5–3.33",m50:"160 mg/d",m90:"300 mg/d"},
   {id:"tramadol",n:"Tramadol (oral)",f:0.15,lo:0.1,hi:0.2,to:"6",m50:"300 mg/d",m90:"540 mg/d*",note:"*Maximum recommended tramadol dose is 300–400 mg/day depending on the formulation."}],
  fentanyl:[["60–134","25"],["135–179","37"],["180–224","50"],["225–269","62"],["270–314","75"],["315–359","87"],["360–404","100"]],
  refs:[
   {t:"Busse JW, Craigie S, Juurlink DN, et al. Guideline for opioid therapy and chronic noncancer pain. CMAJ 2017;189(18):E659-66 (Table 2). PMID 28483845",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5422149/"},
   {t:"The 2017 Canadian Guideline for Opioids for Chronic Non-Cancer Pain, National Pain Centre, McMaster University (Table 5; Recommendations 6–9)",u:"https://npc.healthsci.mcmaster.ca/wp-content/uploads/2022/11/opioid-gl-for-cmaj_01may2017.pdf"},
   {t:"McMaster Opioid Manager — Switching opioids (transdermal fentanyl table)",u:"https://npc.healthsci.mcmaster.ca/wp-content/uploads/2022/11/opioid_manager_switching_opioids.pdf"},
   {t:"2024 Canadian Opioid Prescribing Guideline (National Pain Centre): avoid >80 mg MME/day during a trial; seldom if ever exceed 150 mg MME/day; no conversion table",u:"https://npc.healthsci.mcmaster.ca/wp-content/uploads/2024/06/2024-Opioid-Prescribing-Guideline-Web.pdf"}]
 },
 steroid:{
  /* Liu D, Ahmet A, Ward L, et al. A practical guide to the monitoring and management of the complications of systemic
     corticosteroid therapy. Allergy Asthma Clin Immunol 2013;9:30, Table 3 (adapted from NICE 2012 and Furst 2012). Canadian authors. */
  rows:[
   {id:"hydrocortisone",n:"Hydrocortisone",eq:20,gc:"1",mc:"1",dur:"8–12"},
   {id:"cortisone",n:"Cortisone",eq:25,gc:"0.8",mc:"0.8",dur:"8–12"},
   {id:"prednisone",n:"Prednisone",eq:5,gc:"4",mc:"0.8",dur:"12–36"},
   {id:"prednisolone",n:"Prednisolone",eq:5,gc:"4",mc:"0.8",dur:"12–36"},
   {id:"methylprednisolone",n:"Methylprednisolone",eq:4,gc:"5",mc:"Minimal",dur:"12–36"},
   {id:"triamcinolone",n:"Triamcinolone",eq:4,gc:"5",mc:"0",dur:"12–36"},
   {id:"dexamethasone",n:"Dexamethasone",eq:0.75,gc:"30",mc:"Minimal",dur:"36–72"},
   {id:"betamethasone",n:"Betamethasone",eq:0.6,gc:"30",mc:"Negligible",dur:"36–72"}],
  refs:[{t:"Liu D, Ahmet A, Ward L, et al. A practical guide to the monitoring and management of the complications of systemic corticosteroid therapy. Allergy Asthma Clin Immunol 2013;9(1):30 (Table 3). Canadian authors",u:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3765115/"}]
 },
 crcl:{
  refs:[
   {t:"Cockcroft DW, Gault MH. Prediction of creatinine clearance from serum creatinine. Nephron 1976;16(1):31-41 (original equation; SI constants 1.23 male / 1.04 female with SCr in µmol/L)",u:"https://pubmed.ncbi.nlm.nih.gov/1244564/"},
   {t:"Winter MA, Guhr KN, Berg GM. Impact of various body weights and serum creatinine concentrations on the bias and accuracy of the Cockcroft-Gault equation. Pharmacotherapy 2012;32(7):604-12 (actual weight if underweight, ideal if normal, adjusted [0.4] if overweight/obese)",u:"https://pubmed.ncbi.nlm.nih.gov/22576791/"},
   {t:"Brown DL, Masselink AJ, Lalla CD. Functional range of creatinine clearance for renal drug dosing. Ann Pharmacother 2013;47(7-8):1039-44 (CrCl range: ideal weight to total weight)",u:"https://pubmed.ncbi.nlm.nih.gov/23757387/"},
   {t:"Kucey M, Bolt J, et al. Prescribing of DOACs in atrial fibrillation based on standard and modified Cockcroft–Gault equations. Can J Hosp Pharm 2016;69(5):409-14 (Canadian; SI-unit equation)",u:"https://cjhp-online.ca/index.php/cjhp/article/download/1596/2447/10083"},
   {t:"KDIGO 2024 CKD guideline, Practice Points 4.2.1–4.2.4 (international, not Canadian): validated creatinine eGFR is appropriate for most drug dosing; use non-BSA-indexed eGFR at extremes of body size. Product monographs usually state cut-offs as Cockcroft–Gault CrCl — dose by the measure the monograph used",u:"https://kdigo.org/wp-content/uploads/2026/05/KDIGO-2024-CKD-Guideline-Summary-Recommendations-and-Practice-Points.pdf"}]
 },
 supply:{
  pens:[
   {n:"Insulin 100 units/mL, 3 mL pen or cartridge",u:300},
   {n:"Toujeo SoloStar (glargine 300 units/mL, 1.5 mL)",u:450},
   {n:"Toujeo DoubleStar (glargine 300 units/mL, 3 mL)",u:900},
   {n:"Tresiba FlexTouch 200 units/mL, 3 mL",u:600},
   {n:"Humalog/Admelog 200 units/mL KwikPen, 3 mL",u:600},
   {n:"Insulin 100 units/mL, 10 mL vial",u:1000}],
  inh:[
   {n:"Salbutamol MDI (Ventolin HFA and generics)",d:200},
   {n:"Fluticasone MDI (Flovent HFA)",d:120},
   {n:"Budesonide/formoterol Turbuhaler (Symbicort)",d:120},
   {n:"Fluticasone/salmeterol Diskus (Advair)",d:60},
   {n:"Ellipta inhalers (Breo, Trelegy, Incruse, Anoro, Arnuity)",d:30},
   {n:"Tiotropium Respimat (Spiriva) — 60 puffs = 30 days at 2 puffs daily",d:60},
   {n:"Tiotropium HandiHaler (capsules)",d:30}],
  refs:[
   {t:"Check the actuations or units on the product's carton and Canadian product monograph (DPD) — counts above are common Canadian pack sizes, not a substitute for the label",u:"https://health-products.canada.ca/dpd-bdpp/"},
   {t:"Insulin pen priming ('safety test'): 2 units before each injection for most pens; Toujeo SoloStar 3 units (Canadian product monographs)",u:"https://health-products.canada.ca/dpd-bdpp/"},
   {t:"ODB: days' supply must be entered as accurately as possible; ODB generally pays up to a 100-day supply per claim (Ontario Drug Programs Reference Manual, s. 5)",u:"https://www.ontario.ca/files/moh-odp-reference-manual-en.pdf"}]
 }
},

/* ---------------- Ontario pharmacist scope ---------------- */
scope:{
 asof:"2026-12-15",
 ailmentsAsof:"July 1, 2026 (O. Reg. 256/24, Schedule 4, as amended by O. Reg. 133/26; OCP list, May 28, 2026 version)",
 ailmentsSrc:[
  {t:"OCP — Minor ailments pharmacists can assess and prescribe for (May 28, 2026 version)",u:"https://ocpinfo.com/ocp-resources/expanding-scope-of-practice-minor-ailments/"},
  {t:"OCP — Expanding scope of practice (page updated October 28, 2026)",u:"https://www.ocpinfo.com/practice-education/expanded-scope-of-practice/"},
  {t:"O. Reg. 256/24 (General, Pharmacy Act), Schedule 4",u:"https://www.ontario.ca/laws/regulation/240256"},
  {t:"EO Notice: Pharmacist prescribing for minor ailments, effective July 1, 2026 (fees, PINs, annual maximums)",u:"https://www.ontario.ca/files/2026-05/moh-executive-officer-notice-minor-ailments-en-2026-05-19.pdf"},
  {t:"EO Notice Q&A, minor ailments (updated July 1, 2026)",u:"https://www.ontario.ca/files/2026-05/moh-questions-answers-executive-officer-notice-minor-ailments-en-2026-05-19.pdf"}],
 pending:"Planned for early 2027 but not yet approved by government (OCP, Oct 28, 2026): sore throat (acute pharyngitis), swimmer's ear (otitis externa), shingles (herpes zoster) and injectable buprenorphine. Don't prescribe for these until OCP confirms they are in force.",
 /* m: annual claim maximum (rolling 365 days, all pharmacies). pins: [Rx in-person, no Rx in-person, Rx virtual, no Rx virtual].
    rf: key red flags = refer, and no minor ailment claim can be made. src: where the red flags come from. */
 ailments:[
  {n:"Acne (mild)",m:4,pins:["9858248","9858250","9858251","9858252"],rf:["Nodules, cysts or scarring (moderate–severe acne)","Sudden or severe adult-onset acne, or signs of excess androgen (irregular periods, hair growth)","Possibly drug-induced (steroids, lithium, anabolic agents)","Pregnant or planning pregnancy — topical retinoids are contraindicated"],src:"Asai Y, et al. Management of acne: Canadian clinical practice guideline. CMAJ 2016;188(2):118-26"},
  {n:"Allergic rhinitis",m:4,pins:["9858181","9858182","9858183","9858184"],shared:"Rhinitis (allergic and viral) share one PIN set and one maximum",rf:["Age under 2 (named as a red flag in the Ontario EO Q&A)","One-sided symptoms, bloody or foul discharge, or a nasal obstruction","Wheeze, shortness of breath or poorly controlled asthma","Facial pain with fever, or symptoms suggesting sinusitis"],src:"Small P, Keith PK, Kim H. Allergic rhinitis. Allergy Asthma Clin Immunol 2018;14(Suppl 2):51 (Canadian); Ontario EO Q&A 2026"},
  {n:"Candidal stomatitis (oral thrush)",m:4,pins:["9858185","9858186","9858187","9858188"],rf:["Pain or difficulty swallowing (possible esophageal candidiasis)","Adult with no obvious cause (inhaled steroid, antibiotic, dentures) — possible immune suppression","Infant feeding poorly or dehydrated","Recurrent, or not better after a full course"],src:"Anti-infective Guidelines for Community-acquired Infections (MUMS, Toronto); clinical summary — verify"},
  {n:"Conjunctivitis (bacterial, allergic, viral)",m:3,pins:["9858189","9858190","9858191","9858192"],rf:["Reduced vision, moderate–severe eye pain or light sensitivity","Contact lens wearer with red painful eye (risk of keratitis)","Newborn, eye injury or chemical splash, or vesicles on the eyelid/nose tip (herpes)","Ophthalmic fluoroquinolones are not eligible under Schedule 4"],src:"Anti-infective Guidelines for Community-acquired Infections (MUMS); OCP minor ailments list"},
  {n:"Dermatitis (atopic/eczema, allergic, contact, diaper, seborrheic)",m:6,pins:["9858193","9858194","9858195","9858196"],shared:"All dermatitis types (including diaper and, from July 1, 2026, seborrheic) share one PIN set",rf:["Signs of infection: crusting, pus, fever; punched-out erosions or blisters (eczema herpeticum — urgent)","Widespread, or not improving after 1–2 weeks of correct treatment","Needs a high-potency steroid (not eligible under Schedule 4) or face/eyelid/genital involvement beyond low potency","Diaper rash with satellite pustules, bleeding, or an ill infant"],src:"Lansang P, et al. Approach to the assessment and management of pediatric patients with atopic dermatitis: a consensus document. J Cutan Med Surg 2019;23(5 suppl):3S-11S (Canadian)"},
  {n:"Dysmenorrhea",m:2,pins:["9858197","9858198","9858199","9858200"],rf:["New onset after age 25 or a change in the usual pattern (possible secondary cause)","Heavy, irregular or between-period bleeding; pain with sex","Fever, abnormal discharge or pelvic tenderness (possible PID)","Could be pregnant; no response to NSAIDs over 3 cycles"],src:"Burnett M, Lemyre M. SOGC Guideline No. 345: Primary dysmenorrhea consensus guideline. J Obstet Gynaecol Can 2017;39(7):585-95"},
  {n:"Gastroesophageal reflux disease (GERD)",m:3,pins:["9858201","9858202","9858203","9858204"],rf:["Trouble or pain swallowing, unintended weight loss, vomiting blood, black stools, anemia","Age 60 or older with new symptoms","Chest pain that could be cardiac — call 911 if in doubt","Symptoms persisting despite 8 weeks of a PPI"],src:"Moayyedi PM, et al. ACG and CAG clinical guideline: management of dyspepsia. Am J Gastroenterol 2017;112:988-1013 (joint Canadian guideline)"},
  {n:"Hemorrhoids",m:3,pins:["9858205","9858206","9858207","9858208"],rf:["Rectal bleeding with change in bowel habit, weight loss, anemia, or age over 40–50 without prior investigation","Heavy bleeding, or dark/maroon blood","Severe pain with a hard bluish lump (thrombosed) or a prolapse that won't go back","No improvement after 1 week of treatment"],src:"Clinical summary — Canadian guideline not found; cf. ASCRS 2018 clinical practice guideline (US, not Canadian)"},
  {n:"Herpes labialis (cold sores)",m:8,pins:["9858209","9858210","9858211","9858212"],rf:["Weakened immune system","Lesions near or in the eye, or widespread lesions (eczema herpeticum)","Infant, or a first episode with high fever or severe mouth involvement","Lesions not healed after 2 weeks"],src:"Health Canada product monographs (valacyclovir, acyclovir cream); clinical summary — verify"},
  {n:"Impetigo",m:2,pins:["9858213","9858214","9858215","9858216"],rf:["Fever or unwell, or spreading redness (cellulitis)","Many or widespread lesions, or deep ulcers (ecthyma)","Newborn","No improvement after 3 days of treatment, or frequent recurrence (consider MRSA)"],src:"Anti-infective Guidelines for Community-acquired Infections (MUMS); Canadian Paediatric Society skin infection guidance"},
  {n:"Insect bites and urticaria (hives)",m:8,pins:["9858217","9858218","9858219","9858220"],note:"Insect bites and tick bites can't be claimed on the same day",rf:["Swelling of lips, tongue or throat, trouble breathing, dizziness — anaphylaxis: epinephrine and 911","Spreading redness, warmth, red streaks or fever (infection)","Hives lasting more than 6 weeks (chronic urticaria)","Individual hives lasting over 24 hours or leaving bruising (possible vasculitis)"],src:"Canadian Society of Allergy and Clinical Immunology anaphylaxis guidance; clinical summary — verify"},
  {n:"Musculoskeletal sprains and strains",m:4,pins:["9858221","9858222","9858223","9858224"],rf:["Ottawa ankle/knee rules: bone tenderness at the malleoli, base of 5th metatarsal or navicular, or can't take 4 steps — needs an X-ray","Deformity, severe swelling, numbness, tingling or a cold pale limb","Head, neck or back injury with weakness, numbness or bladder/bowel change","Not improving after 1–2 weeks"],src:"Stiell IG, et al. Implementation of the Ottawa ankle rules. JAMA 1994;271(11):827-32 (Canadian)"},
  {n:"Nausea and vomiting of pregnancy",m:3,pins:["9858261","9858262","9858263","9858264"],rf:["Can't keep fluids down for 24 hours, signs of dehydration, or weight loss over 5% (hyperemesis gravidarum)","Abdominal pain, fever, headache or bloody vomit","Onset after 10 weeks' gestation (look for another cause)","No improvement with first-line treatment"],src:"Campbell K, et al. SOGC Clinical Practice Guideline No. 339: The management of nausea and vomiting of pregnancy. J Obstet Gynaecol Can 2016;38(12):1127-37"},
  {n:"Oral aphthae (canker sores)",m:4,pins:["9858253","9858254","9858255","9858256"],rf:["Ulcer over 1 cm, lasting more than 2 weeks, or a painless ulcer","Fever, genital or eye ulcers, diarrhea or weight loss (Behçet's, IBD, celiac)","Very frequent recurrences","New onset in an older adult"],src:"Clinical summary — Canadian guideline not found; verify"},
  {n:"Pinworms / threadworms",m:3,pins:["9858265","9858266","9858267","9858268"],rf:["Child under 2 years — check product age limits before treating","Pregnant (first trimester) or breastfeeding — check product monograph","Perianal or vulvar skin infection, or vaginal symptoms","Still symptomatic after 2 treatments 2 weeks apart"],src:"Health Canada product monographs (mebendazole, pyrantel); clinical summary — verify"},
  {n:"Tick bites (Lyme disease post-exposure prophylaxis)",m:4,pins:["9858225","9858226","9858227","9858228"],note:"Insect bites and tick bites can't be claimed on the same day",rf:["Any symptom after the bite (erythema migrans rash, fever, chills, headache, stiff neck, joint pain or swelling) — refer to a physician or NP","Any PEP criterion not met: tick removed within 72 h, higher-risk area, attached ≥24 h — then don't prescribe; advise 30 days of watching for symptoms","Doxycycline contraindicated — no alternative is listed; refer"],src:"Public Health Ontario / Ontario Health: Lyme disease assessment and prescribing algorithm for antibiotic prophylaxis (July 2026)",u:"https://www.publichealthontario.ca/-/media/Documents/L/2023/lyme-disease-assessment-prescribing-algorithm-antibiotic-prophylaxis.pdf"},
  {n:"Urinary tract infection (uncomplicated)",m:3,pins:["9858229","9858230","9858231","9858232"],rf:["Male, pregnant, child, catheter or known urinary tract abnormality, immune suppression","Fever, chills, flank pain, nausea or vomiting (possible pyelonephritis)","Recurrence (2 in 6 months or 3 in 12 months) or treatment failure","Vaginal discharge or STI risk (consider other diagnoses)"],src:"Anti-infective Guidelines for Community-acquired Infections (MUMS); BC MACS self-assessment guide (complicated UTI can't be assessed by a pharmacist)"},
  {n:"Vulvovaginal candidiasis",m:4,pins:["9858269","9858270","9858271","9858272"],rf:["Pregnant (topical azole only; consider referral)","4 or more episodes a year (recurrent)","Fever, pelvic or abdominal pain, foul or grey/green discharge (BV, trichomonas, PID)","STI risk, under 12, or symptoms not resolved after treatment"],src:"van Schalkwyk J, Yudin MH. SOGC Clinical Practice Guideline No. 320: Vulvovaginitis. J Obstet Gynaecol Can 2015;37(3):266-74"},
  {n:"Calluses and corns",m:2,pins:["9858404","9858405","9858406","9858407"],isNew:1,shared:"Calluses, corns and warts share one PIN set",rf:["Diabetes, poor circulation or neuropathy in the feet — don't use salicylic acid","Ulceration, bleeding, signs of infection","Very painful lesion or one that changes quickly"],src:"Health Canada labelling for salicylic acid corn/callus/wart removers; O. Reg. 256/24 Sch. 4 item 2.1 (salicylic acid)"},
  {n:"Mild headache (tension-type)",m:3,pins:["9858412","9858413","9858414","9858415"],isNew:1,rf:["Thunderclap (sudden, worst-ever) onset, fever with stiff neck, or reduced consciousness — emergency","New headache after age 50, or with jaw pain, scalp tenderness or visual change (temporal arteritis)","Focal neuro signs, unusual aura, worse with neck movement, or a change in pattern","Painkillers used on 15 or more days a month (medication-overuse headache)"],src:"Becker WJ, et al. Guideline for primary care management of headache in adults. Can Fam Physician 2015;61(8):670-9 (Box 4)"},
  {n:"Pediculosis (head lice)",m:3,pins:["9858428","9858429","9858430","9858431"],isNew:1,rf:["Infant: check each product's minimum age (e.g. permethrin from 2 months)","Scalp infection, open sores or eyelash lice","Live lice after 2 correct treatments with different products","Pregnancy or breastfeeding: choose by product monograph"],src:"Cummings C, Finlay JC, MacDonald NE. Head lice infestations: a clinical update. Paediatr Child Health 2018;23(1):e18-24 (Canadian Paediatric Society)"},
  {n:"Seborrheic dermatitis (dandruff)",m:6,pins:["9858193","9858194","9858195","9858196"],isNew:1,shared:"Billed under the dermatitis PIN set",rf:["Sudden, severe or widespread onset in an adult (consider HIV, Parkinson's disease)","Infant who is unwell or with widespread rash","Signs of infection, or psoriasis-like plaques","No improvement after 4 weeks"],src:"Clinical summary — Canadian guideline not found; cf. Clark GW, et al. Am Fam Physician 2015;91(3):185-90 (US, not Canadian)"},
  {n:"Tinea corporis / tinea cruris (ringworm, jock itch)",m:3,pins:["9858408","9858409","9858410","9858411"],isNew:1,rf:["Scalp, beard or nail involvement (needs oral therapy — not eligible)","Widespread lesions, diabetes or immune suppression","Secondary bacterial infection","No improvement after 2 weeks of a topical antifungal"],src:"Clinical summary — Canadian guideline not found; cf. Ely JW, et al. Am Fam Physician 2014;90(10):702-10 (US, not Canadian)"},
  {n:"Verrucae (warts — vulgaris, plantar; not face or genitals)",m:2,pins:["9858404","9858405","9858406","9858407"],isNew:1,shared:"Billed under the calluses/corns/warts PIN set",rf:["Face, genitals or anal area (excluded)","Diabetes, poor circulation or immune suppression","Bleeding, rapidly changing, or unusual appearance (possible skin cancer)","Many warts or no response after 12 weeks"],src:"O. Reg. 256/24 Sch. 4 item 18.1; Health Canada labelling for salicylic acid wart removers"},
  {n:"Viral rhinitis / rhinosinusitis (nasal congestion)",m:4,pins:["9858181","9858182","9858183","9858184"],isNew:1,shared:"Billed under the rhinitis PIN set",rf:["Systemic toxicity, altered mental status, severe headache, swelling around the eye or vision change — urgent","Symptoms over 10 days, or worse after initial improvement (possible bacterial sinusitis)","Child under 6: Health Canada advises against OTC cough and cold products","High blood pressure, heart disease or MAOI use before an oral decongestant"],src:"Desrosiers M, et al. Canadian clinical practice guidelines for acute and chronic rhinosinusitis. Allergy Asthma Clin Immunol 2011;7:2; Health Canada cough and cold labelling (2009)"},
  {n:"Xerophthalmia (dry eye disease)",m:2,pins:["9858432","9858433","9858434","9858435"],isNew:1,rf:["Reduced vision, eye pain or light sensitivity","One red eye, or a contact lens wearer with pain","Recent eye surgery or injury","Dry mouth, joint pain or rash (possible Sjögren's); no improvement in 4 weeks"],src:"TFOS DEWS II report (2017) (international, not Canadian); clinical summary — verify"}],
 renew:[
  "<b>Renew</b> (O. Reg. 256/24 s. 52): for continuity of care. Quantity is the lesser of the original quantity including refills, or a 12-month supply. You must have the prescription or confirm it (copy from the dispensing pharmacy, verbal confirmation, or the record).",
  "<b>Adapt</b> (s. 47): change the dose, dosage form, directions or route. Therapeutic substitution is not adapting. For controlled substances the route can't be changed.",
  "<b>Controlled substances:</b> OCP's guideline (v7.1, October 2026, updated for the federal Controlled Substances Regulations) allows renewal only within 2 years of when the prescription was received. Check the current guideline before renewing one.",
  "<b>Notify</b> the prescriber and primary care provider within a reasonable time after renewing; after adapting, notify when the change is clinically significant or needed for care. Tell the patient they can fill the prescription at any pharmacy.",
  "<b>Document:</b> the original prescription and prescriber, your rationale and assessment, labs considered, consent, follow-up plan, and when and how you notified.",
  "<b>Not billable:</b> renewing an existing prescription is not a minor ailment service (EO Q&A, Q11)."],
 renewSrc:[{t:"OCP Guideline: Adapting and Renewing Prescriptions (v7.1, October 2026)",u:"https://www.ocpinfo.com/regulations-standards/practice-policies-guidelines/adapting-renewing-prescriptions/"},{t:"O. Reg. 256/24 ss. 47, 52",u:"https://www.ontario.ca/laws/regulation/240256"}],
 vaccines:[
  "<b>Who can inject:</b> Part A pharmacists and interns with registered injection training and current CPR/first aid. Since July 1, 2026, pharmacy technicians and intern technicians may give all Schedule 3 vaccines once trained; until March 30, 2027 they may do so supervised by a certified professional, and from March 31, 2027 they need their own CPR/first aid certification.",
  "<b>Schedule 3 vaccines:</b> BCG, Hib, meningococcal, pneumococcal, typhoid, hepatitis A, hepatitis B and combined A/B, herpes zoster, HPV, Japanese encephalitis, rabies, varicella, yellow fever, RSV, influenza, COVID-19 — plus tetanus, diphtheria and pertussis (added May 11, 2026).",
  "<b>Age limits</b> (s. 50): influenza 2 years and older; COVID-19 6 months and older; every other vaccine 5 years and older.",
  "<b>Publicly funded in pharmacies, 2026/27</b> (EO notice effective September 28, 2026): influenza (age 2+; high-dose and adjuvanted for 65+) — <b>$10.50</b> per claim; COVID-19 (6 months+, product age limits) — <b>$13.00</b> per claim. General population from October 26, 2026. LTC residents vaccinated in the home need a prescription.",
  "<b>RSV:</b> Ontario's publicly funded RSV programs (adults 75+, 60–74 high risk; infants; pregnancy) are supplied through public health and primary care, not pharmacies. Patients can buy RSV vaccine privately and have it given at the pharmacy."],
 vaccSrc:[{t:"OCP — Expanding scope of practice (Oct 28, 2026)",u:"https://www.ocpinfo.com/practice-education/expanded-scope-of-practice/"},{t:"EO Notice: Administration of publicly funded influenza and COVID-19 vaccines in Ontario pharmacies (effective Sep 28, 2026)",u:"https://www.ontario.ca/files/2026-09/moh-executive-officer-notice-en-2026-09-25.pdf"},{t:"Ontario RSV prevention programs",u:"https://www.ontario.ca/page/respiratory-syncytial-virus-rsv-prevention-programs"}],
 paxlovid:[
  "<b>Who:</b> Part A pharmacists only (not interns) may prescribe nirmatrelvir/ritonavir (Paxlovid) for COVID-19 and oseltamivir for influenza.",
  "<b>Paxlovid funding criteria:</b> positive COVID-19 test, start within 5 days of symptom onset, and at least one risk factor in Appendix A of the EO notice. Assess drug interactions first — don't prescribe if an interaction is contraindicated or can't be managed. Notify the primary care provider.",
  "<b>Oseltamivir funding criteria:</b> lab-confirmed or clinically suspected influenza with a negative COVID-19 test, starting within 2 days of symptom onset; or prophylaxis on public health / IPAC outbreak instructions; or a direct contact of a PCR-confirmed case within 2 days of exposure.",
  "<b>Fee:</b> $19 per claim; one PIN per person per day, and the fee covers the whole infection. Patient needs a valid Ontario health number.",
  "<b>Interaction checkers:</b> University of Liverpool COVID-19 Drug Interactions; Ontario Science Table / Ontario Health Paxlovid guidance."],
 paxSrc:[{t:"EO Notice: Prescribing oral antiviral treatments for respiratory viruses in Ontario pharmacies (effective Jan 17, 2025)",u:"https://www.ontario.ca/files/2025-01/moh-executive-officer-notice-en-2025-01-27.pdf"},{t:"Q&A for the oral antiviral EO notice",u:"https://www.ontario.ca/files/2025-01/moh-oral-antiviral-treatments-respiratory-viruses-questions-answers-executive-officer-notice-en-2025-01-27.pdf"},{t:"Liverpool COVID-19 Drug Interactions checker",u:"https://www.covid19-druginteractions.org/checker"}],
 /* billing: [service, PIN, fee, note] */
 billing:[
  {h:"MedsCheck",asof:"ODPRM Revision #12 (Nov 27, 2024) — the copy we could read; Revision #15 (Feb 2, 2026) is current: confirm",rows:[
   ["MedsCheck Annual","93899979","$60","Once a year; chronic condition with 3+ prescription medications"],
   ["MedsCheck Follow-up — hospital discharge","93899981","$25","Within 2 weeks of discharge"],
   ["MedsCheck Follow-up — pharmacist decision","93899982","$25","Significant medication change, documented non-adherence, or change of residence/pharmacy"],
   ["MedsCheck Follow-up — MD/NP referral","93899983","$25",""],
   ["MedsCheck Follow-up — planned hospital admission","93899984","$25",""],
   ["MedsCheck for Diabetes — annual","93899988","$75","Type 1 or type 2 diabetes"],
   ["MedsCheck for Diabetes — education follow-up","93899989","$25","Same pharmacy as the diabetes assessment"],
   ["MedsCheck at Home","93899987","$150","Once a year"],
   ["MedsCheck LTC","—","—","Replaced by per-bed capitation since Jan 1, 2020 ($1,500/bed/year for 2026-27, EO notice Apr 1, 2026)"]],
   note:"Since May 26, 2025 the Personal Medication Record only has to go to the prescriber when your actions are clinically significant or follow-up is needed (EO notice, May 26, 2025). MedsCheck Follow-up and POP can't be billed with a minor ailment service for the same issue."},
  {h:"Pharmaceutical Opinion Program",asof:"ODPRM Revision #12 — confirm in Revision #15",rows:[
   ["Pharmaceutical opinion — forgery confirmed / not filled","93899991","$15",""],
   ["Pharmaceutical opinion — no change to therapy","93899992","$15",""],
   ["Pharmaceutical opinion — change to therapy","93899993","$15",""]],note:""},
  {h:"Minor ailments",asof:"EO notice effective July 1, 2026",rows:[
   ["Minor ailment assessment, in person","See ailment list","$19","Whether or not a prescription is issued"],
   ["Minor ailment assessment, virtual","See ailment list","$15","From the pharmacy location; remote virtual only for rural pharmacies short of on-site staff (Quantity 2)"]],
   note:"Annual maximums count over a rolling 365 days across all pharmacies; one claim per person per ailment per day. If a red flag means you refer, no claim is allowed. Valid Ontario health number required; LTC residents generally excluded; never for yourself or family."},
  {h:"Oral antivirals (Paxlovid, oseltamivir)",asof:"EO notice effective Jan 17, 2025",rows:[
   ["Paxlovid prescription","09858233 / 09858235 (virtual)","$19",""],
   ["Oseltamivir prescription","09858321 / 09858322 (virtual)","$19",""],
   ["Oseltamivir and Paxlovid","09858323 / 09858324 (virtual)","$19",""],
   ["Assessment, no prescription","09858325 / 09858326 (virtual)","$19",""]],note:""},
  {h:"Vaccines (2026/27 season)",asof:"EO notice effective Sep 28, 2026",rows:[
   ["Influenza vaccine administration","Product DIN","$10.50","Fluviral, Fluzone, Flucelvax (2+); Fluzone High-Dose, Fluad (65+)"],
   ["COVID-19 vaccine administration","Product DIN","$13.00","Spikevax, Comirnaty, Nuvaxovid (product age limits)"]],note:"Proxy IDs for people without an Ontario health number: influenza 6999 999 995; COVID-19 79999 999 93."},
  {h:"Pharmacy Smoking Cessation Program (ODB recipients)",asof:"ODPRM Revision #12 — confirm in Revision #15",rows:[
   ["Readiness assessment (once a year)","93899941","$40",""],
   ["Primary follow-up (up to 3 a year)","93899942","$15","About 10 minutes, within the first 3 weeks"],
   ["Secondary follow-up (up to 4 a year)","93899943","$10","About 3–5 minutes"],
   ["Program evaluation (quit / not quit / unknown)","93899944 / 45 / 46","$0",""]],note:""}],
 billSrc:[{t:"Ontario Drug Programs Reference Manual (Section 7 professional pharmacy services)",u:"https://www.ontario.ca/files/moh-odp-reference-manual-en.pdf"},{t:"Executive Officer communications (check for newer notices)",u:"https://www.ontario.ca/page/ontario-public-drug-programs-executive-officer-communications"},{t:"Professional pharmacy services (ontario.ca)",u:"https://www.ontario.ca/page/professional-pharmacy-services"},{t:"EO notice: MedsCheck documentation sharing (May 26, 2025)",u:"https://www.ontario.ca/files/2025-06/moh-executive-officer-notice-medscheck-en-2025-06-09.pdf"}]
},

/* ---------------- compounding ---------------- */
comp:{
 asof:"2026-12-15",
 odb:[
  "<b>Policy:</b> ODPRM Section 6.1, Extemporaneous Preparations (policy in force since January 1, 2020), amended by the EO notice “Clarification on restrictions to the extemporaneous preparations policy” (effective January 8, 2024). Related anti-infective notices: April 16, 2021 and May 31, 2022.",
  "<b>Standard:</b> the preparation must follow the general compounding guidance in NAPRA's <i>Guidance Document for Pharmacy Compounding of Non-sterile Preparations</i>; it is then deemed a designated pharmaceutical product.",
  "<b>Eligible categories:</b> (1) oral liquid or capsule made from a <b>single solid oral ODB benefit</b> with no other active ingredient (not lozenges and similar); (2) specified topical preparations — one approved product with listed excipients, nitrogen mustard, or the listed salicylic acid/sulfur/tar base (mixing two or more ODB topical benefits is not eligible); (3) specified ophthalmic antibiotic preparations; (4) specified injectables, including TPN.",
  "<b>Oral preparations that copy a marketed product</b> are paid only if that product is <b>not commercially available</b> — dormant in the DPD or in an <b>actual</b> (not anticipated) shortage on Drug Shortages Canada or confirmed in writing by the manufacturer — there is a significant medical need, and no ODB alternative (including a Temporary Benefit) exists. “Not in our inventory” doesn't count.",
  "<b>Not eligible:</b> transferring a manufacturer's solution to another container; pre-filling insulin syringes or other new delivery formats; adding an infusion set; bulk active ingredients that aren't ODB benefits; reconstituting a manufacturer's powder; splitting/crushing tablets or opening capsules alone; products equivalent to a commercial product that isn't an ODB benefit.",
  "<b>The benefit used keeps its own rules:</b> LU criteria and code, generic substitution, No Substitution and Cost-to-Operator rules all still apply. Only ingredient quantities actually used are paid — not waste.",
  "<b>Claim fields:</b> DIN/PIN = the ODB benefit with the highest cost (or the specific compounding PIN in ODPRM Appendix A); Quantity = total volume or weight dispensed (e.g. 7 tablets made into 100 mL → 100); Unlisted Compound code when a DIN is used (0 cream, 1 ointment, 2 external lotion, 3 internal liquid, 5 internal powder, 6 injection/infusion, 7 ear/eye drop); Drug cost = Drug Benefit Price without mark-up or HST; Compounding charge = compounding rate × compounding time, where time is only the actual mixing time (not weighing or measuring). Claims with 100+ minutes of compounding time go through manual claims.",
  "<b>Mark-up</b> (since April 1, 2024, also for extemporaneous preparations): 8.5% under $100; 8% $100–<500; 7% $500–<1,000; 6% $1,000–<2,000; 5.5% $2,000–<4,000; 5% $4,000+.",
  "<b>Dispensing fees:</b> an extemporaneous preparation is exempt from the chronic-use dispensing-fee limit. Compounds that are designated pharmaceutical products count toward the Seniors and Trillium deductibles.",
  "<b>Keep on file</b> for the retention period (10 years from the last service, or 10 years after the patient turns 18, whichever is longer): proof of dormant status or shortage at the time of dispensing, and every medicinal and non-medicinal ingredient added. Claims are subject to post-payment verification.",
  "<b>Methadone:</b> compounded methadone solution made from powder is no longer funded (since September 1, 2014)."],
 odbSrc:[{t:"Ontario Drug Programs Reference Manual, Section 6.1 Extemporaneous Preparations and Appendix A",u:"https://www.ontario.ca/files/moh-odp-reference-manual-en.pdf"},{t:"EO Notice: Clarification on restrictions to the extemporaneous preparations policy (effective Jan 8, 2024)",u:"https://www.ontario.ca/files/2024-01/moh-executive-officer-notice-en-2024-01-10.pdf"},{t:"EO Notice: Change in mark-ups paid to dispensers (effective Apr 1, 2024)",u:"https://www.ontario.ca/files/2024-03/moh-executive-officer-notice-change-mark-ups-en-2024-03-28.pdf"},{t:"Drug Shortages Canada (shortage reports)",u:"https://www.drugshortagescanada.ca/"}],
 stds:[
  {t:"NAPRA Model Standards for Pharmacy Compounding of Non-sterile Preparations (March 2018; sections 8.4 and 9.1.1 clarified January 2022)",u:"https://www.napra.ca/wp-content/uploads/2022/09/NAPRA-Mdl-Stnds-Pharmacy-Compounding-Nonsterile-Preparations-EN-March-2018-CLAR-Jan-2022.pdf"},
  {t:"NAPRA Guidance Document for Pharmacy Compounding of Non-sterile Preparations (June 2018, clarified January 2022)",u:"https://www.napra.ca/wp-content/uploads/2022/09/NAPRA-Mdl-Stnds-Pharmacy-Compounding-Nonsterile-Preparations-Guidance-EN-June-2018-CLAR-Jan-2022.pdf"},
  {t:"NAPRA fillable forms and checklists (risk assessment, MFR, compounding record)",u:"https://www.napra.ca/wp-content/uploads/2023/06/NAPRA-Mdl-Stnds-Pharmacy-Compounding-Nonsterile-Preparations-Guidance-Fillable-Printable-Forms-EN-Final.pdf"},
  {t:"NAPRA Model Standards for Pharmacy Compounding of Non-hazardous Sterile Preparations (2015, revised November 2016)",u:"https://www.napra.ca/publication/model-standards-for-pharmacy-compounding-of-non-hazardous-sterile-preparations/"},
  {t:"NAPRA Model Standards for Pharmacy Compounding of Hazardous Sterile Preparations (2016)",u:"https://www.napra.ca/publication/model-standards-for-pharmacy-compounding-of-hazardous-sterile-preparations/"},
  {t:"NAPRA consultation on new model documents for non-sterile and sterile compounding (closed March 15, 2026; final documents not yet published — watch for them)",u:"https://www.napra.ca/consultation-model-documents-for-pra-use-non-sterile-and-sterile-compounding-standards/"}],
 ocp:[
  {t:"OCP — Compounding: Non-sterile (adopted Dec 2017; full implementation Jan 1, 2022; page updated Feb 4, 2026)",u:"https://ocpinfo.com/practice_topic/compounding-non-sterile/"},
  {t:"OCP — Non-sterile compounding supervisor training course (mandatory from Feb 5, 2026 for new supervisors: finish within 3 months; free)",u:"https://ocpinfo.com/pharmacy-professionals/practice-topics/non-sterile-compounding-supervisor-training-course/"},
  {t:"OCP — Non-sterile preparations assessment criteria (updated Feb 2026)",u:"https://ocpinfo.com/ocp-resources/non-sterile-preparations-assessment-criteria"},
  {t:"OCP — Non-sterile compounding FAQs",u:"https://ocpinfo.com/faq-categories/non-sterile-compounding/"},
  {t:"OCP — Compounding: Sterile (implemented Jan 1, 2019)",u:"https://ocpinfo.com/practice_topic/compounding-sterile/"},
  {t:"Health Canada POL-0051: Policy on manufacturing and compounding drug products in Canada (2009) — compounding vs manufacturing",u:"https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/policy-manufacturing-compounding-drug-products.html"}],
 levels:[
  ["Level A","Simple and moderate preparations with low hazard","Designated, separate compounding area; sink in or near it"],
  ["Level B","Small quantities of hazardous ingredients, or WHMIS irritants/sensitizers in larger amounts","Separate closed-off, well-ventilated room with a sink; containment device"],
  ["Level C","Hazardous preparations (e.g. NIOSH Table 1 carcinogens) or very irritating ingredients","Physically separate room, negative pressure, externally vented HEPA, C-PEC"]],
 levelNote:"A documented risk assessment is required for every preparation, considering each ingredient. If unsure, use the higher level. NAPRA and OCP don't assign drugs to levels. Review risk-mitigation procedures in the master formulation record at least every 12 months.",
 bud:{
  napra:{h:"NAPRA Guidance Table 4 — default maximum BUDs with no stability data (the Canadian standard OCP enforces; based on USP <795> as published in USP 39, 2016)",rows:[
   ["Non-aqueous preparations","Not later than the earliest API expiry, or 6 months — whichever is earlier","Controlled room temperature"],
   ["Water-containing oral preparations","14 days","Refrigerator (2–8 °C)"],
   ["Water-containing topical/dermal and mucosal liquids and semi-solids","30 days","Controlled room temperature"]]},
  usp:{h:"USP <795> (revised, official November 1, 2023) — US standard, shown for comparison; not adopted in Ontario until NAPRA's new model documents are approved",rows:[
   ["Aqueous dosage forms, non-preserved (aw ≥ 0.60)","14 days","Refrigerator"],
   ["Aqueous dosage forms, preserved (aw ≥ 0.60)","35 days","Room temperature or refrigerator"],
   ["Non-aqueous dosage forms (aw < 0.60), e.g. ointments, oils","90 days","Room temperature or refrigerator"],
   ["Solid dosage forms (aw < 0.60), e.g. capsules, powders","180 days","Room temperature or refrigerator"]]},
  notes:["Use published, preparation-specific stability data when it exists (and its storage conditions); the defaults apply only when there is none.","Never use the manufacturer's expiry as the BUD of the compound, and never exceed the earliest expiry of any ingredient.","Assign BUDs conservatively; record the BUD on the compounding record and the label.","Temperatures (NAPRA Table 5): refrigerator 2–8 °C; cool 8–15 °C; controlled room temperature 20–25 °C."],
  src:[{t:"NAPRA Guidance Document, non-sterile compounding, pp. 23-24 (Table 4) and Table 5",u:"https://www.napra.ca/wp-content/uploads/2022/09/NAPRA-Mdl-Stnds-Pharmacy-Compounding-Nonsterile-Preparations-Guidance-EN-June-2018-CLAR-Jan-2022.pdf"},{t:"USP General Chapter <795> Pharmaceutical Compounding — Nonsterile Preparations (official Nov 1, 2023) — United States, not Canadian",u:"https://www.usp.org/compounding/general-chapter-795"}]
 },
 formulas:[
  {t:"SickKids (Toronto) Compounding Pharmacy Service — published oral compounding recipes with BUDs",u:"https://www.sickkids.ca/en/care-services/for-health-care-providers/compounding-service/"},
  {t:"Canadian Paediatric Society position statement: Paediatric compounding and formulations",u:"https://cps.ca/en/documents/position/paediatric-compounding-and-formulations"},
  {t:"Health Canada Drug Product Database — check for a marketed liquid, or dormant status",u:"https://health-products.canada.ca/dpd-bdpp/"}],
 practical:[
  "Before compounding an oral liquid: search the DPD for a marketed liquid (including dormant products) and Drug Shortages Canada. Print and file what you find if you will bill ODB.",
  "Choose a formula with published stability data for that exact concentration, vehicle and container (SickKids recipes, peer-reviewed stability studies). The BUD comes from that study, not the default table.",
  "Complete or reuse the risk assessment (level A/B/C), the master formulation record and the compounding record (lot numbers and expiry of every ingredient, quantities, BUD, who prepared and checked).",
  "Label with the BUD, storage (e.g. “Refrigerate. Shake well.”) and any auxiliary labels; counsel the caregiver on measuring with an oral syringe.",
  "For ODB: bill the single solid oral benefit's DIN with quantity = final volume, Unlisted Compound code 3 (internal liquid) or 5 (powder), and actual mixing time only."]
}
};
