# Report Template

Use for a full deliverable. For a quick chat answer, keep only sections 1, 2, 4 and 5.

---

## 1. Summary

- What the site is and its sector:
- Whether access was actually performed, and how:
- The single most important finding:
- The single most important limitation:

## 2. Technology stack

| Layer | Finding | Confidence | Evidence |
|---|---|---|---|
| Frontend | | | |
| Backend | | | |
| Database | | | |
| CMS | | | |
| Server / CDN | | | |
| Architecture / rendering | | | |

## 3. Detected obstacles

| Obstacle | Severity | Evidence | Permitted response |
|---|---|---|---|
| | | | |

Severity: `blocking` · `major` · `minor` · `none observed`.

## 4. Data flow (8 steps)

1. Entry point the user starts from:
2. Redirect / canonical URL:
3. Whether content is server- or client-rendered:
4. Machine-readable surface that exposes the same data (API / sitemap / JSON):
5. Fields available publicly:
6. Fields that require login or are absent:
7. Update cadence and freshness signals:
8. Where the permitted boundary sits:

## 5. Roadmap

| Stage | Action | Preferred method | Note / risk |
|---|---|---|---|
| 1 | Confirm access and permission | browser, terms, robots | |
| 2 | Classify rendering | raw HTML vs rendered DOM | |
| 3 | Choose data source | official API → sitemap → SSR HTML | |
| 4 | Handle obstacles | permission request or official channel | never evasion |
| 5 | Store and process | user's local tool, minimal fields | data minimisation |

## 6. Code (only if explicitly requested and permitted)

Include: robots pre-check, `Crawl-delay` respect, bounded scope, no evasion flags.
Put it in a fenced block with the language tag and a one-line "what this does / what it does not do".

## 7. Setup

- Runtime and versions:
- Install command:
- Environment variables (names only, never values):
- How to verify it respects robots before a long run:

## 8. Ethics and legal notes

- `robots.txt` status for the target path (quote the rule).
- `Content-Signal` directives if present.
- Terms of use / copyright position.
- Personal data: KVKK / GDPR basis, minimisation.
- Public-sector sources (e.g. Turkish TKGM land registry): check the institution's own usage terms
  before automating; prefer official channels and keep volumes human-scale.
- Attribution and retention policy for stored data.
