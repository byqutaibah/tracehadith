export type RoadmapStatus = 'live' | 'in_progress' | 'planned' | 'future';

export interface RoadmapStatusMeta {
  status: RoadmapStatus;
  symbol: string;
  label_en: string;
  label_ar: string;
  token: string;
}

export const ROADMAP_STATUS_META: Record<RoadmapStatus, RoadmapStatusMeta> = {
  live: {
    status: 'live',
    symbol: '●',
    label_en: 'Live Now',
    label_ar: 'متاح الآن',
    token: '--status-live',
  },
  in_progress: {
    status: 'in_progress',
    symbol: '◐',
    label_en: 'In Progress',
    label_ar: 'قيد العمل',
    token: '--status-in-progress',
  },
  planned: {
    status: 'planned',
    symbol: '○',
    label_en: 'Planned',
    label_ar: 'مخطط له',
    token: '--status-planned',
  },
  future: {
    status: 'future',
    symbol: '◇',
    label_en: 'Future Vision',
    label_ar: 'رؤية مستقبلية',
    token: '--status-future',
  },
};

export const ROADMAP_STATUS_ORDER: readonly RoadmapStatus[] = [
  'live',
  'in_progress',
  'planned',
  'future',
] as const;

export interface RoadmapItem {
  id: string;
  status: RoadmapStatus;
  title_en: string;
  title_ar: string;
  detail_en: string;
  detail_ar: string;
  href_en?: string;
  href_ar?: string;
  link_label_en?: string;
  link_label_ar?: string;
}

export const ROADMAP_ITEMS: readonly RoadmapItem[] = [
  {
    id: 'folio-01',
    status: 'live',
    title_en: 'Folio 01: Whoever deliberately lies upon me',
    title_ar: 'الدراسة 01: من كذب علي متعمدا فليتبوأ مقعده من النار',
    detail_en:
      'Foundational mass-transmitted Hadith study with 75 traced routes (72 standalone valid, 1 needs verification, 2 rejected) across 25 Companions (22 counted) and 9 collections, dual-lens analysis, and transparent scope labeling.',
    detail_ar:
      'الدراسة التأسيسية للحديث المتواتر عبر 75 طريقا (72 صالحة للاحتجاج، 1 قيد التحقيق، 2 ساقطان) عن 25 صحابيا (22 معتبرون) في 9 مصنفات أصلية مع التحليل المزدوج وبيان حدود العينة بصراحة.',
    href_en: '/hadith/man-kadhaba-alayya/',
    href_ar: '/ar/hadith/man-kadhaba-alayya/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-02',
    status: 'live',
    title_en: 'Folio 02: Actions are only by intentions (40 Nawawi #1)',
    title_ar: 'الدراسة 02: إنما الأعمال بالنيات (الأربعون النووية #1)',
    detail_en:
      'Opening Hadith of the 40 Nawawi collection with 18 verified primary routes across 10 collections and 8 independent student branches from Yahya ibn Sa\'id al-Ansari.',
    detail_ar:
      'مفتتح الأربعين النووية عبر 18 طريقا موثقا في 10 مصنفات أصلية و8 فروع مستقلة عن يحيى بن سعيد الأنصاري.',
    href_en: '/hadith/innama-al-amal-bi-l-niyyat/',
    href_ar: '/ar/hadith/innama-al-amal-bi-l-niyyat/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-03',
    status: 'live',
    title_en: 'Folio 03: The Hadith of Jibril (40 Nawawi #2)',
    title_ar: 'الدراسة 03: حديث جبريل (الأربعون النووية #2)',
    detail_en:
      'Second Hadith of the 40 Nawawi collection covering Islam, Iman, Ihsan, and the signs of the Hour across 20 verified primary routes, 10 collections, and 3 authentic Companions.',
    detail_ar:
      'الحديث الثاني من الأربعين النووية في بيان الإسلام والإيمان والإحسان وأشراط الساعة عبر 20 طريقا موثقا في 10 مصنفات أصلية و3 صحابة.',
    href_en: '/hadith/hadith-jibril/',
    href_ar: '/ar/hadith/hadith-jibril/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-04',
    status: 'live',
    title_en: 'Folio 04: Islam is built upon five (40 Nawawi #3)',
    title_ar: 'الدراسة 04: بني الإسلام على خمس (الأربعون النووية #3)',
    detail_en:
      'Third Hadith of the 40 Nawawi collection mapping 10 primary routes across 5 collections and 4 independent Successor branches from Ibn \'Umar, with Hanzalah ibn Abi Sufyan as the main Partial Common Link.',
    detail_ar:
      'الحديث الثالث من الأربعين النووية عبر 10 طرق أصلية في 5 مصنفات و4 فروع تابعية مستقلة عن ابن عمر، مع مدار فرعي عند حنظلة بن أبي سفيان.',
    href_en: '/hadith/buniya-al-islam-ala-khams/',
    href_ar: '/ar/hadith/buniya-al-islam-ala-khams/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-05',
    status: 'live',
    title_en: 'Folio 05: The stages of creation and the written decree (40 Nawawi #4)',
    title_ar: 'الدراسة 05: إن أحدكم يجمع خلقه في بطن أمه (الأربعون النووية #4)',
    detail_en:
      'Fourth Hadith of the 40 Nawawi collection mapping 20 primary routes across 9 collections from Ibn Mas\'ud, with al-A\'mash as Common Link and a second Successor branch through Salamah ibn Kuhayl.',
    detail_ar:
      'الحديث الرابع من الأربعين النووية عبر 20 طريقا أصليا في 9 مصنفات عن ابن مسعود، مداره الأعمش، مع فرع ثان عن زيد بن وهب من طريق سلمة بن كهيل.',
    href_en: '/hadith/inna-ahadakum-yujmau-khalquhu/',
    href_ar: '/ar/hadith/inna-ahadakum-yujmau-khalquhu/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-06',
    status: 'live',
    title_en: 'Folio 06: Whoever introduces into our matter what is not of it (40 Nawawi #5)',
    title_ar: 'الدراسة 06: من أحدث في أمرنا هذا ما ليس منه فهو رد (الأربعون النووية #5)',
    detail_en:
      'Fifth Hadith of the 40 Nawawi collection mapping 18 primary routes across 7 collections from \'A\'ishah, with Sa\'d ibn Ibrahim as Common Link and its two wordings tracking his two students.',
    detail_ar:
      'الحديث الخامس من الأربعين النووية عبر 18 طريقا أصليا في 7 مصنفات عن عائشة، مداره سعد بن إبراهيم، ولفظاه يتبعان تلميذيه.',
    href_en: '/hadith/man-ahdatha-fi-amrina/',
    href_ar: '/ar/hadith/man-ahdatha-fi-amrina/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-07',
    status: 'live',
    title_en: 'Folio 07: The lawful is clear and the unlawful is clear (40 Nawawi #6)',
    title_ar: 'الدراسة 07: إن الحلال بين وإن الحرام بين (الأربعون النووية #6)',
    detail_en:
      'Sixth Hadith of the 40 Nawawi collection mapping 27 primary routes across 9 collections from al-Nu\'man ibn Bashir (20 standalone valid, 4 corroborative only, 3 needing verification).',
    detail_ar:
      'الحديث السادس من الأربعين النووية عبر 27 طريقا أصليا في 9 مصنفات عن النعمان بن بشير (20 صالحة للاحتجاج، 4 للاعتبار، 3 قيد التحقق).',
    href_en: '/hadith/inna-al-halal-bayyin/',
    href_ar: '/ar/hadith/inna-al-halal-bayyin/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-08',
    status: 'live',
    title_en: 'Folio 08: Religion is sincere goodwill (40 Nawawi #7)',
    title_ar: 'الدراسة 08: الدين النصيحة (الأربعون النووية #7)',
    detail_en:
      'Seventh Hadith of the 40 Nawawi collection mapping 24 primary routes across 9 collections (16 standalone valid, 4 corroborative only, 2 needing verification, 2 rejected).',
    detail_ar:
      'الحديث السابع من الأربعين النووية عبر 24 طريقا أصليا في 9 مصنفات (16 صالحة للاحتجاج، 4 للاعتبار، 2 قيد التحقيق، 2 ساقطان).',
    href_en: '/hadith/al-din-al-nasihah/',
    href_ar: '/ar/hadith/al-din-al-nasihah/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-09',
    status: 'live',
    title_en: 'Folio 09: I have been commanded to fight the people until they testify (40 Nawawi #8)',
    title_ar: 'الدراسة 09: أمرت أن أقاتل الناس حتى يشهدوا (الأربعون النووية #8)',
    detail_en:
      'Eighth Hadith of the 40 Nawawi collection mapping 27 primary routes across 9 collections (19 standalone valid, 7 corroborative only, 1 rejected).',
    detail_ar:
      'الحديث الثامن من الأربعين النووية عبر 27 طريقا أصليا في 9 مصنفات (19 صالحة للاحتجاج، 7 للاعتبار، 1 ساقط).',
    href_en: '/hadith/umirtu-an-uqatil-al-nas/',
    href_ar: '/ar/hadith/umirtu-an-uqatil-al-nas/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-10',
    status: 'live',
    title_en: 'Folio 10: What I have forbidden you, avoid (40 Nawawi #9)',
    title_ar: 'الدراسة 10: ما نهيتكم عنه فاجتنبوه (الأربعون النووية #9)',
    detail_en:
      'Ninth Hadith of the 40 Nawawi collection mapping 27 primary routes across 10 collections (19 standalone valid, 6 corroborative only, 2 needing verification). Published as unverified pending audit.',
    detail_ar:
      'الحديث التاسع من الأربعين النووية عبر 27 طريقا أصليا في 10 مصنفات (19 صالحة للاحتجاج، 6 للاعتبار، 2 قيد التحقق). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/ma-nahaytukum-anhu-fajtanibuhu/',
    href_ar: '/ar/hadith/ma-nahaytukum-anhu-fajtanibuhu/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-11',
    status: 'live',
    title_en: 'Folio 11: Allah is Good and accepts only what is good (40 Nawawi #10)',
    title_ar: 'الدراسة 11: إن الله طيب لا يقبل إلا طيبا (الأربعون النووية #10)',
    detail_en:
      'Tenth Hadith of the 40 Nawawi collection mapping 20 primary routes across 15 collections (18 standalone valid, 2 needing verification). Published as unverified pending audit.',
    detail_ar:
      'الحديث العاشر من الأربعين النووية عبر 20 طريقا أصليا في 15 مصنفا (18 صالحة للاحتجاج، 2 قيد التحقق). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/inna-allaha-tayyib/',
    href_ar: '/ar/hadith/inna-allaha-tayyib/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-12',
    status: 'live',
    title_en: 'Folio 12: Leave what makes you doubt for what does not make you doubt (40 Nawawi #11)',
    title_ar: 'الدراسة 12: دع ما يريبك إلى ما لا يريبك (الأربعون النووية #11)',
    detail_en:
      'Eleventh Hadith of the 40 Nawawi collection mapping 30 primary routes across 19 collections (11 standalone valid, 8 corroborative only, 1 needing verification, 10 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الحادي عشر من الأربعين النووية عبر 30 طريقا أصليا في 19 مصنفا (11 صالحة للاحتجاج، 8 للاعتبار، 1 قيد التحقيق، 10 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/da-ma-yaribuka/',
    href_ar: '/ar/hadith/da-ma-yaribuka/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-13',
    status: 'live',
    title_en: 'Folio 13: Part of a person\'s good Islam is leaving what does not concern him (40 Nawawi #12)',
    title_ar: 'الدراسة 13: من حسن إسلام المرء تركه ما لا يعنيه (الأربعون النووية #12)',
    detail_en:
      'Twelfth Hadith of the 40 Nawawi collection mapping 24 primary routes across 17 collections (9 corroborative only, 15 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الثاني عشر من الأربعين النووية عبر 24 طريقا أصليا في 17 مصنفا (9 للاعتبار، 15 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/min-husn-islam-al-mar/',
    href_ar: '/ar/hadith/min-husn-islam-al-mar/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-14',
    status: 'live',
    title_en: 'Folio 14: None of you believes until he loves for his brother what he loves for himself (40 Nawawi #13)',
    title_ar: 'الدراسة 14: لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه (الأربعون النووية #13)',
    detail_en:
      'Thirteenth Hadith of the 40 Nawawi collection mapping 37 primary routes across 16 collections (23 standalone valid, 12 corroborative only, 2 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الثالث عشر من الأربعين النووية عبر 37 طريقا أصليا في 16 مصنفا (23 صالحة للاحتجاج، 12 للاعتبار، 2 ساقطان). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/la-yuminu-hatta-yuhibba-li-akhihi/',
    href_ar: '/ar/hadith/la-yuminu-hatta-yuhibba-li-akhihi/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-15',
    status: 'live',
    title_en: 'Folio 15: The blood of a Muslim is not lawful except in one of three cases (40 Nawawi #14)',
    title_ar: 'الدراسة 15: لا يحل دم امرئ مسلم إلا بإحدى ثلاث (الأربعون النووية #14)',
    detail_en:
      'Fourteenth Hadith of the 40 Nawawi collection mapping 33 primary routes across 14 collections (20 standalone valid, 12 corroborative only, 1 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الرابع عشر من الأربعين النووية عبر 33 طريقا أصليا في 14 مصنفا (20 صالحة للاحتجاج، 12 للاعتبار، 1 ساقط). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/la-yahillu-dam-imri-muslim/',
    href_ar: '/ar/hadith/la-yahillu-dam-imri-muslim/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-16',
    status: 'live',
    title_en: 'Folio 16: Let him speak good or remain silent (40 Nawawi #15)',
    title_ar: 'الدراسة 16: من كان يؤمن بالله واليوم الآخر فليقل خيرا أو ليصمت (الأربعون النووية #15)',
    detail_en:
      'Fifteenth Hadith of the 40 Nawawi collection mapping 60 primary routes across 17 collections (41 standalone valid, 17 corroborative only, 1 needing verification, 1 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الخامس عشر من الأربعين النووية عبر 60 طريقا أصليا في 17 مصنفا (41 صالحة للاحتجاج، 17 للاعتبار، 1 قيد التحقيق، 1 ساقط). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/fal-yaqul-khayran-aw-li-yasmut/',
    href_ar: '/ar/hadith/fal-yaqul-khayran-aw-li-yasmut/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-17',
    status: 'live',
    title_en: 'Folio 17: Do not become angry (40 Nawawi #16)',
    title_ar: 'الدراسة 17: لا تغضب (الأربعون النووية #16)',
    detail_en:
      'Sixteenth Hadith of the 40 Nawawi collection mapping 44 primary routes across 14 collections (13 standalone valid, 30 corroborative only, 1 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث السادس عشر من الأربعين النووية عبر 44 طريقا أصليا في 14 مصنفا (13 صالحة للاحتجاج، 30 للاعتبار، 1 ساقط). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/la-taghdab/',
    href_ar: '/ar/hadith/la-taghdab/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-18',
    status: 'live',
    title_en: 'Folio 18: Allah has prescribed excellence in all things (40 Nawawi #17)',
    title_ar: 'الدراسة 18: إن الله كتب الإحسان على كل شيء (الأربعون النووية #17)',
    detail_en:
      'Seventeenth Hadith of the 40 Nawawi collection mapping 65 primary routes across 20 collections (47 standalone valid, 13 corroborative only, 5 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث السابع عشر من الأربعين النووية عبر 65 طريقا أصليا في 20 مصنفا (47 صالحة للاحتجاج، 13 للاعتبار، 5 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/inna-allah-kataba-al-ihsan/',
    href_ar: '/ar/hadith/inna-allah-kataba-al-ihsan/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-19',
    status: 'live',
    title_en: 'Folio 19: Fear Allah wherever you are (40 Nawawi #18)',
    title_ar: 'الدراسة 19: اتق الله حيثما كنت (الأربعون النووية #18)',
    detail_en:
      'Eighteenth Hadith of the 40 Nawawi collection mapping 60 primary routes across 22 collections (55 corroborative only, 5 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الثامن عشر من الأربعين النووية عبر 60 طريقا أصليا في 22 مصنفا (55 للاعتبار، 5 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/ittaqi-allaha-haythuma-kunta/',
    href_ar: '/ar/hadith/ittaqi-allaha-haythuma-kunta/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-20',
    status: 'live',
    title_en: 'Folio 20: Guard Allah and He will guard you (40 Nawawi #19)',
    title_ar: 'الدراسة 20: احفظ الله يحفظك (الأربعون النووية #19)',
    detail_en:
      'Nineteenth Hadith of the 40 Nawawi collection mapping 68 primary routes across 26 collections (7 standalone valid, 49 corroborative only, 12 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث التاسع عشر من الأربعين النووية عبر 68 طريقا أصليا في 26 مصنفا (7 صالحة للاحتجاج، 49 للاعتبار، 12 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/ihfaz-allaha-yahfazka/',
    href_ar: '/ar/hadith/ihfaz-allaha-yahfazka/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-21',
    status: 'live',
    title_en: 'Folio 21: If you feel no shame, do what you wish (40 Nawawi #20)',
    title_ar: 'الدراسة 21: إذا لم تستحي فاصنع ما شئت (الأربعون النووية #20)',
    detail_en:
      'Twentieth Hadith of the 40 Nawawi collection mapping 74 primary routes across 30 collections (28 standalone valid, 37 corroborative only, 9 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث العشرون من الأربعين النووية عبر 74 طريقا أصليا في 30 مصنفا (28 صالحة للاحتجاج، 37 للاعتبار، 9 ساقطة). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/idha-lam-tastahyi-fasna-ma-shita/',
    href_ar: '/ar/hadith/idha-lam-tastahyi-fasna-ma-shita/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'folio-22',
    status: 'live',
    title_en: 'Folio 22: Say: I believe in Allah, then stay upright (40 Nawawi #21)',
    title_ar: 'الدراسة 22: قل آمنت بالله ثم استقم (الأربعون النووية #21)',
    detail_en:
      'Twenty first Hadith of the 40 Nawawi collection mapping 90 primary routes across 42 collections (31 standalone valid, 57 corroborative only, 2 rejected). Published as unverified pending audit.',
    detail_ar:
      'الحديث الحادي والعشرون من الأربعين النووية عبر 90 طريقا أصليا في 42 مصنفا (31 صالحة للاحتجاج، 57 للاعتبار، 2 ساقطان). منشور بانتظار التدقيق المستقل.',
    href_en: '/hadith/qul-amantu-billahi-thumma-istaqim/',
    href_ar: '/ar/hadith/qul-amantu-billahi-thumma-istaqim/',
    link_label_en: 'Open folio',
    link_label_ar: 'تصفح الدراسة',
  },
  {
    id: 'chain-atlas-v2',
    status: 'live',
    title_en: 'Interactive Chain Diagram, Common Link focus & mobile stepper',
    title_ar: 'مخطط الأسانيد التفاعلي وتركيز مدار الحديث والمسار العمودي للجوال',
    detail_en:
      'Upgraded top-down transmission diagram centered on the Common Link (مدار الحديث), true effective zoom scale, keyboard navigation, and a pure-HTML vertical chain stepper on phones.',
    detail_ar:
      'مخطط أسانيد عمودي محدث يبدأ بتركيز مدار الحديث مع نسبة تكبير فعلية وتنقل بلوحة المفاتيح ومسار عمودي مقروء على الجوال دون احتباس التمرير.',
    href_en: '/hadith/man-kadhaba-alayya/#chain-atlas',
    href_ar: '/ar/hadith/man-kadhaba-alayya/#chain-atlas',
    link_label_en: 'Explore diagram',
    link_label_ar: 'استكشف المخطط',
  },
  {
    id: 'narrators-directory',
    status: 'live',
    title_en: 'Companions & Narrators (علم الرجال) Directory & 1,630 canonical profiles',
    title_ar: 'دليل الصحابة والرواة (علم الرجال) و1,630 ترجمة موحدة',
    detail_en:
      'Searchable bilingual directory covering 1,495 human Companions and narrators (plus 1 Prophet anchor and 134 compilers) across 22 published Hadiths (9 verified, 13 unverified pending audit) and 1,195 traced routes.',
    detail_ar:
      'دليل ثنائي اللغة قابل للبحث يضم 1,495 صحابيا وراويا (إضافة إلى الأصل النبوي و134 مصنفا) عبر 22 حديثا منشورا (9 مدققة، 13 بانتظار التدقيق) و1,195 طريقا متتبعا.',
    href_en: '/narrators/',
    href_ar: '/ar/narrators/',
    link_label_en: 'Browse directory',
    link_label_ar: 'تصفح الدليل',
  },
  {
    id: 'search-themes-rss',
    status: 'live',
    title_en: 'Language-scoped bilingual search, themes & RSS feed',
    title_ar: 'بحث ثنائي اللغة مفصول وسمات القراءة وخلاصة RSS',
    detail_en:
      'Instant client-side search with Arabic diacritics normalization, Parchment, Sepia, and Night reading themes, symmetric bilingual 404 handling, and an RSS feed for new folios.',
    detail_ar:
      'بحث فوري مفصول حسب اللغة مع تجريد التشكيل وتطبيع الهمزات، وثلاث سمات للقراءة (ورقي وعتيق وليلي)، وصفحة خطأ 404 متماثلة، وخلاصة RSS للمتابعة.',
    href_en: '/rss.xml',
    href_ar: '/rss.xml',
    link_label_en: 'View RSS feed',
    link_label_ar: 'افتح خلاصة RSS',
  },
  {
    id: 'flagship-trio',
    status: 'live',
    title_en: 'Flagship Trio complete: Folio 01 and 40 Nawawi #1 to #2',
    title_ar: 'اكتمال الدراسات التأسيسية الـ 3: الدراسة 01 والأربعون النووية #1 و#2',
    detail_en:
      'All three opening flagship folios are now live: Whoever deliberately lies upon me, Actions are only by intentions, and the Hadith of Jibril.',
    detail_ar:
      'أصبحت الدراسات التأسيسية الثلاث متاحة الآن: من كذب علي متعمدا، وإنما الأعمال بالنيات، وحديث جبريل عليه السلام.',
    href_en: '/hadith/hadith-jibril/',
    href_ar: '/ar/hadith/hadith-jibril/',
    link_label_en: 'Open Folio 03',
    link_label_ar: 'تصفح الدراسة 03',
  },
  {
    id: 'next-nawawi-22',
    status: 'in_progress',
    title_en: 'Next folio: 40 Nawawi #22 (if I pray the prescribed prayers and fast Ramadan)',
    title_ar: 'الدراسة التالية: الأربعون النووية #22 (أرأيت إذا صليت المكتوبات وصمت رمضان)',
    detail_en:
      'Continuing the 40 Nawawi corpus with the Hadith of Jabir on keeping to the obligations.',
    detail_ar:
      'استكمال متن الأربعين النووية بحديث جابر في أداء الفرائض.',
  },
  {
    id: 'primary-verification-batch',
    status: 'in_progress',
    title_en: 'Independent audit queue across 13 newly published folios and 1,630 canonical narrators',
    title_ar: 'قائمة التدقيق المستقل عبر 13 دراسة حديثة النشر و1,630 راويا موحدا',
    detail_en:
      '22 Hadiths are now published (9 verified, 13 unverified pending independent audit). Reviewing turath.io editions, Taqrib al-Tahdhib (تقريب التهذيب) entries, death years, and multi-imam quotes across Folios 10 to 22.',
    detail_ar:
      'تم نشر 22 حديثا الآن (9 مدققة، و13 بانتظار التدقيق المستقل). وتجري مراجعة طبعات تراث (turath.io) ومداخل تقريب التهذيب وتواريخ الوفيات وأقوال الأئمة عبر الدراسات من 10 إلى 22.',
  },
  {
    id: 'nawawi-40-corpus',
    status: 'planned',
    title_en: '40 Nawawi corpus compounding at 1 to 2 verified Hadiths per week',
    title_ar: 'متن الأربعين النووية بوتيرة هادئة (1 إلى 2 حديث موثق أسبوعيا)',
    detail_en:
      'Building a complete, thoroughly cited atlas of the 40 Nawawi collection at a sustainable verification pace with human sign-off on every folio.',
    detail_ar:
      'بناء أطلس كامل وموثق لمتن الأربعين النووية بوتيرة مستدامة تضمن المراجعة البشرية الدقيقة قبل نشر كل دراسة.',
  },
  {
    id: 'automated-import-pipeline',
    status: 'planned',
    title_en: 'Automated Hadith import validator',
    title_ar: 'أداة تحقق آلي لاستيراد بيانات الحديث إلى تتبع الحديث',
    detail_en:
      'Schema validation pipeline enforcing bilingual pairs, chronology checks, Western digits (0 to 9), and canonical narrator slug resolution before build.',
    detail_ar:
      'خط تحقق آلي يضمن تطابق الحقول الثنائية وسلامة التسلسل الزمني واستخدام الأرقام الغربية (0 إلى 9) وربط المعرفات الموحدة للرواة قبل البناء.',
  },
  {
    id: 'reader-suggestions',
    status: 'planned',
    title_en: 'Reader Hadith suggestions & calm upvoting',
    title_ar: 'اقتراحات القراء للأحاديث وتصويت هادئ للأولويات',
    detail_en:
      'Lightweight way for readers to suggest future Hadith studies and upvote shared interests, with no downvoting and no public comment walls.',
    detail_ar:
      'آلية بسيطة تتيح للقراء اقتراح الأحاديث المطلوبة وتأييد الأولويات المشتركة، دون تصويت سلبي أو جدران تعليقات مفتوحة.',
  },
  {
    id: 'umbrella-hub',
    status: 'future',
    title_en: 'Umbrella knowledge hub linking Tazkiyah Library & Trace Hadith',
    title_ar: 'بوابة معرفية جامعة تربط بهدوء بين مكتبة التزكية وتتبع الحديث',
    detail_en:
      'A calm shared index uniting classical heart-purification readings and Hadith chain studies while keeping both sites focused and independent.',
    detail_ar:
      'فهرس مشترك هادئ يجمع بين قراءات تزكية النفس ودراسات أسانيد الحديث مع بقاء كل موقع مستقلا ومركزا على مهمته.',
  },
  {
    id: 'printable-folios',
    status: 'future',
    title_en: 'Printable A4 & mobile archival folio sheets for offline study',
    title_ar: 'صحائف أرشيفية قابلة للطباعة (A4 والجوال) للمطالعة دون اتصال',
    detail_en:
      'Clean print-ready study sheets bundling text, chain summary, and attributed narrator verdicts for personal notes and study circles.',
    detail_ar:
      'صحائف دراسية نظيفة مهيأة للطباعة تجمع متن الحديث وخلاصة الإسناد وأقوال الأئمة للاستفادة الشخصية وحلقات العلم.',
  },
  {
    id: 'voluntary-support',
    status: 'future',
    title_en: 'Voluntary community support (الصدقة) covenant',
    title_ar: 'ميثاق الدعم المجتمعي الطوعي (الصدقة)',
    detail_en:
      'Optional future support path deferred until real organic readership exists. The site stays free forever with zero ads or paywalls.',
    detail_ar:
      'مسار دعم اختياري مؤجل حتى ينمو الجمهور العضوي الحقيقي، مع بقاء الموقع مجانيا دائما بلا إعلانات أو رسوم.',
    href_en: '/support/',
    href_ar: '/ar/support/',
    link_label_en: 'Read free-forever covenant',
    link_label_ar: 'اقرأ ميثاق الإتاحة المجانية الدائمة',
  },
];

const HOMEPAGE_PREVIEW_IDS = new Set([
  'next-nawawi-22',
  'primary-verification-batch',
  'nawawi-40-corpus',
  'reader-suggestions',
]);

export function getRoadmapByStatus(status: RoadmapStatus): RoadmapItem[] {
  return ROADMAP_ITEMS.filter((item) => item.status === status);
}

export function getHomepageRoadmapPreview(): RoadmapItem[] {
  return ROADMAP_ITEMS.filter((item) => HOMEPAGE_PREVIEW_IDS.has(item.id));
}

export interface NotBuildingItem {
  id: string;
  title_en: string;
  title_ar: string;
  detail_en: string;
  detail_ar: string;
}

export const NOT_BUILDING_ITEMS: readonly NotBuildingItem[] = [
  {
    id: 'no-ads-paywalls',
    title_en: 'Zero ads or paywalls',
    title_ar: 'بلا إعلانات أو حواجز مدفوعة',
    detail_en:
      'No banner ads, sponsored placements, or locked study tiers. Classical Hadith knowledge stays freely accessible.',
    detail_ar:
      'لا إعلانات ولا رعايات موجهة ولا اشتراكات تحجب العلم. تبقى دراسات الأسانيد متاحة للجميع مجانا.',
  },
  {
    id: 'no-fatwas-sectarianism',
    title_en: 'Zero Fatwas, sectarianism, or politics',
    title_ar: 'بلا فتاوى أو جدل طائفي أو سياسة',
    detail_en:
      'Trace Hadith is a calm archival study tool for chains and narrator records, not a Fatwa desk or debate forum.',
    detail_ar:
      'تتبع الحديث أداة أرشيفية هادئة لعرض الأسانيد وتراجم الرواة، وليس منصة للإفتاء أو السجال السياسي والطائفي.',
  },
  {
    id: 'no-downvoting-comments',
    title_en: 'Zero downvoting or public comment walls',
    title_ar: 'بلا تصويت سلبي أو جدران تعليقات مفتوحة',
    detail_en:
      'Corrections come directly by email with source citations so scholarly accuracy stays focused and respectful.',
    detail_ar:
      'تصل التصحيحات مباشرة عبر البريد الإلكتروني مرفقة بالمصادر لضمان الدقة العلمية والهدوء والاحترام.',
  },
  {
    id: 'no-tracking-popups',
    title_en: 'Zero tracking or popups',
    title_ar: 'بلا تتبع أو نوافذ منبثقة',
    detail_en:
      'No invasive analytics scripts, cookie walls, newsletter popups, or guilt banners interrupting reading.',
    detail_ar:
      'لا ملفات تتبع متطفلة ولا نوافذ منبثقة ولا لافتات إلحاح تقاطع القارئ أثناء الدراسة.',
  },
];
