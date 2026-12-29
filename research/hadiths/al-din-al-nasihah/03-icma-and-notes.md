# ICMA and Notes: `al-din-al-nasihah`

## Companion Census Evidence
- **Mapped (4, under the 5 Companion cap):**
  - Tamim al-Dari (`COMP_TAMIM_DARI`), tier `sahih`: R1 to R16 (Muslim, Abu Dawud, al-Nasa'i, Ahmad, al-Humaydi).
  - Abu Hurayrah (`COMP_ABU_HURAYRAH`), tier `reported`: R17 to R20 (al-Tirmidhi, Ahmad, al-Nasa'i), all through Muhammad ibn 'Ajlan.
  - Ibn 'Umar (`COMP_IBN_UMAR`), tier `reported`: R21, R22 (al-Darimi, al-Bazzar via Kashf al-Astar), both through Hisham ibn Sa'd and Ja'far ibn 'Awn.
  - Ibn 'Abbas (`COMP_IBN_ABBAS`), tier `reported`: R23, R24 (Ahmad, al-Tabarani's al-Mu'jam al-Kabir), both through Ibn Thawban.
- **Search scope (census scout):** full-text search for «الدين النصيحة» in Muslim `1727`, Abu Dawud `117359`, al-Nasa'i `1339`, Ahmad `25794`, al-Bukhari `735`, al-Tirmidhi `1435`, al-Darimi `21795` (hits); Ibn Majah `1194`, Ibn Abi Shaybah `333` and 'Abd al-Razzaq `84` (no hit; the 'Abd al-Razzaq result was the editor's preface). Al-Humaydi `8493` was found by the research check (R16). Malik, al-Tayalisi and al-Daraqutni's 'Ilal were not searched [Needs Primary Verification].
- **Al-Bukhari:** the wording is a chapter title after #56 (book `735`, page_id `110`) without a chain; Ibn Hajar (Fath 1/137, quoted by the Abu Dawud editor, book `117359`, page_id `4189`): «لم يخرجه مسندًا في هذا الكتاب، لكلونه [sic: لكلونه في نص تراث] على غير شرطه». Recorded as a note in `01-routes-evidence.md`, not a route.
- **Remaining Companions (reported, not mapped; 5 total, `total_reported` = 9):**
  - Thawban: Ibn Abi Hatim, al-'Ilal #2020 (book `1350`, page_ids `3000` to `3001`), wording «رأس الدين النصيحة», chain Ayyub ibn Suwayd from Umayyah ibn Yazid from Abu al-Musabbih al-Maqra'i from Thawban; Abu Hatim judges it rejected («هَذَا حديثٌ منكرٌ»). Also cited by al-Tirmidhi (#1926) and Ibn Hajar (*Taghliq al-Ta'liq* 2/61).
  - Abu Umamah: cited by Ibn Hajar (*Taghliq al-Ta'liq* 2/61, quoted in `1350:3001` fn 1: «وفي الباب عن ثوبان، وأبي أمامة، وحذيفة بن اليمان، وأسانيدهم ضعيفة») [Needs Primary Verification].
  - Hudhayfah ibn al-Yaman: cited by Ibn Hajar (*Taghliq al-Ta'liq* 2/61, quoted in `1350:3001` fn 1: «وأسانيدهم ضعيفة») [Needs Primary Verification].
  - Jarir ibn 'Abd Allah: named by al-Tirmidhi on the topic; his known report (the pledge of sincere counsel to every Muslim) is likely a different Hadith.
  - Abu Yazid, father of Hakim: named by al-Tirmidhi as Hakim ibn Abi Yazid from his father; source not located.
- **Not traced (route budget R24):** al-Bazzar #61 (Ibn 'Abbas via Muhammad ibn Muslim al-Ta'ifi, book `12862`, page_id `45` to `46`); Abu Ya'la #2372 (cited by the Ahmad editors, not opened); al-Bayhaqi's *al-Madkhal* (`39268:862`, #1694 Tamim via al-Shafi'i from Ibn 'Uyaynah AND #1695 Ibn 'Umar via Ja'far ibn 'Awn from Hisham ibn Sa'd); Muhammad ibn Nasr (`13087:855`, #756: a `mursal` Zayd ibn Aslam report via Ibn Abi Fudayk AND the Ja'far ibn 'Awn Ibn 'Umar report); and Muhammad ibn Nasr (`13087:853`, #754: an Abu Hurayrah parallel via Sulayman ibn Bilal from Ibn 'Ajlan combining al-Qa'qa' and 'Ubayd Allah ibn Miqsam); Ibn Hibban not searched.
- **Excluded after reading:** Ahmad #16943, #16944, #16948 (different Hadiths); Ahmad #3280 (the Ibn Abi Mulaykah chain the plan expected; a different Hadith). The Ibn 'Abbas route is Ahmad #3281.

## Branch Map Under Suhayl ibn Abi Salih (Common Link)
| Student of Suhayl | Routes | Wording | Next tier |
| :--- | :--- | :--- | :--- |
| Sufyan ibn 'Uyaynah | R1, R6, R12, R13, R16 (plus R2, R7, R14 through 'Amr ibn Dinar, al-Qa'qa' and Abu Salih) | «ولنبيه» (R12, R16), «ولأئمة المؤمنين» (R12 only; R1, R6, R7, R16 say «المسلمين»), threefold repetition (R12, R16) | 4 students: Muhammad ibn 'Abbad (Muslim; 'Abd Allah ibn Ahmad), Muhammad ibn Mansur (al-Nasa'i), Ahmad, al-Humaydi |
| Sufyan al-Thawri | R3, R8, R9, R10, R11, R15 | «ولرسوله» and «ولأئمة المسلمين» | 4 students: Ibn Mahdi (Muhammad ibn Hatim to Muslim; Ya'qub al-Dawraqi to al-Nasa'i; Ahmad), Yahya al-Qattan, 'Abd al-Razzaq, Waki' |
| Rawh ibn al-Qasim | R4 | Adds that Suhayl heard 'Ata' while 'Ata' told it to Abu Salih | Yazid ibn Zuray', Umayyah ibn Bistam, Muslim |
| Zuhayr ibn Mu'awiyah | R5 | Abu Dawud's text | Ahmad ibn Yunus, Abu Dawud |

## Deterministic ICMA Metrics
- Script: automated chain analysis, run on 2026-12-21 (Wave 4 Part 2, after renaming `NAR_YAQUB_DAWRAQI` to `NAR_YAQUB_IBRAHIM_DAWRAQI`). automated validation checks: PASSED with 3 chronology notes (R2, R7, R14: 'Ata' ibn Yazid d. 105 above Abu Salih d. 101; a teacher who outlived his student, not an error).
- Routes 24; unique nodes 56 (55 excluding the Prophet ﷺ); 4 direct Companion branches; 9 collections.
- Analyzer Jaccard: intra-branch `0.360` vs. cross-branch `0.313`. Several routes are given by referral («فذكر مثله», R11, R13) or are short («الدين النصيحة» alone, R22), which narrows the gap.
- **Figures renewed (2026-12-23):** the analyzer no longer joins Arabic punctuation to the word before it, so the figures rose: 0.331 to 0.360; 0.295 to 0.313. The texts, the routes and the grouping did not change, and in no version does the higher of the two figures change.
- **Common Link check against the tree (folio writer):** the analyzer names Suhayl ibn Abi Salih (4 direct students) as Common Link. This matches the tree: his 4 students in the JSON are Ibn 'Uyaynah, al-Thawri, Rawh ibn al-Qasim and Zuhayr ibn Mu'awiyah, and 13 of the 24 routes pass through him (R1, R3 to R6, R8 to R13, R15, R16). The JSON `icma_lens.common_link_id` is `NAR_SUHAYL_ABU_SALIH`. 'Ata' ibn Yazid carries all 16 Tamim routes but has only 2 students in the tree (Suhayl and, implicitly, Abu Salih), so he is correctly a Partial Common Link. The three other Companion strands do not reach Suhayl.
- **Partial Common Links of note:** Ibn 'Uyaynah (4 students), al-Thawri (4), Ibn Mahdi (3), Ibn 'Ajlan (3, the whole Abu Hurayrah strand), Ja'far ibn 'Awn (2, the whole Ibn 'Umar strand), Ibn Thawban (2, the whole Ibn 'Abbas strand). The analyzer also lists Companions with 2 students (Ibn 'Umar, Ibn 'Abbas) as PCLs; these come from joined or variant chains, not independent students.
- **Analyzer quirks:** the CL line prints «d. None AH» because Suhayl's death year is null in the JSON (died in al-Mansur's caliphate, 136 to 158 AH); the Sample Scope line prints empty parentheses. Neither affects the tree. Rerun on 2026-12-22 after the narrator check: all metrics are unchanged; the tree colour of `NAR_HUSAYN_ISHAQ_TUSTARI` differs, and the Sample Scope line is now printed in full.
- **Tree simplifications:** joined chains are drawn through one teacher each: R19 (Zayd ibn Aslam drawn, al-Qa'qa' paired), R20 (Sumayy drawn; al-Qa'qa' paired and 'Ubayd Allah ibn Miqsam not drawn), R21 and R22 (Hisham's Zayd ibn Aslam and Nafi' drawn as two routes). The Abu Salih to 'Ata' edge in R2, R7 and R14 is inferred from Suhayl's words «سمعته من الذي سمعه منه أبي» [Needs Primary Verification].
- **Sample tag:** `[Preliminary ICMA: Partial Sample]`. The authentic strand is single from Tamim to 'Ata' ibn Yazid to Suhayl, so the tree dates circulation to Suhayl (first half of the second century AH, Madinah) and is structurally silent above him. The other three Companion strands each converge on a narrator the critics blame, so they do not test the upper strand independently.

## Scholarly Critiques and Nuances
1. **Al-Bukhari on the whole Hadith.** Al-Tarikh al-Awsat 2/35, quoted by the Risalah editors (Ahmad book `25794`, page_ids `6427` and `13440`; al-Nasa'i book `1339`, page_id `3077`): «فمدار الحديث كله على تميم، ولم يصح عن أحد غير تميم».
2. **Ibn 'Ajlan's Abu Hurayrah chain (R17 to R20).** Muhammad ibn Nasr, Ta'zim Qadr al-Salah 2/684 to 685 (book `13087`, page_id `849`, context `#750` on `13087:848`; quoted at Ahmad page_id `6427`): «حديث ابن عجلان عن القعقاع عن أبي صالح عن أبي هريرة غلط، إنما حدَّث أبو صالح عن أبي هريرة عن النبي ﷺ بهذا الحديث "إن الله يرضى لكم ثلاثًا..."، وعطاء بن يزيد حاضر ذلك، فحدثهم عطاء بن يزيد، عن تميم الداري». Al-Daraqutni, al-'Ilal 10/118 (quoted at al-Nasa'i page_id `3077`): «الصواب عن تميم». Ibn Tahir al-Maqdisi, Atraf al-Ghara'ib 5/344: Ibn 'Ajlan alone has it from Sumayy, 'Ubayd Allah ibn Miqsam and al-Qa'qa'. Al-Tirmidhi still grades it: the Shakir edition reads «حسن» (book `1435`, page_id `3335`), while the Risalah editors of Ahmad cite him as «حسن صحيح» [Needs Primary Verification].
3. **The Ibn 'Umar chain (R21, R22).** Single through Hisham ibn Sa'd and Ja'far ibn 'Awn. Al-Bazzar (book `12862`, page_id `46`): «وَهَذَا لا نَعْلَمُهُ يُرْوَى عَنِ ابْنِ عُمَرَ إِلا مِنْ هَذَا الْوَجْهِ، وَلا نَعْلَمُ أَحَدًا جَمَعَ بَيْنَ زَيْدٍ وَنَافِعٍ إِلا جَعْفَرُ بْنُ عَوْنٍ، عَنْ هِشَامٍ». Al-Darimi's editor: «إسناده حسن».
4. **The Ibn 'Abbas chain (R23, R24).** Ahmad editors (page_id `2326`): «صحيح لغيره، وهذا إسناد ضعيف لإبهام سامعه من ابن عباس»; al-Haythami (Majma' 1/87, quoted there): Ahmad weakened Ibn Thawban («أحاديثه مناكير»). Abu Hatim (Ibn Abi Hatim, al-'Ilal #2019, book `1350`, page_id `2999` to `3000`): «هَذَا خطأٌ», the correct chain being Suhayl from 'Ata' ibn Yazid from Tamim. R24 drops the unnamed man, treated as a likely dropped link [Needs Primary Verification].
5. **Ibn 'Uyaynah's exchange with Suhayl (R2, R7, R13, R14, R16).** Ibn 'Uyaynah first had it from 'Amr ibn Dinar from al-Qa'qa' from Abu Salih, then asked Suhayl, who said he heard it from the man his father heard it from, a friend in Sham, 'Ata' ibn Yazid. Al-Nasa'i's version names 'Ata' (R7); Muslim's does not (R2). This preserves within the sources how the Abu Salih line and the Suhayl line relate.
6. **Inserted «عن أبيه» between Suhayl and 'Ata'.** The Ahmad editors (page_ids `13439` to `13440`) record 'Ali ibn Qadim from al-Thawri, which al-Tahawi calls a mistake («أن علي بن قادم غَلِط فيه، فأدخلَ أبا سهيل- وهو أبو صالح- بين سهيل وبين عطاء بن يزيد»), and Isma'il ibn 'Ayyash from Suhayl («ورواية إسماعيل ابن عياش عن غير أهل بلده ضعيفة»). Not drawn.
7. **Identity by editor only.** «سفيان» is al-Thawri in R11 and R15 only through the editors' «repeat of #16940» note; Muhammad ibn Hatim (R3), Muhammad ibn Mansur (R6, R7) and Ya'qub ibn Ibrahim (R8, taken as al-Dawraqi) are not further identified on their pages [Needs Primary Verification]. Update of 2026-12-22: al-Mizzi now supports al-Dawraqi in R8 and settles the R13 link of 'Abd Allah ibn Ahmad (see the Narrator Check).
8. **Wording variants.** Within Ibn 'Uyaynah's branch, R12 and R16 have «ولنبيه» and only R12 has «ولأئمة المؤمنين» (R1, R6, R7, and R16 have «المسلمين»); al-Thawri's has «ولرسوله» and «ولأئمة المسلمين»; al-Tirmidhi's text omits «ولرسوله»; Ahmad's manuscripts differ on the repetition and on «ولرسوله» (R9, R15, R18 footnotes). Turath text sic readings: «وعاماهم» (Muslim, R1) and «اللَّهِ» (al-Nasa'i #4197).
9. **Qur'an.** Al-Bukhari's chapter title cites ﴿إِذَا نَصَحُوا۟ لِلَّهِ وَرَسُولِهِۦ﴾ (al-Tawbah 9:91), verified against the Uthmani Hafs text (quran.ai) in this research check.

## Analyzer Output (verbatim)
Run of 2026-12-23 after all Hadiths were joined in one archive (automated chain analysis).

## Automated Chain & ICMA Summary: Religion Is Sincere Goodwill
- **Sample Scope:** `preliminary_partial` (24 primary routes across 9 collections (Muslim, Abu Dawud, al-Nasa'i, Ahmad, al-Humaydi, al-Tirmidhi, al-Darimi, al-Bazzar via Kashf al-Astar, and al-Tabarani's al-Mu'jam al-Kabir) from 4 Companions: Tamim al-Dari (16 routes), Abu Hurayrah (4), Ibn 'Umar (2) and Ibn 'Abbas (2). The authentic Tamim strand is a single line from Tamim to 'Ata' ibn Yazid, so the tree cannot date it earlier than 'Ata' and Suhayl. Three joined chains are drawn through one teacher each, and 'Ubayd Allah ibn Miqsam (R20) is not drawn. Al-Bukhari's chapter title is a citation without a chain, not a route. Further parallels (al-Bazzar #61, Abu Ya'la, Ibn Hibban, al-Bayhaqi) and the Thawban report are not yet mapped, so the tree may grow.)
- **Routes Analyzed:** 24 | **Unique Nodes:** 56 | **Direct Companion Branches:** 4
- **Common Link (CL):** Suhayl ibn Abi Salih (سهيل بن أبي صالح, d. None AH, 4 direct students)
- **Branching Above the Common Link:** 'Ata' ibn Yazid al-Laythi (2 students, 16 routes). Unless one man is on every route, the rule wants 3 students, so check by hand which of them is the Common Link.
- **Partial Common Links (PCLs):** 'Ata' ibn Yazid al-Laythi (2 students), Sufyan ibn 'Uyaynah (4 students), Abu Salih Dhakwan al-Samman (3 students), Sufyan al-Thawri (4 students), 'Amr ibn Dinar al-Makki (2 students), al-Qa'qa' ibn Hakim al-Kinani (2 students), Muhammad ibn 'Ajlan (3 students), Muhammad ibn 'Abbad ibn al-Zibriqan al-Makki (2 students), 'Abd al-Rahman ibn Mahdi (3 students), 'Abdullah ibn 'Umar ibn al-Khattab (2 students), 'Abd Allah ibn 'Abbas (2 students), Zayd ibn Aslam al-'Adawi (2 students), 'Abd al-Rahman ibn Thabit ibn Thawban al-'Ansi (2 students), Ja'far ibn 'Awn al-Makhzumi (2 students), Safwan ibn 'Isa al-Zuhri (2 students)
- **ICMA Structural Horizon:** Multi-Companion Dispersion (4 independent Companion branches directly from origin): ICMA can directly compare 1st-century AH cross-Companion wording.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.36` vs. Cross-branch = `0.313`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_TAMIM_DARI["Tamim ibn Aws al-Dari (d. 40 AH) / تميم بن أوس الداري"]
    NAR_ATA_YAZID_LAYTHI["'Ata' ibn Yazid al-Laythi (d. 105 AH) [PCL] / عطاء بن يزيد الليثي"]
    NAR_SUHAYL_ABU_SALIH["Suhayl ibn Abi Salih [CL] / سهيل بن أبي صالح"]
    NAR_SUFYAN_UYAYNAH["Sufyan ibn 'Uyaynah (d. 198 AH) [PCL] / سفيان بن عيينة"]
    NAR_MUH_ABBAD_MAKKI["Muhammad ibn 'Abbad ibn al-Zibriqan al-Makki (d. 234 AH) [PCL] / محمد بن عباد بن الزبرقان المكي"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_ABU_SALIH["Abu Salih Dhakwan al-Samman (d. 101 AH) [PCL] / أبو صالح ذكوان السمان"]
    NAR_QAQA_HAKIM["al-Qa'qa' ibn Hakim al-Kinani [PCL] / القعقاع بن حكيم الكناني"]
    NAR_AMR_DINAR["'Amr ibn Dinar al-Makki (d. 126 AH) [PCL] / عمرو بن دينار المكي"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) [PCL] / سفيان الثوري"]
    NAR_IBN_MAHDI["'Abd al-Rahman ibn Mahdi (d. 198 AH) [PCL] / عبد الرحمن بن مهدي"]
    NAR_MUH_HATIM["Muhammad ibn Hatim ibn Maymun al-Samin (d. 235 AH) / محمد بن حاتم بن ميمون السمين"]
    NAR_RAWH_QASIM["Rawh ibn al-Qasim al-'Anbari (d. 141 AH) / روح بن القاسم العنبري"]
    NAR_YAZID_ZURAY["Yazid ibn Zuray' al-Basri (d. 182 AH) / يزيد بن زريع البصري"]
    NAR_UMAYYAH_BISTAM["Umayyah ibn Bistam al-'Ayshi (d. 231 AH) / أمية بن بسطام العيشي"]
    NAR_ZUHAYR_MUAWIYAH["Zuhayr ibn Mu'awiyah al-Ju'fi (d. 173 AH) / زهير بن معاوية الجعفي"]
    NAR_AHMAD_YUNUS["Ahmad ibn 'Abd Allah ibn Yunus al-Yarbu'i (d. 227 AH) / أحمد بن عبد الله بن يونس اليربوعي"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    NAR_MUH_MANSUR_MAKKI["Muhammad ibn Mansur al-Jawwaz al-Makki (d. 252 AH) / محمد بن منصور الجواز المكي"]
    COL_NASAI["Sunan al-Nasa'i (d. 303 AH) / سنن النسائي"]
    NAR_YAQUB_IBRAHIM_DAWRAQI["Ya'qub ibn Ibrahim al-Dawraqi (d. 252 AH) / يعقوب بن إبراهيم الدورقي"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) / يحيى بن سعيد القطان"]
    NAR_ABD_RAZZAQ["'Abd al-Razzaq ibn Hammam al-San'ani (d. 211 AH) / عبد الرزاق بن همام الصنعاني"]
    NAR_ABDULLAH_IBN_AHMAD["'Abd Allah ibn Ahmad ibn Hanbal (d. 290 AH) / عبد الله بن أحمد بن حنبل"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) / وكيع بن الجراح الرؤاسي"]
    NAR_HUMAYDI["'Abdullah ibn al-Zubayr al-Humaydi (d. 219 AH) / عبد الله بن الزبير الحميدي"]
    COMP_ABU_HURAYRAH["Abu Hurayrah ('Abd al-Rahman ibn Sakhr) (d. 59 AH) / أبو هريرة عبد الرحمن بن صخر"]
    NAR_IBN_AJLAN["Muhammad ibn 'Ajlan (d. 148 AH) [PCL] / محمد بن عجلان"]
    NAR_SAFWAN_ISA["Safwan ibn 'Isa al-Zuhri (d. 200 AH) [PCL] / صفوان بن عيسى الزهري"]
    NAR_BUNDAR["Muhammad ibn Bashshar (Bundar) (d. 252 AH) / محمد بن بشار بندار"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_ZAYD_ASLAM["Zayd ibn Aslam al-'Adawi (d. 136 AH) [PCL] / زيد بن أسلم العدوي"]
    NAR_LAYTH["al-Layth ibn Sa'd al-Fahmi (d. 175 AH) / الليث بن سعد الفهمي"]
    NAR_SHUAYB_LAYTH["Shu'ayb ibn al-Layth ibn Sa'd (d. 199 AH) / شعيب بن الليث بن سعد"]
    NAR_RABI_SULAYMAN_MURADI["al-Rabi' ibn Sulayman al-Muradi (d. 270 AH) / الربيع بن سليمان المرادي"]
    NAR_SUMAYY["Sumayy, client of Abu Bakr ibn 'Abd al-Rahman (d. 130 AH) / سمي مولى أبي بكر بن عبد الرحمن"]
    NAR_ISMAIL_JAFAR["Isma'il ibn Ja'far al-Ansari (d. 180 AH) / إسماعيل بن جعفر الأنصاري"]
    NAR_MUH_JAHDAM["Muhammad ibn Jahdam al-Thaqafi / محمد بن جهضم الثقفي"]
    NAR_ABD_QUDDUS_HABHAB["'Abd al-Quddus ibn Muhammad al-Habhabi / عبد القدوس بن محمد الحبحابي"]
    COMP_IBN_UMAR["'Abdullah ibn 'Umar ibn al-Khattab (d. 73 AH) [PCL] / عبد الله بن عمر بن الخطاب"]
    NAR_HISHAM_SAD["Hisham ibn Sa'd al-Madani (d. 160 AH) / هشام بن سعد المدني"]
    NAR_JAFAR_AWN["Ja'far ibn 'Awn al-Makhzumi (d. 206 AH) [PCL] / جعفر بن عون المخزومي"]
    COL_DARIMI["Sunan / Musnad al-Darimi (d. 255 AH) / سنن الدارمي"]
    NAR_NAFI_MAWLA_IBN_UMAR["Nafi', client of Ibn 'Umar (d. 117 AH) / نافع مولى ابن عمر"]
    NAR_AHMAD_UTHMAN_HAKIM["Ahmad ibn 'Uthman ibn Hakim al-Awdi (d. 261 AH) / أحمد بن عثمان بن حكيم الأودي"]
    COL_BAZZAR["Musnad al-Bazzar (al-Bahr al-Zakhkhar) (d. 292 AH) / مسند البزار (البحر الزخار)"]
    COMP_IBN_ABBAS["'Abd Allah ibn 'Abbas (d. 68 AH) [PCL] / عبد الله بن عباس"]
    NAR_MUBHAM_IBN_ABBAS["An unnamed man who heard Ibn 'Abbas / رجل مبهم سمع ابن عباس"]
    NAR_IBN_THAWBAN["'Abd al-Rahman ibn Thabit ibn Thawban al-'Ansi (d. 165 AH) [PCL] / عبد الرحمن بن ثابت بن ثوبان العنسي"]
    NAR_ZAYD_HUBAB["Zayd ibn al-Hubab al-'Ukli (d. 203 AH) / زيد بن الحباب العكلي"]
    NAR_UTHMAN_TARAIFI["'Uthman ibn 'Abd al-Rahman al-Tara'ifi (d. 202 AH) / عثمان بن عبد الرحمن الطرائفي"]
    NAR_ABU_UMAYYAH_HARRANI["'Amr ibn Hisham, Abu Umayyah al-Harrani (d. 245 AH) / عمرو بن هشام أبو أمية الحراني"]
    NAR_HUSAYN_ISHAQ_TUSTARI["al-Husayn ibn Ishaq al-Tustari (d. 293 AH) / الحسين بن إسحاق التستري"]
    COL_TABARANI_KABIR["al-Mu'jam al-Kabir of al-Tabarani / المعجم الكبير للطبراني"]
    COMP_ABU_HURAYRAH --> |4 routes| NAR_ABU_SALIH
    COMP_IBN_ABBAS --> NAR_AMR_DINAR
    COMP_IBN_ABBAS --> NAR_MUBHAM_IBN_ABBAS
    COMP_IBN_UMAR --> NAR_NAFI_MAWLA_IBN_UMAR
    COMP_IBN_UMAR --> NAR_ZAYD_ASLAM
    COMP_TAMIM_DARI --> |16 routes| NAR_ATA_YAZID_LAYTHI
    NAR_ABD_QUDDUS_HABHAB --> COL_NASAI
    NAR_ABD_RAZZAQ --> COL_AHMAD
    NAR_ABU_SALIH --> |5 routes| NAR_QAQA_HAKIM
    NAR_ABU_SALIH --> NAR_SUMAYY
    NAR_ABU_SALIH --> NAR_ZAYD_ASLAM
    NAR_ABU_UMAYYAH_HARRANI --> NAR_HUSAYN_ISHAQ_TUSTARI
    NAR_AHMAD_UTHMAN_HAKIM --> COL_BAZZAR
    NAR_AHMAD_YUNUS --> COL_ABU_DAWUD
    NAR_AMR_DINAR --> |2 routes| NAR_IBN_THAWBAN
    NAR_AMR_DINAR --> |3 routes| NAR_SUFYAN_UYAYNAH
    NAR_ATA_YAZID_LAYTHI --> |3 routes| NAR_ABU_SALIH
    NAR_ATA_YAZID_LAYTHI --> |13 routes| NAR_SUHAYL_ABU_SALIH
    NAR_BUNDAR --> COL_TIRMIDHI
    NAR_HISHAM_SAD --> |2 routes| NAR_JAFAR_AWN
    NAR_HUSAYN_ISHAQ_TUSTARI --> COL_TABARANI_KABIR
    NAR_IBN_AJLAN --> NAR_ISMAIL_JAFAR
    NAR_IBN_AJLAN --> NAR_LAYTH
    NAR_IBN_AJLAN --> |2 routes| NAR_SAFWAN_ISA
    NAR_IBN_MAHDI --> COL_AHMAD
    NAR_IBN_MAHDI --> NAR_MUH_HATIM
    NAR_IBN_MAHDI --> NAR_YAQUB_IBRAHIM_DAWRAQI
    NAR_IBN_THAWBAN --> NAR_UTHMAN_TARAIFI
    NAR_IBN_THAWBAN --> NAR_ZAYD_HUBAB
    NAR_ISMAIL_JAFAR --> NAR_MUH_JAHDAM
    NAR_JAFAR_AWN --> COL_DARIMI
    NAR_JAFAR_AWN --> NAR_AHMAD_UTHMAN_HAKIM
    NAR_LAYTH --> NAR_SHUAYB_LAYTH
    NAR_MUBHAM_IBN_ABBAS --> NAR_AMR_DINAR
    NAR_MUH_ABBAD_MAKKI --> |2 routes| COL_MUSLIM
    NAR_MUH_ABBAD_MAKKI --> |2 routes| NAR_ABDULLAH_IBN_AHMAD
    NAR_MUH_HATIM --> COL_MUSLIM
    NAR_MUH_JAHDAM --> NAR_ABD_QUDDUS_HABHAB
    NAR_MUH_MANSUR_MAKKI --> |2 routes| COL_NASAI
    NAR_NAFI_MAWLA_IBN_UMAR --> NAR_HISHAM_SAD
    NAR_QAQA_HAKIM --> |3 routes| NAR_AMR_DINAR
    NAR_QAQA_HAKIM --> |2 routes| NAR_IBN_AJLAN
    NAR_RABI_SULAYMAN_MURADI --> COL_NASAI
    NAR_RAWH_QASIM --> NAR_YAZID_ZURAY
    NAR_SAFWAN_ISA --> COL_AHMAD
    NAR_SAFWAN_ISA --> NAR_BUNDAR
    NAR_SHUAYB_LAYTH --> NAR_RABI_SULAYMAN_MURADI
    NAR_SUFYAN_THAWRI --> NAR_ABD_RAZZAQ
    NAR_SUFYAN_THAWRI --> |3 routes| NAR_IBN_MAHDI
    NAR_SUFYAN_THAWRI --> NAR_WAKI_JARRAH
    NAR_SUFYAN_THAWRI --> NAR_YAHYA_QATTAN
    NAR_SUFYAN_UYAYNAH --> COL_AHMAD
    NAR_SUFYAN_UYAYNAH --> NAR_HUMAYDI
    NAR_SUFYAN_UYAYNAH --> |4 routes| NAR_MUH_ABBAD_MAKKI
    NAR_SUFYAN_UYAYNAH --> |2 routes| NAR_MUH_MANSUR_MAKKI
    NAR_SUHAYL_ABU_SALIH --> NAR_RAWH_QASIM
    NAR_SUHAYL_ABU_SALIH --> |6 routes| NAR_SUFYAN_THAWRI
    NAR_SUHAYL_ABU_SALIH --> |5 routes| NAR_SUFYAN_UYAYNAH
    NAR_SUHAYL_ABU_SALIH --> NAR_ZUHAYR_MUAWIYAH
    NAR_SUMAYY --> NAR_IBN_AJLAN
    NAR_UMAYYAH_BISTAM --> COL_MUSLIM
    NAR_UTHMAN_TARAIFI --> NAR_ABU_UMAYYAH_HARRANI
    NAR_WAKI_JARRAH --> COL_AHMAD
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAQUB_IBRAHIM_DAWRAQI --> COL_NASAI
    NAR_YAZID_ZURAY --> NAR_UMAYYAH_BISTAM
    NAR_ZAYD_ASLAM --> NAR_HISHAM_SAD
    NAR_ZAYD_ASLAM --> NAR_IBN_AJLAN
    NAR_ZAYD_HUBAB --> COL_AHMAD
    NAR_ZUHAYR_MUAWIYAH --> NAR_AHMAD_YUNUS
    PROPHET --> |4 routes| COMP_ABU_HURAYRAH
    PROPHET --> |2 routes| COMP_IBN_ABBAS
    PROPHET --> |2 routes| COMP_IBN_UMAR
    PROPHET --> |16 routes| COMP_TAMIM_DARI
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_TAMIM_DARI fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ATA_YAZID_LAYTHI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SUHAYL_ABU_SALIH fill:#0369a1,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_SUFYAN_UYAYNAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUH_ABBAD_MAKKI fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_SALIH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_QAQA_HAKIM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_AMR_DINAR fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_MAHDI fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUH_HATIM fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_RAWH_QASIM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_YAZID_ZURAY fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UMAYYAH_BISTAM fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ZUHAYR_MUAWIYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AHMAD_YUNUS fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUH_MANSUR_MAKKI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_NASAI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAQUB_IBRAHIM_DAWRAQI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABD_RAZZAQ fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_IBN_AHMAD fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUMAYDI fill:#15803d,stroke:#166534,color:#ffffff
    style COMP_ABU_HURAYRAH fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_IBN_AJLAN fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_SAFWAN_ISA fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_BUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ZAYD_ASLAM fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_LAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHUAYB_LAYTH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_RABI_SULAYMAN_MURADI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SUMAYY fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISMAIL_JAFAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_JAHDAM fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABD_QUDDUS_HABHAB fill:#0369a1,stroke:#075985,color:#ffffff
    style COMP_IBN_UMAR fill:#0f766e,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_HISHAM_SAD fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_JAFAR_AWN fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style COL_DARIMI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_NAFI_MAWLA_IBN_UMAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_AHMAD_UTHMAN_HAKIM fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BAZZAR fill:#334155,stroke:#1e293b,color:#ffffff
    style COMP_IBN_ABBAS fill:#0f766e,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_MUBHAM_IBN_ABBAS fill:#64748b,stroke:#475569,color:#ffffff
    style NAR_IBN_THAWBAN fill:#0369a1,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ZAYD_HUBAB fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_UTHMAN_TARAIFI fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ABU_UMAYYAH_HARRANI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUSAYN_ISHAQ_TUSTARI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TABARANI_KABIR fill:#334155,stroke:#1e293b,color:#ffffff
```

## Narrator Check (2026-12-22)

Narrator evidence pass (2026-12-22). The research step added sources only. Q then asked for fixes to be made without waiting for approval ("do the edits as you see fit"); they are listed under `### Changes Made`. No chain and no narrator identity in a chain changed.

| Book | Found | Searched, no entry |
| :--- | ---: | ---: |
| Tahdhib al-Kamal (`3722`) | 9 | 2 |
| Mizan al-I'tidal (`1692`) | 7 | 20 |
| Taqrib al-Tahdhib (`8609`) | 0 | 2 |

Scope: 30 of the folio's 56 IDs lacked at least one of the three books. All 40 pairs are settled, none unsure. Every quote in the check files was checked by script against its cited page. `NAR_HUSAYN_ISHAQ_TUSTARI` is later than the Six Books, and `NAR_MUBHAM_IBN_ABBAS` is an unnamed man, so neither is in any of the three.

### New Defect Notes

- **`NAR_MUH_HATIM` (R3):** Mizan 3/503 (`1692/1854`) reports that Yahya and Ibn al-Madini called him a liar («هو كذاب») and al-Fallas said «ليس بشئ», while Ibn Hibban and al-Daraqutni declared him reliable. R3 does not rest on him alone: Ahmad (R9) and Ya'qub al-Dawraqi (R8) give the same chain from Ibn Mahdi.
- **`NAR_BUNDAR` (R17):** al-Fallas accused him of lying in what he has from Yahya al-Qattan (Tahdhib al-Kamal 24/515, `3722/13026`). Al-Dhahabi rejects this: «وهو حجة بلا ريب» (Mizan 3/490, `1692/1841`). R17 is from Safwan ibn 'Isa, not from Yahya.
- **`NAR_IBN_AJLAN` (R17 to R20):** middling memory according to al-Dhahabi, inconsistent in the Hadith of Nafi' according to al-Qattan (Mizan 3/644 to 645). Mizan places his confusion in the reports of Sa'id al-Maqburi. These four routes come through Abu Salih, so the case against them rests on the critics' judgement above, not on that confusion.
- **`NAR_HISHAM_SAD` (R21, R22):** weakened by Ibn Ma'in and al-Nasa'i; Abu Hatim: «يكتب حديثه، ولا يحتج به». Abu Dawud calls him the firmest of people in Zayd ibn Aslam, his teacher in R21 (Tahdhib al-Kamal 30/207 to 208).
- **`NAR_SUFYAN_UYAYNAH`:** the report that he became confused in 197 AH (Tahdhib al-Kamal 11/196) is rejected by al-Dhahabi as a mistake of Ibn 'Ammar (Mizan 2/171).

### Changes Made

Made in `narrators-registry.json` and this folio's JSON. Working grades stay with the Taqrib.

- **`NAR_HUSAYN_ISHAQ_TUSTARI`, grade:** from unknown to `thiqah`. Al-Dhahabi, Tarikh al-Islam 6/739 #217 (`35100/6672`): «محدث رحال ثقة», with al-Tabarani among his students. The earlier line in `02` that no grading was read is superseded by this.
- **`NAR_HUMAYDI`, death:** 219 AH stays, now disputed, with 220 as the alternative (Tahdhib al-Kamal 14/515, `3722/7444`).
- **`COMP_IBN_ABBAS`, death:** 68 AH stays, now disputed, with 69 and 70 as alternatives (Tahdhib al-Kamal 15/162, `3722/7647`).
- **`NAR_HISHAM_SAD`, death:** 160 AH or before stays, with 159 as the alternative from Khalifah, quoted in the editor's note (`3722/16275`).
- **`NAR_YAQUB_IBRAHIM_DAWRAQI` (R8):** two open tags closed. Al-Mizzi writes 252 AH in full (32/314, `3722/17429`) and lists Ibn Mahdi among his teachers with the mark of al-Nasa'i (32/312, `3722/17427`).
- **`NAR_ABDULLAH_IBN_AHMAD` and `NAR_MUH_ABBAD_MAKKI` (R13):** their link is confirmed. Al-Mizzi: «ومحمد بن عباد المكي» (14/287, `3722/7216`). The tag on R14 stays, because it concerns the link from Abu Salih to 'Ata'.
- **`NAR_MUH_JAHDAM` (R20):** open tag closed; his own entry confirms both links (25/15, `3722/13109`).
- **References and critics:** the new Tahdhib al-Kamal and Mizan references, with short verdicts, were added to the registry for all 16 found pairs. `NAR_MUH_HATIM`, `NAR_BUNDAR` and `NAR_HISHAM_SAD` now show the disagreement of the critics.

### Considered and Left Unchanged

- `NAR_IBN_AJLAN`, tadlis: al-Dhahabi only doubts one link to Anas («فما أدرى هل شافه أنسا أو دلس عنه», `1692/1998`). This is not a statement that he practised it, so the flag stays no.
- `NAR_SUFYAN_UYAYNAH`, sight: «وكان أعور» (`3722/5499`) means blind in one eye, so the sight loss flag stays no.
- `NAR_AMR_DINAR`: al-Dhahabi calls the claim of Shi'i leaning false, so no doctrinal note was added.
- `NAR_HISHAM_SAD`: the editor's note quotes «حديثه مختلط» (`3722/16276`). It is second hand and describes his Hadith, not a change late in life, so the ikhtilat flag stays no. Al-Mizzi also gives him first as a client of the family of Abu Lahab (`3722/16272`), where the folio has Banu Makhzum.
- `NAR_HUMAYDI`: the editor's note quotes Ibn Ma'in as not knowing his reliability (`3722/7444`). The praise of Ahmad, Abu Hatim and Ibn Sa'd stands against it.

### Critics' Verdicts for Reused Narrators

The archive script does not write to the `###` sections of `02`, where narrators reused from earlier folios stand, and `sources-index.json` keeps only the opening quote. Their verdicts are kept here.

- **`NAR_SUFYAN_UYAYNAH`**, Tahdhib al-Kamal #2413, 11/177 to 196 (`3722/5498`)
  - Al-'Ijli, 11/189 (`3722/5510`): «سفيان بن عيينة كوفي ثقة، ثبت في الحديث»
  - Yahya al-Qattan, from Ibn al-Madini, 11/189 (`3722/5510`): «سفيان إمام اليوم منذ أربعين سنة»
- **`NAR_YAHYA_QATTAN`**, Tahdhib al-Kamal #6834, 31/329 to 343 (`3722/16878`)
  - Ibn Sa'd, 31/340 (`3722/16889`): «كان ثقة مأمونا رفيعا حجة»
  - Abu Hatim, 31/340 (`3722/16889`): «وقال أبو حاتم: ثقة حافظ»
  - Al-Nasa'i, 31/340 (`3722/16889`): «وقال النسائي: ثقة ثبت مرضي»
- **`NAR_YAHYA_QATTAN`**, Mizan al-I'tidal #9522, 4/380 (`1692/2410`)
  - Al-Dhahabi, 4/380 (`1692/2410`): «فثقات وفاقا»
- **`NAR_HUMAYDI`**, Tahdhib al-Kamal #3270, 14/512 to 515 (`3722/7441`)
  - Ahmad ibn Hanbal, 14/513 (`3722/7442`): «الحميدي عندنا إمام»
  - Abu Hatim, 14/513 (`3722/7442`): «أثبت الناس في ابن عيينة الحميدي، وهو رئيس أصحاب ابن عيينة، وهو ثقة إمام»
  - Ibn Sa'd, 14/515 (`3722/7444`): «وكان ثقة، كثير الحديث»
- **`NAR_IBN_AJLAN`**, Mizan al-I'tidal #7938, 3/644 to 647 (`1692/1995`)
  - Al-Dhahabi, 3/644 (`1692/1995`): «إمام صدوق مشهور»
  - Ahmad, Ibn Ma'in, Ibn 'Uyaynah and Abu Hatim, 3/644 (`1692/1995`): «وثقه أحمد، وابن معين، وابن عيينة، وأبو حاتم»
  - Yahya al-Qattan, 3/644 (`1692/1995`): «كان مضطربا في حديث نافع»
  - Al-Dhahabi, 3/645 (`1692/1996`): «ومع كون ابن عجلان متوسطا في الحفظ»
- **`NAR_BUNDAR`**, Tahdhib al-Kamal #5086, 24/511 to 518 (`3722/13022`)
  - Abu Hatim, 24/517 (`3722/13028`): «وقال أبو حاتم (٤): صدوق»
  - Al-Nasa'i, 24/517 (`3722/13028`): «صالح لا بأس به»
  - Al-'Ijli, 24/517 (`3722/13028`): «بندار بصري، ثقة، كثير الحديث»
  - 'Amr ibn 'Ali al-Fallas, 24/515 (`3722/13026`): «يحلف أن بندارا يكذب فيما يروي عن يحيى»
- **`NAR_BUNDAR`**, Mizan al-I'tidal #7269, 3/490 (`1692/1841`)
  - Al-Dhahabi, 3/490 (`1692/1841`): «ثقة صدوق»
  - Al-Fallas, rejected by al-Dhahabi, 3/490 (`1692/1841`): «كذبه الفلاس، فما أصغى أحد إلى تكذيبه لتيقنهم أن بندارا صادق أمين»
  - Al-Dhahabi, 3/490 (`1692/1841`): «وهو حجة بلا ريب»
  - Abu Hatim and others, 3/490 (`1692/1841`): «وقال أبو حاتم وغيره: صدوق»

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** Musnad al-Bazzar (al-Bahr al-Zakhkhar): death year none to 292.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 9 narrators.

## Layer 2 Counted-Only ICMA Recomputation (2026-12-24)
Re-run via automated chain analysis (counted routes) and `--routes all` under the historical Stage 3 breakdown (`16` standalone valid, `4` corroborative only, `2` needs verification, `2` rejected in Stage 4 dual-lens schema):
- **Counted only (`16` routes: `R1` to `R16`, Tamim al-Dari):** `28` unique nodes, `1` direct Companion branch; `8` routes set aside (Stage 4: `corroborative_only`: `R17` to `R20`; `needs_verification`: `R21`, `R22`; `rejected`: `R23`, `R24`).
  - **Common Link (CL):** 'Ata' ibn Yazid al-Laythi (`NAR_ATA_YAZID_LAYTHI`, d. `105` AH, `2` direct students: Suhayl and implicitly Abu Salih).
  - **Partial Common Links (PCLs):** Suhayl ibn Abi Salih (`4`), Sufyan ibn 'Uyaynah (`4`), Sufyan al-Thawri (`4`), Muhammad ibn 'Abbad (`2`), 'Abd al-Rahman ibn Mahdi (`3`).
  - **Arabic Token Jaccard:** Intra-branch = **`0.324`** vs. Cross-branch = **`0.355`**.
- **All `24` routes (comparison):** `56` unique nodes, `4` direct Companion branches, Common Link Suhayl ibn Abi Salih (`4` direct students), Arabic Token Jaccard Intra-branch = **`0.360`** vs. Cross-branch = **`0.313`**.

