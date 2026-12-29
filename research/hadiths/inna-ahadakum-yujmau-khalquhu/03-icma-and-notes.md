# ICMA and Notes: `inna-ahadakum-yujmau-khalquhu`

## Companion Census Evidence
- **Mapped (1):** 'Abd Allah ibn Mas'ud (`COMP_IBN_MASUD`), all 20 routes (R1 to R20), every one through Zayd ibn Wahb.
- **Reported on the same topic, deferred (5):** these are separate Hadiths with different wordings (supporting reports, شواهد), not routes of Ibn Mas'ud's text, so none is traced in this pass.
  - Hudhayfah ibn Asid al-Ghifari: Sahih Muslim #2644 (https://app.turath.io/book/1727?page=6660) and #2645 (https://app.turath.io/book/1727?page=6661), both through Abu al-Tufayl. #2645 also records Ibn Mas'ud's own saying (الشقي من شقي في بطن أمه والسعيد من وعظ بغيره).
  - Anas ibn Malik: Sahih al-Bukhari #6222 al-Bugha (https://app.turath.io/book/735?page=9936): (وكل الله بالرحم ملكا ...).
  - Abu Hurayrah and Anas: named by al-Tirmidhi after #2137 (وفي الباب عن أبي هريرة وأنس), https://app.turath.io/book/1435?page=3702 . Abu Hurayrah's report is Sahih Muslim #2651 (4/2042, `1727/6675`): «إن الرجل ليعمل الزمن الطويل بعمل أهل الجنة، ثم يختم عمله بعمل أهل النار» (`1727/6675`). It supports the closing section only.
  - 'Abd Allah ibn 'Umar: al-Lalaka'i #1051, «عن عبد الله بن عمر قال: سمعت رسول الله ﷺ يقول: " إذا خلق الله النسمة قال ملك الأرحام» (4/656, `9200/1166`), and al-Tahawi #3873 (9/488, `22547/3875`). The Risalah editors (https://app.turath.io/book/25794?page=2612) also cite Ibn Hibban #6178 for him, but the Taqasim edition reads «أن عبد الله بن عمرو قال» (5/8, `537/4238`), and the editors of al-Musnad al-Musannaf al-Mu'allal say the change to Ibn 'Umar was made against the manuscripts, «دون إيراد أي دليل» (17/21, `16953/17047`). It is not counted for him. Ibn Abi 'Asim #183 was not checked [Needs Primary Verification].
  - 'A'ishah: al-Lalaka'i #1053 on the angel, «إن الله حين يريد أن يخلق الخلق يبعث ملكا فيدخل الرحم» (4/657, `9200/1167`), and Musnad Ahmad #24762 on the closing section, «إن الرجل ليعمل بعمل أهل الجنة، وإنه لمكتوب في الكتاب من أهل النار» (41/279, `25794/20931`).
  - These chains were read on 2026-12-22 but not graded here. The tiers and counts are unchanged.
- The Risalah editors also list Sahl ibn Sa'd (Muslim #112) and 'A'ishah for the closing section on deeds only; not counted in the census above.

## Branch Map Under Ibn Mas'ud
| Tier | Node | Students in this sample | Routes |
| :--- | :--- | :--- | :--- |
| Successor | Zayd ibn Wahb (Kufah) | al-A'mash; Salamah ibn Kuhayl | R1 to R19; R20 |
| Common Link | al-A'mash (Kufah, d. 148 AH) | Abu al-Ahwas, Hafs ibn Ghiyath, Shu'bah, 'Abd Allah ibn Numayr, Abu Mu'awiyah, Waki', Jarir, 'Isa ibn Yunus, Sufyan al-Thawri, Yahya al-Qattan, Muhammad ibn Fudayl, Muhammad ibn 'Ubayd al-Tanafisi | R1 to R19 |
| PCL | Shu'bah (d. 160 AH) | Abu al-Walid, Adam, Mu'adh ibn Mu'adh, Hafs ibn 'Umar al-Hawdi, al-Tayalisi | R3, R4, R10, R11, R19 |
| PCL | Abu Mu'awiyah (d. 195 AH) | Abu Bakr ibn Abi Shaybah, Hannad, Ahmad | R6, R13, R16 |
| PCL | Yahya al-Qattan (d. 198 AH) | Bundar, Ahmad | R14, R17 |
| Second branch | Salamah ibn Kuhayl (d. 121 AH) | Fitr ibn Khalifah | R20 |

## Deterministic ICMA Metrics
- **Figures of the folio (2026-12-21, recomputed on 2026-12-22 with the same result):** intra-branch Arabic token Jaccard 0.54 vs. cross-branch 0.507. They use the 13 routes with their own wording: the matn is blanked for R6, R7, R8, R9, R10, R12, and R14 (joined chains, cross references, or Muslim's one word notes). Twelve of the 13 pass through al-A'mash and are grouped by his students; R20 sits outside him and is in neither average.
- **Validation:** 0 errors, 0 warnings.
- **Output of the current script (2026-12-22, full JSON, below):** 0.248 intra-branch vs. 0.207 cross-branch. The script names Zayd ibn Wahb as Common Link, so it groups all 20 routes under his two students, and it counts the short notes of the seven routes above as if they were texts. Both figures are therefore too low. On the 13 routes with their own wording, grouped under Zayd, they are 0.511 inside a branch and 0.303 between al-A'mash's branch and Salamah's single route.
- **Common Link:** the script picks Zayd because all 20 routes pass through him, and lists al-A'mash as a Partial Common Link with 12 students. This folio keeps al-A'mash as the Common Link, the point where the routes spread (19 of 20), and treats Zayd as the earliest shared narrator. The earlier version of the script (output of 2026-12-21) named al-A'mash. The single strand begins above Zayd (Ibn Mas'ud to the Prophet ﷺ), as the current ceiling sentence says.
- **Limit:** Salamah's branch is one route here, so its own variation is not measured by the script; critique 2 gives what was read of it.

## Scholarly Critiques and Nuances
1. **Concealed Transmission (التدليس) Check on al-A'mash.** Ibn Hajar describes al-A'mash as trustworthy but given to concealed transmission (لكنه يدلس), and several routes have him narrate from Zayd with (عن). The concern is removed by routes in which he states explicit hearing from Zayd: (حدثنا) in R2, R11, R12, R14, and R17, and (سمعت) in R3, R4, and R19. Al-A'mash himself said: when Zayd ibn Wahb narrates to you from someone, it is as if you heard it from that person (Tahdhib al-Kamal 10/113).
2. **Is the Closing Section Merged Commentary (مدرج)?** In R20 Salamah ibn Kuhayl, from Zayd ibn Wahb, gives the stages and the writing as the Prophet's words, then the closing section as Ibn Mas'ud's (ثم قال عبد الله ... والذي نفس عبد الله بيده). The primary pages, read on 2026-12-22:
   - **Ibn Rajab** only reports the view, with «وقد قيل» (1/169, `4268/163`), and adds «وقد روي هذا المعنى عن النبي - ﷺ - من وجوه متعددة أيضا» (1/169, `4268/163`).
   - **Al-Tahawi** has a chapter on it (Sharh Mushkil al-Athar 9/479 to 9/488). Salamah's branch is not uniform in Fitr's students. Abu Nu'aym (#3868) gives the section to Ibn Mas'ud: «والذي نفس عبد الله بيده، إن الرجل ليعمل بعمل أهل الجنة» (9/483, `22547/3872`). Abu Ahmad al-Zubayri (#3867) keeps it in the Prophet's words: «فكان هذا موافقا لما رواه الأعمش عليه، عن زيد.» (9/483, `22547/3872`). Yazid ibn Harun (#3869) has «فوالذي نفس محمد بيده» (9/484, `22547/3872`), which al-Tahawi takes as showing the Prophet's words. Jarir ibn Hazim from al-A'mash (#3870, also Ibn Wahb's al-Qadar #37) has «فوالذي نفس ابن مسعود بيده» (9/485, `22547/3873`), which he takes as showing Ibn Mas'ud's. He concludes that it is true either way, «لأن مثله لا يقال بالرأي» (9/485, `22547/3873`).
   - **Musnad Ahmad #3934**, Husayn ibn Muhammad from Fitr, agrees with R20: «ثم قال: والذي نفس عبد الله بيده» (7/48, `25794/2962`).
   - **Students of al-A'mash:** the separation is not only Salamah's. Ibn Hajar: «كذا وقع مفصلا في رواية جماعة عن الأعمش، منهم المسعودي، وزائدة، وزهير بن معاوية، وعبد الله بن إدريس، وآخرون فيما ذكره الخطيب» (11/486, `1673/6858`). Al-Khatib's own page was not seen [Needs Primary Verification]. Al-'Ayni reports it of Ibn 'Uyaynah, introduced by «وقيل» (15/130, `5756/4458`).
   - **Ibn Hajar's conclusion:** «لكن الإدراج لا يثبت بالاحتمال، وأكثر الروايات يقتضي الرفع» (11/486, `1673/6858`). All of it is the Prophet's words, and in Salamah's report only the oath is Ibn Mas'ud's: «ويكون الإدراج في القسم لا في المقسم عليه» (11/487, `1673/6859`).
   - **In the mapped al-A'mash routes** the section stays attached to the Prophet's speech, but al-Humaydi's wording (R18) separates it with (ثم قال), and the oath itself varies (فوالذي لا إله غيره، والذي نفسي بيده، والله).
3. **Order of the Writing and the Breathing of the Soul.** Al-Bukhari's routes (R1, R2, R4), Abu Dawud (R11), al-Humaydi (R18), al-Tayalisi (R19), and Ahmad #4091 (R17) mention the writing of the four words before the breathing of the soul; Muslim's wording (R5), al-Tirmidhi (R13), and Ahmad #3624 (R16), all from Abu Mu'awiyah or Ibn Numayr, mention the breathing first; R3, Ibn Majah (R15), and R20 omit the breathing. The al-Arna'ut editors of Abu Dawud and the Risalah editors also note Muslim's extra (في ذلك). Ibn Hajar reconciles them: Adam's wording (R4) puts the breathing after the writing with (ثم), and Muslim's (و) does not fix an order, «فترد إلى الصريحة؛ لأن الواو لا ترتب» (11/485, `1673/6857`). He also gives the view that the writing happens twice, «وجمع بعضهم بأن الكتابة تقع مرتين» (11/486, `1673/6858`), and prefers the first answer, «والأول أولى» (11/486, `1673/6858`).
4. **Weak Parallel Chains From Ibn Mas'ud (Not Mapped).** Musnad Ahmad #3553 (Abu 'Ubaydah from his father Ibn Mas'ud, via 'Ali ibn Zayd ibn Jud'an) is graded weak and broken by the Risalah editors: Abu 'Ubaydah did not hear from his father and 'Ali ibn Zayd is weak; its wording (the drop stays forty days unchanged) also contradicts the authentic routes. The editors also reject two late chains to Zayd ibn Wahb that bypass al-A'mash (Habib ibn Hassan, denounced; and a chain with 'Abd Allah ibn Sufyan al-Ghudani, called a liar by Ibn Ma'in).
5. **Forty days or forty nights.** R1, R2, R5, R8, R9, R11, R13, R15, R16, R18 say days; Waki' (R7, and in Ahmad #4091 R17) says nights; Shu'bah's students say nights (R19), days and nights (R4), or nights then days (R10), while Abu al-Walid from Shu'bah (R3) says days. R20 (Salamah) says nights. Muslim himself records these differences on https://app.turath.io/book/1727?page=6659 . Ibn Hajar reconciles the two: «ويجمع بأن المراد: يوم بليلته أو ليلة بيومها» (11/479, `1673/6851`). He counts Waki' among those who say days, «وفي رواية يحيى القطان، ووكيع، وجرير، وعيسى بن يونس: أربعين يوما بغير شك» (11/479, `1673/6851`), but Muslim's own text has nights for him: «قال في حديث وكيع "إن خلق أحدكم يجمع في بطن أمه أربعين ليلة"» (4/2037, `1727/6659`). The variation also occurs within one student: 'Abd Allah ibn Numayr says days in Muslim (R5) and nights in Abu 'Awanah #11558, «إن خلق أحدكم يجمع في بطن أمه أربعين ليلة» (20/190, `18144/13425`). R20 as printed counts four periods of forty, «أربعين ليلة، ثم يكون نطفة أربعين، ثم يكون علقة أربعين، ثم يكون مضغة أربعين» (1/47, `29898/47`), where Ahmad #3934 and al-Tahawi #3867 from the same Fitr have three.
6. **Narrator doubts in R3.** Abu al-Walid's wording has (غير باع أو ذراع) and (غير ذراع أو ذراعين), and al-Bukhari immediately cites Adam: (إلا ذراع). R11 has (إلا ذراع، أو قيد ذراع).
7. **Identifications made by editors or by layer, not by the chain text.** Sufyan in R12 (al-Arna'ut editors: هو الثوري); Ishaq ibn Ibrahim in R9 (Ibn Rahuyah); Yahya in R17 (Risalah editors: هو القطان); Abu al-Ahwas in R1 (Sallam ibn Sulaym, as distinct from 'Awf ibn Malik al-Jushami). R1, R9 and R12 are now confirmed on primary pages; R17 still rests on usage and the editors. The quotes are under `### Open Tags Settled` below.
8. **Possible copyist slip in al-Humaydi (R18).** The printed text repeats the Paradise to Fire case twice and omits the reverse case. The page has no footnote (1/221, `8493/135`). Two other reports of the same Muhammad ibn 'Ubayd, joined with others, have both cases, which suggests that the omission is not from him; they do not prove it. A copyist's slip is likely but unproved, since no manuscript was seen.
9. **Muhammad ibn 'Ubayd al-Tanafisi's layer.** Taqrib #6114 reads (من الحادية عشرة) with death in 204 AH, and a second edition has the same. The editors of the Tahrir (3/286, `127715/1160`) say the ninth is nearest to correct, since he is a teacher of Ahmad. The layer stays blank in the data files.

## Analyzer Validate Output (verbatim)

Run on 2026-12-22 on the full JSON. It replaces the output of 2026-12-21, which came from the copy with seven blanked routes.

```
Errors: 0 | Warnings: 0
```

## Analyzer Output (verbatim)

The script's Common Link and wording figures differ from the folio's; see Deterministic ICMA Metrics.

## Automated Chain & ICMA Summary: The Stages of Creation and the Written Decree
- **Sample Scope:** `preliminary_partial` (20 primary routes across 9 collections (al-Bukhari, Muslim, Abu Dawud, al-Tirmidhi, Ibn Majah, Ahmad, al-Humaydi, al-Tayalisi, and the Juz' of Ibn al-Sawwaf) with 12 named students of al-A'mash. Ibn Hajar reports that Abu 'Awanah alone collected it from more than twenty students of al-A'mash, and al-Nasa'i's Sunan al-Kubra and other parallels are not yet mapped, so the tree will grow.)
- **Routes Analyzed:** 20 | **Unique Nodes:** 44 | **Direct Companion Branches:** 1
- **Common Link (CL):** Zayd ibn Wahb al-Juhani (زيد بن وهب الجهني, d. 96 AH, 2 direct students)
- **Partial Common Links (PCLs):** Sulayman ibn Mihran al-A'mash (12 students), Shu'bah ibn al-Hajjaj al-'Ataki (5 students), Abu Mu'awiyah Muhammad ibn Khazim al-Darir (3 students), Yahya ibn Sa'id al-Qattan (2 students)
- **ICMA Structural Horizon:** Single-Strand Ceiling above Common Link Zayd ibn Wahb al-Juhani (d. 96 AH, 2 direct students): ICMA can test circulation back to Zayd ibn Wahb al-Juhani's era, but is structurally silent (neither confirms nor refutes) on the single strand linking Zayd ibn Wahb al-Juhani back to the Prophet ﷺ.
- **Wording Correlation (Arabic Token Jaccard):** Intra-branch = `0.248` vs. Cross-branch = `0.207`

### Chain Tree (Mermaid)

```mermaid
flowchart TD
    PROPHET["Prophet Muhammad ﷺ (d. 11 AH) / النبي محمد ﷺ"]
    COMP_IBN_MASUD["'Abd Allah ibn Mas'ud (d. 32 AH) / عبد الله بن مسعود"]
    NAR_ZAYD_WAHB["Zayd ibn Wahb al-Juhani (d. 96 AH) [CL] / زيد بن وهب الجهني"]
    NAR_AMASH["Sulayman ibn Mihran al-A'mash (d. 148 AH) [PCL] / سليمان بن مهران الأعمش"]
    NAR_ABU_AHWAS_SALLAM["Abu al-Ahwas Sallam ibn Sulaym al-Hanafi (d. 179 AH) / أبو الأحوص سلام بن سليم الحنفي"]
    NAR_HASAN_RABI["al-Hasan ibn al-Rabi' al-Bajali (d. 220 AH) / الحسن بن الربيع البجلي"]
    COL_BUKHARI["Sahih al-Bukhari (d. 256 AH) / صحيح البخاري"]
    NAR_HAFS_GHIYATH["Hafs ibn Ghiyath al-Nakha'i (d. 194 AH) / حفص بن غياث النخعي"]
    NAR_UMAR_HAFS["'Umar ibn Hafs ibn Ghiyath (d. 222 AH) / عمر بن حفص بن غياث"]
    NAR_SHUBAH["Shu'bah ibn al-Hajjaj al-'Ataki (d. 160 AH) [PCL] / شعبة بن الحجاج العتكي"]
    NAR_ABU_WALID["Abu al-Walid Hisham ibn 'Abd al-Malik al-Tayalisi (d. 227 AH) / أبو الوليد هشام بن عبد الملك الطيالسي"]
    NAR_ADAM_IYAS["Adam ibn Abi Iyas al-'Asqalani (d. 221 AH) / آدم بن أبي إياس العسقلاني"]
    NAR_ABDULLAH_NUMAYR["'Abd Allah ibn Numayr al-Hamdani (d. 199 AH) / عبد الله بن نمير الهمداني"]
    NAR_MUH_NUMAYR["Muhammad ibn 'Abd Allah ibn Numayr (d. 234 AH) / محمد بن عبد الله بن نمير"]
    COL_MUSLIM["Sahih Muslim (d. 261 AH) / صحيح مسلم"]
    NAR_ABU_MUAWIYAH["Abu Mu'awiyah Muhammad ibn Khazim al-Darir (d. 195 AH) [PCL] / أبو معاوية محمد بن خازم الضرير"]
    NAR_IBN_ABI_SHAYBAH["Abu Bakr ibn Abi Shaybah (d. 235 AH) / أبو بكر عبد الله بن محمد بن أبي شيبة"]
    NAR_WAKI_JARRAH["Waki' ibn al-Jarrah (d. 197 AH) / وكيع بن الجراح الرؤاسي"]
    NAR_JARIR_ABD_HAMID["Jarir ibn 'Abd al-Hamid al-Dabbi (d. 188 AH) / جرير بن عبد الحميد الضبي"]
    NAR_UTHMAN_ABI_SHAYBAH["'Uthman ibn Abi Shaybah (d. 239 AH) / عثمان بن أبي شيبة"]
    NAR_ISA_YUNUS["'Isa ibn Yunus al-Sabi'i (d. 187 AH) / عيسى بن يونس السبيعي"]
    NAR_ISHAQ_RAHUYAH["Ishaq ibn Rahuyah (d. 238 AH) / إسحاق بن راهويه"]
    NAR_MUADH_MUADH["Mu'adh ibn Mu'adh al-'Anbari (d. 196 AH) / معاذ بن معاذ العنبري"]
    NAR_UBAYDULLAH_MUADH["'Ubaydullah ibn Mu'adh al-'Anbari (d. 237 AH) / عبيد الله بن معاذ العنبري"]
    NAR_HAFS_UMAR_HAWDI["Abu 'Umar Hafs ibn 'Umar al-Hawdi (d. 225 AH) / أبو عمر حفص بن عمر الحوضي"]
    COL_ABU_DAWUD["Sunan Abi Dawud (d. 275 AH) / سنن أبي داود"]
    NAR_SUFYAN_THAWRI["Sufyan al-Thawri (d. 161 AH) / سفيان الثوري"]
    NAR_MUH_KATHIR_ABDI["Muhammad ibn Kathir al-'Abdi (d. 223 AH) / محمد بن كثير العبدي"]
    NAR_HANNAD["Hannad ibn al-Sari al-Tamimi (d. 243 AH) / هناد بن السري التميمي"]
    COL_TIRMIDHI["Jami' al-Tirmidhi (d. 279 AH) / جامع الترمذي"]
    NAR_YAHYA_QATTAN["Yahya ibn Sa'id al-Qattan (d. 198 AH) [PCL] / يحيى بن سعيد القطان"]
    NAR_BUNDAR["Muhammad ibn Bashshar (Bundar) (d. 252 AH) / محمد بن بشار بندار"]
    NAR_IBN_FUDAYL["Muhammad ibn Fudayl al-Dabbi (d. 195 AH) / محمد بن فضيل الضبي"]
    NAR_ALI_MUH_TANAFISI["'Ali ibn Muhammad al-Tanafisi (d. 233 AH) / علي بن محمد الطنافسي"]
    COL_IBN_MAJAH["Sunan Ibn Majah (d. 273 AH) / سنن ابن ماجه"]
    COL_AHMAD["Musnad Ahmad ibn Hanbal (d. 241 AH) / مسند الإمام أحمد"]
    NAR_MUH_UBAYD_TANAFISI["Muhammad ibn 'Ubayd al-Tanafisi (d. 204 AH) / محمد بن عبيد الطنافسي"]
    NAR_HUMAYDI["'Abdullah ibn al-Zubayr al-Humaydi (d. 219 AH) / عبد الله بن الزبير الحميدي"]
    COL_TAYALISI["Musnad Abi Dawud al-Tayalisi (d. 204 AH) / مسند أبي داود الطيالسي"]
    NAR_SALAMAH_KUHAYL["Salamah ibn Kuhayl al-Hadrami (d. 121 AH) / سلمة بن كهيل الحضرمي"]
    NAR_FITR_KHALIFAH["Fitr ibn Khalifah al-Makhzumi / فطر بن خليفة المخزومي"]
    NAR_KHALLAD_YAHYA["Khallad ibn Yahya al-Sulami (d. 213 AH) / خلاد بن يحيى السلمي"]
    NAR_BISHR_MUSA["Bishr ibn Musa al-Asadi (d. 288 AH) / بشر بن موسى الأسدي"]
    COL_IBN_SAWWAF["Juz' of Abu 'Ali ibn al-Sawwaf (d. 359 AH) / جزء من حديث أبي علي الصواف"]
    COMP_IBN_MASUD --> |20 routes| NAR_ZAYD_WAHB
    NAR_ABDULLAH_NUMAYR --> NAR_MUH_NUMAYR
    NAR_ABU_AHWAS_SALLAM --> NAR_HASAN_RABI
    NAR_ABU_MUAWIYAH --> COL_AHMAD
    NAR_ABU_MUAWIYAH --> NAR_HANNAD
    NAR_ABU_MUAWIYAH --> NAR_IBN_ABI_SHAYBAH
    NAR_ABU_WALID --> COL_BUKHARI
    NAR_ADAM_IYAS --> COL_BUKHARI
    NAR_ALI_MUH_TANAFISI --> COL_IBN_MAJAH
    NAR_AMASH --> NAR_ABDULLAH_NUMAYR
    NAR_AMASH --> NAR_ABU_AHWAS_SALLAM
    NAR_AMASH --> |3 routes| NAR_ABU_MUAWIYAH
    NAR_AMASH --> NAR_HAFS_GHIYATH
    NAR_AMASH --> NAR_IBN_FUDAYL
    NAR_AMASH --> NAR_ISA_YUNUS
    NAR_AMASH --> NAR_JARIR_ABD_HAMID
    NAR_AMASH --> NAR_MUH_UBAYD_TANAFISI
    NAR_AMASH --> |5 routes| NAR_SHUBAH
    NAR_AMASH --> NAR_SUFYAN_THAWRI
    NAR_AMASH --> NAR_WAKI_JARRAH
    NAR_AMASH --> |2 routes| NAR_YAHYA_QATTAN
    NAR_BISHR_MUSA --> COL_IBN_SAWWAF
    NAR_BUNDAR --> COL_TIRMIDHI
    NAR_FITR_KHALIFAH --> NAR_KHALLAD_YAHYA
    NAR_HAFS_GHIYATH --> NAR_UMAR_HAFS
    NAR_HAFS_UMAR_HAWDI --> COL_ABU_DAWUD
    NAR_HANNAD --> COL_TIRMIDHI
    NAR_HASAN_RABI --> COL_BUKHARI
    NAR_IBN_ABI_SHAYBAH --> |2 routes| COL_MUSLIM
    NAR_IBN_FUDAYL --> NAR_ALI_MUH_TANAFISI
    NAR_ISA_YUNUS --> NAR_ISHAQ_RAHUYAH
    NAR_ISHAQ_RAHUYAH --> COL_MUSLIM
    NAR_JARIR_ABD_HAMID --> NAR_UTHMAN_ABI_SHAYBAH
    NAR_KHALLAD_YAHYA --> NAR_BISHR_MUSA
    NAR_MUADH_MUADH --> NAR_UBAYDULLAH_MUADH
    NAR_MUH_KATHIR_ABDI --> COL_ABU_DAWUD
    NAR_MUH_NUMAYR --> COL_MUSLIM
    NAR_MUH_UBAYD_TANAFISI --> NAR_HUMAYDI
    NAR_SALAMAH_KUHAYL --> NAR_FITR_KHALIFAH
    NAR_SHUBAH --> COL_TAYALISI
    NAR_SHUBAH --> NAR_ABU_WALID
    NAR_SHUBAH --> NAR_ADAM_IYAS
    NAR_SHUBAH --> NAR_HAFS_UMAR_HAWDI
    NAR_SHUBAH --> NAR_MUADH_MUADH
    NAR_SUFYAN_THAWRI --> NAR_MUH_KATHIR_ABDI
    NAR_UBAYDULLAH_MUADH --> COL_MUSLIM
    NAR_UMAR_HAFS --> COL_BUKHARI
    NAR_UTHMAN_ABI_SHAYBAH --> COL_MUSLIM
    NAR_WAKI_JARRAH --> NAR_IBN_ABI_SHAYBAH
    NAR_YAHYA_QATTAN --> COL_AHMAD
    NAR_YAHYA_QATTAN --> NAR_BUNDAR
    NAR_ZAYD_WAHB --> |19 routes| NAR_AMASH
    NAR_ZAYD_WAHB --> NAR_SALAMAH_KUHAYL
    PROPHET --> |20 routes| COMP_IBN_MASUD
    style PROPHET fill:#1e3a8a,stroke:#1d4ed8,color:#ffffff
    style COMP_IBN_MASUD fill:#0f766e,stroke:#115e59,color:#ffffff
    style NAR_ZAYD_WAHB fill:#15803d,stroke:#f59e0b,color:#ffffff,stroke-width:4px
    style NAR_AMASH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_AHWAS_SALLAM fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HASAN_RABI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_BUKHARI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_HAFS_GHIYATH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UMAR_HAFS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_SHUBAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_ABU_WALID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ADAM_IYAS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ABDULLAH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_NUMAYR fill:#15803d,stroke:#166534,color:#ffffff
    style COL_MUSLIM fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_ABU_MUAWIYAH fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_IBN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_WAKI_JARRAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_JARIR_ABD_HAMID fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UTHMAN_ABI_SHAYBAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISA_YUNUS fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_ISHAQ_RAHUYAH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUADH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_UBAYDULLAH_MUADH fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HAFS_UMAR_HAWDI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_ABU_DAWUD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SUFYAN_THAWRI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_MUH_KATHIR_ABDI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HANNAD fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TIRMIDHI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_YAHYA_QATTAN fill:#15803d,stroke:#fbbf24,color:#ffffff,stroke-width:3px
    style NAR_BUNDAR fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_IBN_FUDAYL fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_ALI_MUH_TANAFISI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_MAJAH fill:#334155,stroke:#1e293b,color:#ffffff
    style COL_AHMAD fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_MUH_UBAYD_TANAFISI fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_HUMAYDI fill:#15803d,stroke:#166534,color:#ffffff
    style COL_TAYALISI fill:#334155,stroke:#1e293b,color:#ffffff
    style NAR_SALAMAH_KUHAYL fill:#15803d,stroke:#166534,color:#ffffff
    style NAR_FITR_KHALIFAH fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_KHALLAD_YAHYA fill:#0369a1,stroke:#075985,color:#ffffff
    style NAR_BISHR_MUSA fill:#15803d,stroke:#166534,color:#ffffff
    style COL_IBN_SAWWAF fill:#334155,stroke:#1e293b,color:#ffffff
```

## Narrator Check (2026-12-22)

Narrator evidence pass (2026-12-22). The research step added sources only. The records were then updated as listed under `### Changes Made`. No chain, transmission term, slug, headline year or working grade changed.

| Book | Found | Searched, no entry | Unsure |
| :--- | ---: | ---: | ---: |
| Tahdhib al-Kamal (`3722`) | 15 | 1 | 0 |
| Mizan al-I'tidal (`1692`) | 9 | 8 | 0 |
| Taqrib al-Tahdhib (`8609`) | 0 | 1 | 0 |

Scope: 18 of the folio's 44 IDs lacked at least one of the three books, 34 pairs in all: 24 found, 10 searched and absent, 0 unsure. A second pass then read the open tags of the folio on their primary pages. Every quote in this section was checked by script against its cited page.

### New Defect Notes

None of these criticisms is aimed at this Hadith, except the general one on Zayd ibn Wahb, which al-Dhahabi answers by naming it.

- **`NAR_ZAYD_WAHB` (all routes):** Ya'qub al-Fasawi: «في حديثه خلل كثير» (Mizan 2/107, `1692/774`). His examples are reports from 'Umar, Hudhayfah and Abu Dharr, not this one. Al-Dhahabi rejects it, «ولم يصب الفسوي» (`1692/774`), and says such doubts would throw out «حديثه الثابت عن ابن مسعود، حديث الصادق المصدوق» (`1692/774`). Ibn Khirash: «وروايته عن أبي ذر صحيحة» (10/113, `3722/4886`).
- **`NAR_FITR_KHALIFAH` (R20), the critics disagree:** Ibn Ma'in: «ثقة شيعي» (Mizan 3/364, `1692/1715`). Ahmad: «ثقة صالح الحديث، حديثه حديث رجل كيس إلا أنه يتشيع» (3/364, `1692/1715`). Al-Nasa'i: «ليس به بأس» (3/364, `1692/1715`), and once «ثقة حافظ كيس» (3/364, `1692/1715`). Against him, al-Daraqutni: «لا يحتج به» (3/363, `1692/1714`); al-Juzajani: «زائغ غير ثقة» (3/364, `1692/1715`); Ahmad ibn Yunus: «كنا نمر على فطر وهو مطروح لا نكتب عنه» (23/315, `3722/12203`). Abu Bakr ibn 'Ayyash gives doctrine as his only reason: «ما تركت الرواية عنه إلا لسوء مذهبه» (3/364, `1692/1715`). Al-Mizzi: «روى له البخاري مقرونا بغيره» (23/316, `3722/12204`). R20 is the only mapped route outside al-A'mash, so this matters for the second branch.
- **`NAR_KHALLAD_YAHYA` (R20):** Ibn Numayr: «صدوق إلا أن في حديثه غلطا قليلا» (8/361, `3722/4073`). Abu Hatim: «ليس بذاك المعروف، محله الصدق» (8/361, `3722/4073`). He is not alone from Fitr in giving the closing section to Ibn Mas'ud (critique 2), but the four periods of forty in R20 are not in the other reports of Fitr read here.
- **`NAR_IBN_FUDAYL` (R15):** Ibn Ma'in: «ثقة» (26/297, `3722/14046`). Abu Hatim: «شيخ» (26/297, `3722/14046`). On doctrine, Abu Dawud: «كان شيعيا محترقا» (26/297, `3722/14046`). R15 agrees with the other students of al-A'mash.
- **`NAR_MUH_UBAYD_TANAFISI` (R15 strand, R18):** Ahmad: «يخطئ ويصر» (Mizan 3/639, `1692/1990`); one manuscript reads «ويصيب» (`1692/1990`) according to the editor. Ibn Ma'in on him and his brothers: «كانوا ثقات، وأثبتهم يعلى بن عبيد» (26/56, `3722/13805`).
- **`NAR_UTHMAN_ABI_SHAYBAH` (R8):** Ahmad, on some of his reports, two of them from Jarir: «هذه أحاديث موضوعة، أو كأنها موضوعة» (19/483, `3722/10058`). This Hadith is not among them. Ibn Ma'in: «ثقة مأمون» (Mizan 3/37, `1692/1388`). Al-Dhahabi: «عثمان لا يحتاج إلى متابع» (3/37, `1692/1388`), though «وقد يغلط» (3/37, `1692/1388`).
- **`NAR_ABU_AHWAS_SALLAM` (R1):** Abu Hatim: «صدوق دون زائدة وزهير في الإتقان» (12/285, `3722/6059`), against Ibn Ma'in's «ثقة متقن» (12/284, `3722/6058`). Ahmad, on one Hadith from Simak: «كان أبو الأحوص يخطئ في هذا» (Mizan 2/177, `1692/844`).
- **`NAR_HAFS_UMAR_HAWDI` (R11):** Ahmad: «ثبت ثبت متقن لا يؤخذ عليه حرف واحد» (7/28, `3722/3251`). Abu Hatim says he took money: «وكان الحوضي يأخذ الدراهم» (7/29, `3722/3252`). This fits the Taqrib's remark on his taking a fee and is not a fault in memory.
- **`NAR_UMAR_HAFS` (R2):** Abu Hatim: «ثقة» (21/306, `3722/10954`). Ibn Hibban: «ربما أخطأ» (21/306, `3722/10954`).
- **`NAR_ABU_WALID` (R3):** Abu Hatim on his hearing from Hammad ibn Salamah: «سماعه من حماد بن سلمة فيه شيء» (30/231, `3722/16298`). R3 is from Shu'bah.
- **`NAR_ADAM_IYAS` (R4):** Ibn Ma'in: «ثقة، ربما حدث عن قوم ضعفي» (2/304, `3722/786`), printed so. R4 is from Shu'bah, and Ahmad says «كان مكينا عند شعبة» (2/304, `3722/786`).
- **`NAR_ABU_MUAWIYAH` (R6, R13, R16), tadlis:** Ya'qub ibn Shaybah: «كان من الثقات وربما دلس» (25/132, `3722/13226`). In R6 and R16 he says (حدثنا) from al-A'mash; R13 has (عن).

### Changes Made

Made in `narrators-registry.json` and this folio's JSON.

- **Death years, alternatives added (headline years stay):**
  - `NAR_ZAYD_WAHB`: 83, beside 96.
  - `NAR_HAFS_GHIYATH`: 196, beside 194 and 195.
  - `NAR_ADAM_IYAS`: 220, beside 221, now disputed. Ya'qub ibn Sufyan and al-Hadrami: «إنه مات سنة عشرين ومئتين» (2/306, `3722/788`). Abu Zur'ah al-Dimashqi: «مات سنة إحدى وعشرين ومئتين» (2/307, `3722/789`).
  - `NAR_WAKI_JARRAH`: 198, beside 196 and 197.
  - `NAR_ISHAQ_RAHUYAH`: 237, beside 238, now disputed.
  - `NAR_IBN_FUDAYL`: 194, beside 195, now disputed. Ibn Sa'd and Abu Dawud: «توفي سنة أربع وتسعين ومئة» (26/298, `3722/14047`).
  - `NAR_MUH_UBAYD_TANAFISI`: 203 and 205, beside 204, now disputed. Khalifah and al-Hadrami: «مات سنة خمس ومئتين» (26/59, `3722/13808`). Ibn Qani': «سنة خمس ومئتين، ويقال: سنة ثلاث» (26/59, `3722/13808`).
  - `NAR_KHALLAD_YAHYA`: 212 and 220, beside 213 and 217. Al-Dhahabi: «مات سنة عشرين ومائتين، وقيل: سنة سبع عشرة ومائتين، وقيل: سنة اثنتى عشرة» (Mizan 1/657, `1692/657`). Al-Bukhari's own word is about 213: «قريبا من سنة ثلاث عشرة ومئتين» (8/362, `3722/4074`).
  - `NAR_FITR_KHALIFAH`: 153, 155 and 156 as named reports; the field stays after 150. Al-Dhahabi: «قال غير واحد: مات فطر بن خليفة سنة ثلاث وخمسين ومائة. وقيل: مات سنة خمس وخمسين» (Siyar 7/32, `10906/4696`). Al-Hadrami: «مات سنة خمس، ويقال: سنة ست وخمسين ومئة» (23/315, `3722/12203`).
  - `COL_TAYALISI`: 203, beside 204, now disputed.
- **References and critics:** Tahdhib al-Kamal and Mizan references of the 18 narrators where an entry exists, and short verdicts for 15 of them. `NAR_ZAYD_WAHB`, `NAR_UTHMAN_ABI_SHAYBAH`, `NAR_MUH_UBAYD_TANAFISI` and `NAR_FITR_KHALIFAH` now show the disagreement of the critics.
- **Folio JSON, narrators:** death notes aligned with the registry; `NAR_ABU_MUAWIYAH` now has the tadlis flag and the note on his sight loss, which is not a defect; notes of Ibn Rahuyah, Fitr, 'Uthman ibn Abi Shaybah and Muhammad ibn 'Ubayd.
- **Folio JSON, text:** the notes of R1, R7, R9, R12, R18 and R20; the hidden defects on merging and on the order of the writing; the remark that Zayd is the only Successor, now limited to this sample; three census entries; the account of the Common Link and of the script's figures.

### Open Tags Settled

Tags that stand in `01` and `02` on these points are superseded by this list.

- **R1, Abu al-Ahwas is Sallam ibn Sulaym:** al-'Ayni names the narrators of this very chain: «الثاني: أبو الأحوص سلام بالتشديد ابن سليم الحنفي» (15/130, `5756/4458`). Al-Mizzi has him under al-A'mash, «وأبو الأحوص سلام بن سليم (خ م ت س)» (12/81, `3722/5855`), and under al-Hasan ibn al-Rabi', «وأبي الأحوص سلام بن سليم الحنفي (خ م ت س)» (6/149, `3722/2814`).
- **R9, Ishaq ibn Ibrahim is Ibn Rahuyah:** «وعيسى بن يونس (خ م د س)» (2/374, `3722/856`) among his teachers, and «وإسحاق بن راهويه (خ م د س)» (23/65, `3722/11953`) among 'Isa's students, both with Muslim's mark.
- **R12, Sufyan is al-Thawri:** al-'Abdi's teachers include «وسفيان الثوري (خ د)، وأخيه سليمان بن كثير (ع)، وشعبة بن الحجاج (خ م)» (26/335, `3722/14084`), with no Ibn 'Uyaynah; and «ومحمد بن كثير العبدي (خ د)» (11/163, `3722/5484`) is among al-Thawri's students.
- **R17, Yahya is al-Qattan:** «ويحيى بن سعيد القطان (م دس)» (1/440, `3722/399`) among Ahmad's teachers, and «وأحمد بن حنبل (م د س)» (31/332, `3722/16881`) among his students. See the caution below.
- **R18, the link to al-Humaydi:** «ومحمد بن عبيد الطنافسي» (14/513, `3722/7442`) among al-Humaydi's teachers, and (ثنا) in the Musnad.
- **R18, the repeated case:** the page (1/221, `8493/135`) has no footnote. Two other reports of the same Muhammad ibn 'Ubayd, joined with others, have both cases: Abu 'Awanah #11559, «والذي لا إله غيره إن أحدكم ليعمل بعمل أهل النار» (20/190, `18144/13426`), and al-Mizzi's own chain, «وإن أحدكم ليعمل بعمل أهل النار حتى ما يكون بينه وبينها غير ذراع، فيختم له بعمل أهل الجنة فيدخلها» (10/114, `3722/4887`). This suggests that the omission is not from him; it does not prove it.
- **R20, Fitr from Salamah (marked `suspect`):** al-Mizzi affirms the link for this very Hadith via Yazid ibn Harun: «فرواه عن علي بن حجر، عن يزيد بن هارون، عن فطر بن خليفة، عنه» (10/115, `3722/4888`). Although R20 (`29898/47`) and al-Tahawi #3867 (`22547/3872`) print «ثنا سلمة بن كهيل», Yahya ibn Sa'id al-Qattan warns on *Siyar* 7/32 (`10906:4696`) that Fitr habitually said `حدثنا` without hearing (`كانت منه سجية`; `لا`), and neither man appears in the other's *Tahdhib al-Kamal* lists (`3722:12200` to `12201`, `5635` to `5636`). Combined with Fitr's contested standing, Khallad ibn Yahya's minor error, and R20's printed `4x40` (160 day) anomaly, R20 is marked `suspect` (not `rejected`).
- **R20, al-Nasa'i #11182:** read directly (10/130, `8361/15323`). It ends at «وشقيا أم سعيدا» (10/130, `8361/15323`), so it gives no evidence on the closing section.
- **Layer of `NAR_MUH_UBAYD_TANAFISI`:** Ibn Hajar's own text has «من الحادية عشرة» (1/495, `8609/421`), and the editors of the Tahrir correct it: «والأقرب إلى الصواب أن يكون من الطبقة التاسعة، فإنه من شيوخ أحمد» (3/286, `127715/1160`). His brother Ya'la is «من كبار التاسعة» (1/609, `8609/535`). The layer field stays blank.
- **Al-A'mash from Zayd:** «إذا حدثك زيد بن وهب عن أحد، فكأنك سمعته من الذي حدثك عنه» (10/113, `3722/4886`). Al-Mizzi on this Hadith: «هذا حديث صحيح، متفق على صحته، من حديث الأعمش، عن زيد بن وهب» (10/115, `3722/4888`).
- **Census:** Abu Hurayrah, Ibn 'Umar and 'A'ishah were read on primary pages; see Companion Census Evidence.
- **Merging and order of the writing:** Ibn Rajab, al-Tahawi and Ibn Hajar were read on primary pages; see critiques 2, 3 and 5.

### Considered and Left Unchanged

- **`NAR_ZAYD_WAHB`, headline 96:** Ibn Sa'd: «توفي في ولاية الحجاج بعد الجماجم» (10/113, `3722/4886`). Al-Dhahabi: «في حدود سنة ثلاث وثمانين» (Siyar 4/196, `10906/3349`), but «مات قبل سنة تسعين أو بعدها» (Mizan 2/107, `1692/774`). In al-Mizzi 96 comes only from Ibn Manjuwayh, a late writer: «مات سنة ست وتسعين» (10/113, `3722/4886`). The earlier date looks stronger, but 96 is in the slug and in the Taqrib as a second report. It stays disputed, for Q to decide.
- **`NAR_ADAM_IYAS`, 221 against 220:** al-Mizzi puts 220 first, with three early authorities. 221 stays as the Taqrib's year.
- **Common Link:** al-A'mash stays, although the script names Zayd; see the metrics section.
- **R17, Yahya:** Yahya ibn Sa'id al-Umawi is also a student of al-A'mash and a shaykh of Ahmad, so the lists alone do not exclude him. Al-Qattan rests on usage and on the Risalah editors: «يحيى: هو القطان» (7/169, `25794/3083`).
- **R18, the slip:** likely but unproved. No manuscript, no other edition and no quotation of al-Humaydi's wording was seen.
- **R18, one direction only:** al-Humaydi is not in Muhammad ibn 'Ubayd's student list (`3722/13804` to `13805`).
- **R20, Fitr and Salamah:** neither is in the other's list (`3722/12200` to `12201`, `3722/5635` to `5636`). The link rests on the evidence above.
- **`NAR_ISHAQ_RAHUYAH`, late change:** Abu Dawud: «إسحاق بن راهويه تغير قبل أن يموت بخمسة أشهر، وسمعت منه في تلك الأيام، فرميت به» (2/387, `3722/869`). The flag stays no, as in Folios 06, 07 and 09.
- **Second hand, in the editor's footnotes of Tahdhib al-Kamal only, so not entered in the registry:** Ibn Ma'in on 'Ubaydullah ibn Mu'adh and two others, «ليسوا أصحاب حديث ليسوا بشيء» (19/160, `3722/9735`); Ibn Hibban's 235 for 'Ali al-Tanafisi (21/122, `3722/10770`), already an alternative in the registry; Ibn Hibban's 195 or 196 for Mu'adh ibn Mu'adh (28/137, `3722/15113`); Ahmad's answer that Abu al-Walid was not firm, with «ولكنه في حديث شعبة متقن» (30/232, `3722/16299`); Ibn Ma'in's weakening of a report of Ibn Fudayl from al-A'mash from Abu Salih (26/297, `3722/14046`), which is another Hadith.
- **`NAR_HASAN_RABI`:** no entry in the Mizan. Al-Dhahabi names him under al-Fadl ibn Muhalhil for one rejected report: «وحدث عنه الحسن بن الربيع البجلي حديثا فيه نكرة» (3/360, `1692/1711`). It is not this Hadith.
- **`NAR_ABU_AHWAS_SALLAM`, death:** al-Dhahabi: «توفى هو ومالك وحماد بن زيد في عام» (Mizan 2/176, `1692/843`), which is 179. The editor's footnote «يعني في سنة تسع وتسعين ومائة» (2/176, `1692/843`) is a slip.
- **Waki' on days or nights:** Ibn Hajar's sentence disagrees with Muslim's text; the folio follows Muslim (critique 5).
- **Ibn Hibban #6178:** not counted for Ibn 'Umar, since the Taqasim edition reads «أن عبد الله بن عمرو قال» (5/8, `537/4238`).
- **'Amr ibn 'Ubayd's rejection of this Hadith:** Mu'adh ibn Mu'adh and his son 'Ubaydullah (R10) relate it, «عبيد الله بن معاذ، عن أبيه - أنه سمع عمرو بن عبيد يقول - وذكر حديث الصادق المصدوق» (Mizan 3/278, `1692/1629`). It is a doctrinal refusal, not a criticism of the chain.
- **Not seen:** al-Khatib's own page on the separated wording, and the chains of the other Successors from Ibn Mas'ud (Fath al-Bari 11/478, `1673/6850`) [Needs Primary Verification].
- **More Companions in Ibn Hajar:** he names further Companions on this topic, among them Sahl ibn Sa'd, Abu Dharr, Malik ibn al-Huwayrith and Jabir (11/478 to 11/479, `1673/6850` to `6851`). They were not checked, and the census count was not changed [Needs Primary Verification].

### Critics' Verdicts for Reused Narrators

The script wrote the verdicts of all 18 narrators into `02`, so they are not repeated here. These are the death reports read for narrators whose Tahdhib al-Kamal entry was already recorded.

- **`NAR_AMASH`:** Abu 'Awanah and 'Abd Allah ibn Dawud: «مات سنة سبع وأربعين ومئة» (12/90, `3722/5864`). Waki', Abu Nu'aym, Ibn Numayr, al-'Ijli and others: «مات سنة ثمان وأربعين ومئة» (12/90, `3722/5864`).
- **`NAR_HAFS_GHIYATH`:** Ibn Numayr, al-Ashajj, Khalifah and al-'Utaridi: «إنه مات سنة أربع وتسعين ومئة» (7/69, `3722/3292`). 'Amr ibn 'Ali and Ibn al-Muthanna: «مات سنة ست وتسعين ومئة» (7/69, `3722/3292`).
- **`NAR_ABU_MUAWIYAH`:** Ibn Numayr: «مات سنة أربع وتسعين ومئة» (25/133, `3722/13227`). Ibn al-Madini and others: «مات سنة خمس وتسعين ومئة» (25/133, `3722/13227`).
- **`NAR_WAKI_JARRAH`:** Ibn al-Madini, Ibn Sa'd, Ibn Numayr and others: «مات سنه سبع وتسعين ومئة» (30/484, `3722/16551`). Ibn al-Muthanna: «مات سنة ثمان وتسعين ومئة بفيد في طريق مكة» (30/484, `3722/16551`).
- **`NAR_JARIR_ABD_HAMID`:** 188 is agreed; his age is not. Yusuf ibn Musa: «وتوفي وهو ابن ثمان وسبعين سنة، إلى التسع والسبعين» (4/551, `3722/2065`), and elsewhere «توفي وهو ابن سبع وسبعين سنة» (4/544, `3722/2058`).
- **`NAR_ISA_YUNUS`:** al-Hadrami, Abu Dawud and Ibn Zabr: «مات سنة ثمان وثمانين ومئة» (23/75, `3722/11963`). Abu 'Ubayd, Khalifah and Ibn Sa'd: «مات سنة إحدى وتسعين ومئة» (23/75, `3722/11963`). Ibn 'Ufayr: «توفي سنة إحدى وثمانين ومئة» (23/74, `3722/11962`).
- **`NAR_ISHAQ_RAHUYAH`:** Abu Dawud: «ومات سنة سبع أو ثمان وثلاثين ومئتين» (2/387, `3722/869`).
- **`NAR_HUMAYDI`:** Ibn Sa'd: «مات بمكة سنة تسع عشرة ومئتين» (14/515, `3722/7444`). Unnamed: «مات سنة عشرين ومئتين» (14/515, `3722/7444`).
- **`COL_TAYALISI`:** Ibn Sa'd: «توفي بالبصرة سنة ثلاث ومئتين» (11/408, `3722/5729`). 'Amr ibn 'Ali: «مات سنة أربع ومئتين» (11/408, `3722/5729`).
- **`NAR_SALAMAH_KUHAYL`** (one of the 18, for the Mizan only): his son Yahya: «ومات يوم عاشوراء سنة إحدى وعشرين ومئة» (11/317, `3722/5638`).

## One Archive for All Hadiths (2026-12-23)
This folio was joined with the other eleven. The narrator copies in its JSON now agree with the registry; its own notes were kept. Every decision, with quotes and pages: `research/narrators/combine-log-2026-12.md`.
- **Changed grades, main death years and flags:** none.
- **Changed only in form** (fuller lineage, other reported years, wording of the verdict): 3 narrators.
- **Wording figures, method repeated with the same result:** `0.54` and `0.507` on the twelve texts through al-A'mash, grouped by his students, with the earlier word splitting of the analyzer. Without Arabic punctuation they are 0.630 and 0.598. The published figures were not changed.
