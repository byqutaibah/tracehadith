# Routes Evidence: `al-din-al-nasihah`

Primary pages retrieved from Turath (app.turath.io) and compiled from primary-source pages. Independent re-verification is tracked in `04-verification-log.md`.

## R1: Sahih Muslim #55 (95) ('Abd al-Baqi 1/74), Ibn 'Uyaynah from Suhayl
- **Collection:** Sahih Muslim (صحيح مسلم), Kitab al-Iman, Bab bayan anna al-din al-nasihah, no. 55 (95)
- **Turath Book ID:** `1727`
- **Page ID:** `160`
- **Turath URL:** https://app.turath.io/book/1727?page=160
- **Verbatim Arabic Chain:** حَدَّثَنَا مُحَمَّدُ بْنُ عَبَّادٍ الْمَكِّيُّ. حَدَّثَنَا سُفْيَانُ. قَالَ: قُلْتُ لِسُهَيْلٍ: إِنَّ عَمْرًا حَدَّثَنَا عَنْ الْقَعْقَاعِ، عَنْ أَبِيكَ. قَالَ: وَرَجَوْتُ أَنْ يُسْقِطَ عَنِّي رَجُلًا. قَالَ فَقَالَ: سَمِعْتُهُ مِنَ الَّذِي سَمِعَهُ مِنْهُ أَبِي. كَانَ صَدِيقًا لَهُ بِالشَّامِ. ثُمَّ حَدَّثَنَا سُفْيَانُ عَنْ سُهَيْلٍ، عَنْ عَطَاءِ بْنِ يَزِيدَ، عَنْ تَمِيمٍ الدَّارِيِّ؛ أَنّ النَّبِيَّ ﷺ قَالَ
- **Verbatim Arabic Matn:** "الدِّينُ النَّصِيحَةُ" قُلْنَا: لِمَنْ؟ قال "لله ولكتابه ولرسوله ولأئمة المسلمين وعاماهم. (sic in the Turath text: `وعاماهم`; the commentary on the same page reads `وعامتهم`)
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / (قلت لسهيل ... سمعته من الذي سمعه منه أبي) / ثم حدثنا سفيان عن / عن / عن / أن النبي ﷺ قال
- **Identity note:** Sufyan here is Ibn 'Uyaynah: al-Risalah editor of al-Nasa'i (book 1339, page_id 3076, fn to no. 4197) states: "وأخرجه مسلم (٥٥): (٩٥) ... عن محمد بن عباد بن الزبرقان ... كلاهما عن سفيان بن عيينة، بالإسنادين معًا". The same note identifies Muhammad ibn 'Abbad as Ibn al-Zibriqan.
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_MUH_ABBAD_MAKKI` (`حدثنا`): Muslim from Muhammad ibn 'Abbad al-Makki, on the page above.
  - `NAR_MUH_ABBAD_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): Muhammad ibn 'Abbad from Sufyan (Ibn 'Uyaynah per the identity note), on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_SUHAYL_ABU_SALIH` (`ثم حدثنا سفيان عن سهيل`; preceded by direct conversation `قلت لسهيل`): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`; Suhayl also says `سمعته من الذي سمعه منه أبي`, i.e. heard directly): on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`أن النبي ﷺ قال`): on the page above.

## R2: Sahih Muslim #55 (95), Ibn 'Uyaynah from 'Amr ibn Dinar (the longer chain via Abu Salih)
- **Collection:** Sahih Muslim (صحيح مسلم), no. 55 (95), the first chain embedded in Sufyan's exchange with Suhayl
- **Turath Book ID:** `1727`
- **Page ID:** `160`
- **Turath URL:** https://app.turath.io/book/1727?page=160
- **Verbatim Arabic Chain:** حَدَّثَنَا مُحَمَّدُ بْنُ عَبَّادٍ الْمَكِّيُّ. حَدَّثَنَا سُفْيَانُ. قَالَ: قُلْتُ لِسُهَيْلٍ: إِنَّ عَمْرًا حَدَّثَنَا عَنْ الْقَعْقَاعِ، عَنْ أَبِيكَ. قَالَ: وَرَجَوْتُ أَنْ يُسْقِطَ عَنِّي رَجُلًا. قَالَ فَقَالَ: سَمِعْتُهُ مِنَ الَّذِي سَمِعَهُ مِنْهُ أَبِي. كَانَ صَدِيقًا لَهُ بِالشَّامِ.
- **Verbatim Arabic Matn:** same as R1 (Muslim gives one matn for both chains).
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / حدثنا (عمرو) / عن / عن
- **Note:** Muslim's wording names only "عمرو" and does not name the Shami man after Abu Salih; Suhayl's reply identifies him as the man his father heard it from, a friend in Sham. Al-Nasa'i's version of the same exchange (R7, book 1339 page_id 3075) names him: "رجل من أهل الشام يقال له: عطاء بن يزيد". The al-Risalah editor (1339, page_id 3076) reads the second isnad as "سفيان بن عُيينة، عن عمرو بن دينار، عن القعقاع بن حكيم، عن أبي صالح والد سهيل، عن عطاء بن يزيد، عن تميم" and lists Muslim 55 (95) under "بالإسنادين معًا". 'Amr = 'Amr ibn Dinar per that editor's note [Needs Primary Verification: identity of 'Amr in a rijal source].
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_MUH_ABBAD_MAKKI` (`حدثنا`): on the page above.
  - `NAR_MUH_ABBAD_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_AMR_DINAR` (`إن عمرا حدثنا`): on the page above.
  - `NAR_AMR_DINAR` <- `NAR_QAQA_HAKIM` (`عن القعقاع`): on the page above (nasab "ابن حكيم" supplied by the editor at 1339 page_id 3076).
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن أبيك`, i.e. Suhayl's father): on the page above.
  - `NAR_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (implicit: `الذي سمعه منه أبي، كان صديقا له بالشام`): unnamed in Muslim; named in al-Nasa'i 4197 (R7). *(Chronology note: `NAR_ATA_YAZID_LAYTHI` d. 105/107 AH -> `NAR_ABU_SALIH` d. 101 AH is a verified classical teacher-outliving-student edge, confirmed on this page.)*
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`, from the shared continuation): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال`): on the page above.

## R3: Sahih Muslim #55 (96) ('Abd al-Baqi 1/75), Ibn Mahdi from Sufyan al-Thawri
- **Collection:** Sahih Muslim (صحيح مسلم), no. 55 (96)
- **Turath Book ID:** `1727`
- **Page ID:** `161`
- **Turath URL:** https://app.turath.io/book/1727?page=161
- **Verbatim Arabic Chain:** حَدَّثَنِي مُحَمَّدُ بْنُ حَاتِمٍ. حَدَّثَنَا ابْنُ مَهْدِيٍّ. حَدَّثَنَا سُفْيَانُ عَنْ سُهَيْلِ بْنِ أَبِي صَالِحٍ، عَنْ عَطَاءِ بْنِ يَزِيدَ اللَّيْثِيِّ، عَنْ تَمِيمٍ الدَّارِيِّ، عَنِ النَّبِيِّ ﷺ.
- **Verbatim Arabic Matn:** بمثله. (refers back to R1 matn)
- **Transmission Terms (`صيغ الأداء`):** حدثني / حدثنا / حدثنا / عن / عن / عن / عن
- **Identity note:** Sufyan here is al-Thawri: al-Risalah editor of al-Nasa'i (1339, page_id 3076, fn to no. 4198, same Ibn Mahdi chain): "عبد الرحمن: هو ابن مهدي، وسفيان: هو ابن سعيد الثوري ... وأخرجه أحمد (١٦٩٤٠)، ومسلم (٥٥): (٩٦) من طريق عبد الرحمن بن مهدي، بهذا الإسناد." Muhammad ibn Hatim: not further identified on the page (likely Ibn Maymun al-Samin) [Needs Primary Verification].
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_MUH_HATIM` (`حدثني`): on the page above.
  - `NAR_MUH_HATIM` <- `NAR_IBN_MAHDI` (`حدثنا`): on the page above.
  - `NAR_IBN_MAHDI` <- `NAR_SUFYAN_THAWRI` (`حدثنا`): on the page above, identity per the editor's note.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): on the page above (nisbah `الليثي` explicit).
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`عن النبي ﷺ`): on the page above.

## R4: Sahih Muslim #55 (unnumbered sub-route) ('Abd al-Baqi 1/75), Rawh ibn al-Qasim from Suhayl
- **Collection:** Sahih Muslim (صحيح مسلم), no. 55, third chain
- **Turath Book ID:** `1727`
- **Page ID:** `162`
- **Turath URL:** https://app.turath.io/book/1727?page=162
- **Verbatim Arabic Chain:** وحَدَّثَنِي أُمَيَّةُ بْنُ بِسْطَامَ. حَدَّثَنَا يَزِيدُ (يَعْنِي ابْنَ زُرَيْعٍ). حَدَّثَنَا رَوْحٌ (وَهُوَ ابْنُ الْقَاسِمِ) حَدَّثَنَا سُهَيْلٌ عَنْ عَطَاءِ بْنِ يَزِيدَ. سَمِعَهُ وَهوُ يُحَدِّثُ أَبَا صَالِحٍ عَنْ تَمِيمٍ الدَّارِيِّ، عن رسول الله ﷺ.
- **Verbatim Arabic Matn:** بمثله. (refers back to R1 matn)
- **Transmission Terms (`صيغ الأداء`):** حدثني / حدثنا / حدثنا / حدثنا / عن (سمعه وهو يحدث أبا صالح) / عن / عن
- **Note:** This chain states Suhayl heard 'Ata directly while 'Ata was narrating to Abu Salih, which explains the Abu Salih version in R2 and R7.
- **Edge-by-Edge Proof:**
  - `COL_MUSLIM` <- `NAR_UMAYYAH_BISTAM` (`حدثني`): on the page above.
  - `NAR_UMAYYAH_BISTAM` <- `NAR_YAZID_ZURAY` (`حدثنا`, "يعني ابن زريع"): on the page above.
  - `NAR_YAZID_ZURAY` <- `NAR_RAWH_QASIM` (`حدثنا`, "وهو ابن القاسم"): on the page above.
  - `NAR_RAWH_QASIM` <- `NAR_SUHAYL_ABU_SALIH` (`حدثنا`): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`, with `سمعه وهو يحدث أبا صالح`): on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`عن رسول الله ﷺ`): on the page above.

## R5: Sunan Abi Dawud #4944 (al-Arna'ut 7/300)
- **Collection:** Sunan Abi Dawud (سنن أبي داود), Kitab al-Adab, Bab fi al-Nasihah, no. 4944
- **Turath Book ID:** `117359`
- **Page ID:** `4189`
- **Turath URL:** https://app.turath.io/book/117359?page=4189
- **Verbatim Arabic Chain:** حدَّثنا أحمدُ بنُ يونس، حدَّثنا زهيرٌ، حدَّثنا سهيلُ بن أبي صالح، عن عطاء بن يزيد عن تميم الدَّارىِّ، قال: قال رسولُ الله -ﷺ-
- **Verbatim Arabic Matn:** "إن الدِّينَ النَّصيحةُ، إن الدينَ النَّصيحة، إنَّ الدِّين النصيحة"، قالوا: لِمَنْ يا رسولَ الله -ﷺ -؟ قال:"لله وكتابِه ورسوله وأئمةِ المؤمنينَ وعامَّتهم، أو أئمة المسلمينَ وعامَّتهم"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / حدثنا / عن / عن / قال: قال رسول الله ﷺ
- **Identity note:** editor fn 2 on the page: "إسناده صحيح. زهير: هو ابن معاوية." Ahmad ibn Yunus is Ahmad ibn 'Abd Allah ibn Yunus al-Yarbu'i (existing registry entry; standard short form) [Needs Primary Verification: not stated on this page].
- **Edge-by-Edge Proof:**
  - `COL_ABU_DAWUD` <- `NAR_AHMAD_YUNUS` (`حدثنا`): on the page above.
  - `NAR_AHMAD_YUNUS` <- `NAR_ZUHAYR_MUAWIYAH` (`حدثنا`): on the page above; identity per editor's note.
  - `NAR_ZUHAYR_MUAWIYAH` <- `NAR_SUHAYL_ABU_SALIH` (`حدثنا`): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال رسول الله ﷺ`): on the page above.
- **Editor's takhrij (same page):** "وعلقه البخاري في "صحيحه"، بإثر الحديث (٥٦) ... قال الحافظ في " الفتح" ١/ ١٣٧: هذا الحديث أورده المصنف هنا ترجمة باب، ولم يخرجه مسندًا في هذا الكتاب، لكلونه [sic: لكلونه في نص تراث] على غير شرطه" (see Bukhari note below).

## R6: Sunan al-Nasa'i #4197 (al-Risalah 7/295), Ibn 'Uyaynah from Suhayl
- **Collection:** Sunan al-Nasa'i (al-Mujtaba) (سنن النسائي), Kitab al-Bay'ah, Bab al-Nasihah li-l-Imam, no. 4197 (al-Kubra 7772, 8700 per editor)
- **Turath Book ID:** `1339`
- **Page ID:** `3075`
- **Turath URL:** https://app.turath.io/book/1339?page=3075
- **Verbatim Arabic Chain:** أخبرنا محمد بنُ منصور قال: حدَّثنا سفيان قال: سألتُ سهيل بنَ أبي صالح، قلتُ: حدَّثنا عَمرٌو، عن القَعْقاع، عن أبيك، قال: أنا سمِعْتُه من الَّذي حدَّث أبي، حدّثه رجلٌ من أهل الشَّام يُقال له: عطاء بن يزيد عن تميم الدَّاريِّ قال: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** "إنَّما الدِّينُ النَّصيحة" قالوا: لِمَنْ يا رسول الله؟ قال: "اللَّهِ، ولكتابه ولرسوله، ولأئمة المسلمين وعامَّتهم" (sic `اللَّهِ` in the Turath text)
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / سألت سهيل ... أنا سمعته من الذي حدث أبي / حدثه / عن / قال: قال رسول الله ﷺ
- **Identity note:** editor fn 3: "إسناداه صحيحان والإسناد الأول: يرويه سفيان -وهو ابن عيينة- عن سهيل بن أبي صالح، عن عطاء بن يزيد، عن تميم الداري." Muhammad ibn Mansur is not further identified on the page (likely al-Jawwaz al-Makki) [Needs Primary Verification]. Editor fn 2: al-Kubra 8700 reads "حديثًا حدَّثنا".
- **Edge-by-Edge Proof:**
  - `COL_NASAI` <- `NAR_MUH_MANSUR_MAKKI` (`أخبرنا`): on the page above.
  - `NAR_MUH_MANSUR_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): on the page above; identity per editor fn 3.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_SUHAYL_ABU_SALIH` (`سألت سهيل`, direct audition): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`أنا سمعته من الذي حدث أبي ... عطاء بن يزيد`): on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال رسول الله ﷺ`): on the page above.

## R7: Sunan al-Nasa'i #4197 (al-Risalah 7/295), Ibn 'Uyaynah from 'Amr ibn Dinar via al-Qa'qa' and Abu Salih
- **Collection:** Sunan al-Nasa'i (سنن النسائي), no. 4197, second isnad embedded in Sufyan's question
- **Turath Book ID:** `1339`
- **Page ID:** `3075` (editor's continuation note on `3076`)
- **Turath URL:** https://app.turath.io/book/1339?page=3075
- **Verbatim Arabic Chain:** أخبرنا محمد بنُ منصور قال: حدَّثنا سفيان قال: سألتُ سهيل بنَ أبي صالح، قلتُ: حدَّثنا عَمرٌو، عن القَعْقاع، عن أبيك، قال: أنا سمِعْتُه من الَّذي حدَّث أبي، حدّثه رجلٌ من أهل الشَّام يُقال له: عطاء بن يزيد عن تميم الدَّاريِّ
- **Verbatim Arabic Matn:** same as R6.
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / حدثنا (عمرو) / عن / عن / حدثه (رجل من أهل الشام: عطاء بن يزيد) / عن
- **Identity note:** editor fn 3 (page_id 3075 to 3076): "والإسناد الثاني: يرويه سفيان بن عُيينة، عن عمرو بن دينار، عن القعقاع بن حكيم، عن أبي صالح والد سهيل، عن عطاء بن يزيد، عن تميم. وهو في "السنن الكبرى" برقمي (٧٧٧٢) و(٨٧٠٠)." *(Note: al-Risalah fn 3 on 1339:3076 prints أحمد (١٩٦٤٥) [sic for 16945].)*
- **Edge-by-Edge Proof:**
  - `COL_NASAI` <- `NAR_MUH_MANSUR_MAKKI` (`أخبرنا`): on the page above.
  - `NAR_MUH_MANSUR_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_AMR_DINAR` (`حدثنا عمرو`): on the page above; identity per editor fn 3 [Needs Primary Verification in rijal].
  - `NAR_AMR_DINAR` <- `NAR_QAQA_HAKIM` (`عن القعقاع`): on the page above; nasab per editor fn 3.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن أبيك`): on the page above.
  - `NAR_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`حدثه رجل من أهل الشام يقال له: عطاء بن يزيد`): on the page above. *(Chronology note: `NAR_ATA_YAZID_LAYTHI` d. 105/107 AH -> `NAR_ABU_SALIH` d. 101 AH is a verified classical teacher-outliving-student edge, confirmed on this page.)*
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال رسول الله ﷺ`): on the page above.

## R8: Sunan al-Nasa'i #4198 (al-Risalah 7/296), Ibn Mahdi from al-Thawri
- **Collection:** Sunan al-Nasa'i (سنن النسائي), no. 4198 (al-Kubra 7773)
- **Turath Book ID:** `1339`
- **Page ID:** `3076`
- **Turath URL:** https://app.turath.io/book/1339?page=3076
- **Verbatim Arabic Chain:** حدَّثنا يعقوب بن إبراهيم قال: أخبرنا عبد الرَّحمن قال: حدَّثنا سفيان، عن سهيل بن أبي صالح، عن عطاء بن يزيد عن تميم الدَّاريِّ قال: قال رسولُ الله ﷺ
- **Verbatim Arabic Matn:** "إنَّما الدِّينُ النَّصيحة" قالوا: لِمَنْ يا رسولَ الله؟ قال: "للَّهِ، ولكتابه، ولرسوله، ولأئمَّةِ المسلمين وعامَّتِهم"
- **Transmission Terms (`صيغ الأداء`):** حدثنا / أخبرنا / حدثنا / عن / عن / قال: قال رسول الله ﷺ
- **Identity note:** editor fn 1: "إسناده صحيح، عبد الرحمن: هو ابن مهدي، وسفيان: هو ابن سعيد الثوري. وهو في "السنن الكبرى" برقم (٧٧٧٣). وأخرجه أحمد (١٦٩٤٠)، ومسلم (٥٥): (٩٦) من طريق عبد الرحمن بن مهدي، بهذا الإسناد. وأخرجه أحمد (١٦٩٤١) و(١٦٩٤٢) و(١٦٩٤٧) من طرق عن سفيان الثوري، به." Ya'qub ibn Ibrahim is not identified on the page; al-Nasa'i's teacher of this name from Ibn Mahdi is commonly al-Dawraqi [Needs Primary Verification]. Do NOT merge with existing `NAR_YAQUB_IBRAHIM_SAD` (Ibn Sa'd al-Zuhri, d.208, a different man).
- **Edge-by-Edge Proof:**
  - `COL_NASAI` <- `NAR_YAQUB_IBRAHIM_DAWRAQI` (`حدثنا`): on the page above.
  - `NAR_YAQUB_IBRAHIM_DAWRAQI` <- `NAR_IBN_MAHDI` (`أخبرنا`): on the page above; identity per editor.
  - `NAR_IBN_MAHDI` <- `NAR_SUFYAN_THAWRI` (`حدثنا`): on the page above; identity per editor.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال رسول الله ﷺ`): on the page above.

## R9: Musnad Ahmad #16940 (al-Risalah 28/138)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة)، مسند الشاميين، حديث تميم الداري
- **Turath Book ID:** `25794`
- **Page ID:** `13438`
- **Turath URL:** https://app.turath.io/book/25794?page=13438
- **Verbatim Arabic Chain:** حدثنا عبد الرحمن بن مهدي، حدثنا سفيان، عن سهيل بن أبي صالح، عن عطاء بن يزيد الليثي، عن تميم الداري، قال: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** إن الدين النصيحة، إنما الدين النصيحة. قالوا: لمن يا رسول الله؟ قال: لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قال (collector first)
- **Note:** Editor (fn 3): `إسناده صحيح على شرط مسلم ... سفيان: هو الثوري. وأخرجه مسلم (٥٥) (٩٦)، والنسائي في "المجتبى" ٧/١٥٦-١٥٧ من طريق عبد الرحمن بن مهدي، بهذا الإسناد، إلا أنه ذكر النصيحة مرة واحدة.` Fn 2: the clause `إنما الدين النصيحة` is an addition in manuscripts (ظ ١٣) and (ق). The same footnote (continued on page_ids `13439` to `13440`) records two dissenting chains that insert `عن أبيه` (Abu Salih) between Suhayl and 'Ata: 'Ali ibn Qadim from al-Thawri (al-Tahawi, Sharh al-Mushkil 1442, who calls it a mistake: `أن علي بن قادم غَلِط فيه، فأدخلَ أبا سهيل- وهو أبو صالح- بين سهيل وبين عطاء بن يزيد`) and Isma'il ibn 'Ayyash from Suhayl (Abu Ya'la 7164, al-Tabarani 1265; `ورواية إسماعيل ابن عياش عن غير أهل بلده ضعيفة`; Daraqutni, 'Ilal 10/117). It also quotes al-Bukhari, al-Tarikh 2/35: `فمدار الحديث كله على تميم، ولم يصح عن أحد غير تميم` (page_id `13440`). Useful for 03.
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_IBN_MAHDI` (`حدثنا`): Ahmad from 'Abd al-Rahman ibn Mahdi, on the page above.
  - `NAR_IBN_MAHDI` <- `NAR_SUFYAN_THAWRI` (`حدثنا`): 'Abd al-Rahman ibn Mahdi from Sufyan, identified by the editor as al-Thawri (`سفيان: هو الثوري`), on the page above.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): Sufyan al-Thawri from Suhayl ibn Abi Salih, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): Suhayl ibn Abi Salih from 'Ata' ibn Yazid al-Laythi, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' ibn Yazid al-Laythi from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R10: Musnad Ahmad #16941 (al-Risalah 28/140)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة)
- **Turath Book ID:** `25794`
- **Page ID:** `13440`
- **Turath URL:** https://app.turath.io/book/25794?page=13440
- **Verbatim Arabic Chain:** حدثنا يحيى بن سعيد، عن سفيان، قال: حدثني سهيل بن أبي صالح، عن عطاء بن يزيد، عن تميم الداري، عن النبي ﷺ قال
- **Verbatim Arabic Matn:** إنما الدين النصيحة إنما الدين النصيحة. قيل: لمن؟ قال: لله ولرسوله ولكتابه ولأئمة المسلمين وعامتهم
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن / حدثني / عن / عن / عن (collector first)
- **Note:** Editor (fn 1, finishing on page_id `13441`): `إسناده صحيح على شرط مسلم، وهو مكرر ما قبله، إلا أن شيخ أحمد هنا: هو يحيى بن سعيد القطان.` Since the editor states it repeats #16940 except for Ahmad's shaykh, Sufyan here is al-Thawri. Sufyan states direct hearing from Suhayl (`حدثني`). Word order differs: `ولرسوله ولكتابه`.
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_YAHYA_QATTAN` (`حدثنا`): Ahmad from Yahya ibn Sa'id, identified by the editor as al-Qattan, on page_ids `13440` to `13441`.
  - `NAR_YAHYA_QATTAN` <- `NAR_SUFYAN_THAWRI` (`عن`): Yahya ibn Sa'id al-Qattan from Sufyan (al-Thawri, per the editor's "repeat of #16940" note), on the page above.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`حدثني`): Sufyan from Suhayl ibn Abi Salih, explicit hearing, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): Suhayl from 'Ata' ibn Yazid, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' ibn Yazid from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`عن`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R11: Musnad Ahmad #16942 (al-Risalah 28/141)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة)
- **Turath Book ID:** `25794`
- **Page ID:** `13441`
- **Turath URL:** https://app.turath.io/book/25794?page=13441
- **Verbatim Arabic Chain:** حدثنا عبد الرزاق، عن سفيان، عن سهيل بن أبي صالح، فذكر مثله
- **Verbatim Arabic Matn (targeted excerpt):** إلا أنه قال: إنما الدين النصيحة ثلاثا
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن / عن, then referral (`فذكر مثله`) to #16940 (collector first)
- **Note:** The chain is abbreviated: below Suhayl it is given by referral (`فذكر مثله`) to #16940 ('Ata' ibn Yazid from Tamim). Editor (fn 1): `إسناده صحيح على شرط مسلم، وهو مكرر (١٦٩٤٠)، إلا أن شيخ أحمد هنا هو عبد الرزاق بن همام الصنعاني.` Sufyan is not named further on the page; al-Thawri is inferred from the editor's statement that only Ahmad's shaykh differs from #16940 (where `سفيان: هو الثوري`). 'Abd al-Razzaq narrated from both Sufyans, so this identification rests on the editor [Needs Primary Verification: confirm in Musannaf 'Abd al-Razzaq or Tuhfat al-Ashraf]. Matn: the phrase is said three times.
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_ABD_RAZZAQ` (`حدثنا`): Ahmad from 'Abd al-Razzaq ibn Hammam al-San'ani (identified by the editor), on the page above. [proposed new ID]
  - `NAR_ABD_RAZZAQ` <- `NAR_SUFYAN_THAWRI` (`عن`): 'Abd al-Razzaq from Sufyan (al-Thawri per editor), on the page above.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): Sufyan from Suhayl ibn Abi Salih, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`مثله`, referral to #16940): Suhayl from 'Ata' ibn Yazid, by referral to page_id `13438`.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`, by referral): 'Ata' from Tamim al-Dari, by referral to page_id `13438`.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال`, by referral): Tamim al-Dari from Prophet Muhammad ﷺ, by referral to page_id `13438`.

## R12: Musnad Ahmad #16945 (al-Risalah 28/146 to 147)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة)
- **Turath Book ID:** `25794`
- **Page ID:** `13446` (matn ends on `13447`)
- **Turath URL:** https://app.turath.io/book/25794?page=13446
- **Verbatim Arabic Chain:** حدثنا سفيان بن عيينة، عن سهيل بن أبي صالح، عن عطاء بن يزيد الليثي، عن تميم الداري، أن رسول الله ﷺ قال
- **Verbatim Arabic Matn:** إن الدين النصيحة، إن الدين النصيحة، إن الدين النصيحة. قالوا: لمن يا رسول الله؟ قال: لله ولكتابه ولنبيه ولأئمة المؤمنين وعامتهم
- **Transmission Terms (`صيغ الأداء`):** حدثنا / عن / عن / عن / أن (collector first)
- **Note:** Editor (fn 1, page_id `13447`): `إسناده صحيح على شرط مسلم، وهو مكرر (١٦٩٤٠) إلا أن شيخ أحمد هنا هو سفيان بن عيينة. وأخرجه الحميدي (٨٣٧)، وابنُ أبي عاصم في "السنة" (١٠٨٩)، والقضاعي في "مسند الشهاب" (١٧)، والبغوي في "شرح السنة" (٣٥١٤)، وأبو نعيم في "معرفة الصحابة" (١٢٦٥)، والحافظ في "التغليق" ٢/٥٦ من طريق سفيان`. Wording variants specific to the Ibn 'Uyaynah branch: `ولنبيه` instead of `ولرسوله`, and `ولأئمة المؤمنين` instead of `المسلمين`; threefold repetition. Ahmad sits one generation closer here (one shaykh fewer than R9).
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): Ahmad from Sufyan ibn 'Uyaynah, named in full, on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): Sufyan ibn 'Uyaynah from Suhayl ibn Abi Salih, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): Suhayl from 'Ata' ibn Yazid al-Laythi, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`أن ... قال`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R13: Musnad Ahmad #16946, isnad 1 (zawa'id of 'Abd Allah ibn Ahmad; al-Risalah 28/147)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة), addition (`زوائد`) of 'Abd Allah ibn Ahmad
- **Turath Book ID:** `25794`
- **Page ID:** `13447`
- **Turath URL:** https://app.turath.io/book/25794?page=13447
- **Verbatim Arabic Chain:** قال عبد الله بن أحمد: حدثنا محمد بن عباد، حدثنا سفيان، قال: قلت لسهيل بن أبي صالح في حديث حدثناه عمرو بن دينار، عن القعقاع بن حكيم، عن أبيه، فقال سهيل: سمعته من الذي سمعه منه أبي، سمعت عطاء بن يزيد الليثي، يحدث، عن تميم الداري، عن النبي ﷺ
- **Verbatim Arabic Matn (targeted excerpt):** مثل حديث أبي، عن ابن عيينة
- **Transmission Terms (`صيغ الأداء`):** قال / حدثنا / حدثنا / قلت ... فقال: سمعت ... يحدث / عن / عن (collector first)
- **Note:** The matn is given by referral to Ahmad's own Ibn 'Uyaynah narration (#16945, R12). Editor (fn 2): `هذا الحديث له إسنادان، فقد رواه محمد بن عباد- وهو ابن الزبرقان المكي- عن سفيان- وهو ابن عيينة-، عن سهيل بن أبي صالح، عن عطاء بن يزيد، عن تميم ... وكلاهما صحيح، رجالهما ثقات رجال الصحيح غير عبد الله بن أحمد، فمن رجال النسائي، وهو ثقة. ... وأخرجه مسلم (٥٥) (٩٥) عن محمد بن عباد، بهما.` Suhayl states direct hearing from 'Ata' (`سمعت`). The `•` marker before the number marks it as 'Abd Allah's addition, not Ahmad's own narration; the collector node is still `COL_AHMAD` (as the book) with 'Abd Allah as the first link.
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_ABDULLAH_IBN_AHMAD` (`قال`): the Musnad text from 'Abd Allah ibn Ahmad ibn Hanbal (his zawa'id), on the page above. [proposed new ID]
  - `NAR_ABDULLAH_IBN_AHMAD` <- `NAR_MUH_ABBAD_MAKKI` (`حدثنا`): 'Abd Allah ibn Ahmad from Muhammad ibn 'Abbad (ibn al-Zibriqan al-Makki, per editor), on the page above. [proposed new ID]
  - `NAR_MUH_ABBAD_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): Muhammad ibn 'Abbad from Sufyan, identified by the editor as Ibn 'Uyaynah (and confirmed by the referral `مثل حديث أبي، عن ابن عيينة`), on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_SUHAYL_ABU_SALIH` (`قلت لسهيل ... فقال`): Sufyan questioned Suhayl directly and Suhayl answered, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`سمعت ... يحدث`): Suhayl heard 'Ata' ibn Yazid al-Laythi, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`عن`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R14: Musnad Ahmad #16946, isnad 2 ('Amr ibn Dinar, al-Qa'qa' ibn Hakim, Abu Salih; al-Risalah 28/147)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة), addition (`زوائد`) of 'Abd Allah ibn Ahmad
- **Turath Book ID:** `25794`
- **Page ID:** `13447`
- **Turath URL:** https://app.turath.io/book/25794?page=13447
- **Verbatim Arabic Chain:** قال عبد الله بن أحمد: حدثنا محمد بن عباد، حدثنا سفيان، قال: قلت لسهيل بن أبي صالح في حديث حدثناه عمرو بن دينار، عن القعقاع بن حكيم، عن أبيه، فقال سهيل: سمعته من الذي سمعه منه أبي، سمعت عطاء بن يزيد الليثي، يحدث، عن تميم الداري، عن النبي ﷺ
- **Verbatim Arabic Matn (targeted excerpt):** مثل حديث أبي، عن ابن عيينة
- **Transmission Terms (`صيغ الأداء`):** قال / حدثنا / حدثنا / حدثناه / عن / عن, then Suhayl's statement `سمعته من الذي سمعه منه أبي` (collector first)
- **Note:** Same text as R13; this is the second isnad embedded in it. `عن أبيه` here means Suhayl's father Abu Salih (the question is addressed to Suhayl about "his father"), so the chain is 'Amr ibn Dinar from al-Qa'qa' ibn Hakim from Abu Salih. The link Abu Salih to 'Ata' to Tamim is not stated as a separate isnad; it is established by Suhayl's words `سمعته من الذي سمعه منه أبي` ("I heard it from the one from whom my father heard it"), then naming 'Ata'. The editor reads it this way: `ورواه محمد بن عباد أيضًا عن سفيان بن عيينة، عن عمرو بن دينار، عن القعقاع بن حكيم، عن أبي صالح والد سهيل، عن عطاء بن يزيد، عن تميم، وكلاهما صحيح`, and the same story is in Musnad al-Humaydi #860 (page_id `929` of book `8493`, see R16 note). The Abu Salih <- 'Ata' edge is therefore an inferred edge, not a written `عن` [Needs Primary Verification: confirm with Sahih Muslim 55 (95) wording, owned by Group A]. Do NOT merge `NAR_ABU_SALIH` (father) with `NAR_SUHAYL_ABU_SALIH` (son).
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_ABDULLAH_IBN_AHMAD` (`قال`): as in R13, on the page above. [proposed new ID]
  - `NAR_ABDULLAH_IBN_AHMAD` <- `NAR_MUH_ABBAD_MAKKI` (`حدثنا`): as in R13, on the page above. [proposed new ID]
  - `NAR_MUH_ABBAD_MAKKI` <- `NAR_SUFYAN_UYAYNAH` (`حدثنا`): as in R13, on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_AMR_DINAR` (`حدثناه`): Sufyan ibn 'Uyaynah from 'Amr ibn Dinar, on the page above. [proposed new ID]
  - `NAR_AMR_DINAR` <- `NAR_QAQA_HAKIM` (`عن`): 'Amr ibn Dinar from al-Qa'qa' ibn Hakim, on the page above.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن`): al-Qa'qa' ibn Hakim from "his father" (Suhayl's father, Abu Salih Dhakwan al-Samman; editor: `عن أبي صالح والد سهيل`), on the page above.
  - `NAR_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (inferred from `سمعته من الذي سمعه منه أبي`): Abu Salih heard it from 'Ata' ibn Yazid, per Suhayl's statement and the editor, on the page above. *(Chronology note: `NAR_ATA_YAZID_LAYTHI` d. 105/107 AH -> `NAR_ABU_SALIH` d. 101 AH is a verified classical teacher-outliving-student edge, confirmed on this page.)*
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`عن`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R15: Musnad Ahmad #16947 (al-Risalah 28/148)
- **Collection:** Musnad Ahmad ibn Hanbal (مسند أحمد، ط الرسالة)
- **Turath Book ID:** `25794`
- **Page ID:** `13448`
- **Turath URL:** https://app.turath.io/book/25794?page=13448
- **Verbatim Arabic Chain:** حدثنا وكيع، حدثنا سفيان، عن سهيل بن أبي صالح، عن عطاء بن يزيد الليثي، عن تميم الداري، قال: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** الدين النصيحة، الدين النصيحة ثلاثا. قالوا: لمن يا رسول الله؟ قال: لله ولكتابه ولرسوله ولأئمة المسلمين وعامتهم
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / قال (collector first)
- **Note:** Editor (fn 3): `إسناده صحيح على شرط مسلم، وهو مكرر (١٦٩٤٠) إلا أن شيخ أحمد هنا هو وكيع، وهو ابن الجراح.` As with R11, Sufyan = al-Thawri is inferred from "repeat of #16940 except Ahmad's shaykh"; Waki' heard both Sufyans, so this rests on the editor [Needs Primary Verification]. Fn 1: manuscript (ق) adds a third `الدين النصيحة`. Fn 2: `ولرسوله` is absent in (ظ ١٣) and (ص).
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_WAKI_JARRAH` (`حدثنا`): Ahmad from Waki' ibn al-Jarrah (identified by editor), on the page above.
  - `NAR_WAKI_JARRAH` <- `NAR_SUFYAN_THAWRI` (`حدثنا`): Waki' from Sufyan (al-Thawri per editor), on the page above.
  - `NAR_SUFYAN_THAWRI` <- `NAR_SUHAYL_ABU_SALIH` (`عن`): Sufyan from Suhayl ibn Abi Salih, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`عن`): Suhayl from 'Ata' ibn Yazid al-Laythi, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R16: Musnad al-Humaydi #859 (2/85)
- **Collection:** Musnad al-Humaydi (مسند الحميدي)
- **Turath Book ID:** `8493`
- **Page ID:** `929`
- **Turath URL:** https://app.turath.io/book/8493?page=929
- **Verbatim Arabic Chain:** حدثنا الحميدي قال: ثنا سفيان، قال: ثنا سهيل بن أبي صالح، قال: أخبرني عطاء بن يزيد الليثي صديقا كان لأبي من أهل الشام، عن تميم الداري، قال: قال رسول الله ﷺ
- **Verbatim Arabic Matn:** الدين النصيحة، الدين النصيحة، الدين النصيحة. قالوا: لمن يا رسول الله، قال: لله ولكتابه، ولنبيه، ولأئمة المسلمين، ولعامتهم
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / ثنا / أخبرني / عن / قال (collector first)
- **Note:** Added because Musnad al-Humaydi was listed as "not searched" in the census and Ahmad's editor cites it (`الحميدي (٨٣٧)`, a different numbering from this edition's #859) under the Ibn 'Uyaynah route. Sufyan is not named further on the page; he is Ibn 'Uyaynah: al-Humaydi's #860 directly after it (same page) is the Ibn 'Uyaynah story `قال سفيان: وكان عمرو بن دينار حدثناه أولا، عن القعقاع بن حكيم، عن أبي صالح ... فقال سهيل: أنا سمعته من الذي سمعه منه أبي، أخبرني عطاء بن يزيد`, which Ahmad's editor quotes as `ولفظ الحميدي` under the Ibn 'Uyaynah chains (page_id `13448` of book `25794`). Every link here states hearing (`ثنا`, `أخبرني`), and Suhayl describes 'Ata' as `صديقا كان لأبي من أهل الشام`. The `ولنبيه` wording matches R12 (Ibn 'Uyaynah branch). #860 (the 'Amr ibn Dinar note) is a narrative remark without its own matn and is not traced as a separate route here.
- **Edge-by-Edge Proof:**
  - `NAR_HUMAYDI` <- `NAR_SUFYAN_UYAYNAH` (`ثنا`): 'Abd Allah ibn al-Zubayr al-Humaydi from Sufyan ibn 'Uyaynah, on the page above.
  - `NAR_SUFYAN_UYAYNAH` <- `NAR_SUHAYL_ABU_SALIH` (`ثنا`): Sufyan ibn 'Uyaynah from Suhayl ibn Abi Salih, explicit hearing, on the page above.
  - `NAR_SUHAYL_ABU_SALIH` <- `NAR_ATA_YAZID_LAYTHI` (`أخبرني`): Suhayl from 'Ata' ibn Yazid al-Laythi, explicit hearing, on the page above.
  - `NAR_ATA_YAZID_LAYTHI` <- `COMP_TAMIM_DARI` (`عن`): 'Ata' from Tamim al-Dari, on the page above.
  - `COMP_TAMIM_DARI` <- `PROPHET` (`قال`): Tamim al-Dari from Prophet Muhammad ﷺ, on the page above.

## R17: Jami' al-Tirmidhi #1926 (Shakir 4/324)
- **Collection:** Jami' al-Tirmidhi (سنن الترمذي، ت شاكر), Abwab al-Birr wa al-Silah
- **Turath Book ID:** `1435`
- **Page ID:** `3335`
- **Turath URL:** https://app.turath.io/book/1435?page=3335
- **Verbatim Arabic Chain:** حَدَّثَنَا مُحَمَّدُ بْنُ بَشَّارٍ قَالَ: حَدَّثَنَا صَفْوَانُ بْنُ عِيسَى، عَنْ مُحَمَّدِ بْنِ عَجْلَانَ، عَنْ القَعْقَاعِ بْنِ حَكِيمٍ، عَنْ أَبِي صَالِحٍ، عَنْ أَبِي هُرَيْرَةَ قَالَ: قَالَ رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «الدِّينُ النَّصِيحَةُ» ثَلَاثَ مِرَارٍ، قَالُوا: يَا رَسُولَ اللَّهِ لِمَنْ؟ قَالَ: «لِلَّهِ، وَلِكِتَابِهِ، وَلِأَئِمَّةِ المُسْلِمِينَ وَعَامَّتِهِمْ»
- **Collector's comment (verbatim):** هَذَا حَدِيثٌ حَسَنٌ ⦗٣٢٥⦘ وَفِي البَابِ عَنْ ابْنِ عُمَرَ، وَتَمِيمٍ الدَّارِيِّ، وَجَرِيرٍ، وَحَكِيمِ بْنِ أَبِي يَزِيدَ، عَنْ أَبِيهِ، وَثَوْبَانَ. Editor's grade at foot of page: صحيح.
- **Note:** The Shakir edition on this page reads only "حسن"; the Ahmad al-Risalah editors (book 25794, page_id 6427) cite al-Tirmidhi as saying "حسن صحيح". Wording difference between editions [Needs Primary Verification]. The matn here omits "ولرسوله".
- **Transmission Terms (`صيغ الأداء`):** حدثنا / حدثنا / عن / عن / عن / عن / قال
- **Edge-by-Edge Proof:**
  - `COL_TIRMIDHI` <- `NAR_BUNDAR` (`حدثنا`): al-Tirmidhi from Muhammad ibn Bashshar (Bundar), on the page above.
  - `NAR_BUNDAR` <- `NAR_SAFWAN_ISA` (`حدثنا`): Muhammad ibn Bashshar from Safwan ibn 'Isa, on the page above.
  - `NAR_SAFWAN_ISA` <- `NAR_IBN_AJLAN` (`عن`): Safwan ibn 'Isa from Muhammad ibn 'Ajlan, on the page above.
  - `NAR_IBN_AJLAN` <- `NAR_QAQA_HAKIM` (`عن`): Muhammad ibn 'Ajlan from al-Qa'qa' ibn Hakim, on the page above.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن`): al-Qa'qa' ibn Hakim from Abu Salih, on the page above.
  - `NAR_ABU_SALIH` <- `COMP_ABU_HURAYRAH` (`عن`): Abu Salih from Abu Hurayrah, on the page above.
  - `COMP_ABU_HURAYRAH` <- `PROPHET` (`قال`): Abu Hurayrah from the Prophet ﷺ, on the page above.

## R18: Musnad Ahmad #7954 (al-Risalah 13/335)
- **Collection:** Musnad Ahmad (مسند أحمد، ط الرسالة), Musnad Abi Hurayrah
- **Turath Book ID:** `25794`
- **Page ID:** `6427`
- **Turath URL:** https://app.turath.io/book/25794?page=6427
- **Verbatim Arabic Chain:** حَدَّثَنَا صَفْوَانُ، أَخْبَرَنَا ابْنُ عَجْلَانَ، عَنِ الْقَعْقَاعِ، عَنْ أَبِي صَالِحٍ، عَنْ أَبِي هُرَيْرَةَ، قَالَ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " الدِّينُ النَّصِيحَةُ " ثَلَاثَ مَرَّاتٍ. قَالَ: قِيلَ: يَا رَسُولَ اللهِ، لِمَنْ؟ قَالَ: " لِلَّهِ، وَلِكِتَابِهِ وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ "
- **Editor's notes (verbatim excerpts):** fn 1: لفظة "ولرسوله" استدركناها من (ظ ٣) و(عس) و(ل). fn 2: متن الحديث صحيح، وقد تكلم بعض أهل العلم على الاختلاف الذي وقع في إسناده، فقد قال محمد بن نصر في "تعظيم قدر الصلاة" ٢/٦٨٤-٦٨٥: حديث ابن عجلان عن القعقاع عن أبي صالح عن أبي هريرة غلط، إنما حدَّث أبو صالح عن أبي هريرة عن النبي ﷺ بهذا الحديث "إن الله يرضى لكم ثلاثًا..."، وعطاء بن يزيد حاضر ذلك، فحدثهم عطاء بن يزيد، عن تميم الداري، عن النبي ﷺ: "إنما الدين النصيحة". ... وقال البخاري في "التاريخ الأوسط" ... ٢/٣٥ بعد أن أشار إلى أسانيده: فمدار الحديث كله على تميم، ولم يصح عن أحد غير تميم.
- **Identification:** On the previous page (page_id 6426, no. 7953 with the same chain) the editors write "من طرق عن صفوان بن عيسى، بهذا الإسناد" (fn 2), and the chain of 7953 names "الْقَعْقَاعِ بْنِ حَكِيمٍ" in full.
- **Transmission Terms (`صيغ الأداء`):** حدثنا / أخبرنا / عن / عن / عن / قال
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_SAFWAN_ISA` (`حدثنا`): Ahmad from Safwan (ibn 'Isa), on the page above.
  - `NAR_SAFWAN_ISA` <- `NAR_IBN_AJLAN` (`أخبرنا`): Safwan from Ibn 'Ajlan, on the page above.
  - `NAR_IBN_AJLAN` <- `NAR_QAQA_HAKIM` (`عن`): Ibn 'Ajlan from al-Qa'qa', on the page above.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن`): al-Qa'qa' from Abu Salih, on the page above.
  - `NAR_ABU_SALIH` <- `COMP_ABU_HURAYRAH` (`عن`): Abu Salih from Abu Hurayrah, on the page above.
  - `COMP_ABU_HURAYRAH` <- `PROPHET` (`قال`): Abu Hurayrah from the Prophet ﷺ, on the page above.

## R19: Sunan al-Nasa'i #4199 (al-Risalah 7/296 to 297)
- **Collection:** Sunan al-Nasa'i (al-Mujtaba, ط الرسالة), Kitab al-Bay'ah
- **Turath Book ID:** `1339`
- **Page ID:** `3076` (chain and start of matn), `3077` (end of matn and fn)
- **Turath URL:** https://app.turath.io/book/1339?page=3076
- **Verbatim Arabic Chain:** أخبرنا الرَّبيع بنُ سليمان قال: حدَّثنا شُعيب بنُ اللَّيث قال: حدَّثنا الليث، عن ابنِ عَجْلان، عن زيد بن أسلم وعن القَعْقاع بن حكيم، عن أبي صالح عن أبي هريرة، عن رسول الله ﷺ قال
- **Verbatim Arabic Matn:** "إنَّ الدِّينَ النّصيحةُ، إِنَّ الدِّينَ النَّصيحةُ، إنَّ الدِّين النصيحةُ" قالوا: لِمَنْ يا رسول الله؟ قال: "لله، ولكتابه، ولرسوله، ولأئمة المسلمين وعامَّتهم"
- **Editor's notes (verbatim excerpts, page_id 3077):** صحيح من حديث تميم الداري كما سلف في الروايتين السابقتين، وهذا إسناد تفرد فيه ابن عجلان -وهو محمد- فأخطأ فيه ... وقال ابن طاهر المقدسي في "أطراف الغرائب" ٥/ ٣٤٤: تفرَّد به محمد بن عجلان، عن سُمَيٍّ وعبيد الله بن مِقْسَم والقعقاع. ... وقال الدَّارَقُطْنيّ في "العلل" ١٠/ ١١٨ بعد أن ذكر الاختلاف في إسناده: الصواب عن تميم. Also fn on "وعن": في (هـ) و(ك): عن، وهو خطأ (so Zayd ibn Aslam and al-Qa'qa' are two parallel teachers of Ibn 'Ajlan, both from Abu Salih).
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / حدثنا / عن / عن (x2, joint) / عن / عن / قال
- **Edge-by-Edge Proof:**
  - `COL_NASAI` <- `NAR_RABI_SULAYMAN_MURADI` (`أخبرنا`): al-Nasa'i from al-Rabi' ibn Sulayman, on page 3076. Identity (al-Muradi vs al-Jizi, both Egyptian students of Shu'ayb ibn al-Layth era) not stated on the page [Needs Primary Verification].
  - `NAR_RABI_SULAYMAN_MURADI` <- `NAR_SHUAYB_LAYTH` (`حدثنا`): al-Rabi' from Shu'ayb ibn al-Layth, on page 3076.
  - `NAR_SHUAYB_LAYTH` <- `NAR_LAYTH` (`حدثنا`): Shu'ayb from his father al-Layth ibn Sa'd, on page 3076.
  - `NAR_LAYTH` <- `NAR_IBN_AJLAN` (`عن`): al-Layth from Ibn 'Ajlan (editor: "وهو محمد"), on pages 3076 and 3077.
  - `NAR_IBN_AJLAN` <- `NAR_ZAYD_ASLAM` (`عن`): Ibn 'Ajlan from Zayd ibn Aslam, on page 3076.
  - `NAR_IBN_AJLAN` <- `NAR_QAQA_HAKIM` (`وعن`): Ibn 'Ajlan from al-Qa'qa' ibn Hakim, on page 3076.
  - `NAR_ZAYD_ASLAM` <- `NAR_ABU_SALIH` (`عن`): Zayd ibn Aslam from Abu Salih, on page 3076.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن`): al-Qa'qa' from Abu Salih, on page 3076.
  - `NAR_ABU_SALIH` <- `COMP_ABU_HURAYRAH` (`عن`): Abu Salih from Abu Hurayrah, on page 3076.
  - `COMP_ABU_HURAYRAH` <- `PROPHET` (`قال`): Abu Hurayrah from the Prophet ﷺ, on page 3076.

## R20: Sunan al-Nasa'i #4200 (al-Risalah 7/297)
- **Collection:** Sunan al-Nasa'i (al-Mujtaba, ط الرسالة), Kitab al-Bay'ah
- **Turath Book ID:** `1339`
- **Page ID:** `3077`
- **Turath URL:** https://app.turath.io/book/1339?page=3077
- **Verbatim Arabic Chain:** أخبرنا عبد القدُّوس بنُ محمد بن عبد الكبير بنِ شُعيب بن الحَبْحاب قال: حدَّثنا محمد بنُ جَهْضَمٍ قال: حدَّثنا إسماعيل بنُ جعفر، عن ابنِ عَجْلان، عن القعقاع بن حَكيم وعن سُمَيٍّ وعن عبيد الله بن مِقْسَم، عن أبي صالح عن أبي هريرةَ، أنَّ رسول الله ﷺ قال
- **Verbatim Arabic Matn:** "الدِّين النصيحة" قالوا: لِمَنْ يا رسولَ الله؟ قال: "لله، ولكتابه، ولرسوله، ولأئمة المسلمين وعامتهم"
- **Editor's note (verbatim):** صحيح من حديث تميم الداري، وقد سلف الكلام عليه في الرواية السابقة، سُميّ: هو مولى أبي بكر بن عبد الرحمن بن الحارث.
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / حدثنا / حدثنا / عن / عن (x3, joint) / عن / عن / قال
- **Edge-by-Edge Proof:**
  - `COL_NASAI` <- `NAR_ABD_QUDDUS_HABHAB` (`أخبرنا`): al-Nasa'i from 'Abd al-Quddus ibn Muhammad ibn 'Abd al-Kabir ibn Shu'ayb ibn al-Habhab, on the page above.
  - `NAR_ABD_QUDDUS_HABHAB` <- `NAR_MUH_JAHDAM` (`حدثنا`): 'Abd al-Quddus from Muhammad ibn Jahdam, on the page above.
  - `NAR_MUH_JAHDAM` <- `NAR_ISMAIL_JAFAR` (`حدثنا`): Muhammad ibn Jahdam from Isma'il ibn Ja'far, on the page above.
  - `NAR_ISMAIL_JAFAR` <- `NAR_IBN_AJLAN` (`عن`): Isma'il ibn Ja'far from Ibn 'Ajlan, on the page above.
  - `NAR_IBN_AJLAN` <- `NAR_QAQA_HAKIM` (`عن`): Ibn 'Ajlan from al-Qa'qa' ibn Hakim, on the page above.
  - `NAR_IBN_AJLAN` <- `NAR_SUMAYY` (`وعن`): Ibn 'Ajlan from Sumayy (mawla of Abu Bakr ibn 'Abd al-Rahman, per the editor), on the page above.
  - `NAR_IBN_AJLAN` <- `NAR_UBAYDALLAH_MIQSAM` (`وعن`): Ibn 'Ajlan from 'Ubayd Allah ibn Miqsam, on the page above.
  - `NAR_QAQA_HAKIM` <- `NAR_ABU_SALIH` (`عن`): on the page above.
  - `NAR_SUMAYY` <- `NAR_ABU_SALIH` (`عن`): on the page above.
  - `NAR_UBAYDALLAH_MIQSAM` <- `NAR_ABU_SALIH` (`عن`): on the page above.
  - `NAR_ABU_SALIH` <- `COMP_ABU_HURAYRAH` (`عن`): on the page above.
  - `COMP_ABU_HURAYRAH` <- `PROPHET` (`أن رسول الله ﷺ قال`): on the page above.

## R21: Musnad al-Darimi #2796 (Husayn Asad 3/1812 to 1813)
- **Collection:** Musnad (Sunan) al-Darimi (مسند الدارمي، ت حسين أسد), Kitab al-Riqaq, باب: الدين النصيحة (heading on page_id 3885)
- **Turath Book ID:** `21795`
- **Page ID:** `3886`
- **Turath URL:** https://app.turath.io/book/21795?page=3886
- **Verbatim Arabic Chain:** أَخْبَرَنَا جَعْفَرُ بْنُ عَوْنٍ، عَنْ هِشَامِ بْنِ سَعْدٍ، عَنْ زَيْدِ بْنِ أَسْلَمَ، وَنَافِعٍ، ⦗١٨١٣⦘ عَنْ ابْنِ عُمَرَ، قَالَ: قَالَ لَنَا رَسُولُ اللَّهِ ﷺ
- **Verbatim Arabic Matn:** «الدِّينُ النَّصِيحَةُ». قَالَ: قُلْنَا: لِمَنْ يَا رَسُولَ اللَّهِ؟ قَالَ: لِلَّهِ، وَلِرَسُولِهِ، وَلِكِتَابِهِ، وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ
- **Editor's grade (verbatim):** [تعليق المحقق] إسناده حسن
- **Transmission Terms (`صيغ الأداء`):** أخبرنا / عن / عن (x2, joint) / عن / قال لنا
- **Edge-by-Edge Proof:**
  - `COL_DARIMI` <- `NAR_JAFAR_AWN` (`أخبرنا`): al-Darimi from Ja'far ibn 'Awn, on the page above.
  - `NAR_JAFAR_AWN` <- `NAR_HISHAM_SAD` (`عن`): Ja'far ibn 'Awn from Hisham ibn Sa'd, on the page above.
  - `NAR_HISHAM_SAD` <- `NAR_ZAYD_ASLAM` (`عن`): Hisham ibn Sa'd from Zayd ibn Aslam, on the page above.
  - `NAR_HISHAM_SAD` <- `NAR_NAFI_MAWLA_IBN_UMAR` (`و`): Hisham ibn Sa'd from Nafi', on the page above. Nafi' here is assumed to be Nafi' mawla Ibn 'Umar (he narrates from Ibn 'Umar), the page gives no nisbah [Needs Primary Verification].
  - `NAR_ZAYD_ASLAM` <- `COMP_IBN_UMAR` (`عن`): Zayd ibn Aslam from Ibn 'Umar, on the page above.
  - `NAR_NAFI_MAWLA_IBN_UMAR` <- `COMP_IBN_UMAR` (`عن`): Nafi' from Ibn 'Umar, on the page above.
  - `COMP_IBN_UMAR` <- `PROPHET` (`قال لنا`): Ibn 'Umar from the Prophet ﷺ, on the page above.
- **Note:** `NAR_ZAYD_ASLAM` is the same Zayd ibn Aslam (al-'Adawi, mawla 'Umar) as in R19 only if confirmed in rijal; the shared ID is provisional [Needs Primary Verification].

## R22: Musnad al-Bazzar via Kashf al-Astar #62 (al-Haythami 1/50)
- **Collection:** Musnad al-Bazzar, as preserved in Kashf al-Astar 'an Zawa'id al-Bazzar (كشف الأستار عن زوائد البزار), Kitab al-Iman, باب: الدين النصيحة
- **Turath Book ID:** `12862`
- **Page ID:** `46` (heading on page_id 45)
- **Turath URL:** https://app.turath.io/book/12862?page=46
- **Verbatim Arabic Chain:** حَدَّثَنَا أَحْمَدُ بْنُ عُثْمَانَ بْنِ حَكِيمٍ، ثنا جَعْفَرُ بْنُ عَوْنٍ، عَنْ هِشَامِ بْنِ سَعْدٍ، عَنْ زَيْدِ بْنِ أَسْلَمَ وَنَافِعٍ، عَنِ ابْنِ عُمَرَ، أَنَّ النَّبِيَّ ﷺ قَالَ
- **Verbatim Arabic Matn:** «الدِّينُ النَّصِيحَةُ».
- **Collector's comment (verbatim):** قَالَ الْبَزَّارُ: وَهَذَا لا نَعْلَمُهُ يُرْوَى عَنِ ابْنِ عُمَرَ إِلا مِنْ هَذَا الْوَجْهِ، وَلا نَعْلَمُ أَحَدًا جَمَعَ بَيْنَ زَيْدٍ وَنَافِعٍ إِلا جَعْفَرُ بْنُ عَوْنٍ، عَنْ هِشَامٍ.
- **Collection ID:** `COL_BAZZAR` (proposed new; not in archive).
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / عن / عن (x2, joint) / عن / أن النبي ﷺ قال
- **Edge-by-Edge Proof:**
  - `COL_BAZZAR` <- `NAR_AHMAD_UTHMAN_HAKIM` (`حدثنا`): al-Bazzar from Ahmad ibn 'Uthman ibn Hakim, on the page above.
  - `NAR_AHMAD_UTHMAN_HAKIM` <- `NAR_JAFAR_AWN` (`ثنا`): on the page above.
  - `NAR_JAFAR_AWN` <- `NAR_HISHAM_SAD` (`عن`): on the page above.
  - `NAR_HISHAM_SAD` <- `NAR_ZAYD_ASLAM` (`عن`): on the page above.
  - `NAR_HISHAM_SAD` <- `NAR_NAFI_MAWLA_IBN_UMAR` (`و`): on the page above.
  - `NAR_ZAYD_ASLAM` <- `COMP_IBN_UMAR` (`عن`): on the page above.
  - `NAR_NAFI_MAWLA_IBN_UMAR` <- `COMP_IBN_UMAR` (`عن`): on the page above.
  - `COMP_IBN_UMAR` <- `PROPHET` (`أن النبي ﷺ قال`): on the page above.
- **ICMA note:** R21 and R22 converge on Ja'far ibn 'Awn, from Hisham ibn Sa'd (single strand above Ja'far). Al-Bazzar states Ja'far alone combined Zayd and Nafi'. Partial Common Link at Ja'far ibn 'Awn, Hisham ibn Sa'd single strand.

## R23: Musnad Ahmad #3281 (al-Risalah 5/318)
- **Collection:** Musnad Ahmad (مسند أحمد، ط الرسالة), Musnad Ibn 'Abbas
- **Turath Book ID:** `25794`
- **Page ID:** `2326`
- **Turath URL:** https://app.turath.io/book/25794?page=2326
- **Correction to plan:** The plan lists this route "via Ibn Abi Mulaykah (Ibn al-Mu'ammal)". That is no. 3280 on the same page, a different hadith (the Prophet ﷺ giving a sermon with his back to al-Multazam). No. 3281 is via 'Abd al-Rahman ibn Thawban from 'Amr ibn Dinar from an unnamed man.
- **Verbatim Arabic Chain:** حَدَّثَنَا زَيْدُ بْنُ الْحُبَابِ، قَالَ: أَخْبَرَنِي عَبْدُ الرَّحْمَنِ بْنُ ثَوْبَانَ، قَالَ: سَمِعْتُ عَمْرَو بْنَ دِينَارٍ، يَقُولُ: أَخْبَرَنِي مَنْ سَمِعَ ابْنَ عَبَّاسٍ يَقُولُ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** " الدِّينُ النَّصِيحَةُ "، قَالُوا: لِمَنْ؟ قَالَ: " لِلَّهِ، وَلِرَسُولِهِ، وَلِأَئِمَّةِ الْمُؤْمِنِينَ "
- **Editor's note (verbatim excerpts):** صحيح لغيره، وهذا إسناد ضعيف لإبهام سامعه من ابن عباس. عبد الرحمن بن ثوبان: هو عبد الرحمن بن ثابت بن ثوبان العَنْسي. ... وقال الهيثمي في "مجمع الزوائد" ١/٨٧: ... فمقتضى رواية أحمد الانقطاع بين عمرو وابن عباس، ومع ذلك فيه عبد الرحمن بن ثابت بن ثوبان، وقد ضعفه أحمد، وقال: أحاديثه مناكير
- **Transmission Terms (`صيغ الأداء`):** حدثنا / أخبرني / سمعت / أخبرني (مبهم) / سمع / قال
- **Edge-by-Edge Proof:**
  - `COL_AHMAD` <- `NAR_ZAYD_HUBAB` (`حدثنا`): Ahmad from Zayd ibn al-Hubab, on the page above.
  - `NAR_ZAYD_HUBAB` <- `NAR_IBN_THAWBAN` (`أخبرني`): Zayd ibn al-Hubab from 'Abd al-Rahman ibn (Thabit ibn) Thawban, on the page above (identification by the editor).
  - `NAR_IBN_THAWBAN` <- `NAR_AMR_DINAR` (`سمعت`): Ibn Thawban from 'Amr ibn Dinar, on the page above.
  - `NAR_AMR_DINAR` <- `NAR_MUBHAM_IBN_ABBAS` (`أخبرني`): 'Amr ibn Dinar from an unnamed man ("مَنْ سَمِعَ ابْنَ عَبَّاسٍ"), on the page above. The link is unidentified (مبهم) [Needs Primary Verification]; the coordinator decides whether to model it as an anonymous node or a broken edge.
  - `NAR_MUBHAM_IBN_ABBAS` <- `COMP_IBN_ABBAS` (`سمع`): on the page above.
  - `COMP_IBN_ABBAS` <- `PROPHET` (`قال`): on the page above.
- **Corroborating critic (primary):** Ibn Abi Hatim, al-'Ilal #2019 (book `1350`, page_id `2999` to `3000`): وسألتُ أَبِي عَنْ حديثٍ رَوَاهُ أيُّوبُ الوَزَّانُ، عَنْ زَيْدِ بْنِ الحُبابِ، عَنِ ابْنِ ثَوْبَانَ، عَنْ عَمرو بْنِ دينارٍ، عَنْ رجلٍ، عَنِ ابْنِ عباسٍ؛ قَالَ: قَالَ رسولُ الله (ص): الدِّينُ النَّصِيحَةُ …؟ قَالَ أَبِي: هَذَا خطأٌ؛ إِنَّمَا هُوَ: مَا رَوَاهُ ابنُ عُيَينةَ، عَنْ عَمرو بْنِ دينارٍ، عَنِ القَعْقَاع بْنِ حَكِيمٍ، عَنْ أَبِي صالحٍ، قَالَ: ثُمَّ لَقِيتُ سُهَيلًا فسألتُهُ فَقَالَ سُهَيل: سمعتُهُ مِنَ الَّذِي سَمِعَهُ مِنْهُ أبي؛ أَخْبَرَنِيهِ عطاءُ بنُ يزيدَ - صَدِيقٌ كَانَ لأَبِي مِنْ أَهْلِ الشَّامِ - عَنْ تَمِيمٍ الدَّارِيِّ، عَنِ النبيِّ (ص). So Abu Hatim judges the Ibn 'Abbas route a mistake for the Tamim hadith.

## R24: al-Mu'jam al-Kabir of al-Tabarani #11198 (11/108)
- **Collection:** al-Mu'jam al-Kabir (المعجم الكبير للطبراني)
- **Turath Book ID:** `1733`
- **Page ID:** `13245`
- **Turath URL:** https://app.turath.io/book/1733?page=13245
- **Verbatim Arabic Chain:** حَدَّثَنَا الْحُسَيْنُ بْنُ إِسْحَاقَ التُّسْتَرِيُّ، ثنا عَمْرُو بْنُ هِشَامٍ أَبُو أُمَيَّةَ الْحَرَّانِيُّ، ثنا عُثْمَانُ بْنُ عَبْدِ الرَّحْمَنِ الطرائفيُّ، ثنا عَبْدُ الرَّحْمَنِ بْنُ ثَابِتِ بْنِ ثَوْبَانَ، عَنْ عَمْرِو بْنِ دِينَارٍ، عَنِ ابْنِ عَبَّاسٍ، قَالَ: قَالَ رَسُولُ اللهِ ﷺ
- **Verbatim Arabic Matn:** «الدِّينُ النَّصِيحَةُ»، قِيلَ: لِمَنْ يَا رَسُولَ اللهِ؟ قَالَ: «لِلَّهِ وَلِكِتَابِهِ وَلِنَبِيِّهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ»
- **Collection ID:** `COL_TABARANI_KABIR` (proposed new; not in archive).
- **Transmission Terms (`صيغ الأداء`):** حدثنا / ثنا / ثنا / ثنا / عن / عن / قال
- **Edge-by-Edge Proof:**
  - `COL_TABARANI_KABIR` <- `NAR_HUSAYN_ISHAQ_TUSTARI` (`حدثنا`): al-Tabarani from al-Husayn ibn Ishaq al-Tustari, on the page above.
  - `NAR_HUSAYN_ISHAQ_TUSTARI` <- `NAR_ABU_UMAYYAH_HARRANI` (`ثنا`): from 'Amr ibn Hisham Abu Umayyah al-Harrani, on the page above.
  - `NAR_ABU_UMAYYAH_HARRANI` <- `NAR_UTHMAN_TARAIFI` (`ثنا`): from 'Uthman ibn 'Abd al-Rahman al-Tara'ifi, on the page above.
  - `NAR_UTHMAN_TARAIFI` <- `NAR_IBN_THAWBAN` (`ثنا`): from 'Abd al-Rahman ibn Thabit ibn Thawban, on the page above.
  - `NAR_IBN_THAWBAN` <- `NAR_AMR_DINAR` (`عن`): on the page above.
  - `NAR_AMR_DINAR` <- `COMP_IBN_ABBAS` (`عن`): on the page above. Contrast R23, where Zayd ibn al-Hubab's report from the same Ibn Thawban inserts an unnamed man between 'Amr and Ibn 'Abbas; the Ahmad editors (page_id 2326 fn 2) note this as "بإسقاط من أخبر به عن ابن عباس". Treat this edge as a likely dropped link (تسوية or انقطاع) [Needs Primary Verification].
  - `COMP_IBN_ABBAS` <- `PROPHET` (`قال`): on the page above.
- **ICMA note:** R23 and R24 converge on 'Abd al-Rahman ibn Thabit ibn Thawban (partial Common Link for the Ibn 'Abbas strand, weakened per Ahmad as quoted by al-Haythami).

## Note (not a route): Sahih al-Bukhari, chapter heading cited without a chain (mu'allaq)
- **Turath Book ID / Page ID:** `735` / `110` (al-Bugha 1/30), https://app.turath.io/book/735?page=110
- **Verbatim heading:** ٤٠ - بَاب: قَوْلِ النَّبِيِّ ﷺ: (الدِّينُ النَّصِيحَةُ: لِلَّهِ وَلِرَسُولِهِ وَلِأَئِمَّةِ الْمُسْلِمِينَ وَعَامَّتِهِمْ). وَقَوْلِهِ تَعَالَى: ﴿إِذَا نَصَحُوا۟ لِلَّهِ وَرَسُولِهِۦ﴾ [al-Tawbah 9:91]
- **Qur'an check:** 9:91 verified against the Uthmani Hafs text (quran.ai) this session; it contains "إِذَا نَصَحُوا۟ لِلَّهِ وَرَسُولِهِۦ". Bracket text above is copied from that fetch.
- **Status:** no chain; al-Bukhari cites the wording as a chapter title without isnad. (Cross-edition note: al-Bayhaqi's *al-Madkhal*, book `39268`, page_id `862` fn 1, numbers this same chapter as `الباب ٤٢` vs. al-Bugha's `٤٠`.) Ibn Hajar (Fath 1/137, quoted by the Abu Dawud editor at 117359 page_id 4189): "لم يخرجه مسندًا في هذا الكتاب، لكلونه [sic: لكلونه في نص تراث] على غير شرطه". Record as a mu'allaq note only.
