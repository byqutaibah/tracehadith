# ICMA Analysis & Scholarly Notes: `innama-al-amal-bi-l-niyyat` (Folio 02)

- **Sample Completeness Tag:** [Exhaustive Multi-Corpus Bundle] (`exhaustive_bundle`). Total of **167 documented routes** (`R1` to `R170`, preserving legacy unused IDs `R95`, `R146`, `R152`) across **63 collections** and **322 narrators** (excluding the Prophet ﷺ, `323` including `PROPHET`), covering all `24` core Hadith collection books plus `'Ilal` sweeps (`1350`, `9082`, `9771`).
- **Dual-Lens Counted vs. Set-Aside Split:** **123 counted routes** (`109` `standalone_valid`, `14` `corroborative_only`) across **49 collections** and **21 direct student branches** of Yahya ibn Sa'id al-Ansari (`203` unique nodes). **44 set-aside routes** (`34` `rejected`, `10` `needs_verification`) are drawn transparently and excluded from all counted proof and CL/PCL metrics.
- **Unretrieved Secondary Lead & API Status:** `CAND-B8` (*al-Tuyuriyyat* `#897`) was NOT assigned a route ID because the primary page was not retrieved (`[API timeout / pending Layer 2]`). Of the 30 original `text_stub` entries, 11 were live-verified in Batch 1A and 19 across 9 pages not yet retrieved remain tagged pending Turath API availability.
- **Updated:** 2026-12-26 (Stage 2 upgrade to Layer 2 Verified + Comprehensive; `04-verification-log.md` updated).

## 1. Companion Census Evidence
- **Mapped authentic Companions:** 1 of 1 (`COMP_UMAR`, `'Umar ibn al-Khattab`, d. 23 AH), sole authentic Companion for this specific wording (`صحيح`, **123 counted routes**). Al-Bazzar states the same on the page of `R41` (`book_id: 12981, page_id: 341`): `ولا نعلم يروى هذا الكلام إلا عن عمر بن الخطاب، عن النبي ﷺ بهذا الإسناد`.
- **Rejected attributions drawn in the tree (`mapped_companions`, tier `rejected`, never counted; `mapped_count` and `audited_sahih_hasan_total` stay 1):**
  - Abu Sa'id al-Khudri (`COMP_ABU_SAID`): `R132` to `R135`, plus new `R165` (`Ibrahim ibn 'Atiq` <- `'Abd al-Majid`, `12993:14`).
  - Anas ibn Malik (`COMP_ANAS`): `R136` (`Tarikh Dimashq` 7/219).
  - Hazzal ibn Yazid al-Aslami (`COMP_HAZZAL`): `R137` (`Tarikh Naysabur`, via `NAR_KUDAYMI`).
  - **Abu Hurayrah (`COMP_ABU_HURAYRAH`, NEW 5th attested Companion):** **`R167`** (*Lisan al-Mizan* `36357:3706`, 7/128, `#6766`), cited by Ibn Hajar under disavowed reports (`وأورد له مناكير`). Supersedes the prior claim that no connected Abu Hurayrah chain with this wording existed.
- **Remaining Unretrieved Attribution (`1` entry in `remaining_companions`):**
  - `'Ali ibn Abi Talib` (علي بن أبي طالب): tier `rejected`. No connected verbatim chain retrieved in primary editions consulted (*al-Talkhis al-Habir* `1/216` to `219` remains pending API availability).
- **Meaning-level parallels only:** Ibn Mandah's *al-Mustakhraj* lists 12+ Companions narrating general sayings on intention (`في مطلق النية`), not `'Umar`'s verbatim wording.

## 2. Deterministic ICMA Metrics (automated chain analysis, 2026-12-26)
- **Common Link Node:** `NAR_YAHYA_ANSARI` (Yahya ibn Sa'id al-Ansari, d. 144 AH, **21 counted direct student branches**).
- **Totals:** `167` routes in `63` collections, `322` narrators excluding Prophet ﷺ (`323` total nodes). Counted: `123` routes in `49` collections (`203` unique nodes). Set aside: `44` routes. Open `needs_primary_verification`: `40` routes (including `10` `needs_verification` routes and legacy bibliographic notes).
- **Dual-Lens Breakdown (All 167 Routes):**
  - `classical_route_status`: `standalone_valid` (`109`), `corroborative_only` (`14`), `rejected` (`34`), `needs_verification` (`10`).
  - `icma_route_role`: `independent_branch` (`87`), `text_stub` (`33`), `excluded_anachronism` (`31`), `single_strand` (`15`), `dive` (`1`: `R164`).
  - Zero legacy `"status"` fields and zero `"suspect"` values remain.
- **Wording Correlation (`--routes counted`, `92` routes with wording; `31` `text_stub` skipped):**
  - Cleaned Tokens: Intra-branch **`0.682`** vs. Cross-branch **`0.634`**
  - Bigrams: Intra-branch **`0.499`** vs. Cross-branch **`0.445`**
  - Distinctive Phrases: Intra-branch **`0.358`** vs. Cross-branch **`0.303`**
  - For comparison across **all 167 routes** (`122` routes in wording math after filling `11` printed openings on 2026-12-28; `33` `text_stub` skipped, `R117` included as `rejected` / `excluded_anachronism`): `323` nodes, `5` Companion branches, `CL: No Single CL (Multi-Companion Dispersion)`, Cleaned Tokens **`0.591`** intra-branch vs. **`0.418`** cross-branch, Bigrams **`0.414`** vs. **`0.255`**, Distinctive Phrases **`0.314`** vs. **`0.17`**. (Before filling `R117`: `0.599` / `0.419`.)
  - **Cross-set note (151-route archive baseline, 2026-12-27):** When those same `11` opening wordings (`R88`, `R90` to `R94`, `R115`, `R117`, `R150`, `R153`, `R154`) were filled on the earlier 151-route bundle without dual-lens `text_stub` filtering, cleaned-token Jaccard across `107` counted routes dropped to `0.624` / `0.557` (Bigrams `0.45` / `0.387`, Distinctive Phrases `0.361` / `0.29`; all 151 routes: `0.535` / `0.408`), versus `0.678` / `0.636` on `98` full-wording routes. Because Trace Hadith tags `R88`, `R90` to `R94`, `R115`, `R150`, `R153`, and `R154` as `text_stub`, they stay visible in the data and tree without dragging down the counted `92`-route wording correlation (`0.682` / `0.634`).
- **Previous figures (baseline history):**
  - 2026-12-26, Audit 2 (`167` routes, before filling `11` opening wordings): counted `92` routes `0.682` / `0.634`; all `167` routes `0.599` / `0.419`.
  - 2026-12-21, before extension: 18 routes, 8 students, 10 collections, 35 narrators; 0.617 / 0.579.
  - 2026-12-24, Layer 2 `preliminary_partial`: 151 routes (130 counted, 21 excluded), 25 students, 62 collections (51 counted), 305 narrators; 0.73 / 0.692 (punctuation stripped).
- **Structural Horizon:** Single Common Link at Yahya ibn Sa'id al-Ansari (d. 144 AH, Madinah): *terminus ante quem* proving wide second-century circulation across `21` counted student branches, while remaining structurally silent above Yahya.

### Student Branches of Yahya (21 Counted)
| Student | ID | d. AH | Routes | Route IDs |
| :--- | :--- | ---: | ---: | :--- |
| Malik ibn Anas | `NAR_MALIK` | 179 | 23 | R4, R5, R6, R28, R29, R33, R46, R47, R48, R53, R54, R55, R73, R78, R90, R106, R115, R126, R127, R148, R158, R159, R160 |
| Hammad ibn Zayd | `NAR_HAMMAD_ZAYD` | 179 | 16 | R9, R10, R11, R20, R27, R31, R38, R41, R57, R72, R121, R122, R123, R124, R150, R156 |
| Yazid ibn Harun | `NAR_YAZID_HARUN` | 206 | 16 | R14, R15, R16, R24, R42, R44, R80, R81, R85, R111, R113, R125, R128, R129, R149, R151 |
| Sufyan ibn 'Uyaynah | `NAR_SUFYAN_UYAYNAH` | 198 | 10 | R1, R2, R3, R26, R40, R49, R86, R94, R109, R130 |
| Sufyan al-Thawri | `NAR_SUFYAN_THAWRI` | 161 | 9 | R7, R8, R35, R36, R56, R76, R77, R120, R154 |
| 'Abd al-Wahhab al-Thaqafi | `NAR_ABD_WAHHAB_THAQAF` | 194 | 8 | R12, R13, R21, R39, R43, R67, R75, R82 |
| 'Abdullah ibn al-Mubarak | `NAR_IBN_MUBARAK` | 181 | 8 | R17, R25, R30, R34, R60, R63, R64, R155 |
| al-Layth ibn Sa'd al-Fahmi | `NAR_LAYTH` | 175 | 8 | R19, R37, R58, R70, R71, R104, R107, R119 |
| Ja'far ibn 'Awn al-Makhzumi | `NAR_JAFAR_AWN` | 206 | 5 | R45, R83, R84, R110, R131 |
| Sulayman ibn Hayyan (Abu Khalid al-Ahmar) | `NAR_ABU_KHALID_AHMAR` | 190 | 3 | R18, R22, R157 |
| 'Abd al-Rahman ibn 'Amr al-Awza'i | `NAR_AWZAI` | 157 | 3 | R88, R108, R147 |
| 'Amr ibn al-Harith al-Misri | `NAR_AMR_HARITH_MISRI` | 148 | 2 | R69, R105 |
| Sulayman ibn Bilal al-Madani | `NAR_SULAYMAN_BILAL` | 177 | 2 | R79, R153 |
| Yahya ibn Ayyub al-Ghafiqi | `NAR_YAHYA_AYYUB_MISRI` | 168 | 2 | R66, R68 |
| Zuhayr ibn Mu'awiyah al-Ju'fi | `NAR_ZUHAYR_MUAWIYAH` | 173 | 2 | R65, R112 |
| 'Amr ibn Abi Qays al-Razi | `NAR_AMR_ABI_QAYS` | unrecorded | 1 | R91 |
| Hafs ibn Ghiyath al-Nakha'i | `NAR_HAFS_GHIYATH` | 194 | 1 | R23 |
| 'Isa ibn Yunus al-Sabi'i | `NAR_ISA_YUNUS` | 187 | 1 | R52 |
| Khalid ibn 'Abd Allah al-Tahhan | `NAR_KHALID_TAHHAN` | 182 | 1 | R87 |
| 'Umar ibn 'Ali al-Muqaddami | `NAR_UMAR_ALI_MUQADDAMI` | 190 | 1 | R50 |
| Zuhayr ibn Muhammad al-Tamimi | `NAR_ZUHAYR_MUHAMMAD_TAMIMI` | 162 | 1 | R32 |

*(Excluded-only transmitters beneath Yahya not counted in the 21 branches: `NAR_ANAS_IYAD` `R116`, `NAR_IBN_JURAYJ` `R97, R100`, `NAR_IBRAHIM_ADHAM` `R96, R99`, `NAR_ISMAIL_AYYASH` `R93`, `NAR_MUH_MAYMUN_ASADI` `R168`, `NAR_QASIM_MAN` `R62`, `NAR_SHARQI_QUTAMI` `R145`, `NAR_SHUBAH` `R141 to R144, R169, R170`, `NAR_UMAR_HARUN_BALKHI` `R166`, `NAR_YAHYA_QATTAN` `R51, R114, R117`.)*

### Set-Aside Routes (44 Total: Drawn, Never Counted)
| Route | Collection | Companion | Yahya | Classical Status | ICMA Role | Key Basis |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R51 | Sahih Ibn Hibban | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: Ibn Hibban's teacher is printed al-Qabbani, most likely a misprint for al-Qibabi of Naysabur, without an early source confirming the correction [Needs Primary Verificati |
| R59 | Sharh Mushkil al-Athar of al-Tahawi | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Rejected chain: Ibn Abi Maryam the grandson ('Abd Allah ibn Muhammad) is accused by Ibn 'Adi (al-Kamil #1090) of transmitting false reports (بالبواطيل) specifically from al-Firyabi, who is his exact t |
| R61 | al-Mu'jam al-Awsat of al-Tabarani | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Rejected chain: Ahmad ibn Muhammad ibn Yahya ibn Hamzah has rejected reports (له مناكير, Mizan #593), accepted prompting in old age (تلقين, Lisan 1/295), and is quoted by Abu Hatim as denying he heard |
| R62 | al-Mu'jam al-Awsat of al-Tabarani | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: Ibn Hazm calls Ishaq ibn Juti unknown, and Ibn Hajar suggested he is al-Tabari (whose Hadith is rejected), while al-Mizzi separates them [Needs Primary Verification]. |
| R74 | 'Awali Malik of Abu Ahmad al-Hakim | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It rests on Muhammad ibn Ibrahim al-Tayalisi, whom al-Daraqutni called abandoned (متروك) and a charlatan who fabricates (دجال يضع الحديث |
| R89 | Fawa'id Tammam | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Rejected chain: identical defective upper family line as R61 through Ahmad ibn Muhammad ibn Yahya ibn Hamzah (Mizan #593: له مناكير; Lisan 1/295: prompting in old age and denied hearing from his fathe |
| R92 | Mu'jam al-Shuyukh of Ibn Jumay' | `COMP_UMAR` | yes | `needs_verification` | `text_stub` | Requires primary verification: Ibn Jumay''s teacher is printed only as Muhammad ibn 'Abd Allah Abu Bakr in Fustat, with no confirmed biography [Needs Primary Verification]. |
| R93 | Mu'jam al-Shuyukh of Ibn Jumay' | `COMP_UMAR` | yes | `needs_verification` | `text_stub` | Requires primary verification: shares the unidentified teacher of R92, and Isma'il ibn 'Ayyash is confused when narrating from non-Syrians, including Yahya ibn Sa'id per 'Amr ibn 'Ali [Needs Primary V |
| R96 | Musnad Ibrahim ibn Adham of Ibn Mandah | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It passes through Qatan ibn Salih al-Dimashqi, whom al-Azdi called a liar (كذاب, 1692:1742, 36357:3390) and Ibn Hajar cited as one of th |
| R97 | Musnad Ibrahim ibn Adham of Ibn Mandah | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It passes through Qatan ibn Salih al-Dimashqi, whom al-Azdi called a liar (كذاب, 1692:1742, 36357:3390) and Ibn Hajar cited as one of th |
| R98 | Musnad Ibrahim ibn Adham of Ibn Mandah | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It passes through Qatan ibn Salih al-Dimashqi, whom al-Azdi called a liar (كذاب, 1692:1742, 36357:3390) and Ibn Hajar cited as one of th |
| R99 | Hilyat al-Awliya' of Abu Nu'aym | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It passes through Qatan ibn Salih (al-Azdi: كذاب, 1692:1742), Ahmad ibn Muhammad ibn Yasin al-Harawi (al-Daraqutni: متروك and شر من أبي  |
| R100 | Hilyat al-Awliya' of Abu Nu'aym | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. It passes through Qatan ibn Salih (al-Azdi: كذاب, 1692:1742), Ahmad ibn Muhammad ibn Yasin al-Harawi (al-Daraqutni: متروك and شر من أبي  |
| R101 | Min Hadith Malik of Ibn Sakhr al-Azdi | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: Ibn Sakhr's teacher is printed Muhammad ibn 'Amr and remains unidentified (candidate Ibn Zunbur al-Warraq is very weak, not transferred here) [Needs Primary Verification |
| R102 | Min Hadith Malik of Ibn Sakhr al-Azdi | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: joined to R101 through the same unidentified teacher Muhammad ibn 'Amr [Needs Primary Verification]. |
| R103 | Min Hadith Malik of Ibn Sakhr al-Azdi | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: joined to R101 through the same unidentified teacher Muhammad ibn 'Amr [Needs Primary Verification]. |
| R114 | Fawa'id of al-Bahiri, part 7 | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: Ahmad ibn Muhammad al-Balkhi is likely Abu Bakr al-Dhahabi of Naysabur (criticized in Mizan #540 for conduct and strange material), though the page does not state his ni |
| R116 | Amali of al-Batarqani | `COMP_UMAR` | yes | `needs_verification` | `single_strand` | Requires primary verification: no biography was found for Muhammad ibn Ahmad al-Bayyi' across ten biographical works [Needs Primary Verification]. |
| R117 | Tarikh Baghdad of al-Khatib | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Rejected chain: Abu al-'Ala' al-Wasiti is weak (Mizan #7971), and al-Khatib al-Baghdadi inspected altered hearing notes among his manuscripts (محكوك بالسكين أو مصلح بالقلم, Tarikh Baghdad). Two links  |
| R118 | Tarikh Baghdad of al-Khatib | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Rejected chain: Abu Bakr al-Mufid is accused (متهم, Mizan #7158; al-Barqani: ليس بحجة; al-Khatib: روى مناكير وعن مشايخ مجهولين) and alone relates from al-Saqati, whom al-Khatib calls unknown (مجهول, T |
| R132 | Hilyat al-Awliya' of Abu Nu'aym | `COMP_ABU_SAID` | no | `rejected` | `excluded_anachronism` | False attribution to Abu Sa'id al-Khudri: an error in Malik's chain, which is sound only from Yahya ibn Sa'id to 'Umar. |
| R133 | Musnad al-Shihab of al-Quda'i | `COMP_ABU_SAID` | no | `rejected` | `excluded_anachronism` | False attribution to Abu Sa'id al-Khudri: an error in Malik's chain, which is sound only from Yahya ibn Sa'id to 'Umar. |
| R134 | al-Irshad of al-Khalili | `COMP_ABU_SAID` | no | `rejected` | `excluded_anachronism` | False attribution to Abu Sa'id al-Khudri: an error in Malik's chain, which is sound only from Yahya ibn Sa'id to 'Umar. |
| R135 | A'lam al-Hadith of al-Khattabi | `COMP_ABU_SAID` | no | `rejected` | `excluded_anachronism` | False attribution to Abu Sa'id al-Khudri: an error in Malik's chain, which is sound only from Yahya ibn Sa'id to 'Umar. |
| R136 | Tarikh Dimashq of Ibn 'Asakir | `COMP_ANAS` | yes | `rejected` | `excluded_anachronism` | Very strange attribution to Anas ibn Malik; the preserved version is from 'Umar. |
| R137 | Tarikh Naysabur of al-Hakim | `COMP_HAZZAL` | no | `rejected` | `excluded_anachronism` | Attribution to Hazzal through a man accused of forging, strongly rejected. |
| R138 | al-Kamil of Ibn 'Adi | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: Muhammad ibn 'Amr stands in the place of Yahya ibn Sa'id. |
| R139 | al-Thiqat of Ibn Hibban | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: Muhammad ibn 'Amr stands in the place of Yahya ibn Sa'id. |
| R140 | al-Irshad of al-Khalili | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: Muhammad ibn 'Amr stands in the place of Yahya ibn Sa'id. |
| R141 | al-Majruhin of Ibn Hibban | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | From a man who forged chains through his father and grandfather. |
| R142 | Amali of Ibn Bishran | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Shu'bah stands by error in the place of Zuhayr ibn Mu'awiyah. |
| R143 | Juz' of al-Ni'ali | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Shu'bah stands by error in the place of Zuhayr ibn Mu'awiyah. |
| R144 | Tarikh Baghdad of al-Khatib | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | Shu'bah stands by error in the place of Zuhayr ibn Mu'awiyah. |
| R145 | Tarikh Dimashq of Ibn 'Asakir | `COMP_UMAR` | yes | `rejected` | `excluded_anachronism` | No route-wide critic ruling on this chain as a whole was found. Ibn 'Asakir notes Ibn Kurnayb was called a liar who fabricated (كان كذابا يدعي ما لم يسمع ويضع الحديث, 71:18776); on Muhammad ibn Ziyad  |
| R161 | al-'Ilal of al-Daraqutni | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: Sahl ibn Suqayr swapped Yahya ibn Sa'id for Muhammad ibn 'Amr ibn 'Alqamah upon al-Darawardi (ووهم على هؤلاء الثلاثة فيه). |
| R162 | al-'Ilal of al-Daraqutni | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: second branch of Sahl ibn Suqayr's triple error replacing Yahya ibn Sa'id with Muhammad ibn 'Amr ibn 'Alqamah upon Sufyan ibn 'Uyaynah. |
| R163 | al-'Ilal of al-Daraqutni | `COMP_UMAR` | no | `rejected` | `excluded_anachronism` | Wrong stem: third branch of Sahl ibn Suqayr's triple error replacing Yahya ibn Sa'id with Muhammad ibn 'Amr ibn 'Alqamah upon Anas ibn 'Iyad. |
| R164 | al-'Ilal of al-Daraqutni | `COMP_UMAR` | no | `rejected` | `dive` | Erroneous bypass around Yahya ibn Sa'id directly to Muhammad ibn Ibrahim through Hajjaj ibn Artah (heavy tadlis and frequent error) and unbiographied Zayd ibn Bakr ibn Khunays. |
| R165 | al-Irshad of al-Khalili | `COMP_ABU_SAID` | no | `rejected` | `excluded_anachronism` | False attribution to Abu Sa'id al-Khudri: second student (Ibrahim ibn Muhammad ibn Marwan al-'Atiq, d. 263 AH, impugned per al-Daraqutni) on 'Abd al-Majid ibn Abi Rawwad's error route. |
| R166 | al-Irshad of al-Khalili | `truncated` | yes | `rejected` | `single_strand` | Transmitted through 'Umar ibn Harun al-Balkhi (d. 194 AH), graded abandoned (متروك وكان حافظا) by Ibn Hajar (Taqrib #4979). Upper stem above Yahya truncated in source. |
| R167 | Lisan al-Mizan of Ibn Hajar | `COMP_ABU_HURAYRAH` | no | `rejected` | `single_strand` | Disavowed (منكر) Abu Hurayrah chain cited by Ibn Hajar under (وأورد له مناكير) for al-Khasib al-Razi; also passes through Layth ibn Abi Sulaym (severe undifferentiated confusion, فترك) and Sharik ibn  |
| R168 | al-Thiqat of Ibn Hibban | `truncated` | yes | `needs_verification` | `single_strand` | Sole listing in Ibn Hibban's al-Thiqat does not remove obscurity (جهالة) for Muhammad ibn Maymun al-Asadi, and Ibn 'Adi notes unpreserved reports for Mansur ibn Abi Nuwayrah. Upper stem truncated [Nee |
| R169 | Tarikh Baghdad of al-Khatib | `truncated` | yes | `rejected` | `excluded_anachronism` | Anonymous (وقيل) follow-up to R144 putting Shu'bah by error in place of Zuhayr ibn Mu'awiyah (وهو غلط, al-Khatib). Transmitter confirmed as NAR_KUDAYMI (d. 286 AH, accused of fabrication). |
| R170 | Tarikh Baghdad of al-Khatib | `truncated` | yes | `rejected` | `excluded_anachronism` | Anonymous (وقيل) follow-up to R144 putting Shu'bah by error in place of Zuhayr ibn Mu'awiyah (وهو غلط, al-Khatib). Candidate identity for al-Ziyadi in Tarikh al-Islam #141 needs primary confirmation. |

### Cross-Collection Parallels & Scope Notes
- `R155` to `R159` (*al-Sunan al-Kubra* of al-Nasa'i `8361`) and `R160` (*al-Sughra* `#3437` path 2) are authentic cross-collection parallels to `R17`, `R27`, `R18`, `R29`, and `R28`; they are flagged explicitly so no reader double-counts them as independent witnesses above al-Nasa'i.
- `R161` to `R163` document `Sahl ibn Suqayr`'s triple swap of `Yahya ibn Sa'id` for `Muhammad ibn 'Amr ibn 'Alqamah` (`'Ilal al-Daraqutni #213`).
- `R164` (`Zayd ibn Bakr ibn Khunays` <- `Hajjaj ibn Artah`) is classified `rejected` + `dive` because it bypasses `Yahya ibn Sa'id` directly to `Muhammad ibn Ibrahim`.
- `R165` adds `Ibrahim ibn Muhammad ibn Marwan al-'Atiq` (d. 263 AH, impugned per al-Daraqutni) on the Abu Sa'id error route.
- `R166` (`'Amir ibn Khidash` <- `'Umar ibn Harun al-Balkhi`, `متروك`), `R169` (`NAR_KUDAYMI`), and `R170` (`Ja'far ibn Muhammad al-Ziyadi`) are rejected biographical citations / `وقيل` follow-ups; `R168` (*al-Thiqat* `7/436`) stays `needs_verification` due to the *al-Thiqat* caveat.
- `CAND-B8` (*al-Tuyuriyyat* `#897`) remains an unretrieved secondary lead (no `R` ID assigned).

### Analyzer Output (automated chain analysis, 2026-12-26)
````text
## Automated Chain & ICMA Summary: Actions Are Only by Intentions
- **Sample Scope:** `exhaustive_bundle` (Exhaustive multi-corpus bundle of 167 routes (R1 to R170, legacy unused IDs R95, R146, R152) across 63 collections and 322 narrators (excluding the Prophet ﷺ), incorporating a full sweep of all 24 core Hadith collections and three 'Ilal and Sunan works (Ibn Abi Hatim's 'Ilal, al-Daraqutni's 'Ilal, and Sunan al-Daraqutni). Under the dual-lens taxonomy, 123 routes are counted (109 standalone_valid, 14 corroborative_only) across 49 collections and 21 student branches of Yahya ibn Sa'id al-Ansari; 44 routes are set aside from all counted figures (34 rejected, 10 needs_verification). Among counted routes, 92 print a full wording and 31 are text_stub shorthands skipped in wording math. Cross-collection parallels (R155 to R160 vs. R17, R18, R27, R28, R29) and exact repeats inside counted routes (R49, R109, R130, R110, R111, R128, R127, R151) are disclosed explicitly so no parallel is double-counted as independent support. One unretrieved secondary lead (CAND-B8, al-Tuyuriyyat #897) and 19 text_stub entries across 9 pages not yet retrieved remain tagged pending Turath API availability.)
- **Routes Analyzed:** 123 | **Unique Nodes:** 203 | **Direct Companion Branches:** 1 (1 branched, 0 single-strand)
- **Set Aside, Excluded from Counted Figures:** 44 route(s) (needs_verification / single_strand: R51, R62, R101, R102, R103, R114, R116, R168; needs_verification / text_stub: R92, R93; rejected / dive: R164; rejected / excluded_anachronism: R59, R61, R74, R89, R96, R97, R98, R99, R100, R117, R118, R132, R133, R134, R135, R136, R137, R138, R139, R140, R141, R142, R143, R144, R145, R161, R162, R163, R165, R169, R170; rejected / single_strand: R166, R167)
- **Dual-Lens Taxonomy (Classical):** standalone_valid: 109, corroborative_only: 14
- **Dual-Lens Taxonomy (ICMA):** independent_branch: 87, single_strand: 5, text_stub: 31
- **Common Link (CL):** Yahya ibn Sa'id al-Ansari (يحيى بن سعيد الأنصاري, d. 144 AH, 21 direct students)
- **Partial Common Links (PCLs):** Malik ibn Anas (6 students), Yazid ibn Harun (10 students), Hammad ibn Zayd (9 students), 'Abdullah ibn Maslamah al-Qa'nabi (6 students), 'Abd Allah ibn Wahb (5 students), Sufyan ibn 'Uyaynah (4 students), Sufyan al-Thawri (2 students), 'Abd al-Wahhab al-Thaqafi (6 students), 'Abdullah ibn al-Mubarak (6 students), al-Layth ibn Sa'd al-Fahmi (4 students), Muhammad ibn Kathir al-'Abdi (5 students), Ja'far ibn 'Awn al-Makhzumi (4 students), Muhammad ibn Rumh al-Tujibi (3 students), al-Harith ibn Abi Usamah (3 students), al-Rabi' ibn Sulayman al-Muradi (2 students), 'Abd al-Rahman ibn 'Amr al-Awza'i (2 students), Abu al-Rabi' al-'Ataki al-Zahrani (2 students), Bishr ibn Musa al-Asadi (2 students), Sulayman ibn Harb al-Azdi (2 students), Ahmad ibn 'Abd Allah ibn Yunus al-Yarbu'i (2 students), Muhammad ibn 'Abd al-Wahhab al-Farra' (2 students), Ibrahim ibn 'Abd Allah al-Sa'di (2 students), Ahmad ibn Abi al-Hawari al-Dimashqi (2 students), Abu Muslim Ibrahim ibn 'Abd Allah al-Kajji (2 students)
- **Skipped `text_stub` Routes (Kept in Tree, Excluded from Wording Math):** R115, R148, R150, R153, R154, R156, R159, R160, R19, R20, R21, R22, R23, R24, R25, R26, R27, R28, R49, R54, R55, R56, R57, R58, R60, R86, R87, R88, R90, R91, R94
- **Combined Chains (تحويل: ح):** R17 (2 duplicate merged pair(s) deduplicated)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Yahya ibn Sa'id al-Ansari (d. 144 AH, 21 direct students): ICMA can test circulation back to Yahya ibn Sa'id al-Ansari's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Yahya ibn Sa'id al-Ansari back to the Prophet ﷺ.
- **Wording Correlation (Cleaned Tokens, 92 routes):** Intra-branch = `0.682` vs. Cross-branch = `0.634`
- **Wording Correlation (Bigrams):** Intra-branch = `0.499` vs. Cross-branch = `0.445`
- **Wording Correlation (Distinctive Phrases):** Intra-branch = `0.358` vs. Cross-branch = `0.303`
- **For Comparison, All 167 Routes:** 323 nodes, 5 Companion branches, CL: No Single CL (Multi-Companion Dispersion), intra-branch `0.591`, cross-branch `0.418`

### Chronology & Continuity Warnings
- [TIGHT CONTEMPORANEITY] R1: 'Umar ibn al-Khattab (d. 23 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=12 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R2: 'Umar ibn al-Khattab (d. 23 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=12 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TIGHT CONTEMPORANEITY] R3: 'Umar ibn al-Khattab (d. 23 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=12 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
- [TADLIS CHECK] R3: Sufyan ibn 'Uyaynah uses non-explicit 'عن' phrasing ('عن') from Yahya ibn Sa'id al-Ansari; check for explicit audition (تصريح بالسماع).
- [TIGHT CONTEMPORANEITY] R4: 'Umar ibn al-Khattab (d. 23 AH) and teacher Prophet Muhammad ﷺ (d. 11 AH) have abs(gap)=12 <= 15 yrs with birth_ah absent; verify direct hearing (السماع) and birth dates.
````

## 3. Scholarly Critiques, Hidden Defects (`علم العلل`) & Key Items
- **Consensus Classification:** Authentic single-strand report (`صحيح غريب / فرد مطلق`) across its first three links (`'Umar` <- `'Alqamah` <- `Muhammad ibn Ibrahim` <- `Yahya ibn Sa'id al-Ansari`), then widely transmitted (`مشهور`) from Yahya ibn Sa'id (`Jami' al-Tirmidhi` `#1647`, `book_id: 1435, page_id: 2862`; *Sharh Sahih Muslim* inside `1727, page_id: 4862`; *Fath al-Bari* `1673, page_id: 497`).
- **Student Counts From Yahya:** al-Nawawi reports 200+, al-Naqqash 250, Ibn Mandah 300+, Abu Isma'il al-Harawi 700; Ibn Hajar pushes back critically (*Fath al-Bari* 1/11, *al-Talkhis* `123608, page_id: 237`), reporting he could not reach 70/100 verified routes across 3,000+ booklets.
- **Rejected Attribution Errors (`علم العلل`):** Sahl ibn Suqayr and al-Rabi' ibn Ziyad attributed it to Muhammad ibn 'Amr ibn 'Alqamah instead of Yahya ibn Sa'id (*'Ilal al-Daraqutni* `9082`, Vol. 2, pp. 191 to 194, `#213`, `page_id: 494` to `496`); Zayd ibn Bakr ibn Khunaysh attributed it to Hajjaj ibn Artah (`2/193`).
- **Muslim's follow up chains (R19 to R26):** one composite isnad with eight student paths, read in book `711`, `page_id: 5880` (Turkish edition 6/48). The registry edition (`1727`, `page_id: 4862`) prints only R6. Muslim gives no wording for them (`بإسناد مالك ومعنى حديثه`).
- **al-Nasa'i #75 (R17, R27, R28):** three paths on one page; the wording is Ibn al-Mubarak's (`واللفظ له`), so R27 and R28 have no matn in the JSON.
- **al-Sunan al-Kubra #11804 (R30):** al-Mizzi closes his entry (`11385`, `page_id: 15281`) with `حديث سويد بن نصر ليس في الرواية ولم يذكره أبو القاسم`. The basis of the printed text is not established.
- **Zuhayr ibn Muhammad al-Tamimi (R32):** disputed; critics fault the reports of the people of al-Sham from him, and al-Bukhari accepts those of the people of Basrah. Al-Tayalisi is of Basrah. Applying that to R32 is this folio's reading. R32 is also paired with R31 under one text, so it adds a branch but no separate wording.
- **Muhammad ibn al-Hasan al-Shaybani (R33):** disputed in Hadith; al-Dhahabi calls him strong in Malik (`1692`, `page_id: 1864`). He has no *Taqrib* entry; the `saduq` badge follows 'Ali ibn al-Madini's `صدوق` (`736`, `page_id: 848` to `860`) and needs editorial review.
- **Result clause variant:** `فهجرته إلى ما هاجر إليه` for the first clause in R3, R35, R36 and R40. R3 and R40 are Ibn 'Uyaynah's branch, so the same clause in the report of Waki' from an unnamed Sufyan (R35, R36) is one more reason to keep his identity open, although the verb there is `يتزوجها` and not Ibn 'Uyaynah's `ينكحها`.
- **Collision Disambiguations Caught in Rijal Lookup:** `'Umar ibn al-Khattab` disambiguated from `#4887` (al-Rasibi) to `#4888`; `Yahya ibn Sa'id al-Ansari` disambiguated from `#7558` (al-'Attar al-Shami) to `#7559`; al-Harith ibn Miskin (R28) from al-Harith ibn Abi Usamah (R42); Muhammad ibn Rumh from Muhammad ibn Ribh al-Bazzaz; Ibn al-Muqri' of Makkah (R40) from Ibn al-Muqri' of Isfahan.
- **Earlier bonus list:** the four routes listed here before the extension under provisional numbers R19 to R22 are superseded. Al-Tayalisi `#37` is now R31 and R32, and Ibn Majah `#4227` via al-Layth is now R37. The two Ibn Hibban chains (`537`, `page_id: 4170` and `4873`) are now R51 and R52.
- **Mustakhraj Abi 'Awanah #7438 to #7440 (R43 to R49):** seven chains on two pages of book `21618`. #7438 prints one text for R43 to R45; the first chain breaks off at the ح, so the wording may belong to the second. #7439 prints one text for R46 to R48 (`حديثهم واحد`). #7440 (R49) prints `مثله`.
- **R49 against R2:** same path up to al-Humaydi. It is a later witness to R2, not an independent route from Ibn 'Uyaynah. The two links above Yahya are printed only as `بإسناده`.
- **'Umar ibn 'Ali al-Muqaddami (R50):** severe tadlis (*Taqrib* `#4952`; Ibn Sa'd in *Tahdhib al-Kamal* `3722`, `page_id: 11121`). His printed `حدثنا` lowers the concern but does not remove it. The identification rests on teacher, city and layer.
- **al-Qabbani or al-Qibabi (R51):** printed `القباني` in `537`, `page_id: 4170`; most likely `القبابي`, 'Ali ibn Muhammad ibn al-'Ala' al-Naysaburi, d. 314 AH (al-Ikmal `843`, `page_id: 3065`; al-Ansab `1656`, `page_id: 3560`). The earlier guess in this file, al-Husayn ibn Muhammad ibn Ziyad al-Qabbani (d. 289 AH), is withdrawn: the name does not fit.
- **R52:** the father of 'Umar ibn Sa'id al-Manbiji is identified by Ibn al-'Adim (`1160`, `page_id: 5457`), who narrates this Hadith through him. The tag in `01-routes-evidence.md` is closed; his reliability stays undetermined.
- **Sharh Mushkil al-Athar #5107 to #5114 (R53 to R60):** eight chains on `22547`, `page_id: 5308`, with one full text (R53). R54 to R60 print `مثله`, so they have no matn in the JSON. The same paths of R53 and R57 in Sharh Ma'ani al-Athar are not counted again.
- **R59:** Ibn 'Adi on 'Abd Allah ibn Muhammad ibn Sa'id ibn Abi Maryam, `يحدث عن الفريابي وغيره بالبواطيل` (`12579`, `page_id: 2535`). The charge names the exact link of this route.
- **R61:** Ahmad ibn Muhammad ibn Yahya ibn Hamzah is weak (*Mizan* `#593`) and is quoted as denying that he heard from his father (*Lisan* `12063`, `page_id: 298`), against the printed `حدثني أبي`. Ibn Hibban's warning is taken from the *Lisan* (`page_id: 2713`); al-Thiqat 9/74 was not opened. Muhammad ibn Yahya's `thiqah` badge follows Ibn Hibban's `ثقة في نفسه` and needs editorial review.
- **R62:** the lower chain is carried by `وبه` from #7045 and #7049. Ishaq ibn Juti: Ibn Hazm `مجهول`; Ibn Hajar's guess that he is Ishaq al-Tabari is not adopted because al-Mizzi lists both men.
- **R65:** the edge from 'Umar to the Prophet ﷺ is not on the printed page (`8204`, `page_id: 10`). It is supplied from `20989`, `page_id: 575` and `27104`, `page_id: 27`, both through al-Ajurri. In the JSON the term is written `[سمعت]`.
- **R66 and R68:** one strand down to Muhammad ibn al-Rabi' al-Jizi. Yahya ibn Ayyub's branch therefore rests on a single line.
- **R67:** outlier wording (`فأيما رجل`, woman before worldly benefit, `فهجرته إلى ما نوى`). Abu Rifa'ah used to err according to Ibn Hibban, so the wording is best read as his or Ibn 'A'ishah's paraphrase; that is this folio's reading, not a critic's verdict.
- **Path without a route number:** Ibn al-A'rabi's Mu'jam #652 (`21494`, `page_id: 638`) gives Malik through Ibn Wahb and Yunus with `مثله`. It was not assigned a number in the plan.
- **Ibn Wahb and tadlis:** the editor's note in *Tahdhib al-Kamal* (`3722`, `page_id: 8280`) quotes Ibn Sa'd, `وكان يدلس`. The registry flag is left off because the record is carried from another folio; the folio note discloses it. Editorial decision needed.
- **Three books by Ibn al-Muqri' (R68 to R72):** Mu'jam, Arba'un and Fawa'id count as three collections by one compiler.
- **More collisions settled in Pass 2:** Zuhayr ibn Mu'awiyah (R65) from Zuhayr ibn Muhammad (R32); al-Rabi' al-Muradi (R46, R60) from al-Rabi' al-Jizi; Yazid ibn Sinan al-Qazzaz from al-Ruhawi; Ibn Abi Maryam the grandson (R59) from Sa'id ibn Abi Maryam; Ibn al-Muqri' of Isfahan (R68 to R72) from Ibn al-Muqri' of Makkah (R40).
- **R95 dropped:** Ibn Jumay's Mu'jam (`13177`, `page_id: 767`, 1/375) prints one `يحيى بن سعيد` between 'Abd Allah ibn Hashim and Muhammad ibn Ibrahim. Al-Mizzi lists only al-Qattan among that man's teachers, so al-Ansari has most likely fallen out, as R51 suggests. No copy printing both names was found, so the route is not in the JSON [Needs Primary Verification].
- **R74:** Muhammad ibn Ibrahim al-Tayalisi, `متروك` (al-Daraqutni, *Mizan* `1692`, `page_id: 1799`). Tarikh al-Islam (`12397`, `page_id: 11512`) adds `يضع الحديث`, which is not in the Tarikh Baghdad entry; the badge follows the shorter form. The *Mizan* date 113 is a misprint of 313.
- **R76 page, extra chain:** Ibn Mandah (`13005`, `page_id: 28`) adds Isma'il al-Qadi from al-Qa'nabi from Malik with `نحوه`. It repeats the path of R73 and has no number.
- **R77:** the link from Ahmad ibn Dawud al-Makki to Muhammad ibn Kathir is not in al-Mizzi's list, but al-Bayhaqi prints it in another chain (`148486`, `page_id: 5651`).
- **R78 and R79:** the biographies do not name al-Qa'nabi among the teachers of Ahmad ibn Mahdi; Tarikh Dimashq (`71`, `page_id: 7304`) has the same link in another isnad. The page also prints `التميمي` for `التيمي`.
- **R80 and R81:** the edition reads `وإلى امرأة`; Ibn Nuqtah quotes the same Hadith from the same book with `أو امرأة` (`5797`, `page_id: 91`). R73 has `وامرأة`. No argument on meaning is built on these readings.
- **R82:** Al-Daraqutni says of the path of Yahya `وهو حديث صحيح عنه` (`9082`, `page_id: 494`). The modern dictionary (`7852`, `page_id: 475`) calls his teacher `مجهول الحال` without citing Maslamah's `ثقة`; the `thiqah` badge follows Maslamah and needs editorial review.
- **R84:** the Prophet ﷺ is on the pulpit in this chain, 'Umar in R80 and others.
- **R86 to R88, R90 to R94:** the pages print `نحوه` or only the opening words, so these eight routes have no matn in the JSON and are not used as wording variants.
- **R87:** al-Mizzi does not list Yahya ibn Sa'id among the teachers of Khalid al-Wasiti (`3722`, `page_id: 3812` and `3813`). The link rests on the printed `ثنا`; Khalid was born in 110 AH, so it is possible.
- **R88 and the branch of al-Awza'i:** R88 is an acceptable chain, so the branch no longer rests on R61 alone. R61 and R89 are one family line. Al-Awza'i transmits from Yahya with `عن` in all three.
- **R89:** the edition opens without `إنما`; al-Rawd al-Bassam (`122405`, `page_id: 214`), a modern rearrangement of the same book, prints it.
- **R93:** 'Amr ibn 'Ali on Isma'il ibn 'Ayyash from Yahya ibn Sa'id, `فليس بشيء` (`3722`, `page_id: 1191`). Ahmad is mixed on the same teacher (`page_id: 1190`).
- **R94:** written licence. Al-Dhahabi (`35100`, `page_id: 7655`) says `روى عنه ابن جميع بالإجازة` and supplies the generation that the heading of the Mu'jam drops.
- **Two books by one compiler:** 'Awali Malik and the Shi'ar (Abu Ahmad al-Hakim); the 'Ilal and the Sunan (al-Daraqutni). They count as four collections by two compilers.
- **More collisions settled in Pass 3:** Muhammad ibn Ribh (R81) from Muhammad ibn Rumh (R19, R37); Muhammad ibn Ibrahim al-Tayalisi (R74) and al-Sarraj (R85) from the Successor al-Taymi; Muhammad ibn al-Walid of Damascus (R88) from the Basran (R39, R82); Abu Bakr al-Shafi'i from the Imam; Abu Ahmad al-Hakim from Abu 'Abd Allah al-Hakim; 'Abd al-Wahhab ibn Muslim ibn Warah (R91) from his brother Muhammad.
- **Lower similarity figures in Pass 4:** the fall from 0.616 / 0.601 comes from the two clause texts of R99 and R100 and the shortened text of R104 to R107. Without these six routes the figures are 0.616 / 0.597.
- **R96 to R100:** Qatan ibn Salih, `كذاب` (al-Azdi, *Mizan* `1692`, `page_id: 1742`, #6900). Abu Nu'aym (`10495`, `page_id: 2746`): `وحديث إبراهيم بن أدهم عن يحيى تفرد به الحسن بن سهل عن قطن`. No corroboration is drawn from these routes. The `matruk` badge is the lowest in the site schema, which has no level for a liar.
- **R96 to R98, name of the shaykh:** the edition (`13153`, `page_id: 16`) prints `شارك`; Ibn 'Asakir (`71`, `page_id: 22953`) has `ياسين` from Ibn Mandah's son. The two people keep separate IDs.
- **R99 and R100:** Abu Nu'aym joins 'Ali ibn al-Fadl with Ibn Rumayh by `و`; Ibn 'Asakir (`71`, `page_id: 22954`) has 'Ali from Ibn Rumayh from Ibn Yasin in another report. 'Ali (d. 323 AH) died before his teacher (d. 334 AH), which is possible.
- **R101 to R103:** the leading candidate for the shaykh is Ibn Zunbur al-Warraq, `ضعيفا جدا` (`736`, `page_id: 1679`); the second is Ibn Ghulam al-Zuhri. Neither grade is used.
- **R104 to R107:** al-Baghandi, tadlis: al-Daraqutni in *Lisan* (`36357`, `page_id: 4052`); al-Khatib in *Siyar* (`10906`, `page_id: 9092`). R104 stops at al-Layth and takes its ending from the second chain on the page.
- **R108:** al-Khalili, *al-Irshad* (`12993`, `page_id: 347`, 1/457): `لم يسمعه من الأوزاعي، وإنما أرسله`, with no subject named; Marwan is the natural reading. The bracketed `[نا أبي]` is missing from one manuscript, but the next chain on the page prints it.
- **R109, R110, R111, R115:** later copies of paths already counted: R2 and R49 (al-Humaydi), R83 (Ibn 'Affan), R42 and R85 (al-Harith), R46 and R90 (al-Rabi' ibn Sulayman).
- **R109, al-Jawhari:** the first Hadith on the page comes from Ibn 'Uyaynah although the book concerns Malik's Muwatta'.
- **R116:** a sound form for Anas ibn 'Iyad, who also stands in the faulty chain that gave this Hadith to Muhammad ibn 'Amr (*'Ilal* `9082`, #213). Al-Bayyi' has no biography in ten checked books, so R116 cannot settle the matter.
- **R118:** al-Khatib (`736`, `page_id: 2727`): `وليس بمعروف عند أهل النقل`; al-Mufid `متهم` (`1692`, `page_id: 1812`).
- **Badges that need editorial review:** `NAR_ABU_HUSAYN_KHAFFAF` (`saduq` from `سماعاته صحيحة`), `NAR_AHMAD_MUH_YASIN` (`weak`, although al-Daraqutni says `متروك`), `NAR_MUFID_JARJARAI` (`weak`, although `متهم`), `NAR_AHMAD_MUH_SHARIK` (`saduq` from `حسن الحديث`).
- **Two books by one compiler, Pass 4:** al-Iman and Musnad Ibrahim ibn Adham (Ibn Mandah); the Hilyah and Ma'rifat al-Sahabah (Abu Nu'aym).
- **More collisions settled in Pass 4:** Abu Nu'aym al-Jurjani (R115) from Abu Nu'aym al-Asbahani and al-Fadl ibn Dukayn; Abu Bakr al-Dhahabi al-Balkhi (R114) from the historian; al-Mufid of Jarjaraya (R118) from al-Shaykh al-Mufid; al-Baghandi from his father; Ibn al-A'rabi (R113) from the philologist; the two men named Yahya ibn Sa'id in R114 and R117.
- **R121 to R124:** al-Bayhaqi (`7861`, `page_id: 1203`): `ليس في حديث سليمان بن حرب أيها الناس والباقي سواء`. The JSON text of R121 leaves the address out for this reason; the page text with it is in `01-routes-evidence.md`. The same isnad of Yusuf al-Qadi is in *Ma'rifat al-Sunan* (`2863`, `page_id: 185`, #587) with `بالنية`.
- **R125 and R149:** al-Asamm or Ibn al-Akhram. The segment with `أبو العباس` occurs at `7861` `page_id: 930`, `1628`, `9029` (3 times), with `أبو عبد الله` 62 times. The same chain in *al-Sunan al-Saghir* #2 (`12415`, `page_id: 3`) has Ibn al-Akhram.
- **R129 and R130:** one text, no statement of whose. `ينكحها` in R129 is the only exception to Yazid's `يتزوجها` and is not used in the argument on wording.
- **R152, documented here only (not in the JSON, not in `01`):** Juz' al-Ni'ali #1, second chain (`29746`, `page_id: 2`): `حَدَّثَنَاهُ مُحَمَّدٌ، ثنا مُحَمَّدُ بْنُ رُمْحٍ الْبَزَّازُ، ثنا يَزِيدُ بْنُ هَارُونَ، أنا يَحْيَى بْنُ سَعِيدٍ، بِإِسْنَادِهِ مِثْلَهُ، وَلَمْ يَذْكُرْ فِي كِتَابِهِ: مَرْفُوعًا`. The page itself says that the written copy did not raise the report to the Prophet ﷺ, so no chain with a Prophet link is claimed. `رمح` is a misprint of `ربح` (Ibn Ribh, R81). The remark names no subject; Ibn Ribh and his copy are the nearest reading [Needs Primary Verification]. The same path is printed as raised in R81, so this is a gap in one copy and not a proven disagreement.
- **R146, documented here only (not in the JSON, not in `01`):** Tarikh Dimashq (`71`, `page_id: 22954`, 49/340), Ibn 'Asakir from Ibn 'Adi from Ibn Yasin, through Qatan ibn Salih from Ibrahim ibn Adham from Yahya, with `محمد بن سليمان` in the place of Muhammad ibn Ibrahim. Ibn 'Asakir corrects only the shaykh above Ibn Yasin: `كذا قال ابن عدي وهو خطأ وصوابه الحسن بن سهل كما تقدم`. No critic was found who names `محمد بن سليمان` as an error; the ground is comparison with the page before (`page_id: 22953`) and R99 [Needs Primary Verification]. It is the strand of R96 to R100, through a man called `كذاب`, and corroborates nothing. The wrong name is not a person and has no registry record.
- **R148:** the matn is only `مثله`, back to R66. The names Muhammad and Yunus are read from the run of entries #649 to #652.
- **R151, R153, R154, al-Ni'ali:** al-Khatib (`736`, `page_id: 1285`): `ويتتبع الغرائب والمناكير`. No formal grade was found.
- **Badges that need editorial review, Pass 5a:** `unknown` is used for `NAR_UTHMAN_SAID_DARIMI`, `NAR_IBN_MAHMISH`, `NAR_ABU_UTHMAN_BASRI`, `NAR_SAFFAR_ASBAHANI`, and `NAR_AHMAD_ISHAQ_SIBGHI`: all are praised, and no explicit grade such as `ثقة` stands in the checked entries. `NAR_IBRAHIM_ABDULLAH_SADI` is `saduq` in the *Mizan* and `الثقة` in the *Siyar*; the lower grade is shown. `NAR_IBN_AKHRAM` is `thiqah` from `المتقن، الحجة`.
- **Two books by one compiler, Pass 5a:** al-Sunan al-Kubra and al-Sunan al-Saghir (al-Bayhaqi).
- **More collisions settled in Pass 5a:** Ibn al-Akhram from al-Asamm; Ibn al-Saqqa' from the paired 'Ali ibn Muhammad al-Muqri' and from Ibn al-Saqqa' of Wasit; Ibrahim al-Sa'di (R125) from Abu Muslim al-Kajji (R126, R154); three men called al-Saffar; al-Darimi of Herat from the author of the Sunan; Abu 'Abd Allah al-Hakim from Abu Ahmad al-Hakim; Mu'adh ibn al-Muthanna from his grandfather.
- **Left out on purpose, exact repeats of a traced path:** al-Nasa'i, *al-Kubra* (`8361`, `page_id: 131`, `6627`, `7782`); Ibn Khuzaymah (`1446`, `page_id: 769`); al-Bayhaqi (`7861`, `page_id: 8536`; `2863`, `page_id: 185` and `186`; `748`, `page_id: 2311`; `8203`, `page_id: 1123`; `13025`, `page_id: 254`; `12415`, `page_id: 3`, #2); al-Quda'i (`13163`, `page_id: 4`); al-Khila'i (`30506`, `page_id: 25`); Ibn 'Asakir (`71`, `page_id: 28760`, `25759`).
- **Left out on purpose, later compilers:** most books by men who died after the mid fifth century, such as al-Baghawi (`7891`, `page_id: 5` and `401`), the Tuyuriyyat (`9634`), al-Shajari (`9392`), and the ordinary routes of Ibn 'Asakir. They repeat known student paths. This, and the student lists known only secondhand, is why the sample tag stays partial.
- **The 15 rejected or suspect routes (R132 to R145, R147):** drawn in the tree because the sources print them as connected chains. Each carries `[rejected route]` or `[suspect route]` in its source line, a route level `grade` (`daif`, not counted), and the critic's verdict in its note. None is used for the grade, the Common Link, the student count, the word overlap, or the census total of 1 of 1.
- **R132 to R135, who slipped:** Nuh ibn Habib by al-Bazzar (quoted in *Nasb al-Rayah*, `11428`, `page_id: 336`: `أخطأ فيه نوح بن حبيب، ولم يتابع عليه، وليس له أصل عن أبي سعيد`) and by the view al-Khattabi reports (`16946`, `page_id: 15`). 'Abd al-Majid by al-Daraqutni (`9082`, `page_id: 495`), al-Khalili (`12993`, `page_id: 14`), and Qutb al-Din al-Halabi (`653`, `page_id: 20`), since 'Ali ibn al-Hasan al-Dhuhli also has it from him. Ibn Hajar has his own chain for the same error through a second student of 'Abd al-Majid, Ibrahim ibn Muhammad al-'Atiq (`18611`, `page_id: 717`, 2/247); it is recorded here and has no route number.
- **R133, same path elsewhere:** Ibn 'Asakir (`71`, `page_id: 28760` to `28761`, 62/235 to 236), verdict `هذا حديث غريب والمحفوظ حديث مالك عن يحيى بن سعيد`. Not a separate route.
- **R138 to R140, one more chain:** *Siyar A'lam al-Nubala'* (`10906`, `page_id: 9144`, 14/439) prints the same wrong stem from Muhammad ibn 'Ubayd through 'Abdus ibn Ahmad, with `حديث غريب جدا`. Recorded here only.
- **R141:** Ibn Hibban's closing verdict is on the set (`أكثرها مقلوبة ومعمولة، عمدت يداه`, `151099`, `page_id: 168`), not a separate ruling on this one isnad.
- **R145:** no critic was found who rules on the isnad as a whole. It is called suspect and not rejected for that reason.
- **R147 and R108:** al-Khalili's remark (`12993`, `page_id: 347`): `لم يسمعه من الأوزاعي، وإنما أرسله`, without naming the man meant. R108 keeps its place among the counted routes because it already discloses this doubt and its branch has a sound route (R88).
- **Badges that need editorial review, Pass 5b:** `accused_fabricator` for `NAR_ABU_BISHR_MARWAZI`, `NAR_IBN_KURNAYB`, and `NAR_KUDAYMI` (the *Taqrib* has only `ضعيف` for the last). `weak` for `NAR_MUH_HARUN_ANSARI` from `كان يتهم` and `ليس بالمتقن`. `saduq` for `NAR_ABU_BAKR_TALHI`, `NAR_ABU_TAYYIB_HAMDUN`, and `NAR_ALI_MUH_MARWAZI` rests on words weaker than a formal grade. `NAR_HUSAYN_HAYTHAM` has the badge of the man he probably is.
- **Compilers with several books, Pass 5b:** Ibn Hibban has the Sahih, al-Thiqat, and al-Majruhin; Abu Nu'aym, al-Quda'i, al-Khatib, and al-Ni'ali each have counted routes besides a rejected one. `NAR_HAKIM` closes R137 as author of *Tarikh Naysabur*, which is known here only by quotation.
- **More collisions settled in Pass 5b:** Ibn al-Salt al-Darir from the forger Ibn al-Salt al-Himmani; Muhammad ibn Ziyad ibn Zabbar from Ibn al-A'rabi; 'Ali ibn Ahmad ibn Sa'id of Hamadhan from Ibn Hazm; Ahmad ibn Abi 'Imran al-Harawi from al-Jurjani; Musa ibn Harun al-Hammal from Musa ibn Harun al-Asbahani; Muhammad ibn 'Ubayd al-Hamadhani from al-Tanafisi; Ibn Bishran from his brother; Yazid ibn al-Simt of San'a' near Damascus, not of Yemen.
- **Dropped routes:** R95.
- **Open `[Needs Primary Verification]` Items:**
  - R30: whether the printed text of al-Kubra #11804 rests on a manuscript.
  - R35, R36: Sufyan is printed without a further name; read as al-Thawri.
  - R41 (`NAR_MUH_ABD_MALIK_QURASHI`): identity as Ibn Abi al-Shawarib rests on indirect evidence (see `02-narrators-evidence.md`).
  - `NAR_AMR_MANSUR_NASAI` (`عمرو بن منصور النسائي`): death year unrecorded in *Taqrib* `#5119` and *Tahdhib al-Kamal* 22/250 to 252.
  - `NAR_YAHYA_QAZAAH` (`يحيى بن قزعة`): exact death year unrecorded in *Taqrib* `#7626`, *Tahrir* `#7626`, and *Tahdhib al-Kamal* 31/497.
  - R50: 'Umar ibn 'Ali read as al-Muqaddami; no biography names al-Salt ibn Mas'ud as his student.
  - R51 (`NAR_ALI_MUH_QABBANI`): al-Qabbani as a misprint of al-Qibabi; no early source states the correction.
  - R61: Ibn Hibban's al-Thiqat 9/74 seen only as quoted; hearing of Ahmad from his father denied.
  - R62 (`NAR_ISHAQ_JUTI`): same man as Ishaq al-Tabari or not.
  - R65: whether the edition or its manuscript dropped `سمعت رسول الله ﷺ`.
  - R67: hearing of Ibn 'A'ishah from 'Abd al-Wahhab al-Thaqafi and of Abu Rifa'ah from Ibn 'A'ishah, from a second source.
  - `NAR_ZUHAYR_MUAWIYAH`: main *Tahdhib al-Kamal* entry not opened (carried record).
  - No critic's verdict found: `NAR_ABBAS_AHMAD_SAMI`, `NAR_ALI_MUH_QABBANI`, `NAR_SAID_SINAN_MANBIJI`; praise without an explicit grade: `NAR_UMAR_SAID_SINAN`, `NAR_KAHMAS_MAMAR`.
  - R89: hearing of Ahmad ibn Muhammad ibn Yahya ibn Hamzah from his father denied, as in R61.
  - R92, R93 (`NAR_MUH_ABD_ZANJUWAYH`): identity of Ibn Jumay's teacher.
  - R95 (dropped): missing name of al-Ansari in the printed Mu'jam.
  - No critic's verdict found: `NAR_MUH_HUSAYN_MADAINI`, `NAR_ABD_WAHHAB_MUSLIM_WARAH`, `NAR_ISHAQ_HAJJAJ`, `NAR_MUH_ABD_ZANJUWAYH`, `NAR_ABD_RAHMAN_MUQRI_MAKKI`.
  - Death year not recorded: `NAR_MUH_IBRAHIM_TAYALISI` (alive in 313 AH), `NAR_ABU_WUHAYB_YAHYA_MUSA`, `NAR_MUH_IBRAHIM_SARRAJ`, `NAR_ABU_KHULAYD_UTBAH`, `NAR_ABD_WAHHAB_MUSLIM_WARAH`, `NAR_ISHAQ_HAJJAJ`, `NAR_HARUN_MUGHIRAH`, `NAR_AMR_ABI_QAYS`, `NAR_MUH_ABD_ZANJUWAYH`.
  - R96 to R98: `شارك` or `ياسين` as Ibn Mandah's teacher (needs a manuscript). R99, R100: direct link of 'Ali ibn al-Fadl to Ibn Yasin.
  - R101 to R103 (`NAR_MUH_AMR_SHAYKH_SAKHR`): identity of Ibn Sakhr's teacher.
  - R108: break between Marwan ibn Muhammad and al-Awza'i.
  - R112: transmission term between Ibrahim ibn Sharik and Ahmad ibn Yunus, lost on the page.
  - R114 (`NAR_AHMAD_MUH_BALKHI`): identity strongly supported, not stated.
  - R116 (`NAR_MUH_AHMAD_YUSUF_BAYYI`): no biography. R117 (`NAR_IBN_ALLAK`, `NAR_ABDAN_ISA`): identities.
  - No critic's verdict found: `NAR_DIRAR_RAFI`, `NAR_HASAN_ABDULLAH_QURASHI`, and the unidentified men above. No formal grade found: `NAR_ZAHIR_AHMAD`, `NAR_IBRAHIM_SINDI`, `NAR_ISMAIL_AMR_HADDAD`. No biography of his own: `NAR_HASAN_SAHL_ABAN`.
  - Death year not recorded: `NAR_HASAN_SAHL_ABAN`, `NAR_QATAN_SALIH`, `NAR_MUH_AMR_SHAYKH_SAKHR`, `NAR_MUH_AHMAD_YUSUF_BAYYI` (alive in 387 AH), `NAR_IBN_ALLAK`, `NAR_ABDAN_ISA`, `NAR_AHMAD_ABD_RAHMAN_SAQATI`.
  - R121: `ثنا أبو أيوب` read as a slip; no manuscript was checked.
  - R125 (`NAR_ASAMM`): hearing from Ibrahim al-Sa'di, or a slip for Ibn al-Akhram.
  - R150 (`NAR_YAHYA_MUH_DHUHLI`): hearing from Abu al-Rabi' al-Zahrani.
  - R146 and R152 (documented in this file only): the name `محمد بن سليمان`, and the subject of `ولم يذكر في كتابه`.
  - Death year not recorded: `NAR_AHMAD_UBAYD_SAFFAR` (alive in 341 AH, died soon after). No formal grade found: `NAR_UTHMAN_SAID_DARIMI`, `NAR_IBN_MAHMISH`, `NAR_ABU_UTHMAN_BASRI`, `NAR_SAFFAR_ASBAHANI`, `NAR_AHMAD_ISHAQ_SIBGHI`, `COL_NIALI`.
  - R132 (`NAR_ABDULLAH_IBRAHIM_BARUDI`), R133 (`NAR_ABU_HAMID_QANADIKI`), R139 (`NAR_ALI_AHMAD_SAID_HAMADHANI`): no biography found.
  - R133 (`NAR_DHU_NUN_ATTAR`): `العطار` or `العصار`, and the join of the two entries.
  - R137: chain known only by quotation; name of Ibn Hazzal (`NAR_IBN_HAZZAL`).
  - R140 (`NAR_RABI_ZIYAD_DABBI`): death year; the years in *al-Irshad* do not fit his teachers.
  - R141 (`NAR_AMR_MUSAB_MARWAZI`, `NAR_MUH_AMR_MARWAZI`): names of the grandfather and father read from the lineage.
  - R145 (`NAR_SHARQI_QUTAMI`): hearing from Yahya; hearing of `NAR_MUH_ZIYAD_KALBI` from him disputed.
  - R147 (`NAR_HUSAYN_HAYTHAM`): identity; whom al-Khalili means by `لم يسمعه`.
  - `NAR_MUH_ISHAQ_KAYSANI`: grade and death date quoted from *al-Tadwin* at second hand.
  - Death year not recorded: `COMP_HAZZAL`, `NAR_YAZID_SIMT` (after 160 AH), `NAR_IBRAHIM_MISMAI`, `NAR_IBN_ABI_SADAN`, `NAR_ALI_MUH_MARWAZI`. No formal grade found: `NAR_AHMAD_ABI_IMRAN_HARAWI`, `NAR_IBRAHIM_MAHMUD_NAYSABURI`, `NAR_MUH_JIBRIL_MAH`, `NAR_IBN_BALUYAH`, `NAR_AHMAD_MUH_SALT`, `NAR_ABU_MAALI_HULWANI`, `NAR_IBN_ABI_SADAN`.
  - *Jami' al-'Ulum wa-l-Hikam* (Ibn Rajab, Hadith #1): standalone Turath text unavailable during original session (`1/59 to 92` cited secondhand via Abu Dawud ed. footnote).
  - Full primary text of Ibn Mandah's 300+ student list (cited secondhand via *Fath al-Bari* and *al-Talkhis*).

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** Zuhayr ibn Muhammad al-Tamimi: grade thiqah to saduq; 'Abd Allah ibn Salih al-Juhani (Scribe of al-Layth): grade weak to saduq.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 86 narrators.
- **Wording figures, method repeated with the same result:** `0.61` and `0.571` on the 104 counted routes that print a wording, with the earlier word splitting of the analyzer. Without Arabic punctuation they are 0.729 and 0.677. The published figures were not changed.
