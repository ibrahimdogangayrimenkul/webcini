# Changelog

All notable changes to Webcini are documented here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/);
versioning follows [Semantic Versioning](https://semver.org/).

## [2.0.0] — 2026-12-08

Major expansion of the skill from a single instruction file into a structured, testable skill pack.

### Added

- **`references/permitted-sources.md`** — five-level hierarchy of permitted access
  (official API → sitemap → server-rendered HTML → permitted rendering → owner authorisation),
  plus the "sitemap-first strategy" checklist for high-volume permitted access.
- **`references/decision-matrix.md`** — situation→method table, a six-question triage chain,
  ready-to-use refusal wording, and an explicit anti-pattern list (no stealth, no IP rotation,
  no CAPTCHA services, no `Disallow`ed probing).
- **`references/evidence-checklist.md`** — tiered list of exactly what to request from the user when
  the model has no live browser (curl headers, raw HTML, robots, rendered DOM, disable-JS test).
- **`references/report-template.md`** — full 8-section deliverable skeleton including data-flow and
  ethics/legal sections.
- **`references/worked-example.md`** — sanitised case study: a site that looks blocked
  (Cloudflare + PHP) but is server-rendered and exposes an explicitly `Allow`ed URL pattern with a
  12k-URL sitemap. Demonstrates resolving it with zero circumvention.
- **`scripts/collect-evidence.mjs`** — local, read-only collector: HTTP status, headers, rendering
  classification, robots rule matching for the target path, `Content-Signal` detection, and sitemap
  URL counting. Robots-aware, `Crawl-delay`-aware, no JavaScript, no evasion.
- **Confidence criteria** table in `SKILL.md` with concrete tests per level.
- **`CHANGELOG.md`** and this file's link from the README.

### Changed

- `SKILL.md` restructured into: when to run → purpose → non-negotiable principles → 10-step flow →
  confidence criteria → failure modes → areas → reference index → response shape.
- Principles expanded from 7 to 8 bullets, adding explicit **data minimisation** and a
  **never-bypass** clause covering stealth, IP rotation, CAPTCHA services and private endpoints.
- Response section now points to the template and keeps the default answer short.
- `README.md` (English) gained a "What's new in v2", repository layout and evidence-script quick start.
- `README.tr.md` updated to match.

### Fixed

- Removed ambiguity about whether backend/database findings may be guessed — they must be
  `Undetermined` without quotable evidence.
- Removed the implicit "just use a headless browser" answer by placing rendering at Level 4 behind a
  permission check.

### Not changed

- Compliance stance is unchanged and non-negotiable: Webcini does not provide instructions for
  bypassing CAPTCHA, anti-bot systems, authentication or rate limits, and will refuse those requests.

## [1.0.0]

- Initial skill: `skills/webcini/SKILL.md` with purpose, principles, analysis flow and response template.
