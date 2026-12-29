# ICMA Analysis & Scholarly Notes: `man-kadhaba-alayya` (Folio 01)

- **Sample Completeness Tag:** `[Exhaustive Multi-Corpus Bundle]` (`exhaustive_bundle`)
- **Last Updated:** `2026-12-29` (Extended Collection Sweep Integration, Dual-Lens Taxonomy & ICMA Recalculation)
- **Original Published Date:** `2026-12-18` (preserved)
- **Scope Summary:** Exhaustive multi-corpus sweep across **33 Hadith collections** covering **470 mapped routes** (`R1` to `R478`, preserving gaps `R65`, `R66`, `R71` to `R76`), **768 unique nodes** (`767` excluding Prophet, `756` in ICMA run, `525` in counted run), and **52 direct Companion branches** (`50` named plus `2` unnamed Companions, alongside `5` Successor `mursal` routes).

## 1. Companion Census Clarification & Mapped Branches

- **Direct `chain[1]` Companion Branches:** **52** (`50` named Companions plus `2` unnamed Companions: `C_UNNAMED_COMPANION` and `C_UNNAMED_ASLAM_COMPANION`).
- **Total `C_*` / `COMP_*` Nodes in `folio.narrators`:** **54** (the 52 direct `chain[1]` Companions plus `C_IBN_ZUBAYR` and `C_MASLAMAH_MAKHLAD`, both appearing at `chain[2]` below `C_ZUBAYR` and `C_UQBAH_AMIR` respectively).
- **Total `grade: "companion"` Entries in `folio.narrators`:** **56** (the 54 `C_*`/`COMP_*` nodes plus `N_ABU_KABSHAH_ANMARI` and `N_MAHMUD_LABID`).
- **Successor `mursal` Routes (non-Companion `chain[1]`):** **5** (`N_HASAN_BASRI`, `N_SAID_JUBAYR`, `N_MUSLIM_YASAR_ABU_UTHMAN`, `N_HASAN_MAWLA_ABD_RAHMAN`, `N_AMR_SHURAHBIL`).
- **Ibn Hajar Audited Census (`Fath al-Bari` 1/203):** **32 of 33** confirmed `sahih`/`hasan` Companions are now mapped (**16 `sahih` + 16 `hasan`**). Nine of the ten previously remaining `hasan` Companions were added in the 2026-12-29 extended sweep (`Talhah ibn 'Ubayd Allah`, `Mu'adh ibn Jabal`, `'Imran ibn Husayn`, `Salman al-Farisi`, `Rafi' ibn Khadij`, `Tariq ibn Ashyam`, `al-Sa'ib ibn Yazid`, `Abu Qirsafah`, `'A'ishah bint Abi Bakr`). Only **`Abu 'Ubaydah ibn al-Jarrah`** remains unmapped in the `hasan` tier.
- **Remaining Unmapped Reported Companions:** **25** (`1` `hasan` + `24` `reported`; `50` named mapped + `25` remaining = `75` al-Suyuti total).

### Mapped Direct Companion Branches (`52`)

| ID | Name (EN) | Name (AR) | Census Tier | Routes | Route IDs |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `COMP_AISHAH` | 'A'ishah bint Abi Bakr al-Siddiq | عائشة بنت أبي بكر الصديق | `hasan` | 1 | R360 |
| `COMP_AMMAR` | 'Ammar ibn Yasir | عمار بن ياسر | `reported` | 2 | R318, R362 |
| `COMP_MUADH` | Mu'adh ibn Jabal | معاذ بن جبل | `hasan` | 1 | R454 |
| `C_ABU_BAKR` | Abu Bakr al-Siddiq | أبو بكر الصديق | `reported` | 8 | R83, R204, R205, R206, R207, R208, R301, R458 |
| `C_ABU_HURAYRAH` | Abu Hurayrah ('Abd al-Rahman ibn Sakhr) | أبو هريرة عبد الرحمن بن صخر | `sahih` | 37 | R13, R14, R15, R86, R93, R94, R99, R105 (+29 more) |
| `C_ABU_MAYMUN_KURDI` | Abu Maymun al-Kurdi (father of Maymun) | أبو ميمون الكردي | `reported` | 1 | R470 |
| `C_ABU_MUSA_ASHARI` | Abu Musa al-Ash'ari ('Abd Allah ibn Qays) | أبو موسى الأشعري عبد الله بن قيس | `reported` | 1 | R469 |
| `C_ABU_MUSA_GHAFIQI` | Abu Musa al-Ghafiqi, Malik ibn 'Ubadah | أبو موسى الغافقي مالك بن عبادة | `hasan` | 7 | R79, R114, R115, R197, R384, R447, R448 |
| `C_ABU_QATADAH` | Abu Qatadah al-Ansari (al-Harith ibn Rib'i) | أبو قتادة الأنصاري الحارث بن ربعي | `sahih` | 11 | R55, R56, R57, R58, R59, R60, R195, R196 (+3 more) |
| `C_ABU_QIRSAFAH` | Abu Qirsafah (Jandarah ibn Khayshanah) | أبو قرصافة جندرة بن خيشنة | `hasan` | 1 | R409 |
| `C_ABU_RAFI` | Abu Rafi', client of the Messenger of Allah ﷺ | أبو رافع مولى رسول الله ﷺ | `reported` | 1 | R68 |
| `C_ABU_SAID` | Abu Sa'id al-Khudri (Sa'd ibn Malik) | أبو سعيد الخدري سعد بن مالك | `sahih` | 18 | R26, R27, R28, R29, R30, R89, R98, R151 (+10 more) |
| `C_ABU_UMAMAH` | Abu Umamah Sudayy ibn 'Ajlan al-Bahili | أبو أمامة صدي بن عجلان الباهلي | `hasan` | 4 | R122, R262, R430, R431 |
| `C_ALI` | 'Ali ibn Abi Talib | علي بن أبي طالب | `sahih` | 47 | R1, R2, R3, R84, R97, R113, R127, R128 (+39 more) |
| `C_AMR_MURRAH_JUHANI` | 'Amr ibn Murrah al-Juhani | عمرو بن مرة الجهني | `reported` | 1 | R464 |
| `C_ANAS` | Anas ibn Malik al-Ansari | أنس بن مالك الأنصاري | `sahih` | 73 | R7, R8, R9, R10, R85, R102, R108, R109 (+65 more) |
| `C_BARA_AZIB` | al-Bara' ibn 'Azib al-Ansari | البراء بن عازب الأنصاري | `reported` | 2 | R123, R475 |
| `C_BURAYDAH_HUSAYB` | Buraydah ibn al-Husayb al-Aslami | بريدة بن الحصيب الأسلمي | `reported` | 2 | R339, R340 |
| `C_HUDHAYFAH` | Hudhayfah ibn al-Yaman | حذيفة بن اليمان | `reported` | 2 | R126, R468 |
| `C_IBN_ABBAS` | 'Abd Allah ibn 'Abbas | عبد الله بن عباس | `hasan` | 14 | R43, R44, R45, R46, R47, R48, R284, R322 (+6 more) |
| `C_IBN_AMR` | 'Abd Allah ibn 'Amr ibn al-'As al-Sahmi | عبد الله بن عمرو بن العاص السهمي | `sahih` | 37 | R19, R20, R21, R22, R23, R24, R25, R87 (+29 more) |
| `C_IBN_MASUD` | 'Abd Allah ibn Mas'ud | عبد الله بن مسعود | `sahih` | 33 | R31, R32, R33, R34, R35, R36, R37, R38 (+25 more) |
| `C_IBN_UMAR` | 'Abdullah ibn 'Umar ibn al-Khattab | عبد الله بن عمر بن الخطاب | `sahih` | 11 | R61, R62, R63, R107, R118, R214, R255, R363 (+3 more) |
| `C_IMRAN_HUSAYN` | 'Imran ibn Husayn al-Khuza'i | عمران بن حصين الخزاعي | `hasan` | 2 | R282, R446 |
| `C_JABIR` | Jabir ibn 'Abd Allah al-Ansari | جابر بن عبد الله الأنصاري | `sahih` | 8 | R49, R50, R51, R101, R120, R257, R320, R321 |
| `C_KHALID_URFUTAH` | Khalid ibn 'Urfutah al-'Udhri | خالد بن عرفطة العذري | `hasan` | 7 | R81, R96, R199, R338, R393, R410, R411 |
| `C_MUAWIYAH` | Mu'awiyah ibn Abi Sufyan | معاوية بن أبي سفيان | `hasan` | 3 | R67, R361, R450 |
| `C_MUGHIRAH` | al-Mughirah ibn Shu'bah al-Thaqafi | المغيرة بن شعبة الثقفي | `sahih` | 17 | R16, R17, R18, R103, R133, R135, R165, R166 (+9 more) |
| `C_NUBAYT_SHARIT` | Nubayt ibn Sharit al-Ashja'i | نبيط بن شريط الأشجعي | `reported` | 1 | R111 |
| `C_QAYS_SAD` | Qays ibn Sa'd ibn 'Ubadah al-Ansari | قيس بن سعد بن عبادة الأنصاري | `reported` | 2 | R80, R317 |
| `C_RAFI_KHADIJ` | Rafi' ibn Khadij al-Ansari | رافع بن خديج الأنصاري | `hasan` | 6 | R260, R412, R413, R414, R415, R416 |
| `C_SAD_ABI_WAQQAS` | Sa'd ibn Abi Waqqas | سعد بن أبي وقاص | `hasan` | 1 | R64 |
| `C_SAD_MIDHAS` | Sa'd ibn al-Midhas | سعد بن المدحاس | `reported` | 2 | R423, R424 |
| `C_SAIB_YAZID` | al-Sa'ib ibn Yazid al-Kindi | السائب بن يزيد الكندي | `hasan` | 1 | R428 |
| `C_SAID_ZAYD` | Sa'id ibn Zayd ibn 'Amr ibn Nufayl | سعيد بن زيد بن عمرو بن نفيل | `sahih` | 7 | R119, R202, R203, R271, R272, R314, R356 |
| `C_SALAMAH` | Salamah ibn al-Akwa' | سلمة بن عمرو بن الأكوع | `sahih` | 3 | R11, R12, R427 |
| `C_SALMAN_FARISI` | Salman al-Farisi | سلمان الفارسي | `hasan` | 1 | R425 |
| `C_SUHAYB_SINAN` | Suhayb ibn Sinan al-Rumi | صهيب بن سنان الرومي | `reported` | 4 | R92, R278, R279, R429 |
| `C_TALHAH_UBAYDULLAH` | Talhah ibn 'Ubayd Allah al-Taymi | طلحة بن عبيد الله التيمي | `hasan` | 3 | R310, R349, R407 |
| `C_TARIQ_ASHYAM` | Tariq ibn Ashyam al-Ashja'i | طارق بن أشيم الأشجعي | `hasan` | 2 | R281, R432 |
| `C_UMAR` | 'Umar ibn al-Khattab | عمر بن الخطاب | `reported` | 5 | R82, R302, R303, R341, R342 |
| `C_UNNAMED_ASLAM_COMPANION` | Unnamed Companion from Aslam (in-law of Ibn al-Hanafiyyah) | صحابي مبهم من أسلم (صهر لآل ابن الحنفية) | `reported` | 1 | R426 |
| `C_UNNAMED_COMPANION` | Unnamed Companion (Farewell Pilgrimage sermon) | صحابي مبهم (خطبة حجة الوداع) | `reported` | 6 | R100, R167, R179, R396, R397, R398 |
| `C_UQBAH_AMIR` | 'Uqbah ibn 'Amir al-Juhani | عقبة بن عامر الجهني | `hasan` | 17 | R70, R77, R78, R187, R189, R228, R231, R319 (+9 more) |
| `C_URS_AMIRAH` | al-'Urs ibn 'Amirah al-Kindi | العرس بن عميرة الكندي | `reported` | 1 | R442 |
| `C_USAMAH_ZAYD` | Usamah ibn Zayd ibn Harithah | أسامة بن زيد بن حارثة | `reported` | 1 | R408 |
| `C_UTBAH_GHAZWAN` | 'Utbah ibn Ghazwan al-Mazini | عتبة بن غزوان المازني | `reported` | 2 | R198, R441 |
| `C_UTHMAN` | 'Uthman ibn 'Affan | عثمان بن عفان | `sahih` | 10 | R52, R53, R54, R104, R116, R117, R263, R264 (+2 more) |
| `C_WATHILAH` | Wathilah ibn al-Asqa' al-Laythi | واثلة بن الأسقع الليثي | `sahih` | 1 | R121 |
| `C_YALA_MURRAH` | Ya'la ibn Murrah al-Thaqafi | يعلى بن مرة الثقفي | `reported` | 1 | R69 |
| `C_ZAYD_ARQAM` | Zayd ibn Arqam al-Ansari al-Khazraji | زيد بن أرقم الأنصاري الخزرجي | `sahih` | 12 | R41, R42, R192, R283, R380, R417, R418, R419 (+4 more) |
| `C_ZUBAYR` | al-Zubayr ibn al-'Awwam | الزبير بن العوام | `sahih` | 23 | R4, R5, R6, R95, R141, R142, R172, R173 (+15 more) |

## 2. Dual-Lens Route Taxonomy Breakdown (`470` Total Routes)

| Classical Status | ICMA Role | Count | In ICMA (`467`)? | In Counted (`377`)? |
| :--- | :--- | :---: | :---: | :---: |
| `corroborative_only` | `dive` | 11 | Yes | Yes |
| `corroborative_only` | `independent_branch` | 32 | Yes | Yes |
| `corroborative_only` | `single_strand` | 69 | Yes | Yes |
| `corroborative_only` | `text_stub` | 11 | Yes | Yes |
| `needs_verification` | `dive` | 1 | Yes | No |
| `needs_verification` | `independent_branch` | 7 | Yes | No |
| `needs_verification` | `single_strand` | 41 | Yes | No |
| `needs_verification` | `text_stub` | 1 | Yes | No |
| `rejected` | `dive` | 1 | Yes | No |
| `rejected` | `excluded_anachronism` | 3 | No | No |
| `rejected` | `single_strand` | 34 | Yes | No |
| `rejected` | `text_stub` | 5 | Yes | No |
| `standalone_valid` | `independent_branch` | 235 | Yes | Yes |
| `standalone_valid` | `text_stub` | 19 | Yes | Yes |

- **Classical Totals:** `standalone_valid`: **254** | `corroborative_only`: **123** | `rejected`: **43** | `needs_verification`: **50**
- **ICMA Role Totals (all 470):** `independent_branch`: **274** | `single_strand`: **144** | `text_stub`: **36** | `dive`: **13** | `excluded_anachronism`: **3**

### Collection Distribution (`33` Collections)

| Collection Slug | Routes |
| :--- | :---: |
| `tahawi-mushkil` | 68 |
| `ahmad` | 64 |
| `tabarani-kabir` | 47 |
| `bazzar` | 38 |
| `abu-yala` | 38 |
| `tabarani-awsat` | 25 |
| `abu-nuaym-mustakhraj` | 22 |
| `ibn-abi-shaybah` | 18 |
| `hilyat-al-awliya` | 18 |
| `ilal-daraqutni` | 15 |
| `darimi` | 10 |
| `mustadrak-hakim` | 10 |
| `bukhari` | 8 |
| `tirmidhi` | 8 |
| `ibn-majah` | 8 |
| `musnad-ibn-al-jad` | 8 |
| `bayhaqi-kubra` | 8 |
| `tayalisi` | 7 |
| `ibn-hibban` | 7 |
| `muslim` | 6 |
| `abd-al-razzaq` | 6 |
| `nasai-kubra` | 6 |
| `tabarani-shamiyyin` | 4 |
| `tabarani-saghir` | 3 |
| `tahawi-maani` | 3 |
| `bayhaqi-shuab` | 3 |
| `humaydi` | 2 |
| `ishaq-rahuyah` | 2 |
| `ilal-ibn-abi-hatim` | 2 |
| `adab-mufrad` | 2 |
| `abu-awanah` | 2 |
| `abd-ibn-humayd` | 1 |
| `abu-dawud` | 1 |

## 3. Computed ICMA Metrics (automated chain analysis)

| Metric | `--routes icma` (Primary Full Graph) | `--routes counted` (Classically Counted Subset) |
| :--- | :---: | :---: |
| **Routes Analyzed** | `467` (`3` set aside: `R64, R83, R115`) | `377` (`93` set aside) |
| **Unique Nodes** | `756` | `525` |
| **Direct Active Companion Branches** | `51` (`51` branched, `0` single-strand) | `31` (`31` branched, `0` single-strand) |
| **Direct `mursal` Successor Routes** | `5` | `5` |
| **Common Link (CL)** | `No Single CL (Multi-Companion Dispersion)` | `No Single CL (Multi-Companion Dispersion)` |
| **Companion Death Span (TAQ)** | `13 to 93 AH` (TAQ `93 AH`) | `18 to 93 AH` (TAQ `93 AH`) |
| **Non-Stub Routes Compared** | `431` (`36` `text_stub` skipped) | `347` (`30` `text_stub` skipped) |
| **Cleaned Tokens (Intra vs Cross)** | **`0.584`** vs **`0.378`** (delta `+0.206`, `strong`) | **`0.580`** vs **`0.348`** (delta `+0.232`, `strong`) |
| **Bigrams (Intra vs Cross)** | **`0.479`** vs **`0.282`** | **`0.473`** vs **`0.255`** |
| **Distinctive Phrases (Intra vs Cross)** | **`0.445`** vs **`0.233`** | **`0.443`** vs **`0.206`** |
| **Declared Dives** | `13` | `11` |
| **Combined Chains (`تحويل: ح`)** | `25` (`1,645` dedup pairs) | `17` (`1,092` dedup pairs) |

- **Top Partial Common Links (PCLs, `--routes icma`):** Shu'bah ibn al-Hajjaj al-'Ataki (`20` students, `83` routes), Abu 'Awanah al-Waddah ibn 'Abd Allah (`13` students, `19` routes), Sufyan al-Thawri (`10` students, `11` routes), 'Abd al-Rahman ibn 'Amr al-Awza'i (`9` students, `25` routes), Sulayman ibn Mihran al-A'mash (`9` students, `21` routes), Sulayman al-Taymi (`8` students, `15` routes), Yahya ibn Sa'id al-Qattan (`8` students, `15` routes), 'Abd Allah ibn Wahb (`8` students, `14` routes), Sharik ibn 'Abd Allah al-Nakha'i (`8` students, `13` routes), al-Layth ibn Sa'd al-Fahmi (`7` students, `14` routes), 'Asim ibn Bahdalah (Ibn Abi al-Nujud) (`7` students, `11` routes), Khalid ibn 'Abd Allah al-Tahhan (`7` students, `7` routes), Hushaym ibn Bashir al-Wasiti (`6` students, `10` routes), Abu Nu'aym al-Fadl ibn Dukayn (`6` students, `10` routes), Abu Hayyan al-Taymi (`6` students, `9` routes).
- **Note on `C_SAD_ABI_WAQQAS`:** Only mapped via `R64` (`rejected` / `excluded_anachronism`), so `--routes icma` reports `51` active direct Companion branches out of the `52` total direct Companion branches in `man-kadhaba-alayya.json`.

## 4. Verified Route Chain Patches Applied (2026-12-29, `11` Specs / `14` Route Replacements)

| # | Patch Applied |
| :---: | :--- |
| 1 | `R362: N_ABU_MARYAM_ASADI -> N_ABU_MARYAM_THAQAFI_MADAINI` |
| 2 | `R459: N_ABDULLAH_ABI_TALHAH -> N_ISHAQ_ABD_ALLAH_ABI_TALHAH` |
| 3 | `R253: N_ABU_BAKR_TALHI_ABU_NUAYM -> NAR_ABU_BAKR_TALHI` |
| 4 | `R256: N_AHMAD_IBN_HANBAL -> COL_AHMAD` |
| 5 | `R259: N_AHMAD_IBN_HANBAL -> COL_AHMAD` |
| 6 | `R418: N_AHMAD_IBN_HANBAL -> COL_AHMAD` |
| 7 | `R450: N_AHMAD_IBN_HANBAL -> COL_AHMAD` |
| 8 | `R272: N_AMR_MALIK_BAZZAR_1276 -> N_AMR_MALIK_RASIBI` |
| 9 | `R371: N_ISHAQ_IBRAHIM_YUNUS -> NAR_ISHAQ_MANJANIQI` |
| 10 | `R241: N_MUH_AHMAD_ABU_NUAYM_SHAYKH -> N_MUH_AHMAD_ALI_MAKHLAD` |
| 11 | `R226: N_MUH_ISHAQ_SAGHANI -> NAR_SAGHANI` |
| 12 | `R232: N_MUH_ISHAQ_SAGHANI -> NAR_SAGHANI` |
| 13 | `R255: N_UBAYDULLAH_AMR_CHECK -> N_UBAYDULLAH_UMARI` |
| 14 | `R430: N_YAZID_ABI_MARYAM_SALULI -> NAR_BURAYD_ABI_MARYAM` |

- **Additional Narrator & Chronology Notes (2026-12-29):**
  - `COL_TAHAWI_MAANI` (*Sharh Ma'ani al-Athar* of al-Tahawi) added as a new canonical compiler node; `16` new Companion entries added to `narrators-registry.json`.
  - `N_WALID_ABU_NUAYM` parenthetical naming corrected to Abu Muhammad 'Abd Allah ibn Ahmad ibn Ishaq al-Asbahani (b. 281 AH, d. Rajab 365 AH; *Tarikh al-Islam* 26/339).
  - `N_UMAR_KHATTAB_SIJISTANI` (d. 264 AH, *Taqrib* `#4889`) confirmed distinct from Companion `C_UMAR`.
  - `C_MASLAMAH_MAKHLAD` appears at `chain[2]` (below `C_UQBAH_AMIR`) in `R389, R390, R391, R392, R405, R406`.
  - Two unused co-teacher stubs (`N_HASAN_HAMAWAYH_KHATHAMI` and `N_MUH_MAMAR_ABU_NUAYM_SHAYKH`) and ten superseded patch source IDs were excluded from Folio 01 to avoid orphan nodes.
  - Inline Turath footnote/page markers stripped from `matn_ar` on `R265` and `R472`.
  - `src/lib/collections.ts` `BUKHARI_EXCLUDED_IDS` updated from `adab_mufrad` to `adab-mufrad`.

## 5. Honest Side-by-Side Synthesis Checklist

- [x] **Classical Summary:** Anchored to named classical scholars and collections (`al-Bukhari`, `Muslim`, `al-Tirmidhi`, `al-Daraqutni`, `Abu Hatim`, `al-Tahawi`, `al-Bazzar`, `Abu Ya'la`, `al-Tabarani`, `Abu Nu'aym`, `al-Bayhaqi`, `al-Dhahabi`, `Ibn Hajar`).
- [x] **ICMA Summary:** Records `No Single CL (Multi-Companion Dispersion)` across both `icma` (`467`) and `counted` (`377`), separates `text_stub`, `dive`, and `excluded_anachronism`, and states TAQ ceilings honestly.
- [x] **Audit Status:** Extended sweep routes (`R215` to `R478`) remain `UNVERIFIED` pending an on-demand independent Layer 2 audit.
- [x] **Zero Legacy Fields:** Zero `"status"` keys on routes, zero `"suspect"` labels, zero prose dashes.

## 6. Excluded Adjacent Matn (`أحد الكاذبين`) & Non-Prophetic Reports

Sixteen adjacent entries surfaced during the 24-book core Hadith sweep are intentionally excluded from the `man-kadhaba-alayya` chain graph and metrics so they do not contaminate the target matn's counts or wording correlation.

| # | Batch | Turath Book & Entry | Vol / Page | Link | Exclusion Reason | Summary Note |
| :---: | :---: | :--- | :---: | :---: | :--- | :--- |
| 1 | Batch A | `84` #10543 | 5/537 | [Turath](https://app.turath.io/book/84?page=2726) | `non prophetic companion saying` | Legal saying of 'Ali ibn Abi Talib on punishment for lying against the Prophet (yudrab unuquhu). |
| 2 | Batch A | `84` #22012 | 10/447 | [Turath](https://app.turath.io/book/84?page=5365) | `non prophetic companion rebuke` | Ibn 'Umar rebuking 'Ubayd ibn 'Umayr over a wording swap in the straying-sheep hadith. |
| 3 | Batch A | `333` #27923 | 14/396 | [Turath](https://app.turath.io/book/333?page=31961) | `ahad al kadhibayn` | Shorthand back-reference identified by Shathri fn 1 as the adjacent report ahad al-kadhibayn ('Ali via Ibn Fudayl -> al-A'mash -> al-Hakam -> 'Abd al-Rahman ibn Abi Layla). |
| 4 | Batch A | `5562` #62 | 1/93 to 94 | [Turath](https://app.turath.io/book/5562?page=60) | `ahad al kadhibayn` | Samurah ibn Jundub via 6 merged paths (ahad al-kadhibayn). |
| 5 | Batch A | `5562` #63 | 1/94 | [Turath](https://app.turath.io/book/5562?page=61) | `ahad al kadhibayn` | Shorthand stub (nahwahu) parallel to #62 (Samurah ibn Jundub). |
| 6 | Batch A | `5562` #64 | 1/94 | [Turath](https://app.turath.io/book/5562?page=61) | `ahad al kadhibayn` | al-Mughirah ibn Shu'bah via 5 merged paths (ahad al-kadhibayn). |
| 7 | Batch B | `1194` #38 | 1/56 | [Turath](https://app.turath.io/book/1194?page=51) | `ahad al kadhibayn` | 'Ali via Ibn Abi Layla -> al-Hakam -> 'Abd al-Rahman ibn Abi Layla. |
| 8 | Batch B | `1194` #39 | 1/56 | [Turath](https://app.turath.io/book/1194?page=51) | `ahad al kadhibayn` | Samurah ibn Jundub via Waki' and Ghundar -> Shu'bah -> al-Hakam -> 'Abd al-Rahman ibn Abi Layla. |
| 9 | Batch B | `1194` #40 | 1/56 | [Turath](https://app.turath.io/book/1194?page=51) | `ahad al kadhibayn` | 'Ali via 'Uthman ibn Abi Shaybah -> Ibn Fudayl -> al-A'mash -> al-Hakam -> 'Abd al-Rahman ibn Abi Layla. |
| 10 | Batch B | `1729` #29 | 1/212 to 213 | [Turath](https://app.turath.io/book/1729?page=123) | `ahad al kadhibayn` | Samurah ibn Jundub (ahad al-kadhibayn). |
| 11 | Batch C | `9082` #399 | 3/270 | [Turath](https://app.turath.io/book/9082?page=816) | `ahad al kadhibayn` | 'Ilal entry on Companion split ('Ali vs Samurah) for ahad al-kadhibayn. |
| 12 | Batch C | `9082` #1256 | 7/133 | [Turath](https://app.turath.io/book/9082?page=2204) | `ahad al kadhibayn matn swap` | Matn-swap alert: 'Ali ibn Ahmad ibn Marwan (Ibn Nuqaysh) swapped ahad al-kadhibayn into man kadhaba alayya muta'ammidan; al-Daraqutni rejects the swap. |
| 13 | Batch C | `1350` #2366 | 6/109 to 111 | [Turath](https://app.turath.io/book/1350?page=3462) | `ahad al kadhibayn` | Abu Zur'ah prefers Samurah ibn Jundub over 'Ali and mursal for ahad al-kadhibayn. |
| 14 | Batch C | `9771` #4474 | 5/371 to 372 | [Turath](https://app.turath.io/book/9771) | `unrelated adjacent methodology` | Sunan al-Daraqutni adjacent methodological narration. |
| 15 | Batch C | `9771` #4475 | 5/371 to 372 | [Turath](https://app.turath.io/book/9771) | `unrelated adjacent methodology` | Sunan al-Daraqutni adjacent methodological narration. |
| 16 | Batch C | `9771` #4476 | 5/371 to 372 | [Turath](https://app.turath.io/book/9771) | `unrelated adjacent methodology` | Sunan al-Daraqutni adjacent methodological narration. |

## 7. Extended Collection Sweep Excluded & Editorial Notes (`16` Entries, 2026-12-29)

| # | Batch | Reference | Category | Link | Note |
| :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | Batch A | EXCL_A_001 | `` | [Turath](https://app.turath.io/book/13162?page=2949) |  |
| 2 | Batch B | #89 | `ilal_withheld_report` | [Turath](https://app.turath.io/book/12981?page=98) |  |
| 3 | Batch B | #7602 | `edition_duplicate` | [Turath](https://app.turath.io/book/12981?page=7504) |  |
| 4 | Batch C | 4077 | `wording_follow_up` | [Turath](https://app.turath.io/book/181?page=3320) | Wording follow-up to #4076 (R333), not an independent chain. Records that the narrator transmitted the hadith twice without 'muta'ammidan' and once with 'muta'ammidan'. |
| 5 | Batch C | 3147 | `intra_collection_repeat_kept` | [Turath](https://app.turath.io/book/181?page=2662) | Same chain as R324 (#2909a, al-Qawariri -> Harami -> Shu'bah -> Qatadah -> Anas), kept as separate route object because it bears its own entry number (#3147) in Musnad Abi Ya'la. |
| 6 | Batch C | 4076 | `intra_collection_repeat_kept` | [Turath](https://app.turath.io/book/181?page=3320) | Same chain as R332 (#4070, Abu Khaythamah -> Isma'il -> al-Taymi -> Anas), kept as separate route object because it bears #4076 and anchors the #4077 wording follow-up. |
| 7 | Batch C | edition_correction | `edition_correction` | N/A | Turath book_id 181 is the Sa'id ibn Muhammad al-Sinnari edition (Dar al-Hadith, Cairo, 1st ed., 1434 AH / 2013 CE, 10 vols), NOT the Husayn Salim Asad edition. Modern editor comments are isolated inside modern_editor_not |
| 8 | Batch D | #4054 (vol. 10, p. 232 to 233, page_id=4072) | `newly_captured_entry` | N/A | Discovered directly below #4053 during page read; not listed in initial sweep table. Added as R404. |
| 9 | Batch D | #133 and #134 (vol. 1, p. 125, page_id=137) | `cross_chapter_parallel` | N/A | Same Ibn 'Amr chains as #398a to #398d (R364 to R367), appearing earlier in the chapter on narrating from Banu Isra'il. Included as R399 to R402 for Wave 3 dedup decision. |
| 10 | Batch D | #4053 (vol. 10, p. 231 to 232, page_id=4072) | `cross_chapter_parallel` | N/A | Full Hudaybiyyah narrative corresponding to the shorthand stub #385 (R348). |
| 11 | Batch D | #4821 (vol. 12, p. 308, page_id=5001 to 5002) | `cross_chapter_parallel` | N/A | Matches Ibrahim ibn Abi Dawud branches #416a and #416b (R389, R390). Al-Tahawi's #4822 note on Ibn Wahb vs. Yahya ibn Ayyub concerns only the silk/gold clause, not the lying warning. |
| 12 | Batch D | #421 to #426 (vol. 1, p. 373 onward, page_id=430+) | `excluded_adjacent_matn` | N/A | Dedicated subsequent chapter for 'من حدث عني بحديث يرى أنه كذب فهو أحد الكاذبين', excluded per Folio 1 scope policy. |
| 13 | Batch D | #1127, #1538, #2390, #4886 | `excluded_non_target` | N/A | Excluded by the initial sweep as non-Hadith-1 entries. |
| 14 | Batch E | 591 | `` | [Turath](https://app.turath.io/book/1733?page=676) | al-Mu'jam al-Kabir of al-Tabarani #591 (v1 p217) |
| 15 | Batch F | 4208 | `unrelated_topic_shared_idiom` | [Turath](https://app.turath.io/book/28171?page=4464) | Warning against loving for men to stand up before one ('Amr ibn Murrah al-Juhani); shares only the concluding threat phrase «فليتبوأ مقعده من النار». |
| 16 | Batch F | 5170 | `unrelated_topic_shared_idiom` | [Turath](https://app.turath.io/book/28171?page=5459) | Report on acting in unity versus division (Ibn 'Abbas via Zayd al-'Ammi); shares only the concluding threat phrase «تبوأ مقعده من النار». |
