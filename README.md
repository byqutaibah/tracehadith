<p align="center">
  <img src="public/favicon.svg" width="84" alt="Trace Hadith Logo">
</p>

# Trace Hadith

![CI](https://github.com/byqutaibah/tracehadith/actions/workflows/ci.yml/badge.svg)

**Live site:** [https://tracehadith.com](https://tracehadith.com)

Trace Hadith is an open-source atlas of Hadith transmission chains (الإسناد) and narrator biographies (علم الرجال). It is built by Allah's help and for Allah's sake (بالله ولله) so readers, students, and researchers can inspect every chain, wording, and primary citation directly. The long-term goal is to catalog and map the Hadiths from the major classical collections (such as Sahih al-Bukhari, Sahih Muslim, and the Sunan) along with their narrators in this same structured, checkable format.

<!-- TRACKER-SUMMARY:START -->
<a href="TRACKER.md">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/stats-card-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset=".github/assets/stats-card-light.svg">
    <img alt="Trace Hadith Archive Progress" src=".github/assets/stats-card-light.svg" width="100%">
  </picture>
</a>

See the full per-Hadith status, expansion level, audit counts, growth chart, and daily log in **[TRACKER.md](TRACKER.md)**.
<!-- TRACKER-SUMMARY:END -->

## Mission and Framing

Trace Hadith is maintained by Q, a seeker of knowledge, not a scholar. Every factual claim, route, wording, and narrator verdict is linked directly to primary classical books (via `app.turath.io` and named printed editions) so you can verify it independently. Developer contributions and evidence-backed corrections are warmly welcome.

**Help Needed (Arabic Language and Terminology):** This project is actively looking for an Arabic language expert to help review and refine the Arabic terminology, texts, and explanations across the site. If you are strong in classical and modern Arabic and would like to help, please open an Issue.

The project remains free of ads, paywalls, and tracking scripts.

## Folder Map

| Path | Description |
| :--- | :--- |
| `src/data/hadiths/` | Structured bilingual Hadith folio JSON bundles used during the site build. |
| `src/data/narrators-registry.json` | Canonical narrator registry with primary biography citations, death dates, and scholarly verdicts. |
| `research/` | Primary-source evidence dossiers, route notes, narrator evidence, analytical notes, verification logs, and `INDEX.md`. |
| `scripts/generate_markdown.mjs` | Generates static Markdown mirrors alongside the HTML build output. |

## Local Setup and Build

Requirements: Node.js `22`.

```bash
npm ci
npm run build
```

Additional commands:

- `npm run dev` starts the local Astro dev server.
- `npm run preview` serves the built `dist/` site with Pagefind search enabled.

## License

- **Source code and content:** **MIT + No Capture License (`MITNC-1.1`, `LicenseRef-MITNC-1.1`)**, a source-available license (not OSI open source) covering the website source code, templates, scripts, tests, structured datasets (`src/data/hadiths/`, `src/data/narrators-registry.json`), research dossiers (`research/`), and original English and Arabic translations, commentary, and structure. See [LICENSE](LICENSE).
- **Ummah Public Heritage:** The Qur'an, prophetic Hadiths, and pre-modern classical Arabic texts belong to the public heritage of the Ummah and are not claimed under copyright.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an Issue or Pull Request:

- **Code, UI, accessibility, and scripts:** Pull Requests are welcome.
- **Islamic text, Hadith chains, grading, and citations:** Submit via GitHub Issues only with primary classical source references.

Community conduct standards are outlined in [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). For security disclosures, see [SECURITY.md](SECURITY.md).
