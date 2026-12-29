# ICMA and Notes: `min-husn-islam-al-mar`

Scope tag: **[Preliminary ICMA: Partial Sample]**. 24 routes in the primary books read; this is not an exhaustive sweep.

## Companion Census Evidence

Six Companions were found named for this wording. Five are mapped: Abu Hurayrah (R17 to R22), al-Husayn ibn 'Ali (R8 to R12, R14), 'Ali ibn Abi Talib (R14, R15), al-Harith ibn Hisham (R15, R16), Zayd ibn Thabit (R23). Ibn 'Umar stays in `companion_census.remaining_companions`: al-Daraqutni names him only as a slip (https://app.turath.io/book/9082?page=2435), and no chain page was located.

The printed words «عن علي بن حُسين، عن علي بن أبي طالب» in the heading of the al-Tamhid chapter (https://app.turath.io/book/1719?page=3151, https://app.turath.io/book/236?page=3478) are not an 'Ali route: the same page calls the report Mursal. That «بن» slipped into «عن» is **our inference**, not a statement of either editor.

## Dual-Lens Route Classification

| Routes | Companion | `classical_route_status` | `icma_route_role` | Basis |
| :--- | :--- | :--- | :--- | :--- |
| R1 to R4 | none (Successor's report) | `corroborative_only` | `independent_branch` | Malik and Yunus from al-Zuhri; al-Tirmidhi https://app.turath.io/book/1435?page=4011 |
| R5, R24 | none | `corroborative_only` | `independent_branch` | Ma'mar through 'Abd al-Razzaq and Wuhayb; al-Bayhaqi: «هذا مرسل» https://app.turath.io/book/10660?page=3355 |
| R6 | none | `corroborative_only` | `independent_branch` | Ziyad ibn Sa'd from al-Zuhri |
| R7 | none | `corroborative_only` | `dive` | Lone line through Yusuf ibn Asbat; Abu Nu'aym: gharib https://app.turath.io/book/10495?page=2953 |
| R13 | none | `corroborative_only` | `single_strand` | Variant wording; Ibn 'Adi knows only Khalaf from Ya'la |
| R8 | al-Husayn | `rejected` | `dive` | al-Daraqutni: slip https://app.turath.io/book/9082?page=5133 |
| R9 | al-Husayn | `rejected` | `independent_branch` | al-Daraqutni https://app.turath.io/book/9082?page=660; al-Bukhari (general) https://app.turath.io/book/956?page=1618 |
| R10, R11 | al-Husayn | `rejected` | `single_strand` | al-Daraqutni 9082 pages 659 and 660; Ibn 'Adi on R11 |
| R12 | al-Husayn | `rejected` | `dive` | Musa ibn 'Umayr abandoned |
| R14 | 'Ali | `rejected` | `single_strand` | al-Bayhaqi https://app.turath.io/book/10660?page=6817 |
| R15, R16 | 'Ali, al-Harith | `rejected` | `excluded_anachronism` | Meeting impossible; Yahya ibn Abi Unaysah weak, abandoned by some |
| R17 to R19 | Abu Hurayrah | `rejected` | independent_branch (one branch at Qurrah) | al-Bukhari https://app.turath.io/book/956?page=1618; al-Tirmidhi https://app.turath.io/book/1435?page=4011; al-Daraqutni https://app.turath.io/book/9082?page=660 |
| R20 | Abu Hurayrah | `rejected` | `dive` | Abu Hatim: «منكر جدا» https://app.turath.io/book/1350?page=2833 |
| R21 | Abu Hurayrah | `rejected` | `dive` | al-Ghifari abandoned |
| R22 | Abu Hurayrah | `rejected` | `single_strand` | Ibn 'Abd al-Barr https://app.turath.io/book/1719?page=3154 |
| R23 | Zayd ibn Thabit | `rejected` | `dive` | Muhammad ibn Kathir ibn Marwan abandoned |

Counts: `corroborative_only` 9 (R1 to R7, R13, R24), `rejected` 15. `independent_branch` 11 (R1 to R6, R9, R17 to R19, R24, with R17 to R19 being one branch), `single_strand` 5, `dive` 6, `excluded_anachronism` 2.

**About the analyzer's labels.** The build tool does not accept the two dual-lens fields, so the folio JSON carries only counted or rejected. The analyzer therefore runs on its legacy fallback and prints `standalone_valid: 9` and `independent_branch: 9`. That is a tool default, not a scholarly grade. The Mursal routes are `corroborative_only`; the table above is the real classification.

## Classical Determination

**Preserved form (وصل and إرسال).** The preserved report is that of 'Ali ibn al-Husayn from the Prophet ﷺ (Malik, Yunus, Ma'mar, Ziyad ibn Sa'd from al-Zuhri). It is a Successor's report, so weak by broken chain as it stands, and not a Companion route.

**The connected chain through Abu Hurayrah.** R17 to R19 are one chain at Qurrah (al-Awza'i, Qurrah, al-Zuhri, Abu Salamah, Abu Hurayrah). `rejected` applies to this connection, not to the meaning. The disagreement is real:

- al-Nawawi, after citing Abu Hurayrah's report: «حديثٌ حسنٌ.» (https://app.turath.io/book/10639?page=748)
- Ibn Rajab on that grading: «وقد حسنه الشيخ المصنف ﵀؛ لأن رجال إسناده ثقات، وقرة بن عبد الرحمن بن حيويل وثقه قوم وضعفه آخرون، وقال ابنُ عبد البرِّ: هذا الحديثُ محفوظ عن الزهري بهذا الِإسناد من رواية الثقات» (https://app.turath.io/book/4268?page=281)
- Ibn Rajab, same page: «وأما أكثر الأئمة، فقالوا: ليس هو بمحفوظ بهذا الِإسناد وإنما هو محفوظٌ عن الزهري، عن عليّ بن حسين، عن النبيّ - ﷺ - مرسلًا» (https://app.turath.io/book/4268?page=281). He names Ahmad and Ibn Ma'in; the list continues on the next page, which was not opened.
- al-Bukhari: «ولا يصح إلا عَنْ علي بْن حسين عَنِ النَّبِيِّ» (https://app.turath.io/book/956?page=1618)
- al-Daraqutni: «وَالصَّحِيحُ قَوْلُ مَنْ أَرْسَلَهُ عَنْ عَلِيِّ بْنِ الْحُسَيْنِ، عَنِ النَّبِيِّ ﷺ.» (https://app.turath.io/book/9082?page=660)
- al-Tirmidhi: «وَهَذَا عِنْدَنَا أَصَحُّ مِنْ حَدِيثِ أَبِي سَلَمَةَ عَنْ أَبِي هُرَيْرَةَ» (https://app.turath.io/book/1435?page=4011)

An error on al-Zuhri's report cannot corroborate that same report.

**Five conditions.** Continuity: the preserved form is broken above the Successor; R8 is broken below al-Husayn; R15 and R16 require an impossible meeting. Uprightness and precision: the main students of al-Zuhri are reliable; several Companion chains rest on abandoned or weak men. Freedom from anomaly: the Companion additions oppose stronger students. Freedom from hidden defect: the connection (وصل) of a report preserved as Mursal is the central defect.

**Spread.** Not mass transmitted (متواتر).

**Critic conflicts.** Qurrah: «صدوق له مناكير» (https://app.turath.io/book/8609?page=381); Ahmad: «منكر الحديث جدا» (https://app.turath.io/book/3722?page=12470); Ibn 'Adi: «لم أر لَهُ حديثا منكرا جدا، وأرجو أنه لا بأس به» (https://app.turath.io/book/3722?page=12471). He is not strong enough to overturn Malik and those with him.

## Secular ICMA

**Common Link: Ibn Shihab al-Zuhri (d. 125 AH), chosen with `--common-link NAR_ZUHRI`.** Run without the option, the unmodified tool selects 'Ali ibn al-Husayn (2 direct students), because R7 reaches him through al-Baqir without passing al-Zuhri, so only 'Ali ibn al-Husayn stands in every counted route. The option is used for these reasons: al-Zuhri has five students in the counted routes, and since R24 was separated from R5 the tool accepts him; critics and collectors centre the report on al-Zuhri; R7 is a single strange line through Yusuf ibn Asbat, whom Abu Hatim would not rely on. No route was altered to reach this.

**What the partial sample can and cannot show.** It can show that the Successor's report circulated from al-Zuhri through several independent students, so the latest possible date of circulation is the first quarter of the second century. It cannot test the single link from al-Zuhri to 'Ali ibn al-Husayn beyond the weak R7 line, nor anything between 'Ali ibn al-Husayn and the Prophet ﷺ. It does not show that the wording began with al-Zuhri, and it proves nothing about authenticity either way.

**Partial Common Links.** Malik and Ma'mar. **Dives.** R7 among counted routes. **Spiders.** None at al-Zuhri once R24 is drawn. **Text stubs.** None among the drawn routes.

**Wording figures** (from the run with `--common-link`): intra 1.0, cross 0.737 (tokens); bigrams and distinctive phrases 1.0 and 0.708. They compare nine counted routes only, and the within-branch figure rests on Malik's and Ma'mar's routes. R13's variant wording lowers the cross-branch figure.

Plain run without the option, key lines verbatim:

```
- **Common Link (CL):** 'Ali ibn al-Husayn, Zayn al-'Abidin (علي بن الحسين زين العابدين, d. 93 AH, 2 direct students)
- **Partial Common Links (PCLs):** Ibn Shihab al-Zuhri (5 students), Malik ibn Anas (2 students), Ma'mar ibn Rashid (2 students)
- **Wording Correlation (Cleaned Tokens, 9 routes):** Intra-branch = `0.775` vs. Cross-branch = `0.887`
```

**Chronology warnings.** The tool flags al-Zuhri's «عن» for tadlis checking on many routes and several close death years. The al-Harith flags on R15 and R16 are real and are reflected above.

### Analyzer output, verbatim

automated chain analysis

~~~~
DEPRECATION: Legacy 'status' fallback triggered for 24 route(s): R1, R2, R3, R4, R5 (+19 more). Migrate routes to explicit classical_route_status and icma_route_role fields.
## Automated Chain & ICMA Summary: Part of a Person's Good Islam Is Leaving What Does Not Concern Him
- **Sample Scope:** `preliminary_partial` (24 routes in the primary books read. Nine are counted, all reports of the Successor 'Ali ibn al-Husayn with no Companion named. Fifteen connected chains, from al-Husayn ibn 'Ali, 'Ali, Abu Hurayrah, Zayd ibn Thabit and al-Harith ibn Hisham, are shown but not counted. Five of six Companion attributions found are mapped. This is not an exhaustive sweep.)
- **Routes Analyzed:** 9 | **Unique Nodes:** 35 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 15 route(s) (rejected / excluded_anachronism: R8, R9, R10, R11, R12, R14, R15, R16, R17, R18, R19, R20, R21, R22, R23)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 9
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 9
- **Common Link (CL):** Ibn Shihab al-Zuhri (ابن شهاب الزهري, d. 125 AH, 5 direct students); chosen with --common-link, rule selected 'Ali ibn al-Husayn, Zayn al-'Abidin
- **Branching Above the Common Link:** 'Ali ibn al-Husayn, Zayn al-'Abidin (2 students, 9 routes). Check by hand when a branching node sits above the selected Common Link.
- **Partial Common Links (PCLs):** 'Ali ibn al-Husayn, Zayn al-'Abidin (2 students), Malik ibn Anas (2 students), Ma'mar ibn Rashid (2 students)
- **Detected Dives:** R7 (bypasses NAR_ZUHRI to 'Ali ibn al-Husayn, Zayn al-'Abidin)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Ibn Shihab al-Zuhri (d. 125 AH, 5 direct students): ICMA can test circulation back to Ibn Shihab al-Zuhri's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Ibn Shihab al-Zuhri back to the Prophet ﷺ.
- **Wording Correlation (Cleaned Tokens, 9 routes):** Intra-branch = `1.0` vs. Cross-branch = `0.737`
- **Wording Correlation (Bigrams):** Intra-branch = `1.0` vs. Cross-branch = `0.708`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `1.0` vs. Cross-branch = `0.708`
- **For Comparison, All 24 Routes:** 103 nodes, 6 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.856`, cross-branch `0.901`

### Chronology & Continuity Warnings
- [TADLIS CHECK] R1: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R2: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R3: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R4: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R5: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R5: Musannaf 'Abd al-Razzaq (d. 211 AH) and teacher 'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) have abs(gap)=0 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R6: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R7: Sufyan al-Thawri (d. 161 AH) and teacher Ja'far ibn Muhammad al-Sadiq (d. 148 AH) have abs(gap)=13 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R7: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Ja'far ibn Muhammad al-Sadiq; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R9: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R10: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R11: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R13: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R13: Ya'la ibn 'Ata' al-'Amiri (d. 120 AH) and teacher Ibn Shihab al-Zuhri (d. 125 AH) have abs(gap)=5 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R14: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [CHRONOLOGY REVERSED] R15: al-Harith ibn Hisham al-Makhzumi (d. 18 AH) died 22 yrs before teacher 'Ali ibn Abi Talib (d. 40 AH) with birth_ah absent; verify chain order or identity.
- [TADLIS CHECK] R15: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R16: al-Harith ibn Hisham al-Makhzumi (d. 18 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R16: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R17: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from Abu Salamah ibn 'Abd al-Rahman; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R17: 'Abd al-Rahman ibn 'Amr al-Awza'i (d. 157 AH) and teacher Qurrah ibn 'Abd al-Rahman ibn Haywil (d. 147 AH) have abs(gap)=10 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R18: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from Abu Salamah ibn 'Abd al-Rahman; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R18: 'Abd al-Rahman ibn 'Amr al-Awza'i (d. 157 AH) and teacher Qurrah ibn 'Abd al-Rahman ibn Haywil (d. 147 AH) have abs(gap)=10 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R19: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from Abu Salamah ibn 'Abd al-Rahman; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R19: 'Abd al-Rahman ibn 'Amr al-Awza'i (d. 157 AH) and teacher Qurrah ibn 'Abd al-Rahman ibn Haywil (d. 147 AH) have abs(gap)=10 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R22: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from Sa'id ibn al-Musayyib; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R22: Sufyan ibn 'Uyaynah uses non-explicit 'عن' phrasing ('عن') from Ziyad ibn Sa'd al-Khurasani; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R24: Ibn Shihab al-Zuhri uses non-explicit 'عن' phrasing ('عن') from 'Ali ibn al-Husayn, Zayn al-'Abidin; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R24: Wuhayb ibn Khalid al-Bahili (d. 165 AH) and teacher Ma'mar ibn Rashid (d. 154 AH) have abs(gap)=11 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    NAR_ALI_ZAYN_ABIDIN["'Ali ibn al-Husayn, Zayn al-'Abidin (d. 93 AH) [PCL] / علي بن الحسين زين العابدين"]
    NAR_ZUHRI["Ibn Shihab al-Zuhri (d. 125 AH) [CL] / ابن شهاب الزهري"]
    NAR_MALIK["Malik ibn Anas (d. 179 AH) [PCL] / مالك بن أنس"]
    NAR_QUTAYBAH["Qutaybah ibn Sa'id (d. 240 AH) / قتيبة بن سعيد"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_YUNUS_YAZID["Yunus ibn Yazid al-Ayli (d. 159 AH) / يونس بن يزيد الأيلي"]
    NAR_IBN_WAHB["'Abd Allah ibn Wahb (d. 197 AH) / عبد الله بن وهب"]
    NAR_ALI_JAD["'Ali ibn al-Ja'd al-Jawhari (d. 230 AH) / علي بن الجعد الجوهري"]
    COL_IBN_JAD["Musnad Ibn al-Ja'd (compiled by Abu al-Qasim al-Baghawi) (d. 317 AH) / مسند ابن الجعد (جمع أبي القاسم البغوي)"]
    NAR_MAMAR_RASHID["Ma'mar ibn Rashid (d. 154 AH) [PCL] / معمر بن راشد"]
    NAR_ABD_RAZZAQ["'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) / عبد الرزاق بن همام الصنعاني"]
    COL_MUSANNAF_AR["Musannaf 'Abd al-Razzaq (d. 211 AH) / مصنف عبد الرزاق"]
    NAR_ZIYAD_SAD["Ziyad ibn Sa'd al-Khurasani / زياد بن سعد الخراساني"]
    NAR_SUFYAN_UYAYNAH["Sufyan ibn 'Uyaynah (d. 198 AH) / سفيان بن عيينة"]
    NAR_IBN_ABI_UMAR["Ibn Abi 'Umar al-'Adani (d. 243 AH) / ابن أبي عمر العدني"]
    NAR_MUHAMMAD_BAQIR["Muhammad ibn 'Ali al-Baqir (d. 114 AH) / محمد بن علي الباقر"]
    NAR_JAFAR_SADIQ["Ja'far ibn Muhammad al-Sadiq (d. 148 AH) / جعفر بن محمد الصادق"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) / سفيان الثوري"]
    NAR_YUSUF_ASBAT["Yusuf ibn Asbat al-Shaybani / يوسف بن أسباط الشيباني"]
    NAR_ABD_ALLAH_KHUBAYQ["'Abd Allah ibn Khubayq al-Antaki / عبد الله بن خبيق الأنطاكي"]
    NAR_MUH_MUSAYYAB["Muhammad ibn al-Musayyab al-Arghiyani (d. 315 AH) / محمد بن المسيب الأرغياني"]
    NAR_IBRAHIM_MUH_YAHYA["Abu Ishaq Ibrahim ibn Muhammad al-Muzakki (d. 362 AH) / أبو إسحاق إبراهيم بن محمد المزكي"]
    COL_HILYAH["Hilyat al-Awliya' of Abu Nu'aym (d. 430 AH) / حلية الأولياء لأبي نعيم"]
    COL_KAMIL_IBN_ADI["al-Kamil of Ibn 'Adi (d. 365 AH) / الكامل لابن عدي"]
    NAR_YALA_ATA["Ya'la ibn 'Ata' al-'Amiri (d. 120 AH) / يعلى بن عطاء العامري"]
    NAR_KHALAF_KHALIFAH["Khalaf ibn Khalifah al-Ashja'i (d. 181 AH) / خلف بن خليفة الأشجعي"]
    NAR_ABD_HAMID_SUBAYH["'Abd al-Hamid ibn Subayh al-'Anbari / عبد الحميد بن صبيح العنبري"]
    NAR_DAYBULI["Muhammad ibn Ibrahim al-Daybuli (d. 322 AH) / محمد بن إبراهيم الديبلي"]
    COL_BAYHAQI_SHUAB["Shu'ab al-Iman of al-Bayhaqi (d. 458 AH) / شعب الإيمان للبيهقي"]
    NAR_WUHAYB_KHALID["Wuhayb ibn Khalid al-Bahili (d. 165 AH) / وهيب بن خالد الباهلي"]
    NAR_AFFAN["'Affan ibn Muslim al-Saffar (d. 220 AH) / عفان بن مسلم الصفار"]
    NAR_MUH_YAHYA_DHUHLI["Muhammad ibn Yahya al-Dhuhli (d. 258 AH) / محمد بن يحيى الذهلي"]
    NAR_ABU_BAKR_FAHHAM["Abu Bakr al-Fahham / أبو بكر الفحام النيسابوري"]
    NAR_IBN_MAHMISH["Abu Tahir Muhammad ibn Muhammad ibn Mahmish (d. 410 AH) / أبو طاهر محمد بن محمد بن محمش"]
    NAR_ABD_ALLAH_KHUBAYQ --> NAR_MUH_MUSAYYAB
    NAR_ABD_HAMID_SUBAYH --> NAR_DAYBULI
    NAR_ABD_RAZZAQ --> COL_MUSANNAF_AR
    NAR_ABU_BAKR_FAHHAM --> NAR_IBN_MAHMISH
    NAR_AFFAN --> NAR_MUH_YAHYA_DHUHLI
    NAR_ALI_JAD --> COL_IBN_JAD
    NAR_ALI_ZAYN_ABIDIN --> NAR_MUHAMMAD_BAQIR
    NAR_ALI_ZAYN_ABIDIN --> |8 routes| NAR_ZUHRI
    NAR_DAYBULI --> COL_KAMIL_IBN_ADI
    NAR_IBN_MAHMISH --> COL_BAYHAQI_SHUAB
    NAR_IBRAHIM_MUH_YAHYA --> COL_HILYAH
    NAR_JAFAR_SADIQ --> NAR_SUFYAN_THAWRI
    NAR_KHALAF_KHALIFAH --> NAR_ABD_HAMID_SUBAYH
    NAR_MALIK --> NAR_ALI_JAD
    NAR_MALIK --> NAR_QUTAYBAH
    NAR_MAMAR_RASHID --> NAR_ABD_RAZZAQ
    NAR_MAMAR_RASHID --> NAR_WUHAYB_KHALID
    NAR_MUHAMMAD_BAQIR --> NAR_JAFAR_SADIQ
    NAR_MUH_MUSAYYAB --> NAR_IBRAHIM_MUH_YAHYA
    NAR_MUH_YAHYA_DHUHLI --> NAR_ABU_BAKR_FAHHAM
    NAR_QUTAYBAH --> COL_TIRMIDHI
    NAR_SUFYAN_THAWRI --> NAR_YUSUF_ASBAT
    NAR_SUFYAN_UYAYNAH --> NAR_IBN_ABI_UMAR
    NAR_WUHAYB_KHALID --> NAR_AFFAN
    NAR_YALA_ATA --> NAR_KHALAF_KHALIFAH
    NAR_YUNUS_YAZID --> NAR_IBN_WAHB
    NAR_YUSUF_ASBAT --> NAR_ABD_ALLAH_KHUBAYQ
    NAR_ZIYAD_SAD --> NAR_SUFYAN_UYAYNAH
    NAR_ZUHRI --> |3 routes| NAR_MALIK
    NAR_ZUHRI --> |2 routes| NAR_MAMAR_RASHID
    NAR_ZUHRI --> NAR_YALA_ATA
    NAR_ZUHRI --> NAR_YUNUS_YAZID
    NAR_ZUHRI --> NAR_ZIYAD_SAD
    PROPHET --> |9 routes| NAR_ALI_ZAYN_ABIDIN
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style NAR_ALI_ZAYN_ABIDIN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ZUHRI fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_MALIK fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_QUTAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YUNUS_YAZID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_WAHB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_JAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_JAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MAMAR_RASHID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABD_RAZZAQ fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MUSANNAF_AR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ZIYAD_SAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUFYAN_UYAYNAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_UMAR fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUHAMMAD_BAQIR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_JAFAR_SADIQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUSUF_ASBAT fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_ABD_ALLAH_KHUBAYQ fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_MUH_MUSAYYAB fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBRAHIM_MUH_YAHYA fill:#15803d,stroke:#166534,color:#ffffff
    style COL_HILYAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_KAMIL_IBN_ADI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YALA_ATA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_KHALAF_KHALIFAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABD_HAMID_SUBAYH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_DAYBULI fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_BAYHAQI_SHUAB fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_WUHAYB_KHALID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AFFAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_YAHYA_DHUHLI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_BAKR_FAHHAM fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_IBN_MAHMISH fill:#64748b,stroke:#475569,color:#ffffff
```
~~~~

## Synthesis Checklist

- [x] Classical summary: the Mursal is preserved; al-Nawawi's good grading of the connected form and the contrary majority are both recorded; not mass transmitted.
- [x] ICMA summary: al-Zuhri as Common Link (chosen by hand), R7 dive, partial sample.
- [x] Non-conflation: neither lens is framed as proving or disproving the other.
- [ ] Open study note (placeholder).
- [ ] Zero legacy fields: no "suspect" label remains, but the JSON cannot yet carry `classical_route_status` and `icma_route_role` (tool limitation recorded above).

## Scholarly Critiques and Open Items

- A reading in the manner of Schacht or Juynboll would credit the wording to al-Zuhri or his circle and treat the Companion chains as later extensions upward. The critics had already separated the Successor's report from the connected chains.
- Ibn Rajab also names Ibrahim ibn Sa'd from al-Zuhri with «من إيمان المرء تركه ما لا يعنيه» (https://app.turath.io/book/4268?page=281, as read by the coordinator). Not traced [Needs Primary Verification].
- Ibn 'Umar chain not located. The continuation of Ibn Rajab's list was not opened.
- Routes tagged [Needs Primary Verification]: R7, R13, R15, R20, R21, R22, R23, R24.
- Narrator identity or grade gaps: al-'Abbas ibn al-Walid (R4e, two candidates), 'Abd al-Jabbar al-Samarqandi, Abu Bakr al-Fahham, Abu Ya'la al-Zubayri, al-Hurr al-Hadhdha', Muhammad ibn 'Abdah al-Missisi, 'Ali ibn Muhammad ibn Aban (inferred), Abu Tahir taken as Ibn Mahmish (R24).
- Critic death years not found: Ibn Abi Hatim, al-Barqani, Ibn Abi al-Fawaris, al-Huwayni, Ibn 'Abd al-Barr. Collectors' death years for al-Bayhaqi, al-Sulami, al-Khatib and Ibn Abi al-Dunya come from edition details.

## Registry Decisions (2026-12-26)

All are new entries unless an old value is given.

1. **Yahya ibn Abi Unaysah:** the coordinator's working label "abandoned" is changed to grade `weak`, following the Taqrib: «ضعيف من السادسة» (https://app.turath.io/book/8609?page=514). The abandonment verdicts are kept: Ahmad «متروك الحديث» (https://app.turath.io/book/3722?page=16775); al-Fallas «وقد اجتمعوا على ترك حديثه» (https://app.turath.io/book/1692?page=2394). Route wording on R15 and R16 says both.
2. **Yusuf ibn Asbat** (no Taqrib entry): `weak`. Ibn Ma'in «ثقة» against Abu Hatim «لا يحتج بحديثه» (https://app.turath.io/book/2170?page=3979); the explained criticism (he buried his books and erred much) is preferred.
3. **`maqbul` by caution:** Ziyad al-Qasri (al-Daraqutni «ما علمت إلا خيرا», https://app.turath.io/book/736?page=5408), al-Ni'ali («ويتتبع الغرائب والمناكير», https://app.turath.io/book/736?page=1285). Unsettled; treat unsupported reports with care.
4. **Later narrators without a Taqrib entry** are graded saduq or thiqah from the Siyar and Tarikh words quoted in `02`.
5. **Ibn al-'Attar:** `accused_fabricator`. al-Dhahabi «متَّهم بالوضع والكذب، وكان ذا حفظ وعلم» (https://app.turath.io/book/36357?page=2938).
6. **`unknown`:** al-Hurr (https://app.turath.io/book/13242?page=408: «لم أَقِف لَهُ على تَرجَمَةٍ»), 'Abd Allah ibn Khubayq, 'Abd al-Jabbar, Muhammad ibn 'Abdah, Abu Bakr al-Fahham. This records that no grade was found in the books read, not a critic's verdict of jahalah.
7. **Wuhayb ibn Khalid:** `thiqah`, «ثقة ثبت لكنه تغير قليلا بأخرة» (https://app.turath.io/book/8609?page=512). Ma'mar is not in the teacher list read; the link rests on the chain.
8. **R7** stays `corroborative_only`: Ibn Khubayq is ungraded, not abandoned. **R13** is kept as a variant of the Mursal, not a Companion route.
9. **R9, R10, R11, R14** are `rejected` on the general rulings of al-Bukhari and al-Daraqutni and of Ahmad and Ibn Ma'in as Ibn Rajab reports them, together with route-specific remarks. al-Daraqutni's discussion names the forms of R9 and R10 but his closing ruling is on the whole question; no ruling devoted to either exact chain was found.
10. **R24 separated from R5:** Wuhayb is a separate student of Ma'mar with his own chain to al-Bayhaqi.
11. **One chain drawn per route:** R3 uses the Yunus line, R4 Ibn al-Ja'd, R6 al-'Adani, R7 through Ibrahim al-Muzakki. Side narrators (including al-'Abbas ibn al-Walid of R4e, Abu Ya'la al-Zubayri, and Ibn Aban) are not all in the tree. R22 ends at 'Abd al-Jabbar, the two men up to Ibn 'Abd al-Barr having no IDs.
12. **Identities settled by evidence in `02`:** Salamah = Ibn Shabib and al-Madani = al-Ghifari (R21); Ziyad ibn Baruyah = al-Qasri (R15, R16); Ibn Sa'id and al-Maqani'i (R11, R12); `NAR_MUHAMMAD_BAQIR` is used throughout. al-'Uqayli is at 13041 pages 946 to 949 and Musnad al-Shihab at 13163 pages 304 to 308.
13. **Abu 'Ali al-Rudhbari, one man under two IDs:** old value `NAR_RUDHBARI`, grade `maqbul` (Folio 13); new value `NAR_ABU_ALI_RUDHBARI`, grade `unknown` (the Folio 12 entry). Same lineage, same death year (403 AH), and same page: «الإِمَامُ، المُسْنِدُ، أَبُو عَلِيٍّ الحُسَيْنُ بنُ مُحَمَّدِ» (https://app.turath.io/book/10906?page=10630). These titles are praise, not a grade, so the more cautious entry is kept [Needs Primary Verification]. The old ID and slug stay on record in the registry.
14. **Ibn Kurnayb, one man under two IDs:** old value `NAR_ABU_HUSAYN_ATTAR` (Folio 13); new value `NAR_IBN_KURNAYB` (the Folio 2 entry), same grade `accused_fabricator`, same death year (376 AH). One entry carries both bynames: «علي بن الحسن بن جعفر أبو الحسين البزاز، يعرف بابن كرنيب، وبابن العطار المخرمي» (https://app.turath.io/book/736?page=7360). The identity in R15 is no longer inferred: al-Sulami names him in full, «أخبرنَا أَبُو الْحُسَيْن عَليّ بن الْحسن بن جَعْفَر الْحَافِظ الْعَطَّار بِبَغْدَاد» (https://app.turath.io/book/6686?page=63). The year 400 AH formerly noted here was a misreading: on https://app.turath.io/book/14463?page=701 it closes the entry before his. R15 stays `rejected`. The old ID and slug stay on record in the registry.
