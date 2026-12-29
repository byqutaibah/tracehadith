# ICMA and Notes: `man-ahdatha-fi-amrina`

## Companion Census Evidence
- **Mapped (1):** 'A'ishah bint Abi Bakr (`COMP_AISHAH`), all 18 routes (R1 to R18).
- **Search scope (census scout):** phrase searches in the core Hadith collections: Bukhari `735`, Muslim `1727`, Ahmad `25794`, Ibn Majah `1194`, Abu Dawud `117359`, al-Daraqutni's Sunan `9771` (hits); zero hits for the exact phrase `من أحدث في أمرنا` in Ibn Abi Shaybah `333` and al-Darimi `21795` (negative exact-phrase searches do not rule out variant wordings). Corrected 2026-12-24: **Musnad al-Tayalisi `1456` DOES contain this Hadith at `#1525` (`1456/1798`, 3/43)**: `حدثنا أبو داود قال: حدثنا إبراهيم بن سعد عن أبيه عن القاسم بن محمد عن عائشة أن رسول الله ﷺ قال: «من فعل في أمرنا ما لا يجوز فهو رد»` (a tenth student of Ibrahim ibn Sa'd). Corrected on 2026-12-22: al-Daraqutni's 'Ilal `9082`, first listed with zero hits, does treat this Hadith, at #3591 (14/239, `9082/5788`), without a new Companion. Al-Humaydi `8493`, 'Abd al-Razzaq `84`, the Muwatta `28107`, al-Tirmidhi `1435` and al-Nasa'i `1339` were not confirmed either way [Needs Primary Verification].
- **Remaining Companions:** none found for this wording. Texts on the same theme from other Companions are different Hadiths and are excluded, not deferred: Abu Dawud #4607 (al-'Irbad ibn Sariyah, every innovation is misguidance) beside #4606 (https://app.turath.io/book/117359?page=3904), Ibn Majah #12 (al-Miqdam ibn Ma'dikarib) and #13 (Abu Rafi', let me not find one of you reclining) beside #14 (https://app.turath.io/book/1194?page=46), and Jabir's sermon wording.
- Non-core books (al-Tabarani, al-Bayhaqi, Ibn Hibban, Abu Ya'la, Abu Nu'aym) were not searched for further Companions [Needs Primary Verification].

## Branch Map Under Sa'd ibn Ibrahim (Common Link)
| Student of Sa'd | Routes | Wording | Next tier |
| :--- | :--- | :--- | :--- |
| Ibrahim ibn Sa'd (son) | R1, R2, R3, R7, R9, R10, R11, R12, R16, R18 | من أحدث في أمرنا (هذا) ما ليس منه / فيه فهو رد | 9 students: al-Bukhari's Ya'qub, Muhammad ibn al-Sabbah (PCL: Muslim, Abu Dawud), 'Abd Allah ibn 'Awn al-Hilali, Ibn al-Tabba', Abu Marwan al-'Uthmani, al-Mawsili, Ishaq ibn Abi Isra'il, Yazid ibn Harun, Ya'qub ibn Ibrahim |
| 'Abd Allah ibn Ja'far al-Makhrami | R4, R5, R6, R8, R13, R14, R15, R17 | من عمل عملا ليس عليه أمرنا فهو رد (R13: صنع أمرا على غير أمرنا فهو مردود; R14: فأمره رد; R8 & R9: `من صنع أمرا على غير أمرنا فهو رد`, `117359/3905`) | 7 students: Abu 'Amir al-'Aqadi (PCL: Ibn Rahuyah, 'Abd ibn Humayd), al-'Ala' ibn 'Abd al-Jabbar, Ibn al-Tabba', Ishaq ibn 'Isa, Ghundar, Ibn Mahdi, Hammad ibn Khalid |
| 'Abd al-Wahid ibn Abi 'Awn | none (suspended note T2 in al-Bukhari) | من فعل أمرا ليس عليه أمرنا فهو مردود (Sunan al-Daraqutni `#4536`, `9771/4252`, 5/406) | not mapped |

## Deterministic ICMA Metrics
- Script: automated chain analysis, run on 2026-12-21 and rerun on 2026-12-22 after the narrator check; `validate`: Errors: 0 | Warnings: 0.
- Analyzer Jaccard (Stage 2 live JSON, 42 counted routes, 41 non-stub, `2026-12-25`): intra-branch `0.772` vs. cross-branch `0.420` (bigrams `0.665` vs. `0.086`; distinctive phrases `0.667` vs. `0.030`). The branches split at Sa'd ibn Ibrahim (3 connected direct students in Stage 2: Ibrahim ibn Sa'd, al-Makhrami, and 'Abd al-Wahid ibn Abi 'Awn).
- **Previous 18-route snapshot (2026-12-22):** intra-branch `0.728` vs. cross-branch `0.352`, when the bundle contained 18 routes split between two students of Sa'd ibn Ibrahim (preserved verbatim below for audit history).
- **Previous figures (2026-12-21):** intra-branch `0.818`, cross-branch `0.898`, with Ibrahim ibn Sa'd (9 direct students) as Common Link and Sa'd as a Partial Common Link. The change comes from the tool, not from the narrator check: automated chain analysis has since been changed to rank the Common Link by universal convergence, and the folio JSON from before the check gives the same new output. Routes (18), nodes (30) and the edges of the tree are unchanged.
- **Common Link check against the tree (folio writer):** the analyzer now names Sa'd ibn Ibrahim (2 direct students). This matches the tree, since all 18 routes pass through him while Ibrahim carries only 10, and it matches `common_link_id: NAR_SAD_IBRAHIM` in the JSON. Ibrahim ibn Sa'd and al-Makhrami are the main Partial Common Links.
- **JSON brought in line (2026-12-22):** `icma_lens` now has the new figures, and its two findings on the analyzer's Common Link and on the wording split are corrected in both languages.
- Sample tag: `[Preliminary ICMA: Partial Sample]`. Single Companion, single Successor and single Common Link ceiling disclosed in the JSON `limits_disclosure`.

## Scholarly Critiques and Nuances
1. **The al-Zuhri variant ('illah).** Sunan al-Daraqutni #4535 (https://app.turath.io/book/9771?page=4251): Muhammad ibn al-Husayn al-Harrani, al-Qasim ibn 'Abd al-Rahman al-Fariqi, Sahl ibn Suqayr, Ibrahim ibn Sa'd, al-Zuhri, al-Qasim, 'A'ishah: (من صنع في ماله ما ليس في كتاب الله فهو مردود). Al-Daraqutni: (قوله: عن الزهري خطأ قبيح). Sahl is (منكر الحديث، اتهمه الخطيب بالوضع) in Taqrib #2662. Not drawn. Its four narrators are documented in `02-narrators-evidence.md` but not registered (prior folios register chain narrators only). Verified 2026-12-24: `25794/21846` (*Musnad Ahmad*, Risalah 43/158) is read and cited under R16, and "Daraqutni 4/225" is the earlier 4-volume edition corresponding to `9771` ed. `5/406` (`#4535`). Also unmapped in `9771`: `#4537` (`4253`, al-Makhrami parallel) and **`#4538` (`4254`, 5/407)** presenting a second student of al-Qasim (`زفر بن عقيل الفهري`, misspelled `زافر` in Ahmad fn `25794/20650`, ungraded pending verification).
2. **Al-Bukhari's Ya'qub (R1).** Identity disputed (Fath al-Bari 5/301 to 302, https://app.turath.io/book/1673?page=3084): Ibn Hajar prefers al-Dawraqi; al-Mizzi files the unattributed Ya'qub under Ibn Humayd ibn Kasib (https://app.turath.io/book/3722?page=17492). Neutral ID `NAR_YAQUB_BUKHARI_TEACHER`, grade `unknown`, no death year [Needs Primary Verification]. **Updated by the narrator check (2026-12-22):** the reasons of al-Mizzi and the view of al-Dhahabi are now read and listed under `## Narrator Check`; the identity stays open.
3. **Suspended notes.** After #2697 al-Bukhari says (رواه عبد الله بن جعفر المخرمي وعبد الواحد بن أبي عون عن سعد بن إبراهيم). The al-Makhrami strand is connected in R6 (Khalq Af'al al-'Ibad) and in Muslim (R4, R5); the 'Abd al-Wahid strand is connected directly in primary source **Sunan al-Daraqutni `#4536` (`9771/4252`, 5/406)** ending `فَهُوَ مَرْدُودٌ` (and Taghliq al-Ta'liq 3/398, `347/885`). Al-Bukhari also quotes the second wording without a chain in two chapter titles (al-Najsh, page_id 3434; al-I'tisam, page_id 11015).
4. **Ibrahim ibn Sa'd's death year.** Taqrib gives 185 (used here); Tahdhib al-Kamal's majority and Mizan give 183 (https://app.turath.io/book/1692?page=35).
5. **Identifications by editors or by teacher lists, not by the chain text:** Ishaq ibn 'Isa (R13), Ibn Mahdi (R15), Hammad ibn Khalid al-Khayyat (R17), Yazid ibn Harun (R16), Ya'qub ibn Ibrahim (R18) by the Risalah editors; Ishaq ibn Abi Isra'il (R12) and al-Baghawi (R11, R12) by Tahdhib al-Kamal teacher and student lists; Muslim's Ishaq ibn Ibrahim (R4) as Ibn Rahuyah, first by the route tracer only. **Updated by the narrator check (2026-12-22):** al-Mizzi names Ibn Rahuyah on this very Hadith, and the links of R12, R15, R16 and R18 are confirmed; only the link from al-Makhrami in R13, R14 and R17 is in no list read.
6. **Misprint flagged:** the Risalah editors' cross reference "وسلف برقم (24405)" at #25128 points to an unrelated Hadith; their own note on page_id 21846 points to 24450 (R13) [Needs Primary Verification].
7. **Not routes:** Ahmad #26192 (Afla' from al-Qasim, on fasting) and #26032 ('Urwah from 'A'ishah, on Fatimah) are different Hadiths; Ahmad page_id 10889 is commentary. Secondary parallels cited by editors (Ibn Hibban 26 and 27, Abu 'Awanah, Ibn Abi 'Asim al-Sunnah 52 and 53, Abu Nu'aym al-Hilyah 3/173, Abu Ya'la 4594, al-Tayalisi 1422, al-Lalaka'i, al-Quda'i, al-Bayhaqi 10/119, al-Baghawi 103) are not traced [Needs Primary Verification].
8. No Qur'an verse is quoted in any matn, so no Qur'an text verification was required.

## Analyzer Output (verbatim)
Run of 2026-12-23 after all Hadiths were joined in one archive (automated chain analysis).

## Automated Chain & ICMA Summary: Whoever Introduces Into Our Matter What Is Not of It
- **Sample Scope:** `preliminary_partial` (18 primary routes across 7 collections (al-Bukhari's Sahih and Khalq Af'al al-'Ibad, Muslim, Abu Dawud, Ibn Majah, al-Daraqutni, Ahmad), all from 'A'ishah through al-Qasim ibn Muhammad and Sa'd ibn Ibrahim. Al-Bukhari's two suspended notes and further parallels cited by the editors (Ibn Hibban, Abu 'Awanah, Ibn Abi 'Asim, Abu Ya'la, al-Tayalisi, al-Bayhaqi and others) are not yet mapped, so the tree may grow.)
- **Routes Analyzed:** 18 | **Unique Nodes:** 30 | **Direct Companion Branches:** 1
- **Common Link (CL):** Sa'd ibn Ibrahim al-Zuhri (سعد بن إبراهيم الزهري, d. 125 AH, 2 direct students)
- **Partial Common Links (PCLs):** Ibrahim ibn Sa'd al-Zuhri (9 students), 'Abd Allah ibn Ja'far al-Makhrami (7 students), Muhammad ibn al-Sabbah al-Dulabi (2 students), Abu 'Amir al-'Aqadi (2 students)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Sa'd ibn Ibrahim al-Zuhri (d. 125 AH, 2 direct students): ICMA can test circulation back to Sa'd ibn Ibrahim al-Zuhri's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Sa'd ibn Ibrahim al-Zuhri back to the Prophet ﷺ.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.728` vs. Cross-branch = `0.352`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_AISHAH["'A'ishah bint Abi Bakr al-Siddiq (d. 57 AH) / عائشة بنت أبي بكر الصديق"]
    NAR_QASIM_MUHAMMAD["al-Qasim ibn Muhammad ibn Abi Bakr (d. 106 AH) / القاسم بن محمد بن أبي بكر"]
    NAR_SAD_IBRAHIM["Sa'd ibn Ibrahim al-Zuhri (d. 125 AH) [CL] / سعد بن إبراهيم الزهري"]
    NAR_IBRAHIM_SAD["Ibrahim ibn Sa'd al-Zuhri (d. 185 AH) [PCL] / إبراهيم بن سعد الزهري"]
    NAR_ABDULLAH_JAFAR_MAKHRAMI["'Abd Allah ibn Ja'far al-Makhrami (d. 170 AH) [PCL] / عبد الله بن جعفر المخرمي"]
    NAR_YAQUB_BUKHARI_TEACHER["Ya'qub (al-Dawraqi or Ibn Humayd ibn Kasib) / يعقوب (الدورقي أو ابن حميد بن كاسب)"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_MUHAMMAD_SABBAH_DULABI["Muhammad ibn al-Sabbah al-Dulabi (d. 227 AH) [PCL] / محمد بن الصباح الدولابي"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_ABDULLAH_AWN_HILALI["'Abd Allah ibn 'Awn al-Hilali (d. 232 AH) / عبد الله بن عون الهلالي"]
    NAR_ABU_AMIR_AQADI["Abu 'Amir al-'Aqadi (d. 204 AH) [PCL] / أبو عامر العقدي"]
    NAR_ISHAQ_RAHUYAH["Ishaq ibn Rahuyah (d. 238 AH) / إسحاق بن راهويه"]
    NAR_ABD_HUMAYD["'Abd ibn Humayd al-Kassi (d. 249 AH) / عبد بن حميد الكسي"]
    NAR_ALA_ABD_JABBAR["al-'Ala' ibn 'Abd al-Jabbar al-'Attar (d. 212 AH) / العلاء بن عبد الجبار العطار"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    NAR_MUHAMMAD_ISA_TABBA["Muhammad ibn 'Isa ibn al-Tabba' (d. 224 AH) / محمد بن عيسى ابن الطباع"]
    NAR_MUHAMMAD_UTHMAN_UTHMANI["Abu Marwan Muhammad ibn 'Uthman al-'Uthmani (d. 241 AH) / أبو مروان محمد بن عثمان العثماني"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    NAR_AHMAD_IBRAHIM_MAWSILI["Ahmad ibn Ibrahim al-Mawsili (d. 236 AH) / أحمد بن إبراهيم الموصلي"]
    NAR_ABDULLAH_MUHAMMAD_BAGHAWI["Abu al-Qasim al-Baghawi (d. 317 AH) / أبو القاسم البغوي"]
    COL_DARAQUTNI["Sunan al-Daraqutni (d. 385 AH) / سنن الدارقطني"]
    NAR_ISHAQ_IBRAHIM_MARWAZI["Ishaq ibn Abi Isra'il al-Marwazi (d. 245 AH) / إسحاق بن أبي إسرائيل المروزي"]
    NAR_ISHAQ_ISA_TABBA["Ishaq ibn 'Isa ibn al-Tabba' (d. 214 AH) / إسحاق بن عيسى ابن الطباع"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_GHUNDAR["Muhammad ibn Ja'far (Ghundar) (d. 193 AH) / محمد بن جعفر غندر"]
    NAR_IBN_MAHDI["'Abd al-Rahman ibn Mahdi (d. 198 AH) / عبد الرحمن بن مهدي"]
    NAR_YAZID_HARUN["Yazid ibn Harun (d. 206 AH) / يزيد بن هارون"]
    NAR_HAMMAD_KHALID_KHAYYAT["Hammad ibn Khalid al-Khayyat / حماد بن خالد الخياط"]
    NAR_YAQUB_IBRAHIM_SAD["Ya'qub ibn Ibrahim ibn Sa'd al-Zuhri (d. 208 AH) / يعقوب بن إبراهيم بن سعد الزهري"]
    COMP_AISHAH --> |18 routes| NAR_QASIM_MUHAMMAD
    NAR_ABDULLAH_AWN_HILALI --> COL_MUSLIM
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> |2 routes| NAR_ABU_AMIR_AQADI
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_ALA_ABD_JABBAR
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_GHUNDAR
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_HAMMAD_KHALID_KHAYYAT
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_IBN_MAHDI
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_ISHAQ_ISA_TABBA
    NAR_ABDULLAH_JAFAR_MAKHRAMI --> NAR_MUHAMMAD_ISA_TABBA
    NAR_ABDULLAH_MUHAMMAD_BAGHAWI --> |2 routes| COL_DARAQUTNI
    NAR_ABD_HUMAYD --> COL_MUSLIM
    NAR_ABU_AMIR_AQADI --> NAR_ABD_HUMAYD
    NAR_ABU_AMIR_AQADI --> NAR_ISHAQ_RAHUYAH
    NAR_AHMAD_IBRAHIM_MAWSILI --> NAR_ABDULLAH_MUHAMMAD_BAGHAWI
    NAR_ALA_ABD_JABBAR --> COL_BUKHARI
    NAR_GHUNDAR --> COL_AHMAD
    NAR_HAMMAD_KHALID_KHAYYAT --> COL_AHMAD
    NAR_IBN_MAHDI --> COL_AHMAD
    NAR_IBRAHIM_SAD --> NAR_ABDULLAH_AWN_HILALI
    NAR_IBRAHIM_SAD --> NAR_AHMAD_IBRAHIM_MAWSILI
    NAR_IBRAHIM_SAD --> NAR_ISHAQ_IBRAHIM_MARWAZI
    NAR_IBRAHIM_SAD --> NAR_MUHAMMAD_ISA_TABBA
    NAR_IBRAHIM_SAD --> |2 routes| NAR_MUHAMMAD_SABBAH_DULABI
    NAR_IBRAHIM_SAD --> NAR_MUHAMMAD_UTHMAN_UTHMANI
    NAR_IBRAHIM_SAD --> NAR_YAQUB_BUKHARI_TEACHER
    NAR_IBRAHIM_SAD --> NAR_YAQUB_IBRAHIM_SAD
    NAR_IBRAHIM_SAD --> NAR_YAZID_HARUN
    NAR_ISHAQ_IBRAHIM_MARWAZI --> NAR_ABDULLAH_MUHAMMAD_BAGHAWI
    NAR_ISHAQ_ISA_TABBA --> COL_AHMAD
    NAR_ISHAQ_RAHUYAH --> COL_MUSLIM
    NAR_MUHAMMAD_ISA_TABBA --> |2 routes| COL_ABU_DAWUD
    NAR_MUHAMMAD_SABBAH_DULABI --> COL_ABU_DAWUD
    NAR_MUHAMMAD_SABBAH_DULABI --> COL_MUSLIM
    NAR_MUHAMMAD_UTHMAN_UTHMANI --> COL_IBN_MAJAH
    NAR_QASIM_MUHAMMAD --> |18 routes| NAR_SAD_IBRAHIM
    NAR_SAD_IBRAHIM --> |8 routes| NAR_ABDULLAH_JAFAR_MAKHRAMI
    NAR_SAD_IBRAHIM --> |10 routes| NAR_IBRAHIM_SAD
    NAR_YAQUB_BUKHARI_TEACHER --> COL_BUKHARI
    NAR_YAQUB_IBRAHIM_SAD --> COL_AHMAD
    NAR_YAZID_HARUN --> COL_AHMAD
    PROPHET --> |18 routes| COMP_AISHAH
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_AISHAH fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_QASIM_MUHAMMAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAD_IBRAHIM fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_IBRAHIM_SAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABDULLAH_JAFAR_MAKHRAMI fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YAQUB_BUKHARI_TEACHER fill:#64748b,stroke:#475569,color:#ffffff
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUHAMMAD_SABBAH_DULABI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABDULLAH_AWN_HILALI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_AMIR_AQADI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ISHAQ_RAHUYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_HUMAYD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALA_ABD_JABBAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUHAMMAD_ISA_TABBA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUHAMMAD_UTHMAN_UTHMANI fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_AHMAD_IBRAHIM_MAWSILI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABDULLAH_MUHAMMAD_BAGHAWI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_DARAQUTNI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ISHAQ_IBRAHIM_MARWAZI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ISHAQ_ISA_TABBA fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_GHUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_MAHDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_HARUN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HAMMAD_KHALID_KHAYYAT fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAQUB_IBRAHIM_SAD fill:#15803d,stroke:#166534,color:#ffffff
```

## Narrator Check (2026-12-22)

Narrator evidence pass (2026-12-22). The research step added sources only. The fixes under `### Changes Made` followed on Q's approval. No chain, transmission term, slug or working grade changed.

| Book | Found | Searched, no entry | Unsure |
| :--- | ---: | ---: | ---: |
| Tahdhib al-Kamal (`3722`) | 1 | 1 | 0 |
| Mizan al-I'tidal (`1692`) | 3 | 9 | 1 |
| Taqrib al-Tahdhib (`8609`) | 0 | 1 | 0 |

Scope: 14 of the folio's 30 IDs lacked at least one of the three books, 16 pairs in all: 4 found, 11 searched and absent, 1 unsure. The unsure pair is `NAR_YAQUB_BUKHARI_TEACHER` in Mizan: Ibn Kasib has an entry there and al-Dawraqi has none, so it depends on the open identity. A second pass then read the open tags of `01` and `02`. Every new quote used in the registry, the JSON and this section was checked by script against its cited page; «خطأ قبيح» is quoted from `01`.

### New Defect Notes

- **`NAR_MUHAMMAD_ISA_TABBA` (R8, R9), tadlis:** Abu Dawud: «وكان ربما دلس» (26/263, `3722/14012`). It is occasional, and in both routes he says «حدثنا», so they are not touched.
- **`NAR_GHUNDAR` (R14), outside Shu'bah:** Abu Hatim: «هو في غير شعبة، يكتب حديثه ولا يحتج به» (Mizan 3/502, `1692/1853`). Al-Mizzi has from him «كان صدوقا وكان مؤديا، وفي حديث شعبة ثقة» (25/8, `3722/13102`), and the editor says of the Mizan form «ولم نقف على قول أبي حاتم هذا في الكتب المتقدمة» (25/10, `3722/13104`). R14 is from al-Makhrami, not Shu'bah, but Ibn Mahdi (R15), Abu 'Amir (R4, R5) and others agree with him.
- **`NAR_MUHAMMAD_UTHMAN_UTHMANI` (R10):** Salih Jazarah: «ثقة، إلا أنه يروي عن أبيه المناكير»; al-Hakim: «في حديثه بعض المناكير» (Mizan 3/640, `1692/1991`). Al-Dhahabi: «نكارتها من قبل أبيه» (3/641, `1692/1992`). Ibn Hibban: «يخطئ ويخالف» (Tahdhib al-Kamal 26/83, `3722/13832`). R10 is from Ibrahim ibn Sa'd, not from his father.
- **`NAR_ABDULLAH_JAFAR_MAKHRAMI` (R4 to R6, R8, R13 to R15, R17):** Ibn Ma'in: «ليس به بأس، صدوق، وليس بثبت» (14/374, `3722/7303`). Ibn Hibban, as al-Dhahabi quotes him: «كثير الوهم وأنه مستحق الترك» (2/403, `1692/1070`). Al-Dhahabi concludes: «وهو كما قال أبو حاتم والنسائي: ليس به بأس» (same page, `1692/1070`).
- **`NAR_ISHAQ_IBRAHIM_MARWAZI` (R12):** al-Baghawi: «كان ثقة مأمونا، إلا أنه كان قليل العقل» (2/403, `3722/885`). Al-Saji: «تركوه لموضع الوقف: وكان صدوقا» (2/403, `3722/885`), a doctrinal objection only. Al-Dhahabi replies: «قل من ترك الأخذ عنه» (Mizan 1/182, `1692/182`).
- **`NAR_YAQUB_BUKHARI_TEACHER` (R1), the evidence:**
  - Al-Mizzi prefers Ibn Kasib: «والأول أشبه، فإنه قد روى عنه في كتاب" أفعال العباد"» (32/320, `3722/17435`). He adds: «وباقي الأقوال محتملة، إلا قول من قال يعقوب بن إبراهيم بن سعد فإنه ليس بصحيح، فإن البخاري لم يلقه» (32/321, `3722/17436`).
  - Al-Dhahabi: «والظاهر أنه ابن كاسب. وقائل يقول: هو يعقوب بن إبراهيم الدورقي» (Mizan 4/451, `1692/2481`). He quotes al-Bukhari's chain with «حدثنا يعقوب بن إبراهيم», while R1 has only «يعقوب».
  - Al-'Ayni reports: «وزعم أبو نعيم أنه يعقوب بن إبراهيم، وذكر الكلاباذي والحاكم أنه يعقوب بن حميد» (13/274, `5756/3987`).
  - The critics on Ibn Kasib are divided. Ibn Ma'in through Mudar: «قال مضر بن محمد الأسدي، عن يحيى بن معين: ثقة» (32/321, `3722/17436`). Abu Hatim: «وقال أبو حاتم: ضعيف الحديث» (32/322, `3722/17437`). Al-Bukhari: «لم نر إلا خيرا، هو في الأصل صدوق» (32/322, `3722/17437`). These are not attached to the record of R1's shaykh.
- **'Ilal of al-Daraqutni #3591, on the al-Zuhri variant:** «فرواه سهل بن صقير الخلاطي، عن إبراهيم بن سعد، عن الزهري، عن القاسم، عن عائشة ووهم في ذكر الزهري» (14/239, `9082/5788`). Then: «وأما غيره، فرووه، عن إبراهيم بن سعد، عن أبيه، عن القاسم، عن عائشة» (14/239, `9082/5788`). The error is put on Sahl ibn Suqayr, which agrees with «خطأ قبيح» in the Sunan (`9771/4251`).

### Changes Made

Made in `narrators-registry.json` and this folio's JSON. Working grades stay with the Taqrib.

- **`NAR_QASIM_MUHAMMAD`:** 106 AH stays, now disputed, with 101, 102, 105, 107, 108, 109, 112 and 117 as alternatives (23/435, `3722/12323`). The last is a guess of Nuh ibn Habib: «وأظنه سنة سبع عشرة ومئة». Sight loss is now yes, from al-Waqidi on the same page: «وكان قد ذهب بصره». It is not a defect.
- **`NAR_YAZID_HARUN`:** sight loss is now yes, from al-'Ijli: «وكان قد عمي» (32/267, `3722/17382`). It is not a defect. His Tahdhib al-Kamal entry is 32/261 (`3722/17376`), printed as #7016 where the order requires #7061.
- **`NAR_MUHAMMAD_ISA_TABBA`:** the tadlis flag is now yes, with a note that it is occasional.
- **`NAR_ABDULLAH_AWN_HILALI`, death:** 232 AH stays, with 231 as alternative: «وقيل: مات سنة إحدى وثلاثين ومئتين» (15/405, `3722/7890`).
- **`NAR_MUHAMMAD_UTHMAN_UTHMANI`, death:** 241 AH stays, with 240 as alternative. Ibn Hibban: «مات بمكة في آخر سنة أربعين، أو أول سنة إحدى وأربعين ومئتين» (26/83, `3722/13832`).
- **`NAR_HAMMAD_KHALID_KHAYYAT`, death:** tag closed as unrecorded. No year is given in the Taqrib, in Tahdhib al-Kamal (`3722/3456` to `3459`), in Tarikh Baghdad (`736/4907` to `4910`) or in Tarikh al-Islam (`12397/6776`, `12397/7252`).
- **`NAR_IBRAHIM_SAD`:** the critic of his hearing from al-Zuhri is now named. Salih ibn Muhammad, Jazarah: «سماعه من الزهري ليس بذاك، لأنه كان صغيرا حين سمع من الزهري» (2/92, `3722/574`). It is limited to al-Zuhri. His year 185 is supported by a student, printed as Marwan al-'Uthmani: «سمعت من إبراهيم بن سعد سنة خمس وثمانين ومئة، ومات بعد ذلك» (2/93, `3722/575`).
- **`NAR_ABDULLAH_MUHAMMAD_BAGHAWI`:** the link to al-Daraqutni is settled (see below). His own verdict on his shaykh: «ثقة جبل إمام من الأئمة ثبت، أقل المشايخ خطأ» (11/332, `736/6257`). The criticism of Ibn 'Adi and al-Sulaymani is shown with the reply of al-Dhahabi.
- **References and critics:** volume, page and number for the Tahdhib al-Kamal and Mizan references of all narrators of the folio, and short verdicts for 13 of them. `NAR_ABDULLAH_JAFAR_MAKHRAMI`, `NAR_MUHAMMAD_UTHMAN_UTHMANI`, `NAR_ABDULLAH_MUHAMMAD_BAGHAWI`, `NAR_ISHAQ_IBRAHIM_MARWAZI` and `NAR_GHUNDAR` now show the disagreement of the critics.
- **Folio JSON:** the two hidden defects on the al-Zuhri variant and on Ya'qub, the note of R4 and the notes of the narrators above. The old note on al-'Uthmani counted nine other students of Ibrahim ibn Sa'd; the tree has nine with him, so it now says eight. R1 still needs primary verification.

### Open Tags Settled

Tags that stand in `01` and `02` on these points are superseded by this list.

- **R2, R7, `NAR_MUHAMMAD_SABBAH_DULABI`:** al-Mizzi names him with the nisbah of R7: «محمد بن الصباح الدولابي، أبو جعفر البغدادي البزاز» (25/388, `3722/13482`). His teachers: «روى عن: إبراهيم بن سعد (م د)» (25/388, `3722/13482`). His students: «روى عنه: البخاري (ت)، ومسلم، وأبو داود» (25/389, `3722/13483`). Under Ibrahim ibn Sa'd: «ومحمد بن الصباح الدولابي (م د)» (2/90, `3722/572`). Al-Jarjara'i is excluded, since his students are «روى عنه: أبو داود، وابن ماجه» (25/386, `3722/13480`), without Muslim, and his teachers do not include Ibrahim ibn Sa'd (`3722/13479`).
- **R3, `NAR_ABDULLAH_AWN_HILALI`:** «روى عن: إبراهيم بن سعد (م)» (15/402, `3722/7887`); «روى عنه: مسلم» (15/403, `3722/7888`); and under Ibrahim ibn Sa'd «وعبد الله بن عون الهلالي الخراز» (2/89, `3722/571`).
- **R4, `NAR_ISHAQ_RAHUYAH`:** al-Mizzi on this very Hadith: «رواه مسلم عن إسحاق بن راهويه وعبد بن حميد، جميعا عن العقدي» (18/369, `3722/9403`). Also «وإسحاق بن راهويه (خ م س)» (18/366, `3722/9400`) under Abu 'Amir, and «وأبي عامر عبد الملك بن عمرو العقدي (خ م س)» (2/374, `3722/856`) under Ibn Rahuyah.
- **R5, `NAR_ABD_HUMAYD`:** the same statement of al-Mizzi (18/369, `3722/9403`), and «وأبي عامر العقدي (م)» (18/526, `3722/9560`) among his teachers.
- **R8, `NAR_MUHAMMAD_ISA_TABBA` from al-Makhrami:** «وعبد الله بن جعفر المخرمي (د)» (26/259, `3722/14008`); and under al-Makhrami «ومحمد بن عيسى، ابن الطباع (د)» (14/374, `3722/7303`).
- **R9, `NAR_MUHAMMAD_ISA_TABBA` from Ibrahim ibn Sa'd:** «روى عن: إبراهيم بن سعد (د)» (26/259, `3722/14008`); and under Ibrahim «ومحمد ابن عيسى ابن الطباع (د)» (2/90, `3722/572`). Abu Dawud is his student: «روى عنه: البخاري تعليقا، وأبو داود» (26/260, `3722/14009`).
- **R11, `NAR_AHMAD_IBRAHIM_MAWSILI`:** «روى عن: إبراهيم بن سعد بن إبراهيم بن عبد الرحمن بن عوف الزهري المدني» (1/245, `3722/204`); «وأبو القاسم عبد الله بن محمد ابن عبد العزيز البغوي» (1/246, `3722/205`). Al-Mizzi also has this Hadith with his own chain through al-Baghawi from both shaykhs: «حدثنا عبد الله بن محمد البغوي، قال: حدثنا أحمد بن إبراهيم الموصلي، وإسحاق بن إبراهيم المروزي، فرقهما، قالا: حدثنا إبراهيم بن سعد عن أبيه، عن القاسم، عن عائشة» (18/465, `3722/9499`). It is a parallel, not a new route.
- **R12, `NAR_ISHAQ_IBRAHIM_MARWAZI` is Ibn Abi Isra'il:** «إسحاق بن أبي إسرائيل، واسمه إبراهيم بن كامجر المروزي» (2/398, `3722/880`); «روى عن إبراهيم بن سعد الزهري» (2/399, `3722/881`); «وعبد الله بن محمد بن عبد العزيز البغوي» (2/400, `3722/882`). Al-Baghawi's own teachers in the Siyar: «وإسحاق بن أبي إسرائيل المروزي» (14/442, `10906/9147`). Ibn Rahuyah is excluded, since his teacher list opens «روى عن: إبراهيم بن الحكم بن أبان العدني، وأزهر بن سعد السمان البصري (م س)» (2/373, `3722/855`), without Ibrahim ibn Sa'd.
- **R15, `NAR_IBN_MAHDI`:** «وعبد الرحمن بن مهدي (س)» (14/373, `3722/7302`) under al-Makhrami; «وعبد الله بن جعفر المخرمي (س)» (17/432, `3722/8983`) under Ibn Mahdi. Ahmad is his student: «وأحمد بن محمد بن حنبل (م د س)» (17/433, `3722/8984`).
- **R16, `NAR_YAZID_HARUN`:** «وإبراهيم بن سعد الزهري (م)» (32/262, `3722/17377`); «ويزيد بن هارون (م)» (2/90, `3722/572`); and Ahmad is his student, «وأحمد بن حنبل (د)» (32/264, `3722/17379`).
- **R18, `NAR_YAQUB_IBRAHIM_SAD`:** «روى عن: أبيه إبراهيم بن سعد (خ م د ت س)» (32/308, `3722/17423`); «وابنه يعقوب بن إبراهيم بن سعد (خ م د ت س)» (2/90, `3722/572`); and Ahmad is his student, «روى عنه: أحمد بن حنبل (م د)» (32/309, `3722/17424`).
- **R11, R12, al-Daraqutni from al-Baghawi:** Tarikh Baghdad: «وأبو بكر بن شاذان، والدارقطني، وابن شاهين» (11/326, `736/6251`). Siyar: «وأبو الحسن الدارقطني» (14/442, `10906/9147`).
- **Al-Makhrami's death, 170 AH:** al-Waqidi: «ومات بالمدينة سنة سبعين ومئة، وهي السنة التي استخلف فيها هارون، وكان له يوم مات بضع وسبعون سنة» (14/375, `3722/7304`). Khalifah and Ya'qub ibn Shaybah agree: «وكذلك قال خليفة بن خياط في تاريخه وفاته، ويعقوب بن شيبة في تاريخ وفاته، ومبلغ سنه» (14/376, `3722/7305`). Al-Dhahabi: «مات سنة سبعين ومائة» (2/403, `1692/1070`).
- **Al-Dawraqi's death, 252 AH (one candidate for R1):** al-Sarraj: «ولد سنة ست وستين ومئة، وكان بينه وبين أخيه سنتان، ومات سنة اثنتين وخمسين ومئتين» (32/314, `3722/17429`).
- **Al-Qasim al-Fariqi, Su'alat Hamzah #362:** read directly: «وسألته عن القاسم بن عبد الرحمن أبي محمد الفارقي القاضي برأس العين فقال ثقة» (1/251, `2491/249`). The original adds «القاضي», which the quotation in `02` lacks.
- **Abu Sulayman al-Harrani, Tarikh Baghdad #655:** Ibn Abi al-Fawaris: «توفي يوم الثلاثاء لعشر بقين من شهر رمضان سنة سبع وخمسين وثلاثمائة» (3/35, `736/949`). The praise is also his, not al-Khatib's: «وكان شيخا ثقة مستورا حسن المذهب» (3/35, `736/949`).
- **Al-Zuhri, Mizan #8171:** he does have an entry: «محمد بن مسلم الزهري الحافظ الحجة. كان يدلس في النادر» (4/40, `1692/2070`). The rare tadlis was already in the registry.

### Considered and Left Unchanged

- R1, the identity of Ya'qub: open, with no grade or year. Ibrahim ibn Sa'd's student list keeps him apart: «ويعقوب بن حميد بن كاسب (عخ ق)، ويعقوب بن محمد الزهري (ق)، ويعقوب (خ) غير منسوب» (2/90, `3722/572`). Al-'Ayni says «ومال المزي إلى: أنه يعقوب بن إبراهيم الدورقي» (17/98, `5756/5046`), but al-Mizzi's own text prefers Ibn Kasib (32/320, `3722/17435`); al-'Ayni may mean another book [Needs Primary Verification].
- R13, R14, R17, the link from al-Makhrami: Ishaq ibn 'Isa, Ghundar and Hammad ibn Khalid are not in his student list (`3722/7302` to `7303`), nor is he in their teacher lists (`3722/944` to `945`, `3722/13099` to `13100`, `3722/3457`). Al-Khatib does not have it for Ishaq (`736/3877`) or Hammad (`736/4907` to `4910`). It rests on Ahmad's chains. R13 and R14 name al-Makhrami or his family; R17 has only 'Abd Allah ibn Ja'far. The tag stays for R13 and R17 [Needs Primary Verification].
- Al-Makhrami, 190 AH: found only in Ibn Manzur's abridgement of Ibn 'Asakir (12/92, `3118/4088`), with no named authority and with 170 as the second report. It was not added as an alternative. This page was read in the research step but is not in the local cache, so it is not quoted here.
- `NAR_ISHAQ_RAHUYAH`, late change: Abu Dawud: «إسحاق بن راهويه تغير قبل أن يموت بخمسة أشهر» (1/183, `1692/183`). Al-Dhahabi answers on the same page that the error may come from someone after him, «فيجوز أن يكون الخطأ ممن بعد إسحاق», or from his narrating by memory, «فلعله اشتبه عليه» (`1692/183`). The flag stays no, as in Folios 07 and 09.
- `NAR_YAZID_HARUN`, tadlis: he says of himself «ما دلست حديثا قط إلا حديثا واحدا عن عوف فما بورك لي فيه» (32/268, `3722/17383`). One admitted case; the flag stays no.
- `NAR_ABDULLAH_AWN_HILALI`: «وقال الدارقطني: كان كثير الشك» (15/404, `3722/7889`) is al-Daraqutni's remark in the 'Ilal, second hand in the editor's footnote. In the text al-Daraqutni calls him reliable. No change was made.
- `NAR_GHUNDAR` and Ibn Abi 'Arubah: the editor's footnote quotes from Ibn Hajar's Tahdhib that Ibn Mahdi told 'Amr ibn al-'Abbas not to write these reports from him: «ان غندرا سمع منه بعد الاختلاط» (25/10, `3722/13104`). This is the confusion of Ibn Abi 'Arubah, not of Ghundar, and does not touch R14.
- Ibn Kasib's death is printed «قال البخاري: مات سنة أربعين أو إحدى وأربعين ومئة» (32/323, `3722/17438`). The century is a misprint for 240 or 241; al-Dhahabi has «مات ابن كاسب سنة إحدى وأربعين ومائتين» (4/451, `1692/2481`).
- Sahl ibn Suqayr and al-Qasim al-Fariqi: no death year was found for either. For Sahl, Tahdhib al-Kamal (`3722/5967` to `5969`) and Tarikh al-Islam (`12397/8250`) were read [Needs Primary Verification].
- The suspended strand of 'Abd al-Wahid ibn Abi 'Awn: al-Mizzi gives it with a connected chain of his own: «حدثنا عبد الله بن محمد البغوي، قال حدثنا عبد الأعلى بن حماد، قال: حدثنا عبد العزيز - وهو ابن محمد، عن عبد الواحد بن أبي عون، عن سعد بن إبراهيم، عن القاسم، عن عائشة» (18/465, `3722/9499`), continuing on 18/466. It was not added as a route.

### Critics' Verdicts for Reused Narrators

The archive script does not write to the `###` sections of `02`, where narrators reused from earlier folios stand, and `sources-index.json` keeps only the opening quote. Their verdicts are kept here.

- **`NAR_GHUNDAR`**, Tahdhib al-Kamal #5120, 25/5 to 9 (`3722/13099`)
  - Ibn Ma'in, 25/7 (`3722/13101`): «كان من أصح الناس كتابا، وأراد بعضهم أن يخطئه فلم يقدر عليه»
  - 'Ali ibn al-Madini, 25/7 (`3722/13101`): «هو أحب إلي من عبد الرحمن في شعبة»
  - 'Abd al-Rahman ibn Mahdi, 25/8 (`3722/13102`): «قال عبد الرحمن بن مهدي: غندر في شعبة أثبت مني»
  - 'Abd Allah ibn al-Mubarak, 25/8 (`3722/13102`): «إذا اختلف الناس في حديث شعبة فكتاب غندر حكم بينهم»
  - Abu Hatim, 25/8 (`3722/13102`): «كان صدوقا وكان مؤديا، وفي حديث شعبة ثقة»
  - Ibn Hibban, 25/8 (`3722/13102`): «كان من خيار عباد الله على غفلة فيه»
  - Abu Dawud and Ibn Hibban (death), 25/9 (`3722/13103`): «مات في ذي القعدة سنة ثلاث وتسعين ومئة»
  - Ibn Sa'd (death), 25/9 (`3722/13103`): «مات سنة أربع وتسعين ومئة»
- **`NAR_GHUNDAR`**, Mizan al-I'tidal #7324, 3/502 (`1692/1853`)
  - Al-Dhahabi, 3/502 (`1692/1853`): «أحد الاثبات المتقنين، ولا سيما في شعبة»
  - Abu Hatim, 3/502 (`1692/1853`): «قال أبو حاتم: هو في غير شعبة، يكتب حديثه ولا يحتج به»
  - Ibn Ma'in, 3/502 (`1692/1853`): «كان غندر أصح الناس كتابا، أراد بعض الناس أن يخطئه فلم يقدر»
  - Unnamed («وقيل»), 3/502 (`1692/1853`): «وقيل: كان مغفلا»

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** none.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 7 narrators.


---

## Stage 1 Comprehensive Expansion Analysis (`R1` to `R48`, 2026-12-25)

*Note: The analyzer output block above reflects the prior 18-route JSON (`man-ahdatha-fi-amrina.json`). Stage 2 will update the JSON with `R19` to `R48` and re-run automated chain analysis to produce updated deterministic Mermaid diagrams and Jaccard metrics.*

---

## Stage 2 Determination & Artifact Sync (`R1` to `R49`, 2026-12-25)

### Official Dual-Lens Summary (49 Routes Across 21 Collections)
- **Classical Hadith Science (`classical_route_status`):** `standalone_valid`: **38** (including new direct primary route `R49`, *Musnad Ishaq ibn Rahawayh* `#979`, `13159/883`, 2/419); `corroborative_only`: **4** (`R25`, `R29`, `R41`, and `R46` moved after verifying `NAR_IBN_SIMSAR`); `needs_verification`: **6** (`R22`, `R33`, `R35`, `R45`, `R47`, `R48`); `rejected`: **1** (`R23`, al-Daraqutni's al-Zuhri error).
- **Secular ICMA (`icma_route_role`):** `independent_branch`: **40** (38 counted plus `R45` and `R48` currently `needs_verification`); `single_strand`: **5** (`R22`, `R25`, `R29`, `R33`, `R41`); `text_stub`: **3** (`R35`, `R46`, `R47`); `excluded_anachronism`: **1** (`R23`).
- **Legacy Taxonomy Check:** Zero legacy catch-all route status labels remain anywhere in `man-ahdatha-fi-amrina.json` or in this Stage 2 section.

### Refreshed Deterministic automated chain analysis Metrics (2026-12-25)
- Command: automated validation checks and `analyze --routes counted`
- **Validation:** `Errors: 0 | Warnings: 4 | Deprecations: 0` (pre-existing warnings only on `R5`, `R23`, `R35`; zero new warnings from `R49` or `R46`).
- **Counted Run (`standalone_valid` + `corroborative_only`):**
  - **Routes Analyzed:** **42** | **Unique Nodes:** **79** | **Direct Companion Branches:** **1** (`1 branched, 0 single-strand`)
  - **Set Aside (7):** `needs_verification / independent_branch`: `R45`, `R48`; `needs_verification / single_strand`: `R22`, `R33`; `needs_verification / text_stub`: `R35`, `R47`; `rejected / excluded_anachronism`: `R23`.
  - **Skipped `text_stub` (Kept in Tree, Excluded from Wording Math):** `R46`
  - **Combined Chains (`تحويل: ح`):** `R8` (`1 duplicate merged pair(s) deduplicated`)
  - **Common Link (CL):** `Sa'd ibn Ibrahim al-Zuhri (سعد بن إبراهيم الزهري, d. 125 AH, 3 direct students)` (terminus ante quem only; single strand above Sa'd through al-Qasim to 'A'ishah).
  - **Strict PCLs:** `Ibrahim ibn Sa'd al-Zuhri (16 students)`, `'Abd Allah ibn Ja'far al-Makhrami (11 students)`, `Abu 'Amir al-'Aqadi (4 students)`, `'Abd al-'Aziz ibn Muhammad al-Darawardi (2 students)`, `'Abdullah ibn Maslamah al-Qa'nabi (2 students)`.
  - **Wording Correlation (41 non-stub counted routes):** Cleaned tokens Intra = `0.772` vs. Cross = `0.420`; Bigrams Intra = `0.665` vs. Cross = `0.086`; Distinctive phrases Intra = `0.667` vs. Cross = `0.030`.
- **Sensitivity Check (All 49 Routes):** `105` nodes, `1` Companion branch, CL shifts to `al-Qasim ibn Muhammad ibn Abi Bakr (d. 106 AH, 3 direct students)`, intra-branch `0.576` vs. cross-branch `0.284`.

### Newly Indexed Collection Sweep Closures (2026-12-25)
1. **`13159` (*Musnad Ishaq ibn Rahawayh*, `#979`, vol. 2 p. 419, `page_id: 883`):** Mapped as **`R49`** (`standalone_valid` / `independent_branch`), terminating directly on canonical `NAR_ISHAQ_RAHUYAH` (`d. 238 AH`). Preserves full wording `«مَنْ عَمِلَ بِغَيْرِ عَمَلِنَا فَهُوَ رَدٌّ»` and the bequest story, with print/copyist slip `مِنْ وَلَدِ الْمِسْوَرِ بْنِ مُحَمَّدٍ` noted against `المسور بن مخرمة` (`R13`).
2. **`10631` (*al-Muntakhab min Musnad 'Abd ibn Humayd*, 846 pages):** Confirmed absent; selected abridgement omits `'Abd ibn Humayd`'s full *Musnad* route transmitted by Muslim in `R5`.
3. **`13068` (*al-Mu'jam al-Saghir*, al-Tabarani, 1378 pages):** Confirmed absent.
4. **`5562` (*al-Musnad al-Mustakhraj 'ala Sahih Muslim*, Abu Nu'aym, 1426 pages):** Extant printed edition terminates at `باب في الإحداد` (`#3516`, vol. 4 p. 173, `page_id: 1425`, colophon `تم الجزء إن شاء الله وهو آخر الكتاب`), never reaching *Kitab al-Aqdiyah* (`Sahih Muslim #1718`).

### Stage 2 Rijal & Guardrail Updates (2026-12-25)
- **Resolved:** `NAR_IBN_SIMSAR` (`weak`, d. Safar 433 AH, `R46` moved to `corroborative_only`); `NAR_UTHMAN_SAID_DARIMI` (`thiqah`, d. Dhu al-Hijjah 280 AH, *Siyar* praise + student link verified; *al-Jarh wa al-Ta'dil* 6/153 pending).
- **Partially resolved:** `NAR_MUHAMMAD_AHMAD_MAMUN` (`unknown`, d. Rabi' al-Awwal 428 AH, al-Habbal unexplained remark `تُكلِّم في حديثه ومذهبه`); `NAR_AHMAD_YAHYA_SABIRI` (`unknown`, d. 254 AH, explicit grade pending *Tarikh Jurjan* `#14`).
- **Bonus death years & critics:** `NAR_UBAYD_KHALAF_BAZZAR` (`d. Rajab 293 AH`; legacy `02` header typo `d285` corrected while keeping registry slug stable), `NAR_FIRABRI` (`d. 20 Shawwal 320 AH`), `NAR_AHMAD_IBRAHIM_ABI_RIJAL` (`b. 1 Sha'ban 249 AH, d. 15 Jumada al-Akhirah 330 AH`), `NAR_HUSAYN_JAFAR_QATTAT` (`d. 291 AH`), `NAR_ABD_RAHMAN_SHAYBAH` (added Abu Bakr ibn Abi Dawud `ضعيف`, `12397/8312`).
- **Guardrail note (`NAR_ZUFAR_AQIL_FIHRI`):** Sole listing in Ibn Hibban's *al-Thiqat* (`5816/2450`, vol. 6 p. 338) never proves reliability (`توثيق`). Remains `unknown` and `[Needs Primary Verification]`.
- **Remaining `[Needs Primary Verification]` late transmitters (4):** `NAR_ABU_SHURAHBIL` (do not merge with al-Yamami), `NAR_ALI_MUHAMMAD_AZADMARD`, `NAR_AHMAD_HASAN_DARI`, `NAR_ABU_SAD_HUMAYDI` (homonym warning: do not merge with al-Humaydi d. 219 AH or Andalusian al-Humaydi d. 488 AH).
- **Non-Conflation Check & Open Study Note:** Classical Hadith science evaluates transmitted reliability and corroboration while secular ICMA measures minimum provable circulation windows (`terminus ante quem` only); neither lens overrides the other. Space preserved for Q's custom Dual-Lens Synthesis notes once study guides are completed.

### Historical Stage 1 Snapshot (From 18 Routes to 48 Routes, Superseded by Stage 2 Above)
1. **Above Sa'd ibn Ibrahim (Successor Tier):**
   - `al-Qasim ibn Muhammad` now has **2 direct students** instead of 1: **`Sa'd ibn Ibrahim`** (`47` routes, including `R23` rejected al-Zuhri error) and **`Zufar ibn 'Aqil al-Fihri`** (`R22`, Sunan al-Daraqutni `#4538`, tagged **`suspect`** because al-Darawardi is isolated with it via Yahya ibn Salih and Zufar carries no explicit critic grade in *al-Tarikh al-Kabir* 4/392 or *al-Jarh wa al-Ta'dil* 3/607). Thus **`Sa'd ibn Ibrahim`** remains the true **Common Link (CL)** of all counted routes, with `R22` providing a notable uncorroborated single-strand parallel branching directly from al-Qasim.
2. **At Sa'd ibn Ibrahim (3 Direct Students Connected!):**
   - **`Ibrahim ibn Sa'd` (`d. 185 AH`, PCL):** grows from **9** to **19 direct students** in our traced routes (plus **Imam al-Shafi'i** in *Kitab Harmalah* quoted by al-Bayhaqi in *Ma'rifat al-Sunan* `#19771`, and `Muhammad ibn Sulayman` in *al-Targhib wa al-Tarhib* `#345`):
     - Previous 9 (`R1` to `R3`, `R7`, `R9` to `R12`, `R16`, `R18`): Ya'qub (Bukhari `R1`; `R46` names `Ya'qub ibn Muhammad`), Muhammad ibn al-Sabbah al-Dulabi (PCL: Muslim, Abu Dawud, Abu Ya'la `R36`, Ibn Hibban `R27`, al-Bayhaqi `R42`), 'Abd Allah ibn 'Awn al-Hilali, Muhammad ibn 'Isa ibn al-Tabba', Abu Marwan al-'Uthmani, Ahmad ibn Ibrahim al-Mawsili (Daraqutni `R11`, Lalaka'i `R39`), Ishaq ibn Abi Isra'il al-Marwazi (Daraqutni `R12`, Lalaka'i `R40`), Yazid ibn Harun, Ya'qub ibn Ibrahim ibn Sa'd.
     - 10 new students (`R24` to `R30`, `R38`, `R43`, `R45`, `R47`, `R48`): **Abu Dawud al-Tayalisi** (`R24`, `R27`), **Muhammad ibn Khalid al-Wasiti al-Tahhan** (`R25`, **`suspect`**), **Sulayman ibn Dawud al-Hashimi** (`R28`), **Dawud ibn 'Abd al-Hamid** (`R29`, **`suspect`**), **Zakariyya ibn 'Adi** (`R30`), **Muhammad ibn 'Abd Allah al-Makhrami** (`R38`), **Muhammad ibn Sinan al-'Awqi** (`R43`), **Isma'il ibn 'Isa al-'Attar** (`R45`), **'Abd al-Rahman ibn Shaybah** (`R47`), and **'Abdan ibn 'Uthman al-Marwazi** (`R48`).
   - **`'Abd Allah ibn Ja'far al-Makhrami` (`d. 170 AH`, PCL):** grows from **7** to **12 direct students**:
     - Previous 7: Abu 'Amir al-'Aqadi (PCL: Ibn Rahuyah, 'Abd ibn Humayd, Harun ibn 'Abd Allah `R20`, 'Ali ibn Muslim `R21`), al-'Ala' ibn 'Abd al-Jabbar, Muhammad ibn 'Isa ibn al-Tabba', Ishaq ibn 'Isa ibn al-Tabba', Ghundar, Ibn Mahdi, Hammad ibn Khalid al-Khayyat.
     - 5 new students (`R31` to `R34`, `R37`): **al-Qa'nabi** (`R31`, `R44`), **al-Hasan ibn Muhammad ibn A'yan** (`R32`), **Muhammad ibn Khalid ibn 'Athmah** (`R33`), **Marwan ibn Muhammad al-Tatari** (`R34`), and **Mansur ibn Salamah al-Khuza'i** (`R37`).
   - **`'Abd al-Wahid ibn Abi 'Awn` (`d. 144 AH`, new 3rd connected PCL!):**
     - Previously only suspended note `T2`. Now connected directly across **3 primary collections**: **Sunan al-Daraqutni `#4536`** (`R19`, `counted`, via al-Darawardi), **Ibn Abi 'Asim *al-Sunnah* `#53`** (`R35`, `counted`, via Ibn Ishaq), and **Abu Nu'aym *Hilyat al-Awliya'* 3/173** (`R41`, `suspect` via Dirar ibn Surad).
3. **Wording-to-Branch Correlation (Sharper Across 48 Routes):**
   - **Ibrahim ibn Sa'd branch:** dominated by `من أحدث في أمرنا (هذا) ما ليس منه / فيه فهو رد`, with three distinctive sub-variants: `من فعل في أمرنا ما لا يجوز` (`R24` Tayalisi, `R38` Ibn Battah; hybrid `من أحدث في أمرنا ما لا يجوز` in `R27` Abu 'Awanah) and `من أحدث في ديننا ما ليس منه` (`R48` Baghawi).
   - **al-Makhrami branch:** consistently `من عمل عملا ليس عليه أمرنا فهو رد` / `فأمره رد` / `فهو مردود` (plus `من صنع أمرا على غير أمرنا` via the Ibn al-Tabba' brothers `R8`, `R9`, `R13`), frequently carrying the bequest-of-three-dwellings story (`R4`, `R5`, `R14`, `R17`, `R32`, `R33`, `R37`).
   - **`'Abd al-Wahid ibn Abi 'Awn` branch:** `من فعل أمرا ليس عليه أمرنا فهو مردود` (`R19` Daraqutni) and `من فعل شيئا ليس من أمرنا فهو مردود` (`R41` Abu Nu'aym).
   - **`Zufar ibn 'Aqil` branch (`R22`, `suspect`):** `كل أمر لم يكن عليه أمرنا فهو رد`.
   - **Rejected al-Zuhri error (`R23`, `rejected`):** `من صنع في ماله ما ليس في كتاب الله فهو مردود` (Sahl ibn Suqayr, `خطأ قبيح`).
4. **New 'Ilal & Identity Evidence Discovered:**
   - **`R46` (*Musnad al-Shihab* `#360`, `13163/597`):** Transmits *Sahih al-Bukhari* via al-Firabri and Abu Zayd al-Marwazi, explicitly naming al-Bukhari's `Ya'qub` as **`يعقوب بن محمد`** (Ya'qub ibn Muhammad ibn 'Isa al-Zuhri, d. 213 AH). This gives primary-text attestation to the minority Ibn al-Sakan opinion previously known only second-hand from *Fath al-Bari* 5/302, keeping `R1`'s `NAR_YAQUB_BUKHARI_TEACHER` genuinely disputed (3 candidates now documented with primary sources!).
   - **`'Ilal al-Daraqutni` `#3591` (`9082/5788` to `5789`):** Confirms that in one recension `Isma'il ibn 'Ayyash` omitted `Sa'd ibn Ibrahim` between `'Abd al-Wahid` and `al-Qasim`, whereas in *Ibn Abi 'Asim* `#53` (`R35`) Sa'd IS explicitly present.
