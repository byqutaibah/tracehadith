# Routes Evidence: `man-ahdatha-fi-amrina`

Primary pages retrieved from Turath (app.turath.io) and compiled from primary-source pages with editorial decisions recorded in `03-icma-and-notes.md`. Independent re-verification is tracked in `04-verification-log.md`.

## Folio Writer Notes (route numbering and canonical IDs)
- **Route renumbering:** the route tracers numbered R1 to R20. Al-Bukhari's two suspended notes (تعليق) after #2697 (tracer R2 via 'Abd Allah ibn Ja'far al-Makhrami, tracer R3 via 'Abd al-Wahid ibn Abi 'Awn) have no connected chain from al-Bukhari, and the JSON schema has no way to mark a suspended edge, so they are kept below as notes `T1` and `T2` and excluded from the JSON. The connected routes are renumbered without gaps: tracer R1 stays R1; tracer R4 to R20 become R2 to R18 (tracer R<n> = folio R<n minus 2>). Every route reference in this file and in `02-narrators-evidence.md` already uses the folio numbering.
- **Canonical IDs:** `COMP_AISHAH` (tracer alias `COMP_AISHA`); `NAR_MUHAMMAD_SABBAH_DULABI` (tracer alias `NAR_MUHAMMAD_SABBAH` in Abu Dawud R7); `NAR_YAQUB_BUKHARI_TEACHER` (tracer ID `NAR_YAQUB_DAWRAQI`). The Ya'qub of R1 is left neutral: Ibn Hajar, Abu 'Ali al-Sadafi (printed corrupted as `الصدق` in Fath al-Bari 1673/3084) and Abu Nu'aym name al-Dawraqi, while al-Mizzi, al-Hakim Abu Ahmad, Ibn Mandah and al-Habbal name Ya'qub ibn Humayd ibn Kasib [Needs Primary Verification: identity of al-Bukhari's Ya'qub in R1]. He is kept separate from `NAR_YAQUB_IBRAHIM_SAD` (Ahmad's shaykh in R18, d. 208 AH).
- **Collector of R6:** Khalq Af'al al-'Ibad is a book by al-Bukhari, so the chain ends at `COL_BUKHARI` with the collection label "Khalq Af'al al-'Ibad".

## R1: Sahih al-Bukhari #2697 (al-Bugha #2550, 2/959)
- **Collection:** Sahih al-Bukhari (صحيح البخاري), Kitab al-Sulh, Bab "إذا اصطلحوا على صلح جور فالصلح مردود"
- **Turath Book ID:** `735`
- **Page ID:** `4323`
- **Turath URL:** https://app.turath.io/book/735?page=4323
- **Cross-check:** Fath al-Bari (book `1673`, page_id `3083`, 5/301) prints the same chain and matn as no. 2697.
- **Verbatim Arabic Chain:** حَدَّثَنَا يَعْقُوبُ: حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ ﵂ قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ.
- **Wording note:** "ما ليس فيه" in this edition; the editor's note on the same page says "وفي بعض النسخ: (ما ليس منه)".
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قالت: قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_BUKHARI` <- `NAR_YAQUB_BUKHARI_TEACHER` (`حدثنا`): al-Bukhari from "يعقوب" (unnamed in the text), on the page above. Identity is disputed: Fath al-Bari 5/301 to 302 (page_ids `3083`, `3084`) reports Ibn al-Sakan's "يعقوب بن محمد" (al-Zuhri), al-Hakim Abu Ahmad, Ibn Mandah and al-Habbal's "يعقوب بن حميد بن كاسب", Abu Mas'ud's "يعقوب بن إبراهيم بن سعد" (rejected), and Ibn Hajar's own preference: "والذي يترجح عندي أنه الدورقي ... وكذا جزم أبو نعيم في المستخرج بأن البخاري أخرج هذا الحديث الذي في الصلح عن يعقوب بن إبراهيم". Neutral ID `NAR_YAQUB_BUKHARI_TEACHER` (grade `unknown`, no death year) pending resolution between al-Dawraqi and Ibn Kasib [Needs Primary Verification: identity of Ya'qub].
  - `NAR_YAQUB_BUKHARI_TEACHER` <- `NAR_IBRAHIM_SAD` (`حدثنا`): Ya'qub from Ibrahim ibn Sa'd ibn Ibrahim al-Zuhri, on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن`): Ibrahim ibn Sa'd from "أبيه", his father Sa'd ibn Ibrahim ibn 'Abd al-Rahman ibn 'Awf; Fath al-Bari 5/302 (page_id `3084`): "قوله: (عن أبيه) هو سعد بن إبراهيم بن عبد الرحمن بن عوف، ووقع منسوبا كذلك في مسلم".
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): Sa'd ibn Ibrahim from al-Qasim ibn Muhammad (ibn Abi Bakr), on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): al-Qasim ibn Muhammad from 'A'ishah, on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله ﷺ`): on the page above.

## R2: Sahih Muslim #1718 (17) ('Abd al-Baqi 3/1343), via Muhammad ibn al-Sabbah
- **Collection:** Sahih Muslim (صحيح مسلم), Kitab al-Aqdiyah, Bab "نقض الأحكام الباطلة ورد محدثات الأمور"
- **Turath Book ID:** `1727`
- **Page ID:** `4431`
- **Turath URL:** https://app.turath.io/book/1727?page=4431
- **Verbatim Arabic Chain:** حَدَّثَنَا أَبُو جَعْفَرٍ مُحَمَّدُ بْنُ الصَّبَّاحِ وَعَبْدُ اللَّهِ بْنُ عَوْنٍ الْهِلَالِيُّ. جميعا عَنْ إِبْرَاهِيمَ بْنِ سَعْدٍ. قَالَ ابْنُ الصَّبَّاحِ: حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدِ بْنِ إِبْرَاهِيمَ بْنِ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ. حَدَّثَنَا أَبِي عَنْ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ. قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا (wording of Ibn al-Sabbah) / حدثنا أبي / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_MUHAMMAD_SABBAH_DULABI` (`حدثنا`): Muslim from Abu Ja'far Muhammad ibn al-Sabbah, on the page above. Taken as Muhammad ibn al-Sabbah al-Dulabi al-Bazzaz; do not merge with Muhammad ibn al-Sabbah al-Jarjara'i (also kunya Abu Ja'far) *(resolved in 03 and 2026-12-24 audit)*.
  - `NAR_MUHAMMAD_SABBAH_DULABI` <- `NAR_IBRAHIM_SAD` (`حدثنا`): explicit "قال ابن الصباح: حدثنا إبراهيم بن سعد بن إبراهيم بن عبد الرحمن بن عوف", on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`حدثنا`): "حدثنا أبي", on the page above (explicit hearing, stronger than R1's عن).
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله ﷺ`): on the page above.

## R3: Sahih Muslim #1718 (17) ('Abd al-Baqi 3/1343), via 'Abd Allah ibn 'Awn al-Hilali
- **Collection:** Sahih Muslim (صحيح مسلم), same hadith as R2 (second shaykh joined by "جميعا")
- **Turath Book ID:** `1727`
- **Page ID:** `4431`
- **Turath URL:** https://app.turath.io/book/1727?page=4431
- **Verbatim Arabic Chain:** (same as R2) حَدَّثَنَا أَبُو جَعْفَرٍ مُحَمَّدُ بْنُ الصَّبَّاحِ وَعَبْدُ اللَّهِ بْنُ عَوْنٍ الْهِلَالِيُّ. جميعا عَنْ إِبْرَاهِيمَ بْنِ سَعْدٍ ... حَدَّثَنَا أَبِي عَنْ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ.
- **Verbatim Arabic Matn:** مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ. (Muslim gives the wording of Ibn al-Sabbah; al-Hilali's exact wording is not separated.)
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن (جميعا عن) / حدثنا أبي / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_ABDULLAH_AWN_HILALI` (`حدثنا`): Muslim from 'Abd Allah ibn 'Awn al-Hilali, on the page above.
  - `NAR_ABDULLAH_AWN_HILALI` <- `NAR_IBRAHIM_SAD` (`عن`, "جميعا عن إبراهيم بن سعد"): on the page above. Do not merge with the Basran Tabi' al-Tabi'i 'Abd Allah ibn 'Awn ibn Artaban (d. 150s); al-Hilali is a later Baghdadi shaykh of Muslim *(resolved in 03 and 2026-12-24 audit)*.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`حدثنا أبي`, from the shared text): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` <- `PROPHET`: as R2, on the page above.

## R4: Sahih Muslim #1718 (18) ('Abd al-Baqi 3/1343 to 1344), via Ishaq ibn Ibrahim
- **Collection:** Sahih Muslim (صحيح مسلم), same chapter as R2
- **Turath Book ID:** `1727`
- **Page ID:** `4432`
- **Turath URL:** https://app.turath.io/book/1727?page=4432
- **Verbatim Arabic Chain:** وحدثنا إسحاق بن إبراهيم وعبد بن حميد. جميعا عَنْ أَبِي عَامِرٍ. قَالَ عَبْدُ: حَدَّثَنَا عبد الملك بن عمرو. حدثنا عبد الله بْنُ جَعْفَرٍ الزُّهْرِيُّ عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ. قَالَ: سَأَلْتُ الْقَاسِمَ بْنَ مُحَمَّدٍ عَنْ رَجُلٍ لَهُ ثَلَاثَةُ مَسَاكِنَ. فَأَوْصَى بِثُلُثِ كُلِّ مَسْكَنٍ مِنْهَا. قَالَ: يُجْمَعُ ذَلِكَ كُلُّهُ فِي مَسْكَنٍ وَاحِدٍ. ثُمَّ قَالَ: أَخْبَرَتْنِي عَائِشَةُ؛ أَنَّ رَسُولَ اللَّهِ ﷺ قال
- **Verbatim Arabic Matn:** من عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن (جميعا عن أبي عامر) / حدثنا / عن / سألت ... ثم قال: أخبرتني / أن رسول الله ﷺ قال
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_ISHAQ_RAHUYAH` (`حدثنا`): Muslim from "إسحاق بن إبراهيم", taken as Ishaq ibn Ibrahim al-Hanzali (Ibn Rahuyah), existing ID; the text does not add a nisbah *(resolved in 03 and 2026-12-24 audit)*.
  - `NAR_ISHAQ_RAHUYAH` <- `NAR_ABU_AMIR_AQADI` (`عن`, "جميعا عن أبي عامر"): Abu 'Amir 'Abd al-Malik ibn 'Amr al-'Aqadi; his name is given in 'Abd's wording on the page above and Fath al-Bari 5/302 (page_id `3084`) calls him "أبي عامر العقدي".
  - `NAR_ABU_AMIR_AQADI` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): "حدثنا عبد الله بن جعفر الزهري", on the page above. Muslim's nisbah is al-Zuhri (he descends from al-Miswar ibn Makhramah al-Zuhri); Ibn Hajar identifies this same narrator as al-Bukhari's "عبد الله بن جعفر المخرمي" (Fath 5/302: "وصلها مسلم من طريق أبي عامر العقدي"). One person, one ID.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`سألت`): Sa'd states he questioned al-Qasim directly ("سألت القاسم بن محمد"), on the page above (explicit meeting).
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`أخبرتني`): explicit "أخبرتني عائشة", on page_id `4432` (printed 3/1344).
  - `COMP_AISHAH` <- `PROPHET` (`أن رسول الله ﷺ قال`): on the page above.

## R5: Sahih Muslim #1718 (18) ('Abd al-Baqi 3/1343 to 1344), via 'Abd ibn Humayd
- **Collection:** Sahih Muslim (صحيح مسلم), same hadith as R4 (second shaykh)
- **Turath Book ID:** `1727`
- **Page ID:** `4432`
- **Turath URL:** https://app.turath.io/book/1727?page=4432
- **Verbatim Arabic Chain:** (same as R4) وحدثنا إسحاق بن إبراهيم وعبد بن حميد. جميعا عَنْ أَبِي عَامِرٍ. قَالَ عَبْدُ: حَدَّثَنَا عبد الملك بن عمرو. حدثنا عبد الله بْنُ جَعْفَرٍ الزُّهْرِيُّ عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ ... ثُمَّ قَالَ: أَخْبَرَتْنِي عَائِشَةُ
- **Verbatim Arabic Matn:** من عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا ('Abd's wording) / حدثنا / عن / سألت ... أخبرتني / قال
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_ABD_HUMAYD` (`حدثنا`): Muslim from 'Abd ibn Humayd, on the page above.
  - `NAR_ABD_HUMAYD` <- `NAR_ABU_AMIR_AQADI` (`حدثنا`): explicit "قال عبد: حدثنا عبد الملك بن عمرو", on the page above.
  - `NAR_ABU_AMIR_AQADI` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`), `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`), `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`سألت`), `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`أخبرتني`), `COMP_AISHAH` <- `PROPHET`: as R4, on the page above.

## R6: al-Bukhari, Khalq Af'al al-'Ibad (1/62), via al-'Ala' ibn 'Abd al-Jabbar
- **Collection:** Khalq Af'al al-'Ibad (خلق أفعال العباد) by al-Bukhari; this is the connected form of T1 named by Ibn Hajar (Fath 5/302, page_id `3084`; Taghliq 3/397, page_id `884`: "رَوَاهُ البُخَارِيّ فِي كتاب خلق أَفعَال الْعباد عَن الْعَلَاء بن عبد الْجَبَّار")
- **Turath Book ID:** `9697`
- **Page ID:** `84`
- **Turath URL:** https://app.turath.io/book/9697?page=84
- **Verbatim Arabic Chain:** حَدَّثَنَا بِذَلِكَ الْعَلَاءُ بْنُ عَبْدِ الْجَبَّارِ، حَدَّثَنَا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ الْمُخَرِّمِيُّ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنْ الْقَاسِمِ، عَنْ عَائِشَةَ ﵂ عَنِ النَّبيِّ ﷺ بِذَلِكَ
- **Verbatim Arabic Matn (stated before the chain):** وَقَالَ النَّبِيُّ ﷺ «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / عن النبي ﷺ بذلك
- **Edge-by-Edge Proof:**
  - `COL_BUKHARI` <- `NAR_ALA_ABD_JABBAR` (`حدثنا`): al-Bukhari from al-'Ala' ibn 'Abd al-Jabbar, on the page above. Collector node: this book is by al-Bukhari, so `COL_BUKHARI` is reused; folio writer may prefer a separate collection label for Khalq Af'al al-'Ibad.
  - `NAR_ALA_ABD_JABBAR` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): on the page above (this edition vocalises "المُخَرِّمِيُّ"; same nisbah as T1).
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): "عن القاسم" (unqualified; al-Qasim ibn Muhammad by the shared chain in R1 and R4), on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`عن النبي ﷺ`): on the page above.

## R7: Sunan Abi Dawud #4606, first strand (al-Arna'ut 7/15)
- **Collection:** Sunan Abi Dawud (سنن أبي داود), ed. al-Arna'ut, Kitab al-Sunnah
- **Turath Book ID:** `117359`
- **Page ID:** `3904`
- **Turath URL:** https://app.turath.io/book/117359?page=3904
- **Verbatim Arabic Chain:** حدَّثنا محمدُ بنُ الصَّبَّاح البزاز، حدَّثنا إبراهيمُ بنُ سعدِ. [وحدَّثنا محمدُ بنُ عيسى، حدَّثنا عبدُ الله بنُ جعفر المَخرَمي وإبراهيمُ بن سعدٍ]، عن سعدِ بن إبراهيم، عن القاسِمِ بن محمد عن عائشة قالت: قال رسولُ الله ﷺ
- **Verbatim Arabic Matn:** "من أحْدَثَ في أمْرِنا هذا ما ليس فيه، فهو رَدُّ"
- **Wording note:** Main text "ما ليس فيه"; editor's footnote 3 on the same page: "في رواية ابن الأعرابي: ما ليس منه. كما في هامش (هـ)". Abu Dawud separates Ibn al-Tabba''s wording (R8 and R9) on line 1 of page_id `3905` (7/16): `من صنع أمرا على غير أمرنا فهو رد`.
- **Editor's grade (footnote 4, same page):** "إسناده صحيح. وأخرجه البخاري (٢٦٩٧)، ومسلم (١٧١٨)، وابن ماجه (١٤) من طريق سعد ابن إبراهيم، به. وهو في "مسند أحمد" (٢٦٠٣٣)، و"صحيح ابن حبان" (٢٦) و(٢٧)."
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_ABU_DAWUD` <- `NAR_MUHAMMAD_SABBAH_DULABI` (`حدثنا`): Abu Dawud from Muhammad ibn al-Sabbah al-Bazzaz, on the page above.
  - `NAR_MUHAMMAD_SABBAH_DULABI` <- `NAR_IBRAHIM_SAD` (`حدثنا`): Muhammad ibn al-Sabbah from Ibrahim ibn Sa'd, on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن`): Ibrahim ibn Sa'd from Sa'd ibn Ibrahim (his father), on the page above; the shared "عن سعد بن إبراهيم" follows the tahwil and governs both strands.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): Sa'd ibn Ibrahim from al-Qasim ibn Muhammad, on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): al-Qasim ibn Muhammad from 'A'ishah, on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله`): 'A'ishah from the Prophet ﷺ, on the page above.
- **Identity note:** "محمد بن الصباح البزاز" is presumably Muhammad ibn al-Sabbah al-Dulabi al-Bazzaz al-Baghdadi (d. 227 AH), not Muhammad ibn al-Sabbah al-Jarjara'i; the page gives only the nisbah al-Bazzaz. *(resolved in 03 and 2026-12-24 audit)*

## R8: Sunan Abi Dawud #4606, second strand via al-Makhrami (al-Arna'ut 7/15 to 16)
- **Collection:** Sunan Abi Dawud (سنن أبي داود), ed. al-Arna'ut
- **Turath Book ID:** `117359`
- **Page ID:** `3904, 3905`
- **Turath URL:** https://app.turath.io/book/117359?page=3904 and https://app.turath.io/book/117359?page=3905
- **Verbatim Arabic Chain:** وحدَّثنا محمدُ بنُ عيسى، حدَّثنا عبدُ الله بنُ جعفر المَخرَمي وإبراهيمُ بن سعدٍ، عن سعدِ بن إبراهيم، عن القاسِمِ بن محمد عن عائشة قالت: قال رسولُ الله ﷺ
- **Verbatim Arabic Matn (line 1 of page_id `3905`, 7/16):** قال ابن عيسى: قال النبيَّ ﷺ: "مَنْ صَنَعَ أمرًا على غير أمرِنا فهو ردٌّ". (Explicitly separated from R7; only al-Makhrami vs Ibrahim ibn Sa'd remain unseparated inside Ibn 'Isa's line.)
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_ABU_DAWUD` <- `NAR_MUHAMMAD_ISA_TABBA` (`حدثنا`): Abu Dawud from Muhammad ibn 'Isa, on the page above.
  - `NAR_MUHAMMAD_ISA_TABBA` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): Muhammad ibn 'Isa from 'Abd Allah ibn Ja'far al-Makhrami, on the page above.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): al-Makhrami from Sa'd ibn Ibrahim, on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله`): on the page above.
- **Identity note:** "محمد بن عيسى" (Abu Dawud's teacher, unqualified on the page) is presumably Muhammad ibn 'Isa ibn Najih ibn al-Tabba' (d. 224 AH). [Needs Primary Verification]. "عبد الله بن جعفر المخرمي" is presumably 'Abd Allah ibn Ja'far ibn 'Abd al-Rahman al-Zuhri al-Makhrami al-Madani (d. 170 AH); not to be confused with 'Abd Allah ibn Ja'far ibn Najih al-Madini (father of 'Ali ibn al-Madini). [Needs Primary Verification].

## R9: Sunan Abi Dawud #4606, second strand via Ibrahim ibn Sa'd (al-Arna'ut 7/15 to 16)
- **Collection:** Sunan Abi Dawud (سنن أبي داود), ed. al-Arna'ut
- **Turath Book ID:** `117359`
- **Page ID:** `3904, 3905`
- **Turath URL:** https://app.turath.io/book/117359?page=3904 and https://app.turath.io/book/117359?page=3905
- **Verbatim Arabic Chain:** وحدَّثنا محمدُ بنُ عيسى، حدَّثنا عبدُ الله بنُ جعفر المَخرَمي وإبراهيمُ بن سعدٍ، عن سعدِ بن إبراهيم، عن القاسِمِ بن محمد عن عائشة قالت: قال رسولُ الله ﷺ
- **Verbatim Arabic Matn (line 1 of page_id `3905`, 7/16):** قال ابن عيسى: قال النبيَّ ﷺ: "مَنْ صَنَعَ أمرًا على غير أمرِنا فهو ردٌّ". (Shared with R8; separated from R7.)
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_ABU_DAWUD` <- `NAR_MUHAMMAD_ISA_TABBA` (`حدثنا`): on the page above.
  - `NAR_MUHAMMAD_ISA_TABBA` <- `NAR_IBRAHIM_SAD` (`حدثنا`): Muhammad ibn 'Isa from Ibrahim ibn Sa'd (paired with al-Makhrami), on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله`): on the page above.
- **Note:** R7 and R9 share every edge from Ibrahim ibn Sa'd upward; they differ only at Abu Dawud's teacher. Do not count them as independent above Ibrahim.

## R10: Sunan Ibn Majah #14 (ed. Hadi 1/51)
- **Collection:** Sunan Ibn Majah (سنن ابن ماجه), Abwab al-Sunnah, Bab ta'zim hadith Rasul Allah ﷺ
- **Turath Book ID:** `1194`
- **Page ID:** `46`
- **Turath URL:** https://app.turath.io/book/1194?page=46
- **Verbatim Arabic Chain:** حَدَّثَنَا أَبُو مَرْوَانَ مُحَمَّدُ بْنُ عُثْمَانَ الْعُثْمَانِيُّ [قَالَ:] حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدِ بْنِ إِبْرَاهِيمَ بْنِ عَبْدِ الرَّحْمَنِ بْنِ عَوْفٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، أَنَّ رَسُولَ اللهِ ﷺ قَالَ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ، فَهُوَ رَدٌّ"
- **Editor's grade and takhrij (same page):** "(صحيح)" ... "[خ: ٢٦٩٧، م: ١٧١٨، د: ٤٦٠٦، تحفة: ١٧٤٥٥]". The bracketed "[قال:]" is an editor's addition from the Mahmudiyyah copy (footnote 8).
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / أن ... قال
- **Edge-by-Edge Proof:**
  - `COL_IBN_MAJAH` <- `NAR_MUHAMMAD_UTHMAN_UTHMANI` (`حدثنا`): Ibn Majah from Abu Marwan Muhammad ibn 'Uthman al-'Uthmani, on the page above.
  - `NAR_MUHAMMAD_UTHMAN_UTHMANI` <- `NAR_IBRAHIM_SAD` (`حدثنا`): from Ibrahim ibn Sa'd ibn Ibrahim ibn 'Abd al-Rahman ibn 'Awf (full lineage on the page, which fixes his identity), on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن أبيه`): Ibrahim from his father Sa'd ibn Ibrahim, on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`أن رسول الله ﷺ قال`): on the page above.
- **Related but not counted (same page):** Ibn Majah #13 (Abu Rafi', "لا ألفين أحدكم متكئا على أريكته") and #12 (al-Miqdam ibn Ma'dikarib) are different hadiths, per the contracts.

## R11: Sunan al-Daraqutni #4534, via Ahmad ibn Ibrahim al-Mawsili (5/402 to 403)
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771`
- **Page ID:** `4250` (printed page break ⦗٤٠٣⦘ falls inside this page_id, between "القاسم بن محمد" and "عن عائشة")
- **Turath URL:** https://app.turath.io/book/9771?page=4250
- **Verbatim Arabic Chain:** نا عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ عَبْدِ الْعَزِيزِ، نا أَحْمَدُ بْنُ إِبْرَاهِيمَ الْمَوْصِلِيُّ، وَإِسْحَاقُ بْنُ إِبْرَاهِيمَ الْمَرْوَزِيُّ، وَغَيْرُهُمَا قَالُوا: نا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** نا (حدثنا) / نا / قالوا: نا / عن أبيه / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_DARAQUTNI` <- `NAR_ABDULLAH_MUHAMMAD_BAGHAWI` (`نا`): al-Daraqutni from 'Abd Allah ibn Muhammad ibn 'Abd al-'Aziz, on the page above.
  - `NAR_ABDULLAH_MUHAMMAD_BAGHAWI` <- `NAR_AHMAD_IBRAHIM_MAWSILI` (`نا`): from Ahmad ibn Ibrahim al-Mawsili, on the page above.
  - `NAR_AHMAD_IBRAHIM_MAWSILI` <- `NAR_IBRAHIM_SAD` (`قالوا: نا`): on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن أبيه`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله`): on the page above.
- **Identity note:** 'Abd Allah ibn Muhammad ibn 'Abd al-'Aziz is presumably Abu al-Qasim al-Baghawi (d. 317 AH), a frequent teacher of al-Daraqutni; Ahmad ibn Ibrahim al-Mawsili is presumably Abu 'Ali Ahmad ibn Ibrahim ibn Khalid al-Mawsili (d. 236 AH). Neither identification is stated on the page. [Needs Primary Verification]. The page also says "وغيرهما" (unnamed further students of Ibrahim ibn Sa'd); not modelled as nodes.

## R12: Sunan al-Daraqutni #4534, via Ishaq ibn Ibrahim al-Marwazi (5/402 to 403)
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771`
- **Page ID:** `4250`
- **Turath URL:** https://app.turath.io/book/9771?page=4250
- **Verbatim Arabic Chain:** نا عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ عَبْدِ الْعَزِيزِ، نا أَحْمَدُ بْنُ إِبْرَاهِيمَ الْمَوْصِلِيُّ، وَإِسْحَاقُ بْنُ إِبْرَاهِيمَ الْمَرْوَزِيُّ، وَغَيْرُهُمَا قَالُوا: نا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ» (shared with R11)
- **Transmission Terms (`صيغ الأداء`):** نا / نا / قالوا: نا / عن أبيه / عن / عن / قالت: قال
- **Edge-by-Edge Proof:**
  - `COL_DARAQUTNI` <- `NAR_ABDULLAH_MUHAMMAD_BAGHAWI` (`نا`): on the page above.
  - `NAR_ABDULLAH_MUHAMMAD_BAGHAWI` <- `NAR_ISHAQ_IBRAHIM_MARWAZI` (`نا`): from Ishaq ibn Ibrahim al-Marwazi, on the page above.
  - `NAR_ISHAQ_IBRAHIM_MARWAZI` <- `NAR_IBRAHIM_SAD` (`قالوا: نا`): on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن أبيه`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله`): on the page above.
- **Identity note:** "إسحاق بن إبراهيم المروزي" here is presumably Ishaq ibn Abi Isra'il (Ishaq ibn Ibrahim ibn Kamajar al-Marwazi, d. about 245 AH), a known student of Ibrahim ibn Sa'd; must NOT be merged with Ishaq ibn Rahawayh (Ishaq ibn Ibrahim al-Hanzali al-Marwazi, d. 238 AH), who shares name, father's name and nisbah. *(resolved in 03 and 2026-12-24 audit)*

## R13: Musnad Ahmad #24450 (al-Risalah 40/507)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 24450
- **Turath Book ID:** `25794`
- **Page ID:** `20649`
- **Turath URL:** https://app.turath.io/book/25794?page=20649
- **Verbatim Arabic Chain:** حَدَّثَنَا إِسْحَاقُ بْنُ عِيسَى قَالَ: حَدَّثَنِي عَبْدُ اللهِ بْنُ جَعْفَرٍ الزُّهْرِيُّ، مِنْ آلِ الْمِسْوَرِ بْنِ مَخْرَمَةَ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ قَالَتْ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** مَنْ " صَنَعَ أَمْرًا عَلَى غَيْرِ أَمْرِنَا، فَهُوَ مَرْدُودٌ "
- **Wording note:** distinct wording "صنع أمرا على غير أمرنا فهو مردود". Editor's note (2): manuscript (م) reads "من غير أمرنا" for "على غير أمرنا". The editors' footnote (3) on the same page grades it "إسناده صحته [sic] على شرط مسلم. إسحاق بن عيسى، وعبد الله بن جعفر من رجاله، وبقية رجاله ثقات رجال الشيخين", and misattributes al-Bukhari's wording ("بلفظ: من أحدث في أمرنا هذا ما ليس فيه، فهو رد") to Muslim (1718/18, which actually reads `من عمل عملا...` and 1718/17 reads `ما ليس منه`). Note print typo `حديمق` normalized to `حديث` and misplaced quote mark before `صنع`. It also cites Ibn Abi 'Asim, al-Sunnah (52, 53), and Abu Nu'aym, al-Hilyah 3/173, via Marwan ibn Muhammad and 'Abd al-Wahid ibn Abi 'Awn from Sa'd. Abu Nu'aym's quoted verdict: "هذا حديث صحيح ثابت من حديث سعد، عن القاسم، متفق عليه، غريب من حديث عبد الواحد بن أبي عون، ورواه عن سعد عدة". These are secondary references only; their primary pages were not fetched [Needs Primary Verification].
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثني / عن / عن / عن / قالت: قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_ISHAQ_ISA_TABBA` (`حدثنا`): Ahmad from Ishaq ibn 'Isa, on the page above. The identification as Ibn al-Tabba' comes from the editors' note at page_id 20650 ("إسحاق: وهو ابن عيسى، ابن الطباع").
  - `NAR_ISHAQ_ISA_TABBA` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثني`): Ishaq ibn 'Isa from 'Abd Allah ibn Ja'far al-Zuhri "من آل المسور بن مخرمة" (that is, al-Makhrami), on the page above.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): 'Abd Allah ibn Ja'far from Sa'd ibn Ibrahim, on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): Sa'd ibn Ibrahim from al-Qasim ibn Muhammad, on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): al-Qasim ibn Muhammad from 'A'ishah, on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال رسول الله ﷺ`): 'A'ishah from Prophet Muhammad ﷺ, on the page above.

## R14: Musnad Ahmad #25128 (al-Risalah 42/61 to 62)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 25128
- **Turath Book ID:** `25794`
- **Page ID:** `21232` (chain begins) and `21233` (matn ends)
- **Turath URL:** https://app.turath.io/book/25794?page=21232 and https://app.turath.io/book/25794?page=21233
- **Verbatim Arabic Chain:** حَدَّثَنَا مُحَمَّدُ بْنُ جَعْفَرٍ غُنْدَرٌ، حَدَّثَنَا عَبْدُ اللهِ بْنُ جَعْفَرٍ الْمَخْرَمِيُّ، أَخْبَرَنِي سَعْدُ بْنُ إِبْرَاهِيمَ: أَنَّ رَجُلًا أَوْصَى فِي مَسَاكِنَ لَهُ بِثُلُثِ كُلِّ مَسْكَنٍ لِإِنْسَانٍ، فَسَأَلْتُ الْقَاسِمَ بْنَ مُحَمَّدٍ، فَقَالَ: اجْمَعْ ثَلَاثَةً فِي مَكَانِ وَاحِدٍ، فَإِنِّي سَمِعْتُ عَائِشَةَ، تَقُولُ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا، فَأَمْرُهُ رَدٌّ "
- **Wording note:** the "من عمل عملا" wording with "فأمره رد" (not "فهو رد"). It comes with the bequest story: Sa'd asks al-Qasim, and al-Qasim cites the Hadith. Editors (page_id 21233, n. 1): "إسناده صحيح على شرط مسلم. عبد الله بن جعفر المخرمي من رجاله، وبقية رجاله ثقات رجال الشيخين"; they also cite Ibn Rahawayh (979), Muslim (1718/18) and Abu 'Awanah 4/18. Their cross-reference "وسلف برقم (24405)" appears to be a misprint: no. 24405 (page_id 20609) is a different Hadith ('Abd al-Rahman ibn Abi al-Rijal, about a sale). The matching earlier number is 24450 (R13), as the editors' own note at page_id 21846 says. [Needs Primary Verification]
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / أخبرني / (Sa'd: فسألت القاسم) / سمعت / قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_GHUNDAR` (`حدثنا`): Ahmad from Muhammad ibn Ja'far Ghundar (named "غندر" in the chain), on page 21232.
  - `NAR_GHUNDAR` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): Ghundar from 'Abd Allah ibn Ja'far al-Makhrami (named "المخرمي" in the chain), on page 21232.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`أخبرني`): 'Abd Allah ibn Ja'far from Sa'd ibn Ibrahim, on page 21232.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`فسألت`, direct questioning): Sa'd questions al-Qasim ibn Muhammad in person, on page 21233.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`سمعت`): al-Qasim says "فإني سمعت عائشة تقول", on page 21233.
  - `COMP_AISHAH` <- `PROPHET` (`قال`): on page 21233.

## R15: Musnad Ahmad #25472 (al-Risalah 42/299)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 25472
- **Turath Book ID:** `25794`
- **Page ID:** `21470`
- **Turath URL:** https://app.turath.io/book/25794?page=21470
- **Verbatim Arabic Chain:** حَدَّثَنَا عَبْدُ الرَّحْمَنِ، حَدَّثَنَا عَبْدُ اللهِ بْنُ جَعْفَرٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، سَمِعَ الْقَاسِمَ، قَالَ: سَمِعْتُ عَائِشَةَ، تَقُولُ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا، فَهُوَ رَدٌّ "
- **Wording note:** the "من عمل عملا" wording. Editors' footnote (1): "إسناده صحيح على شرط مسلم. عبد الرحمن: هو ابنُ مهدي. وسلف برقم (24450)".
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / سمع / سمعت / قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_IBN_MAHDI` (`حدثنا`): Ahmad from 'Abd al-Rahman. The editors identify him as Ibn Mahdi on the page above.
  - `NAR_IBN_MAHDI` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): 'Abd al-Rahman ibn Mahdi from "عبد الله بن جعفر", on the page above. The chain gives no lineage for 'Abd Allah ibn Ja'far. He is taken as al-Makhrami for three reasons: the teacher (Sa'd ibn Ibrahim) is the same as in R13, R14 and R17; the matn is the same; and the editors cross-refer to no. 24450 (al-Makhrami) and grade "على شرط مسلم". This identification is an inference; it must not be merged with 'Abd Allah ibn Ja'far ibn Najih al-Madini without rijal confirmation that Ibn Mahdi narrates from al-Makhrami [Needs Primary Verification].
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`سمع`): "عن سعد بن إبراهيم، سمع القاسم", an explicit statement that Sa'd heard al-Qasim, on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`سمعت`): "قال: سمعت عائشة تقول", on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قال`): on the page above.

## R16: Musnad Ahmad #26033 (al-Risalah 43/157)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 26033
- **Turath Book ID:** `25794`
- **Page ID:** `21845` (the editors' takhrij continues on `21846`)
- **Turath URL:** https://app.turath.io/book/25794?page=21845
- **Verbatim Arabic Chain:** حَدَّثَنَا يَزِيدُ، عَنْ إِبْرَاهِيمَ بْنِ سَعْدٍ، قَالَ: أَخْبَرَنِي أَبِي، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ "
- **Wording note:** the "من أحدث" wording, without "هذا". Editors' footnote (3): "إسناده صحيح على شرط الشيخين. يزيد: هو ابنُ هارون، وإبراهيم بن سعد: هو ابنُ إبراهيم بن عبد الرحمن بن عوف". Their takhrij continues on page_id 21846: al-Tayalisi (1422), al-Bukhari (2697), Muslim (1718), Abu Dawud (4606), Ibn Majah (14), Abu Ya'la (4594), Abu 'Awanah, Ibn Hibban (26, 27), Ibn 'Adi, al-Daraqutni 4/224 to 225, al-Lalaka'i (190, 191), al-Quda'i (359 to 361), al-Bayhaqi 10/119 and al-Baghawi (103), "من طرق عن إبراهيم بن سعد". The same note records the 'ilal point: al-Daraqutni 4/225 has it via Sahl ibn Suqayr <- Ibrahim ibn Sa'd <- al-Zuhri <- al-Qasim, with the wording "من صنع في ماله ما ليس في كتاب الله، فهو مردود", and comments "قوله: عن الزهري، خطأ قبيح". That is secondary here; Group B owns the primary al-Daraqutni page.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن / أخبرني / عن / عن / قالت: قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_YAZID_HARUN` (`حدثنا`): Ahmad from Yazid, whom the editors identify as Ibn Harun on the page above. Existing archive ID.
  - `NAR_YAZID_HARUN` <- `NAR_IBRAHIM_SAD` (`عن`): Yazid ibn Harun from Ibrahim ibn Sa'd, whom the editors identify as the son of Sa'd ibn Ibrahim ibn 'Abd al-Rahman ibn 'Awf on the page above. In the preceding Hadith (no. 26032, same page), the same pair uses "أخبرنا".
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`أخبرني أبي`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال`): on the page above.

## R17: Musnad Ahmad #26191 (al-Risalah 43/260 to 261)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 26191
- **Turath Book ID:** `25794`
- **Page ID:** `21948` (chain and story begin) and `21949` (matn)
- **Turath URL:** https://app.turath.io/book/25794?page=21948 and https://app.turath.io/book/25794?page=21949
- **Verbatim Arabic Chain:** حَدَّثَنَا حَمَّادُ بْنُ خَالِدٍ، قَالَ: حَدَّثَنَا عَبْدُ اللهِ بْنُ جَعْفَرٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، سُئِلَ عَنْ رَجُلٍ أَوْصَى بِثَلَاثِ مَسَاكِنَ لَهُ، فَقَالَ الْقَاسِمُ: يُخْرَجُ [page break] ذَاكَ حَتَّى يُجْعَلَ فِي مَسْكَنٍ وَاحِدٍ، وَقَدْ سَمِعْتُ عَائِشَةَ تَقُولُ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ "
- **Wording note:** the "من عمل عملا" wording, with the bequest story as in R14. Editors' note (4) on page_id 21948 says the words "بن خالد" come only from manuscripts (ظ2) and (م). Editors' footnote (1) on page_id 21949: "إسناده صحيح على شرط مسلم، وهو مكرر (25128)، غير شيخ أحمد. وسلف برقم (24450)". This explicitly equates the chain with R14, which names al-Makhrami. In the plan, this Hadith was listed as an "Afla' / Sa'd" route. That is wrong: Aflah ibn Humayd appears only in the next Hadith (no. 26192, "حدثنا حماد، حدثنا أفلح، عن القاسم، عن عائشة"), which is about fasting while in a state of major impurity. That is a different Hadith and is not counted.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن (al-Qasim questioned) / سمعت / قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_HAMMAD_KHALID_KHAYYAT` (`حدثنا`): Ahmad from Hammad ibn Khalid. The editors' note (1) on Hadith 26189 on the same page identifies him as al-Khayyat ("حماد بن خالد - وهو الخياط - من رجاله"), and Hadith 26190 on the same page names him "حماد بن خالد الخياط".
  - `NAR_HAMMAD_KHALID_KHAYYAT` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`حدثنا`): Hammad ibn Khalid from 'Abd Allah ibn Ja'far, on page 21948. He is identified as al-Makhrami through the editors' "مكرر (25128)" note on page 21949.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): on page 21948.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`, reported questioning): on page 21948.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`سمعت`): "وقد سمعت عائشة تقول", on page 21949.
  - `COMP_AISHAH` <- `PROPHET` (`قال`): on page 21949.

## R18: Musnad Ahmad #26329 (al-Risalah 43/351)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد), al-Risalah edition, Hadith 26329
- **Turath Book ID:** `25794`
- **Page ID:** `22039`
- **Turath URL:** https://app.turath.io/book/25794?page=22039
- **Verbatim Arabic Chain:** حَدَّثَنَا يَعْقُوبُ، قَالَ: حَدَّثَنَا أَبِي، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ "
- **Wording note:** the "من أحدث في أمرنا هذا" wording. Editors' note (1): manuscripts (ظ7), (ظ8) and (هـ) read "فيه" for "منه". Footnote (2): "إسناده صحيح على شرط الشيخين. يعقوب: هو ابن إبراهيم بن سعد بن إبراهيم بن عبد الرحمن بن عوف. وهو مكرر (26033) غير شيخ أحمد". The Qur'an verse on this page belongs to the next Hadith (no. 26330, about Sahlah bint Suhayl) and is not used.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قالت: قال (collector first)
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_YAQUB_IBRAHIM_SAD` (`حدثنا`): Ahmad from Ya'qub, whom the editors identify as the son of Ibrahim ibn Sa'd, on the page above.
  - `NAR_YAQUB_IBRAHIM_SAD` <- `NAR_IBRAHIM_SAD` (`حدثنا أبي`): Ya'qub from his father Ibrahim ibn Sa'd, on the page above.
  - `NAR_IBRAHIM_SAD` <- `NAR_SAD_IBRAHIM` (`عن أبيه`): Ibrahim from his father Sa'd ibn Ibrahim, on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` (`عن`): on the page above.
  - `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` (`عن`): on the page above.
  - `COMP_AISHAH` <- `PROPHET` (`قالت: قال`): on the page above.

## Suspended Notes (تعليق) Not Counted as Routes
Al-Bukhari states these two strands without a connected chain of his own, immediately after R1. They are documented here as evidence for the census of Sa'd ibn Ibrahim's students and are not drawn in the JSON tree.

### T1: Sahih al-Bukhari #2697, suspended note (تعليق) via 'Abd Allah ibn Ja'far al-Makhrami
- **Collection:** Sahih al-Bukhari (صحيح البخاري), immediately after R1 (mu'allaq, no connected chain from al-Bukhari)
- **Turath Book ID:** `735`
- **Page ID:** `4323`
- **Turath URL:** https://app.turath.io/book/735?page=4323
- **Verbatim Arabic Chain (suspended):** رَوَاهُ عَبْدُ اللَّهِ بْنُ جَعْفَرٍ الْمَخْرَمِيُّ، وَعَبْدُ الْوَاحِدِ بْنُ أَبِي عَوْنٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ.
- **Verbatim Arabic Matn:** None given by al-Bukhari here (refers back to R1). Ibn Hajar, Fath al-Bari 5/302 (page_id `3084`), states the Makhrami wording connected elsewhere is "مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ", and that "رِوَايَتُهُ هَذِهِ وَصَلَهَا مُسْلِمٌ مِنْ طَرِيقِ أَبِي عَامِرٍ الْعَقَدِيِّ، وَالْبُخَارِيُّ فِي كِتَابِ خَلْقِ أَفْعَالِ الْعِبَادِ" (see R4, R5, R6). Taghliq al-Ta'liq (book `347`, page_id `884`, 3/397) gives connected chains to al-Makhrami via Mansur ibn Salamah al-Khuza'i, al-Qa'nabi and Yahya ibn 'Abd al-Hamid (secondary, not traced).
- **Transmission Terms (`صيغ الأداء`):** رواه (ta'liq) / عن; Sa'd to 'A'ishah implied by R1
- **Edge-by-Edge Proof:**
  - `COL_BUKHARI` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI` (`رواه`, ta'liq): suspended, no direct transmission edge; al-Bukhari (b. 194) did not meet al-Makhrami (d. 170 per Mukhtasar Tarikh Dimashq snippet, book `3118`, page_id `4088`: "توفي عبد الله بن جعفر سنة تسعين ومئة. وقيل: سنة سبعين ومئة") *(resolved in 03 and 2026-12-24 audit)*. Folio writer may render this as a suspended edge or drop it in favour of R6.
  - `NAR_ABDULLAH_JAFAR_MAKHRAMI` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - `NAR_SAD_IBRAHIM` <- `NAR_QASIM_MUHAMMAD` <- `COMP_AISHAH` <- `PROPHET`: not stated in the ta'liq; implied by reference to R1 and connected in R4 to R6.

### T2: Sahih al-Bukhari #2697, suspended note (تعليق) via 'Abd al-Wahid ibn Abi 'Awn
- **Collection:** Sahih al-Bukhari (صحيح البخاري), same note as T1 (mu'allaq)
- **Turath Book ID:** `735`
- **Page ID:** `4323`
- **Turath URL:** https://app.turath.io/book/735?page=4323
- **Verbatim Arabic Chain (suspended):** رَوَاهُ عَبْدُ اللَّهِ بْنُ جَعْفَرٍ الْمَخْرَمِيُّ، وَعَبْدُ الْوَاحِدِ بْنُ أَبِي عَوْنٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ.
- **Verbatim Arabic Matn:** None given by al-Bukhari. Connection reported by Ibn Hajar: Fath al-Bari 5/302 (page_id `3084`): "وَصَلَهُ الدَّارَقُطْنِيُّ مِنْ طَرِيقِ عَبْدِ الْعَزِيزِ بْنِ مُحَمَّدٍ عَنْهُ بِلَفْظِ: مَنْ فَعَلَ أَمْرًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ". Taghliq al-Ta'liq (book `347`, page_id `885`, 3/398): "... ثَنَا عَبْدُ الأَعْلَى بْنُ حَمَّاد ثَنَا عبد الْعَزِيز ابْن مُحَمَّدٍ الدَّرَاوَرْدِيُّ عَنْ عَبْدِ الْوَاحِدِ بْنِ أَبِي عَوْنٍ عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ عَنِ الْقَاسِمِ عَنْ عَائِشَةَ أَنَّ النَّبِيَّ ﷺ قَالَ مَنْ فَعَلَ أَمْرًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ" then "رَوَاهُ الدَّارَقُطْنِيّ عَن عبد اللَّهِ بْنُ مُحَمَّدِ بْنِ عَبْدِ الْعَزِيز". Verified directly on Sunan al-Daraqutni book `9771`, page_id `4252` (5/406, `#4536`): `نا عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ عَبْدِ الْعَزِيزِ، نا عَبْدُ الْأَعْلَى بْنُ حَمَّادٍ، نا عَبْدُ الْعَزِيزِ بْنُ مُحَمَّدٍ، عَنْ عَبْدِ الْوَاحِدِ بْنِ أَبِي عَوْنٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، أَنَّ النَّبِيَّ ﷺ، قَالَ: «مَنْ فَعَلَ أَمْرًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ مَرْدُودٌ»` (ending `مَرْدُودٌ`, not `رَدٌّ`).
- **Transmission Terms (`صيغ الأداء`):** رواه (ta'liq) / عن
- **Edge-by-Edge Proof:**
  - `COL_BUKHARI` <- `NAR_ABD_WAHID_ABI_AWN` (`رواه`, ta'liq): suspended, no direct transmission edge.
  - `NAR_ABD_WAHID_ABI_AWN` <- `NAR_SAD_IBRAHIM` (`عن`): on the page above.
  - Upper links implied by R1; connected directly in primary source Sunan al-Daraqutni #4536 (`9771/4252`, 5/406).

## Appendix (routes-A.md): Notes for the Coordinator (not routes)
- Bukhari also cites the Muslim wording without any chain in two chapter titles: Kitab al-Buyu', Bab al-Najsh (book `735`, page_id `3434`, 2/753: "(وَمَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ). [ر: ٢٥٥٠]") and Kitab al-I'tisam, Bab 20 (page_id `11015`, 6/2675). Not routes; mention in 03.
- Wording map within Group A: "ما ليس فيه" (R1, Bukhari main text; variant "منه" in some manuscripts), "ما ليس منه" (R2, R3), "من عمل عملا ليس عليه أمرنا" (R4, R5, R6, and al-Makhrami per Ibn Hajar), "من فعل أمرا ليس عليه أمرنا" ('Abd al-Wahid ibn Abi 'Awn via al-Daraqutni, secondary only). The "عمل" wording tracks the 'Abd Allah ibn Ja'far branch; the "أحدث" wording tracks the Ibrahim ibn Sa'd branch.
- Fath al-Bari 5/302 reports a story version via Muhammad ibn Ishaq <- 'Abd al-Wahid ("كان الفضل بن العباس بن عتبة بن أبي لهب أوصى بوصية ... فإن عائشة حدثتني") from Abu al-Husayn ibn Hamid's Kitab al-Sunnah: secondary only, not traced.

## Appendix (routes-B.md): 'Ilal Note (not a route): Sunan al-Daraqutni #4535, the "al-Zuhri" error
- **Turath Book ID:** `9771`, **Page ID:** `4251` (printed 5/406), https://app.turath.io/book/9771?page=4251
- **Verbatim Arabic:** ٤٥٣٥ - نا مُحَمَّدُ بْنُ الْحُسَيْنِ الْحَرَّانِيُّ، نا الْقَاسِمُ بْنُ عَبْدِ الرَّحْمَنِ الْفَارِقِيُّ، نا سَهْلُ بْنُ صُقَيْرٍ، نا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنِ الزُّهْرِيِّ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ صَنَعَ فِي مَالِهِ مَا لَيْسَ فِي كِتَابِ اللَّهِ فَهُوَ مَرْدُودٌ». قَوْلُهُ: عَنِ الزُّهْرِيِّ خَطَأٌ قَبِيحٌ
- **Reading:** al-Daraqutni himself judges the insertion of al-Zuhri in place of Sa'd ibn Ibrahim to be "a gross error" (خطأ قبيح). The matn also differs ("من صنع في ماله ... فهو مردود"). Sahl ibn Suqayr is the lone transmitter of this form from Ibrahim ibn Sa'd against R7, R9 to R12 and the Group A/C strands. Recommended treatment: document in 03 as a shadhdh/munkar variant ('illah point), do not count as a route or draw edges.
- **Verified (2026-12-24):** `25794/21846` (*Musnad Ahmad*, Risalah 43/158) is read and cited under R16, and the Risalah editors' "Daraqutni 4/225" refers to the earlier 4-volume edition corresponding to `9771` ed. `5/406` (`#4535`). Adjacent unmapped routes in `9771`: `#4536` (`4252`, T2 connected), `#4537` (`4253`, al-Makhrami parallel), and `#4538` (`4254`, `زفر بن عقيل الفهري` from al-Qasim).
- **Narrators (for 'ilal discussion only, no edges):** `NAR_MUHAMMAD_HUSAYN_HARRANI`, `NAR_QASIM_ABDURRAHMAN_FARIQI`, `NAR_SAHL_SUQAYR`, `NAR_ZUHRI` (named only as the erroneous link).

## Appendix (routes-C.md): Group C Notes (for 03-icma-and-notes.md)
- Branching at Sa'd ibn Ibrahim in Musnad Ahmad: through 'Abd Allah ibn Ja'far al-Makhrami there are four of Ahmad's teachers (Ishaq ibn 'Isa, Ghundar, Ibn Mahdi, Hammad ibn Khalid), all with "عمل عملا" or "صنع أمرا" wordings. Through Ibrahim ibn Sa'd there are two (Yazid ibn Harun, Ya'qub ibn Ibrahim), both with "أحدث في أمرنا" wordings. This wording split by student agrees with the editors' note that Muslim's "من عمل عملا" wording comes through 'Abd Allah ibn Ja'far.
- Explicit hearing is stated for Sa'd from al-Qasim (R14 "فسألت", R15 "سمع") and for al-Qasim from 'A'ishah (R14, R15, R17 "سمعت").
- Excluded as a different Hadith: no. 26192 (Afla' <- al-Qasim <- 'A'ishah, about fasting) and no. 26032 (Ibrahim ibn Sa'd <- father <- 'Urwah <- 'A'ishah, about Fatimah). Page 10889 (vol 22 p 238) only quotes the Hadith in commentary.
- The secondary parallels cited by the editors (Ibn Abi 'Asim al-Sunnah 52 and 53 via Marwan ibn Muhammad and 'Abd al-Wahid ibn Abi 'Awn; Abu Nu'aym, al-Hilyah 3/173; Ibn Hibban 26 and 27; Abu Ya'la 4594; al-Tayalisi 1422) were not traced from primary pages [Needs Primary Verification].


---

## Stage 1 Comprehensive Expansion Routes (2026-12-25)

Expanded primary-source sweep via Turath (app.turath.io) adding 30 routes across 10 additional primary collections (`25 counted`, `4 suspect`, `1 rejected`). Every route below was read directly from its Turath page; all status labels (`counted`, `suspect`, `rejected`) follow classical Hadith evaluation verified in `02-narrators-evidence.md`.

## R19: Sunan al-Daraqutni #4536 (5/406): Connects Bukhari `T2`
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771` | **Page ID:** `4252`
- **Turath URL:** https://app.turath.io/book/9771?page=4252
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٤٥٣٦ - نا عَبْدُ اللَّهِ بْنُ مُحَمَّدِ بْنِ عَبْدِ الْعَزِيزِ، نا عَبْدُ الْأَعْلَى بْنُ حَمَّادٍ، نا عَبْدُ الْعَزِيزِ بْنُ مُحَمَّدٍ، عَنْ عَبْدِ الْوَاحِدِ بْنِ أَبِي عَوْنٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، أَنَّ النَّبِيَّ ﷺ، قَالَ
- **Verbatim Arabic Matn:** «مَنْ فَعَلَ أَمْرًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ مَرْدُودٌ»
- **Transmission Terms (`صيغ الأداء`):** نا / نا / نا / عن / عن / عن / عن / أن النبي ﷺ قال
- **Scholarly Note:** Directly connects al-Bukhari's suspended note `T2` through `'Abd al-Wahid ibn Abi 'Awn` (3rd direct student of Sa'd ibn Ibrahim). Ends with `مَرْدُودٌ` rather than `رَدٌّ`.

## R20: Sunan al-Daraqutni #4537 (5/406), via al-Baghawi and Harun ibn 'Abd Allah
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771` | **Page ID:** `4253`
- **Turath URL:** https://app.turath.io/book/9771?page=4253
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٤٥٣٧ - نا عَبْدُ اللَّهِ بْنُ مُحَمَّدٍ، نا هَارُونُ بْنُ عَبْدِ اللَّهِ ح وَنا الْحُسَيْنُ بْنُ إِسْمَاعِيلَ، نا عَلِيُّ بْنُ مُسْلِمٍ، قَالَا: نا أَبُو عَامِرٍ، نا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ هُوَ الْمُخَرِّمِيُّ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، أَنَّ النَّبِيَّ ﷺ، قَالَ
- **Verbatim Arabic Matn:** «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** نا / نا / قالا: نا / نا / عن / عن / عن / أن النبي ﷺ قال
- **Scholarly Note:** Parallel through Abu 'Amir al-'Aqadi and al-Makhrami (`NAR_ABDULLAH_MUHAMMAD_BAGHAWI` <- `NAR_HARUN_ABDULLAH` <- `NAR_ABU_AMIR_AQADI` <- `NAR_ABDULLAH_JAFAR_MAKHRAMI`).

## R21: Sunan al-Daraqutni #4537 (5/406), via al-Mahamili and 'Ali ibn Muslim
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771` | **Page ID:** `4253`
- **Turath URL:** https://app.turath.io/book/9771?page=4253
- **Status:** `counted`
- **Verbatim Arabic Chain:** (second strand of #4537 above) وَنا الْحُسَيْنُ بْنُ إِسْمَاعِيلَ، نا عَلِيُّ بْنُ مُسْلِمٍ، قَالَا: نا أَبُو عَامِرٍ، نا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ هُوَ الْمُخَرِّمِيُّ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ
- **Verbatim Arabic Matn:** «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** نا / نا / قالا: نا / نا / عن / عن / عن / أن النبي ﷺ قال
- **Scholarly Note:** Second independent line inside #4537 (`NAR_MAHAMILI` <- `NAR_ALI_MUSLIM_TUSI` <- `NAR_ABU_AMIR_AQADI`).

## R22: Sunan al-Daraqutni #4538 (5/407): Zufar ibn 'Aqil al-Fihri Branch
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771` | **Page ID:** `4254`
- **Turath URL:** https://app.turath.io/book/9771?page=4254
- **Status:** `suspect`
- **Verbatim Arabic Chain:** ٤٥٣٨ - نا أَحْمَدُ بْنُ إِبْرَاهِيمَ بْنِ أَبِي الرِّجَالِ، نا أَبُو أُمَيَّةَ مُحَمَّدُ بْنُ إِبْرَاهِيمَ، نا يَحْيَى بْنُ صَالِحٍ الْوُحَاظِيُّ، نا عَبْدُ الْعَزِيزِ بْنُ مُحَمَّدٍ، ثنا زُفَرُ بْنُ عَقِيلٍ الْفِهْرِيُّ، قَالَ: سَمِعْتُ الْقَاسِمَ بْنَ مُحَمَّدٍ، يَقُولُ: سَمِعْتُ عَائِشَةَ ﵂، تَقُولُ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «كُلُّ أَمْرٍ لَمْ يَكُنْ عَلَيْهِ أَمْرُنَا فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** نا / نا / نا / نا / ثنا / سمعت / سمعت / قال
- **Scholarly Reason for `suspect`:** Introduces a second student of al-Qasim ibn Muhammad (`زفر بن عقيل الفهري`, also mentioned in *'Ilal al-Daraqutni* #3591, 14/240, `9082/5789`, as `زفر بن عقيل بن أسد الحجاز [printed: الحجار] فهري`). Al-Daraqutni highlights isolation: `تفرد به الدراوردي، من رواية يحيى بن صالح`. While Zufar ibn 'Aqil is an attested early Medinan narrator (*al-Tarikh al-Kabir* 4/392 `#4287`; *al-Jarh wa al-Ta'dil* 3/607 `#2750`; *al-Thiqat* 6/338), no explicit critic grading (`توثيق` or `تضعيف`) is recorded for him in the core works, and al-Darawardi has documented memory slips (`كان يحدث من كتب غيره فيخطئ`). Tagged `suspect` pending stronger corroboration.

## R23: Sunan al-Daraqutni #4535 (5/406): Rejected al-Zuhri Error
- **Collection:** Sunan al-Daraqutni (سنن الدارقطني)
- **Turath Book ID:** `9771` | **Page ID:** `4251`
- **Turath URL:** https://app.turath.io/book/9771?page=4251
- **Status:** `rejected`
- **Verbatim Arabic Chain:** ٤٥٣٥ - نا مُحَمَّدُ بْنُ الْحُسَيْنِ الْحَرَّانِيُّ، نا الْقَاسِمُ بْنُ عَبْدِ الرَّحْمَنِ الْفَارِقِيُّ، نا سَهْلُ بْنُ صُقَيْرٍ، نا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنِ الزُّهْرِيِّ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ صَنَعَ فِي مَالِهِ مَا لَيْسَ فِي كِتَابِ اللَّهِ فَهُوَ مَرْدُودٌ»
- **Transmission Terms (`صيغ الأداء`):** نا / نا / نا / نا / عن / عن / عن / قالت: قال
- **Scholarly Reason for `rejected`:** Al-Daraqutni himself rejects the insertion of al-Zuhri in place of Sa'd ibn Ibrahim right on this page: `قَوْلُهُ: عَنِ الزُّهْرِيِّ خَطَأٌ قَبِيحٌ`, and repeats in *'Ilal al-Daraqutni* #3591 (`9082/5788`, 14/239): `ووهم في ذكر الزهري`. Sahl ibn Suqayr al-Khilati is graded `منكر الحديث اتهمه الخطيب بالوضع` (*Taqrib* #2662). Formerly logged only in the Appendix; now explicitly numbered `R23` with status `rejected`.

## R24: Musnad Abi Dawud al-Tayalisi #1525 (3/43; older ed. #1422)
- **Collection:** Musnad Abi Dawud al-Tayalisi (مسند أبي داود الطيالسي)
- **Turath Book ID:** `1456` | **Page ID:** `1798`
- **Turath URL:** https://app.turath.io/book/1456?page=1798
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٥٢٥ - حَدَّثَنَا أَبُو دَاوُدَ ، قَالَ: حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ ، عَنْ أَبِيهِ ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ ، عَنْ عَائِشَةَ ، أَنَّ رَسُولَ اللهِ ﷺ قَالَ
- **Verbatim Arabic Matn:** «مَنْ فَعَلَ فِي أَمْرِنَا مَا لَا يَجُوزُ فَهُوَ رَدٌّ».
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / أن رسول الله ﷺ قال
- **Scholarly Note:** Tenth direct student of Ibrahim ibn Sa'd (relative to the initial 18-route sample), and earliest written *Musnad* containing this Hadith. Preserves the distinctive phrase `مَنْ فَعَلَ فِي أَمْرِنَا مَا لَا يَجُوزُ`.

## R25: Sahih Ibn Hibban #26 (al-Ihsan 1/207 to 208; al-Taqasim #2699, 3/430)
- **Collection:** Sahih Ibn Hibban (صحيح ابن حبان: الإحسان في تقريب صحيح ابن حبان / التقاسيم والأنواع)
- **Turath Book ID:** `1729` (pages `118`, `119`) and `537` (page `2914`)
- **Turath URL:** https://app.turath.io/book/1729?page=118 and https://app.turath.io/book/1729?page=119 (also https://app.turath.io/book/537?page=2914)
- **Status:** `suspect`
- **Verbatim Arabic Chain:** ٢٦ - أَخْبَرَنَا الْحَسَنُ بْنُ سُفْيَانَ قَالَ حَدَّثَنَا مُحَمَّدُ بْنُ خَالِدِ بْنِ عَبْدِ اللَّهِ قَالَ حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ عَنْ أَبِيهِ. أَنَّ رَجُلًا أَوْصَى بِوَصَايَا أَبَّرَهَا فِي مَالِهِ فَذَهَبْتُ إِلَى الْقَاسِمِ بْنِ مُحَمَّدٍ أَسْتَشِيرُهُ فَقَالَ القاسم: سَمِعْتُ عَائِشَةَ تَقُولُ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا هذا ما ليس منه فهو رد"
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / حدثنا / عن أبيه / (استشارة) / سمعت / قال
- **Scholarly Reason for `suspect`:** Chain passes through `محمد بن خالد بن عبد الله الطحان الواسطي` (`NAR_MUHAMMAD_KHALID_TAHHAN`), graded `ضعيف` in *Taqrib* #5846; the editor of *al-Ihsan* (`1729/119`, fn 2) notes `ضعّفه غير واحد`. Furthermore, this is the only Ibrahim ibn Sa'd strand that attaches the bequest story (ordinarily found in al-Makhrami's branch). Note: the core *matn* is strongly corroborated by `R1` to `R3`, `R26`, and others.

## R26: Sahih Ibn Hibban #27 (al-Ihsan 1/209; al-Taqasim #4109, 5/117)
- **Collection:** Sahih Ibn Hibban (صحيح ابن حبان: الإحسان في تقريب صحيح ابن حبان / التقاسيم والأنواع)
- **Turath Book ID:** `1729` (page `120`) and `537` (page `4498`)
- **Turath URL:** https://app.turath.io/book/1729?page=120 (also https://app.turath.io/book/537?page=4498)
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٢٧ - أَخْبَرَنَا أَحْمَدُ بْنُ عَلِيِّ بْنِ الْمُثَنَّى حَدَّثَنَا مُحَمَّدُ بْنُ الصَّبَّاحِ الدُّولَابِيُّ حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ حَدَّثَنَا أَبِي عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ. عَنْ عَائِشَةَ قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا ليس منه فهو رد"
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / حدثنا / حدثنا / عن / عن / قالت: قال
- **Scholarly Note:** Clean chain via Abu Ya'la (`NAR_ABU_YALA`) and Muhammad ibn al-Sabbah al-Dulabi; editor grades it `صحيح على شرط الشيخين`.

## R27: Mustakhraj Abi 'Awanah #6863 (14/44)
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8278`
- **Turath URL:** https://app.turath.io/book/18144?page=8278
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٦٨٦٣ - حدثنا يونس بن حبيب، قال: حدثنا أبو داود، قال: حدثنا إبراهيم بن سعد، عن أبيه، عن القاسم بن محمد، عن عائشة، أنّ رسول الله ﷺ قال
- **Verbatim Arabic Matn:** "من أحدث في أمرنا ما لا يجوز فهو ردّ"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / حدثنا / عن / عن / عن / أن رسول الله ﷺ قال
- **Scholarly Note:** Connects `COL_TAYALISI` (`R24`) via Yunus ibn Habib al-'Ijli al-Asbahani (`NAR_YUNUS_HABIB`). Notice the hybrid wording `من أحدث في أمرنا ما لا يجوز فهو ردّ` (combining Ibrahim's `أحدث` with al-Tayalisi's `ما لا يجوز`).

## R28: Mustakhraj Abi 'Awanah #6864 (14/44 to 45), via Sulayman ibn Dawud al-Hashimi
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8279`
- **Turath URL:** https://app.turath.io/book/18144?page=8279
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٦٨٦٤ - حدثنا أبو أمية الطرسوسي، قال: حدثنا أبو أيوب [العبّاسي] سليمان [بن داود] الهاشمي، وداود بن عبد الحميد بن ميمون بن مهران، وزكريا بن عدي، قالوا: حدثنا إبراهيم بن سعد، عن أبيه، عن القاسم بن محمد، عن عائشة قالت: قال [رسول الله] ﷺ
- **Verbatim Arabic Matn:** "من أحدث في أمرنا هذا ما ليس فيه فهو رد"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / قالوا: حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** First of three paired students of Ibrahim ibn Sa'd under Abu Umayyah al-Tarsusi (`NAR_ABU_UMAYYAH_TARSUSI` <- `NAR_SULAYMAN_DAWUD_HASHIMI`).

## R29: Mustakhraj Abi 'Awanah #6864 (14/44 to 45), via Dawud ibn 'Abd al-Hamid
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8279`
- **Turath URL:** https://app.turath.io/book/18144?page=8279
- **Status:** `suspect`
- **Verbatim Arabic Chain:** (second paired shaykh in #6864 above) وداود بن عبد الحميد بن ميمون بن مهران ... قالوا: حدثنا إبراهيم بن سعد، عن أبيه، عن القاسم بن محمد، عن عائشة
- **Verbatim Arabic Matn:** "من أحدث في أمرنا هذا ما ليس فيه فهو رد"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / قالوا: حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Reason for `suspect`:** `داود بن عبد الحميد` (`NAR_DAWUD_ABD_HAMID`): Abu Hatim al-Razi states in *al-Jarh wa al-Ta'dil* 3/418 (`#1911`, `2170/1376`): `لا أعرفه وهو ضعيف الحديث، يدل حديثه على ضعفه`. Moreover, the editor notes uncertainty whether this is the same Kufan/Mawsili narrator. The strand is corroborated by both companions in #6864 (`R28`, `R30`).

## R30: Mustakhraj Abi 'Awanah #6864 (14/44 to 45), via Zakariyya ibn 'Adi
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8279`
- **Turath URL:** https://app.turath.io/book/18144?page=8279
- **Status:** `counted`
- **Verbatim Arabic Chain:** (third paired shaykh in #6864 above) وزكريا بن عدي، قالوا: حدثنا إبراهيم بن سعد، عن أبيه، عن القاسم بن محمد، عن عائشة
- **Verbatim Arabic Matn:** "من أحدث في أمرنا هذا ما ليس فيه فهو رد"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / قالوا: حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Third paired student in #6864 (`NAR_ZAKARIYYA_ADI`, *Taqrib* #2024: `ثقة جليل يحفظ`).

## R31: Mustakhraj Abi 'Awanah #6865 (14/45; Dar al-Ma'rifah ed. #6409, 4/171)
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8280` (also `21618` page `5983`)
- **Turath URL:** https://app.turath.io/book/18144?page=8280
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٦٨٦٥ - حدثنا محمد بن إسماعيل بن سالم المكي، قال: حدثنا القعنبي عبد الله بن مسلمة، قال: حدثنا عبد الله بن جعفر المخرمي [ثقة] عن سعد، عن القاسم بن محمد، عن عائشة قالت: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** "من عمل عملًا ليس عليه أمرنا فأمره ردّ"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Introduces al-Qa'nabi (`NAR_QANABI`) as a direct student of al-Makhrami.

## R32: Mustakhraj Abi 'Awanah #6866 (14/46), via al-Nufayli and al-Hasan ibn Muhammad ibn A'yan
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8281`
- **Turath URL:** https://app.turath.io/book/18144?page=8281
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٦٨٦٦ - حدثنا علي بن عثمان النفيلي، قال: حدثنا الحسن بن محمد بن أعين ح، ... قالا: حدثنا عبد الله بن جعفر الزهري، قال: حدثني سعد بن إبراهيم أنّ رجلًا أوصى بمساكنَ له بثلث كلّ مسكن، فسألت القاسم بن محمد فقال: يجمع ثلثه في مكان، فإنّي سمعت عائشة تقول: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** "من عمل عملًا ليس عليه أمرنا فأمره ردٌّ"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / قالا: حدثنا / حدثني / (سؤال) / سمعت / قال
- **Scholarly Note:** Carries the bequest story and explicit hearing `حدثني سعد بن إبراهيم`. Adds `NAR_HASAN_MUHAMMAD_AYAN` under al-Makhrami.

## R33: Mustakhraj Abi 'Awanah #6866 (14/46), via Ahmad ibn Yahya al-Sabiri and Ibn 'Athmah
- **Collection:** Mustakhraj Abi 'Awanah (مستخرج أبي عوانة، ط الجامعة الإسلامية)
- **Turath Book ID:** `18144` | **Page ID:** `8281`
- **Turath URL:** https://app.turath.io/book/18144?page=8281
- **Status:** `counted`
- **Verbatim Arabic Chain:** (second strand of #6866 above) وحدثنا أحمد بن يحيى السابري، قال: حدثنا محمد بن خالد بن عثْمة، قالا: حدثنا عبد الله بن جعفر الزهري، قال: حدثني سعد بن إبراهيم ...
- **Verbatim Arabic Matn:** "من عمل عملًا ليس عليه أمرنا فأمره ردٌّ"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / قالا: حدثنا / حدثني / (سؤال) / سمعت / قال
- **Scholarly Note:** Adds `NAR_MUHAMMAD_KHALID_ATHMAH` (*Taqrib* #5847: `صدوق يخطئ`) under al-Makhrami. Note: `NAR_AHMAD_YAHYA_SABIRI` (`أحمد بن يحيى، أبو عبد الله الجرجاني، بياع السابري`) lacks a core-book entry `[Needs Primary Verification: death year and grade]`.

## R34: Ibn Abi 'Asim, al-Sunnah #52 (1/28)
- **Collection:** Kitab al-Sunnah by Ibn Abi 'Asim (السنة لابن أبي عاصم)
- **Turath Book ID:** `5930` (page `61`; also `12051` page `33`)
- **Turath URL:** https://app.turath.io/book/5930?page=61
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٥٢ - ثنا مَحْمُودُ بْنُ خَالِدٍ، ثنا مَرْوَانُ بْنُ مُحَمَّدٍ، ثنا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ، ثنا سَعْدُ بْنُ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، قَالَ: أَشْهَدُ لَسَمِعْتُ عَائِشَةَ، تَقُولُ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ مَرْدُودٌ» .
- **Transmission Terms (`صيغ الأداء`):** ثنا / ثنا / ثنا / ثنا / عن / أشهد لسمعت / قال
- **Scholarly Note:** Adds `NAR_MARWAN_MUHAMMAD_TATARI` under al-Makhrami (Damascene strand). Note al-Qasim's emphatic oath: `أشهد لسمعت عائشة`.

## R35: Ibn Abi 'Asim, al-Sunnah #53 (1/28): Muhammad ibn Ishaq via 'Abd al-Wahid
- **Collection:** Kitab al-Sunnah by Ibn Abi 'Asim (السنة لابن أبي عاصم)
- **Turath Book ID:** `5930` | **Page ID:** `61`
- **Turath URL:** https://app.turath.io/book/5930?page=61
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٥٣ - ثنا أَبُو شُرَحْبِيلَ، حَدَّثَنَا أَبُو الْيَمَانِ، عَنْ إِسْمَاعِيلَ، عَنْ مُحَمَّدِ بْنِ إِسْحَاقَ، عَنْ عَبْدِ الْوَاحِدِ بْنِ أَبِي عَوْنٍ، عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، عَنِ النَّبِيِّ ﷺ
- **Verbatim Arabic Matn:** بِنَحْوِهِ (refers back to #52: «مَنْ عَمِلَ عَمَلًا لَيْسَ عَلَيْهِ أَمْرُنَا فَهُوَ مَرْدُودٌ»)
- **Transmission Terms (`صيغ الأداء`):** ثنا / حدثنا / عن / عن / عن / عن / عن / عن / عن النبي ﷺ
- **Scholarly Note:** Second independent connection of `'Abd al-Wahid ibn Abi 'Awn` (via `NAR_IBN_ISHAQ` and Homsi transmitters). Note defect cross-check from *'Ilal al-Daraqutni* #3591 (`9082/5789`, 14/240): al-Daraqutni observes that in another recension Isma'il ibn 'Ayyash omitted Sa'd ibn Ibrahim (`لم يذكر بينهما سعد بن إبراهيم`), whereas here in Ibn Abi 'Asim #53 Sa'd IS explicitly present, matching Ibrahim ibn Sa'd, Sa'id ibn Bazi', and 'Abd al-Rahman ibn Maghra'. Also note `NAR_ABU_SHURAHBIL` (`عيسى بن خالد المعلم أبو شرحبيل الحمصي`) lacks death year/grade in core Rijal books `[Needs Primary Verification]`.

## R36: Musnad Abi Ya'la #4594 (6/509)
- **Collection:** Musnad Abi Ya'la al-Mawsili (مسند أبي يعلى الموصلي، ت السناري)
- **Turath Book ID:** `181` | **Page ID:** `3806`
- **Turath URL:** https://app.turath.io/book/181?page=3806
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٤٥٩٤ - حَدَّثَنَا محمد بن الصباح، حَدَّثَنَا إبراهيم بن سعدٍ، حَدَّثَنَا أبى، عن القاسم بن محمدٍ، عن عائشة، قالت: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ فِيهِ، فَهُوَ رَدٌ".
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / حدثنا / عن / عن / قالت: قال
- **Scholarly Note:** Direct source of Ibn Hibban #27 (`R26`) and al-Bayhaqi *al-Sunan al-Kubra* #20371 (`R42`). Uses `مَا لَيْسَ فِيهِ` (matching Bukhari `R1`).

## R37: Musnad al-Harith ibn Abi Usamah #2887 (5/168)
- **Collection:** Musnad al-Harith ibn Abi Usamah (مسند الحارث بن أبي أسامة)
- **Turath Book ID:** `30158` | **Page ID:** `1994`
- **Turath URL:** https://app.turath.io/book/30158?page=1994
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٢٨٨٧ - حدثنا الحارث، ثنا أبو سلمة، ثنا عبد الله بن جعفر، عن سعد بن إبراهيم، قال: أوصى رجل بثلثة في ثلث مساكن أو بثلث ثلث مساكن، قال: فذكرت ذلك للقاسم بن محمد، قال: فقال: اجمعوه في مسكن واحد، فإن عائشة كانت تقول: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** من عمل عملًا ليس عليه أمرنا فهو رد
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / ثنا / عن / (فذكرت ذلك) / تقول: قال
- **Scholarly Note:** Bonus early 3rd-century *Musnad* hit discovered during sweep. Adds `NAR_ABU_SALAMAH_KHUZAI` (Mansur ibn Salamah al-Khuza'i, *Taqrib* #6901: `ثقة ثبت حافظ`, d. 210 AH) as a direct student of al-Makhrami, connecting the Mansur ibn Salamah parallel previously mentioned second-hand from *Taghliq al-Ta'liq*.

## R38: Ibn Battah, al-Ibanah al-Kubra #147 (1/311 to 312)
- **Collection:** al-Ibanah al-Kubra by Ibn Battah (الإبانة الكبرى لابن بطة)
- **Turath Book ID:** `8206` | **Page ID:** `172`
- **Turath URL:** https://app.turath.io/book/8206?page=172
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٤٧ - حَدَّثَنَا الْقَاضِي الْمَحَامِلِيُّ، قَالَ: ثنا مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الْمُخَرِّمِيُّ، قَالَ: ثنا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ فَعَلَ فِي أَمْرِنَا مَا لَا يَجُوزُ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / ثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Adds `NAR_MUHAMMAD_ABDULLAH_MAKHRAMI` (Muhammad ibn 'Abd Allah ibn al-Mubarak al-Makhrami, *Taqrib* #6045: `ثقة حافظ`, d. 254 AH) as a direct student of Ibrahim ibn Sa'd! Preserves the wording `مَنْ فَعَلَ فِي أَمْرِنَا مَا لَا يَجُوزُ` (matching al-Tayalisi `R24`). Do not confuse this narrator with `'Abd Allah ibn Ja'far al-Makhrami`.

## R39: al-Lalaka'i, Sharh Usul I'tiqad Ahl al-Sunnah #190 (1/134)
- **Collection:** Sharh Usul I'tiqad Ahl al-Sunnah wa al-Jama'ah (شرح أصول اعتقاد أهل السنة والجماعة لللالكائي)
- **Turath Book ID:** `9200` | **Page ID:** `219`
- **Turath URL:** https://app.turath.io/book/9200?page=219
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٩٠ - أَخْبَرَنَا مُحَمَّدُ بْنُ عَبْدِ الرَّحْمَنِ، قَالَ: أَخْبَرَنَا عَبْدُ اللَّهِ بْنُ مُحَمَّدٍ الْبَغَوِيُّ، قَالَ: حَدَّثَنَا أَحْمَدُ بْنُ إِبْرَاهِيمَ الْمَوْصِلِيُّ، قَالَ: حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ، ... (shared upper chain in #191) عَنْ أَبِيهِ، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أخبرنا / حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Parallel to Daraqutni #4534 (`R11`) via al-Baghawi's student Abu Tahir Muhammad ibn 'Abd al-Rahman al-Mukhallis (`NAR_MUHAMMAD_ABD_RAHMAN_MUKHALLIS`, d. 393 AH).

## R40: al-Lalaka'i, Sharh Usul I'tiqad Ahl al-Sunnah #191 (1/134)
- **Collection:** Sharh Usul I'tiqad Ahl al-Sunnah wa al-Jama'ah (شرح أصول اعتقاد أهل السنة والجماعة لللالكائي)
- **Turath Book ID:** `9200` | **Page ID:** `219`
- **Turath URL:** https://app.turath.io/book/9200?page=219
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٩١ - وَأَخْبَرَنَا مُحَمَّدٌ، قَالَ: أَخْبَرَنَا عَبْدُ اللَّهِ، قَالَ: حَدَّثَنَا إِسْحَاقُ بْنُ إِبْرَاهِيمَ، قَالَ: حَدَّثَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أخبرنا / حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Parallel to Daraqutni #4534 (`R12`) via `NAR_MUHAMMAD_ABD_RAHMAN_MUKHALLIS` <- `NAR_ABDULLAH_MUHAMMAD_BAGHAWI` <- `NAR_ISHAQ_IBRAHIM_MARWAZI` (Ibn Abi Isra'il).

## R41: Abu Nu'aym, Hilyat al-Awliya' (3/173): Second Parallel Connecting `'Abd al-Wahid`
- **Collection:** Hilyat al-Awliya' wa Tabaqat al-Asfiya' (حلية الأولياء وطبقات الأصفياء لأبي نعيم الأصبهاني)
- **Turath Book ID:** `10495` | **Page ID:** `941`
- **Turath URL:** https://app.turath.io/book/10495?page=941
- **Status:** `suspect`
- **Verbatim Arabic Chain:** حدثنا أبو بكر الطلحي ثنا الحسين بن جعفر القتات ثنا ضرار بن صرد ثنا عبد العزيز بن محمد الدراوردي عن عبد الواحد بن أبي عون عن سعد بن إبراهيم عن القاسم بن محمد عن عائشة رضي الله تعالى عنها عن النبي ﷺ
- **Verbatim Arabic Matn:** «من فعل شيئا ليس من أمرنا فهو مردود»
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / ثنا / ثنا / عن / عن / عن / عن النبي ﷺ
- **Scholarly Reason for `suspect`:** Chain passes through `ضرار بن صرد التيمي` (`NAR_DIRAR_SURAD`), graded `صدوق له أوهام وخطأ ورمي بالتشيع` (*Taqrib* #2982, d. 229 AH), and al-Darawardi (`صدوق كان يحدث من كتب غيره فيخطئ`), producing the slightly distinct wording `من فعل شيئا ليس من أمرنا فهو مردود`. Abu Nu'aym himself comments: `هذا حديث صحيح ثابت من حديث سعد عن القاسم متفق عليه، غريب من حديث عبد الواحد بن أبي عون. ورواه عن سعد عدة: منهم عبد الله بن جعفر المخرمي، وابنه إبراهيم بن سعد، في آخرين.`

## R42: al-Bayhaqi, al-Sunan al-Kubra #20371 (10/204; Turki ed. #20397, 20/352)
- **Collection:** al-Sunan al-Kubra by al-Bayhaqi (السنن الكبرى للبيهقي)
- **Turath Book ID:** `7861` (page `23132`; Turki ed. `148486` page `11641`)
- **Turath URL:** https://app.turath.io/book/7861?page=23132
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٢٠٣٧١ - أَخْبَرَنَا أَبُو عَمْرٍو مُحَمَّدُ بْنُ عَبْدِ اللهِ الْأَدِيبُ، أنبأ أَبُو بَكْرٍ الْإِسْمَاعِيلِيُّ، أَخْبَرَنِي أَبُو يَعْلَى، ثنا مُحَمَّدُ بْنُ الصَّبَّاحِ - يَعْنِي الدُّولَابِيَّ -، ثنا إِبْرَاهِيمُ بْنُ سَعْدٍ، ثنا أَبِي، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، ﵂ قَالَتْ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ"
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أنبأ / أخبرني / ثنا / ثنا / ثنا / عن / عن / قالت: قال
- **Scholarly Note:** Transmits Abu Ya'la #4594 (`R36`) through Abu Bakr al-Isma'ili (`d. 371 AH`) and Abu 'Amr al-Adib al-Bastami (`d. 427 AH`). Note: al-Bayhaqi's `10/204` in the Dar al-Kutub al-'Ilmiyyah edition (`7861`) corresponds to `10/119` in the older Hyderabad edition cited by the Risalah editors of Musnad Ahmad.

## R43: al-Bayhaqi, al-Sunan al-Kubra #20536 (10/252; also al-Sunan al-Saghir #3253, 4/131)
- **Collection:** al-Sunan al-Kubra by al-Bayhaqi (السنن الكبرى للبيهقي)
- **Turath Book ID:** `7861` (page `23344`; also `al-Sunan al-Saghir` `12415` page `3947`)
- **Turath URL:** https://app.turath.io/book/7861?page=23344 (also https://app.turath.io/book/12415?page=3947)
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٢٠٥٣٦ - أَخْبَرَنَا أَبُو عَبْدِ اللهِ الْحَافِظُ، أنبأ أَبُو النَّضْرِ الْفَقِيهُ، ثنا مُحَمَّدُ بْنُ أَيُّوبَ، ثنا مُحَمَّدُ بْنُ سِنَانٍ، ثنا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ، ﵂ قَالَتْ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ"
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أنبأ / ثنا / ثنا / ثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Adds `NAR_MUHAMMAD_SINAN_AWQI` (Muhammad ibn Sinan al-Bahili al-'Awqi, *Taqrib* #5935: `ثقة ثبت`, d. 223 AH) as a direct student of Ibrahim ibn Sa'd! Passed via Ibn al-Durays (`d. 294 AH`), Abu al-Nadr al-Tusi (`d. 344 AH`), and al-Hakim (`d. 405 AH`).

## R44: al-Bayhaqi, al-Madkhal ila al-Sunan al-Kubra #1324 (2/610; A'zami ed. 1/180)
- **Collection:** al-Madkhal ila al-Sunan al-Kubra by al-Bayhaqi (المدخل إلى السنن الكبرى للبيهقي)
- **Turath Book ID:** `39268` | **Page ID:** `700` (also `13061` page `141`)
- **Turath URL:** https://app.turath.io/book/39268?page=700
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٣٢٤ - أخبرنا أبو زكريا ابن أبي إسحاق المزكي، أخبرنا أحمد بن محمد بن عبدوس، حدثنا عثمان بن سعيد قال: حدثنا القعنبي، حدثنا عبد الله بن جعفر المَخْرَمي، عن سعد بن إبراهيم، عن القاسم بن محمد، عن عائشة ﵂ قالت: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** "من عمل عملًا ليس عليه أمرنا فأمره ردٌّ"
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أخبرنا / حدثنا / حدثنا / حدثنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Second independent transmission of al-Qa'nabi (`NAR_QANABI`) from al-Makhrami (parallel to `R31`), via `'Uthman ibn Sa'id al-Darimi` (`d. 280 AH`), `Ahmad ibn Muhammad ibn 'Abdus al-Tara'ifi` (`d. 346 AH`), and `Abu Zakariyya al-Muzakki` (`d. 414 AH`).

## R45: al-Quda'i, Musnad al-Shihab #359 (1/231)
- **Collection:** Musnad al-Shihab by al-Quda'i (مسند الشهاب للقضاعي)
- **Turath Book ID:** `13163` | **Page ID:** `597`
- **Turath URL:** https://app.turath.io/book/13163?page=597
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٣٥٩ - أَخْبَرَنَا أَبُو الْقَاسِمِ عَلِيُّ بْنُ مُحَمَّدِ بْنِ آزَادْمَرْدَ ثنا مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الشَّافِعِيُّ، حَدَّثَنِي عُبَيْدُ بْنُ خَلَفٍ الْبَزَّارُ، صَاحِبُ أَبِي ثَوْرٍ، ثنا إِسْمَاعِيلُ بْنُ عِيسَى الْعَطَّارُ، ثنا إِبْرَاهِيمُ بْنُ سَعْدٍ، قَالَ: حَدَّثَنِي أَبِي، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / ثنا / حدثني / ثنا / ثنا / حدثني / عن / عن / قالت: قال
- **Scholarly Note:** Adds `NAR_ISMAIL_ISA_ATTAR` (Isma'il ibn 'Isa al-'Attar, *Tarikh Baghdad* 7/241: `كان ثقة`, d. 232 AH) as a direct student of Ibrahim ibn Sa'd! Note: `NAR_ALI_MUHAMMAD_AZADMARD` lacks a core-book biography `[Needs Primary Verification]`.

## R46: al-Quda'i, Musnad al-Shihab #360 (1/231): Bukhari Recension Naming Ya'qub ibn Muhammad
- **Collection:** Musnad al-Shihab by al-Quda'i (مسند الشهاب للقضاعي)
- **Turath Book ID:** `13163` | **Page ID:** `597`
- **Turath URL:** https://app.turath.io/book/13163?page=597
- **Status:** `corroborative_only` / `text_stub` (updated 2026-12-25 after Stage 2 verification of `NAR_IBN_SIMSAR`)
- **Verbatim Arabic Chain:** ٣٦٠ - وأنا ابْنُ السِّمْسَارُ، أنا أَبُو زَيْدٍ، أنا الْفَرَبْرِيُّ، أنا الْبُخَارِيُّ، ثنا يَعْقُوبُ بْنُ مُحَمَّدٍ، نا ابْنُ سَعْدٍ يَعْنِي إِبْرَاهِيمَ، عَنْ أَبِيهِ، بِإِسْنَادِهِ مِثْلَهُ
- **Verbatim Arabic Matn:** (refers back to #359: «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»)
- **Transmission Terms (`صيغ الأداء`):** أنا / أنا / أنا / أنا / ثنا / نا / عن / (بإسناده مثله)
- **Scholarly Note:** Significant primary witness for the `R1` Ya'qub dispute: transmits Sahih al-Bukhari through `al-Firabri` (`d. 20 Shawwal 320 AH`, `10906/9284`) and `Abu Zayd al-Marwazi` (`d. 371 AH`), via `NAR_IBN_SIMSAR` (`علي بن موسى بن الحسين، أبو الحسن بن السمسار الدمشقي`, `d. Safar 433 AH`, verified across `1692/1509`, `36357/3025`, `10906/10917` to `10918`, `12397/14433` to `14434`; al-Baji noted defect in his source notebooks and al-Kattani noted leniency, hence `corroborative_only` classically). Explicitly names al-Bukhari's teacher as **`يَعْقُوبُ بْنُ مُحَمَّدٍ`** (Ya'qub ibn Muhammad ibn 'Isa al-Zuhri, d. 213 AH, *Taqrib* #7834: `صدوق كثير الوهم والرواية عن الضعفاء`: the third minority view reported by Ibn al-Sakan in *Fath al-Bari* 5/302). Keep `R1` neutral pending definitive resolution!

## R47: al-Quda'i, Musnad al-Shihab #361 (1/231)
- **Collection:** Musnad al-Shihab by al-Quda'i (مسند الشهاب للقضاعي)
- **Turath Book ID:** `13163` | **Page ID:** `597`
- **Turath URL:** https://app.turath.io/book/13163?page=597
- **Status:** `counted`
- **Verbatim Arabic Chain:** ٣٦١ - وَأَنَاهُ مُحَمَّدُ بْنُ أَحْمَدَ بْنِ مَأْمُونٍ، نا أَحْمَدُ بْنُ الْحَسَنِ الدَّارِيُّ، نا أَبُو يَزِيدَ الْقَرَاطِيسِيُّ، نا عَبْدُ الرَّحْمَنِ بْنُ شَيْبَةَ، نا إِبْرَاهِيمُ بْنُ سَعْدٍ، بِإِسْنَادِهِ مِثْلَهُ
- **Verbatim Arabic Matn:** (refers back to #359: «مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»)
- **Transmission Terms (`صيغ الأداء`):** أنا / نا / نا / نا / نا / (بإسناده مثله)
- **Scholarly Note:** Adds `NAR_ABD_RAHMAN_SHAYBAH` (`عبد الرحمن بن عبد الملك بن شيبة الحزامي`, *Taqrib* #3936: `صدوق يخطئ`: identity tentatively aligned via Egyptian/Hijazi layer with `NAR_YUSUF_YAZID` Abu Yazid al-Qaratisi, d. 287 AH `[Needs Primary Verification: full teacher link]`). Also `NAR_MUHAMMAD_AHMAD_MAMUN` and `NAR_AHMAD_HASAN_DARI` lack core-book entries `[Needs Primary Verification]`.

## R48: al-Baghawi, Sharh al-Sunnah #103 (1/211; also al-Anwar #1233, 1/770)
- **Collection:** Sharh al-Sunnah by al-Baghawi (شرح السنة للبغوي)
- **Turath Book ID:** `7891` (page `211`; also `al-Anwar` `10803` page `768`)
- **Turath URL:** https://app.turath.io/book/7891?page=211 (also https://app.turath.io/book/10803?page=768)
- **Status:** `counted`
- **Verbatim Arabic Chain:** ١٠٣ - قَالَ الشَّيْخُ الْحُسَيْنُ بْنُ مَسْعُودٍ: أَخْبَرَنَا أَبُو سَعْدٍ أَحْمَدُ بْنُ مُحَمَّدِ بْنِ الْعَبَّاسِ الْحُمَيْدِيُّ، أَنا أَبُو عَبْدِ اللَّهِ مُحَمَّدُ بْنُ عَبْدِ اللَّهِ الْحَافِظُ، أَنا أَبُو الْعَبَّاسِ الْقَاسِمُ بْنُ الْقَاسِمِ السَّيَّارِيُّ، بِمَرْوَ، نَا أَبُو الْمُوَجِّهِ مُحَمَّدُ بْنُ عَمْرٍو الْفَزَارِيُّ، أَخْبَرَنَا عَبْدَانُ بْنُ عُثْمَانَ، أَنا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ بْنِ مُحَمَّدٍ، عَنْ عَائِشَةَ ﵂، قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «مَنْ أَحْدَثَ فِي دِينِنَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / أنا / أنا / نا / أخبرنا / أنا / عن / عن / عن / قالت: قال
- **Scholarly Note:** Adds `NAR_ABDAN_UTHMAN` (`عبد الله بن عثمان المروزي الملقب عبدان`, *Taqrib* #3465: `ثقة حافظ`, d. 221 AH) as a direct student of Ibrahim ibn Sa'd! Preserves the notable wording variant **`فِي دِينِنَا`** instead of `فِي أَمْرِنَا` (consistent with al-Baghawi's `al-Anwar` `#1233`). Note: `NAR_ABU_SAD_HUMAYDI` lacks a core-book biography `[Needs Primary Verification]`.

## R49: Musnad Ishaq ibn Rahawayh #979 (2/419): Direct Primary Route
- **Collection:** Musnad Ishaq ibn Rahawayh (مسند إسحاق بن راهويه)
- **Turath Book ID:** `13159` | **Page ID:** `883`
- **Turath URL:** https://app.turath.io/book/13159?page=883
- **Dual-Lens Classification:** `standalone_valid` (classical) / `independent_branch` (ICMA)
- **Verbatim Arabic Chain and Matn:** `٩٧٩ - أَخْبَرَنَا أَبُو عَامِرٍ، نا عَبْدُ اللَّهِ بْنُ جَعْفَرٍ، مِنْ وَلَدِ الْمِسْوَرِ بْنِ مُحَمَّدٍ عَنْ سَعْدِ بْنِ إِبْرَاهِيمَ، قَالَ: سَأَلْتُ الْقَاسِمَ بْنَ مُحَمَّدٍ عَنْ رَجُلٍ أَوْصَى مِنْ مَسَاكِنَ بِثُلُثِ كُلِّ مَسْكَنٍ فَقَالَ: الْقَاسِمُ: أَرَى أَنْ يُجْمَعَ ذَلِكَ كُلَّهُ فِي مَسْكَنٍ وَاحِدٍ أَخْبَرَتْنِي عَائِشَةُ عَنْ رَسُولِ اللَّهِ ﷺ قَالَ: «مَنْ عَمِلَ بِغَيْرِ عَمَلِنَا فَهُوَ رَدٌّ»`
- **Transmission Terms (`صيغ الأداء`):** أخبرنا (Ishaq from Abu 'Amir al-'Aqadi) / نا (Abu 'Amir from 'Abd Allah ibn Ja'far al-Makhrami) / عن ('Abd Allah ibn Ja'far from Sa'd ibn Ibrahim) / سألت (Sa'd questioning al-Qasim ibn Muhammad) / أخبرتني (al-Qasim from 'A'ishah) / عن رسول الله ﷺ قال ('A'ishah from the Prophet ﷺ)
- **Scholarly Note:** Genuinely new direct primary collection record distinct from `R4` (*Sahih Muslim* `#1718 (18)`, which transmits from Ishaq indirectly). Terminates directly on canonical `NAR_ISHAQ_RAHUYAH` (`d. 238 AH`, following the `R36` Abu Ya'la and `R37` al-Harith pattern; zero new narrator IDs required). Preserves full wording (`«مَنْ عَمِلَ بِغَيْرِ عَمَلِنَا فَهُوَ رَدٌّ»`) and the bequest story, with zero shorthand stubs and zero chain shifts (`تحويل`). Note the apparent printed/copyist slip `مِنْ وَلَدِ الْمِسْوَرِ بْنِ مُحَمَّدٍ` where the known ancestor is `المسور بن مخرمة` (compare `R13`). Neighboring pages checked: `882` (`#978`) and `884` (`#980`) are unrelated.

---

## Additional Parallel Citations Observed (Not Added as Separate Route Nodes)
- **al-Bayhaqi, *Ma'rifat al-Sunan wa al-Athar* `#19771` (`2863/7396`, 14/234):** Quotes **Imam al-Shafi'i in *Kitab Harmalah***: `أَخْبَرَنَا إِبْرَاهِيمُ بْنُ سَعْدٍ، عَنْ أَبِيهِ، عَنِ الْقَاسِمِ، عَنْ عَائِشَةَ قَالَتْ: قَالَ رَسُولُ اللَّهِ ﷺ: «مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ مِنْهُ فَهُوَ رَدٌّ»`, followed by a repeat of Abu Ya'la #4594 (`R36`) via al-Hakim. Significant evidence of a 20th student of Ibrahim ibn Sa'd (Imam al-Shafi'i, d. 204 AH), preserved second-hand via al-Bayhaqi's quotation.
- **al-Bayhaqi, *al-Sunan al-Kubra* `#21196` (`7861/24040`, 10/425; Turki `#21238`, 21/239):** Transmits Abu Dawud `#4606` (`R7` to `R9`) via Abu 'Ali al-Rudhbari and Ibn Dasah.
- **al-Bayhaqi, *al-I'tiqad* (1/229, `12997/256`):** Transmits Abu Dawud `#4606` (`R7`) via Abu 'Ali al-Rudhbari and Ibn Dasah.
- **al-Bayhaqi, *al-Madkhal ila al-Sunan al-Kubra* `#948` (`39268/533`, 2/443):** Transmits Abu Dawud `#4606` (`R7` to `R9`).
- **al-Bayhaqi, *al-Khilafiyyat* `#5515` (`131336/3290`, 7/455):** Transmits al-Tayalisi `#1525` (`R24`) and Abu Ya'la `#4594` (`R36`).
- **Isma'il al-Taymi al-Asbahani, *al-Targhib wa al-Tarhib* `#345` (`1501/296`, 1/297):** Late transmission via `عبد الرحمن بن محمد بن زياد <- أحمد بن محمد بن المرزبان <- محمد بن إبراهيم بن الحكم <- محمد بن سليمان <- إبراهيم بن سعد` (`«مَنْ أَحْدَثَ فِي أَمْرِنَا مَا لَيْسَ فِيهُ فَهُوَ رَدٌّ»`).

---

## Comprehensive Corpus Sweep & Negative-Search Table (2026-12-25)

Every collection below was searched directly in Turath (app.turath.io) (exact Arabic phrases `"من أحدث في أمرنا"`, `"من عمل عملا ليس عليه أمرنا"`, `"من فعل في أمرنا ما لا يجوز"`, `"كل أمر لم يكن عليه أمرنا"`, and `"ليس عليه أمرنا"` where applicable).

| Collection | Author (d. AH) | Turath Book ID | Sweep Result | Evidence / Notes |
| :--- | :--- | :--- | :--- | :--- |
| *Sahih al-Bukhari* | al-Bukhari (256) | `735` | Found (`R1`, `T1`, `T2`) | `#2697` (`4323`), plus chapter titles `3434`, `11015` |
| *Khalq Af'al al-'Ibad* | al-Bukhari (256) | `9697` | Found (`R6`) | `1/62` (`84`) |
| *Sahih Muslim* | Muslim (261) | `1727` | Found (`R2` to `R5`) | `#1718 (17, 18)` (`4431`, `4432`) |
| *Sunan Abi Dawud* | Abu Dawud (275) | `117359` | Found (`R7` to `R9`) | `#4606` (`3904`, `3905`) |
| *Sunan Ibn Majah* | Ibn Majah (273) | `1194` | Found (`R10`) | `#14` (`46`) |
| *Musnad Ahmad* | Ahmad (241) | `25794` | Found (`R13` to `R18`) | `#24450`, `#25128`, `#25472`, `#26033`, `#26191`, `#26329` |
| *Sunan al-Daraqutni* | al-Daraqutni (385) | `9771` | Found (`R11`, `R12`, `R19` to `R23`) | `#4534` to `#4538` (`4250` to `4254`) |
| *'Ilal al-Daraqutni* | al-Daraqutni (385) | `9082` | Found ('ilal analysis) | `#3591` (`5788`, `5789`) |
| *Musnad al-Tayalisi* | al-Tayalisi (204) | `1456` | Found (`R24`) | `#1525` (`1798`, 3/43) |
| *Sahih Ibn Hibban* | Ibn Hibban (354) | `1729` / `537` | Found (`R25`, `R26`) | `#26`, `#27` (`118` to `120`; `2914`, `4498`) |
| *Mustakhraj Abi 'Awanah* | Abu 'Awanah (316) | `18144` / `21618` | Found (`R27` to `R33`) | `#6863` to `#6866` (`8278` to `8281`) |
| *al-Sunnah* (Ibn Abi 'Asim) | Ibn Abi 'Asim (287) | `5930` / `12051` | Found (`R34`, `R35`) | `#52`, `#53` (`61`; `33`) |
| *Musnad Abi Ya'la* | Abu Ya'la (307) | `181` | Found (`R36`) | `#4594` (`3806`, 6/509) |
| *Musnad al-Harith* | al-Harith (282) | `30158` | Found (`R37`) | `#2887` (`1994`, 5/168) |
| *al-Ibanah al-Kubra* | Ibn Battah (387) | `8206` | Found (`R38`) | `#147` (`172`, 1/311 to 312) |
| *Sharh Usul I'tiqad* | al-Lalaka'i (418) | `9200` | Found (`R39`, `R40`) | `#190`, `#191` (`219`, 1/134) |
| *Hilyat al-Awliya'* | Abu Nu'aym (430) | `10495` | Found (`R41`) | `3/173` (`941`) |
| *al-Sunan al-Kubra* (al-Bayhaqi) | al-Bayhaqi (458) | `7861` / `148486` | Found (`R42`, `R43`, parallel) | `#20371` (`23132`), `#20536` (`23344`), `#21196` (`24040`) |
| *al-Sunan al-Saghir* (al-Bayhaqi) | al-Bayhaqi (458) | `12415` | Found (parallel to `R43`) | `#3253` (`3947`, 4/131) |
| *al-Madkhal ila al-Sunan* | al-Bayhaqi (458) | `39268` / `13061` | Found (`R44`, parallel) | `#1324` (`700`), `#948` (`533`) |
| *Ma'rifat al-Sunan* | al-Bayhaqi (458) | `2863` | Found (parallel + al-Shafi'i quote) | `#19771` (`7396`, 14/234) |
| *al-I'tiqad* (al-Bayhaqi) | al-Bayhaqi (458) | `12997` | Found (parallel to `R7`) | `1/229` (`256`) |
| *al-Khilafiyyat* (al-Bayhaqi) | al-Bayhaqi (458) | `131336` | Found (parallel to `R24`/`R36`) | `#5515` (`3290`, 7/455) |
| *Musnad al-Shihab* | al-Quda'i (454) | `13163` | Found (`R45` to `R47`) | `#359` to `#361` (`597`, 1/231) |
| *Sharh al-Sunnah* (al-Baghawi) | al-Baghawi (516) | `7891` | Found (`R48`) | `#103` (`211`, 1/211; also *al-Anwar* `10803/768`) |
| *al-Targhib wa al-Tarhib* | Isma'il al-Asbahani (535) | `1501` | Found (additional note) | `#345` (`296`, 1/297) |
| *Musnad al-Humaydi* | al-Humaydi (219) | `8493` | Confirmed absent | 0 exact hits (`من أحدث`, `القاسم بن محمد`, `ليس عليه أمرنا`) |
| *Musannaf 'Abd al-Razzaq* | 'Abd al-Razzaq (211) | `84` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *Muwatta Malik* (Yahya rec.) | Malik (179) | `28107` | Confirmed absent | 0 exact hits (`من أحدث`, `سعد بن إبراهيم`) |
| *Jami' al-Tirmidhi* | al-Tirmidhi (279) | `1435` | Confirmed absent | 0 exact hits (`من أحدث في أمرنا`, `من عمل عملا`) |
| *Sunan al-Nasa'i* (al-Mujtaba) | al-Nasa'i (303) | `1339` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *al-Sunan al-Kubra* (al-Nasa'i) | al-Nasa'i (303) | `8361` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *Musannaf Ibn Abi Shaybah* | Ibn Abi Shaybah (235) | `333` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *Sunan al-Darimi* | al-Darimi (255) | `21795` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *Sahih Ibn Khuzaymah* | Ibn Khuzaymah (311) | `1446` / `121382` | Confirmed absent | 0 exact hits across all 4 queries |
| *al-Mustadrak* (al-Hakim) | al-Hakim (405) | `1424` | Confirmed absent | 0 exact hits (`من أحدث في أمرنا`, `من عمل عملا`) |
| *Musnad al-Bazzar* | al-Bazzar (292) | `12981` | Confirmed absent | 0 exact hits across all 4 queries + `ليس عليه أمرنا` |
| *al-Shari'ah* (al-Ajurri) | al-Ajurri (360) | `13035` | Confirmed absent | 0 exact hits (`عمل عملا ليس عليه أمرنا`, `سعد بن إبراهيم`) |
| *Shu'ab al-Iman* (al-Bayhaqi) | al-Bayhaqi (458) | `748` / `10660` | Confirmed absent | 0 exact hits across all 4 queries + `من عمل عملا` |
| *al-Mu'jam al-Kabir* | al-Tabarani (360) | `1733` | Confirmed absent | 0 exact hits (`من أحدث في أمرنا`, 2 loose unrelated) |
| *al-Mu'jam al-Awsat* | al-Tabarani (360) | `28171` | Confirmed absent | 0 exact hits (`من أحدث في أمرنا`) |
| *Musnad Ishaq ibn Rahawayh* | Ibn Rahawayh (238) | `13159` | Found (`R49`) | `#979` (`883`, 2/419); direct primary route (`«مَنْ عَمِلَ بِغَيْرِ عَمَلِنَا فَهُوَ رَدٌّ»`); 2293 pages scanned |
| *al-Muntakhab min Musnad 'Abd ibn Humayd* | 'Abd ibn Humayd (249) | `10631` | Confirmed absent | 846 pages scanned; selected abridgement omits `'Abd ibn Humayd`'s full *Musnad* route transmitted by Muslim in `R5` |
| *al-Mu'jam al-Saghir* | al-Tabarani (360) | `13068` | Confirmed absent | 1378 pages scanned; 0 matching hits (`#166` and `#1051` are unrelated narrations) |
| *al-Musnad al-Mustakhraj* | Abu Nu'aym (430) | `5562` | Incomplete extant edition | 1426 pages scanned; ends at `باب في الإحداد` (`#3516`, 4/173, `page_id: 1425`, colophon `تم الجزء إن شاء الله وهو آخر الكتاب`), before *Kitab al-Aqdiyah* (`Sahih Muslim #1718`) |
