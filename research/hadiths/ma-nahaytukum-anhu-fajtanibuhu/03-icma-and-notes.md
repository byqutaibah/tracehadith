# ICMA and Notes: `ma-nahaytukum-anhu-fajtanibuhu`

## Companion Census Evidence
- **Mapped (2; the cap of 5 per pass is not reached):**
  - Abu Hurayrah (`COMP_ABU_HURAYRAH`), tier `sahih`: R1 to R26, through eleven students.
  - al-Mughirah ibn Shu'bah (`COMP_MUGHIRAH`), tier `reported`: R27 only, al-Tabarani, al-Awsat #6017 (https://app.turath.io/book/28171?page=6316). Al-Haythami: "وفيه من لم أعرفه" (https://app.turath.io/book/61?page=153).
- **Related witnesses, not narrators of this text and not counted in the total:** they report the Hajj occasion without the command and prohibition pair.

| Companion | Where seen in the census | Turath page (book/page_id) | State |
| :--- | :--- | :--- | :--- |
| Abu Umamah al-Bahili | al-Tabarani, al-Kabir #7671 | 1733/9495; 61/864 | "أهلك الذين قبلكم أئمة الحرج". Al-Haythami: "إسناده حسن جيد". Not traced |
| Ibn 'Abbas | al-Nasa'i #2620; Ibn Majah #2886 | 1339/1919; 1194/616 | The questioner is al-Aqra' ibn Habis. Not traced |
| 'Ali | al-Tirmidhi #814 and #3055; Ibn Majah #2884 | 1435/1411 and 5153; 1194/616 | Al-Bukhari: Abu al-Bakhtari did not meet 'Ali (1435/1411). Not traced |
| Anas | Ibn Majah #2885 | 1194/616 | Not traced |

- **Not a Companion route:** Tawus from the Prophet ﷺ, Musannaf 'Abd al-Razzaq #21445 (https://app.turath.io/book/84?page=5181).
- **Census limits:** no hit in Ibn Abi Shaybah (333), al-Tayalisi (1456), 'Ilal al-Daraqutni (9082), al-Muwatta' (28107), al-Darimi (21795) or Abu Dawud (117359) for the one or two phrases tried. Tafsir al-Tabari and Sharh Mushkil al-Athar were not searched in-book [Needs Primary Verification].

## Extension Candidates (Seen, Not Traced in This Pass)
- al-Bazzar #8101 (`12981/7967`): Ibn al-Muthanna, 'Uthman ibn 'Umar, Fulayh, Hilal ibn 'Ali, 'Abd al-Rahman ibn Abi 'Amrah. A second student of Fulayh for R24.
- al-Bazzar #8348 (`12981/8207`): 'Amr ibn 'Ali, Safwan ibn 'Isa, Ibn 'Ajlan, his father. A fourth student of Ibn 'Ajlan for R7 to R9.
- Supporting texts already quoted under their routes in `01-routes-evidence.md`: al-Humaydi #1158 and #1159; Ibn Hibban #844, #973, #1830, #2227 and #3133; Ahmad #8144, #9887, #10028, #10429, #10607 and #10705; al-Awsat #8773; al-Bazzar #9172; Ibn Rahuyah #60 and #91; Ibn Khuzaymah #2508; al-Daraqutni #2705 to #2707.

## Branch Map
| Student of Abu Hurayrah | Routes | Pivot below him | Order of clauses in the full texts | Hajj occasion |
| :--- | :--- | :--- | :--- | :--- |
| al-A'raj | R1 to R5 | Abu al-Zinad (d. 130 AH), 5 students | Prohibition first (R1, R4, R5) | No |
| Hammam | R6 | None (single line) | Prohibition first in Ahmad #8144 | No |
| 'Ajlan | R7 to R9 | Ibn 'Ajlan (d. 148 AH), 3 students | Prohibition first in R7 and R8; command first in R9 | No |
| Abu Salamah and Ibn al-Musayyib | R10 to R12 | al-Zuhri (d. 125 AH), 2 students | Prohibition first, and before the reason | No |
| Abu Salih | R13 to R18 | al-A'mash (d. 147 or 148 AH), 4 students; Zayd ibn Aslam (R18) | Command first (R16, R17, Ahmad #10429); no pair in R15 | No |
| Muhammad ibn Ziyad | R19 to R22 (and joined in R23) | Muhammad ibn Ziyad, 3 students | Command first (R19, R20, R22, Ahmad #9887); prohibition first in Ibn Hibban #973, where Yusuf ibn Sa'd is joined | al-Rabi' ibn Muslim only (R19, R20) |
| Ibn Sirin | R23 | None (single line) | Command first, with the ability clause on the prohibition | No |
| 'Abd al-Rahman ibn Abi 'Amrah | R24 | None (single line) | Prohibition first | No |
| The uncle of al-Harith | R25 | None (single line) | Prohibition first | No |
| al-Walid ibn Rabah | R26 | None (single line) | Command first | No |

The strand of al-Mughirah (R27) is one line from the Companion to al-Tabarani, with the command first.

## Deterministic ICMA Metrics
- Script: automated chain analysis, run on 2026-12-23. The `validate` command: 0 errors, 0 warnings.
- Routes 27; unique nodes 93 (92 excluding the Prophet ﷺ); 2 direct Companion branches; 10 collections.
- Analyzer Jaccard: intra-branch `0.239` vs. cross-branch `0.263`, over the 26 routes of Abu Hurayrah grouped by his students. **These two figures are not a fair measure of the wording.** R2, R3, R6, R13, R14 and R21 have only Muslim's short joined text, R11 has only "مثله سواء", and R18 has only an added sentence.
- **Figures renewed (2026-12-23):** the analyzer no longer joins Arabic punctuation to the word before it, so the figures rose: 0.225 to 0.239; 0.24 to 0.263; 0.392 to 0.432; 0.362 to 0.409. The texts, the routes and the grouping did not change, and in no version does the higher of the two figures change.
- Supplementary run by the folio writer with the analyzer's own functions, over the 18 routes of Abu Hurayrah that have their own text (R1, R4, R5, R7 to R10, R12, R15 to R17, R19, R20, R22 to R26): intra-branch `0.432` vs. cross-branch `0.409`. The difference is small, so the branches are better told apart by the opening, the order of clauses and the verbs than by this score.
- **Common Link check against the tree (folio writer).** The analyzer names Abu Hurayrah (11 direct students, 26 routes). The count is right, but he is the reporting Companion, so this is the source of the report and not evidence of a later origin. R27 does not pass through him.
- **Partial Common Links of note, checked by hand against the chains:** Abu al-Zinad (5 students, 5 routes, one line above him), al-A'mash (4 students, 5 routes), Muhammad ibn Ziyad (3 students, 4 routes), Ibn 'Ajlan (3 students, 4 routes, two teachers), al-Layth (3 students, 4 routes, three teachers), al-Zuhri (2 students, 3 routes, two teachers).
- **Analyzer wording to read with care:** its horizon line speaks of two Companion branches. The second is a single strand with an unidentified man, so it does not support a comparison between Companions.
- The JSON keeps `icma_lens.common_link_id` as `COMP_ABU_HURAYRAH` so that the page agrees with the analyzer, and the horizon and findings texts state this caution in public.
- **Tree simplifications (joined chains drawn through one teacher each):** R10 and R11 are drawn through Abu Salamah and R12 through Ibn al-Musayyib, though al-Zuhri has both in all three. R13 is drawn through Abu Kurayb; Ibn Abi Shaybah is joined there and drawn in R16. R23 is drawn through Ayyub; Hisham ibn Hassan and Hammad's second chain through Muhammad ibn Ziyad are not drawn. `NAR_HISHAM_HASSAN` therefore has evidence in `02` but no entry in the folio JSON, the registry or `sources-index.json`.
- **Sample tag:** `[Preliminary ICMA: Partial Sample]`.

## Scholarly Critiques and Nuances
1. **The wording of 40 Nawawi (R10).** Ibn Rajab: "هذا الحديث بهذا اللفظ خرجه مسلم وحده من رواية الزهري عن سعيد بن المسيب وأبي سلمة، كلاهما عن أبي هريرة" (https://app.turath.io/book/10443?page=243). The printed Muslim has "فافعلوا منه" (https://app.turath.io/book/1727?page=6047) where al-Nawawi has "فأتوا منه". The folio shows Muslim's text. Al-Bazzar has "فأتوا منه" from the same al-Zuhri (R12), and al-Tabarani has "فافعلوا" from Ibn al-Had (al-Awsat #8773).
2. **The broken chain of al-Zuhri.** Musannaf #21444 (`84/5180` and `84/5181`): 'Abd al-Razzaq, Ma'mar, al-Zuhri, from Abu Hurayrah directly, opening "اتركوني ما تركتكم". The Musnad editors: "وهذا منقطع، فإن الزهري لم يدرك أبا هريرة" (`25794/5902`; they number it 20372). Yunus and Ibn al-Had give the joined form (R10 to R12). So Ma'mar has another opening from al-Zuhri, and the "ما نهيتكم" opening is that of the joined version only.
3. **The report of Tawus.** Musannaf #21445 (`84/5181`): Ma'mar, Ibn Tawus, his father, from the Prophet ﷺ. The Musnad editors: "وهذا مرسل" (`25794/5902`).
4. **The inverted clause (R23).** "وإذا نهيتكم عن شيء فاجتنبوه ما استطعتم". Al-Haythami: "هو في الصحيح بعكس هذا. رواه الطبراني في الأوسط، ورجاله ثقات" (`61/153`). Hammad gives one text for Ibn Sirin and Muhammad ibn Ziyad, and his texts in Ahmad #9780 and #10028 have the usual order, so the place of the slip is not known. Ahmad on Hammad from Ayyub: "وحماد بن سلمة أقدم سماعا من أيوب", adding that Hammad ibn Zayd knew his Hadith better (`3722/3483`). Both Ayyub and Hisham are strong in Ibn Sirin.
5. **Al-Tabarani's claim of singularity in R23, and Rawh ibn Aslam.** Al-Tabarani: "لم يروه عن أيوب إلا حماد، ولا رواه عن حماد إلا علي" (`28171/2804`). Al-Harawi, Dhamm al-Kalam #29 (`1427/34`), has Rawh ibn Aslam beside 'Ali al-Lahiqi from Hammad; the text there stops before the command and prohibition pair. Rawh (not in the tree):
   - Taqrib #1960, 1/211 (https://app.turath.io/book/8609?page=137): "روح ابن أسلم الباهلي أبو حاتم البصري ضعيف من التاسعة مات سنة مائتين ت".
   - Tahdhib al-Kamal #1928, 9/231 to 233: he narrates from Hammad ibn Salamah, "وحماد بن سلمة (ت)" (`3722/4473`). 'Affan: "روح بن أسلم كذاب" (`3722/4473`). Ibn Ma'in: "ليس بذاك، لم يكن من أهل الكذب" (`3722/4473`). Abu Hatim: "لين الحديث يتكلم فيه" (`3722/4474`). Ibn Hibban listed him in al-Thiqat.
   - Mizan #2798, 2/57 (https://app.turath.io/book/1692?page=724). Al-Bukhari: "يتكلمون فيه". Al-Nasa'i: "ضعيف".
   - Result: weak. 'Affan's charge of lying is not supported by Ibn Ma'in's wording. His parallel is light support only and does not firmly answer al-Tabarani's remark.
6. **R1, Ibn Abi Uways from Malik.** Ibn 'Adi: "روى عن خاله مالك أحاديث غرائب، لا يتابعه أحد عليه" (`3722/1144`, footnote mark left out). Al-Daraqutni: "لا أختاره في الصحيح" (`1692/223`). Al-Bukhari relied on him. R4 and R5 have the same text in substance from Abu al-Zinad, and Muslim has two more chains from him.
7. **R4, Ibn Ishaq.** The chain has only "محمد". That he is Ibn Ishaq rests on the Musnad editors' note, "محمد بن إسحاق قد توبع" (`25794/6045`). Ibn 'Ajlan also narrates from Abu al-Zinad (`3722/7407`), so the teacher and student pair alone does not exclude him. Ibn Ishaq concealed sources and has "عن" here with no stated hearing.
8. **R5, 'Abd al-Rahman ibn Ishaq from Abu al-Zinad.** Ahmad: "روى عن أبي الزناد أحاديث منكرة" (`3722/8516`). Al-Dhahabi repeats this (`1692/1214`). The text agrees with Malik and Ibn Ishaq. Husayn Asad: "إسناده حسن".
9. **R16, Sharik's short text.** It comes from a narrator whose memory was criticised, and the entries do not say when Ibn Abi Shaybah heard him. Jarir (R17) and Ibn Numayr (Ahmad #10429) have the full text from al-A'mash.
10. **R18 depends on R9.** "قال ابن عجلان" follows straight after R9, so the chain from Ibn Hibban up to Ibn 'Ajlan is the same. The added sentence is in no other route here.
11. **The Hajj occasion (R19, R20).** Only al-Rabi' ibn Muslim has it from Muhammad ibn Ziyad; Shu'bah and Hammad do not. Abu Dawud on al-Rabi': "هو أروى الناس عن محمد بن زياد" (`3722/4344`). No critic was found who rejects the addition.
12. **Qur'an.** Ibn Hibban #973 and Ibn Khuzaymah #2508 add that al-Ma'idah 5:101 came down about the question. The verse is quoted once, under R19 in `01-routes-evidence.md`, as checked against the Uthmani Hafs text (quran.ai). Muslim and al-Nasa'i do not have this addition.
13. **R24, Surayj and Fulayh.** "سريج" is Surayj ibn al-Nu'man: settled by Ahmad #10251, which names him in full in the same chain (`25794/7916`). The route rests on Fulayh, who is disputed; Ibn 'Adi mentions this chain by name and calls him "لا بأس به" (`3722/12209`).
14. **R25, the uncle.** He stays unnamed. Readings: 'Abd Allah ibn al-Mughirah (Ibn Hibban), al-Harith (al-Mizzi, "يقال"), 'Iyad ibn 'Abd Allah (Ibn Mandah). Only Ibn Hibban's listing supports him in the sources checked [Needs Primary Verification].
15. **R26, Abu 'Amir.** Settled as Abu 'Amir al-'Aqadi (`NAR_ABU_AMIR_AQADI`, Taqrib #4199). His entry in Tahdhib al-Kamal lists "وكثير بن زيد (ت ق)" (`3722/9400`) and Muhammad ibn Ma'mar al-Bahrani (`3722/9401`); the entries of Kathir (`3722/12627`) and al-Bahrani (`3722/14235`) name him with his ascription.
16. **R27, the strand of al-Mughirah.**
   - Al-Tabarani: "لم يرو هذا الحديث عن منصور إلا عمار بن رزيق، تفرد به أبو الجواب" (`28171/6316`).
   - "منصور" is Mansur ibn al-Mu'tamir (`NAR_MANSUR`, Taqrib #6908): settled. His entry lists "وعامر الشعبي" (`3722/15523`, with the symbol "(ع)" at the top of `3722/15524`) and "وعمار بن رزيق (م سي)" (`3722/15525`); the entry of 'Ammar names him in full (`3722/10837`).
   - **Possible hidden defect, Mansur from al-Sha'bi:** the editor's note on `3722/15523` quotes Ibn Ma'in through al-Duri: "لم يسمع من الشعبي، وحماد قد سمع من الشعبي". Al-Mizzi himself marks the link with the symbol of the six books. R27 has "عن" at this link. Ibn Ma'in's words were read only in that note, not in his Tarikh [Needs Primary Verification].
   - **al-Husayn ibn Mansur al-Tirmidhi stays unidentified and ungraded.** The closest candidate is Abu 'Ali al-Baghdadi al-Raqqi (Taqrib #1355), whose chain in Tarikh Baghdad (`736/4861`) matches R27 from Abu al-Jawwab upward. This is a lead only, and his grade is not borrowed [Needs Primary Verification].
17. **Open death years.** 'Ali al-Lahiqi: 227 (Ibn Sa'd), 228 (al-Dhahabi) or 229 AH (Ibn Hibban); the registry sorts him under 227 and tags it. No year was found for 'Ajlan, al-Mughirah al-Hizami, 'Abd al-Rahman ibn Ishaq, Muhammad ibn Miskin, Muhammad ibn Ziyad, Hilal ibn 'Ali, 'Abd al-Rahman ibn Abi 'Amrah, the uncle, al-Husayn ibn Mansur or Warrad [Needs Primary Verification].
18. **Grades that are not a word of the Taqrib.** 'Abd al-Rahman ibn Abi 'Amrah: Ibn Sa'd's "كان ثقة" (the Taqrib gives no grade word). 'Umar al-Bujayri: al-Dhahabi's "وهو صدوق". Ibrahim al-Waki'i and Ibn Mukram: al-Daraqutni's "ثقة" in Tarikh Baghdad. 'Ali al-Lahiqi: al-Dhahabi's "ثقة صاحب حديث" in the Mizan.

## Registry Decisions (2026-12-23)
Q asked for these to be settled by the practice of the scholars, with notes where anything is unsure.
- **`NAR_ABDULLAH_SALIH`: `weak` changed to `saduq`.** Ibn Hajar: "صدوق كثير الغلط ثبت في كتابه وكانت فيه غفلة" (https://app.turath.io/book/8609?page=234). The archive already grades this kind of Taqrib wording `saduq` (`NAR_FULAYH`, `NAR_MATAR_WARRAQ`).
  - In his favour: Abu Zur'ah "لم يكن عندي ممن يتعمد الكذب، وكان حسن الحديث" (`3722/7591`); Abu Hatim "هو صدوق أمين، ما علمته" (`1692/1107`).
  - Against him: Ahmad "كان أول أمره متماسكا، ثم فسد بأخرة" (`1692/1107`); al-Nasa'i "ليس بثقة" and Salih Jazarah "وهو عندي يكذب في الحديث" (`1692/1108`); Ibn al-Madini "ضربت على حديث عبد الله بن صالح" (`3722/7587`).
  - Ibn 'Adi, between the two: "هو عندي مستقيم الحديث، إلا أنه يقع في أسانيده ومتونه غلط، ولا يتعمد" (`1692/1108`).
  - **Unsure:** how far his decline late in life touches a given report is not known from these pages. R12 does not rest on him alone, because R10 and R11 support its text. Death: 222 AH, with 223 in the Mizan (`1692/1112`).
- **`COL_BAZZAR` renamed** to Musnad al-Bazzar (al-Bahr al-Zakhkhar), the book itself. Kashf al-Astar is al-Haythami's later collection of its extra reports, and stays named only as the source of R22 in Folio 08.
- `COL_ABU_YALA` (the book) and `NAR_ABU_YALA` (the man, a narrator in Folio 09) are separate entries on purpose.

## Analyzer Output (verbatim)
Run of 2026-12-23 after all Hadiths were joined in one archive (automated chain analysis).

## Automated Chain & ICMA Summary: What I Have Forbidden You, Avoid
- **Sample Scope:** `preliminary_partial` (27 primary routes across 10 collections (al-Bukhari, Muslim, al-Tirmidhi, al-Nasa'i, Ibn Majah, Ahmad, Ibn Hibban, al-Bazzar, Abu Ya'la and al-Tabarani's al-Awsat) from the 2 Companions found with this wording: Abu Hurayrah (26 routes through eleven students) and al-Mughirah ibn Shu'bah (1 route). Four other Companions narrate only the Hajj question and are listed below as related witnesses. Joined chains are drawn through one teacher each. More routes from Abu Hurayrah were seen and noted but not drawn, so the tree may grow.)
- **Routes Analyzed:** 27 | **Unique Nodes:** 93 | **Direct Companion Branches:** 2
- **Common Link (CL):** Abu Hurayrah ('Abd al-Rahman ibn Sakhr) (أبو هريرة عبد الرحمن بن صخر, d. 59 AH, 11 direct students)
- **Partial Common Links (PCLs):** Abu Salih Dhakwan al-Samman (2 students), Abu al-Zinad 'Abd Allah ibn Dhakwan (5 students), Sulayman ibn Mihran al-A'mash (4 students), Muhammad ibn Ziyad al-Jumahi (3 students), Muhammad ibn 'Ajlan (3 students), al-Layth ibn Sa'd al-Fahmi (3 students), Ibn Shihab al-Zuhri (2 students), al-Rabi' ibn Muslim al-Jumahi (2 students), Hammad ibn Salamah (2 students), Sufyan ibn 'Uyaynah (2 students), Yazid ibn Harun (2 students), Yunus ibn Yazid al-Ayli (2 students), Abu Mu'awiyah Muhammad ibn Khazim al-Darir (2 students)
- **ICMA Structural Horizon:** Two Companion branches detected; primary Common Link is Abu Hurayrah ('Abd al-Rahman ibn Sakhr) (d. 59 AH, 11 direct students). Check whether the second Companion branch has independent PCL corroboration or is a single strand.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.239` vs. Cross-branch = `0.263`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_ABU_HURAYRAH["Abu Hurayrah ('Abd al-Rahman ibn Sakhr) (d. 59 AH) [CL] / أبو هريرة عبد الرحمن بن صخر"]
    NAR_ARAJ["'Abd al-Rahman ibn Hurmuz al-A'raj (d. 117 AH) / عبد الرحمن بن هرمز الأعرج"]
    NAR_ABU_ZINAD["Abu al-Zinad 'Abd Allah ibn Dhakwan (d. 130 AH) [PCL] / أبو الزناد عبد الله بن ذكوان"]
    NAR_MALIK["Malik ibn Anas (d. 179 AH) / مالك بن أنس"]
    NAR_IBN_ABI_UWAYS["Isma'il ibn Abi Uways (d. 226 AH) / إسماعيل بن أبي أويس"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_MUGHIRAH_HIZAMI["al-Mughirah ibn 'Abd al-Rahman al-Hizami / المغيرة بن عبد الرحمن الحزامي"]
    NAR_QUTAYBAH["Qutaybah ibn Sa'id (d. 240 AH) / قتيبة بن سعيد"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_SUFYAN_UYAYNAH["Sufyan ibn 'Uyaynah (d. 198 AH) [PCL] / سفيان بن عيينة"]
    NAR_IBN_ABI_UMAR["Ibn Abi 'Umar al-'Adani (d. 243 AH) / ابن أبي عمر العدني"]
    NAR_IBN_ISHAQ["Muhammad ibn Ishaq ibn Yasar (d. 150 AH) / محمد بن إسحاق بن يسار"]
    NAR_YAZID_HARUN["Yazid ibn Harun (d. 206 AH) [PCL] / يزيد بن هارون"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_ABD_RAHMAN_ISHAQ_MADANI["'Abd al-Rahman ibn Ishaq al-Madani / عبد الرحمن بن إسحاق المدني"]
    NAR_KHALID_TAHHAN["Khalid ibn 'Abd Allah al-Tahhan (d. 182 AH) / خالد بن عبد الله الطحان الواسطي"]
    NAR_WAHB_BAQIYYAH["Wahb ibn Baqiyyah al-Wasiti (d. 239 AH) / وهب بن بقية الواسطي"]
    COL_ABU_YALA["Musnad Abi Ya'la (d. 307 AH) / مسند أبي يعلى"]
    NAR_HAMMAM_MUNABBIH["Hammam ibn Munabbih al-San'ani (d. 132 AH) / همام بن منبه الصنعاني"]
    NAR_MAMAR_RASHID["Ma'mar ibn Rashid (d. 154 AH) / معمر بن راشد"]
    NAR_ABD_RAZZAQ["'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) / عبد الرزاق بن همام الصنعاني"]
    NAR_MUH_RAFI["Muhammad ibn Rafi' al-Naysaburi (d. 245 AH) / محمد بن رافع النيسابوري"]
    NAR_AJLAN["'Ajlan, client of Fatimah bint 'Utbah / عجلان مولى فاطمة بنت عتبة"]
    NAR_IBN_AJLAN["Muhammad ibn 'Ajlan (d. 148 AH) [PCL] / محمد بن عجلان"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) / يحيى بن سعيد القطان"]
    NAR_LAYTH["al-Layth ibn Sa'd al-Fahmi (d. 175 AH) [PCL] / الليث بن سعد الفهمي"]
    NAR_SHUAYB_LAYTH["Shu'ayb ibn al-Layth ibn Sa'd (d. 199 AH) / شعيب بن الليث بن سعد"]
    NAR_ABD_MALIK_SHUAYB["'Abd al-Malik ibn Shu'ayb ibn al-Layth (d. 248 AH) / عبد الملك بن شعيب بن الليث"]
    NAR_UMAR_BUJAYRI["'Umar ibn Muhammad ibn Bujayr al-Bujayri (d. 311 AH) / عمر بن محمد بن بجير البجيري"]
    COL_IBN_HIBBAN["Sahih Ibn Hibban (d. 354 AH) / صحيح ابن حبان"]
    NAR_ABU_SALAMAH_ABD_RAHMAN["Abu Salamah ibn 'Abd al-Rahman (d. 94 AH) / أبو سلمة بن عبد الرحمن"]
    NAR_ZUHRI["Ibn Shihab al-Zuhri (d. 125 AH) [PCL] / ابن شهاب الزهري"]
    NAR_YUNUS_YAZID["Yunus ibn Yazid al-Ayli (d. 159 AH) [PCL] / يونس بن يزيد الأيلي"]
    NAR_IBN_WAHB["'Abd Allah ibn Wahb (d. 197 AH) / عبد الله بن وهب"]
    NAR_HARMALAH["Harmalah ibn Yahya al-Tujibi (d. 243 AH) / حرملة بن يحيى التجيبي"]
    NAR_YAZID_HAD["Yazid ibn 'Abd Allah ibn al-Had (d. 139 AH) / يزيد بن عبد الله بن الهاد"]
    NAR_MANSUR_SALAMAH["Abu Salamah Mansur ibn Salamah al-Khuza'i (d. 210 AH) / أبو سلمة منصور بن سلمة الخزاعي"]
    NAR_IBN_ABI_KHALAF["Muhammad ibn Ahmad ibn Abi Khalaf (d. 237 AH) / محمد بن أحمد بن أبي خلف"]
    NAR_SAID_MUSAYYIB["Sa'id ibn al-Musayyib (d. 94 AH) / سعيد بن المسيب"]
    NAR_ABDULLAH_SALIH["'Abd Allah ibn Salih al-Juhani (Scribe of al-Layth) (d. 222 AH) / عبد الله بن صالح الجهني كاتب الليث"]
    NAR_MUH_MISKIN["Muhammad ibn Miskin al-Yamami / محمد بن مسكين اليمامي"]
    COL_BAZZAR["Musnad al-Bazzar (al-Bahr al-Zakhkhar) (d. 292 AH) / مسند البزار (البحر الزخار)"]
    NAR_ABU_SALIH["Abu Salih Dhakwan al-Samman (d. 101 AH) [PCL] / أبو صالح ذكوان السمان"]
    NAR_AMASH["Sulayman ibn Mihran al-A'mash (d. 148 AH) [PCL] / سليمان بن مهران الأعمش"]
    NAR_ABU_MUAWIYAH["Abu Mu'awiyah Muhammad ibn Khazim al-Darir (d. 195 AH) [PCL] / أبو معاوية محمد بن خازم الضرير"]
    NAR_ABU_KURAYB["Abu Kurayb Muhammad ibn al-'Ala' (d. 247 AH) / أبو كريب محمد بن العلاء"]
    NAR_ABDULLAH_NUMAYR["'Abd Allah ibn Numayr al-Hamdani (d. 199 AH) / عبد الله بن نمير الهمداني"]
    NAR_MUH_NUMAYR["Muhammad ibn 'Abd Allah ibn Numayr (d. 234 AH) / محمد بن عبد الله بن نمير"]
    NAR_HANNAD["Hannad ibn al-Sari al-Tamimi (d. 243 AH) / هناد بن السري التميمي"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_SHARIK_QADI["Sharik ibn 'Abd Allah al-Nakha'i (d. 177 AH) / شريك بن عبد الله النخعي القاضي"]
    NAR_IBN_ABI_SHAYBAH["Abu Bakr ibn Abi Shaybah (d. 235 AH) / أبو بكر عبد الله بن محمد بن أبي شيبة"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) / جرير بن عبد الحميد الضبي"]
    NAR_MUHAMMAD_SABBAH_JARJARAI["Muhammad ibn al-Sabbah al-Jarjara'i (d. 240 AH) / محمد بن الصباح الجرجرائي"]
    NAR_ZAYD_ASLAM["Zayd ibn Aslam al-'Adawi (d. 136 AH) / زيد بن أسلم العدوي"]
    NAR_MUH_ZIYAD_JUMAHI["Muhammad ibn Ziyad al-Jumahi [PCL] / محمد بن زياد الجمحي"]
    NAR_RABI_MUSLIM["al-Rabi' ibn Muslim al-Jumahi (d. 167 AH) [PCL] / الربيع بن مسلم الجمحي"]
    NAR_ZUHAYR_HARB["Zuhayr ibn Harb (Abu Khaythamah) (d. 234 AH) / زهير بن حرب أبو خيثمة"]
    NAR_ABU_HISHAM_MAKHZUMI["Abu Hisham al-Mughirah ibn Salamah al-Makhzumi (d. 200 AH) / أبو هشام المغيرة بن سلمة المخزومي"]
    NAR_MUH_ABDULLAH_MUKHARRAMI["Muhammad ibn 'Abd Allah al-Mukharrimi (d. 254 AH) / محمد بن عبد الله المخرمي"]
    COL_NASAI["Sunan al-Nasa'i (d. 303 AH) / سنن النسائي"]
    NAR_SHUBAH["Shu'bah ibn al-Hajjaj al-'Ataki (d. 160 AH) / شعبة بن الحجاج العتكي"]
    NAR_MUADH_MUADH["Mu'adh ibn Mu'adh al-'Anbari (d. 196 AH) / معاذ بن معاذ العنبري"]
    NAR_UBAYDULLAH_MUADH["'Ubaydullah ibn Mu'adh al-'Anbari (d. 237 AH) / عبيد الله بن معاذ العنبري"]
    NAR_HAMMAD_SALAMAH["Hammad ibn Salamah (d. 167 AH) [PCL] / حماد بن سلمة"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) / وكيع بن الجراح الرؤاسي"]
    NAR_IBN_SIRIN["Muhammad ibn Sirin (d. 110 AH) / محمد بن سيرين"]
    NAR_AYYUB_SAKHTIYANI["Ayyub al-Sakhtiyani (d. 131 AH) / أيوب السختياني"]
    NAR_ALI_UTHMAN_LAHIQI["'Ali ibn 'Uthman al-Lahiqi (d. 227 AH) / علي بن عثمان اللاحقي"]
    NAR_IBRAHIM_TABARANI_SHAYKH["Ibrahim ibn Ahmad ibn 'Umar al-Waki'i (d. 289 AH) / إبراهيم بن أحمد بن عمر الوكيعي"]
    COL_TABARANI_AWSAT["al-Mu'jam al-Awsat (al-Tabarani) (d. 360 AH) / المعجم الأوسط للطبراني"]
    NAR_ABD_RAHMAN_ABI_AMRAH["'Abd al-Rahman ibn Abi 'Amrah al-Ansari / عبد الرحمن بن أبي عمرة الأنصاري"]
    NAR_HILAL_ALI["Hilal ibn 'Ali al-'Amiri / هلال بن علي العامري"]
    NAR_FULAYH["Fulayh ibn Sulayman al-Khuza'i (d. 168 AH) / فليح بن سليمان الخزاعي"]
    NAR_SURAYJ_NUMAN["Surayj ibn al-Nu'man al-Jawhari (d. 217 AH) / سريج بن النعمان الجوهري"]
    NAR_UNCLE_HARITH_DHUBAB["The paternal uncle of al-Harith ibn Abi Dhubab / عم الحارث بن أبي ذباب"]
    NAR_HARITH_DHUBAB["al-Harith ibn 'Abd al-Rahman ibn Abi Dhubab (d. 146 AH) / الحارث بن عبد الرحمن بن أبي ذباب"]
    NAR_HATIM_ISMAIL["Hatim ibn Isma'il al-Madani (d. 186 AH) / حاتم بن إسماعيل المدني"]
    NAR_MUH_ABBAD_MAKKI["Muhammad ibn 'Abbad ibn al-Zibriqan al-Makki (d. 234 AH) / محمد بن عباد بن الزبرقان المكي"]
    NAR_WALID_RABAH["al-Walid ibn Rabah al-Madani (d. 117 AH) / الوليد بن رباح المدني"]
    NAR_KATHIR_ZAYD["Kathir ibn Zayd al-Aslami (d. 158 AH) / كثير بن زيد الأسلمي"]
    NAR_ABU_AMIR_AQADI["Abu 'Amir al-'Aqadi (d. 204 AH) / أبو عامر العقدي"]
    NAR_MUH_MAMAR_BAHRANI["Muhammad ibn Ma'mar al-Bahrani (d. 250 AH) / محمد بن معمر البحراني"]
    COMP_MUGHIRAH["al-Mughirah ibn Shu'bah al-Thaqafi (d. 50 AH) / المغيرة بن شعبة الثقفي"]
    NAR_WARRAD["Warrad, scribe of al-Mughirah / وراد كاتب المغيرة بن شعبة"]
    NAR_SHABI["'Amir ibn Sharahil al-Sha'bi / عامر بن شراحيل الشعبي"]
    NAR_MANSUR["Mansur ibn al-Mu'tamir al-Sulami (d. 132 AH) / منصور بن المعتمر السلمي"]
    NAR_AMMAR_RUZAYQ["'Ammar ibn Ruzayq al-Dabbi (d. 159 AH) / عمار بن رزيق الضبي"]
    NAR_ABU_JAWWAB["Abu al-Jawwab al-Ahwas ibn Jawwab (d. 211 AH) / أبو الجواب الأحوص بن جواب"]
    NAR_HUSAYN_MANSUR_TIRMIDHI["al-Husayn ibn Mansur al-Tirmidhi / الحسين بن منصور الترمذي"]
    NAR_IBN_MUKRAM["Muhammad ibn al-Husayn ibn Mukram (d. 309 AH) / محمد بن الحسين بن مكرم"]
    COMP_ABU_HURAYRAH --> NAR_ABD_RAHMAN_ABI_AMRAH
    COMP_ABU_HURAYRAH --> |2 routes| NAR_ABU_SALAMAH_ABD_RAHMAN
    COMP_ABU_HURAYRAH --> |6 routes| NAR_ABU_SALIH
    COMP_ABU_HURAYRAH --> |3 routes| NAR_AJLAN
    COMP_ABU_HURAYRAH --> |5 routes| NAR_ARAJ
    COMP_ABU_HURAYRAH --> NAR_HAMMAM_MUNABBIH
    COMP_ABU_HURAYRAH --> NAR_IBN_SIRIN
    COMP_ABU_HURAYRAH --> |4 routes| NAR_MUH_ZIYAD_JUMAHI
    COMP_ABU_HURAYRAH --> NAR_SAID_MUSAYYIB
    COMP_ABU_HURAYRAH --> NAR_UNCLE_HARITH_DHUBAB
    COMP_ABU_HURAYRAH --> NAR_WALID_RABAH
    COMP_MUGHIRAH --> NAR_WARRAD
    NAR_ABDULLAH_NUMAYR --> NAR_MUH_NUMAYR
    NAR_ABDULLAH_SALIH --> NAR_MUH_MISKIN
    NAR_ABD_MALIK_SHUAYB --> |2 routes| NAR_UMAR_BUJAYRI
    NAR_ABD_RAHMAN_ABI_AMRAH --> NAR_HILAL_ALI
    NAR_ABD_RAHMAN_ISHAQ_MADANI --> NAR_KHALID_TAHHAN
    NAR_ABD_RAZZAQ --> NAR_MUH_RAFI
    NAR_ABU_AMIR_AQADI --> NAR_MUH_MAMAR_BAHRANI
    NAR_ABU_HISHAM_MAKHZUMI --> NAR_MUH_ABDULLAH_MUKHARRAMI
    NAR_ABU_JAWWAB --> NAR_HUSAYN_MANSUR_TIRMIDHI
    NAR_ABU_KURAYB --> COL_MUSLIM
    NAR_ABU_MUAWIYAH --> NAR_ABU_KURAYB
    NAR_ABU_MUAWIYAH --> NAR_HANNAD
    NAR_ABU_SALAMAH_ABD_RAHMAN --> |2 routes| NAR_ZUHRI
    NAR_ABU_SALIH --> |5 routes| NAR_AMASH
    NAR_ABU_SALIH --> NAR_ZAYD_ASLAM
    NAR_ABU_ZINAD --> NAR_ABD_RAHMAN_ISHAQ_MADANI
    NAR_ABU_ZINAD --> NAR_IBN_ISHAQ
    NAR_ABU_ZINAD --> NAR_MALIK
    NAR_ABU_ZINAD --> NAR_MUGHIRAH_HIZAMI
    NAR_ABU_ZINAD --> NAR_SUFYAN_UYAYNAH
    NAR_AJLAN --> |3 routes| NAR_IBN_AJLAN
    NAR_ALI_UTHMAN_LAHIQI --> NAR_IBRAHIM_TABARANI_SHAYKH
    NAR_AMASH --> NAR_ABDULLAH_NUMAYR
    NAR_AMASH --> |2 routes| NAR_ABU_MUAWIYAH
    NAR_AMASH --> NAR_JARIR_ABD_HAMID
    NAR_AMASH --> NAR_SHARIK_QADI
    NAR_AMMAR_RUZAYQ --> NAR_ABU_JAWWAB
    NAR_ARAJ --> |5 routes| NAR_ABU_ZINAD
    NAR_AYYUB_SAKHTIYANI --> NAR_HAMMAD_SALAMAH
    NAR_FULAYH --> NAR_SURAYJ_NUMAN
    NAR_HAMMAD_SALAMAH --> NAR_ALI_UTHMAN_LAHIQI
    NAR_HAMMAD_SALAMAH --> NAR_WAKI_JARRAH
    NAR_HAMMAM_MUNABBIH --> NAR_MAMAR_RASHID
    NAR_HANNAD --> COL_TIRMIDHI
    NAR_HARITH_DHUBAB --> NAR_HATIM_ISMAIL
    NAR_HARMALAH --> COL_MUSLIM
    NAR_HATIM_ISMAIL --> NAR_MUH_ABBAD_MAKKI
    NAR_HILAL_ALI --> NAR_FULAYH
    NAR_HUSAYN_MANSUR_TIRMIDHI --> NAR_IBN_MUKRAM
    NAR_IBN_ABI_KHALAF --> COL_MUSLIM
    NAR_IBN_ABI_SHAYBAH --> COL_IBN_MAJAH
    NAR_IBN_ABI_UMAR --> COL_MUSLIM
    NAR_IBN_ABI_UWAYS --> COL_BUKHARI
    NAR_IBN_AJLAN --> |2 routes| NAR_LAYTH
    NAR_IBN_AJLAN --> NAR_SUFYAN_UYAYNAH
    NAR_IBN_AJLAN --> NAR_YAHYA_QATTAN
    NAR_IBN_ISHAQ --> NAR_YAZID_HARUN
    NAR_IBN_MUKRAM --> COL_TABARANI_AWSAT
    NAR_IBN_SIRIN --> NAR_AYYUB_SAKHTIYANI
    NAR_IBN_WAHB --> NAR_HARMALAH
    NAR_IBRAHIM_TABARANI_SHAYKH --> COL_TABARANI_AWSAT
    NAR_JARIR_ABD_HAMID --> NAR_MUHAMMAD_SABBAH_JARJARAI
    NAR_KATHIR_ZAYD --> NAR_ABU_AMIR_AQADI
    NAR_KHALID_TAHHAN --> NAR_WAHB_BAQIYYAH
    NAR_LAYTH --> NAR_ABDULLAH_SALIH
    NAR_LAYTH --> NAR_MANSUR_SALAMAH
    NAR_LAYTH --> |2 routes| NAR_SHUAYB_LAYTH
    NAR_MALIK --> NAR_IBN_ABI_UWAYS
    NAR_MAMAR_RASHID --> NAR_ABD_RAZZAQ
    NAR_MANSUR --> NAR_AMMAR_RUZAYQ
    NAR_MANSUR_SALAMAH --> NAR_IBN_ABI_KHALAF
    NAR_MUADH_MUADH --> NAR_UBAYDULLAH_MUADH
    NAR_MUGHIRAH_HIZAMI --> NAR_QUTAYBAH
    NAR_MUHAMMAD_SABBAH_JARJARAI --> COL_IBN_MAJAH
    NAR_MUH_ABBAD_MAKKI --> COL_ABU_YALA
    NAR_MUH_ABDULLAH_MUKHARRAMI --> COL_NASAI
    NAR_MUH_MAMAR_BAHRANI --> COL_BAZZAR
    NAR_MUH_MISKIN --> COL_BAZZAR
    NAR_MUH_NUMAYR --> COL_MUSLIM
    NAR_MUH_RAFI --> COL_MUSLIM
    NAR_MUH_ZIYAD_JUMAHI --> NAR_HAMMAD_SALAMAH
    NAR_MUH_ZIYAD_JUMAHI --> |2 routes| NAR_RABI_MUSLIM
    NAR_MUH_ZIYAD_JUMAHI --> NAR_SHUBAH
    NAR_QUTAYBAH --> COL_MUSLIM
    NAR_RABI_MUSLIM --> NAR_ABU_HISHAM_MAKHZUMI
    NAR_RABI_MUSLIM --> NAR_YAZID_HARUN
    NAR_SAID_MUSAYYIB --> NAR_ZUHRI
    NAR_SHABI --> NAR_MANSUR
    NAR_SHARIK_QADI --> NAR_IBN_ABI_SHAYBAH
    NAR_SHUAYB_LAYTH --> |2 routes| NAR_ABD_MALIK_SHUAYB
    NAR_SHUBAH --> NAR_MUADH_MUADH
    NAR_SUFYAN_UYAYNAH --> COL_AHMAD
    NAR_SUFYAN_UYAYNAH --> NAR_IBN_ABI_UMAR
    NAR_SURAYJ_NUMAN --> COL_AHMAD
    NAR_UBAYDULLAH_MUADH --> COL_MUSLIM
    NAR_UMAR_BUJAYRI --> |2 routes| COL_IBN_HIBBAN
    NAR_UNCLE_HARITH_DHUBAB --> NAR_HARITH_DHUBAB
    NAR_WAHB_BAQIYYAH --> COL_ABU_YALA
    NAR_WAKI_JARRAH --> COL_AHMAD
    NAR_WALID_RABAH --> NAR_KATHIR_ZAYD
    NAR_WARRAD --> NAR_SHABI
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAZID_HAD --> NAR_LAYTH
    NAR_YAZID_HARUN --> COL_AHMAD
    NAR_YAZID_HARUN --> NAR_ZUHAYR_HARB
    NAR_YUNUS_YAZID --> NAR_IBN_WAHB
    NAR_YUNUS_YAZID --> NAR_LAYTH
    NAR_ZAYD_ASLAM --> NAR_IBN_AJLAN
    NAR_ZUHAYR_HARB --> COL_MUSLIM
    NAR_ZUHRI --> NAR_YAZID_HAD
    NAR_ZUHRI --> |2 routes| NAR_YUNUS_YAZID
    PROPHET --> |26 routes| COMP_ABU_HURAYRAH
    PROPHET --> COMP_MUGHIRAH
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_ABU_HURAYRAH fill:#0f766e,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_ARAJ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_ZINAD fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MALIK fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_UWAYS fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUGHIRAH_HIZAMI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_QUTAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SUFYAN_UYAYNAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_ABI_UMAR fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBN_ISHAQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_YAZID_HARUN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABD_RAHMAN_ISHAQ_MADANI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_KHALID_TAHHAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_WAHB_BAQIYYAH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_YALA fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAMMAM_MUNABBIH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MAMAR_RASHID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_RAZZAQ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_RAFI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AJLAN fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBN_AJLAN fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_LAYTH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SHUAYB_LAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_MALIK_SHUAYB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UMAR_BUJAYRI fill:#0369a1,stroke:#075985,color:#ffffff
    style COL_IBN_HIBBAN fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_SALAMAH_ABD_RAHMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ZUHRI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_YUNUS_YAZID fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_WAHB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HARMALAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_YAZID_HAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MANSUR_SALAMAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_ABI_KHALAF fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SAID_MUSAYYIB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_SALIH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUH_MISKIN fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BAZZAR fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_SALIH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_AMASH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_MUAWIYAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_KURAYB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HANNAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SHARIK_QADI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_IBN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUHAMMAD_SABBAH_JARJARAI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ZAYD_ASLAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_ZIYAD_JUMAHI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_RABI_MUSLIM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ZUHAYR_HARB fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABU_HISHAM_MAKHZUMI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_ABDULLAH_MUKHARRAMI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_NASAI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SHUBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUADH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UBAYDULLAH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HAMMAD_SALAMAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_SIRIN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AYYUB_SAKHTIYANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ALI_UTHMAN_LAHIQI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBRAHIM_TABARANI_SHAYKH fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TABARANI_AWSAT fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABD_RAHMAN_ABI_AMRAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HILAL_ALI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_FULAYH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_SURAYJ_NUMAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UNCLE_HARITH_DHUBAB fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_HARITH_DHUBAB fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HATIM_ISMAIL fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_MUH_ABBAD_MAKKI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_WALID_RABAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_KATHIR_ZAYD fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABU_AMIR_AQADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_MAMAR_BAHRANI fill:#0369a1,stroke:#075985,color:#ffffff
    style COMP_MUGHIRAH fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_WARRAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHABI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MANSUR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AMMAR_RUZAYQ fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABU_JAWWAB fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_HUSAYN_MANSUR_TIRMIDHI fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_IBN_MUKRAM fill:#15803d,stroke:#166534,color:#ffffff
```

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** Musnad al-Bazzar (al-Bahr al-Zakhkhar): death year none to 292.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 14 narrators.
