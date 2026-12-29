# ICMA and Notes: `ittaqi-allaha-haythuma-kunta`

Scope tag: **[Preliminary ICMA: Partial Sample]**. 60 routes read in the primary books; this is not an exhaustive sweep.

## Companion Census Evidence

Four Companion attributions are mapped: Abu Dharr (23 routes), Mu'adh ibn Jabal (21), 'Abd Allah ibn 'Amr (10) and Anas (2). Four further routes start at a man below the Companions (R23, R24, R25, R71).

Not traced, and kept in `companion_census.remaining_companions`:

- Abu Hurayrah, named by al-Tirmidhi under «وفي الباب» (https://app.turath.io/book/1435?page=3433).
- Ibn 'Umar, mentioned by Ibn Rajab with a longer wording in paths with weakness (https://app.turath.io/book/4268?page=391).

## Dual-Lens Route Classification

No traced route is `standalone_valid`. 55 are `corroborative_only` and 5 are `rejected`. The reasons:

- The main axis runs from Maymun ibn Abi Shabib to Abu Dharr or Mu'adh, and Abu Hatim says Maymun's narration from Abu Dharr is not connected (https://app.turath.io/book/6046?page=213) and that his reports from both are mursal (https://app.turath.io/book/2170?page=3481). That is a mild break.
- No traced chain records an explicit hearing statement between Habib and Maymun; Habib is noted in the registry for concealed transmission. R03 does record Sufyan's «حدثني حبيب» (https://app.turath.io/book/25794?page=17756).
- The other paths are mursal or disconnected, pass through unnamed or weak men, or carry only part of the wording.

al-Tirmidhi nevertheless graded the Hadith, and al-Hakim authenticated it. Their grades are reported below and are not overridden by the route statuses, which describe each chain taken alone.

| Routes | `classical_route_status` | `icma_route_role` | Basis |
| :--- | :--- | :--- | :--- |
| R01 to R05, R07 to R10, R50, R52 to R56 | `corroborative_only` | `independent_branch` | Sufyan from Habib from Maymun from Abu Dharr; Maymun's link not connected |
| R06, R51 | `corroborative_only` | `text_stub` | al-Tirmidhi's shorthand references |
| R11, R57, R58, R80 | `corroborative_only` | `independent_branch` | al-A'mash from Shimr from unnamed shaykhs; partial wording |
| R59 | `corroborative_only` | `single_strand` | Yunus ibn Bukayr from al-A'mash; partial wording |
| R13, R14, R16 to R19, R21, R22, R61, R63, R64, R79 | `corroborative_only` | `independent_branch` | Maymun from Mu'adh; mursal according to Abu Hatim |
| R15, R62 | `corroborative_only` | `text_stub` | shorthand |
| R23, R24, R71 | `corroborative_only` | `independent_branch` | mursal of Maymun |
| R25, R26 | `corroborative_only` | `single_strand` | al-Hakam without a source; al-Hasan from Mu'adh |
| R27, R70, R75 | `corroborative_only` | `independent_branch` | Abu Salamah from Mu'adh; partial wording |
| R28 to R30, R72 to R74, R76 to R78 | `corroborative_only` | `independent_branch` | 'Abd Allah ibn 'Amr, different wording |
| R81 | `corroborative_only` | `text_stub` | shorthand |
| R32 | `corroborative_only` | `single_strand` | Anas through Hammad ibn Salamah |
| R12 | `rejected` | `single_strand` | Hisham ibn Ziyad, Taqrib «متروك» (https://app.turath.io/book/8609?page=498) |
| R20, R60, R65 | `rejected` | `single_strand` | Abu Maryam 'Abd al-Ghaffar, Abu Hatim and al-Nasa'i «متروك الحديث» (https://app.turath.io/book/1692?page=1307) |
| R31 | `rejected` | `single_strand` | Ibn Wahb al-Dinawari, al-Daraqutni «متروك» (https://app.turath.io/book/1692?page=1162) |

## Classical Determination

Named scholars only. No grade of our own is given.

- **al-Tirmidhi** (1987): the page prints «هَذَا حَدِيثٌ حَسَنٌ صَحِيحٌ», with a footnote reading «حسن» (https://app.turath.io/book/1435?page=3433).
- **al-Hakim:** «هذا حديث صحيح على شرط الشيخين، ولم يخرجاه» (https://app.turath.io/book/1424?page=333).
- **Ibn Rajab** disputes al-Hakim: «ولكن الحاكم خرجه، وقال: صحيح على شرط الشيخين، وهو وهم من وجهين» (https://app.turath.io/book/10443?page=438).
- **Abu Hatim** on connection: «سُئِلَ أَبِي عَنْ مَيْمُونِ بْنِ أَبِي شَبِيبٍ عَنْ أَبِي ذَرٍّ مُتَّصِلُ فَقَالَ لَا» (https://app.turath.io/book/6046?page=213).
- **al-Daraqutni** (question 987) sets out the difference from Habib (connected through Mu'adh, mursal, and in a further statement Abu Dharr), then the difference from al-Hakam, and ends: «وَكَانَ الْمُرْسَلُ أَشْبَهَ بِالصَّوَابِ» (https://app.turath.io/book/9082?page=1790). The sentence stands directly after al-Hakam. The page does not say whether it covers al-Hakam only or the whole question, so its scope is open. Ibn Rajab reads it as preferring the mursal: «ورجح الدارقطني هذا المرسل» (https://app.turath.io/book/10443?page=438). His other statement on the same topic at `9082/1793` belongs to question 988, a different Hadith, and is not used.
- **Which Companion:** al-Tirmidhi's teacher Mahmud ibn Ghaylan: «وَالصَّحِيحُ حَدِيثُ أَبِي ذَرٍّ» (https://app.turath.io/book/1435?page=3433). He prefers Abu Dharr over Mu'adh within al-Thawri's version; he does not say the chain is connected. It stands beside al-Daraqutni's statement.
- **Anas:** Ibn Rajab says Ibn 'Abd al-Barr's chain is «بإسناد فيه نظر» (https://app.turath.io/book/4268?page=391).
- **Spread:** solitary (`آحاد`), not mass transmitted.

## Secular ICMA

- **Common Link:** `No Single CL (Multi-Companion Dispersion)`; `common_link_id` is `null`. The analyzer counts 6 direct branches under the Prophet: the four Companions plus the two starts below them (Maymun, al-Hakam).
- **Separate runs** (same tool, routes limited to the Companion named): Abu Dharr alone gives Sufyan al-Thawri (d. 161); Mu'adh alone gives Habib ibn Abi Thabit (d. 119); Abu Dharr and Mu'adh together give Habib; 'Abd Allah ibn 'Amr alone gives Harmalah ibn 'Imran (d. 160). These figures come from those limited runs and not from the full bundle below.
- **Dives against Habib** in the combined run: R11, R26, R27, R57, R58, R59, R70, R75, R80. These are separate paths (al-A'mash through other teachers, al-Hasan, Abu Salamah), not proven bypasses.
- **Single strands:** R25, R26, R32, R59 among the counted routes.
- **Dating floor:** Habib's circulation (teaching period before his death in 119) for the Abu Dharr and Mu'adh wording. This is not a date of origin.
- **Wording (full bundle, 50 routes):** intra-branch 0.424 against cross-branch 0.185. `text_stub` routes R06, R15, R51, R62, R81 are skipped.

### Analyzer output, verbatim

Command: automated chain analysis

## Automated Chain & ICMA Summary: Fear Allah Wherever You Are
- **Sample Scope:** `preliminary_partial` (60 routes read in primary books. None stands on its own, 55 can only corroborate, and 5 are rejected and not counted. Five are shorthand references. They are not 60 independent chains. Some collectors named in footnotes were not traced, and two further Companions are only mentioned.)
- **Routes Analyzed:** 55 | **Unique Nodes:** 137 | **Direct Companion Branches:** 6 (5 branched, 1 single-strand)
- **Set Aside, Excluded from Counted Figures:** 5 route(s) (rejected / single_strand: R12, R20, R31, R60, R65)
- **Dual-Lens Taxonomy (Classical):** corroborative_only: 55
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 46, single_strand: 4, text_stub: 5
- **Common Link (CL):** No Single CL (Multi-Companion Dispersion)
- **Partial Common Links (PCLs):** Habib ibn Abi Thabit al-Asadi (4 students), Sufyan al-Thawri (7 students), Harmalah ibn 'Imran al-Tujibi (2 students), Sulayman ibn Mihran al-A'mash (6 students), Layth ibn Abi Sulaym (3 students), Waki' ibn al-Jarrah (2 students), 'Abd Allah ibn Salih al-Juhani (Scribe of al-Layth) (3 students), Abu Nu'aym al-Fadl ibn Dukayn (4 students), 'Abd al-Rahman ibn Mahdi (2 students), Jarir ibn 'Abd al-Hamid al-Dabbi (2 students), 'Abd Allah ibn Wahb (2 students), Muhammad ibn 'Amr ibn 'Alqamah (3 students), Yahya ibn Sa'id al-Qattan (2 students), al-Fudayl ibn 'Iyad (2 students), 'Uthman ibn Abi Shaybah (2 students), al-Fadl al-Sha'rani (2 students), Ya'qub ibn Humayd ibn Kasib (2 students), Yazid ibn Khalid ibn Mawhab (2 students)
- **Skipped `text_stub` Routes (Kept in Tree, Excluded from Wording Math):** R06, R15, R51, R62, R81
- **ICMA Structural Horizon:** No Single CL (Multi-Companion Dispersion) (6 direct Companion branches: 5 branched, 1 single-strand): ICMA compares independent Companion wording across branches with no single converging CL.
- **Wording Correlation (Cleaned Tokens, 50 routes):** Intra-branch = `0.424` vs. Cross-branch = `0.185`
- **Wording Correlation (Bigrams):** Intra-branch = `0.312` vs. Cross-branch = `0.115`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.339` vs. Cross-branch = `0.135`
- **For Comparison, All 60 Routes:** 153 nodes, 6 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.427`, cross-branch `0.198`

### Chronology & Continuity Warnings
- [TADLIS CHECK] R01: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R01: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R02: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R02: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R03: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R04: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R04: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R05: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R05: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R06: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R07: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R07: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R08: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R08: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R09: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R09: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R10: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R10: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R11: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Shimr ibn 'Atiyyah; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R13: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R13: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R13: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R14: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R14: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R14: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R15: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R15: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R15: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R16: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R16: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R17: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R17: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R18: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R18: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R19: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R19: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R20: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R20: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R21: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R21: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R21: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R22: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R22: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R22: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R23: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R23: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R24: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R26: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R26: al-Hasan al-Basri uses non-explicit 'عن' phrasing ('عن') from Mu'adh ibn Jabal; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R26: Abu Mu'awiyah Muhammad ibn Khazim al-Darir uses non-explicit 'عن' phrasing ('عن') from Isma'il ibn Muslim al-Makki; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R27: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R50: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R50: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R51: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R52: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R52: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R53: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R53: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R54: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R54: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R55: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R55: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R56: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R56: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R57: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Shimr ibn 'Atiyyah; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R58: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Shimr ibn 'Atiyyah; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R59: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Ibrahim al-Taymi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R60: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R60: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R61: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R61: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R62: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R63: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R63: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R64: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R64: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R64: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R65: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R70: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R71: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R75: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R77: al-Kuna wa al-Asma' of al-Dulabi (d. 310 AH) and teacher Ahmad ibn Shu'ayb al-Nasa'i (d. 303 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R79: Mu'adh ibn Jabal (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R79: Habib ibn Abi Thabit al-Asadi uses non-explicit 'عن' phrasing ('عن') from Maymun ibn Abi Shabib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R79: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Habib ibn Abi Thabit al-Asadi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R80: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Shimr ibn 'Atiyyah; check for explicit audition (تصريح بالسماع).

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_ABU_DHARR["Abu Dharr al-Ghifari (d. 32 AH) / أبو ذر الغفاري"]
    NAR_MAYMUN_ABI_SHABIB["Maymun ibn Abi Shabib (d. 83 AH) / ميمون بن أبي شبيب"]
    NAR_HABIB["Habib ibn Abi Thabit al-Asadi (d. 119 AH) [PCL] / حبيب بن أبي ثابت الأسدي"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) [PCL] / سفيان الثوري"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) [PCL] / وكيع بن الجراح الرؤاسي"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_IBN_MAHDI["'Abd al-Rahman ibn Mahdi (d. 198 AH) [PCL] / عبد الرحمن بن مهدي"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) [PCL] / يحيى بن سعيد القطان"]
    NAR_BUNDAR["Muhammad ibn Bashshar (Bundar) (d. 252 AH) / محمد بن بشار بندار"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    COL_BAZZAR["Musnad al-Bazzar (al-Bahr al-Zakhkhar) (d. 292 AH) / مسند البزار (البحر الزخار)"]
    NAR_ABU_AHMAD_ZUBAYRI["Abu Ahmad al-Zubayri (d. 203 AH) / أبو أحمد الزبيري"]
    NAR_MAHMUD_GHAYLAN["Mahmud ibn Ghaylan (d. 239 AH) / محمود بن غيلان"]
    NAR_ABU_NUAYM["Abu Nu'aym al-Fadl ibn Dukayn (d. 219 AH) [PCL] / أبو نعيم الفضل بن دكين"]
    COL_DARIMI["Sunan / Musnad al-Darimi (d. 255 AH) / سنن الدارمي"]
    NAR_ALI_IBN_ABD_AZIZ["'Ali ibn 'Abd al-'Aziz al-Baghawi (d. 286 AH) / علي بن عبد العزيز البغوي"]
    NAR_TABARANI["Sulayman ibn Ahmad al-Tabarani (d. 360 AH) / سليمان بن أحمد الطبراني"]
    COL_HILYAH["Hilyat al-Awliya' of Abu Nu'aym (d. 430 AH) / حلية الأولياء لأبي نعيم"]
    NAR_QABISA["Qabisah ibn 'Uqbah (d. 215 AH) / قبيصة بن عقبة"]
    NAR_HASAN_SALLAM["al-Hasan ibn Sallam al-Sawwaq (d. 277 AH) / الحسن بن سلام السواق"]
    NAR_IBN_SAMMAK["Abu 'Amr Ibn al-Sammak (d. 344 AH) / أبو عمرو ابن السماك"]
    COL_HAKIM_MUSTADRAK["al-Mustadrak of al-Hakim (d. 405 AH) / المستدرك على الصحيحين للحاكم"]
    NAR_MUSADDAD["Musaddad ibn Musarhad (d. 228 AH) / مسدد بن مسرهد"]
    NAR_YUSUF_QADI["Yusuf ibn Ya'qub al-Qadi (d. 297 AH) / يوسف بن يعقوب القاضي"]
    NAR_HASAN_MUH_ISHAQ["al-Hasan ibn Muhammad ibn Ishaq al-Isfarayini (d. 346 AH) / الحسن بن محمد بن إسحاق الإسفراييني"]
    NAR_ABU_HASAN_MUQRI["Abu al-Hasan al-Muqri' al-Isfarayini (d. 420 AH) / أبو الحسن المقرئ الإسفراييني"]
    COL_BAYHAQI_SHUAB["Shu'ab al-Iman of al-Bayhaqi (d. 458 AH) / شعب الإيمان للبيهقي"]
    NAR_ASHYAKH_SHIMR["Shimr's unnamed shaykhs of Taym / أشياخ من التيم"]
    NAR_SHIMR_ATIYYAH["Shimr ibn 'Atiyyah / شمر بن عطية"]
    NAR_AMASH["Sulayman ibn Mihran al-A'mash (d. 148 AH) [PCL] / سليمان بن مهران الأعمش"]
    NAR_ABU_MUAWIYAH["Abu Mu'awiyah Muhammad ibn Khazim al-Darir (d. 195 AH) / أبو معاوية محمد بن خازم الضرير"]
    COMP_MUADH["Mu'adh ibn Jabal (d. 18 AH) / معاذ بن جبل"]
    COL_WAKI_ZUHD["al-Zuhd of Waki' (d. 197 AH) / الزهد لوكيع"]
    NAR_LAYTH_ABI_SULAYM["Layth ibn Abi Sulaym (d. 148 AH) [PCL] / ليث بن أبي سليم"]
    NAR_IBN_ULAYYAH["Isma'il ibn Ibrahim ibn 'Ulayyah (d. 193 AH) / إسماعيل بن إبراهيم بن علية"]
    NAR_FUDAYL_IYAD["al-Fudayl ibn 'Iyad (d. 187 AH) [PCL] / الفضيل بن عياض"]
    NAR_IBRAHIM_SHAMMAS["Ibrahim ibn Shammas al-Samarqandi (d. 221 AH) / إبراهيم بن شماس السمرقندي"]
    NAR_ABBAS_DURI["'Abbas ibn Muhammad al-Duri (d. 271 AH) / عباس بن محمد الدوري"]
    NAR_ASAMM["Abu al-'Abbas Muhammad ibn Ya'qub al-Asamm (d. 346 AH) / أبو العباس محمد بن يعقوب الأصم"]
    NAR_HAKIM["Abu 'Abd Allah al-Hakim al-Naysaburi (d. 405 AH) / أبو عبد الله الحاكم النيسابوري"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) [PCL] / جرير بن عبد الحميد الضبي"]
    NAR_UTHMAN_ABI_SHAYBAH["'Uthman ibn Abi Shaybah (d. 239 AH) [PCL] / عثمان بن أبي شيبة"]
    NAR_HUSAYN_ISHAQ_TUSTARI["al-Husayn ibn Ishaq al-Tustari (d. 293 AH) / الحسين بن إسحاق التستري"]
    COL_TABARANI_KABIR["al-Mu'jam al-Kabir of al-Tabarani / المعجم الكبير للطبراني"]
    NAR_YAQUB_HUMAYD["Ya'qub ibn Humayd ibn Kasib (d. 240 AH) [PCL] / يعقوب بن حميد بن كاسب"]
    NAR_ABDULLAH_IBN_AHMAD["'Abd Allah ibn Ahmad ibn Hanbal (d. 290 AH) / عبد الله بن أحمد بن حنبل"]
    NAR_ALI_SALIH_MAKKI["'Ali ibn Salih al-Makki / علي بن صالح المكي"]
    NAR_SAID_SALIM_QADDAH["Sa'id ibn Salim al-Qaddah / سعيد بن سالم القداح"]
    NAR_ISHAQ_JUTI["Ishaq ibn Ibrahim ibn Juti al-San'ani / إسحاق بن إبراهيم بن جوتي الصنعاني"]
    NAR_ALI_BISHR_MAQARIDI["'Ali ibn Bishr al-Maqaridi / علي بن بشر المقاريضي"]
    COL_TABARANI_SAGHIR["al-Mu'jam al-Saghir of al-Tabarani / المعجم الصغير للطبراني"]
    NAR_MUSA_AYAN["Musa ibn A'yan al-Jazari (d. 177 AH) / موسى بن أعين الجزري"]
    NAR_SAID_HAFS_NUFAYLI["Sa'id ibn Hafs al-Nufayli (d. 237 AH) / سعيد بن حفص النفيلي"]
    NAR_JAFAR_FIRYABI["Ja'far ibn Muhammad al-Firyabi (d. 301 AH) / جعفر بن محمد الفريابي"]
    NAR_AJURRI["Abu Bakr al-Ajurri (d. 360 AH) / أبو بكر الآجري"]
    NAR_KHALAF_QASIM["Khalaf ibn al-Qasim Ibn al-Dabbagh (d. 393 AH) / خلف بن القاسم ابن الدباغ"]
    COL_TAMHID["al-Tamhid of Ibn 'Abd al-Barr (d. 463 AH) / التمهيد لابن عبد البر"]
    COL_MUSANNAF_IAS["Musannaf Ibn Abi Shaybah (d. 235 AH) / مصنف ابن أبي شيبة"]
    NAR_ABU_SINAN_SAID["Abu Sinan Sa'id ibn Sinan / أبو سنان سعيد بن سنان"]
    NAR_ISHAQ_SULAYMAN_RAZI["Ishaq ibn Sulayman al-Razi (d. 200 AH) / إسحاق بن سليمان الرازي"]
    COL_HANNAD_ZUHD["al-Zuhd of Hannad (d. 243 AH) / الزهد لهناد"]
    NAR_HAKAM_UTAYBAH["al-Hakam ibn 'Utaybah (d. 113 AH) / الحكم بن عتيبة"]
    NAR_SHUBAH["Shu'bah ibn al-Hajjaj al-'Ataki (d. 160 AH) / شعبة بن الحجاج العتكي"]
    NAR_ALI_JAD["'Ali ibn al-Ja'd al-Jawhari (d. 230 AH) / علي بن الجعد الجوهري"]
    COL_IBN_JAD["Musnad Ibn al-Ja'd (compiled by Abu al-Qasim al-Baghawi) (d. 317 AH) / مسند ابن الجعد (جمع أبي القاسم البغوي)"]
    NAR_HASAN_BASRI["al-Hasan al-Basri (d. 110 AH) / الحسن البصري"]
    NAR_ISMAIL_MUSLIM_MAKKI["Isma'il ibn Muslim al-Makki / إسماعيل بن مسلم المكي"]
    NAR_ABU_SALAMAH_ABD_RAHMAN["Abu Salamah ibn 'Abd al-Rahman (d. 94 AH) / أبو سلمة بن عبد الرحمن"]
    NAR_MUH_AMR_ALQAMAH["Muhammad ibn 'Amr ibn 'Alqamah (d. 145 AH) [PCL] / محمد بن عمرو بن علقمة"]
    NAR_MUH_BISHR["Muhammad ibn Bishr al-'Abdi (d. 203 AH) / محمد بن بشر العبدي"]
    COMP_IBN_AMR["'Abd Allah ibn 'Amr ibn al-'As al-Sahmi / عبد الله بن عمرو بن العاص السهمي"]
    NAR_ABU_SAID_MAHRI["Abu Sa'id mawla al-Mahri / أبو سعيد مولى المهري"]
    NAR_SAID_MAHRI["Abu al-Sumayt Sa'id al-Mahri / أبو السميط سعيد المهري"]
    NAR_HARMALAH_IMRAN["Harmalah ibn 'Imran al-Tujibi (d. 160 AH) [PCL] / حرملة بن عمران التجيبي"]
    NAR_IBN_WAHB["'Abd Allah ibn Wahb (d. 197 AH) [PCL] / عبد الله بن وهب"]
    NAR_YAZID_MAWHAB["Yazid ibn Khalid ibn Mawhab (d. 232 AH) [PCL] / يزيد بن خالد بن موهب"]
    NAR_IBN_QUTAYBAH_MUH_HASAN["Muhammad ibn al-Hasan ibn Qutaybah (d. 310 AH) / محمد بن الحسن بن قتيبة"]
    COL_IBN_HIBBAN["Sahih Ibn Hibban (d. 354 AH) / صحيح ابن حبان"]
    NAR_ABDULLAH_SALIH["'Abd Allah ibn Salih al-Juhani (Scribe of al-Layth) (d. 222 AH) [PCL] / عبد الله بن صالح الجهني كاتب الليث"]
    NAR_FADL_SHARANI["al-Fadl al-Sha'rani (d. 282 AH) [PCL] / الفضل بن محمد الشعراني"]
    NAR_ISMAIL_SHARANI["Isma'il al-Sha'rani (d. 347 AH) / إسماعيل بن محمد الشعراني"]
    NAR_MUTTALIB_SHUAYB["al-Muttalib ibn Shu'ayb al-Azdi (d. 282 AH) / المطلب بن شعيب الأزدي"]
    COL_TABARANI_AWSAT["al-Mu'jam al-Awsat (al-Tabarani) (d. 360 AH) / المعجم الأوسط للطبراني"]
    COMP_ANAS["Anas ibn Malik al-Ansari (d. 93 AH) / أنس بن مالك الأنصاري"]
    NAR_THABIT_BUNANI["Thabit al-Bunani (d. 127 AH) / ثابت البناني"]
    COL_TARIKH_DIMASHQ["Tarikh Dimashq of Ibn 'Asakir (d. 571 AH) / تاريخ دمشق لابن عساكر"]
    NAR_HAMMAD_SALAMAH["Hammad ibn Salamah (d. 167 AH) / حماد بن سلمة"]
    NAR_IBN_AISHAH_UBAYDULLAH["'Ubayd Allah ibn Muhammad, Ibn 'A'ishah (d. 228 AH) / عبيد الله بن محمد ابن عائشة"]
    NAR_MUH_HAFS_BASRI["Muhammad ibn Hafs al-Basri (d. 297 AH) / محمد بن حفص البصري"]
    NAR_HASAN_RASHIQ["al-Hasan ibn Rashiq / الحسن بن رشيق"]
    NAR_ALI_IBRAHIM_HAMMUYAH["'Ali ibn Ibrahim ibn Hammuyah (d. 426 AH) / علي بن إبراهيم بن حمويه"]
    NAR_MUH_KATHIR_ABDI["Muhammad ibn Kathir al-'Abdi (d. 223 AH) / محمد بن كثير العبدي"]
    NAR_AHMAD_SAYYAR["Ahmad ibn Sayyar al-Marwazi (d. 268 AH) / أحمد بن سيار المروزي"]
    NAR_MAHBUBI["Abu al-'Abbas al-Mahbubi (d. 346 AH) / أبو العباس المحبوبي"]
    NAR_MUH_ABI_BAKR_MUQADDAMI["Muhammad ibn Abi Bakr al-Muqaddami (d. 234 AH) / محمد بن أبي بكر المقدمي"]
    NAR_ABU_RABI_ATAKI["Abu al-Rabi' al-'Ataki al-Zahrani (d. 234 AH) / أبو الربيع سليمان بن داود العتكي الزهراني"]
    COL_YUSUF_QADI_DHIKR["al-Dhikr wa al-Tasbih of Yusuf al-Qadi (d. 297 AH) / الذكر والتسبيح ليوسف القاضي"]
    NAR_SHAYKH_TAYM["Unnamed shaykh of al-Taym / شيخ من التيم"]
    NAR_BISHR_MUSA["Bishr ibn Musa al-Asadi (d. 288 AH) / بشر بن موسى الأسدي"]
    NAR_IBN_SAWWAF["Abu 'Ali ibn al-Sawwaf (d. 359 AH) / أبو علي ابن الصواف"]
    NAR_YAZID_SHARIK["Yazid ibn Sharik al-Taymi / يزيد بن شريك التيمي"]
    NAR_IBRAHIM_TAYMI["Ibrahim al-Taymi (d. 92 AH) / إبراهيم التيمي"]
    NAR_YUNUS_BUKAYR["Yunus ibn Bukayr (d. 199 AH) / يونس بن بكير"]
    NAR_UQBAH_MUKRAM["'Uqbah ibn Mukram al-Dabbi (d. 234 AH) / عقبة بن مكرم الضبي"]
    NAR_HASAN_SUFYAN["al-Hasan ibn Sufyan al-Nasawi (d. 303 AH) / الحسن بن سفيان النسوي"]
    NAR_ABU_AMR_HAMDAN["Abu 'Amr ibn Hamdan al-Hiri (d. 376 AH) / أبو عمرو بن حمدان الحيري"]
    NAR_HADRAMI_MUTAYYAN["Muhammad ibn 'Abd Allah al-Hadrami (Mutayyan) (d. 297 AH) / محمد بن عبد الله الحضرمي مطين"]
    NAR_IBN_ARABI["Abu Sa'id Ibn al-A'rabi (d. 340 AH) / أبو سعيد ابن الأعرابي"]
    NAR_ABU_MUHAMMAD_IBN_YUSUF["Abu Muhammad 'Abd Allah ibn Yusuf (d. 409 AH) / أبو محمد عبد الله بن يوسف الأصبهاني"]
    NAR_AHMAD_IBN_AMR_KHALLAL["Ahmad ibn 'Amr al-Khallal (d. 291 AH) / أحمد بن عمرو الخلال"]
    NAR_DARAWARDI["'Abd al-'Aziz ibn Muhammad al-Darawardi (d. 187 AH) / عبد العزيز بن محمد الدراوردي"]
    NAR_IBRAHIM_HAMZAH_ZUBAYRI["Ibrahim ibn Hamzah al-Zubayri (d. 230 AH) / إبراهيم بن حمزة الزبيري"]
    NAR_MUSAB_IBRAHIM_HAMZAH["Mus'ab ibn Ibrahim al-Zubayri / مصعب بن إبراهيم الزبيري"]
    NAR_HAMID_MAHMUD["Hamid ibn Mahmud al-Muqri' (d. 266 AH) / حامد بن محمود المقرئ"]
    NAR_MAJDABADHI["Abu Tahir Muhammad ibn al-Hasan al-Muhammadabadhi (d. 336 AH) / أبو طاهر محمد بن الحسن المحمداباذي"]
    NAR_ABU_ALI_RUDHBARI["Abu 'Ali al-Husayn ibn Muhammad al-Rudhbari (d. 403 AH) / أبو علي الحسين بن محمد الروذباري"]
    NAR_MUH_SALIH_HANI["Muhammad ibn Salih ibn Hani' (d. 340 AH) / محمد بن صالح بن هانئ"]
    NAR_ALI_DAWUD_QANTARI["'Ali ibn Dawud al-Qantari (d. 272 AH) / علي بن داود القنطري"]
    COL_KHARAITI_MAKARIM["Makarim al-Akhlaq of al-Khara'iti (d. 327 AH) / مكارم الأخلاق للخرائطي"]
    NAR_ABDAH_IBN_SULAYMAN["'Abdah ibn Sulayman al-Kilabi (d. 187 AH) / عبدة بن سليمان الكلابي"]
    NAR_YAHYA_SULAYMAN_JUFI["Yahya ibn Sulayman al-Ju'fi (d. 237 AH) / يحيى بن سليمان الجعفي"]
    COL_FASAWI_MARIFAH["al-Ma'rifah wa al-Tarikh of al-Fasawi (d. 277 AH) / المعرفة والتاريخ للفسوي"]
    NAR_KHALID_RAWH["Khalid ibn Rawh al-Thaqafi (d. 280 AH) / خالد بن روح الثقفي"]
    NAR_NASAI["Ahmad ibn Shu'ayb al-Nasa'i (d. 303 AH) / أحمد بن شعيب النسائي"]
    COL_DULABI_KUNA["al-Kuna wa al-Asma' of al-Dulabi (d. 310 AH) / الكنى والأسماء للدولابي"]
    NAR_ABD_RAHIM_MUTARRIF["'Abd al-Rahim ibn Mutarrif (d. 232 AH) / عبد الرحيم بن مطرف"]
    NAR_MUH_KHADIR_BAZZAZ["Muhammad ibn al-Khadir al-Rafiqi / محمد بن الخضر الرافقي"]
    NAR_ABU_YAQUB_ADHRUI["Ishaq ibn Ibrahim al-Adhru'i (d. 344 AH) / إسحاق بن إبراهيم الأذرعي"]
    NAR_KHALAF_DARANI["Khalaf ibn Muhammad al-Darani (d. 409 AH) / خلف بن محمد الداراني"]
    NAR_ABD_AZIZ_KATTANI["'Abd al-'Aziz al-Kattani (d. 466 AH) / عبد العزيز الكتاني"]
    NAR_IBN_AKFANI["Ibn al-Akfani (d. 524 AH) / ابن الأكفاني"]
    NAR_AHMAD_KHULAYD["Ahmad ibn Khulayd al-Halabi (d. 280 AH) / أحمد بن خليد الحلبي"]
    NAR_ALI_AHMAD_MASSISI["'Ali ibn Ahmad al-Massisi (d. 364 AH) / علي بن أحمد المصيصي"]
    NAR_FASAWI["Ya'qub ibn Sufyan al-Fasawi (d. 277 AH) / يعقوب بن سفيان الفسوي"]
    NAR_ABDULLAH_JAFAR_DURUSTAWAYH["'Abd Allah ibn Ja'far Ibn Durustawayh (d. 347 AH) / عبد الله بن جعفر بن درستويه"]
    NAR_MUH_HUSAYN_QATTAN["Muhammad ibn al-Husayn al-Qattan (d. 415 AH) / محمد بن الحسين القطان"]
    COMP_ABU_DHARR --> |2 routes| NAR_ASHYAKH_SHIMR
    COMP_ABU_DHARR --> |17 routes| NAR_MAYMUN_ABI_SHABIB
    COMP_ABU_DHARR --> |2 routes| NAR_SHAYKH_TAYM
    COMP_ABU_DHARR --> NAR_YAZID_SHARIK
    COMP_ANAS --> NAR_THABIT_BUNANI
    COMP_IBN_AMR --> |10 routes| NAR_ABU_SAID_MAHRI
    COMP_MUADH --> |3 routes| NAR_ABU_SALAMAH_ABD_RAHMAN
    COMP_MUADH --> NAR_HASAN_BASRI
    COMP_MUADH --> |14 routes| NAR_MAYMUN_ABI_SHABIB
    NAR_ABBAS_DURI --> NAR_ASAMM
    NAR_ABDAH_IBN_SULAYMAN --> COL_HANNAD_ZUHD
    NAR_ABDULLAH_IBN_AHMAD --> COL_TABARANI_KABIR
    NAR_ABDULLAH_JAFAR_DURUSTAWAYH --> NAR_MUH_HUSAYN_QATTAN
    NAR_ABDULLAH_SALIH --> NAR_ALI_DAWUD_QANTARI
    NAR_ABDULLAH_SALIH --> |3 routes| NAR_FADL_SHARANI
    NAR_ABDULLAH_SALIH --> |2 routes| NAR_MUTTALIB_SHUAYB
    NAR_ABD_AZIZ_KATTANI --> NAR_IBN_AKFANI
    NAR_ABD_RAHIM_MUTARRIF --> NAR_MUH_KHADIR_BAZZAZ
    NAR_ABU_AHMAD_ZUBAYRI --> NAR_MAHMUD_GHAYLAN
    NAR_ABU_ALI_RUDHBARI --> COL_BAYHAQI_SHUAB
    NAR_ABU_AMR_HAMDAN --> COL_HILYAH
    NAR_ABU_HASAN_MUQRI --> |3 routes| COL_BAYHAQI_SHUAB
    NAR_ABU_MUAWIYAH --> COL_AHMAD
    NAR_ABU_MUAWIYAH --> COL_HANNAD_ZUHD
    NAR_ABU_MUHAMMAD_IBN_YUSUF --> COL_BAYHAQI_SHUAB
    NAR_ABU_NUAYM --> COL_DARIMI
    NAR_ABU_NUAYM --> NAR_AHMAD_KHULAYD
    NAR_ABU_NUAYM --> NAR_ALI_IBN_ABD_AZIZ
    NAR_ABU_NUAYM --> NAR_BISHR_MUSA
    NAR_ABU_NUAYM --> NAR_MAHMUD_GHAYLAN
    NAR_ABU_RABI_ATAKI --> COL_YUSUF_QADI_DHIKR
    NAR_ABU_SAID_MAHRI --> |10 routes| NAR_SAID_MAHRI
    NAR_ABU_SALAMAH_ABD_RAHMAN --> |3 routes| NAR_MUH_AMR_ALQAMAH
    NAR_ABU_SINAN_SAID --> |2 routes| NAR_ISHAQ_SULAYMAN_RAZI
    NAR_ABU_YAQUB_ADHRUI --> NAR_KHALAF_DARANI
    NAR_AHMAD_IBN_AMR_KHALLAL --> COL_TABARANI_KABIR
    NAR_AHMAD_KHULAYD --> NAR_ALI_AHMAD_MASSISI
    NAR_AHMAD_SAYYAR --> |2 routes| NAR_MAHBUBI
    NAR_AJURRI --> NAR_KHALAF_QASIM
    NAR_ALI_AHMAD_MASSISI --> COL_HILYAH
    NAR_ALI_BISHR_MAQARIDI --> COL_TABARANI_AWSAT
    NAR_ALI_BISHR_MAQARIDI --> COL_TABARANI_SAGHIR
    NAR_ALI_DAWUD_QANTARI --> COL_KHARAITI_MAKARIM
    NAR_ALI_IBN_ABD_AZIZ --> NAR_TABARANI
    NAR_ALI_IBRAHIM_HAMMUYAH --> COL_TAMHID
    NAR_ALI_JAD --> COL_IBN_JAD
    NAR_ALI_SALIH_MAKKI --> |2 routes| NAR_SAID_SALIM_QADDAH
    NAR_AMASH --> NAR_ABU_MUAWIYAH
    NAR_AMASH --> |2 routes| NAR_ABU_NUAYM
    NAR_AMASH --> |2 routes| NAR_ALI_SALIH_MAKKI
    NAR_AMASH --> NAR_JARIR_ABD_HAMID
    NAR_AMASH --> NAR_MUSA_AYAN
    NAR_AMASH --> NAR_YUNUS_BUKAYR
    NAR_ASAMM --> NAR_HAKIM
    NAR_ASHYAKH_SHIMR --> |2 routes| NAR_SHIMR_ATIYYAH
    NAR_BISHR_MUSA --> NAR_IBN_SAWWAF
    NAR_BUNDAR --> COL_BAZZAR
    NAR_BUNDAR --> COL_TIRMIDHI
    NAR_DARAWARDI --> NAR_IBRAHIM_HAMZAH_ZUBAYRI
    NAR_FADL_SHARANI --> |2 routes| NAR_ISMAIL_SHARANI
    NAR_FADL_SHARANI --> NAR_MUH_SALIH_HANI
    NAR_FASAWI --> NAR_ABDULLAH_JAFAR_DURUSTAWAYH
    NAR_FUDAYL_IYAD --> NAR_IBRAHIM_SHAMMAS
    NAR_FUDAYL_IYAD --> |2 routes| NAR_YAQUB_HUMAYD
    NAR_HABIB --> |2 routes| NAR_ABU_SINAN_SAID
    NAR_HABIB --> |3 routes| NAR_AMASH
    NAR_HABIB --> |7 routes| NAR_LAYTH_ABI_SULAYM
    NAR_HABIB --> |22 routes| NAR_SUFYAN_THAWRI
    NAR_HADRAMI_MUTAYYAN --> COL_TABARANI_KABIR
    NAR_HADRAMI_MUTAYYAN --> NAR_IBN_ARABI
    NAR_HAKAM_UTAYBAH --> NAR_SHUBAH
    NAR_HAKIM --> |4 routes| COL_BAYHAQI_SHUAB
    NAR_HAMID_MAHMUD --> NAR_MAJDABADHI
    NAR_HAMMAD_SALAMAH --> NAR_IBN_AISHAH_UBAYDULLAH
    NAR_HARMALAH_IMRAN --> |6 routes| NAR_ABDULLAH_SALIH
    NAR_HARMALAH_IMRAN --> |4 routes| NAR_IBN_WAHB
    NAR_HASAN_BASRI --> NAR_ISMAIL_MUSLIM_MAKKI
    NAR_HASAN_MUH_ISHAQ --> |3 routes| NAR_ABU_HASAN_MUQRI
    NAR_HASAN_RASHIQ --> NAR_ALI_IBRAHIM_HAMMUYAH
    NAR_HASAN_SALLAM --> |2 routes| NAR_IBN_SAMMAK
    NAR_HASAN_SUFYAN --> NAR_ABU_AMR_HAMDAN
    NAR_HUSAYN_ISHAQ_TUSTARI --> COL_TABARANI_KABIR
    NAR_IBN_AISHAH_UBAYDULLAH --> NAR_MUH_HAFS_BASRI
    NAR_IBN_AKFANI --> COL_TARIKH_DIMASHQ
    NAR_IBN_ARABI --> NAR_ABU_MUHAMMAD_IBN_YUSUF
    NAR_IBN_MAHDI --> COL_AHMAD
    NAR_IBN_MAHDI --> |2 routes| NAR_BUNDAR
    NAR_IBN_MAHDI --> NAR_MUH_ABI_BAKR_MUQADDAMI
    NAR_IBN_QUTAYBAH_MUH_HASAN --> COL_IBN_HIBBAN
    NAR_IBN_SAMMAK --> COL_HAKIM_MUSTADRAK
    NAR_IBN_SAMMAK --> NAR_HAKIM
    NAR_IBN_SAWWAF --> COL_HILYAH
    NAR_IBN_ULAYYAH --> COL_AHMAD
    NAR_IBN_WAHB --> |2 routes| NAR_YAHYA_SULAYMAN_JUFI
    NAR_IBN_WAHB --> |2 routes| NAR_YAZID_MAWHAB
    NAR_IBRAHIM_HAMZAH_ZUBAYRI --> NAR_MUSAB_IBRAHIM_HAMZAH
    NAR_IBRAHIM_SHAMMAS --> NAR_ABBAS_DURI
    NAR_IBRAHIM_TAYMI --> NAR_AMASH
    NAR_ISHAQ_JUTI --> |2 routes| NAR_ALI_BISHR_MAQARIDI
    NAR_ISHAQ_SULAYMAN_RAZI --> COL_HANNAD_ZUHD
    NAR_ISHAQ_SULAYMAN_RAZI --> NAR_HAMID_MAHMUD
    NAR_ISMAIL_MUSLIM_MAKKI --> NAR_ABU_MUAWIYAH
    NAR_ISMAIL_SHARANI --> COL_HAKIM_MUSTADRAK
    NAR_ISMAIL_SHARANI --> NAR_HAKIM
    NAR_JAFAR_FIRYABI --> NAR_AJURRI
    NAR_JARIR_ABD_HAMID --> NAR_ABU_RABI_ATAKI
    NAR_JARIR_ABD_HAMID --> |3 routes| NAR_UTHMAN_ABI_SHAYBAH
    NAR_KHALAF_DARANI --> NAR_ABD_AZIZ_KATTANI
    NAR_KHALAF_QASIM --> COL_TAMHID
    NAR_KHALID_RAWH --> NAR_NASAI
    NAR_LAYTH_ABI_SULAYM --> |3 routes| NAR_FUDAYL_IYAD
    NAR_LAYTH_ABI_SULAYM --> NAR_IBN_ULAYYAH
    NAR_LAYTH_ABI_SULAYM --> |3 routes| NAR_JARIR_ABD_HAMID
    NAR_MAHBUBI --> COL_HAKIM_MUSTADRAK
    NAR_MAHBUBI --> NAR_HAKIM
    NAR_MAHMUD_GHAYLAN --> |3 routes| COL_TIRMIDHI
    NAR_MAJDABADHI --> NAR_ABU_ALI_RUDHBARI
    NAR_MAYMUN_ABI_SHABIB --> |34 routes| NAR_HABIB
    NAR_MUH_ABI_BAKR_MUQADDAMI --> |2 routes| NAR_YUSUF_QADI
    NAR_MUH_AMR_ALQAMAH --> NAR_ABDAH_IBN_SULAYMAN
    NAR_MUH_AMR_ALQAMAH --> NAR_DARAWARDI
    NAR_MUH_AMR_ALQAMAH --> NAR_MUH_BISHR
    NAR_MUH_BISHR --> COL_MUSANNAF_IAS
    NAR_MUH_HAFS_BASRI --> NAR_HASAN_RASHIQ
    NAR_MUH_HUSAYN_QATTAN --> COL_BAYHAQI_SHUAB
    NAR_MUH_KATHIR_ABDI --> |2 routes| NAR_AHMAD_SAYYAR
    NAR_MUH_KHADIR_BAZZAZ --> NAR_ABU_YAQUB_ADHRUI
    NAR_MUH_SALIH_HANI --> COL_HAKIM_MUSTADRAK
    NAR_MUSAB_IBRAHIM_HAMZAH --> COL_TABARANI_KABIR
    NAR_MUSADDAD --> NAR_YUSUF_QADI
    NAR_MUSA_AYAN --> NAR_SAID_HAFS_NUFAYLI
    NAR_MUTTALIB_SHUAYB --> COL_TABARANI_AWSAT
    NAR_MUTTALIB_SHUAYB --> COL_TABARANI_KABIR
    NAR_NASAI --> COL_DULABI_KUNA
    NAR_QABISA --> |2 routes| NAR_HASAN_SALLAM
    NAR_SAID_HAFS_NUFAYLI --> NAR_JAFAR_FIRYABI
    NAR_SAID_MAHRI --> |10 routes| NAR_HARMALAH_IMRAN
    NAR_SAID_SALIM_QADDAH --> |2 routes| NAR_ISHAQ_JUTI
    NAR_SHAYKH_TAYM --> |2 routes| NAR_SHIMR_ATIYYAH
    NAR_SHIMR_ATIYYAH --> |4 routes| NAR_AMASH
    NAR_SHUBAH --> NAR_ALI_JAD
    NAR_SUFYAN_THAWRI --> COL_WAKI_ZUHD
    NAR_SUFYAN_THAWRI --> NAR_ABU_AHMAD_ZUBAYRI
    NAR_SUFYAN_THAWRI --> |3 routes| NAR_ABU_NUAYM
    NAR_SUFYAN_THAWRI --> |4 routes| NAR_IBN_MAHDI
    NAR_SUFYAN_THAWRI --> |2 routes| NAR_MUH_KATHIR_ABDI
    NAR_SUFYAN_THAWRI --> |2 routes| NAR_QABISA
    NAR_SUFYAN_THAWRI --> |6 routes| NAR_WAKI_JARRAH
    NAR_SUFYAN_THAWRI --> |3 routes| NAR_YAHYA_QATTAN
    NAR_TABARANI --> COL_HILYAH
    NAR_THABIT_BUNANI --> NAR_HAMMAD_SALAMAH
    NAR_UQBAH_MUKRAM --> NAR_HASAN_SUFYAN
    NAR_UTHMAN_ABI_SHAYBAH --> |2 routes| NAR_HADRAMI_MUTAYYAN
    NAR_UTHMAN_ABI_SHAYBAH --> NAR_HUSAYN_ISHAQ_TUSTARI
    NAR_WAKI_JARRAH --> |3 routes| COL_AHMAD
    NAR_WAKI_JARRAH --> COL_MUSANNAF_IAS
    NAR_WAKI_JARRAH --> NAR_ABD_RAHIM_MUTARRIF
    NAR_WAKI_JARRAH --> NAR_MAHMUD_GHAYLAN
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAHYA_QATTAN --> NAR_MUH_ABI_BAKR_MUQADDAMI
    NAR_YAHYA_QATTAN --> NAR_MUSADDAD
    NAR_YAHYA_SULAYMAN_JUFI --> COL_FASAWI_MARIFAH
    NAR_YAHYA_SULAYMAN_JUFI --> NAR_FASAWI
    NAR_YAQUB_HUMAYD --> NAR_ABDULLAH_IBN_AHMAD
    NAR_YAQUB_HUMAYD --> NAR_AHMAD_IBN_AMR_KHALLAL
    NAR_YAZID_MAWHAB --> NAR_IBN_QUTAYBAH_MUH_HASAN
    NAR_YAZID_MAWHAB --> NAR_KHALID_RAWH
    NAR_YAZID_SHARIK --> NAR_IBRAHIM_TAYMI
    NAR_YUNUS_BUKAYR --> NAR_UQBAH_MUKRAM
    NAR_YUSUF_QADI --> |3 routes| NAR_HASAN_MUH_ISHAQ
    PROPHET --> |22 routes| COMP_ABU_DHARR
    PROPHET --> COMP_ANAS
    PROPHET --> |10 routes| COMP_IBN_AMR
    PROPHET --> |18 routes| COMP_MUADH
    PROPHET --> NAR_HAKAM_UTAYBAH
    PROPHET --> |3 routes| NAR_MAYMUN_ABI_SHABIB
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_ABU_DHARR fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_MAYMUN_ABI_SHABIB fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HABIB fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_MAHDI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_BUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_BAZZAR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_AHMAD_ZUBAYRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MAHMUD_GHAYLAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_NUAYM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_DARIMI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ALI_IBN_ABD_AZIZ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_TABARANI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_HILYAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_QABISA fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HASAN_SALLAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_SAMMAK fill:#15803d,stroke:#166534,color:#ffffff
    style COL_HAKIM_MUSTADRAK fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUSADDAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUSUF_QADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HASAN_MUH_ISHAQ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_HASAN_MUQRI fill:#64748b,stroke:#475569,color:#ffffff
    style COL_BAYHAQI_SHUAB fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ASHYAKH_SHIMR fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_SHIMR_ATIYYAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_AMASH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_MUAWIYAH fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_MUADH fill:#0f766e,stroke:#115e59,color:#ffffff
    style COL_WAKI_ZUHD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_LAYTH_ABI_SULAYM fill:#c2410c,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_ULAYYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_FUDAYL_IYAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBRAHIM_SHAMMAS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABBAS_DURI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ASAMM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HAKIM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_UTHMAN_ABI_SHAYBAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_HUSAYN_ISHAQ_TUSTARI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TABARANI_KABIR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAQUB_HUMAYD fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABDULLAH_IBN_AHMAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_SALIH_MAKKI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_SAID_SALIM_QADDAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ISHAQ_JUTI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_ALI_BISHR_MAQARIDI fill:#64748b,stroke:#475569,color:#ffffff
    style COL_TABARANI_SAGHIR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUSA_AYAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAID_HAFS_NUFAYLI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_JAFAR_FIRYABI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AJURRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_KHALAF_QASIM fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TAMHID fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_MUSANNAF_IAS fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_SINAN_SAID fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ISHAQ_SULAYMAN_RAZI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_HANNAD_ZUHD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAKAM_UTAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHUBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_JAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_JAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HASAN_BASRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISMAIL_MUSLIM_MAKKI fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_ABU_SALAMAH_ABD_RAHMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_AMR_ALQAMAH fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUH_BISHR fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_IBN_AMR fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ABU_SAID_MAHRI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_SAID_MAHRI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_HARMALAH_IMRAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_WAHB fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YAZID_MAWHAB fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_QUTAYBAH_MUH_HASAN fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_HIBBAN fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABDULLAH_SALIH fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_FADL_SHARANI fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ISMAIL_SHARANI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_MUTTALIB_SHUAYB fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_TABARANI_AWSAT fill:#334155,stroke:#1e293b,color:#ffffff
    style COMP_ANAS fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_THABIT_BUNANI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TARIKH_DIMASHQ fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAMMAD_SALAMAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_AISHAH_UBAYDULLAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_HAFS_BASRI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_HASAN_RASHIQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ALI_IBRAHIM_HAMMUYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_KATHIR_ABDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AHMAD_SAYYAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MAHBUBI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_ABI_BAKR_MUQADDAMI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_RABI_ATAKI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_YUSUF_QADI_DHIKR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SHAYKH_TAYM fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_BISHR_MUSA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_SAWWAF fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_SHARIK fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_TAYMI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUNUS_BUKAYR fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_UQBAH_MUKRAM fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HASAN_SUFYAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_AMR_HAMDAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HADRAMI_MUTAYYAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ARABI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_MUHAMMAD_IBN_YUSUF fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AHMAD_IBN_AMR_KHALLAL fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_DARAWARDI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBRAHIM_HAMZAH_ZUBAYRI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUSAB_IBRAHIM_HAMZAH fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_HAMID_MAHMUD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MAJDABADHI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_ALI_RUDHBARI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_MUH_SALIH_HANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_DAWUD_QANTARI fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_KHARAITI_MAKARIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABDAH_IBN_SULAYMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAHYA_SULAYMAN_JUFI fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_FASAWI_MARIFAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_KHALID_RAWH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_NASAI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_DULABI_KUNA fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABD_RAHIM_MUTARRIF fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_KHADIR_BAZZAZ fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_ABU_YAQUB_ADHRUI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_KHALAF_DARANI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_ABD_AZIZ_KATTANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_AKFANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AHMAD_KHULAYD fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_ALI_AHMAD_MASSISI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_FASAWI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_JAFAR_DURUSTAWAYH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_HUSAYN_QATTAN fill:#15803d,stroke:#166534,color:#ffffff
```

## Synthesis Checklist

- [x] Classical summary: al-Tirmidhi's grade, al-Hakim, Ibn Rajab's objection, Abu Hatim, Mahmud ibn Ghaylan and al-Daraqutni are each reported; not mass transmitted.
- [x] ICMA summary: no single Common Link; Habib for the Abu Dharr and Mu'adh reports; dives, single strands and stubs listed; partial sample.
- [x] Non-conflation: neither lens is framed as proving or disproving the other.
- [ ] Open study note (placeholder).
- [x] Zero legacy fields: no "suspect" label; every route holds both fields.

## Scholarly Critiques and Open Items

- A reading in the manner of Schacht or Juynboll would treat Habib as the man who put the wording into circulation and the Companion link above him as extended upward; the single line through Maymun gives ICMA nothing to test above Habib. The critics had raised the break at Maymun on their own grounds.
- **Chronology warnings.** The tool flags «عن» for Habib, Sufyan al-Thawri, al-A'mash and others; the validator lists the same links as notes. The «عن» of Habib from Maymun is weighed above. al-Hakam is second tier in Tabaqat al-Mudallisin (https://app.turath.io/book/1186?page=27). The close death years flagged for Mu'adh against the Prophet are expected for a Companion.
- Not traced (footnote clues only): Ibn Abi al-Dunya, al-Samt 22 (Abu Salamah); al-Khatib, al-Faqih 2/47 (mursal); Ibn al-Abbar, Mu'jam (Anas through Hammad); Shu'ab al-Iman 544 (a Mu'adh testament through an unnamed man) [Needs Primary Verification].
- Tarikh Dimashq 66/175 (https://app.turath.io/book/71?page=30340) cites Abu Dharr's words with no chain; kept as a note, not a route.
- Identity and grade gaps: the unnamed shaykh of al-Taym (R58, R80) and the unnamed shaykhs of Shimr (R11, R57); no grade found for Ahmad al-Khallal, 'Ali ibn Bishr al-Maqaridi, Sa'id al-Mahri (a sole listing is not `توثيق`), Muhammad ibn Khadir, Khalaf al-Darani. Identity probable only: Muhammad ibn Hafs al-Basri, al-Samarqandi, al-Malini. Isma'il ibn 'Amr's and Habib's link to Abu Maryam is not named in the biography read.
- Death years not found on a page read: Ibn Akhi al-Asma'i, al-Abhari, Ibn Rashiq, Mus'ab [Needs Primary Verification].
- R21 and R63/R64: the print gives both «إبراهيم بن إسحاق» and «إسحاق بن إبراهيم»; R28 «المقبري» and R76 «حلقك» are print slips.
- R73: the pair naming Bishr ibn Sahl al-Labbad is an editor's restoration; kept as one strand, so he is in `02` and in no chain.
- R62 and R81: the chain tails are taken over by «فذكره» from R17 and R78; R55: Qabisa's verb is read from the shared sentence.
- `02` holds one source line added by hand for NAR_SHAYKH_TAYM (https://app.turath.io/book/10495?page=1364, the chain page, not a biography); running `assemble_evidence.py` again would overwrite it.

## Registry Decisions (2026-12-26)

1. **Critic death years**, each from a page read: al-Khatib al-Baghdadi 463 (https://app.turath.io/book/71?page=1823); Ibn Khazraj 478 (https://app.turath.io/book/22669?page=8064); Ibn Nasir al-Din 842 (https://app.turath.io/book/11988?page=5453); Ibn Kathir 774 (https://app.turath.io/book/20578?page=45); al-Haythami 807 (https://app.turath.io/book/3283?page=367); Ibn Abi al-Fawaris 412 (https://app.turath.io/book/29560?page=1519); al-Silafi 576 (https://app.turath.io/book/9584?page=157); Ibn Yunus 347 (https://app.turath.io/book/1583?page=612); Ibn 'Asakir 571 (https://app.turath.io/book/6677?page=5733). Critic names follow the archive: old «al-Khatib», new «al-Khatib al-Baghdadi» (الخطيب البغدادي); old «al-Hakim», new «al-Hakim al-Naysaburi» (الحاكم النيسابوري, d. 405).
2. **Ibn Makula:** disputed (475, 479, 486, 487 on https://app.turath.io/book/1583?page=799), for example «إما في سنة ست أو سبع وثمانين وأربعمائة». Old value 475; new value none.
3. **Work 5903** is a modern book by Khalil ibn Muhammad al-'Arabi, «الفرائد على مجمع الزوائد» (https://app.turath.io/book/5903?page=1). Old title «الفرائد لخليل العربي». It is never presented as a classical critic.
4. **Ibn Wahb al-Dinawari:** `accused_fabricator`. al-Daraqutni «كان يضع الحديث» and «متروك» (https://app.turath.io/book/1692?page=1162); others accepted him. The explained severe criticism comes first, so R31 is `rejected`. This does not touch R32.
5. **Abu Maryam:** `accused_fabricator`. Ibn al-Madini «كان يضع الحديث» (https://app.turath.io/book/1692?page=1307). His identity as 'Abd al-Ghaffar in al-Hakam's version is stated by al-Daraqutni: «رَوَاهُ أَبُو مَرْيَمَ عَبْدُ الْغَفَّارِ، عَنِ الْحَكَمِ» (https://app.turath.io/book/9082?page=1790).
6. **R12:** the print «عن أبي المقدام» (https://app.turath.io/book/26510?page=5) is a slip for Abu al-Miqdam as the kunya of Hisham ibn Ziyad (https://app.turath.io/book/10495?page=986). One man; the print is kept verbatim.
7. **NAR_ABU_TAHIR_MUHAMMADABADI** joined to the existing `NAR_MAJDABADHI`.
8. **Maymun:** `saduq`, Taqrib «صدوق كثير الإرسال» (https://app.turath.io/book/8609?page=482); Ibn Ma'in's «ضعيف» as al-Dhahabi quotes it is noted (https://app.turath.io/book/1692?page=2263). Links to Abu Dharr and Mu'adh are treated as disconnected.
9. **Layth ibn Abi Sulaym:** the registry grade `weak` is kept and his routes are `corroborative_only`; Ahmad: «مضطرب الحديث، ولكن حدث عنه الناس».
10. **R59** stays `corroborative_only`: a lone line through Yunus ibn Bukayr (Taqrib «صدوق يخطىء», https://app.turath.io/book/8609?page=539).
11. **Hamid ibn Mahmud:** death 266 (al-Khatib, https://app.turath.io/book/9076?page=608); the 206 of Tarikh al-Islam (https://app.turath.io/book/12397?page=9971) is taken as a print slip.
12. **Two identities joined to the archive:** old `NAR_ABU_RABI_ZAHRANI`, new `NAR_ABU_RABI_ATAKI` (Sulayman ibn Dawud, d. 234, same Taqrib page https://app.turath.io/book/8609?page=177); old `NAR_ABU_HUSAYN_IBN_FADL`, new `NAR_MUH_HUSAYN_QATTAN` (d. 415, same biography page https://app.turath.io/book/736?page=958). Name, death year and source page agree. The IDs were renamed in `01` and `02`.
13. **Verdict quotes** of NAR_SAID_MAHRI, NAR_ABU_YAQUB_ADHRUI and NAR_ABD_AZIZ_KATTANI are shortened to leave out printed footnote figures.
