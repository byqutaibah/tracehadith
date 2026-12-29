# ICMA and Notes: `inna-al-halal-bayyin`

## Companion Census Evidence
- **Mapped (1):** al-Nu'man ibn Bashir (`COMP_NUMAN_BASHIR`), all 27 routes (R1 to R27).
- **Search scope (census scout):** phrase searches in Bukhari `735`, Muslim `1727`, Abu Dawud `117359`, al-Tirmidhi `1435`, al-Nasa'i `1339`, Ibn Majah `1194`, Ahmad `25794`, al-Darimi `21795`, Ibn Abi Shaybah `333` (hits), and Ahmad's Risalah footnotes (`25794:14910`, `14937`) explicitly cite al-Humaydi (#918 via Abu Farwah, #919 via Mujalid), al-Tayalisi (#788 via Shu'bah from Mujalid), and 'Abd al-Razzaq (#20376 via Ma'mar from al-A'mash from Khaythamah ibn 'Abd al-Rahman, a non Sha'bi route from al-Nu'man). Al-Daraqutni, Ibn Hibban, al-Tabarani and al-Bayhaqi were not searched [Needs Primary Verification].
- **Removed False Positives (Layer 2 live audit, 2026-12-24):**
  - `'A'ishah bint Abi Bakr`: adjacent entry bleed on al-Fath al-Kabir 2/78 (`1975:537`, #5973 above #5974).
  - `Abu Hurayrah`: adjacent entry bleed on Hidayat al-Ruwat 3/131 to 132 (`12115:1089` to `1090`, #2692 above #2693 which explicitly names al-Nu'man ibn Bashir).
- **Remaining Companions (5 reported weak or secondary parallels, not mapped):**
  - 'Ammar ibn Yasir: confirmed weak chain in al-Matalib al-'Aliyah (7/333, `22804:1903`, `37618:6629`) and Ahmad's al-'Ilal (14/47, `20868:47`) via Musa ibn 'Ubaydah al-Rabadhi from 'Abd Allah ibn 'Ubaydah, wording «توقاهن».
  - Ibn 'Umar: attributed to al-Tabarani with «دع ما يريبك»; Kashf al-Khafa' (`856:369`) prints «عمر», corrected in the Hindawi edition footnote (`9576:437`) to «ابن عمر» (and Ahmad's al-'Ilal 14/47, `20868:47` records an Ibn 'Umar report via 'Abd Allah ibn Raja' graded منكر).
  - Ibn 'Abbas: weak parallel in al-Tabarani al-Kabir (#10824), cited by Ahmad's Risalah editors (`25794:14866`) and Ibn Hajar (`1673:612`).
  - Jabir ibn 'Abd Allah: weak parallel in Tarikh Baghdad (9/70), cited by Ibn Hajar (`1673:612`) and Ahmad's Risalah editors (`25794:14866`).
  - Wathilah ibn al-Asqa': weak parallel in al-Targhib by al-Asbahani, cited by Ibn Hajar (`1673:612`) and Ahmad's Risalah editors (`25794:14866`).
- **Additional unmapped strands noted in live sources:** Simak ibn Harb (al-Tabarani, `1673:612`), Khalid ibn Salamah (Tarikh Wasit 46 to 47), Mughirah (al-Tahawi #751), Isma'il ibn Abi Khalid (Musnad al-Shihab #1029), and 'Isa al-Hannat (al-Khatib 1/147).
- **Excluded:** Ibn Abi Shaybah #24491 (12/518, `333:27932`, Ibn Mas'ud's mawquf athar), unrelated to this Hadith.
- **Other students of al-Nu'man (not drawn):** Ibn Hajar (Fath al-Bari, book 1673) names «خيثمة بن عبد الرحمن عند أحمد وغيره، وعبد الملك بن عمير عند أبي عوانة». Khaythamah appears paired with al-Sha'bi in R9 (verified in `02-narrators-evidence.md`, not in the JSON or registry). The 'Abd al-Malik ibn 'Umayr route (via 'Umar ibn Shabib and 'Amr ibn Qays, cited by the Ahmad editors on page_id 14865 from Ibn 'Adi and Abu Nu'aym, graded weak) is not traced [Needs Primary Verification].

## Branch Map Under al-Sha'bi (Common Link)
| Student of al-Sha'bi | Routes | Wording | Next tier |
| :--- | :--- | :--- | :--- |
| Zakariyya ibn Abi Za'idah | R1, R5, R11, R14, R17, R18, R19, R22, R25, R26 | Full text with the heart clause («ألا وإن في الجسد مضغة») | 6 students: Abu Nu'aym (Bukhari, Darimi), Ibn Numayr, Yahya al-Qattan, 'Isa ibn Yunus (Abu Dawud, Muslim), Ibn al-Mubarak, Waki' (Ibn Abi Shaybah, Tirmidhi, Muslim) |
| Abu Farwah al-Hamdani | R3, R4, R12, R21, R24, R27 | «فمن ترك ما شبه / اشتبه عليه من الإثم ... أترك»; no heart clause in R4 | 3 students: Ibn 'Uyaynah (Bukhari x2, Ahmad), al-Thawri (Bukhari, Ahmad), Jarir |
| 'Abd Allah ibn 'Awn | R2, R13, R15, R23 | Parable wording ending «يوشك أن يجسر» | 4 students: Ibn Abi 'Adi, Abu Shihab al-Hannat, Khalid ibn al-Harith, Yazid ibn Zuray' |
| Mujalid ibn Sa'id (weak) | R10, R16, R20 (R12 paired, drawn under Abu Farwah) | «لا يدري كثير من الناس»; R20 heart clause only | 3 students: Yahya al-Qattan, Hammad ibn Zayd, Ibn 'Uyaynah |
| Mutarrif ibn Tarif | R6 | Referred to Zakariyya's text («حديث زكرياء أتم») | Jarir |
| 'Abd al-Rahman ibn Sa'id ibn Wahb | R7 | Referred to Zakariyya's text | Ibn 'Ajlan |
| 'Awn ibn 'Abd Allah | R8 | «فذكر بمثل حديث زكرياء» up to «يوشك» | Sa'id ibn Abi Hilal |
| 'Asim ibn Bahdalah | R9 (paired with Khaythamah) | «فهو للحرام أترك» | Shayban al-Nahwi |

## Deterministic ICMA Metrics (Layer 2 Counted-Only Recomputation, 2026-12-24)
- **Canonical Script:** automated chain analysis (`--routes counted` historical baseline; superseded in Stage 4 dual-lens schema by `classical_route_status` and `icma_route_role`).
- **Route Status Breakdown (27 total):** Historical Stage 3 counts: `20 counted`, `7` contested/pending, `0 rejected`. Stage 4 dual-lens migration: `20 standalone_valid` (`11 independent_branch`, `9 text_stub`), `4 corroborative_only` (`1 text_stub`: `R7`; `3 single_strand`: `R10`, `R16`, `R20`), `3 needs_verification` (`3 single_strand`: `R9`, `R19`, `R21`), `0 rejected`.
- **Counted-Only Metrics (20 routes):** `47` unique nodes, `1` direct Companion branch, Common Link al-Sha'bi (`d. None AH`, `5` direct students in counted sample: Zakariyya, Ibn 'Awn, Abu Farwah, Mutarrif, 'Awn ibn 'Abd Allah). Arabic Token Jaccard: **intra-branch `0.266` vs cross-branch `0.092`**.
- **All 27 Routes (comparison, after restoring R23 full text):** `58` unique nodes, `8` direct students under al-Sha'bi. Arabic Token Jaccard: **intra-branch `0.283` vs cross-branch `0.109`** (previously `0.270` vs `0.106`).
- **Analyzer Version Note:** automated chain analysis is an older copy (Dec 21, before the Arabic punctuation tokenization fix and `--routes counted` flag) and yields `0.234` vs `0.086` on the same 20 counted routes (`0.235` vs `0.096` on all 27).
- **Sample tag:** `[Preliminary ICMA: Partial Sample]`. Single Companion and single strand from al-Nu'man to al-Sha'bi; ICMA dates circulation to al-Sha'bi (d. after 100 AH, Kufah) and is structurally silent above him.

## Analyzer Output (verbatim, 2026-12-24, Counted Routes)
## Automated Chain & ICMA Summary: The Lawful Is Clear and the Unlawful Is Clear
- **Sample Scope:** `preliminary_partial` (27 primary routes across 9 collections (al-Bukhari, Muslim, Abu Dawud, al-Nasa'i, al-Tirmidhi, Ibn Majah, Ahmad, al-Darimi, Ibn Abi Shaybah), all from al-Nu'man ibn Bashir through al-Sha'bi. Above al-Sha'bi the sample is a single strand, so the tree cannot date the report earlier than him. Parallels outside these books (Abu 'Awanah, Ibn Hibban, al-Tabarani, al-Bayhaqi), a weak non Sha'bi route cited by the Ahmad editors, and reports attributed to other Companions are not yet mapped, so the tree may grow.)
- **Routes Analyzed:** 20 | **Unique Nodes:** 47 | **Direct Companion Branches:** 1
- **Set Aside from Historical Counted-Only Figure:** 7 routes (Stage 4: corroborative only `R7`, `R10`, `R16`, `R20`; needs verification `R9`, `R19`, `R21`)
- **Common Link (CL):** 'Amir ibn Sharahil al-Sha'bi (عامر بن شراحيل الشعبي, d. None AH, 5 direct students)
- **Partial Common Links (PCLs):** Zakariyya ibn Abi Za'idah (6 students), Abu Farwah al-Hamdani (3 students), 'Abd Allah ibn 'Awn ibn Artaban (4 students), Sufyan ibn 'Uyaynah (3 students), Abu Nu'aym al-Fadl ibn Dukayn (2 students), 'Isa ibn Yunus al-Sabi'i (2 students), Waki' ibn al-Jarrah (2 students)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link 'Amir ibn Sharahil al-Sha'bi (death date unverified, 5 direct students): ICMA can test circulation back to 'Amir ibn Sharahil al-Sha'bi's era, but is structurally silent (neither confirms nor refutes) on the single strand linking 'Amir ibn Sharahil al-Sha'bi back to the Prophet ﷺ.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.266` vs. Cross-branch = `0.092`
- **For Comparison, All 27 Routes:** 58 nodes, 1 Companion branches, Common Link 'Amir ibn Sharahil al-Sha'bi (8 direct students), intra-branch `0.283`, cross-branch `0.109`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_NUMAN_BASHIR["al-Nu'man ibn Bashir al-Ansari (d. 65 AH) / النعمان بن بشير الأنصاري"]
    NAR_SHABI["'Amir ibn Sharahil al-Sha'bi [CL] / عامر بن شراحيل الشعبي"]
    NAR_ZAKARIYYA_ABI_ZAIDAH["Zakariyya ibn Abi Za'idah (d. 148 AH) [PCL] / زكريا بن أبي زائدة"]
    NAR_ABU_NUAYM["Abu Nu'aym al-Fadl ibn Dukayn (d. 219 AH) [PCL] / أبو نعيم الفضل بن دكين"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_IBN_AWN["'Abd Allah ibn 'Awn ibn Artaban (d. 150 AH) [PCL] / عبد الله بن عون بن أرطبان"]
    NAR_IBN_ABI_ADI["Muhammad ibn Ibrahim ibn Abi 'Adi (d. 194 AH) / محمد بن إبراهيم بن أبي عدي"]
    NAR_MUH_MUTHANNA["Muhammad ibn al-Muthanna (d. 252 AH) / محمد بن المثنى"]
    NAR_ABU_FARWAH_HAMDANI["Abu Farwah al-Hamdani [PCL] / أبو فروة عروة بن الحارث الهمداني"]
    NAR_SUFYAN_UYAYNAH["Sufyan ibn 'Uyaynah (d. 198 AH) [PCL] / سفيان بن عيينة"]
    NAR_ALI_MADINI["'Ali ibn al-Madini (d. 234 AH) / علي بن المديني"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) / سفيان الثوري"]
    NAR_MUH_KATHIR_ABDI["Muhammad ibn Kathir al-'Abdi (d. 223 AH) / محمد بن كثير العبدي"]
    NAR_ABDULLAH_NUMAYR["'Abd Allah ibn Numayr al-Hamdani (d. 199 AH) / عبد الله بن نمير الهمداني"]
    NAR_MUH_NUMAYR["Muhammad ibn 'Abd Allah ibn Numayr (d. 234 AH) / محمد بن عبد الله بن نمير"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_MUTARRIF_TARIF["Mutarrif ibn Tarif al-Harithi (d. 141 AH) / مطرف بن طريف الحارثي"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) / جرير بن عبد الحميد الضبي"]
    NAR_ISHAQ_RAHUYAH["Ishaq ibn Rahuyah (d. 238 AH) / إسحاق بن راهويه"]
    NAR_AWN_ABDULLAH["'Awn ibn 'Abd Allah ibn 'Utbah (d. 120 AH) / عون بن عبد الله بن عتبة"]
    NAR_SAID_ABI_HILAL["Sa'id ibn Abi Hilal al-Laythi (d. 130 AH) / سعيد بن أبي هلال الليثي"]
    NAR_KHALID_YAZID["Khalid ibn Yazid al-Jumahi (d. 139 AH) / خالد بن يزيد الجمحي"]
    NAR_LAYTH["al-Layth ibn Sa'd al-Fahmi (d. 175 AH) / الليث بن سعد الفهمي"]
    NAR_SHUAYB_LAYTH["Shu'ayb ibn al-Layth ibn Sa'd (d. 199 AH) / شعيب بن الليث بن سعد"]
    NAR_ABD_MALIK_SHUAYB["'Abd al-Malik ibn Shu'ayb ibn al-Layth (d. 248 AH) / عبد الملك بن شعيب بن الليث"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) / يحيى بن سعيد القطان"]
    NAR_ABU_SHIHAB_HANNAT["Abu Shihab 'Abd Rabbih ibn Nafi' al-Hannat (d. 171 AH) / أبو شهاب عبد ربه بن نافع الحناط"]
    NAR_AHMAD_YUNUS["Ahmad ibn 'Abd Allah ibn Yunus al-Yarbu'i (d. 227 AH) / أحمد بن عبد الله بن يونس اليربوعي"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    NAR_ISA_YUNUS["'Isa ibn Yunus al-Sabi'i (d. 187 AH) [PCL] / عيسى بن يونس السبيعي"]
    NAR_IBRAHIM_MUSA_RAZI["Ibrahim ibn Musa al-Razi al-Farra' / إبراهيم بن موسى الرازي الفراء"]
    NAR_KHALID_HARITH["Khalid ibn al-Harith al-Hujaymi (d. 186 AH) / خالد بن الحارث الهجيمي"]
    NAR_MUH_ABD_ALA_SANANI["Muhammad ibn 'Abd al-A'la al-San'ani (d. 245 AH) / محمد بن عبد الأعلى الصنعاني"]
    COL_NASAI["Sunan al-Nasa'i (d. 303 AH) / سنن النسائي"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_IBN_MUBARAK["'Abdullah ibn al-Mubarak (d. 181 AH) / عبد الله بن المبارك"]
    NAR_AMR_RAFI["'Amr ibn Rafi' al-Qazwini (d. 237 AH) / عمرو بن رافع القزويني"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    COL_DARIMI["Sunan / Musnad al-Darimi (d. 255 AH) / سنن الدارمي"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) [PCL] / وكيع بن الجراح الرؤاسي"]
    NAR_HANNAD["Hannad ibn al-Sari al-Tamimi (d. 243 AH) / هناد بن السري التميمي"]
    NAR_YAZID_ZURAY["Yazid ibn Zuray' al-Basri (d. 182 AH) / يزيد بن زريع البصري"]
    NAR_HUMAYD_MASADAH["Humayd ibn Mas'adah al-Sami (d. 244 AH) / حميد بن مسعدة السامي"]
    NAR_ABDULLAH_MUSNADI["'Abd Allah ibn Muhammad al-Musnadi (d. 229 AH) / عبد الله بن محمد المسندي"]
    NAR_IBN_ABI_SHAYBAH["Abu Bakr ibn Abi Shaybah (d. 235 AH) / أبو بكر عبد الله بن محمد بن أبي شيبة"]
    COMP_NUMAN_BASHIR --> |20 routes| NAR_SHABI
    NAR_ABDULLAH_MUSNADI --> COL_BUKHARI
    NAR_ABDULLAH_NUMAYR --> NAR_MUH_NUMAYR
    NAR_ABD_MALIK_SHUAYB --> COL_MUSLIM
    NAR_ABU_FARWAH_HAMDANI --> NAR_JARIR_ABD_HAMID
    NAR_ABU_FARWAH_HAMDANI --> NAR_SUFYAN_THAWRI
    NAR_ABU_FARWAH_HAMDANI --> |3 routes| NAR_SUFYAN_UYAYNAH
    NAR_ABU_NUAYM --> COL_BUKHARI
    NAR_ABU_NUAYM --> COL_DARIMI
    NAR_ABU_SHIHAB_HANNAT --> NAR_AHMAD_YUNUS
    NAR_AHMAD_YUNUS --> COL_ABU_DAWUD
    NAR_ALI_MADINI --> COL_BUKHARI
    NAR_AMR_RAFI --> COL_IBN_MAJAH
    NAR_AWN_ABDULLAH --> NAR_SAID_ABI_HILAL
    NAR_HANNAD --> COL_TIRMIDHI
    NAR_HUMAYD_MASADAH --> COL_NASAI
    NAR_IBN_ABI_ADI --> NAR_MUH_MUTHANNA
    NAR_IBN_ABI_SHAYBAH --> COL_MUSLIM
    NAR_IBN_AWN --> NAR_ABU_SHIHAB_HANNAT
    NAR_IBN_AWN --> NAR_IBN_ABI_ADI
    NAR_IBN_AWN --> NAR_KHALID_HARITH
    NAR_IBN_AWN --> NAR_YAZID_ZURAY
    NAR_IBN_MUBARAK --> NAR_AMR_RAFI
    NAR_IBRAHIM_MUSA_RAZI --> COL_ABU_DAWUD
    NAR_ISA_YUNUS --> NAR_IBRAHIM_MUSA_RAZI
    NAR_ISA_YUNUS --> NAR_ISHAQ_RAHUYAH
    NAR_ISHAQ_RAHUYAH --> |3 routes| COL_MUSLIM
    NAR_JARIR_ABD_HAMID --> |2 routes| NAR_ISHAQ_RAHUYAH
    NAR_KHALID_HARITH --> NAR_MUH_ABD_ALA_SANANI
    NAR_KHALID_YAZID --> NAR_LAYTH
    NAR_LAYTH --> NAR_SHUAYB_LAYTH
    NAR_MUH_ABD_ALA_SANANI --> COL_NASAI
    NAR_MUH_KATHIR_ABDI --> COL_BUKHARI
    NAR_MUH_MUTHANNA --> COL_BUKHARI
    NAR_MUH_NUMAYR --> COL_MUSLIM
    NAR_MUTARRIF_TARIF --> NAR_JARIR_ABD_HAMID
    NAR_SAID_ABI_HILAL --> NAR_KHALID_YAZID
    NAR_SHABI --> |5 routes| NAR_ABU_FARWAH_HAMDANI
    NAR_SHABI --> NAR_AWN_ABDULLAH
    NAR_SHABI --> |4 routes| NAR_IBN_AWN
    NAR_SHABI --> NAR_MUTARRIF_TARIF
    NAR_SHABI --> |9 routes| NAR_ZAKARIYYA_ABI_ZAIDAH
    NAR_SHUAYB_LAYTH --> NAR_ABD_MALIK_SHUAYB
    NAR_SUFYAN_THAWRI --> NAR_MUH_KATHIR_ABDI
    NAR_SUFYAN_UYAYNAH --> COL_AHMAD
    NAR_SUFYAN_UYAYNAH --> NAR_ABDULLAH_MUSNADI
    NAR_SUFYAN_UYAYNAH --> NAR_ALI_MADINI
    NAR_WAKI_JARRAH --> NAR_HANNAD
    NAR_WAKI_JARRAH --> NAR_IBN_ABI_SHAYBAH
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAZID_ZURAY --> NAR_HUMAYD_MASADAH
    NAR_ZAKARIYYA_ABI_ZAIDAH --> NAR_ABDULLAH_NUMAYR
    NAR_ZAKARIYYA_ABI_ZAIDAH --> |2 routes| NAR_ABU_NUAYM
    NAR_ZAKARIYYA_ABI_ZAIDAH --> NAR_IBN_MUBARAK
    NAR_ZAKARIYYA_ABI_ZAIDAH --> |2 routes| NAR_ISA_YUNUS
    NAR_ZAKARIYYA_ABI_ZAIDAH --> |2 routes| NAR_WAKI_JARRAH
    NAR_ZAKARIYYA_ABI_ZAIDAH --> NAR_YAHYA_QATTAN
    PROPHET --> |20 routes| COMP_NUMAN_BASHIR
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_NUMAN_BASHIR fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_SHABI fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_ZAKARIYYA_ABI_ZAIDAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_NUAYM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_AWN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_ABI_ADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_MUTHANNA fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_FARWAH_HAMDANI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SUFYAN_UYAYNAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ALI_MADINI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_KATHIR_ABDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUTARRIF_TARIF fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISHAQ_RAHUYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AWN_ABDULLAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAID_ABI_HILAL fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_KHALID_YAZID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_LAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHUAYB_LAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_MALIK_SHUAYB fill:#15803d,stroke:#166534,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_SHIHAB_HANNAT fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_AHMAD_YUNUS fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ISA_YUNUS fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBRAHIM_MUSA_RAZI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_KHALID_HARITH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_ABD_ALA_SANANI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_NASAI fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_IBN_MUBARAK fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AMR_RAFI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_DARIMI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_HANNAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_ZURAY fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUMAYD_MASADAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABDULLAH_MUSNADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
```

## Narrator Check (2026-12-22)

Narrator evidence pass (2026-12-22). The research step added sources only. The fixes under `### Changes Made` followed on Q's approval. No chain, transmission term, slug or working grade changed.

| Book | Found | Searched, no entry |
| :--- | ---: | ---: |
| Tahdhib al-Kamal (`3722`) | 9 | 0 |
| Mizan al-I'tidal (`1692`) | 8 | 17 |
| Taqrib al-Tahdhib (`8609`) | 0 | 0 |

Scope: 25 of the folio's 58 IDs lacked at least one of the three books. All 34 pairs are settled: 17 found, 17 searched and absent, none unsure. Every quote in the check files was checked by script against its cited page. The earlier `no heading matched` tags for Mizan in `02` are answered by the lines the script put in their place. One similar tag stays, for Khaythamah ibn 'Abd al-Rahman, who is not a node of the tree and was not part of this check.

### New Defect Notes

- **`NAR_IBN_ABI_ADI` (R2):** Abu Hatim has a second report, «لا يحتج به» (Mizan 3/647, `1692/1998`), against his own first «ثقة» and the praise of al-Nasa'i, Ibn Sa'd and al-Dhahabi.
- **`NAR_MUH_KATHIR_ABDI` (R4):** Ibn Ma'in: «لا تكتبوا عنه، وقال: لم يكن بالثقة»; Abu Hatim: «صدوق» (Tahdhib al-Kamal 26/336, `3722/14085`). The Taqrib judges the weakening mistaken. R4 does not rest on him alone: Mu'ammal (R21) also has it from Sufyan, and Ibn 'Uyaynah (R3, R24) and Jarir (R27) from Abu Farwah.
- **`NAR_ALI_MADINI` (R3):** al-'Uqayli listed him among the weak and Ibrahim al-Harbi abandoned him, both over his leaning to Ibn Abi Du'ad. Al-Dhahabi on al-'Uqayli: «فبئس ما صنع» (Mizan 3/138, `1692/1489`).
- **`NAR_JARIR_ABD_HAMID` (R6, R27):** al-Bayhaqi: «قد نسب في آخر عمره إلى سوء الحفظ»; Ahmad: «لم يكن بالذكى في الحديث», about the reports of Ash'ath and 'Asim al-Ahwal (Mizan 1/394, `1692/394`). Neither man is his teacher in R6 or R27.
- **`NAR_SHAYBAN_NAHWI` (R9):** Abu Hatim: «صالح الحديث، لا يحتج به», against Ahmad, Ibn Ma'in and al-Dhahabi (Mizan 2/285, `1692/952`).
- **`NAR_SAID_ABI_HILAL` (R8):** al-Dhahabi: «ثقة معروف حديثه في الكتب الستة»; «قال ابن حزم وحده: ليس بالقوى» (Mizan 2/162, `1692/829`).

### Changes Made

Made in `narrators-registry.json` and this folio's JSON. Working grades stay with the Taqrib.

- **`NAR_SHABI`, death:** no single year is set. Al-Mizzi's years 103 to 107 and 110 are now listed as alternatives, 104 being the most often reported (14/39 to 40, `3722/6968` to `6969`).
- **`NAR_IBN_AWN`, death:** 150 AH stays, now disputed, with 151 and 152 as alternatives. Al-Mizzi: «والأول أصح» (15/401, `3722/7886`).
- **`NAR_ISA_YUNUS`, death:** 187 AH stays, with 181, 188 and 191 as alternatives (181 later removed on 2026-12-24 as absent from Taqrib/TK) (23/74 to 76, `3722/11962` to `11964`).
- **`NAR_JARIR_ABD_HAMID`, age:** 188 AH stays. He was 71 in the Taqrib and 77 to 79 in al-Mizzi (4/544, `3722/2058`; 4/551, `3722/2065`).
- **`NAR_ABD_RAHMAN_SAID_HAMDANI`, death:** tag closed. Neither the Taqrib nor al-Mizzi gives a year (17/144 to 145, `3722/8695` to `8696`).
- **`NAR_HAMMAD_ZAYD`:** sight loss is now yes, from Ibn Hibban: «كان ضريرا يحفظ حديثه كله» (7/251, `3722/3474`). The editor notes that al-Dhahabi and others place it only late in life. It is not a defect. Ibn Sa'd's «وكان عثمانيا» (7/250, `3722/3473`) is added as a rijal note only.
- **`NAR_ABU_NUAYM`:** al-Dhahabi's «إلا أنه يتشيع من غير غلو ولا سب» (Mizan 3/350, `1692/1701`) is added as a rijal note only.
- **References and critics:** new Tahdhib al-Kamal and Mizan references with short verdicts for the 12 narrators found, and the Tahdhib al-Kamal and Mizan references of `NAR_ISHAQ_RAHUYAH`. `NAR_IBN_ABI_ADI`, `NAR_ALI_MADINI`, `NAR_MUH_KATHIR_ABDI` and `NAR_SHAYBAN_NAHWI` now show the disagreement of the critics.
- **Routes:** R3, R4, R15, R24 and R26 no longer need primary verification. R6, R7 and R27 still do, because their al-Sha'bi link depends on the edition, and so do R9, R19 and R21.

### Open Tags Settled

Tags that stand in `01` and `02` on these points are superseded by this list.

- **R3, `NAR_ALI_MADINI`:** al-'Ayni, 'Umdat al-Qari 11/165 (`5756/3273`): «عن علي بن عبد الله المعروف بابن المديني عن سفيان بن عيينة عن أبي فروة». Al-Qastallani, Irshad al-Sari 4/6 (`21715/1450`), also names him al-Madini.
- **R24, `NAR_ABDULLAH_MUSNADI`:** al-'Ayni, same page: «عن عبد الله بن محمد المعروف بالمسندي، عن سفيان بن عيينة». Under Ibn 'Uyaynah al-Mizzi has «وعبد الله بن محمد الجعفي (خ)», but Abu Bakr ibn Abi Shaybah only with «(م ق)» (11/185, `3722/5506`).
- **R4, `NAR_MUH_KATHIR_ABDI`:** al-Mizzi under al-Thawri: «ومحمد بن كثير العبدي (خ د)» (11/163, `3722/5484`). Al-'Ayni calls R4's man a Basran who narrates from al-Thawri (`5756/3273`), and al-Saharanfuri's note on this Hadith names him «العبدي البصري» (4/471, `907/2636`).
- **R6, R26, R27, `NAR_ISHAQ_RAHUYAH`:** al-Mizzi under Jarir: «وإسحاق بن راهويه (خ م ت س)» (4/542, `3722/2056`); under 'Isa ibn Yunus: «وإسحاق بن راهويه (خ م د س)» (23/65, `3722/11953`). The opening list of Muslim's teachers has four men named Ishaq, and only Ibn Rahuyah is an Ishaq ibn Ibrahim (27/500, `3722/14890`).
- **R15, `NAR_KHALID_HARITH`:** in Ibn 'Awn's student list, «وخالد بن الحارث (خ م س)» (15/396, `3722/7881`). The editor's grade is «إسناده صحيح» (`1339/3248`, note 7).
- **R2, `NAR_IBN_ABI_ADI`:** his main entry is #5029, 24/321 (`3722/12832`). It has «وعبد الله بن عون (خ م ق)» (`3722/12833`) and «وأبو موسى محمد بن المثنى (ع)» (`3722/12834`).
- **R6, `NAR_MUTARRIF_TARIF`:** Mutarrif is Ibn Tarif. Jarir is in his student list, «وجرير بن عبد الحميد (خ م د س)» (28/64, `3722/15040`).
- **R8, `NAR_AWN_ABDULLAH` and `NAR_SAID_ABI_HILAL`:** each is in the other's list, «وسعيد بن أبي هلال المصري (م س)» (22/455, `3722/11709`) and «وعون بن عبد الله بن عتبة (م س)» (11/95, `3722/5416`).
- **R8, `NAR_KHALID_YAZID`:** «وسعيد بن أبي هلال (ع)» among his teachers and «والليث بن سعد (ع)» among his students (8/209, `3722/3921`).
- **R9, `NAR_SHAYBAN_NAHWI`:** «وأبو النضر هاشم بن القاسم (خ م س)» among his students (12/594, `3722/6368`).
- **R10, `NAR_MUJALID_SAID`:** «ويحيى ابن سعيد القطان (د س ق)» among his students (27/221, `3722/14611`).

### Considered and Left Unchanged

- `NAR_ABU_NUAYM`, tadlis: the editor's note quotes Ibn Shahin, «وقال أحمد: أبو نعيم كان ثقة، وكان يدلس أحاديث مناكير» (23/218, `3722/12106`). It follows a quote from Ahmad ibn Salih, so the speaker is unclear, and it is second hand. The flag stays no. In R1 and R18 he says «حدثنا» from Zakariyya, so it would not touch these routes.
- `NAR_JARIR_ABD_HAMID`, ikhtilat: the report «تغير قبل موته وحجبه أولاده» belongs to Jarir ibn Hazim, as al-Dhahabi says: «وإنما المعروف هذا عن جرير بن حازم» (`1692/394`). The flag stays no.
- `NAR_ALI_MADINI`: no doctrinal note and no flag. The words «وحديثه مستقيم إن شاء الله» are not al-Dhahabi's. On the page they continue al-'Uqayli's statement, and the next line, «قال لى عبد الله بن أحمد», is also his. `02` and the registry therefore give them to al-'Uqayli.
- `NAR_IBN_AWN`: the editor's note quotes Ibn Sa'd, «كان عثمانيا وكان ثقة كثير الحديث» (15/401, `3722/7886`), the same words he uses of Hammad ibn Zayd. No note was added; this is left for Q.
- `NAR_SAID_ABI_HILAL` (R8): whether Khalid ibn Yazid heard from him before or after the reported confusion is still not stated [Needs Primary Verification].
- R21, bare «سفيان»: al-Mizzi lists both al-Thawri and Ibn 'Uyaynah among Mu'ammal's teachers (29/176, `3722/15748`), so only the Risalah editors decide for al-Thawri [Needs Primary Verification].
- R9, 'Asim from al-Sha'bi: the list of 'Asim's teachers (13/474 to 475, `3722/6856` to `6857`) names Khaythamah but not al-Sha'bi, and the list of al-Sha'bi's students (14/32, `3722/6961`) names only 'Asim al-Ahwal. The link rests on Ahmad's chain alone [Needs Primary Verification].
- R19: the words «حدثنا وكيع» still depend on the manuscripts [Needs Primary Verification].

### Critics' Verdicts for Reused Narrators

The archive script does not write to the `###` sections of `02`, where narrators reused from earlier folios stand, and `sources-index.json` keeps only the opening quote. Their verdicts are kept here.

- **`NAR_ABU_NUAYM`**, Tahdhib al-Kamal #4732, 23/197 to 219 (`3722/12085`)
  - Ya'qub ibn Shaybah, 23/206 (`3722/12094`): «أبو نعيم ثقة، ثبت، صدوق»
  - Ahmad ibn Hanbal, 23/208 (`3722/12096`): «أبو نعيم عندي صدوق ثقة موضع للحجة في الحديث»
  - Abu Hatim, 23/212 (`3722/12100`): «ثقة كان يحفظ حديث الثوري ومسعر»
  - Ya'qub ibn Sufyan, 23/212 (`3722/12100`): «أجمع أصحابنا أن أبا نعيم كان غاية في الإتقان»
  - Ahmad (the footnote does not say whether Ibn Hanbal or Ahmad ibn Salih), via Ibn Shahin's Thiqat, 23/218 n. 2 (`3722/12106`): «أبو نعيم كان ثقة، وكان يدلس أحاديث مناكير»
- **`NAR_ABU_NUAYM`**, Mizan al-I'tidal #6720, 3/350 to 351 (`1692/1701`)
  - Al-Dhahabi, 3/350 (`1692/1701`): «حافظ حجة إلا أنه يتشيع من غير غلو ولا سب»
- **`NAR_ABU_FARWAH_HAMDANI`**, Tahdhib al-Kamal #3903, 20/6 to 8 (`3722/10137`)
  - Ibn Ma'in, via al-Darimi, 20/7 (`3722/10138`): «ثقة»
  - Ibn Hibban, 20/7 (`3722/10138`): «وذكره ابن حبان في كتاب "الثقات"»
- **`NAR_MUH_KATHIR_ABDI`**, Tahdhib al-Kamal #5571, 26/334 to 336 (`3722/14083`)
  - Ibn Ma'in, via Ibn Abi Khaythamah, 26/336 (`3722/14085`): «لا تكتبوا عنه، وقال: لم يكن بالثقة»
  - Abu Hatim, 26/336 (`3722/14085`): «صدوق»
  - Ibn Hibban, 26/336 (`3722/14085`): «وكان تقيأ فاضلا يخضب»
- **`NAR_MUH_KATHIR_ABDI`**, Mizan al-I'tidal #8099, 4/18 (`1692/2048`)
  - Abu Hatim, 4/18 (`1692/2048`): «قال أبو حاتم: صدوق»
  - Ibn Ma'in, via Ibn Abi Khaythamah, 4/18 (`1692/2048`): «لا تكتبوا عنه، لم يكن بالثقة»
  - Ibn Hibban, 4/18 (`1692/2048`): «كان تقيا قاضلا»
- **`NAR_ABDULLAH_NUMAYR`**, Tahdhib al-Kamal #3618, 16/225 to 229 (`3722/8219`)
  - Ibn Ma'in, via al-Darimi (asked of him and Ibn Idris), 16/228 (`3722/8222`): «كلاهما ثقة»
  - Abu Hatim, 16/228 (`3722/8222`): «كان مستقيم الأمر»
  - Ibn Sa'd (editor's footnote), 16/229 n. 2 (`3722/8223`): «كان ثقة كبير الحديث صدوقا»
  - Al-'Ijli (editor's footnote), 16/229 n. 2 (`3722/8223`): «ثقة صالح الحديث صاحب سنة»
- **`NAR_MUH_NUMAYR`**, Tahdhib al-Kamal #5379, 25/566 to 570 (`3722/13660`)
  - Abu Hatim, 25/569 (`3722/13663`): «ثقة يحتج بحديثه»
  - Al-Nasa'i, 25/569 (`3722/13663`): «ثقة مأمون»
  - Al-'Ijli, 25/569 (`3722/13663`): «كوفي ثقة، ويعد من أصحاب الحديث»
  - Ahmad ibn Hanbal, 25/568 (`3722/13662`): «محمد بن عبد الله بن نمير درة العراق»
- **`NAR_JARIR_ABD_HAMID`**, Tahdhib al-Kamal #918, 4/540 to 551 (`3722/2054`)
  - Ibn Sa'd, 4/544 (`3722/2058`): «كان ثقة كثير العلم، يرحل إليه»
  - Abu Hatim, 4/550 (`3722/2064`): «نعم، جرير ثقة»
  - Al-Nasa'i, 4/550 (`3722/2064`): «وقال النسائي: ثقة»
  - Ibn Khirash, 4/550 (`3722/2064`): «صدوق»
  - Ahmad ibn Hanbal, via al-'Uqayli (editor's footnote), 4/551 n. 3 (`3722/2065`): «لم يكن بالذكي اختلط عليه حديث أشعث وعاصم الاحول»
- **`NAR_JARIR_ABD_HAMID`**, Mizan al-I'tidal #1466, 1/394 to 396 (`1692/394`)
  - Al-Dhahabi, 1/394 (`1692/394`): «صدوق يحتج به في الكتب»
  - Ahmad ibn Hanbal, 1/394 (`1692/394`): «لم يكن بالذكى في الحديث، اختلط عليه حديث أشعث وعاصم الأحول»
  - Al-Bayhaqi, 1/394 (`1692/394`): «قد نسب في آخر عمره إلى سوء الحفظ»
  - Ibn 'Ammar, 1/394 (`1692/394`): «كان حجة، وكانت كتبه صحاحا»
  - Al-Lalaka'i, 1/396 (`1692/396`): «جرير مجمع على ثقته»
- **`NAR_ISA_YUNUS`**, Tahdhib al-Kamal #4673, 23/62 to 76 (`3722/11950`)
  - Ahmad (from Hanbal), Abu Hatim, Ya'qub ibn Shaybah, al-Nasa'i, Ibn Khirash, 23/67 (`3722/11955`): «قال حنبل بن إسحاق عن أحمد بن حنبل، وأبو حاتم (١)، ويعقوب بن شيبة، والنسائي، وابن خراش (٢): ثقة»
  - 'Ali ibn al-Madini, 23/70 (`3722/11958`): «بخ بخ ثقة مأمون»
  - Muhammad ibn 'Abd Allah ibn 'Ammar al-Mawsili, 23/71 (`3722/11959`): «عيسى حجة، وهو أثبت من إسرائيل»
  - Abu Zur'ah, 23/72 (`3722/11960`): «كان حافظا»
  - Ibn Sa'd, 23/75 (`3722/11963`): «وكان ثقة ثبتا»
- **`NAR_ISA_YUNUS`**, Mizan al-I'tidal #6629, 3/328 (`1692/1679`)
  - Al-Dhahabi, 3/328 (`1692/1679`): «فمن أئمة الإسلام، من طبقة وكيع»
- **`NAR_HAMMAD_ZAYD`**, Tahdhib al-Kamal #1481, 7/239 to 252 (`3722/3462`)
  - Ibn Ma'in (from Ishaq ibn Mansur), 7/247 (`3722/3470`): «حماد بن زيد أثبت من عبد الوارث، وابن علية، وعبد الوهاب الثقفي، وابن عيينة»
  - Ahmad ibn Hanbal (from his son 'Abd Allah), 7/247 (`3722/3470`): «حماد بن زيد من أئمة المسلمين من أهل الدين والإسلام، وهو أحب إلي من حماد بن سلمة»
  - Abu Zur'ah, 7/248 (`3722/3471`): «حماد بن زيد أثبت من حماد بن سلمة بكثير، وأصح حديثا، وأتقن»
  - Ibn Sa'd, 7/250 (`3722/3473`): «وكان عثمانيا، وكان ثقة ثبتا حجة كثير الحديث»
  - Abu al-Walid (from Abu Zur'ah), 7/251 (`3722/3474`): «يرون (٢) أن حماد بن زيد دون شعبة في الحديث»

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** Zakariyya ibn Abi Za'idah: death year 149 to 148.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 9 narrators.
