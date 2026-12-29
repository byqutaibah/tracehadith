# ICMA and Notes: `buniya-al-islam-ala-khams`

## Stage 2 Dual-Lens Determination Summary (2026-12-25)

- **Sample Scope Tag:** `[Exhaustive Multi-Corpus Bundle]` (`exhaustive_bundle`)
- **Sweep Coverage:** All `21` canonical core Hadith collections swept on 2026-12-25, yielding **`23` mapped routes (`R1` to `R23`) across `8` collections** (`Sahih al-Bukhari`, `Sahih Muslim`, `Jami' al-Tirmidhi`, `Sunan al-Nasa'i`, `Musnad Ahmad`, `al-Muntakhab min Musnad 'Abd ibn Humayd`, `al-Musnad al-Mustakhraj 'ala Sahih Muslim`, and `al-Mu'jam al-Saghir`), **`2` mapped Companions** (`COMP_IBN_UMAR`: `R1` to `R20`; `COMP_JARIR_BAJALI`: `R21` to `R23`; `COMP_IBN_ABBAS` deferred), and **`5` primary `'Ilal` defect reports** (`1350/2922` to `2923`, `9082/4948` to `4949`, `9082/5032`, `9082/5068`, `9082/5083`).
- **Zero-Match / No-Primary-Route Books (`9`):** `28107` (*al-Muwatta'*), `1456` (*al-Tayalisi*), `333` (*Ibn Abi Shaybah*), `13159` (*Ishaq ibn Rahawayh*), `1423` (*Musnad Ibn 'Abbas*), `21795` (*al-Darimi*), `1194` (*Ibn Majah*), `117359` (*Abi Dawud*, editorial footnote only at `3/149`), and `9771` (*Sunan al-Daraqutni*).
- **Unmapped Variants / Print Drops (`2`):** `84` (*'Abd al-Razzaq* `#5154`, `#5155`, `#10112`) and `8493` (*al-Humaydi* `#720`, probable printed omission of Sufyan ibn 'Uyaynah).
- **Dual-Lens Totals (`23` routes):**
  - **Classical (`classical_route_status`):** `standalone_valid: 13`, `corroborative_only: 2`, `needs_verification: 7`, `rejected: 1`.
  - **ICMA (`icma_route_role`):** `independent_branch: 13`, `single_strand: 9`, `text_stub: 1`.
  - **Legacy status check:** Zero legacy `"status"` fields and zero retired catch-all labels remain.

## Dual-Lens Route Classification Table (`R1` to `R23`)

| Route | Collection & Ref | Companion | Key Branch | `classical_route_status` | `icma_route_role` | Determination Basis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `R1` | *Sahih al-Bukhari* `#8` (`735/23`) | Ibn 'Umar | 'Ikrimah -> Hanzalah | `standalone_valid` | `independent_branch` | Agreed upon; reliable chain |
| `R2` | *Sahih Muslim* `#16/19` (`1727/79`) | Ibn 'Umar | Sa'd -> Abu Malik -> Ibn Numayr | `standalone_valid` | `independent_branch` | Agreed upon; Ibn 'Umar order correction |
| `R3` | *Sahih Muslim* `#16/20` (`1727/80`) | Ibn 'Umar | Sa'd -> Abu Malik -> Sahl | `standalone_valid` | `independent_branch` | Agreed upon; reliable chain |
| `R4` | *Sahih Muslim* `#16/21` (`1727/81`) | Ibn 'Umar | Muhammad ibn Zayd -> 'Asim | `standalone_valid` | `independent_branch` | Agreed upon; family branch (`عبده ورسوله`) |
| `R5` | *Sahih Muslim* `#16/22` (`1727/82`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> Ibn Numayr | `standalone_valid` | `independent_branch` | Agreed upon; campaign context |
| `R6` | *Jami' al-Tirmidhi* `#2609` (`1435/4477`) | Ibn 'Umar | Habib ibn Abi Thabit | `needs_verification` | `single_strand` | Habib's `عن` hearing of this report disputed/unproved (`[Needs Primary Verification]`) |
| `R7` | *Jami' al-Tirmidhi* after `#2609` (`1435/4477`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> Waki' | `standalone_valid` | `text_stub` | Reliable chain; `نحوه.` shorthand excluded from wording math |
| `R8` | *Sunan al-Nasa'i* `#5001` (`1339/3594` to `3595`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> al-Mu'afa | `standalone_valid` | `independent_branch` | Reliable chain; Risalah editors `إسناده صحيح` |
| `R9` | *Musnad Ahmad* `#6015` (`25794/4613`) | Ibn 'Umar | Muhammad ibn Zayd -> 'Asim -> Hashim | `standalone_valid` | `independent_branch` | Reliable chain; conditions of Two Shaykhs |
| `R10` | *Musnad Ahmad* `#6301` (`25794/4789` to `4790`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> 'Abd Allah ibn Numayr | `standalone_valid` | `independent_branch` | Reliable chain; direct from Ibn Numayr |
| `R11` | *'Abd ibn Humayd* `#821` (`10631/408`) | Ibn 'Umar | Salamah ibn Kuhayl -> 'Abd al-Malik | `corroborative_only` | `independent_branch` | `'Abd al-Malik` `صدوق له أوهام`; `'Ilal` `#3074` `رفع / وقف` and `مجاهد` note |
| `R12` | *Mustakhraj Abi Nu'aym* `#98a` (`5562/75`) | Ibn 'Umar | Sa'd -> Abu Malik -> Ibn Numayr | `standalone_valid` | `independent_branch` | Verified via `al-Hasan ibn Sufyan`; co-teacher `أبو علي العلا` unverified; ignores inline print label `إسناده ضعيف` |
| `R13` | *Mustakhraj Abi Nu'aym* `#98b` (`5562/75`) | Ibn 'Umar | Sa'd -> Abu Malik -> Ibn Numayr | `needs_verification` | `single_strand` | Lower-tier transmitters unresolved (`[Needs Primary Verification]`) |
| `R14` | *Mustakhraj Abi Nu'aym* `#99a` (`5562/75`) | Ibn 'Umar | Sa'd -> Abu Malik -> Sahl | `needs_verification` | `single_strand` | `أبو يحيى الرازي` unresolved (`[Needs Primary Verification]`) |
| `R15` | *Mustakhraj Abi Nu'aym* `#99b` (`5562/75`) | Ibn 'Umar | Sa'd -> Abu Malik -> Sahl | `standalone_valid` | `independent_branch` | Verified via `'Abdan al-Ahwazi` (`d. 306 AH`) and Abu 'Amr (`d. 376 AH`) |
| `R16` | *Mustakhraj Abi Nu'aym* `#100` (`5562/75`) | Ibn 'Umar | Muhammad ibn Zayd -> 'Asim -> Mu'adh | `needs_verification` | `single_strand` | `الحسين بن سفيان` unresolved (ignores inline Shamela `صحيح`) |
| `R17` | *Mustakhraj Abi Nu'aym* `#101a` (`5562/75` to `76`) | Ibn 'Umar | Muhammad ibn Zayd -> 'Asim -> Hashim -> Ahmad | `standalone_valid` | `independent_branch` | Verified parallel of `R9` via `'Abd Allah ibn Ahmad` and `Ibn al-Sawwaf` |
| `R18` | *Mustakhraj Abi Nu'aym* `#101b` (`5562/75` to `76`) | Ibn 'Umar | Muhammad ibn Zayd -> 'Asim -> **Bishr** | `standalone_valid` | `independent_branch` | Verified; al-Barqani unexplained `ضعيف` on Habib al-Qazzaz overruled by 3 imams; adds `Bishr ibn al-Mufaddal` |
| `R19` | *Mustakhraj Abi Nu'aym* `#102a` (`5562/76`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> Waki' -> Ibn Mihran | `needs_verification` | `single_strand` | `إسحاق بن أحمد` unresolved (`[Needs Primary Verification]`) |
| `R20` | *Mustakhraj Abi Nu'aym* `#102b` (`5562/76`) | Ibn 'Umar | 'Ikrimah -> Hanzalah -> **Rawh** | `needs_verification` | `single_strand` | Two lower-tier transmitters unresolved plus `Ibrahim ibn Bistam` Tier 3 *al-Thiqat* only |
| `R21` | *al-Mu'jam al-Saghir* `#782` (`13068/923`) | Jarir | al-Sha'bi -> `'Abd Allah ibn Habib` | `needs_verification` | `single_strand` | `أحمد بن حماد الدولابي` unresolved; `أشعث، عن عطاف` typo corrected to `أشعث بن عطاف` |
| `R22` | *Musnad Ahmad* `#19220` (`25794/15758`) | Jarir | al-Sha'bi -> Jabir al-Ju'fi | `rejected` | `single_strand` | Jabir al-Ju'fi severely criticized (`متروك` / `كذاب`, *Mizan* `1/380` to `381`) with `عن` (Risalah `صحيح لغيره` noted) |
| `R23` | *Musnad Ahmad* `#19226` (`25794/15763`) | Jarir | al-Sha'bi -> Dawud al-Awdi | `corroborative_only` | `single_strand` | Weak (`ضعيف`); Risalah `صحيح لغيره` noted alongside Ibn Ma'in (`ليس بشيء`) and al-Nasa'i (`ليس بثقة`) |

## Companion Census Evidence
- **Mapped (`2`):**
  1. **'Abd Allah ibn 'Umar (`COMP_IBN_UMAR`, d. 73 AH):** `20` routes (`R1` to `R20`: `13` `standalone_valid`, `1` `corroborative_only`, `6` `needs_verification`).
  2. **Jarir ibn 'Abd Allah al-Bajali (`COMP_JARIR_BAJALI`, d. 51 AH):** `3` routes (`R21` `needs_verification`, `R22` `rejected`, `R23` `corroborative_only`), all via `'Amir al-Sha'bi`. Note al-Tirmidhi after `#2609` and Ibn Rajab (*Jami' al-'Ulum wa al-Hikam* `1/144`) name Jarir as the primary secondary Companion.
- **Deferred (`1`):**
  - **'Abd Allah ibn 'Abbas (`COMP_IBN_ABBAS`):** al-Tabarani `#12800` (*al-Mu'jam al-Kabir* `12/174`, `1733/14923`), listing three pillars only with narrator reservation (`ولا نعلمه إلا رفعه`). Al-Haythami grades the chain good (`1/48`, `61/43`).

## Branch Map Under Ibn 'Umar (`R1` to `R20`)
| Successor branch | Region | Routes | Next tier |
| :--- | :--- | :--- | :--- |
| 'Ikrimah ibn Khalid al-Makhzumi | Makkah | `R1`, `R5`, `R7`, `R8`, `R10`, `R19`, `R20` | Hanzalah ibn Abi Sufyan (`'Ubaydullah ibn Musa`, `'Abd Allah ibn Numayr`, `Waki'`, `al-Mu'afa ibn 'Imran`, `Rawh ibn 'Ubadah`) |
| Sa'd ibn 'Ubaydah al-Sulami | Kufah | `R2`, `R3`, `R12`, `R13`, `R14`, `R15` | Abu Malik al-Ashja'i (`Abu Khalid al-Ahmar`, `Yahya ibn Zakariyya`) |
| Muhammad ibn Zayd ibn 'Abd Allah ibn 'Umar | Madinah | `R4`, `R9`, `R16`, `R17`, `R18` | `'Asim ibn Muhammad` (`Mu'adh ibn Mu'adh`, `Hashim ibn al-Qasim`, `Bishr ibn al-Mufaddal`) |
| Salamah ibn Kuhayl al-Hadrami | Kufah | `R11` | `'Abd al-Malik ibn Abi Sulayman`, `Ya'la ibn 'Ubayd` |
| Habib ibn Abi Thabit | Kufah | `R6` (`needs_verification`) | `Su'ayr ibn al-Khims`, `Sufyan ibn 'Uyaynah` |

## Deterministic ICMA Metrics (automated chain analysis, 2026-12-25)

Command executed:
automated chain analysis (counted routes)

- **Routes Analyzed (Counted):** `15` (`13` `standalone_valid` + `2` `corroborative_only`) | **Unique Nodes:** `44` | **Direct Companion Branches:** `2` (`COMP_IBN_UMAR`, `COMP_JARIR_BAJALI`)
- **Excluded From Counted Figures (`8`):** `7` `needs_verification` (`R6`, `R13`, `R14`, `R16`, `R19`, `R20`, `R21`) + `1` `rejected` (`R22`).
- **Skipped `text_stub` Route (Kept in Tree, Excluded From Wording Math):** `R7`.
- **Rule-Selected Common Link (CL):** `'Asim ibn Muhammad ibn Zayd al-'Umari` (death date unrecorded, `3` direct students: `Mu'adh ibn Mu'adh`, `Hashim ibn al-Qasim`, `Bishr ibn al-Mufaddal`).
  - *Method note:* automated chain analysis excludes Companions from automatic CL/PCL promotion and also rejects `--common-link COMP_IBN_UMAR`. Consequently, `Abu Malik al-Ashja'i` (d. `140 AH`, `2` students) is labeled PCL, `Hanzalah ibn Abi Sufyan` (d. `151 AH`, `3` unbranched strands) is labeled `[SPIDER]`, and `R1`, `R2`, `R3`, `R5`, `R7`, `R8`, `R10`, `R11`, `R12`, `R15`, and `R23` are listed as graph "dives" bypassing `'Asim`.
- **Wording Correlation (14 Counted Non-Stub Routes, Rule-Selected CL `'Asim`):**
  - Cleaned tokens: Intra-branch `1.0` vs. Cross-branch `0.929`
  - Bigrams: Intra-branch `1.0` vs. Cross-branch `0.859`
  - Distinctive phrases: Intra-branch `1.0` vs. Cross-branch `0.94`
- **All-23 Comparison Run:** `67` nodes, `2` Companion branches, rule-selected CL `Hanzalah ibn Abi Sufyan` (d. `151 AH`, `5` direct students), intra-branch `1.0` vs. cross-branch `0.761`.
- **Supplementary Successor-Level Check (`COMP_IBN_UMAR`, 13 Counted Non-Stub Routes):** Excluding `R7` (`text_stub`) and Jarir `R23`, mean pairwise Arabic token Jaccard is `0.723` intra-branch (`n=18` pairs) vs. `0.570` cross-branch (`n=60` pairs).
- **Chronology & Validation (automated validation checks):** `0` errors across `9` JSON bundles, `701` canonical narrators, and `1379` HTML files. Zero chronology errors or chronology warnings on `R1` to `R23`. Expected concealed-transmission checks flagged on `R6` (`NAR_HABIB` `عن` `COMP_IBN_UMAR`, `NAR_SUFYAN_UYAYNAH` `عن` `NAR_SUAYR_KHIMS`).

## Primary `'Ilal` Reports & Defect Analysis (`5` Reports)

1. **Ibn Abi Hatim, *'Ilal al-Hadith* `#1961` (`1350/2922` to `2923`, 5/254 to 255):** Establishes the missing two links (`'Atiyyah ibn Qays` and `Yazid ibn Bishr al-Saksaki`) behind the unmapped weak parallel *Musnad Ahmad* `#4798`.
2. **al-Daraqutni, *'Ilal al-Daraqutni* `#3003` (`9082/4948` to `4949`, 13/129 to 130):** Resolves variation on Hanzalah ibn Abi Sufyan (`'Anbasah` reports `عن سالم` vs. `Waki'`, `'Ubaydullah ibn Musa`, and others reporting `عن عكرمة بن خالد عن ابن عمر`), affirms `'Ubaydullah ibn Musa`'s precision, and confirms `'Ikrimah`'s direct hearing from Ibn 'Umar (`سماع عكرمة بن خالد من ابن عمر؟ قال: صحيح`).
3. **al-Daraqutni, *'Ilal al-Daraqutni* `#3074` (`9082/5032`, 13/185) [Directly concerns `R11`]:** Documents raised vs. stopped (`رفع / وقف`) disagreement on `'Abd al-Malik ibn Abi Sulayman` from Salamah ibn Kuhayl (Sa'id ibn Salamah raises it; Ishaq ibn al-Azraq stops it; Malik ibn Mighwal also raises it from Salamah), and notes Yahya ibn Salamah inserts `مجاهد` (`فإن كان حفظه فقد وصل إسناده`).
4. **al-Daraqutni, *'Ilal al-Daraqutni* `#3102` (`9082/5068`, 13/211) [Directly concerns `R4`, `R9`, `R16`, `R17`, `R18`]:** Weighs Ahmad ibn Yunus adding `'Asim`'s brother `Waqid` against `Bishr ibn al-Mufaddal` (`R18`), `Mu'adh ibn Mu'adh` (`R4`, `R16`), and `Hashim ibn al-Qasim` (`R9`, `R17`) transmitting directly from their father. Holds it likely `'Asim` heard it from his father and confirmed it with `Waqid`.
5. **al-Daraqutni, *'Ilal al-Daraqutni* `#3117` (`9082/5083`, 13/221):** Lists stopped reports from Mujahid, Abu al-Jawza', and Wabarah, then rules raising it to the Prophet ﷺ is sound (`ورفعه صحيح`), citing Habib ibn Abi Thabit, Sa'd ibn 'Ubaydah, `'Abd al-Rahman ibn Abi Hunaydah`, and `'Amr ibn Murrah`.

## Variant Order, Combined Chains & Print Artifacts

1. **Order of fasting and pilgrimage:** Pilgrimage first appears in `R1`, `R3`, `R4`, `R8`, `R9`, `R11`, `R14`, `R15`, `R16`, `R17`, `R18`, `R19`, `R20`, `R21`, `R22`, and `R23`. Fasting first appears in `R2`, `R5`, `R6`, `R10`, `R12`, and `R13`. In `R2` (Muslim `#16/19`), Ibn 'Umar corrects the listener (`لا، صيام رمضان والحج، هكذا سمعته من رسول الله ﷺ`). Al-Nawawi (*Sharh Muslim* `1/178`) allows two hearings; Ibn Hajar (*Fath al-Bari* `1/50`) favors narration by meaning (`الرواية بالمعنى`) in Hanzalah's route; Abu 'Awanah (`1/50` to `51`) records a reversed correction from Asad ibn Musa.
2. **Combined chains (`تحويل`):** All combined chains in Abu Nu'aym *al-Mustakhraj* (`5562/75` to `76`) are split cleanly into individual routes (`#98a`/`#98b`, `#99a`/`#99b`, `#101a`/`#101b`, `#102a`/`#102b`).
3. **Print artifacts documented without trusting blindly:**
   - Shamela `5562` inserts inline modern editorial labels (`إسناده ضعيف` after `#98`, `صحيح` after `#100` and `#101`). Never used to override primary Rijal verification: `R12` is `standalone_valid` via `al-Hasan ibn Sufyan`, while `R16` remains `needs_verification` because `الحسين بن سفيان` is unresolved.
   - Shamela `13068/923` (`R21`) corrupts `أشعث بن عطاف` as `أشعث، عن عطاف`, disproved via `3722/7335` and `36357/901`.
   - Shamela `5562/75` (`R12`, `R13`) prints `سعيد بن عبيدة` for `سعد بن عبيدة`, and `5562/76` (`R19`) prints `المحرومي` for `المخزومي`.
   - Shamela `1727/79` (`R2`) prints `الهداني` for `الهمداني`.
   - Maymaniyyah print of Ahmad `#6301` (`R10`) adds `وأن محمدا رسول الله`, absent from manuscripts.
4. **Tier 2 / Tier 3 Rijal verification updates in Stage 2:**
   - `NAR_ABU_SHAYKH_ASBAHANI`: verified death year **369 AH** (`سلخ المحرم سنة تسع وستين وثلاث مائة`, *Siyar* `16/279`, `10906/10128`) and al-Dhahabi's caveat (`لولا ما يملأ تصانيفه بالواهيات`).
   - `NAR_ABDULLAH_AYYUB_MUKHARRAMI`: verified death year **265 AH** (aged over 90, *Tarikh Baghdad* `11/281`, `736/6206`).
   - `NAR_JABIR_JUFI` (`R22`): verified severe criticism in *Mizan* `1692/380` to `381` (`متروك` per al-Nasa'i; `كذاب ليس بشيء` per Ibn Ma'in; `كذاب` per Abu Hanifah, Za'idah, and al-Juzajani), barring elevation via `R22` (`عن`).
   - `NAR_IBRAHIM_BISTAM` (`R20`): strictly Tier 3 *al-Thiqat* (`5816/3363`) only; kept `unknown` / `needs_primary_verification` per guardrail.
   - `8` unresolved lower-tier transmitters (`R13`, `R14`, `R16`, `R19`, `R20`, `R21`) added to `narrators-registry.json` and `sources-index.json` as honest `unknown` / `needs_primary_verification` placeholders with zero fabricated grades or death years.

## Part D: Honest Side-by-Side Synthesis Checklist

- [x] **Classical Summary:** Names primary scholars and collections (`al-Bukhari`, `Muslim`, `al-Tirmidhi`, `al-Nasa'i`, `Ahmad`, `al-Daraqutni`, `Abu Nu'aym`, `al-Tabarani`, `'Abd ibn Humayd`), reports disagreements (`R6`, `R11`, `R18`, `R22`, `R23`) side by side, and avoids claiming `متواتر`.
- [x] **ICMA Summary:** Records exact automated chain analysis (counted routes) results (`15` counted routes, `44` nodes, rule-selected CL `'Asim ibn Muhammad`, PCL `Abu Malik al-Ashja'i`, spider `Hanzalah`), discloses the non-Companion CL rule, skips `R7` (`text_stub`), tags `[Exhaustive Multi-Corpus Bundle]` (`exhaustive_bundle`), and reports Jarir dispersion.
- [x] **Non-Conflation Check:** Neither lens claims to prove or disprove the other's distinct epistemic premise.
- [x] **Open Study Note (Placeholder):** Ready for Q's custom Dual-Lens Synthesis reflections after completing his study guide.
- [x] **Zero Legacy Fields:** Zero `"status"` keys, zero retired catch-all labels, zero prose dashes, and all `23` routes carry explicit `classical_route_status` and `icma_route_role`.
