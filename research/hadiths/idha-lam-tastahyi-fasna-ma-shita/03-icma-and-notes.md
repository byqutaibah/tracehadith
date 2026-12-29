# ICMA and Notes: `idha-lam-tastahyi-fasna-ma-shita`

Scope tag: **[Preliminary ICMA: Partial Sample]**. 74 routes are entered from the primary books. This is not an exhaustive sweep: Musnad al-Ruyani, Musnad al-Shashi and the Mu'jam of Ibn al-A'rabi were not searched, and some late repeats were traced and left out.

## Companion Census Evidence

| Companion | Census tier | Routes | Route IDs |
| :--- | :--- | ---: | :--- |
| Abu Mas'ud al-Badri (`COMP_ABU_MASUD`) | `sahih` | 52 | R1, R2, R3, R5, R6, R7, R8, R9, R10, R11, R12, R13, R14, R15, R17, R18, R19, R20, R21, R22, R23, R24, R25, R26, R27, R28, R29, R30, R31, R32, R33, R34, R35, R36, R37, R38, R39, R40, R41, R60, R61, R62, R63, R70, R71, R72, R73, R74, R75, R76, R89, R151 |
| Hudhayfah ibn al-Yaman (`COMP_HUDHAYFA`) | `reported` | 15 | R42, R43, R44, R45, R46, R47, R81, R82, R83, R84, R85, R86, R87, R88, R150 |
| Abu al-Tufayl (`COMP_ABU_TUFAYL`) | `rejected` | 3 | R48, R152, R153 |
| 'Abd Allah ibn Mas'ud (`COMP_IBN_MASUD`) | `reported` | 1 | R49 |
| Zayd Abu Hasan (`COMP_ZAYD_ABU_HASAN`) | `reported` | 1 | R50 |

Five Companions are mapped, which is the default cap. 'Ali ibn Abi Talib is named only in al-Daraqutni's defect question, as an error (R80), so he is held in `remaining_companions`. R51 is the statement of 'Abd al-Karim ibn Abi al-Mukhariq, with no Companion, and belongs to none of the five. Zayd Abu Hasan (R50) is reached through Abu Mas'ud, a Companion from a Companion.

## Dual-Lens Route Classification

| `classical_route_status` | `icma_route_role` | Count | Routes |
| :--- | :--- | ---: | :--- |
| `standalone_valid` | `independent_branch` | 25 | R1, R2, R3, R5, R6, R7, R8, R9, R11, R12, R15, R17, R19, R20, R23, R24, R27, R60, R61, R62, R63, R72, R73, R74, R151 |
| `standalone_valid` | `text_stub` | 3 | R26, R36, R76 |
| `corroborative_only` | `dive` | 4 | R38, R39, R40, R71 |
| `corroborative_only` | `independent_branch` | 24 | R10, R18, R21, R25, R28, R29, R31, R32, R33, R35, R37, R42, R43, R44, R45, R46, R75, R81, R82, R83, R84, R85, R88, R150 |
| `corroborative_only` | `single_strand` | 6 | R30, R41, R49, R50, R51, R87 |
| `corroborative_only` | `text_stub` | 3 | R13, R14, R22 |
| `rejected` | `single_strand` | 9 | R34, R47, R48, R70, R80, R86, R89, R152, R153 |

Totals: 28 `standalone_valid`, 37 `corroborative_only`, 9 `rejected`.

## Classical Determination

Named scholars only. No grade of our own is given.

- **al-Bukhari** includes the report of Mansur from Rib'i from Abu Mas'ud in his Sahih (R1 and the other routes of that collection in `01-routes-evidence.md`).
- **Abu Zur'ah al-Razi**, on Ibrahim ibn Sa'd's report from al-Thawri naming Hudhayfa only: «الصَّحيحُ: عَنِ رِبْعِيٍّ، عن أبي مسعود» (https://app.turath.io/book/1350?page=3648, continued at https://app.turath.io/book/1350?page=3649).
- **al-Daraqutni**, question 358, on 'Abd al-Rahman ibn Abi Hammad's form from 'Ali: «وَوَهِمَ فِيهِ»; on Ibrahim ibn Sa'd: «وَوَهِمَ أَيْضًا»; after naming Abu Malik al-Ashja'i's form from Hudhayfa: «وَحَدِيثُ أَبِي مَسْعُودٍ هُوَ الصَّوَابُ» (https://app.turath.io/book/9082?page=745). He does not call Abu Malik's form an error by name.
- **al-Daraqutni**, question 1052: «وَالصَّحِيحُ حَدِيثُ مَنْصُورٍ، عَنْ رِبْعِيٍّ، عَنْ أَبِي مَسْعُودٍ» (https://app.turath.io/book/9082?page=1914).
- **al-Bazzar** records the difference without ruling (https://app.turath.io/book/12981?page=3308).
- **Spread:** solitary (`آحاد`), not mass transmitted. All 28 `standalone_valid` routes run through one man in each of two layers, Rib'i and then Mansur. The Hadith is authentic by al-Bukhari's choice and solitary in those layers. The usual stem is Mansur from Rib'i («سمعت» on some pages) from Abu Mas'ud.
- **Companion:** the preference for Abu Mas'ud over Hudhayfa is the critics' view. This study does not settle whether Hudhayfa also narrated it, and no page read says both chains are preserved.
- **Raised or stopped:** R14 and R22 (al-Tahawi) and R25 (Ibn Wahb) stop at Abu Mas'ud; R25 and R26 are one path printed both ways. al-Hasan ibn 'Ubayd Allah's strands (R81, R83, R84, R85, R150) and Ibrahim ibn Tahman's (R87) stop at Hudhayfa. Far more students of Mansur raise it. The raising in the Hudhayfa strands is described, not decided.

## Secular ICMA

- **Common Link (weighed by hand):** Rib'i ibn Hirash (`NAR_RIBI`), with Mansur ibn al-Mu'tamir as the large Partial Common Link with the most students (11 counted). Abu Malik al-Ashja'i and al-Hasan ibn 'Ubayd Allah are further branches.
- **What the rule itself picks:** on the whole counted bundle, `No Single CL (Multi-Companion Dispersion)`. On Abu Mas'ud's routes alone it picks Mansur, with a note that Rib'i branches above him. On Hudhayfa's routes alone it picks Rib'i. The rule gives no single node because the paths to the Prophet divide by Companion at Rib'i, so `--common-link NAR_RIBI` is used for the folio figures.
- **Why Rib'i:** he is the one man under whom the two large Companion families meet (44 counted routes from Abu Mas'ud and 13 from Hudhayfa in the analyzer tree). The branches under him differ on the Companion and on raising. That is said plainly and not resolved by the chain analysis.
- **Dating floor:** the wording was in circulation no later than Rib'i's time (death reports 100, 101 and 104). A Common Link is a dating marker, never proof of invention, and ICMA is silent on the line above him.
- **Dives:** R38, R39, R40 and R71 (Ma'mar from al-A'mash from Abu al-Duha from Masruq from Abu Mas'ud) are declared dives. They share one strand from Ma'mar down, so they are one lone path and not four supports. The tool also lists R30 (Shaqiq in place of Rib'i, read as a likely slip) and R50 (Zayd Abu Hasan's path); neither is declared a dive.
- **Wording (the `--common-link NAR_RIBI` run, 59 counted routes with text):** cleaned tokens intra-branch 0.698 against cross-branch 0.397; bigrams 0.509 against 0.188; distinctive phrases 0.465 against 0.17. Without the hand choice the figures are 0.691 and 0.377 on tokens. On all 74 routes they are 0.693 and 0.412. Abu Mas'ud alone: 0.779 and 0.71. Hudhayfa alone: 0.444 and 0.378.
- **Text stubs** R13, R14, R22, R26, R36 and R76 stay in the tree and are skipped in the wording figures.
- **Limits:** the analyzer's chronology and concealed transmission flags below are prompts for checking, not findings. Its line "4 branched, 0 single-strand" for the Companion branches is printed as the tool gives it; the branches of Ibn Mas'ud and Zayd Abu Hasan each rest on one route (R49, R50).

## Scholarly Critiques and Debate

- **Ma'mar from al-A'mash (Masruq path):** al-Tabarani: «لَمْ يَرْوِهِ عَنِ الْأَعْمَشِ إِلَّا مَعْمَرٌ، وَلَا عَنْ مَعْمَرٍ إِلَّا عَبْدُ الرَّزَّاقِ» (see R39 in `01`).
- **Abu al-Tufayl:** al-Tabarani's claim that the report is known from him by one chain only (R48) is answered by R152 and R153, which carry Sulayman ibn Arqam in the place of the man glossed as al-Qaflani.
- **Historians:** the differing branches at Rib'i can be read as one man's reports of two Companions or as confusion by later narrators. The pages read do not decide this.

## Synthesis Checklist

- [x] **Classical summary:** al-Bukhari, Abu Zur'ah, al-Daraqutni and al-Bazzar named; solitary report.
- [x] **ICMA summary:** Common Link and the rule's own result stated; dives and stubs flagged; floor stated; `preliminary_partial`.
- [x] **Non-conflation:** neither lens is used to prove or disprove the other's premise.
- [ ] **Open study note:** left for Q.
- [x] **Zero legacy fields:** no `suspect` label; every route has both fields.

## Registry Decisions (2026-12-27)

Old value is the value before this folio's review (the evidence or plan note); new value is what the folio and registry now hold.


- **1. Companion under Rib'i (R47, R80, R42 to R46):** R47 and R80 `rejected`, quoting al-Daraqutni («وَوَهِمَ أَيْضًا», «وَوَهِمَ فِيهِ», https://app.turath.io/book/9082?page=745). R42 to R46 `corroborative_only`: Abu Malik is trustworthy and al-Daraqutni prefers Abu Mas'ud without naming his form an error. Both chains are not called preserved. R46 lacks a link between al-Tahawi and Sa'id ibn Sulayman; none is filled in.
- **2. Stopped forms:** R14, R22, R25 `corroborative_only`, not raised in those prints, no edge to the Prophet ﷺ; the raised form comes from many more students of Mansur and is al-Bukhari's choice. R25 and R26 are one path printed both ways.
- **3. Shaqiq (R30, R49):** Unsettled to settled: Shaqiq ibn Salamah Abu Wa'il. R30 (Sharik, «هكذا قال» in al-Tahawi) goes against the many who have Rib'i: `corroborative_only`, a likely slip.
- **4. Abu Shaybah (R34):** "Possibly" to Ibrahim ibn 'Uthman, abandoned: «متروك الحديث» (https://app.turath.io/book/8609?page=18, teacher list https://app.turath.io/book/3722?page=629 and https://app.turath.io/book/3722?page=1020). `rejected`.
- **5. Muhammad ibn Aban and Mughirah (R41):** Muhammad ibn Aban is Abu Muslim al-Madini al-Isbahani, d. 293: «كثير الحَدِيث، ثقة، توفي سنة ثلاث وتسعين ومائتين» (https://app.turath.io/book/1714?page=3901). Mughirah ibn Miqsam, third tier, narrates by «عن» and Rib'i is not in his listed teachers: `corroborative_only`, link flagged.
- **6. R18:** A link before Zuhayr has probably dropped from the print. Flagged with a `daif` grade block naming the break; no edge is added. [Needs Primary Verification]
- **7. R48, R50:** R48 `rejected`: al-Qaflani «متروك الحديث» (https://app.turath.io/book/1692?page=877). Ahmad ibn 'Abd al-Warith and Muhammad ibn Maymun stay unidentified and ungraded, since two men fit.
- **8. Qays ibn al-Rabi' (R33):** `corroborative_only`: Abu Dawud: «حدث بأحاديث عَنْ مَنْصُور هِيَ أحاديث عُبَيدة» (https://app.turath.io/book/3722?page=12546).
- **9. R51:** No Companion, and 'Abd al-Karim ibn Abi al-Mukhariq is weak (Taqrib, https://app.turath.io/book/8609?page=287): `corroborative_only`, no edge to the Prophet ﷺ.
- **10. Coverage:** al-Ruyani, al-Shashi and Ibn al-A'rabi not searched: partial sample tag.
- **11. Strands outside Mansur (R81, R83, R84, R85, R150, R87):** All kept, as they add students of Rib'i or of al-Hasan before 200 AH. `corroborative_only`, no edge to the Prophet ﷺ; raising described, not decided. The Hilyah print seems to have lost lines at R85 and R87 (https://app.turath.io/book/10495?page=1517, https://app.turath.io/book/10495?page=1518).
- **12. R82, R86:** R82 `corroborative_only` with R42 to R46. R86 `rejected`: al-Hasan ibn 'Umarah «متروك» (https://app.turath.io/book/8609?page=88).
- **13. and 15. Sulayman ibn Arqam (R152, R153), Ibrahim ibn 'Atiyyah (R89):** Judged from their own sections, not as lightly weak. Ibn Hajar writes «ضعيف» (https://app.turath.io/book/8609?page=175), but al-Bukhari: «تركوه» and Abu Dawud: «متروك الحديث» (https://app.turath.io/book/3722?page=5674). Ibrahim ibn 'Atiyyah: al-Nasa'i «متروك» (https://app.turath.io/book/36357?page=314). All three `rejected`.
- **14. Common Link:** Rib'i weighed as Common Link (see above); Mansur the large Partial Common Link. The branches differ on the Companion and on raising. A Common Link is a dating marker, never proof of invention.
- **15. (R48 and R152, R153):** The page of R48 says «هو القافلاني»; parallels name Sulayman ibn Arqam. These may be one report under two glosses and are not counted as independent support.
- **16. R85:** al-Qassar (d. 373) cannot have heard Qutaybah (d. 240): a link is missing, none is invented. Grade block for the break, from dates and not from a critic.
- **17. Identities and gaps:** `NAR_ABU_MUNDHIR` is Isma'il ibn 'Umar al-Wasiti. Hammam ibn Ahmad, al-Hasan ibn Muhammad ibn Asad, 'Ali ibn Sayabah and Hakim al-Basri have no biography and are ungraded. [Needs Primary Verification]
- **18. Standing alone:** Only a route whose every link and man passes is `standalone_valid`.
- **19. Masruq routes (R38, R39, R40, R71):** `icma_route_role` from `independent_branch` to `dive`. One lone path sharing a strand from Ma'mar down. `classical_route_status` stays `corroborative_only`.
- **20. Wording of the ruling:** All 28 `standalone_valid` routes run through Rib'i and Mansur: authentic by al-Bukhari's choice and solitary in those layers, with named critics only. The folio summary also now says Abu Zur'ah judged only against Ibrahim ibn Sa'd's form.
- **R70:** `rejected`: Ibn 'Adi on Ibn Abi Maryam, «يحدث عن الفريابي وغيره بالبواطيل» (https://app.turath.io/book/12579?page=2535).
- **R10, R13:** `corroborative_only`: the identity of Sa'id ibn al-Rabi' (kunya printed Abu Yazid) for R10; Ibrahim ibn Marzuq erred after losing his sight, «ثقة عمي قبل موته فكان يخطىء ولا يرجع» (https://app.turath.io/book/8609?page=20), for R13.
- **R38, R39, R40, R71 status:** `corroborative_only`.
- **R35, R75, R49:** Kept `corroborative_only` as in earlier folios: Yahya al-Himmani (accused of taking Hadith, https://app.turath.io/book/8609?page=519) and Layth ibn Abi Sulaym (confused, https://app.turath.io/book/8609?page=390).
- **Missing links (R18, R85):** Each carries a `daif` grade block naming the missing link, which also clears the validator's chronology gap.
- **Critic death years:** Abu Nu'aym 430 (https://app.turath.io/book/10906?page=10873), al-Isma'ili 371 (https://app.turath.io/book/10906?page=10145), Salih ibn Ahmad 384 (https://app.turath.io/book/5823?page=382), al-Barqani 425 (https://app.turath.io/book/5793?page=125).
- **New collections:** Death years of the eight new collections are taken from their edition details.

## Open Gaps [Needs Primary Verification]

- R10 kunya; R18 dropped link; R41 Mughirah from Rib'i; R46 opening link; R48 identity of Sulayman; R50 lower links and Hakim; R85 missing link; R87 lost lines; R80 has no chain from al-Daraqutni to Ibn Abi Hammad.
- No biography: Hammam ibn Ahmad, al-Hasan ibn Muhammad ibn Asad, 'Ali ibn Sayabah, Hakim al-Basri. No grade: Abu 'Umar al-Darir, Ibrahim ibn Barrah.

## Defect Pages

### 'Ilal Ibn Abi Hatim, question 2538 (1350, pages 3647 to 3650)
Ruling, page 3649 to 3650: «قال أَبُو زُرْعَةَ: الصَّحيحُ: عَنِ رِبْعِيٍّ، عن أبي مسعود،» ... «عن النبيِّ (ص)، كلامَ الأَوَّلِ، وَالثَّانِي لَيْسَ فِي الْحَدِيثِ؛ يَعْنِي: وَيَأْتِيكَ بِالأَخْبَارِ مَنْ لَمْ تُزَوِّدِ».
Page 3649 opens with the verse of poetry that ends the report (copied in R47). No stopped form is named.

### 'Ilal al-Daraqutni, question 358 (9082, pages 745 to 746)
Page 745: «وَسُئِلَ عَنْ حَدِيثِ رِبْعِيٍّ، عَنْ عَلِيٍّ، عَنِ النَّبِيِّ ﷺ: إِنَّ مِمَّا أدرك الناس من كلام النبوة الأولى: إذا لم تستحي فَاصْنَعْ مَا شِئْتَ.»
«فَقَالَ: حَدَّثَ بِهِ عَبْدُ الرَّحْمَنِ بْنُ أَبِي حَمَّادٍ الْمُقْرِيُّ، وَاسْمُ أَبِي حَمَّادٍ شُكَيْلٌ، وَهُوَ مِنْ كِبَارِ أَصْحَابِ حَمْزَةَ، وَأَبِي بَكْرِ بْنِ عَيَّاشٍ فِي الْقِرَاءَةِ، عَنْ شَرِيكٍ، عَنْ مَنْصُورٍ.
وَوَهِمَ فِيهِ.
وَالصَّوَابُ عَنْ مَنْصُورٍ عَنْ رِبْعِيٍّ، عَنْ أَبِي مَسْعُودٍ الْأَنْصَارِيِّ.
وَقَالَ إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنِ الثَّوْرِيِّ، عَنْ مَنْصُورٍ، عَنْ رِبْعِيٍّ، عَنْ حُذَيْفَةَ.
وَوَهِمَ أَيْضًا.
وَقَالَ أَبُو مَالِكٍ الْأَشْجَعِيُّ، عَنْ رِبْعِيٍّ، عَنْ حُذَيْفَةَ.
وَحَدِيثُ أَبِي مَسْعُودٍ هُوَ الصَّوَابُ.»

### 'Ilal al-Daraqutni, question 1052 (9082, pages 1913 to 1914)
Page 1913: «وَسُئِلَ عَنْ حَدِيثِ رِبْعِيِّ بْنِ حِرَاشٍ، عَنْ أَبِي مَسْعُودٍ، أَنّ رَسُولَ اللَّهِ ﷺ، قَالَ: إِنَّ مِمَّا أَدْرَكَ النَّاسُ من كلام النبوة الأولى إذا لم تستح، فَاصْنَعْ مَا شِئْتَ.»
Page 1914: «فَقَالَ: يَرْوِيهِ مَنْصُورُ بْنُ الْمُعْتَمِرِ، عَنْ رِبْعِيِّ بْنِ حِرَاشٍ، عَنْ أَبِي مَسْعُودٍ.
وَقَالَ إِبْرَاهِيمُ بْنُ سَعْدٍ: عَنِ الثَّوْرِيِّ، عَنْ مَنْصُورٍ، عَنْ رِبْعِيٍّ، عَنْ حُذَيْفَةَ.
وَالصَّحِيحُ حَدِيثُ مَنْصُورٍ، عَنْ رِبْعِيٍّ، عَنْ أَبِي مَسْعُودٍ.»

### Forms stopped at a Companion (not raised)
- Neither 1350 nor 9082 names a stopped form on these pages.
- #1534 (routes R14 and R22), https://app.turath.io/book/22547?page=1575 via Wahb from Shuʿbah, «وَلَمْ يَذْكُرْهُ عَنِ النَّبِيِّ ﷺ وَأَوْقَفَهُ عَلَى أَبِي مَسْعُودٍ»; via Yahya ibn Sa'id from Sufyan, «وَأَوْقَفَهُ عَلَى أَبِي مَسْعُودٍ وَلَمْ يَذْكُرِ النَّبِيَّ ﷺ فِيهِ». The raised form of Yahya from Sufyan in Ahmad is Group B's to read.
- Editor footnote on another matn (Ahmad #17064), https://app.turath.io/book/25794?page=19338 reads «وقفه حذيفة ورفعه أبو مسعود». Not counted.
- R51 stops below the Companions, at 'Abd al-Karim.

## Traced Sections Not Entered

These strands were read and left out of `01`. They are not counted.

| ID | Report | Page | Why |
| :--- | :--- | :--- | :--- |
| R4 | Musnad Ahmad 17108 | https://app.turath.io/book/25794?page=13632 | the links of R2 |
| R16 | Sahih al-Bukhari 6120 (al-Bugha 5/2268, 5769) | https://app.turath.io/book/735?page=9251 | the links of R15 |
| none | `COL_AHMAD` | 25794/18540 | no section; joins NAR_QANABI through «حَدَّثَنَا الْفَضْلُ بْنُ الْحُبَابِ» (`25794/18540`). Addition of al-Qati'i (d.368 per the page footnote) to the Musnad (`25794/18540`); same path above al-Qa'nabi, «حَدَّثَنَا شُعْبَةُ، حَدَّثَنَا مَنْصُورٌ» (`25794/18540`; Shu'bah's hearing also stated in R3). |
| none | `COL_HILYAH` | 10495/1517 | no section; joins NAR_QANABI through «ثنا معاذ بن المثنى قال ثنا القعنبي» (`10495/1517`) |
| none | `COL_HILYAH` | 10495/1517 | no section; joins NAR_RAWH_UBADAH through «ثنا الحارث بن أبي أسامة قال ثنا روح بن عبادة» (`10495/1517`) |
| none | `COL_HILYAH` | 10495/1518 | no section; joins NAR_YAZID_HARUN through «ثنا علي بن الفضيل قال ثنا يزيد بن هارون» (`10495/1518`) |
| none | `COL_HILYAH` | 10495/2828 | no section; joins NAR_AHMAD_YUNUS through «ثنا أبو عمر محمد بن عثمان الوراق ثنا أحمد بن يونس» (`10495/2828`) |
| none | `COL_TARIKH_BAGHDAD` | 736/7674 | no section; joins NAR_YAZID_HARUN through «حدثنا العباس بن حماد، قال: حدثنا يزيد» (the footnote's 12/135 in the old printing) (`736/7674`) |
| none | `COL_TARIKH_BAGHDAD` | 736/1790 | no section; joins NAR_QANABI through «قالوا: حدثنا القعنبي» (`736/1790`) |
| none | `COL_TARIKH_BAGHDAD` | 736/6536 | no section; joins NAR_QANABI through «حدثنا أبو خليفة الفضل بن حباب الجمحي بالبصرة، قال: حدثنا القعنبي» (`736/6536`) |
| none | `COL_TARIKH_BAGHDAD` | 736/6608 | no section; joins NAR_QANABI through «حدثنا محمد بن أيوب بن يحيى بن الضريس، قال: حدثنا القعنبي» (`736/6608`) |
| none | `COL_SHAJARI_AMALI` | 9392/646 | no section; joins NAR_QANABI through «حَدَّثَنَا أَبُو خَلِيفَةَ، قَالَ: حَدَّثَنَا الْقَعْنَبِيُّ» (`9392/646`) |
| none | `COL_SHAJARI_AMALI` | 9392/646 | no section; joins NAR_YAZID_HARUN through «حَدَّثَنَا أَبُو عَلِيِّ بْنُ الْفَضْلِ الْوَاسِطِيُّ، قَالَ: حَدَّثَنَا يَزِيدُ بْنُ هَارُونَ» (`9392/646`) |
| none | `COL_IBN_GHANAIM` | 29922/7 | no section; joins NAR_QANABI through «قَالُوا: ثنا عَبْدُ اللَّهِ بْنُ مُسْلِمٍ الْقَعْنَبِيُّ» (`29922/7`) |
| none | `COL_MUJAM_IBN_ABBAR` | 28740/139 | no section; joins NAR_QANABI through «نا مُحَمَّدُ بْنُ غالب نا القعنبي» (`28740/139`) |
| none | `COL_ABU_SHAYKH_AMTHAL` | 13082/106 | no section; joins NAR_QANABI through «أَخْبَرَنَا أَبُو خَلِيفَةَ، وَالزُّرَيْقِيُّ، قَالَا: ثَنَا الْقَعْنَبِيُّ» (`13082/106`) |

## Analyzer Output (Verbatim)

### Default run

## Automated Chain & ICMA Summary: If You Feel No Shame, Do What You Wish
- **Sample Scope:** `preliminary_partial` (Routes entered from primary books. They are not independent chains: many share the same students, some later repeats were traced and left out, and Musnad al-Ruyani, al-Shashi and Ibn al-A'rabi were not searched.)
- **Routes Analyzed:** 65 | **Unique Nodes:** 140 | **Direct Companion Branches:** 4 (4 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 9 route(s) (rejected / single_strand: R34, R47, R48, R70, R80, R86, R89, R152, R153)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 28, corroborative_only: 37
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 49, single_strand: 6, dive: 4, text_stub: 6
- **Common Link (CL):** No Single CL (Multi-Companion Dispersion)
- **Partial Common Links (PCLs):** Rib'i ibn Hirash al-'Absi (4 students), Mansur ibn al-Mu'tamir al-Sulami (11 students), Shu'bah ibn al-Hajjaj al-'Ataki (9 students), Sufyan al-Thawri (5 students), Abu Malik al-Ashja'i (Sa'd ibn Tariq) (4 students), 'Abdullah ibn Maslamah al-Qa'nabi (4 students), Rawh ibn 'Ubadah al-Qaysi (2 students), al-Hasan ibn 'Ubayd Allah al-Nakha'i (2 students), Jarir ibn 'Abd al-Hamid al-Dabbi (4 students), Ma'mar ibn Rashid (2 students), al-Fudayl ibn 'Iyad (3 students), Sharik ibn 'Abd Allah al-Nakha'i (3 students), 'Abd al-Razzaq ibn Hammam al-San'ani (2 students), Zuhayr ibn Mu'awiyah al-Ju'fi (2 students), Abu Wa'il Shaqiq ibn Salamah (2 students), 'Abd al-Wahid ibn Ziyad al-'Abdi (2 students), Abu Usamah Hammad ibn Usamah (2 students), 'Ali ibn al-'Abbas al-Maqani'i (2 students)
- **Declared Dive Routes:** R38, R39, R40, R71
- **Skipped `text_stub` Routes (Kept in Tree, Excluded from Wording Math):** R13, R14, R22, R26, R36, R76
- **ICMA Structural Horizon:** No Single CL (Multi-Companion Dispersion) (4 direct Companion branches: 4 branched, 0 single-strand): ICMA compares independent Companion wording across branches with no single converging CL.
- **Wording Correlation (Cleaned Tokens, 59 routes):** Intra-branch = `0.691` vs. Cross-branch = `0.377`
- **Wording Correlation (Bigrams):** Intra-branch = `0.488` vs. Cross-branch = `0.2`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.464` vs. Cross-branch = `0.198`
- **For Comparison, All 74 Routes:** 176 nodes, 6 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.693`, cross-branch `0.412`

### Chronology & Continuity Warnings
- [LARGE DEATH GAP] R18: 119-year gap between Zuhayr ibn Mu'awiyah al-Ju'fi (d. 173 AH) and Muhammad ibn 'Amr ibn Khalid al-Harrani (d. 292 AH); verify direct hearing (السماع) vs. possible missing link.
- [TADLIS CHECK] R19: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R21: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R22: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R23: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R25: al-Jami' of Ibn Wahb (d. 197 AH) and teacher Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) have abs(gap)=9 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R26: 'Abd Allah ibn Wahb (d. 197 AH) and teacher Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) have abs(gap)=9 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R36: Abu Usamah Hammad ibn Usamah uses non-explicit 'عن' phrasing ('عن') from al-Mufaddal ibn Muhalhal; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R38: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Abu al-Duha Muslim ibn Subayh; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R38: Ma'mar ibn Rashid (d. 154 AH) and teacher Sulayman ibn Mihran al-A'mash (d. 148 AH) have abs(gap)=6 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R38: Musannaf 'Abd al-Razzaq (d. 211 AH) and teacher 'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) have abs(gap)=0 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R39: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Abu al-Duha Muslim ibn Subayh; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R39: Ma'mar ibn Rashid (d. 154 AH) and teacher Sulayman ibn Mihran al-A'mash (d. 148 AH) have abs(gap)=6 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R40: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Abu al-Duha Muslim ibn Subayh; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R40: Ma'mar ibn Rashid (d. 154 AH) and teacher Sulayman ibn Mihran al-A'mash (d. 148 AH) have abs(gap)=6 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R41: al-Mughirah ibn Miqsam al-Dabbi uses non-explicit 'عن' phrasing ('عن') from Rib'i ibn Hirash al-'Absi; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R47: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R50: Haywah ibn Shurayh al-Tujibi (d. 158 AH) and teacher Muhammad ibn 'Ajlan (d. 148 AH) have abs(gap)=10 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R51: Muwatta' of Malik (d. 179 AH) and teacher Malik ibn Anas (d. 179 AH) have abs(gap)=0 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R70: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R71: Sulayman ibn Mihran al-A'mash uses non-explicit 'عن' phrasing ('عن') from Abu al-Duha Muslim ibn Subayh; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R71: Ma'mar ibn Rashid (d. 154 AH) and teacher Sulayman ibn Mihran al-A'mash (d. 148 AH) have abs(gap)=6 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R72: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TADLIS CHECK] R76: Abu Usamah Hammad ibn Usamah uses non-explicit 'عن' phrasing ('عن') from al-Mufaddal ibn Muhalhal; check for explicit audition (تصريح بالسماع).
- [LARGE DEATH GAP] R80: 182-year gap between 'Abd al-Rahman ibn Abi Hammad (d. 203 AH) and al-'Ilal of al-Daraqutni (d. 385 AH); verify direct hearing (السماع) vs. possible missing link.
- [LARGE DEATH GAP] R85: 133-year gap between Qutaybah ibn Sa'id (d. 240 AH) and Ibrahim ibn 'Abd Allah al-Qassar (d. 373 AH); verify direct hearing (السماع) vs. possible missing link.
- [TIGHT CONTEMPORANEITY] R86: Nu'aym ibn Abi Hind al-Ashja'i (d. 110 AH) and teacher Rib'i ibn Hirash al-'Absi (d. 100 AH) have abs(gap)=10 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R87: Sufyan al-Thawri uses non-explicit 'عن' phrasing ('عن') from Mansur ibn al-Mu'tamir al-Sulami; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R87: Ibrahim ibn Tahman (d. 168 AH) and teacher Sufyan al-Thawri (d. 161 AH) have abs(gap)=7 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_ABU_MASUD["Abu Mas'ud al-Badri (d. 40 AH) / عقبة بن عمرو أبو مسعود البدري"]
    NAR_RIBI["Rib'i ibn Hirash al-'Absi (d. 100 AH) [PCL] / ربعي بن حراش العبسي"]
    NAR_MANSUR["Mansur ibn al-Mu'tamir al-Sulami (d. 132 AH) [PCL] / منصور بن المعتمر السلمي"]
    NAR_SHUBAH["Shu'bah ibn al-Hajjaj al-'Ataki (d. 160 AH) [PCL] / شعبة بن الحجاج العتكي"]
    COL_TAYALISI["Musnad Abi Dawud al-Tayalisi (d. 204 AH) / مسند أبي داود الطيالسي"]
    NAR_GHUNDAR["Muhammad ibn Ja'far (Ghundar) (d. 193 AH) / محمد بن جعفر غندر"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_RAWH_UBADAH["Rawh ibn 'Ubadah al-Qaysi (d. 205 AH) [PCL] / روح بن عبادة القيسي"]
    NAR_ADAM_IYAS["Adam ibn Abi Iyas al-'Asqalani (d. 221 AH) / آدم بن أبي إياس العسقلاني"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_QANABI["'Abdullah ibn Maslamah al-Qa'nabi (d. 221 AH) [PCL] / عبد الله بن مسلمة القعنبي"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    COL_ADAB_MUFRAD["al-Adab al-Mufrad (d. 256 AH) / الأدب المفرد"]
    NAR_ALI_JAD["'Ali ibn al-Ja'd al-Jawhari (d. 230 AH) / علي بن الجعد الجوهري"]
    COL_IBN_ABI_DUNYA_MAKARIM["Makarim al-Akhlaq of Ibn Abi al-Dunya (d. 281 AH) / مكارم الأخلاق لابن أبي الدنيا"]
    COL_IBN_JAD["Musnad Ibn al-Ja'd (compiled by Abu al-Qasim al-Baghawi) (d. 317 AH) / مسند ابن الجعد (جمع أبي القاسم البغوي)"]
    NAR_SAID_RABI["Sa'id ibn al-Rabi' al-Harawi (d. 211 AH) / سعيد بن الربيع أبو زيد الهروي"]
    COL_HARITH["Musnad al-Harith ibn Abi Usamah (d. 282 AH) / مسند الحارث بن أبي أسامة"]
    NAR_ABU_KHALIFAH["Abu Khalifah al-Fadl ibn al-Hubab al-Jumahi (d. 305 AH) / أبو خليفة الفضل بن الحباب الجمحي"]
    COL_IBN_HIBBAN["Sahih Ibn Hibban (d. 354 AH) / صحيح ابن حبان"]
    NAR_ALI_IBN_ABD_AZIZ["'Ali ibn 'Abd al-'Aziz al-Baghawi (d. 286 AH) / علي بن عبد العزيز البغوي"]
    COL_TABARANI_KABIR["al-Mu'jam al-Kabir of al-Tabarani / المعجم الكبير للطبراني"]
    NAR_BISHR_UMAR["Bishr ibn 'Umar al-Zahrani (d. 207 AH) / بشر بن عمر الزهراني"]
    NAR_IBRAHIM_MARZUQ["Ibrahim ibn Marzuq al-Basri (d. 270 AH) / إبراهيم بن مرزوق البصري"]
    COL_TAHAWI_MUSHKIL["Sharh Mushkil al-Athar of al-Tahawi (d. 321 AH) / شرح مشكل الآثار للطحاوي"]
    NAR_WAHB_JARIR["Wahb ibn Jarir ibn Hazim al-Azdi (d. 206 AH) / وهب بن جرير بن حازم الأزدي"]
    NAR_ZUHAYR_MUAWIYAH["Zuhayr ibn Mu'awiyah al-Ju'fi (d. 173 AH) [PCL] / زهير بن معاوية الجعفي"]
    NAR_AHMAD_YUNUS["Ahmad ibn 'Abd Allah ibn Yunus al-Yarbu'i (d. 227 AH) / أحمد بن عبد الله بن يونس اليربوعي"]
    NAR_MUH_AMR_KHALID["Muhammad ibn 'Amr ibn Khalid al-Harrani (d. 292 AH) / محمد بن عمرو بن خالد الحراني"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) [PCL] / سفيان الثوري"]
    NAR_IBN_MAHDI["'Abd al-Rahman ibn Mahdi (d. 198 AH) / عبد الرحمن بن مهدي"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) / يحيى بن سعيد القطان"]
    NAR_ABU_HUDHAYFA_NAHDI["Abu Hudhayfah Musa ibn Mas'ud al-Nahdi (d. 220 AH) / أبو حذيفة موسى بن مسعود النهدي"]
    NAR_HAFS_UMAR_RAQQI["Hafs ibn 'Umar ibn al-Sabbah al-Raqqi (d. 280 AH) / حفص بن عمر بن الصباح الرقي"]
    NAR_QAWARIRI["'Ubayd Allah ibn 'Umar al-Qawariri (d. 235 AH) / عبيد الله بن عمر القواريري"]
    NAR_IBN_ABI_DAWUD_BURULLUSI["Ibrahim ibn Abi Dawud al-Burullusi (d. 270 AH) / إبراهيم بن أبي داود البرلسي"]
    NAR_ALI_IBN_MABAD["'Ali ibn Ma'bad ibn Nuh (d. 259 AH) / علي بن معبد بن نوح"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) [PCL] / جرير بن عبد الحميد الضبي"]
    NAR_AMR_RAFI["'Amr ibn Rafi' al-Qazwini (d. 237 AH) / عمرو بن رافع القزويني"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    COL_JAMI_IBN_WAHB["al-Jami' of Ibn Wahb (d. 197 AH) / الجامع لابن وهب"]
    NAR_IBN_WAHB["'Abd Allah ibn Wahb (d. 197 AH) / عبد الله بن وهب"]
    NAR_YUNUS_ABD_ALA["Yunus ibn 'Abd al-A'la al-Sadafi (d. 264 AH) / يونس بن عبد الأعلى الصدفي"]
    NAR_UTHMAN_ABI_SHAYBAH["'Uthman ibn Abi Shaybah (d. 239 AH) / عثمان بن أبي شيبة"]
    NAR_HUSAYN_ISHAQ_TUSTARI["al-Husayn ibn Ishaq al-Tustari (d. 293 AH) / الحسين بن إسحاق التستري"]
    NAR_SHARIK_QADI["Sharik ibn 'Abd Allah al-Nakha'i (d. 177 AH) [PCL] / شريك بن عبد الله النخعي القاضي"]
    COL_MUSANNAF_IAS["Musannaf Ibn Abi Shaybah (d. 235 AH) / مصنف ابن أبي شيبة"]
    NAR_IBN_ABI_SHAYBAH["Abu Bakr ibn Abi Shaybah (d. 235 AH) / أبو بكر عبد الله بن محمد بن أبي شيبة"]
    NAR_UBAYD_IBN_GHANNAM["'Ubayd ibn Ghannam (d. 297 AH) / عبيد بن غنام"]
    NAR_SHAQIQ["Abu Wa'il Shaqiq ibn Salamah (d. 82 AH) [PCL] / شقيق بن سلمة أبو وائل"]
    NAR_TALQ_GHANNAM["Talq ibn Ghannam (d. 211 AH) / طلق بن غنام"]
    NAR_ABU_UMAYYAH_TARSUSI["Abu Umayyah al-Tarsusi (d. 273 AH) / أبو أمية الطرسوسي"]
    NAR_KAMIL_ABU_ALA["Kamil ibn al-'Ala' Abu al-'Ala' / كامل بن العلاء أبو العلاء"]
    NAR_ABU_GHASSAN_NAHDI["Abu Ghassan Malik ibn Isma'il (d. 219 AH) / مالك بن إسماعيل أبو غسان النهدي"]
    NAR_FUDAYL_IYAD["al-Fudayl ibn 'Iyad (d. 187 AH) [PCL] / الفضيل بن عياض"]
    NAR_ABU_UMAR_DARIR_KUFI["Abu 'Umar al-Darir Muhammad ibn 'Uthman / محمد بن عثمان أبو عمر الضرير"]
    NAR_QAYS_RABI["Qays ibn al-Rabi' al-Asadi (d. 165 AH) / قيس بن الربيع الأسدي"]
    NAR_ASIM_IBN_ALI["'Asim ibn 'Ali al-Wasiti (d. 221 AH) / عاصم بن علي الواسطي"]
    NAR_IDRIS_HADDAD["Idris ibn 'Abd al-Karim al-Haddad (d. 292 AH) / إدريس بن عبد الكريم الحداد"]
    NAR_HADRAMI_MUTAYYAN["Muhammad ibn 'Abd Allah al-Hadrami (Mutayyan) (d. 297 AH) / محمد بن عبد الله الحضرمي مطين"]
    NAR_YAHYA_HIMMANI["Yahya ibn 'Abd al-Hamid al-Himmani (d. 228 AH) / يحيى بن عبد الحميد الحماني"]
    NAR_MUFADDAL_MUHALHAL["al-Mufaddal ibn Muhalhal (d. 167 AH) / المفضل بن مهلهل السعدي"]
    NAR_ABU_USAMAH["Abu Usamah Hammad ibn Usamah (d. 201 AH) [PCL] / أبو أسامة حماد بن أسامة"]
    NAR_ABU_KURAYB["Abu Kurayb Muhammad ibn al-'Ala' (d. 247 AH) / أبو كريب محمد بن العلاء"]
    NAR_MAMAR_RASHID["Ma'mar ibn Rashid (d. 154 AH) [PCL] / معمر بن راشد"]
    NAR_RABAH_ZAYD["Rabah ibn Zayd (d. 187 AH) / رباح بن زيد"]
    NAR_MUH_SHARUS["Muhammad ibn 'Abd al-Rahim ibn Sharus / محمد بن عبد الرحيم بن شروس"]
    NAR_IBRAHIM_BARRAH["Ibrahim ibn Muhammad ibn Barrah al-San'ani (d. 286 AH) / إبراهيم بن محمد بن برة الصنعاني"]
    COL_TABARANI_AWSAT["al-Mu'jam al-Awsat (al-Tabarani) (d. 360 AH) / المعجم الأوسط للطبراني"]
    NAR_MASRUQ["Masruq ibn al-Ajda' (d. 63 AH) / مسروق بن الأجدع"]
    NAR_ABU_AL_DUHA["Abu al-Duha Muslim ibn Subayh (d. 100 AH) / أبو الضحى مسلم بن صبيح"]
    NAR_AMASH["Sulayman ibn Mihran al-A'mash (d. 148 AH) / سليمان بن مهران الأعمش"]
    NAR_ABD_RAZZAQ["'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) [PCL] / عبد الرزاق بن همام الصنعاني"]
    COL_MUSANNAF_AR["Musannaf 'Abd al-Razzaq (d. 211 AH) / مصنف عبد الرزاق"]
    NAR_ISHAQ_DABARI["Ishaq ibn Ibrahim al-Dabari (d. 285 AH) / إسحاق بن إبراهيم الدبري"]
    NAR_HASAN_ALI_HULWANI["al-Hasan ibn 'Ali al-Hulwani (d. 242 AH) / الحسن بن علي الحلواني"]
    NAR_MUH_ALI_SAIGH["Muhammad ibn 'Ali ibn Zayd al-Sa'igh (d. 291 AH) / محمد بن علي بن زيد الصائغ"]
    NAR_MUGHIRAH_MIQSAM["al-Mughirah ibn Miqsam al-Dabbi (d. 136 AH) / المغيرة بن مقسم الضبي"]
    NAR_ISMAIL_AMR_BAJALI["Isma'il ibn 'Amr al-Bajali (d. 227 AH) / إسماعيل بن عمرو البجلي"]
    NAR_MUH_ABAN_ISBAHANI["Muhammad ibn Aban al-Madini al-Isbahani (d. 293 AH) / محمد بن أبان المديني الأصبهاني"]
    COMP_HUDHAYFA["Hudhayfah ibn al-Yaman (d. 36 AH) / حذيفة بن اليمان"]
    NAR_ABU_MALIK_ASHJAI["Abu Malik al-Ashja'i (Sa'd ibn Tariq) (d. 140 AH) [PCL] / أبو مالك الأشجعي سعد بن طارق"]
    NAR_ABU_MUAWIYAH["Abu Mu'awiyah Muhammad ibn Khazim al-Darir (d. 195 AH) / أبو معاوية محمد بن خازم الضرير"]
    NAR_YAZID_HARUN["Yazid ibn Harun (d. 206 AH) / يزيد بن هارون"]
    COL_BIRR_SILAH["al-Birr wa al-Silah (d. 246 AH) / البر والصلة"]
    COL_BAZZAR["Musnad al-Bazzar (al-Bahr al-Zakhkhar) (d. 292 AH) / مسند البزار (البحر الزخار)"]
    NAR_ABBAD_AWWAM["'Abbad ibn al-'Awwam (d. 185 AH) / عباد بن العوام"]
    NAR_SAID_SULAYMAN["Sa'id ibn Sulayman al-Wasiti (Sa'dawayh) (d. 225 AH) / سعيد بن سليمان الواسطي (سعدويه)"]
    COMP_IBN_MASUD["'Abd Allah ibn Mas'ud (d. 32 AH) / عبد الله بن مسعود"]
    NAR_WASIL_AHDAB["Wasil ibn Hayyan al-Ahdab (d. 120 AH) / واصل بن حيان الأحدب"]
    NAR_LAYTH_ABI_SULAYM["Layth ibn Abi Sulaym (d. 148 AH) / ليث بن أبي سليم"]
    NAR_MUTAMIR_SULAYMAN["Mu'tamir ibn Sulayman al-Taymi (d. 187 AH) / معتمر بن سليمان التيمي"]
    NAR_AMR_NAQID["'Amr ibn Muhammad al-Naqid (d. 232 AH) / عمرو بن محمد الناقد"]
    NAR_UBAYD_KHALAF_QUTAYI["'Ubayd ibn Muhammad ibn Khalaf al-Bazzar (d. 293 AH) / عبيد بن محمد بن خلف البزار"]
    COMP_ZAYD_ABU_HASAN["Zayd Abu Hasan al-Ansari / زيد أبو حسن الأنصاري"]
    NAR_HAKIM_BASRI["Hakim, a man of Basra / حكيم رجل من أهل البصرة"]
    NAR_IBN_AJLAN["Muhammad ibn 'Ajlan (d. 148 AH) / محمد بن عجلان"]
    NAR_HAYWAH_SHURAYH["Haywah ibn Shurayh al-Tujibi (d. 158 AH) / حيوة بن شريح التجيبي"]
    NAR_ABD_ALLAH_YAHYA_BURULLUSI["'Abd Allah ibn Yahya al-Burullusi (d. 212 AH) / عبد الله بن يحيى البرلسي"]
    NAR_MUH_MAYMUN_ISKANDARANI["Muhammad ibn Maymun al-Iskandarani / محمد بن ميمون الإسكندراني"]
    NAR_AHMAD_ABD_WARITH["Ahmad ibn 'Abd al-Warith al-'Assal / أحمد بن عبد الوارث العسال"]
    NAR_MUH_MUH_HAJJAJI["Abu al-Husayn al-Hajjaji (d. 368 AH) / محمد بن محمد الحجاجي"]
    COL_MARIFAT_SAHABAH["Ma'rifat al-Sahabah of Abu Nu'aym (d. 430 AH) / معرفة الصحابة لأبي نعيم"]
    NAR_ABD_KARIM_ABI_MUKHARIQ["'Abd al-Karim ibn Abi al-Mukhariq (d. 126 AH) / عبد الكريم بن أبي المخارق"]
    NAR_MALIK["Malik ibn Anas (d. 179 AH) / مالك بن أنس"]
    COL_MALIK_MUWATTA["Muwatta' of Malik (d. 179 AH) / موطأ مالك"]
    NAR_ABU_MUSLIM_KAJJI["Abu Muslim Ibrahim ibn 'Abd Allah al-Kajji (d. 292 AH) / أبو مسلم إبراهيم بن عبد الله الكجي"]
    NAR_MUADH_MUTHANNA["Mu'adh ibn al-Muthanna al-'Anbari (d. 288 AH) / معاذ بن المثنى العنبري"]
    NAR_HAMMAD_SHUAYB["Hammad ibn Shu'ayb al-Himmani (d. 170 AH) / حماد بن شعيب الحماني"]
    NAR_ABDULLAH_UMAR_ABAN["'Abd Allah ibn 'Umar ibn Aban (d. 239 AH) / عبد الله بن عمر بن أبان"]
    NAR_HASAN_UBAYDULLAH["al-Hasan ibn 'Ubayd Allah al-Nakha'i (d. 139 AH) [PCL] / الحسن بن عبيد الله النخعي"]
    NAR_ABD_WAHID_ZIYAD["'Abd al-Wahid ibn Ziyad al-'Abdi (d. 176 AH) [PCL] / عبد الواحد بن زياد العبدي"]
    NAR_ABU_NUMAN_ARIM["Muhammad ibn al-Fadl ('Arim / Abu al-Nu'man) (d. 224 AH) / أبو النعمان محمد بن الفضل عارم"]
    NAR_FADL_SAHL_ARAJ["al-Fadl ibn Sahl al-A'raj (d. 255 AH) / الفضل بن سهل الأعرج"]
    COL_MAHAMILI_AMALI["Amali al-Mahamili (d. 330 AH) / أمالي المحاملي"]
    NAR_ABU_KHALID_AHMAR["Sulayman ibn Hayyan (Abu Khalid al-Ahmar) (d. 190 AH) / سليمان بن حيان أبو خالد الأحمر"]
    NAR_HARUN_ISHAQ["Harun ibn Ishaq al-Hamdani (d. 258 AH) / هارون بن إسحاق الهمداني"]
    NAR_MUH_ZIYAD_ZIYADI["Muhammad ibn Ziyad al-Ziyadi (d. 250 AH) / محمد بن زياد الزيادي"]
    NAR_ALI_ABBAS_MAQANII["'Ali ibn al-'Abbas al-Maqani'i (d. 310 AH) [PCL] / علي بن العباس المقانعي"]
    NAR_NADHIR_JANAH["Nadhir ibn Janah al-Muharibi / نذير بن جناح المحاربي"]
    COL_HILYAH["Hilyat al-Awliya' of Abu Nu'aym (d. 430 AH) / حلية الأولياء لأبي نعيم"]
    NAR_HUSAYN_HAFS["al-Husayn ibn Hafs al-Asbahani (d. 212 AH) / الحسين بن حفص الأصبهاني"]
    NAR_ISMAIL_YAZID["Isma'il ibn Yazid al-Qattan (d. 260 AH) / إسماعيل بن يزيد القطان"]
    NAR_ABD_ALLAH_MUH_NASR["'Abd Allah ibn Muhammad ibn Nasr / عبد الله بن محمد بن نصر"]
    NAR_HASAN_ISHAQ_IBRAHIM["al-Hasan ibn Ishaq ibn Ibrahim (d. 370 AH) / الحسن بن إسحاق بن إبراهيم المعدل"]
    COL_TARIKH_ISBAHAN["Tarikh Isbahan (d. 430 AH) / تاريخ أصبهان"]
    NAR_QUTAYBAH["Qutaybah ibn Sa'id (d. 240 AH) / قتيبة بن سعيد"]
    NAR_IBRAHIM_ABDALLAH_ISHAQ["Ibrahim ibn 'Abd Allah al-Qassar (d. 373 AH) / إبراهيم بن عبد الله القصار"]
    NAR_IBRAHIM_TAHMAN["Ibrahim ibn Tahman (d. 168 AH) / إبراهيم بن طهمان"]
    NAR_MUH_SABIQ["Muhammad ibn Sabiq (d. 213 AH) / محمد بن سابق"]
    NAR_AHMAD_MUSA_SHATAWI["Ahmad ibn Musa al-Shatawi (d. 277 AH) / أحمد بن موسى الشطوي"]
    NAR_MUH_AHMAD_ALI["Ibn al-Muharram Muhammad ibn Ahmad (d. 357 AH) / محمد بن أحمد ابن المحرم"]
    NAR_DAWUD_SULAYMAN_ANSARI["Dawud ibn Sulayman al-Ansari / داود بن سليمان الأنصاري"]
    NAR_HASAN_MUH_ASAD["al-Hasan ibn Muhammad ibn Asad al-Silhi / الحسن بن محمد بن أسد الصلحي"]
    COL_THIQAT_IBN_HIBBAN["al-Thiqat of Ibn Hibban (d. 354 AH) / الثقات لابن حبان"]
    NAR_HAMMAM_AHMAD_DHUHLI["Hammam ibn Ahmad al-Dhuhli / همام بن أحمد الذهلي"]
    NAR_ABU_DAWUD_TAYALISI["Abu Dawud al-Tayalisi (d. 204 AH) / أبو داود الطيالسي"]
    NAR_YUNUS_HABIB["Yunus ibn Habib al-Asbahani (d. 267 AH) / يونس بن حبيب الأصبهاني"]
    NAR_ABD_ALLAH_JAFAR_ISBAHANI["'Abd Allah ibn Ja'far ibn Faris (d. 346 AH) / عبد الله بن جعفر بن فارس"]
    COMP_ABU_MASUD --> NAR_HAKIM_BASRI
    COMP_ABU_MASUD --> |4 routes| NAR_MASRUQ
    COMP_ABU_MASUD --> |44 routes| NAR_RIBI
    COMP_ABU_MASUD --> NAR_SHAQIQ
    COMP_HUDHAYFA --> |13 routes| NAR_RIBI
    COMP_IBN_MASUD --> NAR_SHAQIQ
    COMP_ZAYD_ABU_HASAN --> COMP_ABU_MASUD
    NAR_ABBAD_AWWAM --> NAR_SAID_SULAYMAN
    NAR_ABDULLAH_UMAR_ABAN --> NAR_HADRAMI_MUTAYYAN
    NAR_ABD_ALLAH_JAFAR_ISBAHANI --> COL_HILYAH
    NAR_ABD_ALLAH_MUH_NASR --> NAR_HASAN_ISHAQ_IBRAHIM
    NAR_ABD_ALLAH_YAHYA_BURULLUSI --> NAR_MUH_MAYMUN_ISKANDARANI
    NAR_ABD_KARIM_ABI_MUKHARIQ --> NAR_MALIK
    NAR_ABD_RAZZAQ --> COL_MUSANNAF_AR
    NAR_ABD_RAZZAQ --> NAR_HASAN_ALI_HULWANI
    NAR_ABD_RAZZAQ --> |2 routes| NAR_ISHAQ_DABARI
    NAR_ABD_WAHID_ZIYAD --> NAR_ABU_NUMAN_ARIM
    NAR_ABD_WAHID_ZIYAD --> NAR_QUTAYBAH
    NAR_ABU_AL_DUHA --> |4 routes| NAR_AMASH
    NAR_ABU_DAWUD_TAYALISI --> NAR_YUNUS_HABIB
    NAR_ABU_GHASSAN_NAHDI --> NAR_ALI_IBN_ABD_AZIZ
    NAR_ABU_HUDHAYFA_NAHDI --> NAR_HAFS_UMAR_RAQQI
    NAR_ABU_KHALID_AHMAR --> NAR_HARUN_ISHAQ
    NAR_ABU_KHALIFAH --> COL_IBN_HIBBAN
    NAR_ABU_KHALIFAH --> COL_TABARANI_KABIR
    NAR_ABU_KURAYB --> COL_BAZZAR
    NAR_ABU_KURAYB --> NAR_HADRAMI_MUTAYYAN
    NAR_ABU_MALIK_ASHJAI --> NAR_ABBAD_AWWAM
    NAR_ABU_MALIK_ASHJAI --> NAR_ABU_KHALID_AHMAR
    NAR_ABU_MALIK_ASHJAI --> |2 routes| NAR_ABU_MUAWIYAH
    NAR_ABU_MALIK_ASHJAI --> |3 routes| NAR_YAZID_HARUN
    NAR_ABU_MUAWIYAH --> COL_AHMAD
    NAR_ABU_MUAWIYAH --> NAR_ABU_KURAYB
    NAR_ABU_MUSLIM_KAJJI --> COL_TABARANI_KABIR
    NAR_ABU_NUMAN_ARIM --> NAR_FADL_SAHL_ARAJ
    NAR_ABU_UMAR_DARIR_KUFI --> COL_TABARANI_KABIR
    NAR_ABU_UMAYYAH_TARSUSI --> |3 routes| COL_TAHAWI_MUSHKIL
    NAR_ABU_USAMAH --> NAR_ABDULLAH_UMAR_ABAN
    NAR_ABU_USAMAH --> NAR_ABU_KURAYB
    NAR_ADAM_IYAS --> COL_ADAB_MUFRAD
    NAR_ADAM_IYAS --> COL_BUKHARI
    NAR_AHMAD_ABD_WARITH --> NAR_MUH_MUH_HAJJAJI
    NAR_AHMAD_MUSA_SHATAWI --> NAR_MUH_AHMAD_ALI
    NAR_AHMAD_YUNUS --> COL_ADAB_MUFRAD
    NAR_AHMAD_YUNUS --> COL_BUKHARI
    NAR_AHMAD_YUNUS --> NAR_ABU_UMAR_DARIR_KUFI
    NAR_ALI_ABBAS_MAQANII --> NAR_HAMMAM_AHMAD_DHUHLI
    NAR_ALI_ABBAS_MAQANII --> NAR_NADHIR_JANAH
    NAR_ALI_IBN_ABD_AZIZ --> |2 routes| COL_TABARANI_KABIR
    NAR_ALI_IBN_MABAD --> |2 routes| COL_TAHAWI_MUSHKIL
    NAR_ALI_JAD --> COL_IBN_ABI_DUNYA_MAKARIM
    NAR_ALI_JAD --> COL_IBN_JAD
    NAR_AMASH --> |4 routes| NAR_MAMAR_RASHID
    NAR_AMR_NAQID --> NAR_UBAYD_KHALAF_QUTAYI
    NAR_AMR_RAFI --> COL_IBN_MAJAH
    NAR_ASIM_IBN_ALI --> NAR_IDRIS_HADDAD
    NAR_BISHR_UMAR --> NAR_IBRAHIM_MARZUQ
    NAR_DAWUD_SULAYMAN_ANSARI --> NAR_HASAN_MUH_ASAD
    NAR_FADL_SAHL_ARAJ --> COL_MAHAMILI_AMALI
    NAR_FUDAYL_IYAD --> NAR_AHMAD_YUNUS
    NAR_FUDAYL_IYAD --> NAR_HUSAYN_HAFS
    NAR_FUDAYL_IYAD --> |2 routes| NAR_MUH_ZIYAD_ZIYADI
    NAR_GHUNDAR --> COL_AHMAD
    NAR_HADRAMI_MUTAYYAN --> |2 routes| COL_TABARANI_KABIR
    NAR_HAFS_UMAR_RAQQI --> COL_TABARANI_KABIR
    NAR_HAKIM_BASRI --> NAR_IBN_AJLAN
    NAR_HAMMAD_SHUAYB --> NAR_YAHYA_HIMMANI
    NAR_HAMMAM_AHMAD_DHUHLI --> COL_HILYAH
    NAR_HARUN_ISHAQ --> COL_MAHAMILI_AMALI
    NAR_HASAN_ALI_HULWANI --> NAR_MUH_ALI_SAIGH
    NAR_HASAN_ISHAQ_IBRAHIM --> COL_TARIKH_ISBAHAN
    NAR_HASAN_MUH_ASAD --> COL_THIQAT_IBN_HIBBAN
    NAR_HASAN_UBAYDULLAH --> |2 routes| NAR_ABD_WAHID_ZIYAD
    NAR_HASAN_UBAYDULLAH --> |3 routes| NAR_FUDAYL_IYAD
    NAR_HAYWAH_SHURAYH --> NAR_ABD_ALLAH_YAHYA_BURULLUSI
    NAR_HUSAYN_HAFS --> NAR_ISMAIL_YAZID
    NAR_HUSAYN_ISHAQ_TUSTARI --> |3 routes| COL_TABARANI_KABIR
    NAR_IBN_ABI_DAWUD_BURULLUSI --> COL_TAHAWI_MUSHKIL
    NAR_IBN_ABI_SHAYBAH --> NAR_UBAYD_IBN_GHANNAM
    NAR_IBN_AJLAN --> NAR_HAYWAH_SHURAYH
    NAR_IBN_MAHDI --> COL_AHMAD
    NAR_IBN_WAHB --> NAR_YUNUS_ABD_ALA
    NAR_IBRAHIM_ABDALLAH_ISHAQ --> COL_HILYAH
    NAR_IBRAHIM_BARRAH --> COL_TABARANI_AWSAT
    NAR_IBRAHIM_MARZUQ --> |2 routes| COL_TAHAWI_MUSHKIL
    NAR_IBRAHIM_TAHMAN --> NAR_MUH_SABIQ
    NAR_IDRIS_HADDAD --> COL_TABARANI_KABIR
    NAR_ISHAQ_DABARI --> COL_TABARANI_AWSAT
    NAR_ISHAQ_DABARI --> COL_TABARANI_KABIR
    NAR_ISMAIL_AMR_BAJALI --> NAR_MUH_ABAN_ISBAHANI
    NAR_ISMAIL_YAZID --> NAR_ABD_ALLAH_MUH_NASR
    NAR_JARIR_ABD_HAMID --> COL_JAMI_IBN_WAHB
    NAR_JARIR_ABD_HAMID --> NAR_AMR_RAFI
    NAR_JARIR_ABD_HAMID --> NAR_IBN_WAHB
    NAR_JARIR_ABD_HAMID --> NAR_ISMAIL_AMR_BAJALI
    NAR_JARIR_ABD_HAMID --> NAR_UTHMAN_ABI_SHAYBAH
    NAR_KAMIL_ABU_ALA --> NAR_ABU_GHASSAN_NAHDI
    NAR_LAYTH_ABI_SULAYM --> NAR_MUTAMIR_SULAYMAN
    NAR_MALIK --> COL_MALIK_MUWATTA
    NAR_MAMAR_RASHID --> |4 routes| NAR_ABD_RAZZAQ
    NAR_MAMAR_RASHID --> NAR_RABAH_ZAYD
    NAR_MANSUR --> NAR_FUDAYL_IYAD
    NAR_MANSUR --> NAR_HAMMAD_SHUAYB
    NAR_MANSUR --> |4 routes| NAR_JARIR_ABD_HAMID
    NAR_MANSUR --> NAR_KAMIL_ABU_ALA
    NAR_MANSUR --> NAR_MAMAR_RASHID
    NAR_MANSUR --> |2 routes| NAR_MUFADDAL_MUHALHAL
    NAR_MANSUR --> NAR_QAYS_RABI
    NAR_MANSUR --> |4 routes| NAR_SHARIK_QADI
    NAR_MANSUR --> |19 routes| NAR_SHUBAH
    NAR_MANSUR --> |8 routes| NAR_SUFYAN_THAWRI
    NAR_MANSUR --> |3 routes| NAR_ZUHAYR_MUAWIYAH
    NAR_MASRUQ --> |4 routes| NAR_ABU_AL_DUHA
    NAR_MUADH_MUTHANNA --> COL_TABARANI_KABIR
    NAR_MUFADDAL_MUHALHAL --> |2 routes| NAR_ABU_USAMAH
    NAR_MUGHIRAH_MIQSAM --> NAR_JARIR_ABD_HAMID
    NAR_MUH_ABAN_ISBAHANI --> COL_TABARANI_AWSAT
    NAR_MUH_AHMAD_ALI --> COL_HILYAH
    NAR_MUH_ALI_SAIGH --> COL_TAHAWI_MUSHKIL
    NAR_MUH_AMR_KHALID --> COL_TABARANI_KABIR
    NAR_MUH_MAYMUN_ISKANDARANI --> NAR_AHMAD_ABD_WARITH
    NAR_MUH_MUH_HAJJAJI --> COL_MARIFAT_SAHABAH
    NAR_MUH_SABIQ --> NAR_AHMAD_MUSA_SHATAWI
    NAR_MUH_SHARUS --> NAR_IBRAHIM_BARRAH
    NAR_MUH_ZIYAD_ZIYADI --> |2 routes| NAR_ALI_ABBAS_MAQANII
    NAR_MUTAMIR_SULAYMAN --> NAR_AMR_NAQID
    NAR_NADHIR_JANAH --> COL_HILYAH
    NAR_QANABI --> COL_ABU_DAWUD
    NAR_QANABI --> |2 routes| NAR_ABU_KHALIFAH
    NAR_QANABI --> NAR_ABU_MUSLIM_KAJJI
    NAR_QANABI --> NAR_ALI_IBN_ABD_AZIZ
    NAR_QANABI --> NAR_MUADH_MUTHANNA
    NAR_QAWARIRI --> NAR_IBN_ABI_DAWUD_BURULLUSI
    NAR_QAYS_RABI --> NAR_ASIM_IBN_ALI
    NAR_QUTAYBAH --> NAR_IBRAHIM_ABDALLAH_ISHAQ
    NAR_RABAH_ZAYD --> NAR_MUH_SHARUS
    NAR_RAWH_UBADAH --> |2 routes| COL_AHMAD
    NAR_RAWH_UBADAH --> |2 routes| NAR_ABU_UMAYYAH_TARSUSI
    NAR_RAWH_UBADAH --> |2 routes| NAR_ALI_IBN_MABAD
    NAR_RIBI --> |7 routes| NAR_ABU_MALIK_ASHJAI
    NAR_RIBI --> |5 routes| NAR_HASAN_UBAYDULLAH
    NAR_RIBI --> |44 routes| NAR_MANSUR
    NAR_RIBI --> NAR_MUGHIRAH_MIQSAM
    NAR_SAID_RABI --> COL_HARITH
    NAR_SAID_SULAYMAN --> COL_TAHAWI_MUSHKIL
    NAR_SHAQIQ --> NAR_MANSUR
    NAR_SHAQIQ --> NAR_WASIL_AHDAB
    NAR_SHARIK_QADI --> COL_MUSANNAF_IAS
    NAR_SHARIK_QADI --> NAR_IBN_ABI_SHAYBAH
    NAR_SHARIK_QADI --> NAR_TALQ_GHANNAM
    NAR_SHARIK_QADI --> NAR_YAHYA_HIMMANI
    NAR_SHUBAH --> COL_TAYALISI
    NAR_SHUBAH --> NAR_ABU_DAWUD_TAYALISI
    NAR_SHUBAH --> |2 routes| NAR_ADAM_IYAS
    NAR_SHUBAH --> |2 routes| NAR_ALI_JAD
    NAR_SHUBAH --> NAR_BISHR_UMAR
    NAR_SHUBAH --> NAR_GHUNDAR
    NAR_SHUBAH --> |6 routes| NAR_QANABI
    NAR_SHUBAH --> |3 routes| NAR_RAWH_UBADAH
    NAR_SHUBAH --> NAR_SAID_RABI
    NAR_SHUBAH --> NAR_WAHB_JARIR
    NAR_SUFYAN_THAWRI --> NAR_ABU_HUDHAYFA_NAHDI
    NAR_SUFYAN_THAWRI --> NAR_IBN_MAHDI
    NAR_SUFYAN_THAWRI --> NAR_IBRAHIM_TAHMAN
    NAR_SUFYAN_THAWRI --> |3 routes| NAR_RAWH_UBADAH
    NAR_SUFYAN_THAWRI --> |2 routes| NAR_YAHYA_QATTAN
    NAR_TALQ_GHANNAM --> NAR_ABU_UMAYYAH_TARSUSI
    NAR_UBAYD_IBN_GHANNAM --> COL_TABARANI_KABIR
    NAR_UBAYD_KHALAF_QUTAYI --> COL_TABARANI_AWSAT
    NAR_UTHMAN_ABI_SHAYBAH --> NAR_HUSAYN_ISHAQ_TUSTARI
    NAR_WAHB_JARIR --> NAR_IBRAHIM_MARZUQ
    NAR_WASIL_AHDAB --> NAR_LAYTH_ABI_SULAYM
    NAR_YAHYA_HIMMANI --> |2 routes| NAR_HUSAYN_ISHAQ_TUSTARI
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAHYA_QATTAN --> NAR_QAWARIRI
    NAR_YAZID_HARUN --> COL_AHMAD
    NAR_YAZID_HARUN --> COL_BIRR_SILAH
    NAR_YAZID_HARUN --> NAR_DAWUD_SULAYMAN_ANSARI
    NAR_YUNUS_ABD_ALA --> COL_TAHAWI_MUSHKIL
    NAR_YUNUS_HABIB --> NAR_ABD_ALLAH_JAFAR_ISBAHANI
    NAR_ZUHAYR_MUAWIYAH --> |2 routes| NAR_AHMAD_YUNUS
    NAR_ZUHAYR_MUAWIYAH --> NAR_MUH_AMR_KHALID
    PROPHET --> |46 routes| COMP_ABU_MASUD
    PROPHET --> |7 routes| COMP_HUDHAYFA
    PROPHET --> COMP_IBN_MASUD
    PROPHET --> COMP_ZAYD_ABU_HASAN
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_ABU_MASUD fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_RIBI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MANSUR fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SHUBAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_TAYALISI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_GHUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_RAWH_UBADAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ADAM_IYAS fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_QANABI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_ADAB_MUFRAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ALI_JAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_ABI_DUNYA_MAKARIM fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_IBN_JAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SAID_RABI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_HARITH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_KHALIFAH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_HIBBAN fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ALI_IBN_ABD_AZIZ fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TABARANI_KABIR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_BISHR_UMAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_MARZUQ fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TAHAWI_MUSHKIL fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_WAHB_JARIR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ZUHAYR_MUAWIYAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_AHMAD_YUNUS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_AMR_KHALID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_MAHDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_HUDHAYFA_NAHDI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HAFS_UMAR_RAQQI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_QAWARIRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_DAWUD_BURULLUSI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_IBN_MABAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_AMR_RAFI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_JAMI_IBN_WAHB fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_WAHB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUNUS_ABD_ALA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UTHMAN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUSAYN_ISHAQ_TUSTARI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHARIK_QADI fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_MUSANNAF_IAS fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UBAYD_IBN_GHANNAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHAQIQ fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_TALQ_GHANNAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_UMAYYAH_TARSUSI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_KAMIL_ABU_ALA fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABU_GHASSAN_NAHDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_FUDAYL_IYAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_UMAR_DARIR_KUFI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_QAYS_RABI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ASIM_IBN_ALI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IDRIS_HADDAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HADRAMI_MUTAYYAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAHYA_HIMMANI fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_MUFADDAL_MUHALHAL fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_USAMAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_KURAYB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MAMAR_RASHID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_RABAH_ZAYD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_SHARUS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_BARRAH fill:#64748b,stroke:#475569,color:#ffffff
    style COL_TABARANI_AWSAT fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MASRUQ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_AL_DUHA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AMASH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_RAZZAQ fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_MUSANNAF_AR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ISHAQ_DABARI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HASAN_ALI_HULWANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_ALI_SAIGH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUGHIRAH_MIQSAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISMAIL_AMR_BAJALI fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_MUH_ABAN_ISBAHANI fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_HUDHAYFA fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ABU_MALIK_ASHJAI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_MUAWIYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_HARUN fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BIRR_SILAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_BAZZAR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABBAD_AWWAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAID_SULAYMAN fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_IBN_MASUD fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_WASIL_AHDAB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_LAYTH_ABI_SULAYM fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_MUTAMIR_SULAYMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AMR_NAQID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UBAYD_KHALAF_QUTAYI fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_ZAYD_ABU_HASAN fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_HAKIM_BASRI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_IBN_AJLAN fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HAYWAH_SHURAYH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_ALLAH_YAHYA_BURULLUSI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUH_MAYMUN_ISKANDARANI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_AHMAD_ABD_WARITH fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_MUH_MUH_HAJJAJI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MARIFAT_SAHABAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABD_KARIM_ABI_MUKHARIQ fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_MALIK fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MALIK_MUWATTA fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_MUSLIM_KAJJI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUADH_MUTHANNA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HAMMAD_SHUAYB fill:#c2410c,stroke:#9a3412,color:#ffffff
    style NAR_ABDULLAH_UMAR_ABAN fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HASAN_UBAYDULLAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABD_WAHID_ZIYAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_NUMAN_ARIM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_FADL_SAHL_ARAJ fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_MAHAMILI_AMALI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_KHALID_AHMAR fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HARUN_ISHAQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUH_ZIYAD_ZIYADI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ALI_ABBAS_MAQANII fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_NADHIR_JANAH fill:#64748b,stroke:#475569,color:#ffffff
    style COL_HILYAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HUSAYN_HAFS fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ISMAIL_YAZID fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABD_ALLAH_MUH_NASR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HASAN_ISHAQ_IBRAHIM fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_TARIKH_ISBAHAN fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_QUTAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_ABDALLAH_ISHAQ fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_IBRAHIM_TAHMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_SABIQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_AHMAD_MUSA_SHATAWI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_AHMAD_ALI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_DAWUD_SULAYMAN_ANSARI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_HASAN_MUH_ASAD fill:#64748b,stroke:#475569,color:#ffffff
    style COL_THIQAT_IBN_HIBBAN fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAMMAM_AHMAD_DHUHLI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_ABU_DAWUD_TAYALISI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YUNUS_HABIB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_ALLAH_JAFAR_ISBAHANI fill:#15803d,stroke:#166534,color:#ffffff
```

### With `--common-link NAR_RIBI` (summary)

## Automated Chain & ICMA Summary: If You Feel No Shame, Do What You Wish
- **Sample Scope:** `preliminary_partial` (Routes entered from primary books. They are not independent chains: many share the same students, some later repeats were traced and left out, and Musnad al-Ruyani, al-Shashi and Ibn al-A'rabi were not searched.)
- **Routes Analyzed:** 65 | **Unique Nodes:** 140 | **Direct Companion Branches:** 4 (4 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 9 route(s) (rejected / single_strand: R34, R47, R48, R70, R80, R86, R89, R152, R153)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 28, corroborative_only: 37
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 49, single_strand: 6, dive: 4, text_stub: 6
- **Common Link (CL):** Rib'i ibn Hirash al-'Absi (ربعي بن حراش العبسي, d. 100 AH, 4 direct students); chosen with --common-link
- **Partial Common Links (PCLs):** Mansur ibn al-Mu'tamir al-Sulami (11 students), Shu'bah ibn al-Hajjaj al-'Ataki (9 students), Sufyan al-Thawri (5 students), Abu Malik al-Ashja'i (Sa'd ibn Tariq) (4 students), 'Abdullah ibn Maslamah al-Qa'nabi (4 students), Rawh ibn 'Ubadah al-Qaysi (2 students), al-Hasan ibn 'Ubayd Allah al-Nakha'i (2 students), Jarir ibn 'Abd al-Hamid al-Dabbi (4 students), Ma'mar ibn Rashid (2 students), al-Fudayl ibn 'Iyad (3 students), Sharik ibn 'Abd Allah al-Nakha'i (3 students), 'Abd al-Razzaq ibn Hammam al-San'ani (2 students), Zuhayr ibn Mu'awiyah al-Ju'fi (2 students), Abu Wa'il Shaqiq ibn Salamah (2 students), 'Abd al-Wahid ibn Ziyad al-'Abdi (2 students), Abu Usamah Hammad ibn Usamah (2 students), 'Ali ibn al-'Abbas al-Maqani'i (2 students)
- **Detected Dives:** R30 (bypasses NAR_RIBI to Abu Mas'ud al-Badri), R38 (bypasses NAR_RIBI to Abu Mas'ud al-Badri), R39 (bypasses NAR_RIBI to Abu Mas'ud al-Badri), R40 (bypasses NAR_RIBI to Abu Mas'ud al-Badri), R50 (bypasses NAR_RIBI to Abu Mas'ud al-Badri), R71 (bypasses NAR_RIBI to Abu Mas'ud al-Badri)
- **Declared Dive Routes:** R38, R39, R40, R71
- **Skipped `text_stub` Routes (Kept in Tree, Excluded from Wording Math):** R13, R14, R22, R26, R36, R76
- **ICMA Structural Horizon:** No Single CL (Multi-Companion Dispersion) (4 direct Companion branches: 4 branched, 0 single-strand): ICMA compares independent Companion wording across branches with no single converging CL.
- **Wording Correlation (Cleaned Tokens, 59 routes):** Intra-branch = `0.698` vs. Cross-branch = `0.397`
- **Wording Correlation (Bigrams):** Intra-branch = `0.509` vs. Cross-branch = `0.188`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.465` vs. Cross-branch = `0.17`
- **For Comparison, All 74 Routes:** 176 nodes, 6 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.693`, cross-branch `0.412`

### Abu Mas'ud routes alone (summary)

## Automated Chain & ICMA Summary: If You Feel No Shame, Do What You Wish
- **Sample Scope:** `preliminary_partial` (Routes entered from primary books. They are not independent chains: many share the same students, some later repeats were traced and left out, and Musnad al-Ruyani, al-Shashi and Ibn al-A'rabi were not searched.)
- **Routes Analyzed:** 49 | **Unique Nodes:** 89 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 3 route(s) (rejected / single_strand: R34, R70, R89)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 28, corroborative_only: 21
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 37, single_strand: 2, dive: 4, text_stub: 6
- **Common Link (CL):** Mansur ibn al-Mu'tamir al-Sulami (منصور بن المعتمر السلمي, d. 132 AH, 11 direct students)
- **Branching Above the Common Link:** Rib'i ibn Hirash al-'Absi (2 students, 44 routes). Check by hand when a branching node sits above the selected Common Link.
- **Partial Common Links (PCLs):** Rib'i ibn Hirash al-'Absi (2 students), Shu'bah ibn al-Hajjaj al-'Ataki (9 students), Sufyan al-Thawri (4 students), 'Abdullah ibn Maslamah al-Qa'nabi (4 students), Rawh ibn 'Ubadah al-Qaysi (2 students), Jarir ibn 'Abd al-Hamid al-Dabbi (4 students), Ma'mar ibn Rashid (2 students), Sharik ibn 'Abd Allah al-Nakha'i (3 students), 'Abd al-Razzaq ibn Hammam al-San'ani (2 students), Zuhayr ibn Mu'awiyah al-Ju'fi (2 students), Abu Usamah Hammad ibn Usamah (2 students)
- **Detected Dives:** R38 (bypasses NAR_MANSUR to Abu Mas'ud al-Badri), R39 (bypasses NAR_MANSUR to Abu Mas'ud al-Badri), R40 (bypasses NAR_MANSUR to Abu Mas'ud al-Badri), R41 (bypasses NAR_MANSUR to Rib'i ibn Hirash al-'Absi), R71 (bypasses NAR_MANSUR to Abu Mas'ud al-Badri)
- **Declared Dive Routes:** R38, R39, R40, R71
- **Skipped `text_stub` Routes (Kept in Tree, Excluded from Wording Math):** R13, R14, R22, R26, R36, R76
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Mansur ibn al-Mu'tamir al-Sulami (d. 132 AH, 11 direct students): ICMA can test circulation back to Mansur ibn al-Mu'tamir al-Sulami's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Mansur ibn al-Mu'tamir al-Sulami back to the Prophet ﷺ.
- **Wording Correlation (Cleaned Tokens, 43 routes):** Intra-branch = `0.779` vs. Cross-branch = `0.71`
- **Wording Correlation (Bigrams):** Intra-branch = `0.611` vs. Cross-branch = `0.52`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.408` vs. Cross-branch = `0.35`
- **For Comparison, All 52 Routes:** 176 nodes, 1 Companion branches, CL: Mansur ibn al-Mu'tamir al-Sulami (منصور بن المعتمر السلمي, d. 132 AH, 13 direct students), intra-branch `0.779`, cross-branch `0.722`

### Hudhayfa routes alone (summary)

## Automated Chain & ICMA Summary: If You Feel No Shame, Do What You Wish
- **Sample Scope:** `preliminary_partial` (Routes entered from primary books. They are not independent chains: many share the same students, some later repeats were traced and left out, and Musnad al-Ruyani, al-Shashi and Ibn al-A'rabi were not searched.)
- **Routes Analyzed:** 13 | **Unique Nodes:** 42 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 2 route(s) (rejected / single_strand: R47, R86)
- **Dual-Lens Taxonomy (Classical):** corroborative_only: 13
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 12, single_strand: 1
- **Common Link (CL):** Rib'i ibn Hirash al-'Absi (ربعي بن حراش العبسي, d. 100 AH, 3 direct students)
- **Partial Common Links (PCLs):** Abu Malik al-Ashja'i (Sa'd ibn Tariq) (4 students), al-Hasan ibn 'Ubayd Allah al-Nakha'i (2 students), al-Fudayl ibn 'Iyad (2 students), 'Abd al-Wahid ibn Ziyad al-'Abdi (2 students), 'Ali ibn al-'Abbas al-Maqani'i (2 students)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Rib'i ibn Hirash al-'Absi (d. 100 AH, 3 direct students): ICMA can test circulation back to Rib'i ibn Hirash al-'Absi's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Rib'i ibn Hirash al-'Absi back to the Prophet ﷺ.
- **Wording Correlation (Cleaned Tokens, 13 routes):** Intra-branch = `0.444` vs. Cross-branch = `0.378`
- **Wording Correlation (Bigrams):** Intra-branch = `0.225` vs. Cross-branch = `0.111`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.249` vs. Cross-branch = `0.097`
- **For Comparison, All 15 Routes:** 176 nodes, 1 Companion branches, CL: Rib'i ibn Hirash al-'Absi (ربعي بن حراش العبسي, d. 100 AH, 4 direct students), intra-branch `0.438`, cross-branch `0.326`
