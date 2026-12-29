# Trace Hadith Primary-Source Research Archive (`sites/tracehadith/research/`)

Permanent evidence database backing every published Hadith folio in `sites/tracehadith/src/data/hadiths/` and every canonical narrator in `sites/tracehadith/src/data/narrators-registry.json`. Kept outside `public/` and `dist/` so raw verification dossiers stay version-controlled in the repository without being deployed publicly.

## Folder Layout
- `INDEX.md`: Master tracker of all folios, evidence status, and independent audit history.
- `TEMPLATE.md`: Exact schema required for the 4 files inside each `hadiths/<slug>/` folder.
- `narrators/sources-index.json`: Master map from canonical narrator ID/slug to verified Turath primary-source references (`book_id`, `page_id`, URL, verbatim Arabic snippet, and verification date) so shared narrators are verified once and cross-checked automatically (1,868 canonical narrators in `src/data/narrators-registry.json` and 2,005 index keys in `sources-index.json` as of 2026-12-29; 22 folios total: 8 verified, 14 unverified pending audit, 1,459 total routes; note Stage 1 `NAR_*`/`COMP_*` IDs map to Folio 01 `N_*`/`C_*`/`COL_*` IDs).
- `hadiths/<slug>/`:
  - `01-routes-evidence.md`: Per-route (`R1..RN`) primary-source Turath links, verbatim Arabic chains and matns, exact transmission terms, and edge-by-edge proof.
  - `02-narrators-evidence.md`: Per-narrator *Taqrib* (`8609`), *Tahdhib al-Kamal* (`3722`), and *Mizan* (`1692`) Turath references, verbatim Arabic Rijal quotes, death year evidence, and teacher-student links.
  - `03-icma-and-notes.md`: Companion census evidence (including excluded/weak Companions), Jaccard and Common Link metrics, and scholarly critiques.
  - `04-verification-log.md`: History of independent verification audits (`PASS`, `NEEDS_FIX`, or `UNVERIFIED`).

## Master Folio Archive Index

| Folio | Slug | Title | Status | Routes | Narrators (excl. Prophet) | Last Independent Audit | Folder |
| ---: | :--- | :--- | :--- | ---: | ---: | :--- | :--- |
| 01 | `man-kadhaba-alayya` | Whoever Deliberately Lies Upon Me | `PUBLISHED (Comprehensive + Extended, UNVERIFIED)` | 470 | 767 | `UNVERIFIED (2026-12-29 Extended Sweep; prior PASS 2026-12-26 on R1 to R214)` | `hadiths/man-kadhaba-alayya/` |
| 02 | `innama-al-amal-bi-l-niyyat` | Actions Are Only by Intentions | `PUBLISHED (Comprehensive)` | 167 | 322 | `PASS (2026-12-26 Layer 2 + Comprehensive)` | `hadiths/innama-al-amal-bi-l-niyyat/` |
| 03 | `hadith-jibril` | The Hadith of Jibril | `PUBLISHED` | 20 | 50 | `PASS (2026-12-24)` | `hadiths/hadith-jibril/` |
| 04 | `buniya-al-islam-ala-khams` | Islam Is Built Upon Five | `PUBLISHED (Comprehensive)` | 23 | 66 | `PASS (2026-12-25 Layer 2)` | `hadiths/buniya-al-islam-ala-khams/` |
| 05 | `inna-ahadakum-yujmau-khalquhu` | The Stages of Creation and the Written Decree | `PUBLISHED` | 20 | 43 | `PASS (2026-12-24)` | `hadiths/inna-ahadakum-yujmau-khalquhu/` |
| 06 | `man-ahdatha-fi-amrina` | Whoever Introduces Into Our Matter What Is Not of It | `PUBLISHED (Comprehensive)` | 49 | 104 | `PASS (2026-12-25 Layer 2)` | `hadiths/man-ahdatha-fi-amrina/` |
| 07 | `inna-al-halal-bayyin` | The Lawful Is Clear and the Unlawful Is Clear | `PUBLISHED` | 27 | 57 | `PASS (2026-12-24)` | `hadiths/inna-al-halal-bayyin/` |
| 08 | `al-din-al-nasihah` | Religion Is Sincere Goodwill | `PUBLISHED` | 24 | 55 | `PASS (2026-12-24)` | `hadiths/al-din-al-nasihah/` |
| 09 | `umirtu-an-uqatil-al-nas` | I Have Been Commanded to Fight the People Until They Testify | `PUBLISHED` | 27 | 89 | `PASS (2026-12-24)` | `hadiths/umirtu-an-uqatil-al-nas/` |
| 10 | `ma-nahaytukum-anhu-fajtanibuhu` | What I Have Forbidden You, Avoid | `PUBLISHED (UNVERIFIED)` | 27 | 92 | `UNVERIFIED` | `hadiths/ma-nahaytukum-anhu-fajtanibuhu/` |
| 11 | `inna-allaha-tayyib` | Allah Is Good and Accepts Only What Is Good | `PUBLISHED (UNVERIFIED)` | 20 | 48 | `UNVERIFIED` | `hadiths/inna-allaha-tayyib/` |
| 12 | `da-ma-yaribuka` | Leave What Makes You Doubt for What Does Not Make You Doubt | `PUBLISHED (UNVERIFIED)` | 30 | 114 | `UNVERIFIED` | `hadiths/da-ma-yaribuka/` |
| 13 | `min-husn-islam-al-mar` | Part of a Person's Good Islam Is Leaving What Does Not Concern Him | `PUBLISHED (UNVERIFIED)` | 24 | 102 | `UNVERIFIED` | `hadiths/min-husn-islam-al-mar/` |
| 14 | `la-yuminu-hatta-yuhibba-li-akhihi` | None of You Believes Until He Loves for His Brother What He Loves for Himself | `PUBLISHED (UNVERIFIED)` | 37 | 90 | `UNVERIFIED` | `hadiths/la-yuminu-hatta-yuhibba-li-akhihi/` |
| 15 | `la-yahillu-dam-imri-muslim` | The Blood of a Muslim Is Not Lawful Except in One of Three Cases | `PUBLISHED (UNVERIFIED)` | 33 | 89 | `UNVERIFIED` | `hadiths/la-yahillu-dam-imri-muslim/` |
| 16 | `fal-yaqul-khayran-aw-li-yasmut` | Let Him Speak Good or Remain Silent | `PUBLISHED (UNVERIFIED)` | 60 | 136 | `UNVERIFIED` | `hadiths/fal-yaqul-khayran-aw-li-yasmut/` |
| 17 | `la-taghdab` | Do Not Become Angry | `PUBLISHED (UNVERIFIED)` | 44 | 113 | `UNVERIFIED` | `hadiths/la-taghdab/` |
| 18 | `inna-allah-kataba-al-ihsan` | Allah Has Prescribed Excellence in All Things | `PUBLISHED (UNVERIFIED)` | 65 | 125 | `UNVERIFIED` | `hadiths/inna-allah-kataba-al-ihsan/` |
| 19 | `ittaqi-allaha-haythuma-kunta` | Fear Allah Wherever You Are | `PUBLISHED (UNVERIFIED)` | 60 | 152 | `UNVERIFIED` | `hadiths/ittaqi-allaha-haythuma-kunta/` |
| 20 | `ihfaz-allaha-yahfazka` | Guard Allah and He Will Guard You | `PUBLISHED (UNVERIFIED)` | 68 | 175 | `UNVERIFIED` | `hadiths/ihfaz-allaha-yahfazka/` |
| 21 | `idha-lam-tastahyi-fasna-ma-shita` | If You Feel No Shame, Do What You Wish | `PUBLISHED (UNVERIFIED)` | 74 | 175 | `UNVERIFIED` | `hadiths/idha-lam-tastahyi-fasna-ma-shita/` |
| 22 | `qul-amantu-billahi-thumma-istaqim` | Say: I Believe in Allah, Then Stay Upright | `PUBLISHED (UNVERIFIED)` | 90 | 205 | `UNVERIFIED` | `hadiths/qul-amantu-billahi-thumma-istaqim/` |
