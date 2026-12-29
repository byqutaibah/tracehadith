# ICMA and Notes: `la-yuminu-hatta-yuhibba-li-akhihi`

Scope tag: **[Preliminary ICMA: Partial Sample]**. 37 routes read in primary books; this is not an exhaustive sweep, and the 37 are not 37 independent chains.

## Companion Census Evidence

Five Companion attributions are mapped: Anas (R01 to R24, R36, R37), Abu Hurayrah (R25 to R27), Yazid ibn Asad (R28 to R30), Mu'adh ibn Anas al-Juhani (R31, R32), 'Ali (R33 to R35). 'Abd Allah ibn 'Amr (Sahih Muslim 1844, https://app.turath.io/book/1727?page=4714) is kept in `companion_census.remaining_companions`: meaning only, not traced. Wathilah appears as a link in R27, not as a sixth reporter. Only the Anas report is counted as sound for this wording.

## Dual-Lens Route Classification

| Routes | Companion | `classical_route_status` | `icma_route_role` | Basis |
| :--- | :--- | :--- | :--- | :--- |
| R01 to R04, R06 to R11, R14 to R19, R21 to R23 | Anas | `standalone_valid` | `independent_branch` | No weak or ungraded narrator in the drawn chain; anchored to al-Bukhari 13 and Muslim 45 |
| R05, R13 | Anas | `standalone_valid` | `single_strand` | Repeat Ahmad's entry drawn at R04 |
| R12 | Anas | `standalone_valid` | `single_strand` | Same Suwayd strand as R10 |
| R20 | Anas | `standalone_valid` | `single_strand` | Same chain as R19 (Abu Ya'la) |
| R24 | Anas | `corroborative_only` | `single_strand` | Sa'id ibn Bashir weak; adds al-Hasan; 'Abd al-Salam ungraded |
| R25, R26 | Abu Hurayrah | `corroborative_only` | `single_strand` | al-Hasan heard nothing from him; Abu Tariq unknown |
| R27 | Abu Hurayrah | `corroborative_only` | `single_strand` | Abu Raja' known for concealment, narrating with عن |
| R28 to R30 | Yazid ibn Asad | `corroborative_only` | `single_strand` | R28 broken; R29 Rawh weak; R30 connected, but Khalid disputed and his father ungraded |
| R31, R32 | Mu'adh ibn Anas | `corroborative_only` | `single_strand` | Rishdin or Ibn Lahi'ah, and Zabban |
| R33 to R35 | 'Ali | `corroborative_only` | `single_strand` | al-Harith al-A'war; al-Tirmidhi grades R33 fair |
| R36 | Anas | `rejected` | `dive` | Isma'il al-Azraq abandoned |
| R37 | Anas | `rejected` | `single_strand` | Miqdam ibn Dawud not trustworthy; Sa'id ibn Bashir weak |

Counts: `standalone_valid` 23, `corroborative_only` 12, `rejected` 2. `independent_branch` 19, `single_strand` 17, `dive` 1.

Two shared strands are still labelled `independent_branch` for more than one route: R02 and R03 both rest on Muhammad ibn Ja'far through Ibn al-Muthanna and Ibn Bashshar, and R08 and R09 both on Yazid ibn Harun. They are different entries, not independent lines above the shared man.

**About the data files.** `build_folio.py` does not accept the two dual-lens keys, so they are added to the folio JSON after each build by `scratch/la-yuminu-hatta-yuhibba-li-akhihi/add_status.py`. R36 and R37 also carry `status: "rejected"` with a grade so that the site does not count them.

## Classical Determination

**Anchor.** The Anas report is in al-Bukhari (13, https://app.turath.io/book/735?page=33) and Muslim (45, https://app.turath.io/book/1727?page=134), and al-Tirmidhi prints after it «هَذَا حَدِيثٌ صَحِيحٌ» (https://app.turath.io/book/1435?page=4330). No new grade is given here.

**Five conditions, Anas wording.** Continuity: Qatadah is a concealer of the third level (https://app.turath.io/book/1186?page=41), and his hearing from Anas is printed on several routes (سمعت on R02 to R06, R11, R13 and R21; حدثنا on R14, R18 and R22). Shu'bah said: «نَصَصْتُ عَلَى قَتَادةُ سبعين حديثًا، كلّها يَقُولُ: سَمِعْتُ أنس بْن مالك إلا أربعة.» (https://app.turath.io/book/12397?page=3814), and «كان إذا جاء ما سمع قال: حَدَّثَنَا أنس بْن مالك» (https://app.turath.io/book/3722?page=12399). Uprightness and precision: the drawn chains of R01 to R23 have no weak or ungraded man. Anomaly and hidden defect: see below.

**Spread.** Not mass transmitted (متواتر).

**Added words.** A doubt between brother and neighbour (Shu'bah through some students), «من الخير» (https://app.turath.io/book/25794?page=10411) (Husayn and Hammam), «للناس» (https://app.turath.io/book/25794?page=10536) (Rawh from Shu'bah), and «حَقِيقَةَ الْإِيمَانِ» (https://app.turath.io/book/12520?page=3114) (R19 and R20). Abu Musa, from the same Ibn Abi 'Adi, lacks the last phrase (https://app.turath.io/book/12520?page=3213), so it rests in these routes on Ibn Abi Saminah. This is our reading of the routes, not a scholar's verdict.

**Sa'id ibn Bashir.** Al-Tabarani on R24: «لَمْ يُدْخِلْ أَحَدٌ الْحَسَنَ بَيْنَ قَتَادَةَ وَأَنَسٍ إِلَّا سَعِيدٌ، وَلَا عَنْهُ إِلَّا بَقِيَّةُ» (https://app.turath.io/book/13068?page=812). On the run of reports containing R37: «لَمْ يَرْوِ هَذِهِ الْأَحَادِيثَ عَنْ سَعِيدِ بْنِ بَشِيرٍ إِلَّا أَسَدٌ» (https://app.turath.io/book/28171?page=9248). Sa'id has al-Hasan in one version and not in the other; Ibn Hajar: «ضعيف من الثامنة مات سنة ثمان أو تسع وستين» (https://app.turath.io/book/8609?page=160).

**R36.** Al-Bazzar writes «وإسماعيل بن سلمان رجل من أهل الكوفة قد حدث عَن أَنَس بحديثين هذا الحديث وحديث آخر» (https://app.turath.io/book/12981?page=7459) and continues with the second with «فحَدَّثناه أحمد بن عثمان بن حكيم، حَدَّثنا عُبَيد الله بن موسى، حَدَّثنا إسماعيل، قال: سَمِعْتُ أنس بن مالك يقول» (https://app.turath.io/book/12981?page=7460). Ibn Hajar: «ضعيف من الخامسة بخ ق» (https://app.turath.io/book/8609?page=33); Ibn Numayr and al-Nasa'i: «متروك الحديث» (https://app.turath.io/book/3722?page=1120). The contrary view is al-Haythami: «رَوَاهُ الْبَزَّارُ، وَرِجَالُهُ رِجَالُ الصَّحِيحِ» (https://app.turath.io/book/61?page=90). It does not fit al-Azraq. Biographical lists alone do not decide the identity, since both Isma'ils are possible on them.

**R37.** al-Nasa'i on Miqdam: «ليس بثقة» (https://app.turath.io/book/1692?page=2206). The page prints only «مقدام»; he is taken as Ibn Dawud from his teacher and pupil. The rejection is of this chain, not of the wording.

**Abu Hurayrah.** al-Tirmidhi: «هَذَا حَدِيثٌ غَرِيبٌ لَا نَعْرِفُهُ إِلَّا مِنْ حَدِيثِ جَعْفَرِ بْنِ سُلَيْمَانَ وَالحَسَنُ لَمْ يَسْمَعْ مِنْ أَبِي هُرَيْرَةَ شَيْئًا.» (https://app.turath.io/book/1435?page=3988).

**'Ali.** al-Tirmidhi: «هَذَا حَدِيثٌ حَسَنٌ وَقَدْ رُوِيَ مِنْ غَيْرِ وَجْهٍ عَنِ النَّبِيِّ ﷺ، وَقَدْ تَكَلَّمَ بَعْضُهُمْ فِي الحَارِثِ الأَعْوَرِ» (https://app.turath.io/book/1435?page=4684). That grade is a real disagreement with treating the chain as support only; al-Harith: «كذبه الشعبي في رأيه ورمي بالرفض وفي حديثه ضعف» (https://app.turath.io/book/8609?page=72). al-'Ijli says Abu Ishaq «ولم يسمع من حارث الأَعور إلا أربعة أحاديث وسائر ذلك إنما هو كتاب أخذه» (https://app.turath.io/book/3722?page=11365). The text is the rights of a Muslim, a parallel in meaning.

**Mu'adh.** The Musnad editor: «وقد وقع في هذا الإسناد خطأ، حيث جعله من حديث معاذ بن أنس، عن معاذ بن جبل، والصواب أنه من حديث معاذ بن أنس الجهني كما سلف في مسنده برقم (١٥٦١٧) و(١٥٦٣٨)» (https://app.turath.io/book/25794?page=18295). Those two reports carry a different text; al-Tabarani (https://app.turath.io/book/1733?page=21044) has the text from Sahl from his father. Both of al-Tabarani's chains also run through Zabban.

**Books of defects.** No entry on this Hadith was found by the phrases searched in Turath books 1350, 9082 and 9771. That does not show that no defect has been recorded.

## Secular ICMA

**Common Link: Qatadah (d. 117 AH), for the Anas wording only, chosen with `--common-link NAR_QATADAH`.** The choice is by hand because the mixed bundle of five Companions has `No Single CL (Multi-Companion Dispersion)` by the automatic rule. The figures below come from an Anas-only extract (R01 to R24, R36, R37). The other Companions' reports are separate texts with a similar meaning.

**Students of the Common Link.** Shu'bah, Husayn al-Mu'allim, Hammam, Sa'id ibn Bashir.

**Partial Common Links.** Shu'bah (8 students), Husayn (4), Yahya al-Qattan (2), Ghundar (2), Hammam (2). Sa'id ibn Bashir branches only if the rejected R37 is counted, so he is not a partial link here.

**Dive.** R36 passes around Qatadah to Anas. It is rejected, so the counted run omits it; it shows in the run with `--routes all`. It does not move the date earlier.

**Dating and limits.** The sample shows circulation from Qatadah through several students, so the latest possible date is the early second century. It cannot test the single strand from Qatadah to Anas, does not show that the wording began with Qatadah, and says nothing either way about authenticity.

**Wording figures** (24 counted Anas routes, grouped by student): tokens 0.646 within / 0.446 across; bigrams 0.485 / 0.27; distinctive phrases 0.408 / 0.19. **Text stubs.** None.

**Chronology notes.** R24 has a close death-year gap between Qatadah and al-Hasan. In the full bundle the tool flags Sayyar (d. 122) before his teacher Khalid (d. 126); both years are as recorded and the tool only asks for a check. The tool's tadlis flags on Qatadah's عن routes are answered by the routes with explicit hearing above.

### Analyzer output, verbatim (Anas, counted routes)

automated chain analysis

~~~~
## Automated Chain & ICMA Summary: None of You Believes Until He Loves for His Brother What He Loves for Himself
- **Sample Scope:** `preliminary_partial` (Anas wording only: routes R01 to R24, R36 and R37 of this folio, extracted for the Common Link analysis.)
- **Routes Analyzed:** 24 | **Unique Nodes:** 50 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 2 route(s) (rejected / dive: R36; rejected / single_strand: R37)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 23, corroborative_only: 1
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 19, single_strand: 5
- **Common Link (CL):** Qatadah ibn Di'amah al-Sadusi (قتادة بن دعامة السدوسي, d. 117 AH, 4 direct students)
- **Partial Common Links (PCLs):** Shu'bah ibn al-Hajjaj al-'Ataki (8 students), al-Husayn ibn Dhakwan al-Mu'allim (4 students), Yahya ibn Sa'id al-Qattan (2 students), Muhammad ibn Ja'far (Ghundar) (2 students), Hammam ibn Yahya al-'Awdhi (2 students)
- **Combined Chains (تحويل: ح):** R11 (7 duplicate merged pair(s) deduplicated)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Qatadah ibn Di'amah al-Sadusi (d. 117 AH, 4 direct students): ICMA can test circulation back to Qatadah ibn Di'amah al-Sadusi's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Qatadah ibn Di'amah al-Sadusi back to the Prophet ﷺ.
- **Wording Correlation (Cleaned Tokens, 24 routes):** Intra-branch = `0.646` vs. Cross-branch = `0.446`
- **Wording Correlation (Bigrams):** Intra-branch = `0.485` vs. Cross-branch = `0.27`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.408` vs. Cross-branch = `0.19`
- **For Comparison, All 26 Routes:** 91 nodes, 1 Companion branches, CL: Qatadah ibn Di'amah al-Sadusi (قتادة بن دعامة السدوسي, d. 117 AH, 4 direct students), intra-branch `0.646`, cross-branch `0.438`

### Chronology & Continuity Warnings
- [TADLIS CHECK] R01: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R02: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('يحدث عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R02: Sahih Muslim (d. 261 AH) and teacher Muhammad ibn al-Muthanna (d. 252 AH) have abs(gap)=9 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R03: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('يحدث عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R04: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('يحدث عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R05: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('يحدث عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R07: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R08: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R09: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R10: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R12: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R13: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('يحدث عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R14: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R15: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R16: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R16: Abu Usamah Hammad ibn Usamah uses non-explicit 'عن' phrasing ('عن') from al-Husayn ibn Dhakwan al-Mu'allim; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R17: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R18: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R19: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R20: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R22: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R23: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R24: al-Hasan al-Basri uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R24: Qatadah ibn Di'amah al-Sadusi (d. 117 AH) and teacher al-Hasan al-Basri (d. 110 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R24: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from al-Hasan al-Basri; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R24: Baqiyyah ibn al-Walid al-Himsi uses non-explicit 'عن' phrasing ('عن') from Sa'id ibn Bashir al-Azdi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R37: Qatadah ibn Di'amah al-Sadusi uses non-explicit 'عن' phrasing ('عن') from Anas ibn Malik al-Ansari; check for explicit audition (تصريح بالسماع).

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_ANAS["Anas ibn Malik al-Ansari (d. 93 AH) / أنس بن مالك الأنصاري"]
    NAR_QATADAH["Qatadah ibn Di'amah al-Sadusi (d. 117 AH) [CL] / قتادة بن دعامة السدوسي"]
    NAR_SHUBAH["Shu'bah ibn al-Hajjaj al-'Ataki (d. 160 AH) [PCL] / شعبة بن الحجاج العتكي"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) [PCL] / يحيى بن سعيد القطان"]
    NAR_MUSADDAD["Musaddad ibn Musarhad (d. 228 AH) / مسدد بن مسرهد"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_GHUNDAR["Muhammad ibn Ja'far (Ghundar) (d. 193 AH) [PCL] / محمد بن جعفر غندر"]
    NAR_MUH_MUTHANNA["Muhammad ibn al-Muthanna (d. 252 AH) / محمد بن المثنى"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_BUNDAR["Muhammad ibn Bashshar (Bundar) (d. 252 AH) / محمد بن بشار بندار"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_HAJJAJ_MUHAMMAD["Hajjaj ibn Muhammad al-Missisi (d. 206 AH) / حجاج بن محمد المصيصي"]
    NAR_RAWH_UBADAH["Rawh ibn 'Ubadah al-Qaysi (d. 205 AH) / روح بن عبادة القيسي"]
    NAR_MUADH_MUADH["Mu'adh ibn Mu'adh al-'Anbari (d. 196 AH) / معاذ بن معاذ العنبري"]
    NAR_UBAYDULLAH_MUADH["'Ubaydullah ibn Mu'adh al-'Anbari (d. 237 AH) / عبيد الله بن معاذ العنبري"]
    NAR_ABDULLAH_IBN_AHMAD["'Abd Allah ibn Ahmad ibn Hanbal (d. 290 AH) / عبد الله بن أحمد بن حنبل"]
    NAR_YAZID_HARUN["Yazid ibn Harun (d. 206 AH) / يزيد بن هارون"]
    COL_DARIMI["Sunan / Musnad al-Darimi (d. 255 AH) / سنن الدارمي"]
    COL_ABD_HUMAYD["'Abd ibn Humayd (d. 249 AH) / عبد بن حميد"]
    NAR_IBN_MUBARAK["'Abdullah ibn al-Mubarak (d. 181 AH) / عبد الله بن المبارك"]
    NAR_SUWAYD_NASR["Suwayd ibn Nasr al-Marwazi (d. 240 AH) / سويد بن نصر المروزي"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_BISHR_MUFADDAL["Bishr ibn al-Mufaddal (d. 186 AH) / بشر بن المفضل"]
    NAR_HUMAYD_MASADAH["Humayd ibn Mas'adah al-Sami (d. 244 AH) / حميد بن مسعدة السامي"]
    COL_NASAI["Sunan al-Nasa'i (d. 303 AH) / سنن النسائي"]
    NAR_IBN_SAWWAF["Abu 'Ali ibn al-Sawwaf (d. 359 AH) / أبو علي ابن الصواف"]
    COL_ABU_NUAYM_MUSTAKHRAJ["Abu Nu'aym al-Asbahani (al-Mustakhraj) (d. 430 AH) / أبو نعيم الأصبهاني (المستخرج)"]
    NAR_HUSAYN_MUALLIM["al-Husayn ibn Dhakwan al-Mu'allim (d. 145 AH) [PCL] / الحسين بن ذكوان المعلم"]
    NAR_ZUHAYR_HARB["Zuhayr ibn Harb (Abu Khaythamah) (d. 234 AH) / زهير بن حرب أبو خيثمة"]
    NAR_ABU_USAMAH["Abu Usamah Hammad ibn Usamah (d. 201 AH) / أبو أسامة حماد بن أسامة"]
    NAR_MUSA_ABD_RAHMAN["Musa ibn 'Abd al-Rahman al-Masruqi (d. 258 AH) / موسى بن عبد الرحمن المسروقي"]
    NAR_IBRAHIM_HARBI["Ibrahim ibn Ishaq al-Harbi (d. 285 AH) / إبراهيم بن إسحاق الحربي"]
    NAR_MUH_JAFAR_SHAYKH_ABU_NUAYM["Muhammad ibn Ja'far ibn al-Haytham al-Anbari (d. 360 AH) / محمد بن جعفر بن الهيثم الأنباري"]
    NAR_IBN_ABI_ADI["Muhammad ibn Ibrahim ibn Abi 'Adi (d. 194 AH) / محمد بن إبراهيم بن أبي عدي"]
    NAR_IBN_ABI_SAMINAH["Muhammad ibn Isma'il ibn Abi Saminah (d. 230 AH) / محمد بن إسماعيل بن أبي سمينة"]
    NAR_ABU_YALA["Abu Ya'la al-Mawsili (d. 307 AH) / أبو يعلى الموصلي"]
    COL_IBN_HIBBAN["Sahih Ibn Hibban (d. 354 AH) / صحيح ابن حبان"]
    COL_ABU_YALA["Musnad Abi Ya'la (d. 307 AH) / مسند أبي يعلى"]
    NAR_HAMMAM["Hammam ibn Yahya al-'Awdhi (d. 164 AH) [PCL] / همام بن يحيى العوذي"]
    COL_TAYALISI["Musnad Abi Dawud al-Tayalisi (d. 204 AH) / مسند أبي داود الطيالسي"]
    NAR_AFFAN["'Affan ibn Muslim al-Saffar (d. 220 AH) / عفان بن مسلم الصفار"]
    NAR_BAHZ_ASAD["Bahz ibn Asad al-'Ammi (d. 197 AH) / بهز بن أسد العمي"]
    NAR_HASAN_BASRI["al-Hasan al-Basri (d. 110 AH) / الحسن البصري"]
    NAR_SAID_BASHIR["Sa'id ibn Bashir al-Azdi (d. 168 AH) / سعيد بن بشير الأزدي"]
    NAR_BAQIYYAH_WALID["Baqiyyah ibn al-Walid al-Himsi (d. 197 AH) / بقية بن الوليد الحمصي"]
    NAR_MUH_MUSAFFA["Muhammad ibn Musaffa al-Himsi (d. 246 AH) / محمد بن مصفى الحمصي"]
    NAR_ABD_SALAM_ABBAS["'Abd al-Salam ibn al-'Abbas al-Himsi / عبد السلام بن العباس الحمصي"]
    COL_TABARANI_SAGHIR["al-Mu'jam al-Saghir of al-Tabarani / المعجم الصغير للطبراني"]
    COL_AHMAD --> NAR_ABDULLAH_IBN_AHMAD
    COMP_ANAS --> NAR_HASAN_BASRI
    COMP_ANAS --> |23 routes| NAR_QATADAH
    NAR_ABDULLAH_IBN_AHMAD --> NAR_IBN_SAWWAF
    NAR_ABD_SALAM_ABBAS --> COL_TABARANI_SAGHIR
    NAR_ABU_USAMAH --> NAR_MUSA_ABD_RAHMAN
    NAR_ABU_YALA --> COL_IBN_HIBBAN
    NAR_AFFAN --> COL_AHMAD
    NAR_BAHZ_ASAD --> COL_AHMAD
    NAR_BAQIYYAH_WALID --> NAR_MUH_MUSAFFA
    NAR_BISHR_MUFADDAL --> NAR_HUMAYD_MASADAH
    NAR_BUNDAR --> COL_IBN_MAJAH
    NAR_GHUNDAR --> |2 routes| COL_AHMAD
    NAR_GHUNDAR --> NAR_BUNDAR
    NAR_GHUNDAR --> NAR_MUH_MUTHANNA
    NAR_HAJJAJ_MUHAMMAD --> COL_AHMAD
    NAR_HAMMAM --> COL_TAYALISI
    NAR_HAMMAM --> NAR_AFFAN
    NAR_HAMMAM --> NAR_BAHZ_ASAD
    NAR_HASAN_BASRI --> NAR_QATADAH
    NAR_HUMAYD_MASADAH --> COL_NASAI
    NAR_HUSAYN_MUALLIM --> NAR_ABU_USAMAH
    NAR_HUSAYN_MUALLIM --> |2 routes| NAR_IBN_ABI_ADI
    NAR_HUSAYN_MUALLIM --> NAR_RAWH_UBADAH
    NAR_HUSAYN_MUALLIM --> |3 routes| NAR_YAHYA_QATTAN
    NAR_IBN_ABI_ADI --> |2 routes| NAR_IBN_ABI_SAMINAH
    NAR_IBN_ABI_SAMINAH --> COL_ABU_YALA
    NAR_IBN_ABI_SAMINAH --> NAR_ABU_YALA
    NAR_IBN_MUBARAK --> |2 routes| NAR_SUWAYD_NASR
    NAR_IBN_SAWWAF --> COL_ABU_NUAYM_MUSTAKHRAJ
    NAR_IBRAHIM_HARBI --> NAR_MUH_JAFAR_SHAYKH_ABU_NUAYM
    NAR_MUADH_MUADH --> NAR_UBAYDULLAH_MUADH
    NAR_MUH_JAFAR_SHAYKH_ABU_NUAYM --> COL_ABU_NUAYM_MUSTAKHRAJ
    NAR_MUH_MUSAFFA --> NAR_ABD_SALAM_ABBAS
    NAR_MUH_MUTHANNA --> COL_MUSLIM
    NAR_MUSADDAD --> |2 routes| COL_BUKHARI
    NAR_MUSADDAD --> NAR_IBRAHIM_HARBI
    NAR_MUSA_ABD_RAHMAN --> COL_NASAI
    NAR_QATADAH --> |3 routes| NAR_HAMMAM
    NAR_QATADAH --> |7 routes| NAR_HUSAYN_MUALLIM
    NAR_QATADAH --> NAR_SAID_BASHIR
    NAR_QATADAH --> |13 routes| NAR_SHUBAH
    NAR_RAWH_UBADAH --> |2 routes| COL_AHMAD
    NAR_SAID_BASHIR --> NAR_BAQIYYAH_WALID
    NAR_SHUBAH --> NAR_BISHR_MUFADDAL
    NAR_SHUBAH --> |4 routes| NAR_GHUNDAR
    NAR_SHUBAH --> NAR_HAJJAJ_MUHAMMAD
    NAR_SHUBAH --> |2 routes| NAR_IBN_MUBARAK
    NAR_SHUBAH --> NAR_MUADH_MUADH
    NAR_SHUBAH --> NAR_RAWH_UBADAH
    NAR_SHUBAH --> NAR_YAHYA_QATTAN
    NAR_SHUBAH --> |2 routes| NAR_YAZID_HARUN
    NAR_SUWAYD_NASR --> COL_NASAI
    NAR_SUWAYD_NASR --> COL_TIRMIDHI
    NAR_UBAYDULLAH_MUADH --> NAR_ABDULLAH_IBN_AHMAD
    NAR_YAHYA_QATTAN --> |3 routes| NAR_MUSADDAD
    NAR_YAHYA_QATTAN --> NAR_ZUHAYR_HARB
    NAR_YAZID_HARUN --> COL_ABD_HUMAYD
    NAR_YAZID_HARUN --> COL_DARIMI
    NAR_ZUHAYR_HARB --> COL_MUSLIM
    PROPHET --> |24 routes| COMP_ANAS
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_ANAS fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_QATADAH fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_SHUBAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUSADDAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_GHUNDAR fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUH_MUTHANNA fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_BUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAJJAJ_MUHAMMAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_RAWH_UBADAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUADH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UBAYDULLAH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_IBN_AHMAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_HARUN fill:#15803d,stroke:#166534,color:#ffffff
    style COL_DARIMI fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_ABD_HUMAYD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_MUBARAK fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUWAYD_NASR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_BISHR_MUFADDAL fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUMAYD_MASADAH fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_NASAI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_SAWWAF fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_NUAYM_MUSTAKHRAJ fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HUSAYN_MUALLIM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ZUHAYR_HARB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_USAMAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUSA_ABD_RAHMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_HARBI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_JAFAR_SHAYKH_ABU_NUAYM fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBN_ABI_ADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_SAMINAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_YALA fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_HIBBAN fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_ABU_YALA fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAMMAM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_TAYALISI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_AFFAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_BAHZ_ASAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HASAN_BASRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAID_BASHIR fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_BAQIYYAH_WALID fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUH_MUSAFFA fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABD_SALAM_ABBAS fill:#64748b,stroke:#475569,color:#ffffff
    style COL_TABARANI_SAGHIR fill:#334155,stroke:#1e293b,color:#ffffff
```
~~~~

### Same extract with `--routes all`, key lines verbatim

~~~~
- **Routes Analyzed:** 26 | **Unique Nodes:** 91 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 23, corroborative_only: 1, rejected: 2
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 19, single_strand: 6, dive: 1
- **Common Link (CL):** Qatadah ibn Di'amah al-Sadusi (قتادة بن دعامة السدوسي, d. 117 AH, 4 direct students)
- **Partial Common Links (PCLs):** Shu'bah ibn al-Hajjaj al-'Ataki (8 students), al-Husayn ibn Dhakwan al-Mu'allim (4 students), Yahya ibn Sa'id al-Qattan (2 students), Muhammad ibn Ja'far (Ghundar) (2 students), Hammam ibn Yahya al-'Awdhi (2 students), Sa'id ibn Bashir al-Azdi (2 students)
- **Detected Dives:** R36 (bypasses NAR_QATADAH to Anas ibn Malik al-Ansari)
- **Wording Correlation (Cleaned Tokens, 26 routes):** Intra-branch = `0.646` vs. Cross-branch = `0.438`
- **Wording Correlation (Bigrams):** Intra-branch = `0.485` vs. Cross-branch = `0.264`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.403` vs. Cross-branch = `0.162`
~~~~

### Full folio bundle, key lines verbatim

automated chain analysis

~~~~
- **Routes Analyzed:** 35 | **Unique Nodes:** 84 | **Direct Companion Branches:** 6 (6 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 2 route(s) (rejected / dive: R36; rejected / single_strand: R37)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 23, corroborative_only: 12
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 19, single_strand: 16
- **Common Link (CL):** Qatadah ibn Di'amah al-Sadusi (قتادة بن دعامة السدوسي, d. 117 AH, 4 direct students); chosen with --common-link
- **Branching Above the Common Link:** al-Hasan al-Basri (2 students, 3 routes). Check by hand when a branching node sits above the selected Common Link.
- **ICMA Structural Horizon:** No Single CL (Multi-Companion Dispersion) (6 direct Companion branches: 6 branched, 0 single-strand): ICMA compares independent Companion wording across branches with no single converging CL.
- **Wording Correlation (Cleaned Tokens, 35 routes):** Intra-branch = `0.646` vs. Cross-branch = `0.446`
- **Wording Correlation (Bigrams):** Intra-branch = `0.485` vs. Cross-branch = `0.27`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.53` vs. Cross-branch = `0.307`
- **For Comparison, All 37 Routes:** 91 nodes, 6 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.477`, cross-branch `0.034`
~~~~

In this mixed run the tool lists R25 to R35 as dives and names partial links off the Anas lines. Those are not reported as such: the other Companions' chains never pass through Qatadah because they are different reports.

## Synthesis Checklist

- [x] Classical summary: agreed upon from Anas; al-Tirmidhi's verdict; weaker companions' reports kept apart; not mass transmitted.
- [x] ICMA summary: Qatadah as Common Link for Anas only, chosen by hand; R36 dive; partial sample.
- [x] Non-conflation: neither lens is framed as proving or disproving the other.
- [ ] Open study note (placeholder).
- [x] Zero legacy fields: no "suspect" label; every route carries both dual-lens fields (the legacy `status` on R36 and R37 is kept only for the site display).

## Scholarly Critiques and Open Items

- A sceptical reading would note that the Anas line reaches the Prophet ﷺ through one Companion and one Successor, so the wording is datable only to Qatadah.
- [Needs Primary Verification]: 'Abd al-Salam ibn al-'Abbas grade and death year; whether Ahmad heard Hajjaj before his confusion; death years of Abu Tariq, Muhriz, Sahl, Mu'adh ibn Anas, 'Abd Allah ibn Yazid, Yazid ibn Asad and Rawh ibn 'Ata'; critic death years for al-Barqani and Ibn Abi al-Fawaris.
- [Needs Primary Verification]: the tadlis tiers of Muhriz and Abu Ishaq were read in a secondary work (794), not in Ta'rif Ahl al-Taqdis.
- Collector death years for 'Abd ibn Humayd (249) and Abu Nu'aym (430) come from edition details.
- Extra Anas candidates seen and not drawn (al-Awsat 8292, al-Bazzar 7126, Mustakhraj Abi 'Awanah 91 to 93) all go through Qatadah.
- The tree draws one chain per route, so a second teacher named on the same page is not always drawn.

## Registry Decisions (2026-12-26)

All are new entries unless an old value is given.

1. **Bahz ibn Asad:** death 197. al-Dhahabi «تُوُفِّيَ سَنَةَ سَبْعٍ وَتِسْعِيْنَ وَمائَةٍ.» (https://app.turath.io/book/10906?page=5858) against the Taqrib «ثقة ثبت من التاسعة مات بعد المائتين وقيل قبلها» (https://app.turath.io/book/8609?page=54), kept in the alternatives.
2. **Qatadah:** death 117, with 118 also reported: «مات سنة سبع عشرة أو ثماني عشرة ومئة.» (https://app.turath.io/book/3722?page=12405)
3. **Companion of R31 and R32:** printed «عن معاذ» (https://app.turath.io/book/25794?page=18295) read as an error; the Companion is Mu'adh ibn Anas al-Juhani, on the editor's note and al-Tabarani (quoted above). No registry entry for Mu'adh ibn Jabal.
4. **Isma'il in R36:** Isma'il ibn Salman al-Azraq, on al-Bazzar's text (quoted above), grade `weak`.
5. **Miqdam in R37:** Miqdam ibn Dawud al-Ru'ayni (d. 283), from «وأسد بن موسى. وعنه ابن أبي حاتم، والطبراني، وجماعة.» (https://app.turath.io/book/1692?page=2205), grade `weak`.
6. **R36 and R37:** `rejected`, on al-Nasa'i's words quoted above.
7. **Khalid al-Qasri:** `maqbul`, the bracketed Taqrib word: «أمير الحجاز ثم الكوفة ليست له رواية عندهما قتل سنة ست وعشرين [مقبول] من الرابعة عخ د» (https://app.turath.io/book/8609?page=115). al-Dhahabi: «صدوق لكنه ناصبى بغيض، ظلوم» (https://app.turath.io/book/1692?page=633)
8. **Sahl ibn Mu'adh:** `saduq`, with the exception kept: «نزيل مصر لا بأس به إلا في روايات زبان عنه من الرابعة بخ د ت ق» (https://app.turath.io/book/8609?page=184)
9. **Muhammad ibn Ja'far al-Anbari:** `saduq`, with Ibn Abi al-Fawaris's reservation «وكان قريب الأمر فيه بعض الشيء، وكانت له أصول بخط أبيه جياد.» (https://app.turath.io/book/736?page=819)
10. **'Ali census tier:** kept `reported` although al-Tirmidhi prints fair, because the text differs and al-Harith is criticised.
11. **Identities settled from evidence in `02`:** Musa ibn 'Abd al-Rahman al-Masruqi (R16), Abu Nu'aym's three teachers (R18), Burd ibn Sinan al-Dimashqi, Yahya ibn Ghaylan al-Khuza'i, Bishr ibn Hilal al-Sawwaf.
12. **Regions:** a region is kept for a new narrator only where a quoted entry gives a place or place nisbah; otherwise `Not determined`. Abu Ma'mar al-Qati'i changed from Baghdad to Herat (the Taqrib's «أصله هروي ثقة مأمون من العاشرة مات سنة ست وثلاثين خ م س» (https://app.turath.io/book/8609?page=31)), 'Abd ibn Humayd from Samarqand to Kass (his nisbah in the edition details), and 13 others to `Not determined`.
13. **'Abd al-Salam and 'Abd Allah ibn Yazid:** `unknown`, meaning no grade was found in the books read, not a critic's verdict. **Abu Tariq:** `unknown`, on the Taqrib's «أبو طارق السعدي البصري مجهول من السابعة ت» (https://app.turath.io/book/8609?page=576)
