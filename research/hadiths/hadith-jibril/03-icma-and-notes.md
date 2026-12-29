# ICMA Analysis & Scholarly Notes: `hadith-jibril` (Folio 03)

- **Sample Completeness Tag:** [Preliminary ICMA: Partial Sample] (Canonical 20-route sample across 10 primary collections tracing 3 authentically mapped Companions ('Umar ibn al-Khattab via Ibn 'Umar, Abu Hurayrah, and Abu Dharr al-Ghifari paired with Abu Hurayrah). Additional Companion reports documented in classical audits (Ibn 'Abbas, Abu 'Amir/Abu Malik al-Ash'ari, Anas ibn Malik, Jarir ibn 'Abdullah al-Bajali, and al-Tirmidhi's chapter parallel from Talhah ibn 'Ubaydullah) are listed transparently below.)
- **Migrated From:** `src/data/hadiths/hadith-jibril.json`, `src/data/narrators-registry.json`, and the initial Folio 03 evidence capture

## 1. Companion Census Evidence
- **Mapped Companions (3):**
  - `COMP_UMAR` ('Umar ibn al-Khattab (via Ibn 'Umar), عمر بن الخطاب (عبر ابن عمر)): tier `sahih`, routes `R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14`
  - `COMP_ABU_HURAYRAH` (Abu Hurayrah, أبو هريرة): tier `sahih`, routes `R15, R16, R17, R18, R19`
  - `COMP_ABU_DHARR` (Abu Dharr al-Ghifari (paired with Abu Hurayrah), أبو ذر الغفاري (مقرونا بأبي هريرة)): tier `sahih`, routes `R20`
- **Remaining Reported Companions (`5`):**
  - Ibn 'Abbas (عبد الله بن عباس): tier `reported`, note: Musnad Ahmad #2924 (5/94; old print 1/319) via Shahr ibn Hawshab. A second route is in al-Bazzar (Musnad 11/111; Kashf al-Astar #24) via 'Asim from Abu Zabyan, not via Shahr; the editors of Musnad Ahmad call that chain good (حسن). Ibn Hajar calls Ahmad's chain good (حسن), Fath al-Bari 1/116.
  - Abu 'Amir / Abu Malik / Ibn 'Amir al-Ash'ari (أبو عامر أو أبو مالك أو ابن عامر الأشعري): tier `reported`, note: Musnad Ahmad #17167 (28/400 to 402; also cited as 4/129 and 4/164) via Shahr ibn Hawshab. The page names the Companion as 'Amir or Abu 'Amir or Abu Malik'; 'Ibn 'Amir' is the form in Ibn Rajab. Ibn Hajar calls the chain good (حسن), Fath al-Bari 1/116, while the editors of the Musnad call it weak. Ibn Rajab (1/97) says that its wording ('we heard the Prophet's reply without seeing the speaker') is refuted by 'Umar's sounder report in Muslim.
  - Anas ibn Malik (أنس بن مالك): tier `reported`, note: al-Bazzar (Musnad #6951, 13/334; Kashf al-Astar #22) and al-Bukhari, Khalq Af'al al-'Ibad (1/57; #191 in the footnote to Ibn Rajab) via al-Dahhak ibn Nibras from Thabit. Al-Bazzar called it rare (غريب) and said of al-Dahhak: there is no harm in him (وليس به بأس). Ibn Ma'in, al-Nasa'i and al-Daraqutni weakened al-Dahhak (Mizan al-I'tidal 2/326), and Ibn Hajar called the chain good (حسن), Fath al-Bari 1/116.
  - Jarir ibn 'Abdullah al-Bajali (جرير بن عبد الله البجلي): tier `reported`, note: Mustakhraj Abi 'Awanah (#11, 1/41 to 43) and al-Ajurri, al-Shari'ah (#380, 2/798) via Khalid ibn Yazid al-Qasri, who was alone in it (Ibn 'Adi 3/428) and whom Ibn 'Adi calls weak (3/433); the editor of Abu 'Awanah quotes Abu Hatim and al-'Uqayli to the same effect. Al-Daraqutni rules that it is a mistake for Abu Hurayrah's report: the correct form (وهو الصحيح) is Isma'il ibn Abi Khalid from Jarir ibn Yazid from Abu Zur'ah from Abu Hurayrah (al-'Ilal 13/457 to 458). Ibn Hajar says that the chain is not fit for the Sahih (Fath al-Bari 1/116); the print there names Khalid al-'Umari, which the editor of Abu 'Awanah calls a misprint for al-Qasri.
  - Talhah ibn 'Ubaydullah (طلحة بن عبيد الله): tier `reported`, note: Mentioned by al-Tirmidhi after #2610 (5/7) in his list of other Companions on this chapter. Ibn Rajab (1/151) speaks of Talhah's Hadith as that of the Bedouin who asked about Islam, not the visit of Jibril. That al-Tirmidhi meant this separate Hadith is an inference of this folio.
- **Wider note:** Three authentically preserved Companions are mapped directly in this 20-route bundle (within the max 5 Companions per pass cap): 'Umar ibn al-Khattab (transmitting through his son 'Abdullah ibn 'Umar in R1 to R12 and R14; note Ibn 'Umar also appears alone without 'Umar in R13, flagged as an omission), Abu Hurayrah (R15 to R19), and Abu Dharr al-Ghifari (jointly paired with Abu Hurayrah in R20). Five additional Companion attributions documented in classical commentaries and Takhrij audits are recorded below without conflating them with the Sahihayn strands. Ibn Hajar explains that al-Bukhari left out 'Umar's version because of a difference among some of its transmitters (Fath al-Bari 1/115).
- **Sources:** al-Tirmidhi #2610 (5/7 to 8); Ibn Rajab, Jami' al-'Ulum wa al-Hikam (1/94 to 97); Mustakhraj Abi 'Awanah (1/41 to 44); Musnad Ahmad #17167 (28/400 to 402); Sunan Abi Dawud #4698 (7/84); Sunan al-Nasa'i #4991 (8/178 to 179); Fath al-Bari (1/115 to 116).

## 2. Deterministic ICMA Metrics
- **Computation Note:** Computed deterministically by `compute_jibril_icma.py` mirroring automated chain analysis normalization (after fixing Arabic punctuation stripping regex `[^\w\u0621-\u064a]+` and hamza normalization `ئ->ي`, `ؤ->و`). automated chain analysis itself could not be invoked inside the local sandbox (`FileNotFoundError`) on 2026-12-21; it was run on 2026-12-23, see below.
- **Common Link Node:** `NAR_YAHYA_YAMAR` (Yahya ibn Ya'mar, d. before 100 AH or after it, 99 used as a stand-in; hub of the 'Umar tree only; 3 direct students: `'Abdullah ibn Buraydah`, `Sulayman ibn Buraydah`, `Sulayman al-Taymi`).
- **13 Counted Full-Matn Routes Bigram Jaccard (excl. abbreviated R2, R4, R11, R14 and uncounted R9, R13, R20; matches live JSON `icma_lens`):** `0.467` intra-branch (n=21) vs. `0.125` cross-branch (n=57).
- **16 Full-Matn Routes Bigram Jaccard (all-20 sample incl. corroborative R9, R13, R20; excl. R2, R4, R11, R14):** `0.466` intra-branch (n=21) vs. `0.125` cross-branch (n=99).
- **All 20 Routes Scores (recomputed on 2026-12-23):** Bigram `intra=0.278 (n=43)` vs. `cross=0.094 (n=147)`; Token `intra=0.411 (n=43)` vs. `cross=0.206 (n=147)`.
- **Companion-Cluster Full-Matn 16 Routes:** Bigram `intra=0.257 (n=60)` vs. `cross=0.113 (n=60)`. The figure 0.110 once given in the JSON for this comparison is the single pair R1 and R17.
- **Structural Horizon:** Dual Independent Early Hubs: secular ICMA mathematically verifies circulation prior to c. 99 AH (Yahya ibn Ya'mar in Basrah/Merv, 'Umar/Ibn 'Umar tree) and independently through Abu Zur'ah ibn 'Amr ibn Jarir (3rd generation, Kufah, Abu Hurayrah/Abu Dharr tree), with peak lower fan-out at Kahmas ibn al-Hasan (d. 149 AH, 5 direct students) and Abu Hayyan al-Taymi (d. 145 AH, 2 direct students). The recorded Common Link, Yahya ibn Ya'mar, is the hub of the 'Umar tree only; the Abu Hurayrah and Abu Dharr tree has its own hub, Abu Zur'ah.
- **Method of the folio:** the measure compares two-word sequences (bigrams) after removing vowel marks and one-letter words. Routes count as one branch when they share one of eight transmitters: Kahmas, Matar, 'Uthman ibn Ghiyath, Sulayman al-Taymi, Sulayman ibn Buraydah, Abu Hayyan, 'Umarah, or Abu Farwah. R2, R4, R11 and R14 are left out of the main figure because their printed text is an excerpt or a reference to another text.
- **Previous figures (2026-12-21):** 0.126 and 0.095 cross-branch, and 0.258 inside the two Companion clusters. They moved by 0.001 because two matns were corrected on 2026-12-23 (R13 and R20). The method did not change.
- **Validation (2026-12-23, automated validation checks):** 0 errors, 0 warnings.
- **Output of the script on the full JSON (2026-12-23, below):** 0.242 intra-branch vs. 0.173 cross-branch (0.175 before the two corrections). With the four excerpts blanked it gives 0.395 vs. 0.203. These figures differ from the folio's because the script compares single words and groups only the 14 'Umar routes, by the three students of Yahya ibn Ya'mar. The 6 routes through Abu Zur'ah are not part of its wording figures.
- **Common Link in the script:** Yahya ibn Ya'mar with 3 direct students, the same as in this folio. He is the hub of the 14 routes of the 'Umar tree only; the other 6 routes meet at Abu Zur'ah, whom the script lists as a Partial Common Link. Its "4 independent Companion branches" counts Ibn 'Umar in R13 beside 'Umar, Abu Hurayrah and Abu Dharr. That is the omission of 'Umar in R13, not a fourth Companion of the census.

### All 13 Branching Nodes (`>= 2` Direct Students)
- `NAR_KAHMAS_HASAN`: 5 students, 9 routes (`NAR_ABDULLAH_YAZID_MUQRI`, `NAR_MUADH_MUADH`, `NAR_NADR_SHUMAIL`, `NAR_WAKI_JARRAH`, `NAR_YAZID_HARUN`)
- `NAR_YAHYA_YAMAR`: 3 students, 14 routes (`NAR_ABDULLAH_BURAYDAH`, `NAR_SULAYMAN_BURAYDAH`, `NAR_SULAYMAN_TAYMI`)
- `NAR_ABDULLAH_BURAYDAH`: 3 students, 12 routes (`NAR_KAHMAS_HASAN`, `NAR_MATAR_WARRAQ`, `NAR_UTHMAN_GHIYATH`)
- `NAR_ABU_ZURAH`: 3 students, 6 routes (`NAR_ABU_FARWAH_HAMDANI`, `NAR_ABU_HAYYAN_TAYMI`, `NAR_UMARAH_QAQA`)
- `NAR_WAKI_JARRAH`: 3 students, 3 routes (`COL_AHMAD`, `NAR_ALI_MUH_TANAFISI`, `NAR_HUSAYN_HURAYTH`)
- `NAR_IBN_ULAYYAH`: 3 students, 3 routes (`NAR_IBN_ABI_SHAYBAH`, `NAR_MUSADDAD`, `NAR_ZUHAYR_HARB`)
- `NAR_JARIR_ABD_HAMID`: 3 students, 3 routes (`NAR_ISHAQ_RAHUYAH`, `NAR_MUH_QUDAMAH_MISSISI`, `NAR_ZUHAYR_HARB`)
- `NAR_ABU_HAYYAN_TAYMI`: 2 students, 4 routes (`NAR_IBN_ULAYYAH`, `NAR_JARIR_ABD_HAMID`)
- `NAR_MUADH_MUADH`: 2 students, 3 routes (`NAR_MUH_MUTHANNA`, `NAR_UBAYDULLAH_MUADH`)
- `NAR_UBAYDULLAH_MUADH`: 2 students, 2 routes (`COL_ABU_DAWUD`, `COL_MUSLIM`)
- `NAR_ISHAQ_RAHUYAH`: 2 students, 2 routes (`COL_BUKHARI`, `COL_NASAI`)
- `NAR_YAHYA_QATTAN`: 2 students, 2 routes (`COL_AHMAD`, `NAR_MUSADDAD`)
- `NAR_MUSADDAD`: 2 students, 2 routes (`COL_ABU_DAWUD`, `COL_BUKHARI`)

### Structural Findings
- Two independent Companion super-clusters: unlike single-stem reports such as Folio 02, the Hadith of Jibril splits immediately from the Prophet ﷺ into two geographically distinct transmission trees: Basrah/Merv ('Umar -> Ibn 'Umar -> Yahya ibn Ya'mar, 14 routes) and Kufah (Abu Hurayrah / Abu Dharr -> Abu Zur'ah, 6 routes).
- Three-tier branching inside the 'Umar cluster: Yahya ibn Ya'mar (3 direct students: 'Abdullah ibn Buraydah, Sulayman ibn Buraydah, Sulayman al-Taymi) -> 'Abdullah ibn Buraydah (3 direct students: Kahmas, Matar al-Warraq, 'Uthman ibn Ghiyath) -> Kahmas ibn al-Hasan (5 direct students: Mu'adh ibn Mu'adh, Waki', Yazid ibn Harun, al-Nadr ibn Shumayl, 'Abdullah ibn Yazid al-Muqri').
- Clear branching inside the Abu Hurayrah / Abu Dharr cluster: Abu Zur'ah fans into 3 direct students (Abu Hayyan al-Taymi, 'Umarah ibn al-Qa'qa', and Abu Farwah al-Hamdani), with Abu Hayyan fanning into Ibn 'Ulayyah (Bukhari #50, Muslim #9, Ibn Majah #64) and Jarir ibn 'Abd al-Hamid (Bukhari #4777).
- Strong wording-to-branch correlation: across the 13 counted full-matn routes (excl. abbreviated R2, R4, R11, R14 and uncounted R9, R13, R20; matching the live JSON), intra-branch bigram Jaccard averages 0.467 versus 0.125 cross-branch (3.7x higher inside the same transmitter branch); including the 3 uncounted routes (16 full-matn routes total), it reads 0.466 versus 0.125. Across the 17 counted routes including excerpts, intra-branch is 0.279 vs. 0.087 (all 20 routes: 0.278 vs. 0.094). Method: the measure compares two-word sequences (bigrams) after removing vowel marks and one-letter words. Routes count as one branch when they share one of eight transmitters: Kahmas, Matar, 'Uthman ibn Ghiyath, Sulayman al-Taymi, Sulayman ibn Buraydah, Abu Hayyan, 'Umarah, or Abu Farwah.
- Distinct Companion-level wording fingerprints: 'Umar/Yahya ibn Ya'mar consistently opens with the traveler description ('intensely white clothing, intensely black hair') and closes with ('he came to you to teach you your religion' after three days or a long while); Abu Hurayrah/Abu Zur'ah consistently opens with ('sitting visible to the people') and quotes Surah Luqman 31:34 verbatim.
- Zero chronological impossibilities across all 20 chains: every recorded teacher-student death gap falls between 6 and 69 years, with zero reversed dates and zero gaps exceeding 105 years. The year used for Yahya ibn Ya'mar (99 AH) is approximate, so the gaps that involve him are approximate too.

### Mandatory Limits & Sample Disclosures
- Preliminary partial sample (20 routes across 10 collections): this bundle excludes several parallel witnesses preserved in Ibn Mandah's Kitab al-Iman (#1 to #14), Sahih Ibn Hibban (#159, #168, #173), al-Ajurri's al-Shari'ah, al-Lalaka'i, and additional Mustakhraj Abi 'Awanah routes; adding them would widen the lower fan-out without removing either early hub.
- Unrecorded exact death dates: several pivotal transmitters ('Uthman ibn Ghiyath, 'Alqamah ibn Marthad, Abu Zur'ah, 'Umarah ibn al-Qa'qa', and Abu Farwah) lack exact death years in Taqrib al-Tahdhib; they are left null rather than guessed, limiting sub-decade date resolution inside the Kufan cluster. For 'Alqamah, al-Dhahabi and Ibn Qani' report 120 AH outside the Taqrib; it is noted but not used in the figures.
- Upper-stem ceiling above the two early hubs: secular ICMA cannot mathematically observe the private moments between the Prophet ﷺ, 'Umar, Ibn 'Umar, Abu Hurayrah, and Abu Dharr prior to Yahya ibn Ya'mar (d. c. 99 AH) and Abu Zur'ah; it can establish independent first-century transmission of a shared core event, yet hits an epistemological limit on angelic appearance (methodological naturalism cannot verify or falsify the angel Jibril).

## 3. Scholarly Critiques, Collisions & Verification Notes
- **Concealed transmission (`التدليس`) edge in R13 (*Musnad Ahmad* `#374`, `25794?page=415`):** `NAR_SUFYAN_THAWRI` narrates via `'an` from `NAR_ALQAMAH_MARTHAD`; resolved by explicit audition (`حدثنا علقمة بن مرثد`) in *Sunan Abi Dawud* `#4697` (`117359?page=3972`).
- **`Muhammad ibn Qudamah` name collision caught:** the automated lookup returned weak Baghdadi `#6234` (`محمد بن قدامة الجوهري`, `فيه لين`, d. 237 AH) instead of trustworthy Missisi `#6233` (`محمد بن قدامة بن أعين المصيصي`, `ثقة`, d. ca. 250 AH, siglum `د س`) used in *Sunan al-Nasa'i* `#4991` (R20).
- **`'Abdullah ibn Yazid al-Muqri'` disambiguated:** `#3715` (al-Makki, d. 213 AH, spelled `المقرىء` with hamza on ya' in *Taqrib*), NOT `#3713` (al-Makhzumi al-Madani al-A'war, d. 148 AH).
- **`Ibn Buraydah` disambiguation rule:** the Taqrib (1/687, `8609?page=612`) reports it from al-Bazzar. His own text: «علقمة بن مرثد إنما يحدث عن سليمان بن بريدة» (Musnad al-Bazzar 9/311, `12981/4221`). He says the same of Muharib ibn Dithar and Muhammad ibn Juhadah, and holds that al-A'mash's unnamed Ibn Buraydah is Sulayman too. The rest narrate from 'Abdullah, «إلا رجل سمي سليمان» (Musnad al-Bazzar 9/311, `12981/4221`). In R13 the page names Sulayman anyway. Ahmad agrees on 'Alqamah: «لم يسمع من عبد الله بن بريدة إنما يحدث عن أخيه سليمان» (Jami' al-Tahsil 1/240, `25864/718`).
- **`Sahih Ibn Khuzaymah #2504` (R14):** Ambiguous `حسين بن الحسن` line on `121382?page=1194` was bypassed in favor of the adjacent verified `معاذ بن معاذ` transmission on `121382?page=1195`. The matn shown in R14 is nevertheless that of the first line; see `### Open Tags Settled`.
- **Edition numbering offset:** *Sahih al-Bukhari* al-Bugha edition (`735?page=7120`) prints `#4499` instead of standard `#4777`.
- **Truncated passages of R2, R6, R9, R10 and R15:** settled on 2026-12-23. The full chains stand under `### Open Tags Settled`.

## Narrator Check (2026-12-23)

Narrator evidence pass (2026-12-23). The research step added sources only. The registry and the folio JSON were then updated as listed under `### Changes Made`. No chain, slug, headline year or working grade changed.

| Book | Found | Searched, no entry | Unsure |
| :--- | ---: | ---: | ---: |
| Tahdhib al-Kamal (`3722`) | 22 | 1 | 0 |
| Mizan al-I'tidal (`1692`) | 12 | 10 | 0 |
| Taqrib al-Tahdhib (`8609`) | 0 | 1 | 0 |

Scope: 23 of the folio's 51 IDs had a gap, 46 pairs in all: 34 found, 12 searched and absent, 0 unsure. Absent in the Mizan: `NAR_ABDULLAH_YAZID_MUQRI`, `NAR_HUSAYN_HURAYTH`, `NAR_MUSADDAD`, `NAR_YUNUS_MUH_MUADDIB`, `NAR_IBN_MUNADI`, `NAR_ISMAIL_SAFFAR`, `NAR_ALQAMAH_MARTHAD`, `NAR_ABU_ZURAH`, `NAR_ZUHAYR_HARB`, `NAR_UMARAH_QAQA`. Absent in Tahdhib al-Kamal and the Taqrib: `NAR_ISMAIL_SAFFAR`, who lived after the scope of both books. A second pass read the open tags of the folio, the matns and chains of all 20 routes, and the claims of the JSON on their primary pages. Every quote in guillemets that has a citation in this file was checked by script against the cited page.

### New Defect Notes

These notes concern this Hadith itself. The criticisms of the men are in the FOR Q list below; except for Ibn Mandah on Matar, none of them names this Hadith.

- **R13, the ending is not connected.** After the visitor leaves, Ahmad #374 reads «قال سفيان: فبلغني أن رسول الله ﷺ قال: " التمسوه "» (Musnad Ahmad 1/440, `25794/416`). The search for the visitor and the naming of Jibril are therefore an unconnected report (بلاغ) of Sufyan in this route. The folio had a plain (فقال) there, which made the ending look connected. Sufyan also marks a doubt inside the answer on Iman: «قال سفيان: أراه قال: خيره وشره» (Musnad Ahmad 1/440, `25794/416`). Other routes give the naming of Jibril with connected chains, such as Muslim #8(1).
- **R13, 'Umar is missing.** Al-Tirmidhi speaks in general and names no route: «والصحيح هو ابن عمر، عن عمر عن النبي» (Jami' al-Tirmidhi 5/6, `1435/4479`). Ibn Hajar names the man who differed: «وقد خالفهم سليمان بن بريدة أخو عبد الله» (Fath al-Bari 1/116, `1673/602`), and adds «فجعله من مسند ابن عمر لا من روايته، عن أبيه» (Fath al-Bari 1/116, `1673/602`). Al-Mizzi: «المحفوظ حديث عبد الله بن بريدة عن يحيى بن يعمر عن ابن عمر عن عمر» (Tuhfat al-Ashraf 5/444, `11385/10259`). Two more versions are from Ibn 'Umar alone: «من طريق عطاء الخراساني، عن يحيى بن يعمر» (Fath al-Bari 1/116, `1673/602`), and «من طريق عطاء بن أبي رباح، عن عبد الله بن عمر أخرجه الطبراني» (Fath al-Bari 1/116, `1673/602`).
- **R12, the added clauses.** Ibn Hibban: «تفرد سليمان التيمي بقوله: "خذوا عنه" وبقوله: "تعتمر وتغتسل وتتم الوضوء» (Sahih Ibn Hibban 1/399, `1729/337`). He gives no ruling on the chain there; he only placed the Hadith in his Sahih. Al-Daraqutni does rule: «إسناد ثابت صحيح. أخرجه مسلم بهذا الإسناد» (Sunan al-Daraqutni 3/341, `9771/2622`). Muslim #8(4) gives the chain without a text, so the clauses cannot be ascribed to him. Ibn Mandah on Yunus: «هكذا حدث به يونس بن محمد المؤدب، عن المعتمر بلفظين مختلفين» (al-Iman 1/146, `13005/22`). The clauses do not rest on Yunus alone: «فرواه يوسف بن واضح الهاشمي البصري وغيره، عن المعتمر بن سليمان» (al-Iman 1/146, `13005/22`).
- **R20, the words on Dihyah.** Ibn Hajar: «فإن قوله نزل في صورة دحية الكلبي وهم» (Fath al-Bari 1/125, `1673/611`). His second proof is the wording of Muhammad ibn Nasr by the same route: «فإنه جبريل جاء ليعلمكم دينكم حسب. وهذه الرواية هي المحفوظة» (Fath al-Bari 1/125, `1673/611`).
- **R20, Abu Zur'ah from Abu Dharr.** Al-Mizzi: «وأبي ذر الغفاري (عخ د س) يقال: مرسل» (33/323, `3722/17995`). He does not name who said it. Al-'Ala'i repeats it in firmer words: «وفي التهذيب أن حديثه عن عمر وأبي ذر ﵄ مرسل» (Jami' al-Tahsil 1/224, `25864/631`). The Abu Hurayrah half of R20 stands, since al-Waqidi says of Abu Zur'ah «وكان انقطاعه إلى أبي هريرة» (33/324, `3722/17996`).
- **R9, the version of Matar.** Ibn Mandah: «وهذا خلاف حديث كهمس واختلف أصحاب حماد عليه في اللفظ» (al-Iman 1/141, `13005/17`), and «وتركه أولى وإن كان مطر محله الصدق» (al-Iman 1/141, `13005/17`). R9 has the five hidden matters inside 'Umar's report and ends without naming Jibril. The folio had called Matar a strong corroborator; that is withdrawn. The core of the Hadith does not depend on him, because Kahmas and 'Uthman ibn Ghiyath have it from the same teacher.
- **R10 and R11, Humayd beside Yahya.** The page of R10 names two transmitters: «عن يحيى بن يعمر، وحميد بن عبد الرحمن الحميري، قالا» (Musnad Ahmad 1/315, `25794/291`). Ibn Hajar: «زاد فيه حميدا، وحميد له في الرواية المشهورة ذكر لا رواية» (Fath al-Bari 1/116, `1673/602`). The folio's chains show Yahya only, and the notes now say so.
- **Jarir's version (census, not a route).** Al-Daraqutni reports that Khalid ibn Yazid al-Qasri has it «عن إسماعيل بن أبي خالد، عن قيس، عن جرير» ('Ilal 13/457, `9082/5414`). Three others have «عن إسماعيل، عن جرير بن يزيد، عن أبي زرعة، عن أبي هريرة، وهوالصحيح» ('Ilal 13/458, `9082/5415`). So he rules for Abu Hurayrah's report, and Jarir ibn Yazid is a further student of Abu Zur'ah that this folio does not map.
- **Why al-Bukhari left out 'Umar's version.** Ibn Hajar: «وإنما لم يخرجه البخاري لاختلاف فيه على بعض رواته» (Fath al-Bari 1/115, `1673/601`).

### Changes Made

Made in `narrators-registry.json` and this folio's JSON. 40 of the folio's 51 registry records changed.

- **Death years, alternatives added (headline years stay):**
  - `NAR_YAHYA_YAMAR`: 89 added beside 100 and 129. The note now says that 99 only stands in for "before 100". Sources are in the FOR Q list.
  - `NAR_ABDULLAH_YAZID_MUQRI`: 212, beside 213, now disputed. Al-Bukhari, as al-Mizzi quotes him: «سنة اثنتي عشرة» (16/323, `3722/8317`), or 213.
  - `NAR_NADR_SHUMAIL`: 203, beside 204, now disputed. Al-Tirmidhi: «مات سنة ثلاث ومئتين» (29/384, `3722/15956`).
  - `NAR_YUNUS_MUH_MUADDIB`: 208, beside 207, now disputed. Khalifah and others: «مات سنة ثمان ومئتين» (32/543, `3722/17658`).
  - `NAR_MUH_MUTHANNA`: 250 and 251, beside 252, now disputed: «ويقال: سنة إحدى وخمسين، ويقال: سنة خمسين» (26/365, `3722/14114`).
  - `NAR_SULAYMAN_TAYMI`: 144, beside 143, now disputed. Khalifah: «مات سنة ثلاث أو أربع وأربعين ومائة» (Tabaqat 1/376, `8682/364`).
  - `NAR_ABU_HAYYAN_TAYMI`: 143, beside 145, now disputed. Khalifah: «ويقال: سنة ثلاث وأربعين ومائة» (Tabaqat 1/283, `8682/272`).
  - `NAR_ALQAMAH_MARTHAD`: 120 as an alternative; the headline stays unrecorded.
  - `NAR_ABDULLAH_BURAYDAH`, note only: Ibn Hibban gives 115 to him and 105 to his twin.
- **References and critics:** Tahdhib al-Kamal and Mizan references of the 23 narrators where an entry exists, and references missing on reused records. Verdicts of the critics for 22 of the 23, praise and criticism (`COMP_ABU_DHARR` has references only). The disagreement of the critics is now shown for `NAR_MATAR_WARRAQ`; his working grade stays with the Taqrib.
- **`NAR_ISMAIL_SAFFAR`:** the verdict was a title (مسند العراق الإمام النحوي). It is now al-Daraqutni's word (ثقة), and the title moved to the notes.
- **Flags:** `NAR_SULAYMAN_TAYMI` has the tadlis flag, with its limits. Doctrinal notes, as rijal notes only: `NAR_UTHMAN_GHIYATH`, `NAR_ALQAMAH_MARTHAD`, `NAR_WAKI_JARRAH`. The tadlis note of `NAR_SUFYAN_THAWRI` now names both Hadiths.
- **Notes that described another folio:** the four Sunan, Ibn Khuzaymah, al-Daraqutni, Ahmad, 'Umar, Yazid, Hammad, Sufyan and Ibn al-Muthanna described other folios. In the registry the Hadith is now named; in the JSON the notes speak of this folio.
- **Folio JSON, routes:** the matn of R13 (Sufyan's words restored) and of R20 (البساط for السماط); the terms of R7 (أن), R10 (no term on the page between Yahya al-Qattan and 'Uthman) and R11 (the two links to 'Umar and the Prophet ﷺ rest on the previous entry); the notes of R3, R4, R8 to R14, R16 and R20.
- **Folio JSON, defects and census:** nine hidden defects, three of them new (the ending of R13, Abu Zur'ah from Abu Dharr, Humayd beside Yahya); the five census hints and the source line rewritten from primary pages; counts and tiers unchanged.
- **Folio JSON, figures:** 0.126 to 0.125 and 0.095 to 0.094, with the method named; the average of the two Companion families given as 0.113; the smallest death gap 6 years, not 5; Yahya ibn Ya'mar described as the hub of the 'Umar tree only.

### Open Tags Settled

`01` was not edited. Where it differs from this list, this list stands: its page 297 for R2, the terms of R7, R10 and R11, and the matns of R13 and R20.

- **R2, Ahmad #191, full chain:** «حدثنا وكيع، حدثنا كهمس، عن ابن بريدة، عن يحيى بن يعمر، عن ابن عمر: عن عمر» (Musnad Ahmad 1/322, `25794/298`). The Hadith stands on `25794/298` to `299`, not on 297.
- **R6, al-Tirmidhi #2610, full chain:** «حدثنا أبو عمار الحسين بن حريث الخزاعي قال: أخبرنا وكيع، عن كهمس بن الحسن، عن عبد الله بن بريدة، عن يحيى بن يعمر» (Jami' al-Tirmidhi 5/6, `1435/4479`). After the story of Ma'bad, Ibn 'Umar says «قال عمر بن الخطاب» (Jami' al-Tirmidhi 5/6, `1435/4479`).
- **R9, al-Tayalisi #21, full chain:** «حدثنا حماد بن زيد ، عن مطر الوراق ، عن عبد الله بن بريدة الأسلمي ، عن يحيى بن يعمر ، عن ابن عمر ، قال: حدثني عمر بن الخطاب» (Musnad al-Tayalisi 1/24, `1456/23`).
- **R10, Ahmad #184, full chain:** «قرأت على يحيى بن سعيد: عثمان بن غياث، قال: حدثني» (Musnad Ahmad 1/314, `25794/290`), then «عبد الله بن بريدة، عن يحيى بن يعمر، وحميد بن عبد الرحمن الحميري، قالا: لقينا عبد الله بن عمر» (Musnad Ahmad 1/315, `25794/291`), and «أخبرني عمر بن الخطاب» (Musnad Ahmad 1/315, `25794/291`). Muslim #8(3) has the hearing that R10 leaves unstated: «حدثنا يحيى بن سعيد القطان. حدثنا عثمان بن غياث» (Sahih Muslim 1/38, `1727/64`).
- **R15, al-Bukhari #50, full chain:** «حدثنا مسدد قال: حدثنا إسماعيل بن إبراهيم، أخبرنا أبو حيان التيمي، عن أبي زرعة، عن أبي هريرة» (Sahih al-Bukhari 1/27, `735/100`).
- **R14, whose wording is it?** For Mu'adh the page says only «حدثنا كهمس بهذا الحديث نحوه» (Sahih Ibn Khuzaymah 2/1200, `121382/1195`). The matn shown is that of the first chain, «ثنا حسين بن الحسن، حدثنا كهمس بن الحسن» (Sahih Ibn Khuzaymah 2/1199, `121382/1194`).
- **R16, who is Ishaq?** Al-'Ayni: «وإسحاق هو ابن إبراهيم وهو المعروف بابن راهويه» ('Umdat al-Qari 19/113, `5756/5687`).
- **R13, hearing of Sufyan from 'Alqamah:** confirmed in Abu Dawud #4697: «عن سفيان، حدثنا علقمة ابن مرثد» (Sunan Abi Dawud 7/83, `117359/3972`).
- **R1 to R14, hearing of Yahya from Ibn 'Umar:** al-Bukhari: «سمع ابن عباس وعبد الله بن عمر» (al-Tarikh al-Kabir 8/312, `956/3539`).
- **R12, hearing of al-Taymi from Yahya:** no explicit statement was found. Al-Mizzi lists him with the mark of Muslim (see the table), and al-'Ala'i does not name Yahya among those he did not hear (Jami' al-Tahsil 1/188, `25864/442`).
- **R9, R10 and R11, hearing from Ibn Buraydah:** no critic's statement was found for 'Uthman ibn Ghiyath or for Matar. 'Uthman states it himself in R10 and R11 (حدثني). For Matar, al-'Ala'i records no break from Ibn Buraydah (Jami' al-Tahsil 1/281, `25864/955`).

### Links in al-Mizzi

Every link of the 20 routes below the Prophet ﷺ, 62 in all, in the teacher and student lists of Tahdhib al-Kamal. The letters are al-Mizzi's book marks: (خ) al-Bukhari, (م) Muslim, (ت) al-Tirmidhi, (س) al-Nasa'i, (د) Abu Dawud, (ق) Ibn Majah, (ع) all six, (٤) the four Sunan, (عخ) al-Bukhari's Khalq Af'al al-'Ibad. A listing shows that one narrates from the other, not that he heard this Hadith. The second listing, where there is one, is from the entry of the other man.

| Routes | Link | Listing |
| :--- | :--- | :--- |
| R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R14 | `COMP_IBN_UMAR` from `COMP_UMAR` | «وأبيه عمر بن الخطاب (ع)» (15/333, `3722/7818`); «وابنه عبد الله عمر بن الخطاب (ع)» (21/319, `3722/10967`) |
| R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14 | `NAR_YAHYA_YAMAR` from `COMP_IBN_UMAR` | «وعبد الله بن عمر بن الخطاب (م ٤)» (32/53, `3722/17168`); «ويحيى بن يعمر (م ٤)» (15/338, `3722/7823`) |
| R1, R2, R3, R4, R5, R6, R7, R8, R9, R10, R11, R14 | `NAR_ABDULLAH_BURAYDAH` from `NAR_YAHYA_YAMAR` | «ويحيى بن يعمر (ع)» (14/329, `3722/7258`); «وعبد الله بن بريدة (ع)» (32/54, `3722/17169`) |
| R1, R2, R3, R4, R5, R6, R7, R8, R14 | `NAR_KAHMAS_HASAN` from `NAR_ABDULLAH_BURAYDAH` | «وعبد الله بن بريدة (ع)» (24/233, `3722/12746`); «وكهمس بن الحسن (ع)» (14/330, `3722/7259`) |
| R1, R5, R14 | `NAR_MUADH_MUADH` from `NAR_KAHMAS_HASAN` | «وكهمس بن الحسن (م د ت)» (28/133, `3722/15109`); «ومعاذ بن معاذ العنبري (م د ت)» (24/233, `3722/12746`) |
| R1, R5 | `NAR_UBAYDULLAH_MUADH` from `NAR_MUADH_MUADH` | «وأبيه معاذ بن معاذ العنبري (خ م د س)» (19/158, `3722/9733`); «وابنه عبيد الله بن معاذ بن معاذ العنبري (خ م د س)» (28/133, `3722/15109`) |
| R1 | `COL_MUSLIM` from `NAR_UBAYDULLAH_MUADH` | «روى عنه: مسلم» (19/158, `3722/9733`) |
| R2, R6, R8 | `NAR_WAKI_JARRAH` from `NAR_KAHMAS_HASAN` | «وكهمس بن الحسن (م ت س ق)» (30/466, `3722/16533`); «ووكيع بن الجراح (خ م ت س ق)» (24/233, `3722/12746`) |
| R2 | `COL_AHMAD` from `NAR_WAKI_JARRAH` | «وأحمد بن حنبل» (30/467, `3722/16534`); «ووكيع بن الجراح (د س)» (1/439, `3722/398`) |
| R3 | `NAR_YAZID_HARUN` from `NAR_KAHMAS_HASAN` | «وكهمس بن الحسن (خ د س)» (32/263, `3722/17378`); «ويزيد بن هارون (خ د س)» (24/233, `3722/12746`) |
| R3 | `COL_AHMAD` from `NAR_YAZID_HARUN` | «وأحمد بن حنبل (د)» (32/264, `3722/17379`); «ويزيد بن هارون (د)» (1/440, `3722/399`) |
| R4 | `NAR_ABDULLAH_YAZID_MUQRI` from `NAR_KAHMAS_HASAN` | «وكهمس بن الحسن (خ)» (16/321, `3722/8315`); «وعبد الله بن يزيد المقرئ (خ)» (24/233, `3722/12746`) |
| R4 | `COL_AHMAD` from `NAR_ABDULLAH_YAZID_MUQRI` | «وأحمد بن حنبل (د)» (16/321, `3722/8315`) |
| R5 | `COL_ABU_DAWUD` from `NAR_UBAYDULLAH_MUADH` | «وأبو داود» (19/158, `3722/9733`) |
| R6 | `NAR_HUSAYN_HURAYTH` from `NAR_WAKI_JARRAH` | «ووكيع بن الجراح (ت س)» (6/360, `3722/3025`); «وأبو عمار الحسين بن حريث المروزي (ت)» (30/468, `3722/16535`) |
| R6 | `COL_TIRMIDHI` from `NAR_HUSAYN_HURAYTH` | «روى عنه: الجماعة سوى ابن ماجه» (6/360, `3722/3025`) |
| R7 | `NAR_NADR_SHUMAIL` from `NAR_KAHMAS_HASAN` | «وكهمس بن الحسن (س)» (29/381, `3722/15953`); «والنضر بن شميل (س)» (24/233, `3722/12746`) |
| R7 | `NAR_ISHAQ_RAHUYAH` from `NAR_NADR_SHUMAIL` | «والنضر بن شميل المازني (خ م س)» (2/375, `3722/857`); «وإسحاق بن راهويه (خ م س)» (29/381, `3722/15953`) |
| R7 | `COL_NASAI` from `NAR_ISHAQ_RAHUYAH` | «روى عنه: الجماعة سوى ابن ماجه» (2/376, `3722/858`) |
| R8 | `NAR_ALI_MUH_TANAFISI` from `NAR_WAKI_JARRAH` | «ووكيع بن الجراح (ق)» (21/121, `3722/10769`); «وعلي بن محمد الطنافسي (ق)» (30/469, `3722/16536`) |
| R8 | `COL_IBN_MAJAH` from `NAR_ALI_MUH_TANAFISI` | «روى عنه: ابن ماجه» (21/121, `3722/10769`) |
| R9 | `NAR_MATAR_WARRAQ` from `NAR_ABDULLAH_BURAYDAH` | «وعبد الله بن بريدة (عخ م)» (28/52, `3722/15028`); «ومطر الوراق (عخ م)» (14/330, `3722/7259`) |
| R9 | `NAR_HAMMAD_ZAYD` from `NAR_MATAR_WARRAQ` | «ومطر الوراق (عخ م ت)» (7/242, `3722/3465`); «وحماد بن زيد (عخ م ت)» (28/52, `3722/15028`) |
| R9 | `COL_TAYALISI` from `NAR_HAMMAD_ZAYD` | «وحماد بن زيد» (11/402, `3722/5723`) |
| R10, R11 | `NAR_UTHMAN_GHIYATH` from `NAR_ABDULLAH_BURAYDAH` | «وعبد الله بن بريدة (م د)» (19/473, `3722/10048`); «وعثمان بن غياث (م د)» (14/330, `3722/7259`) |
| R10, R11 | `NAR_YAHYA_QATTAN` from `NAR_UTHMAN_GHIYATH` | «وعثمان بن غياث (خ م د س)» (31/331, `3722/16880`); «ويحيى بن سعيد القطان (خ م د س)» (19/473, `3722/10048`) |
| R10 | `COL_AHMAD` from `NAR_YAHYA_QATTAN` | «وأحمد بن حنبل (م د س)» (31/332, `3722/16881`); «ويحيى بن سعيد القطان (م دس)» (1/440, `3722/399`) |
| R11 | `NAR_MUSADDAD` from `NAR_YAHYA_QATTAN` | «ويحيى بن سعيد القطان (خ د)» (27/445, `3722/14835`); «ومسدد بن مسرهد (خ د)» (31/334, `3722/16883`) |
| R11 | `COL_ABU_DAWUD` from `NAR_MUSADDAD` | «وأبو داود» (27/445, `3722/14835`) |
| R12 | `NAR_SULAYMAN_TAYMI` from `NAR_YAHYA_YAMAR` | «ويحيى بن يعمر (م)» (12/6, `3722/5780`); «وسليمان التيمي (م)» (32/54, `3722/17169`) |
| R12 | `NAR_MUTAMIR_SULAYMAN` from `NAR_SULAYMAN_TAYMI` | «وأبيه سليمان بن طرخان التيمي (ع)» (28/251, `3722/15227`); «وابنه معتمر بن سليمان (ع)» (12/7, `3722/5781`) |
| R12 | `NAR_YUNUS_MUH_MUADDIB` from `NAR_MUTAMIR_SULAYMAN` | «ومعتمر بن سليمان (م)» (32/541, `3722/17656`); «ويونس بن محمد المؤدب (م)» (28/253, `3722/15229`) |
| R12 | `NAR_IBN_MUNADI` from `NAR_YUNUS_MUH_MUADDIB` | «ويونس بن محمد المؤدب» (26/51, `3722/13800`); «ومحمد بن عبيد الله بن المنادي» (32/542, `3722/17657`) |
| R12 | `NAR_ISMAIL_SAFFAR` from `NAR_IBN_MUNADI` | «وإسماعيل بن محمد الصفار» (26/51, `3722/13800`) |
| R12 | `COL_DARAQUTNI` from `NAR_ISMAIL_SAFFAR` | «روى عنه محمد بن المظفر والدارقطني» (Tarikh Baghdad 7/301, `736/3833`) |
| R13 | `NAR_SULAYMAN_BURAYDAH` from `NAR_YAHYA_YAMAR` | «ويحيى بن يعمر (د)» (11/370, `3722/5691`); «وسليمان بن بريدة (د)» (32/54, `3722/17169`) |
| R13 | `NAR_ALQAMAH_MARTHAD` from `NAR_SULAYMAN_BURAYDAH` | «وسليمان بن بريدة (م ٤)» (20/309, `3722/10440`); «وعلقمة بن مرثد (م ع)» (11/370, `3722/5691`) |
| R13 | `NAR_SUFYAN_THAWRI` from `NAR_ALQAMAH_MARTHAD` | «وعلقمة بن مرثد (ع)» (11/159, `3722/5480`); «وسفيان الثوري (ع)» (20/310, `3722/10441`) |
| R13 | `NAR_ABU_NUAYM` from `NAR_SUFYAN_THAWRI` | «وسفيان الثوري (خ م ت س)» (23/199, `3722/12087`); «وأبو نعيم الفضل بن دكين (خ م ت س)» (11/163, `3722/5484`) |
| R13 | `COL_AHMAD` from `NAR_ABU_NUAYM` | «وأبي نعيم الفضل بن دكين» (1/439, `3722/398`) |
| R14 | `NAR_MUH_MUTHANNA` from `NAR_MUADH_MUADH` | «ومعاذ بن معاذ (خ م د س)» (26/361, `3722/14110`); «وأبو موسى محمد بن المثنى (خ م د س)» (28/134, `3722/15110`) |
| R14 | `COL_IBN_KHUZAYMAH` from `NAR_MUH_MUTHANNA` | «ومحمد بن إسحاق بن خزيمة» (26/362, `3722/14111`) |
| R15, R16, R17, R18, R19 | `NAR_ABU_ZURAH` from `COMP_ABU_HURAYRAH` | «وأبي هريرة (ع)» (33/323, `3722/17995`); «وأبو زرعة ابن عمرو بن جرير (ع)» (34/375, `3722/18492`) |
| R15, R16, R17, R18 | `NAR_ABU_HAYYAN_TAYMI` from `NAR_ABU_ZURAH` | «وأبي زرعة بن عمرو بن جرير (ع)» (31/323, `3722/16872`); «وأبو حيان التيمي (ع)» (33/324, `3722/17996`) |
| R15, R17, R18 | `NAR_IBN_ULAYYAH` from `NAR_ABU_HAYYAN_TAYMI` | «وأبي حيان يحيى بن سعيد بن حيان التيمي (خ م د س ق)» (3/25, `3722/1040`); «وإسماعيل بن علية» (31/323, `3722/16872`) |
| R15 | `NAR_MUSADDAD` from `NAR_IBN_ULAYYAH` | «روى عن: إسماعيل بن علية (خ د)» (27/444, `3722/14834`); «ومسدد ابن مسرهد (خ د)» (3/27, `3722/1042`) |
| R15 | `COL_BUKHARI` from `NAR_MUSADDAD` | «روى عنه: البخاري» (27/445, `3722/14835`) |
| R16 | `NAR_JARIR_ABD_HAMID` from `NAR_ABU_HAYYAN_TAYMI` | «وأبي حيان التيمي (م)» (4/542, `3722/2056`); «وجرير بن عبد الحميد (م)» (31/324, `3722/16873`) |
| R16 | `NAR_ISHAQ_RAHUYAH` from `NAR_JARIR_ABD_HAMID` | «وجرير بن عبد الحميد الرازي (خ م ت س)» (2/373, `3722/855`); «وإسحاق بن راهويه (خ م ت س)» (4/542, `3722/2056`) |
| R16 | `COL_BUKHARI` from `NAR_ISHAQ_RAHUYAH` | «روى عنه: الجماعة سوى ابن ماجه» (2/376, `3722/858`) |
| R17 | `NAR_ZUHAYR_HARB` from `NAR_IBN_ULAYYAH` | «وإسماعيل بن علية (م)» (9/402, `3722/4643`); «وأبو خيثمة زهير بن حرب (م)» (3/26, `3722/1041`) |
| R17, R19 | `COL_MUSLIM` from `NAR_ZUHAYR_HARB` | «روى عنه: البخاري، ومسلم» (9/404, `3722/4645`) |
| R18 | `NAR_IBN_ABI_SHAYBAH` from `NAR_IBN_ULAYYAH` | «وإسماعيل بن علية (م د ق)» (16/35, `3722/8029`); «وأبو بكر عبد الله بن محمد بن أبي شيبة (م د ق)» (3/26, `3722/1041`) |
| R18 | `COL_IBN_MAJAH` from `NAR_IBN_ABI_SHAYBAH` | «روى عنه: البخاري، ومسلم، وأبو داود، وابن ماجه» (16/37, `3722/8031`) |
| R19 | `NAR_UMARAH_QAQA` from `NAR_ABU_ZURAH` | «وأبي زرعة بن عمرو بن جرير (ع)» (21/262, `3722/10910`); «وعمارة بن القعقاع» (33/323, `3722/17995`) |
| R19 | `NAR_JARIR_ABD_HAMID` from `NAR_UMARAH_QAQA` | «روى عنه: جرير بن عبد الحميد الضبي (خ م س)» (21/262, `3722/10910`); «وعمارة بن القعقاع بن شبرمة الضبي» (4/542, `3722/2056`) |
| R19 | `NAR_ZUHAYR_HARB` from `NAR_JARIR_ABD_HAMID` | «وجرير بن عبد الحميد (خ م د)» (9/402, `3722/4643`); «وأبو خيثمة زهير بن حرب» (4/542, `3722/2056`) |
| R20 | `NAR_ABU_ZURAH` from `COMP_ABU_DHARR` | «وأبي ذر الغفاري (عخ د س) يقال: مرسل» (33/323, `3722/17995`); «وأبو زرعة بن عمرو بن جرير (عخ د س)» (33/296, `3722/17968`) |
| R20 | `NAR_ABU_FARWAH_HAMDANI` from `NAR_ABU_ZURAH` | «وأبي زرعة بن عمرو بن جرير (عخ د س)» (20/7, `3722/10138`); «وأبو فروة الهمداني (عخ د س)» (33/324, `3722/17996`) |
| R20 | `NAR_JARIR_ABD_HAMID` from `NAR_ABU_FARWAH_HAMDANI` | «وأبي فروة الهمداني (عخ م د س)» (4/542, `3722/2056`); «جرير بن عبد الحميد (عخ م د س)» (20/7, `3722/10138`) |
| R20 | `NAR_MUH_QUDAMAH_MISSISI` from `NAR_JARIR_ABD_HAMID` | «وجرير بن عبد الحميد (د س)» (26/308, `3722/14057`); «ومحمد بن قدامة بن أعين المصيصي (د س)» (4/543, `3722/2057`) |
| R20 | `COL_NASAI` from `NAR_MUH_QUDAMAH_MISSISI` | «والنسائي» (26/308, `3722/14057`) |

45 of the 62 links stand in both entries, 17 in one.
Notes on the table: 'Umar's entry prints Ibn 'Umar's name without (بن). (الجماعة سوى ابن ماجه) covers al-Tirmidhi, al-Nasa'i and al-Bukhari, who are not named one by one. Hammad ibn Zayd's list does not name al-Tayalisi, and Abu Nu'aym's list does not name Ahmad, so those two links are proved from one side. Both lists for Jarir from Abu Hayyan have only (م), although R16 is in al-Bukhari. The mark (م ع) for 'Alqamah under Sulayman is surely a misprint for (م ٤). Al-Saffar has no entry in al-Mizzi, so his link to al-Daraqutni is taken from Tarikh Baghdad.

### Considered and Left Unchanged

- **`NAR_IBN_ULAYYAH`, 194:** not added. Al-Mizzi: «وقيل: إنه مات سنة أربع، وليس بشيء» (3/32, `3722/1047`).
- **`NAR_ISHAQ_RAHUYAH`, late change:** Abu Dawud: «إسحاق بن راهويه تغير قبل أن يموت بخمسة أشهر» (2/387, `3722/869`). The registry has it in the notes, and the ikhtilat flag stays off. For Q to decide.
- **`NAR_YAHYA_YAMAR`, charges of doctrine:** al-Dhahabi found 'Uthman ibn Dihyah's harsh words on him and distances himself with «كذا قال» (Mizan 4/416, `1692/2446`). He then quotes «وقال أبو زرعة وأبو حاتم والنسائي: ثقة» (Mizan 4/416, `1692/2446`). Ibn Hajar does the same with al-Ji'abi: «كان يرى رأي الخوارج الإباضية - كذا قال» (Tahdhib al-Tahdhib 14/658, `1278/11657`). Neither was entered as a verdict.
- **`COMP_ABU_DHARR`, census tier:** it stays `sahih` in the JSON, although his link to Abu Zur'ah is said to be disconnected, because R20 joins him to Abu Hurayrah. For Q to decide.
- **`NAR_ALQAMAH_MARTHAD`, headline year:** it stays unrecorded, because the Taqrib gives none. For Q to decide.
- **R12, one word:** the printed al-Daraqutni has «ليس عليه شحناء سفر» (Sunan al-Daraqutni 3/341, `9771/2622`). The folio keeps (سحناء), the reading of Ibn Mandah: «ليس عليه سحناء السفر» (al-Iman 1/146, `13005/22`). The note of R12 says so.
- **`NAR_JARIR_ABD_HAMID`, `NAR_YAZID_HARUN`, `COL_TAYALISI`, `NAR_KAHMAS_HASAN`:** no flag. The evidence on the first three is under the next heading; for Kahmas see the FOR Q list.
- **`01-routes-evidence.md`:** not edited; superseded where stated above.
- **Not checked:** the 'Ilal of Ibn Abi Hatim. In al-Daraqutni's 'Ilal no entry on this Hadith from 'Umar or Ibn 'Umar was found by searching.
- **Mizan #10197, Abu Zur'ah:** an unknown man who narrates from Abu Idris (Mizan 4/525, `1692/2555`). Taqrib #8104 records a view that he is the Abu Zur'ah of this folio (Taqrib 1/641, `8609/566`), but the Mizan entry does not say so, so the Mizan is recorded as absent.
- **Census, two gradings kept side by side:** on Ibn 'Abbas and Abu 'Amir, Ibn Hajar says «أخرجهما أحمد وإسنادهما حسن» (Fath al-Bari 1/116, `1673/602`), while the editors of the Musnad say of Abu 'Amir's chain «إسناده ضعيف على نكارة في بعض ألفاظه» (footnote, Musnad Ahmad 28/402, `25794/13702`).

### Critics' Verdicts for Reused Narrators

The script wrote the verdicts of the narrators in the check files into `02`, except for al-Saffar, who has no entry in the three books (see the FOR Q list). The lines below are for narrators whose Tahdhib al-Kamal entry was already recorded: first the death reports, then the evidence on flags.

- **`COMP_UMAR`:** al-Mizzi: «سنة ثلاث وعشرين وهو ابن ثلاث وستين سنة» (21/317, `3722/10965`). Adds his age, 63, to the registry year of 23 AH; al-Mizzi calls this age the most correct.
- **`COMP_IBN_UMAR`:** Malik: «بلغ ابن عمر ستا وثمانين سنة» (15/339, `3722/7824`). Adds an age of 86. The years 73 and 74 AH in the registry already match al-Mizzi (15/340).
- **`COMP_ABU_HURAYRAH`:** al-Mada'ini, Ibn al-Madini, Yahya ibn Bukayr, Khalifah and 'Amr ibn 'Ali: «مات أبو هريرة سنة سبع وخمسين» (34/378, `3722/18495`). All three registry years are confirmed. These five say 57 AH (and so does Hisham ibn 'Urwah); the registry main date, 59 AH, is that of al-Waqidi, Abu 'Ubayd, Abu 'Umar al-Darir and Ibn Numayr on the same page, and 58 AH is that of Damrah and others.
- **`COMP_ABU_HURAYRAH`:** al-Waqidi: «وهو ابن ثمان وسبعين سنة» (34/378, `3722/18495`). Adds his age at death, 78.
- **`NAR_MUADH_MUADH`:** Ibn Sa'd: «وتوفي بالبصرة في شهر ربيع الآخر سنة ست وتسعين ومئة» (28/137, `3722/15113`). Same year as the registry (196 AH); adds month, place and the age of 77.
- **`NAR_UBAYDULLAH_MUADH`:** al-Bukhari and Musa ibn Harun: «مات سنة سبع وثلاثين ومئتين» (19/160, `3722/9735`). Same year as the registry; Musa adds that it was in Basra. No other year is given by al-Mizzi.
- **`NAR_WAKI_JARRAH`:** Muhammad ibn Fudayl al-Bazzaz, Khalifah, Muhammad ibn Hassan al-Azraq and Abu Zur'ah al-Dimashqi: «مات سنة ست وتسعين ومئة» (30/483, `3722/16550`). The registry years 196, 197 and 198 AH are all in al-Mizzi (197 and 198 on page 16551). Nothing to change.
- **`NAR_YAZID_HARUN`:** Muhammad ibn Fudayl al-Bazzaz, through Ya'qub ibn Sufyan: «مات يزيد أول سنة ست ومئتين» (32/269, `3722/17384`). Same year as the registry; adds that it was at the start of the year.
- **`NAR_ISHAQ_RAHUYAH`:** al-Husayn ibn Muhammad al-Qabbani: «توفي ليلة النصف من شعبان سنة ثمان وثلاثين ومئتين» (2/388, `3722/870`). Confirms the registry main year and adds the day. The 237 or 238 AH of Abu Dawud is already recorded.
- **`NAR_ALI_MUH_TANAFISI`:** al-Khalili: «وعلي سنة ثلاث وثلاثين ومئتين» (21/122, `3722/10770`). Only 233 AH stands in the body of al-Mizzi. The registry alternative of 235 AH comes from Ibn Hibban, al-Thiqat, quoted in a footnote of the editor on the same page as 235 AH or before; it is not a report of al-Mizzi himself.
- **`NAR_HAMMAD_ZAYD`:** 'Arim, Abu Bakr ibn Abi al-Aswad and 'Amr ibn 'Ali: «مات سنة تسع وسبعين ومئة» (7/252, `3722/3475`). Same year as the registry.
- **`NAR_YAHYA_QATTAN`:** Ibn Abi al-Aswad, 'Amr ibn 'Ali, Ibn al-Madini, Muhammad ibn al-Muthanna, Ibn Sa'd and others: «مات سنة ثمان وتسعين ومئة» (31/341, `3722/16890`). Same year as the registry.
- **`NAR_SUFYAN_THAWRI`:** Ibn Sa'd: «اجتمعوا على أنه توفي بالبصرة سنة إحدى وستين ومئة» (11/169, `3722/5490`). Same year as the registry; Ibn Sa'd reports agreement on it.
- **`NAR_ABU_NUAYM`:** Hanbal, al-Kudaymi, al-Hadrami, Bishr ibn Musa and others: «مات سنة تسع عشرة ومئتين» (23/217, `3722/12105`). Supports the registry main year, 219 AH. Ya'qub ibn Sufyan and Muhammad ibn al-Muthanna say 218 AH on the same page.
- **`NAR_MUH_MUTHANNA`:** Abu al-Qasim, as al-Mizzi names him (probably Ibn 'Asakir): «مات سنة اثنتين وخمسين ومئتين، ويقال: سنة إحدى وخمسين، ويقال: سنة خمسين» (26/365, `3722/14114`). Adds two weaker dates, 251 and 250 AH, that the registry lacks. 252 AH remains the main date (Ibn Hibban and others, 26/364).
- **`NAR_JARIR_ABD_HAMID`:** Muhammad ibn 'Abd Allah al-Hadrami: «مات سنة ثمان وثمانين ومئة» (4/551, `3722/2065`). Same year as the registry.
- **`NAR_IBN_ABI_SHAYBAH`:** al-Bukhari, Mutayyan and 'Ubayd ibn Khalaf al-Bazzar: «مات في المحرم سنة خمس وثلاثين ومئتين» (16/41, `3722/8035`). Same year as the registry; adds the month.
- **`NAR_ABU_FARWAH_HAMDANI`:** al-Mizzi: «روى له البخاري مقرونا بغيره، ومسلم، وأبو داود، والنسائي» (20/8, `3722/10139`). The entry (20/6 to 20/8) ends here and gives no death year, so the registry entry "unrecorded" stands.
- **`COL_TAYALISI`:** Muhammad ibn al-Muthanna: «مات سنة ثلاث أو أربع ومئتين» (11/408, `3722/5729`). The registry already has both years. 'Amr ibn 'Ali and Khalifah say 204 AH and Ibn Sa'd 203 AH, all on this page.

Evidence on flags:

- **`NAR_ISHAQ_RAHUYAH`:** Abu Dawud, to al-Ajurri: «إسحاق بن راهويه تغير قبل أن يموت بخمسة أشهر» (2/387, `3722/869`). A clear statement of late change. The registry mentions it in the notes but its ikhtilat flag is off. Al-Dhahabi quotes it too and explains the reports as possible slips of memory (Mizan 1/183).
- **`NAR_SULAYMAN_TAYMI`:** al-'Ala'i: «وسليمان التيمي» (Jami' al-Tahsil 1/113, `25864/158`). Al-'Ala'i puts him in the second class of mudallisun, whose tadlis the imams tolerated. He is also no. 19 in the list (1/106). The registry had no tadlis note before this check. Al-Dhahabi says only "it is said" (Mizan 2/212). It bears on R12, whose link to Yahya should be checked for its wording.
- **`COL_TAYALISI`:** al-Dhahabi: «قلت: دلسهما، فكان ماذا» (Mizan 2/204, `1692/871`). On two reports al-Tayalisi took from Yazid ibn Zuray' and then gave from Shu'bah. One case, not a general charge, so a note rather than a flag. It does not concern Hammad ibn Zayd.
- **`COL_TAYALISI`:** Ibn Sa'd: «وربما غلط» (11/408, `3722/5729`). Praise with a small reservation; al-Mizzi also quotes Ibrahim al-Jawhari on errors in a thousand Hadiths (11/407). The registry has only the Taqrib verdict.
- **`NAR_WAKI_JARRAH`:** Ibn al-Madini, quoted by al-Dhahabi: «وكيع كان فيه تشيع قليل» (Mizan 4/336, `1692/2366`). A slight leaning to Shi'ism, missing from the registry as a doctrinal note. The stronger word written by Marwan ibn Mu'awiyah was rejected by Ibn Ma'in and must not be used.
- **`NAR_WAKI_JARRAH`:** Abu Dawud: «كان أعور» (30/463, `3722/16530`). He was blind in one eye. This is not the loss of sight the flag means; record only as a note.
- **`NAR_UTHMAN_GHIYATH`:** Ahmad ibn Hanbal: «ثقة، وكان يرى الإرجاء» (19/474, `3722/10049`). Clear statement of irja'. The registry mentions the accusation in its notes but the doctrinal field is empty. Abu Dawud counts him among the Murji'ah of Basra on the same page.
- **`NAR_JARIR_ABD_HAMID`:** Abu Khaythamah Zuhayr ibn Harb: «لم يكن يدلس» (4/547, `3722/2061`). Clears Jarir of tadlis: no flag is needed.
- **`NAR_JARIR_ABD_HAMID`:** al-Dhahabi: «وإنما المعروف هذا عن جرير بن حازم» (Mizan 1/394, `1692/394`). The report that he changed before his death and his children kept him from people really concerns Jarir ibn Hazim. No ikhtilat flag should rest on it; the remark of al-Bayhaqi on late weak memory is already in the registry.
- **`NAR_YAZID_HARUN`:** Yazid ibn Harun, about himself: «ما دلست حديثا قط إلا حديثا واحدا عن عوف» (32/268, `3722/17383`). A single admitted case. It does not justify a tadlis flag.

These lines state the records as they were before the check; what changed since is under `### Changes Made`.

### FOR Q

One line for each of the 20 narrators whose check file reports a difference from the folio or a criticism. "Recorded" means that it is now in the registry. Nothing differs for `NAR_HUSAYN_HURAYTH`, `NAR_ZUHAYR_HARB`, `NAR_UMARAH_QAQA`.

- **`NAR_YAHYA_YAMAR`:** headline 99 stands for "before 100"; no source read gives 99. Taqrib: before 100 or after it. Khalifah, in the Siyar: «توفي يحيى بن يعمر قبل التسعين» (Siyar 4/443, `10906/3596`). Mughlatai has 89 from Ibn al-Jawzi and 129 from Ibn al-Athir (Ikmal 12/391, `36515/4780`); Ibn Hajar on 129: «كذا، قال وفيه نظر» (Tahdhib al-Tahdhib 14/658, `1278/11657`). Al-Bukhari placed him between 90 and 100, as Mughlatai reports (Ikmal 12/392, `36515/4781`). Doctrine: see Considered and Left Unchanged. **For Q:** keep 99?
- **`NAR_ABDULLAH_BURAYDAH`:** 115 is Ibn Hibban's: «إلى أن مات سنة خمس عشرة ومئة» (14/332, `3722/7261`); the Taqrib puts 105 first. Ahmad on the twins: «أما سليمان فليس في نفسي منه شيء، وأما عبد الله، ثم سكت» (14/331, `3722/7260`). Waki' also preferred Sulayman. Al-Dhahabi: «من ثقات التابعين» (Mizan 2/396, `1692/1063`). Recorded. **For Q:** keep 115?
- **`NAR_KAHMAS_HASAN`:** his name al-Tamimi is doubtful: «وليس فيهما تميم» (24/232, `3722/12745`). Al-Azdi ascribes a weakening to Ibn Ma'in without a chain, and al-Dhahabi answers «فلا عبرة بالقول المنقطع» (Mizan 3/416, `1692/1767`). He traces 'Uthman ibn Dihyah's word (ضعيف) to the same source. Recorded. **For Q:** keep al-Tamimi in the name?
- **`NAR_ABDULLAH_YAZID_MUQRI`:** 212 or 213 from al-Bukhari (see Changes Made). Abu Hatim says only «صدوق» (16/323, `3722/8317`), al-Nasa'i «ثقة» (16/323, `3722/8317`). Recorded.
- **`NAR_NADR_SHUMAIL`:** Ibn Quhzadh explains the two years: «مات في آخر يوم من ذي الحجة سنة ثلاث ومئتين، ودفن أول يوم من المحرم» (29/384, `3722/15956`). On age, he said «أنا ابن ثمانين» (29/384, `3722/15956`), against 82 in the Taqrib. Waki' changed expression when asked about him; al-Dhahabi: «ثقة حجة» (Mizan 4/258, `1692/2288`). Recorded, except the age of 80.
- **`NAR_MATAR_WARRAQ`:** the weakness is general, not only from 'Ata'. Yahya al-Qattan compared him to Ibn Abi Layla «في سوء الحفظ» (28/53, `3722/15029`). Al-Nasa'i: «ليس بالقوي» (28/54, `3722/15030`). Ibn Sa'd: «فيه ضعف في الحديث» (Mizan 4/126, `1692/2156`). Abu Hatim is quoted in two ways: «هو صالح الحديث» (28/54, `3722/15030`) and «وقال أبو حاتم: ضعيف» (Mizan 4/126, `1692/2156`). Al-Dhahabi: «حسن الحديث» (Mizan 4/127, `1692/2157`). Recorded. **For Q:** is truthful still the right working grade?
- **`NAR_UTHMAN_GHIYATH`:** Ahmad: «ثقة، وكان يرى الإرجاء» (19/474, `3722/10049`). Yahya al-Qattan, his student in R10 and R11, on his book from 'Ikrimah: «فلم يصححها لنا» (19/474, `3722/10049`); this is not about Ibn Buraydah. Recorded.
- **`NAR_MUSADDAD`:** one report makes the name a title: «قيل: اسمه عبد الملك بن عبد العزيز ومسدد ومسرهد لقبان» (35/55, `3722/18655`). Not entered.
- **`NAR_SULAYMAN_TAYMI`:** tadlis. Ibn Ma'in through al-Duri, in the editor's footnote: «أنه كان يدلس» (12/13, `3722/5787`). Al-Dhahabi: «قيل: إنه كان يدلس عن الحسن وغيره ما لم يسمعه» (Mizan 2/212, `1692/879`). Al-'Ala'i counts him in the tolerated class (Jami' al-Tahsil 1/113, `25864/158`). None names Yahya ibn Ya'mar. The flag is set. **Decided by Q (2026-12-23):** keep it and show its basis. Al-'Ala'i defines the class as «من احتمل الأئمة تدليسه وخرجوا له في الصحيح وإن لم يصرح بالسماع» (Jami' al-Tahsil 1/113, `25864/158`). The basis now stands in the narrator's note in the JSON and registry, in the note of R12, and in the hidden defects.
- **`NAR_MUTAMIR_SULAYMAN`:** memory. Yahya ibn Sa'id, in the editor's footnote: «فإنه سيئ الحفظ» (28/255, `3722/15231`). Ibn Khirash: «صدوق يخطئ من حفظه، وإذا حدث من كتابه فهو ثقة» (Mizan 4/142, `1692/2172`). Al-Dhahabi: «هو ثقة مطلقا» (Mizan 4/142, `1692/2172`). Ibn Ma'in, also in a footnote: «كان معتمر بن سليمان أعلم الناس بحديث ابيه» (28/254, `3722/15230`), which is the link of R12. Recorded, except the last.
- **`NAR_YUNUS_MUH_MUADDIB`:** four authorities say 208 (Khalifah, al-Hadrami, Ibn Sa'd, Ibn Qani'), two say 207 (Ibn Hibban, al-Ziyadi) (32/543, `3722/17658`). Recorded. **For Q:** keep 207 as the headline?
- **`NAR_IBN_MUNADI`:** truthful in the Taqrib, but 'Abdullah ibn Ahmad and Ibn 'Abdus say «ثقة» (26/52, `3722/13801`). Abu Dawud rejected one Hadith of his, not this one: «ينكر حديث ابن أبي داود بن المنادي، عن أبي أسامة» (Tarikh Baghdad 3/565, `736/1479`). Recorded.
- **`NAR_ISMAIL_SAFFAR`:** the script did not write this finding into `02`, because he has no entry in the three books. Al-Daraqutni: «إسماعيل بن محمد الصفار ثقة» (Tarikh Baghdad 7/302, `736/3834`). Ibn Hajar: «الثقة الإمام، النحوي المشهور» (Lisan al-Mizan 2/165, `36357/863`). On Ibn Hazm, who called him unknown: «وهذا تهور من ابن حزم» (Lisan al-Mizan 2/165, `36357/863`). Birth: 247 by his own report, 248 by Ibn al-Furat. Recorded, except the birth in 248. **For Q:** confirm the new grade source.
- **`NAR_SULAYMAN_BURAYDAH`:** al-Bukhari: «لم يذكر سماعا عن أبيه» (11/371, `3722/5692`). This is about his father, not Yahya. Recorded.
- **`NAR_ALQAMAH_MARTHAD`:** 120 AH outside the Taqrib. Al-Dhahabi: «توفي سنة عشرين ومائة» (Siyar 5/206, `10906/3978`). Ibn Qani', in Mughlatai: «مات سنة عشرين ومائة» (Ikmal 9/273, `36515/3481`). Doctrine, Ahmad in the editor's footnote: «قيس بن مسلم وعلقمة بن مرثد مرجئين» (20/310, `3722/10441`); Abu Dawud says the same (Sunan Abi Dawud 7/83, `117359/3972`). Recorded. **For Q:** use 120 as the headline?
- **`NAR_ABU_ZURAH`:** his narration from Abu Dharr is said to be disconnected (see New Defect Notes). Ibn al-Madini separates him from another man: «وبين هرم أبي زرعة صاحب ثابت بن قيس» (33/325, `3722/17997`). The first is recorded, the second not. **For Q:** see the tier of Abu Dharr.
- **`NAR_ABU_HAYYAN_TAYMI`:** 143 is reported by Khalifah (see Changes Made); Ibn Hibban: «مات سنة خمس وأربعين ومئة» (31/325, `3722/16874`). Recorded.
- **`NAR_IBN_ULAYYAH`:** his statement about the Qur'an. Ahmad: «ما زال ابن علية وضيعا من الكلام الذي تكلم به إلى أن مات» (Mizan 1/219, `1692/219`). He repented: «أنا تائب إلى الله» (Mizan 1/219, `1692/219`). Al-Dhahabi: «إمامة إسماعيل وثيقة لا نزاع فيها» (Mizan 1/220, `1692/220`). It does not touch his accuracy. Recorded in one neutral sentence.
- **`COMP_ABU_DHARR`:** his own entry lists Abu Zur'ah without comment: «وأبو زرعة بن عمرو بن جرير (عخ د س)» (33/296, `3722/17968`); the doubt stands only in the entry of Abu Zur'ah. See above.
- **`NAR_MUH_QUDAMAH_MISSISI`:** al-Khatib joins him with al-Jawhari, whom critics weakened. Al-Dhahabi: «وقد وهم الخطيب» (Mizan 4/15, `1692/2045`). Al-Nasa'i's own word is milder than the folio's: «لا بأس به» (26/309, `3722/14058`); the Taqrib says (ثقة), and al-Daraqutni agreed: «نعم» (26/309, `3722/14058`). Recorded.

## Analyzer Output (verbatim)

Run on 2026-12-23 with automated chain analysis on the full, unmodified folio JSON. The four excerpts are not blanked here and the script groups the routes in its own way, so the wording figures differ from those of the folio; see Deterministic ICMA Metrics.

## Automated Chain & ICMA Summary: The Hadith of Jibril: Islam, Iman, Ihsan, and the Hour
- **Sample Scope:** `preliminary_partial` (Canonical 20-route sample across 10 primary collections tracing 3 authentically mapped Companions ('Umar ibn al-Khattab via Ibn 'Umar, Abu Hurayrah, and Abu Dharr al-Ghifari paired with Abu Hurayrah). Additional Companion reports documented in classical audits (Ibn 'Abbas, Abu 'Amir/Abu Malik al-Ash'ari, Anas ibn Malik, Jarir ibn 'Abdullah al-Bajali, and al-Tirmidhi's chapter parallel from Talhah ibn 'Ubaydullah) are listed transparently below.)
- **Routes Analyzed:** 20 | **Unique Nodes:** 51 | **Direct Companion Branches:** 4
- **Common Link (CL):** Yahya ibn Ya'mar al-Basri (يحيى بن يعمر البصري, d. 99 AH, 3 direct students)
- **Partial Common Links (PCLs):** 'Abdullah ibn Buraydah al-Aslami (3 students), Kahmas ibn al-Hasan al-Tamimi (5 students), Abu Zur'ah ibn 'Amr ibn Jarir (3 students), Abu Hayyan al-Taymi (2 students), Isma'il ibn Ibrahim ibn 'Ulayyah (3 students), Jarir ibn 'Abd al-Hamid al-Dabbi (3 students), Waki' ibn al-Jarrah (3 students), Mu'adh ibn Mu'adh al-'Anbari (2 students), Ishaq ibn Rahuyah (2 students), Musaddad ibn Musarhad (2 students), Yahya ibn Sa'id al-Qattan (2 students), 'Ubaydullah ibn Mu'adh al-'Anbari (2 students)
- **ICMA Structural Horizon:** Multi-Companion Dispersion (4 independent Companion branches directly from origin): ICMA can directly compare 1st-century AH cross-Companion wording.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.242` vs. Cross-branch = `0.173`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_UMAR["'Umar ibn al-Khattab (d. 23 AH) / عمر بن الخطاب"]
    COMP_IBN_UMAR["'Abdullah ibn 'Umar ibn al-Khattab (d. 73 AH) / عبد الله بن عمر بن الخطاب"]
    NAR_YAHYA_YAMAR["Yahya ibn Ya'mar al-Basri (d. 99 AH) [CL] / يحيى بن يعمر البصري"]
    NAR_ABDULLAH_BURAYDAH["'Abdullah ibn Buraydah al-Aslami (d. 115 AH) [PCL] / عبد الله بن بريدة الأسلمي"]
    NAR_KAHMAS_HASAN["Kahmas ibn al-Hasan al-Tamimi (d. 149 AH) [PCL] / كهمس بن الحسن التميمي"]
    NAR_MUADH_MUADH["Mu'adh ibn Mu'adh al-'Anbari (d. 196 AH) [PCL] / معاذ بن معاذ العنبري"]
    NAR_UBAYDULLAH_MUADH["'Ubaydullah ibn Mu'adh al-'Anbari (d. 237 AH) [PCL] / عبيد الله بن معاذ العنبري"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) [PCL] / وكيع بن الجراح الرؤاسي"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_YAZID_HARUN["Yazid ibn Harun (d. 206 AH) / يزيد بن هارون"]
    NAR_ABDULLAH_YAZID_MUQRI["'Abdullah ibn Yazid al-Muqri' (d. 213 AH) / عبد الله بن يزيد المقرئ"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    NAR_HUSAYN_HURAYTH["al-Husayn ibn Hurayth al-Khuza'i (d. 244 AH) / الحسين بن حريث الخزاعي"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_NADR_SHUMAIL["al-Nadr ibn Shumayl al-Mazini (d. 204 AH) / النضر بن شميل المازني"]
    NAR_ISHAQ_RAHUYAH["Ishaq ibn Rahuyah (d. 238 AH) [PCL] / إسحاق بن راهويه"]
    COL_NASAI["Sunan al-Nasa'i (d. 303 AH) / سنن النسائي"]
    NAR_ALI_MUH_TANAFISI["'Ali ibn Muhammad al-Tanafisi (d. 233 AH) / علي بن محمد الطنافسي"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    NAR_MATAR_WARRAQ["Matar ibn Tahman al-Warraq (d. 125 AH) / مطر بن طهمان الوراق"]
    NAR_HAMMAD_ZAYD["Hammad ibn Zayd (d. 179 AH) / حماد بن زيد"]
    COL_TAYALISI["Musnad Abi Dawud al-Tayalisi (d. 204 AH) / مسند أبي داود الطيالسي"]
    NAR_UTHMAN_GHIYATH["'Uthman ibn Ghiyath al-Basri / عثمان بن غياث البصري"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) [PCL] / يحيى بن سعيد القطان"]
    NAR_MUSADDAD["Musaddad ibn Musarhad (d. 228 AH) [PCL] / مسدد بن مسرهد"]
    NAR_SULAYMAN_TAYMI["Sulayman al-Taymi (d. 143 AH) / سليمان بن طرخان التيمي"]
    NAR_MUTAMIR_SULAYMAN["Mu'tamir ibn Sulayman al-Taymi (d. 187 AH) / معتمر بن سليمان التيمي"]
    NAR_YUNUS_MUH_MUADDIB["Yunus ibn Muhammad al-Mu'addib (d. 207 AH) / يونس بن محمد المؤدب"]
    NAR_IBN_MUNADI["Muhammad ibn 'Ubaydillah ibn al-Munadi (d. 272 AH) / محمد بن عبيد الله بن المنادي"]
    NAR_ISMAIL_SAFFAR["Isma'il ibn Muhammad al-Saffar (d. 341 AH) / إسماعيل بن محمد الصفار"]
    COL_DARAQUTNI["Sunan al-Daraqutni (d. 385 AH) / سنن الدارقطني"]
    NAR_SULAYMAN_BURAYDAH["Sulayman ibn Buraydah al-Aslami (d. 105 AH) / سليمان بن بريدة الأسلمي"]
    NAR_ALQAMAH_MARTHAD["'Alqamah ibn Marthad al-Hadrami / علقمة بن مرثد الحضرمي"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) / سفيان الثوري"]
    NAR_ABU_NUAYM["Abu Nu'aym al-Fadl ibn Dukayn (d. 219 AH) / أبو نعيم الفضل بن دكين"]
    NAR_MUH_MUTHANNA["Muhammad ibn al-Muthanna (d. 252 AH) / محمد بن المثنى"]
    COL_IBN_KHUZAYMAH["Sahih Ibn Khuzaymah (d. 311 AH) / صحيح ابن خزيمة"]
    COMP_ABU_HURAYRAH["Abu Hurayrah ('Abd al-Rahman ibn Sakhr) (d. 59 AH) / أبو هريرة عبد الرحمن بن صخر"]
    NAR_ABU_ZURAH["Abu Zur'ah ibn 'Amr ibn Jarir [PCL] / أبو زرعة بن عمرو بن جرير"]
    NAR_ABU_HAYYAN_TAYMI["Abu Hayyan al-Taymi (d. 145 AH) [PCL] / أبو حيان يحيى بن سعيد التيمي"]
    NAR_IBN_ULAYYAH["Isma'il ibn Ibrahim ibn 'Ulayyah (d. 193 AH) [PCL] / إسماعيل بن إبراهيم بن علية"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) [PCL] / جرير بن عبد الحميد الضبي"]
    NAR_ZUHAYR_HARB["Zuhayr ibn Harb (Abu Khaythamah) (d. 234 AH) / زهير بن حرب أبو خيثمة"]
    NAR_IBN_ABI_SHAYBAH["Abu Bakr ibn Abi Shaybah (d. 235 AH) / أبو بكر عبد الله بن محمد بن أبي شيبة"]
    NAR_UMARAH_QAQA["'Umarah ibn al-Qa'qa' al-Dabbi / عمارة بن القعقاع الضبي"]
    COMP_ABU_DHARR["Abu Dharr al-Ghifari (d. 32 AH) / أبو ذر الغفاري"]
    NAR_ABU_FARWAH_HAMDANI["Abu Farwah al-Hamdani / أبو فروة عروة بن الحارث الهمداني"]
    NAR_MUH_QUDAMAH_MISSISI["Muhammad ibn Qudamah al-Missisi (d. 250 AH) / محمد بن قدامة بن أعين المصيصي"]
    COMP_ABU_DHARR --> NAR_ABU_ZURAH
    COMP_ABU_HURAYRAH --> |5 routes| NAR_ABU_ZURAH
    COMP_IBN_UMAR --> |14 routes| NAR_YAHYA_YAMAR
    COMP_UMAR --> |13 routes| COMP_IBN_UMAR
    NAR_ABDULLAH_BURAYDAH --> |9 routes| NAR_KAHMAS_HASAN
    NAR_ABDULLAH_BURAYDAH --> NAR_MATAR_WARRAQ
    NAR_ABDULLAH_BURAYDAH --> |2 routes| NAR_UTHMAN_GHIYATH
    NAR_ABDULLAH_YAZID_MUQRI --> COL_AHMAD
    NAR_ABU_FARWAH_HAMDANI --> NAR_JARIR_ABD_HAMID
    NAR_ABU_HAYYAN_TAYMI --> |3 routes| NAR_IBN_ULAYYAH
    NAR_ABU_HAYYAN_TAYMI --> NAR_JARIR_ABD_HAMID
    NAR_ABU_NUAYM --> COL_AHMAD
    NAR_ABU_ZURAH --> NAR_ABU_FARWAH_HAMDANI
    NAR_ABU_ZURAH --> |4 routes| NAR_ABU_HAYYAN_TAYMI
    NAR_ABU_ZURAH --> NAR_UMARAH_QAQA
    NAR_ALI_MUH_TANAFISI --> COL_IBN_MAJAH
    NAR_ALQAMAH_MARTHAD --> NAR_SUFYAN_THAWRI
    NAR_HAMMAD_ZAYD --> COL_TAYALISI
    NAR_HUSAYN_HURAYTH --> COL_TIRMIDHI
    NAR_IBN_ABI_SHAYBAH --> COL_IBN_MAJAH
    NAR_IBN_MUNADI --> NAR_ISMAIL_SAFFAR
    NAR_IBN_ULAYYAH --> NAR_IBN_ABI_SHAYBAH
    NAR_IBN_ULAYYAH --> NAR_MUSADDAD
    NAR_IBN_ULAYYAH --> NAR_ZUHAYR_HARB
    NAR_ISHAQ_RAHUYAH --> COL_BUKHARI
    NAR_ISHAQ_RAHUYAH --> COL_NASAI
    NAR_ISMAIL_SAFFAR --> COL_DARAQUTNI
    NAR_JARIR_ABD_HAMID --> NAR_ISHAQ_RAHUYAH
    NAR_JARIR_ABD_HAMID --> NAR_MUH_QUDAMAH_MISSISI
    NAR_JARIR_ABD_HAMID --> NAR_ZUHAYR_HARB
    NAR_KAHMAS_HASAN --> NAR_ABDULLAH_YAZID_MUQRI
    NAR_KAHMAS_HASAN --> |3 routes| NAR_MUADH_MUADH
    NAR_KAHMAS_HASAN --> NAR_NADR_SHUMAIL
    NAR_KAHMAS_HASAN --> |3 routes| NAR_WAKI_JARRAH
    NAR_KAHMAS_HASAN --> NAR_YAZID_HARUN
    NAR_MATAR_WARRAQ --> NAR_HAMMAD_ZAYD
    NAR_MUADH_MUADH --> NAR_MUH_MUTHANNA
    NAR_MUADH_MUADH --> |2 routes| NAR_UBAYDULLAH_MUADH
    NAR_MUH_MUTHANNA --> COL_IBN_KHUZAYMAH
    NAR_MUH_QUDAMAH_MISSISI --> COL_NASAI
    NAR_MUSADDAD --> COL_ABU_DAWUD
    NAR_MUSADDAD --> COL_BUKHARI
    NAR_MUTAMIR_SULAYMAN --> NAR_YUNUS_MUH_MUADDIB
    NAR_NADR_SHUMAIL --> NAR_ISHAQ_RAHUYAH
    NAR_SUFYAN_THAWRI --> NAR_ABU_NUAYM
    NAR_SULAYMAN_BURAYDAH --> NAR_ALQAMAH_MARTHAD
    NAR_SULAYMAN_TAYMI --> NAR_MUTAMIR_SULAYMAN
    NAR_UBAYDULLAH_MUADH --> COL_ABU_DAWUD
    NAR_UBAYDULLAH_MUADH --> COL_MUSLIM
    NAR_UMARAH_QAQA --> NAR_JARIR_ABD_HAMID
    NAR_UTHMAN_GHIYATH --> |2 routes| NAR_YAHYA_QATTAN
    NAR_WAKI_JARRAH --> COL_AHMAD
    NAR_WAKI_JARRAH --> NAR_ALI_MUH_TANAFISI
    NAR_WAKI_JARRAH --> NAR_HUSAYN_HURAYTH
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAHYA_QATTAN --> NAR_MUSADDAD
    NAR_YAHYA_YAMAR --> |12 routes| NAR_ABDULLAH_BURAYDAH
    NAR_YAHYA_YAMAR --> NAR_SULAYMAN_BURAYDAH
    NAR_YAHYA_YAMAR --> NAR_SULAYMAN_TAYMI
    NAR_YAZID_HARUN --> COL_AHMAD
    NAR_YUNUS_MUH_MUADDIB --> NAR_IBN_MUNADI
    NAR_ZUHAYR_HARB --> |2 routes| COL_MUSLIM
    PROPHET --> COMP_ABU_DHARR
    PROPHET --> |5 routes| COMP_ABU_HURAYRAH
    PROPHET --> COMP_IBN_UMAR
    PROPHET --> |13 routes| COMP_UMAR
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_UMAR fill:#0f766e,stroke:#115e59,color:#ffffff
    style COMP_IBN_UMAR fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_YAHYA_YAMAR fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_ABDULLAH_BURAYDAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_KAHMAS_HASAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUADH_MUADH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_UBAYDULLAH_MUADH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAZID_HARUN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_YAZID_MUQRI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HUSAYN_HURAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_NADR_SHUMAIL fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISHAQ_RAHUYAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_NASAI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ALI_MUH_TANAFISI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MATAR_WARRAQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HAMMAD_ZAYD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TAYALISI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_UTHMAN_GHIYATH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUSADDAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SULAYMAN_TAYMI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUTAMIR_SULAYMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUNUS_MUH_MUADDIB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_MUNADI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ISMAIL_SAFFAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_DARAQUTNI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SULAYMAN_BURAYDAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALQAMAH_MARTHAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_NUAYM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_MUTHANNA fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_KHUZAYMAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COMP_ABU_HURAYRAH fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ABU_ZURAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_HAYYAN_TAYMI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_ULAYYAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ZUHAYR_HARB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UMARAH_QAQA fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_ABU_DHARR fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ABU_FARWAH_HAMDANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_QUDAMAH_MISSISI fill:#15803d,stroke:#166534,color:#ffffff
```

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** none.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 5 narrators.
- **Wording figures:** they compare pairs of words by a method of this folio, described in its section on metrics and last repeated on 2026-12-23. They were not changed.

## Layer 2 Independent Audit Resolutions (2026-12-24)
- **Standing Policy Applied (`status: "suspect"`):** Under Q's standing policy, genuinely unclear or contested routes (neither clearly sound nor clearly rejected) are marked `status: "suspect"` with explicit scholar citations in `grade.summary_en` and `grade.summary_ar`:
  - **`R9`** (*Musnad al-Tayalisi* `#21`, `1456:23`): `suspect` (Matar ibn Tahman al-Warraq memory critiques + Ibn Mandah `وهذا خلاف حديث كهمس ... وتركه أولى`, `13005:17`, `1/141`; `Muslim #8(2)` `1727:63` cites him only as corroborator).
  - **`R13`** (*Musnad Ahmad* `#374`, `25794:415` to `416`): `suspect` (omits `'Umar`, `1435:4479`, `11385:10259`, `1673:602`; ends in Sufyan's unconnected `بلاغ`, `قال سفيان: فبلغني`; ~27 dropped Arabic words restored into `matn_ar`).
  - **`R20`** (*Sunan al-Nasa'i* `#4991`, `1339:3586` to `3588`): `suspect` (paired printed `عن أبي هريرة وأبي ذر قالا`; `Abu Zur'ah` from `Abu Dharr` flagged `يقال: مرسل`, `3722:17995`, and `مرسل`, `25864:631`; `Ibn Hajar` calls Dihyah `وهم`, `1673:611`, while `al-Sindi` rebuts on `1339:3588` fn.).
  - **`R12`** (*Sunan al-Daraqutni* `#2708`, `9771:2622`): **kept `counted`** per al-Daraqutni's explicit `إسناد ثابت صحيح`, with Ibn Hibban (`1729:337`) and Yusuf ibn Wadih corroboration (`13005:22`, `1/146`) and its `تفرد` matn caveat preserved.
- **Recomputed Counted-Only Metrics (`17` counted routes; `13` full-matn counted routes excl. `R2, R4, R11, R14`):**
  - Bigram Jaccard (8-branch, 13 full-matn): `intra = 0.467 (n=21)` vs. `cross = 0.125 (n=57)` (`3.7x`).
  - Bigram Jaccard (8-branch, all 17 counted): `intra = 0.279 (n=43)` vs. `cross = 0.087 (n=93)`.
  - Token Jaccard (8-branch, all 17 counted): `intra = 0.412 (n=43)` vs. `cross = 0.196 (n=93)`.
  - Companion-cluster bigram Jaccard (13 full-matn): `intra = 0.327 (n=38)` vs. `cross = 0.112 (n=40)`.
  - Key pairs: `R1 vs R5 = 0.834`, `R15 vs R16 = 0.358`, `R1 vs R17 = 0.110`.
  - Death gaps (17 counted): `min = 16` (`99 -> 115`), `max = 69` (`272 -> 341`).
  - Branching nodes (`>= 2` counted direct students): `13`.
- **Narrator & Evidence Fixes Applied:** Restored full *Taqrib* quotes for `NAR_UBAYDULLAH_MUADH` (`8609:300`) and `NAR_HAMMAD_ZAYD` (`8609:104`); un-spliced `COL_DARAQUTNI` (`10906:10298` and `10301`); set `NAR_ISMAIL_SAFFAR` `tabaqah: null` and replaced modern footnote `30100:89` with `736:3834` and `36357:863`; aligned `COL_MUSLIM`, `COL_AHMAD`, `COL_TAYALISI` to verbatim *Taqrib* entries; fixed `COL_IBN_KHUZAYMAH` `14/365, 382`; fixed Ibn Mandah off-by-one pages (`1/141`, `1/146`); updated stale `01` (`C1`, `M1` to `M6`, `M7`) and stale `02` compiler/narrator notes.
