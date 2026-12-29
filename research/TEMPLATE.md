# Trace Hadith Evidence Folder Schema (`research/hadiths/<slug>/`)

Every published Hadith folio must have a matching folder under `sites/tracehadith/research/hadiths/<slug>/` containing these 4 files. Follow the two-stage verification methodology (Stage 1 gathering, then Stage 2 determination): **never grade in Stage 1, and never publish without Stage 2.** Never guess or fabricate a Turath `page_id`, death year, grade, or quote; tag any gap explicitly as `[Needs Primary Verification]`.

## 1. `01-routes-evidence.md` (Stage 1: Primary-Source Gathering Checklist)
Use one heading per route matching `route_id` in `src/data/hadiths/<slug>.json`. Record raw primary evidence only (no grades, no `classical_route_status`, no `icma_route_role`).

```markdown
## R1: Sahih Muslim #8
- **Collection:** Sahih Muslim (Book 1, Hadith 8)
- **Turath Book ID:** `1727`
- **Page ID:** `<page_id>`
- **Turath URL:** https://app.turath.io/book/1727?page=<page_id>
- **Verbatim Arabic Chain:** ... (preserve combined chain marker `تحويل: ح` verbatim)
- **Verbatim Arabic Text (`متن`) or Excerpt:** ...
- **Text Completeness:** `full_text` | `text_stub` (tag shorthand texts like `نحوه.`, `بمعناه.`, `مثله.` as `text_stub`)
- **Transmission Terms (`صيغ الأداء`):** exact terms only (`حدثنا`, `أخبرنا`, `سمعت`, `أنبأنا`, `عن`, `أن`, `قال`, `ذكر`, `روى`, plus `تحويل: ح` if combined)
- **Edge-by-Edge Proof:**
  - `COMPILER` ← `NAR_A` (`حدثنا`): verified on page above.
  - `NAR_A` ← `NAR_B` (`عن`): ...
```

- **`[NO_MATCH]` handling (batch retrieval / phrase match):** treat as unverified; widen or correct the search phrase, confirm the exact `page_id` and Arabic spelling on Turath, or tag `[Needs Primary Verification]`. Never infer or paraphrase a missing quote.

## 2. `02-narrators-evidence.md` (Stage 1: Primary-Source Gathering Checklist)
Use one heading per narrator (excluding `PROPHET`) matching the canonical ID in `src/data/hadiths/<slug>.json` and `slug` in `src/data/narrators-registry.json`.

```markdown
## NAR_EXAMPLE (`example-narrator-d150`)
- **Name (AR / EN):** ...
- **Ibn Hajar 12-Tier Rating:** `<tier 1..12>` + verbatim Arabic label (*Taqrib al-Tahdhib*, `8609`)
- **Biographical Sources (`علم الرجال`):**
  - Tier 1 (`8609`, `3722`, `1692`): e.g. *Taqrib al-Tahdhib* (`book_id: 8609`, `page_id: <id>`): https://app.turath.io/book/8609?page=<id>
  - Tier 2 (`36357`, `10906`, `736`): fallback if absent or disputed in Tier 1
  - Tier 3 (`1893`, `12397`, `5816`): on demand only for late or missing transmitters
- **Verbatim Arabic Biographical Quote:** ...
- **Death Year Evidence:** ...
- **Concealed Transmission (`تدليس`):** *Tabaqat al-Mudallisin* (`طبقات المدلسين`) tier (`1` to `5`, or none) + explicit hearing confirmation on target routes
- **Memory Confusion (`اختلاط`):** none, or pre/post hearing note (whether student heard before or after confusion onset)
- **Sight Loss / Other Defect Notes:** ...
- **Teacher-Student Confirmation:** ...
```

- **Tier 1 → Tier 2 → Tier 3 Turath Rijal Ladder:** `8609,3722,1692` → `36357,10906,736` → `1893,12397,5816`.
  - **`36357` (*Lisan al-Mizan*):** covers critiqued narrators only; `NOT FOUND` never implies unknown (`مجهول`).
  - **`5816` (*al-Thiqat*, Ibn Hibban):** includes unknown narrators; a sole listing here never proves reliability (`توثيق`).
- **`[NO_MATCH]` handling (batch retrieval / phrase match):** widen or fix the search phrase, confirm `page_id`, or tag `[Needs Primary Verification]`.

## 3. `03-icma-and-notes.md` (Stage 2: Classical + ICMA Determination Playbook)
Keep classical rulings strictly separate from ICMA structural roles. Never use `"suspect"`.

### Companion Census Evidence
List mapped Companions plus why remaining reported Companions were excluded, weak, or deferred under the 5 Companion cap.

### Dual-Lens Route Classification
Assign both fields to every route (never synthesize unattested grades):
- **`classical_route_status`:** `standalone_valid` (`صالح للاحتجاج`) | `corroborative_only` (`صالح للاعتبار والمتابعة`) | `rejected` (`ساقط لا يُعتدّ به`) | `needs_verification` (`تحت التحقق`)
- **`icma_route_role`:** `independent_branch` | `single_strand` | `dive` | `text_stub` | `excluded_anachronism`

```markdown
| Route ID | Companion | `classical_route_status` | `icma_route_role` | Basis / Classical Source |
| :--- | :--- | :--- | :--- | :--- |
| `R1` | `COMP_A` | `standalone_valid` | `independent_branch` | e.g. Sahih Muslim #8 |
```

### 5-Condition Classical Check & Critic Conflicts
- Check all 5 conditions of authenticity (`صحة`): chain continuity (`اتصال السند`, noting al-Bukhari's proven meeting `ثبوت اللقاء` vs. Muslim's contemporaneity and possible meeting `المعاصرة وإمكان اللقاء`), uprightness (`عدالة`), precision (`ضبط`), freedom from anomaly (`شذوذ`), and freedom from hidden defect (`علة قادحة`).
- Resolve critic conflicts explicitly: detailed vs. vague criticism (`الجرح المفسر` vs. `الجرح المبهم`), strict vs. lenient critics, unknown narrator status (`مجهول العين` / `مجهول الحال`), and hidden defect checks (`وقف/رفع`, `إرسال/وصل`, `اضطراب`, `زيادة الثقة`). Cite primary scholar judgments for every overall grade.

### Spider, Dive & Multi-Companion Dispersion Audit
- Require genuine multi-student independent branching for any Common Link or Partial Common Link (excluding Companions and 1 student + 1 collector leaves).
- Flag spiders and dives explicitly; do not classify 3+ single strands as a Common Link or auto-declare 1st century dispersion for a spider cluster.
- When `common_link_id: null`, state **`No Single CL (Multi-Companion Dispersion)`** and summarize the independent Companion branches. State dating ceilings honestly.

### Wording Comparison & Script Notes
- Compare cleaned token overlap alongside stopword-stripped bigram and distinctive-phrase correlation (intra-branch vs. cross-branch).
- Skip `text_stub` routes (`نحوه.`, `بمعناه.`, `مثله.`) so shorthand stubs do not distort wording metrics. *(Note: automated chain analysis implements this updated metric.)*
- Log any Arabic normalization issues, variant wordings, or script notes.

## 4. `04-verification-log.md`
Track pipeline gates and independent verification audits chronologically:

```markdown
# Verification Log: `<slug>`

- **Stage 1 Gathering:** `PENDING` | `PASS`
- **Stage 2 Determination:** `PENDING` | `PASS`
- **Independent Verification** (target extraction → batch page retrieval → automated quote verification): `PENDING` | `PASS`

| Date | Auditor Session | Scope Checked | Discrepancies Found | Fixes Applied | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- |
| YYYY-MM-DD | `conv-id` or label | Stage 1 / Stage 2 / Layer 2 | None or list | None or list | `UNVERIFIED` / `PASS` / `NEEDS_FIX` |
```
