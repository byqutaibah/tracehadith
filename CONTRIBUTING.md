# Contributing to Trace Hadith

Thank you for helping improve Trace Hadith, by Allah's help and for Allah's sake (بالله ولله).

## Core Contribution Boundary

- **Code, UI, accessibility, and scripts via Pull Requests.** Improvements to Astro components, styling, English and Arabic RTL layouts, search, scripts, tests, and documentation are welcome as Pull Requests.
- **Islamic text, Hadith chains, grading, and citations via Issues only.** Every scholarly or textual change must be checked directly against primary classical books before it enters `src/data/hadiths/`, `src/data/narrators-registry.json`, or `research/`. Direct Pull Requests that alter Hadith text, chains, grading, narrator rulings, translations, or citations will be closed with a polite invitation to open a Citation Correction Issue instead.

## Local Setup and Validation

Requirements: Node.js `22`.

```bash
npm ci
npm run build
```

When submitting UI, CSS, or template changes:

- Test both **English (LTR)** and **Arabic (RTL)** layouts.
- Confirm that text alignment, directional icons, borders, and spacing mirror cleanly in Arabic RTL mode.
- Keep commits focused and link your Pull Request to a relevant Issue when applicable.

## How to Submit a Citation or Data Correction

Open a **Citation or Hadith Data Correction** Issue (`citation-correction` template) and include:

1. The folio or narrator URL (or repository file path).
2. The exact text, chain link, date, grading, or claim to review.
3. Primary classical source book title, volume and page, printed edition, or direct `app.turath.io` link.
4. Your suggested correction and reasoning.

After a submitted correction is verified against primary classical sources:

- The affected JSON bundle and research dossier are updated.
- The folio's `updated_at` field is updated to the verification date.
- Accepted corrections are credited in the changelog at [https://tracehadith.com/changelog](https://tracehadith.com/changelog).

## Reporting Bugs or UI Issues

Open a **Bug or UI Issue** (`bug-or-ui` template) with the page URL, affected language (English, Arabic, or both), device and browser details, steps to reproduce, and any helpful screenshots or console errors.

Please keep all discussion respectful, calm, and evidence-based in accordance with [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).
