---
name: webcini
description: Analyzes a website's externally observable technology signals, access conditions and compliant data-access options (official API, sitemap, robots.txt, terms). Use when the user runs /webcini <URL> or asks to analyze a URL with this skill.
license: MIT
metadata:
  version: 2.0.0
---

# Webcini — Website Technology and Access Analysis

## When to run?

Apply when the user types `/webcini <URL>` or requests analysis of a URL with this skill.
Example: `/webcini https://example.com`.

If no URL is given, ask for it. If the URL is malformed or suspicious, do not open it.

## Purpose

Determine the target site's externally observable technology hints, its access conditions, and the
**least intrusive permitted path** for the user's goal. Separate what you observed from what you inferred.

## Non-negotiable principles

1. **State the access condition honestly.** Without live browser/network access you must not claim you
   examined the site. Say what you could not check and request the evidence you need.
2. **Rate every claim.** Each finding gets `Verified`, `Likely`, or `Undetermined` plus its evidence.
   Backend language, database and architecture are usually *Undetermined* from the outside.
3. **Only public and permitted information.** Prefer the official API and documentation over page parsing.
4. **Honour the site's rules.** `robots.txt` (including `Content-Signal`), terms of use, copyright,
   privacy/KVKK, rate limits. If permission status is unclear, say so and recommend asking the owner.
5. **Never bypass protections.** No stealth/anti-bot evasion, no IP rotation, no CAPTCHA-solving
   services, no private or authenticated endpoint probing. Offer instead: official API, a permitted
   manual export, or owner permission.
6. **No unsolicited scraping code.** Deliver the report and roadmap first. Produce code only when the
   user explicitly asks **and** the method is permitted.
7. **Reply in the user's language.** Turkish prompt → Turkish answer.
8. **Data minimisation.** Recommend collecting only the fields the user actually needs.

> Working around a problem inside these rules is *encouraged*. The answer is almost always
> "find the permitted surface", not "break the barrier". See `references/permitted-sources.md`.

## Analysis flow (10 steps)

1. **Target and purpose.** Confirm URL and what the user wants to learn or obtain.
2. **Access.** Reachability, status code, redirect chain. Mark checks you could not perform.
3. **Client side.** HTML/CSS, framework and CMS traces, SPA/SSR, storage hints, WASM.
4. **HTTP and hosting.** `Server`, `X-Powered-By`, `Set-Cookie`, `Via`, `CF-Ray`, security headers.
   Headers can be misleading — lower confidence accordingly.
5. **Public sources.** `robots.txt`, `sitemap.xml`, sitemap indexes, official API docs, `/llms.txt`.
6. **API and dynamic content.** Only publicly advertised or openly called endpoints on public pages.
7. **Database and backend.** Write `Undetermined` without reliable public evidence. Do not guess.
8. **Constraints.** JS requirement, login, CAPTCHA, rate limit, anti-bot, form interaction, CORS, terms.
9. **Roadmap.** Least intrusive compliant route: official API → structured public sources (sitemap) →
   permitted rendering.
10. **Next step.** State missing evidence or permission required. Add code only if requested.

## Confidence criteria

| Level | Use when | Example |
|---|---|---|
| **Verified** | Directly observed this session, evidence quotable. | `X-Powered-By: PHP/8.1.2` |
| **Likely** | Strong indirect trace, could be spoofed or third-party. | `/wp-content/` asset paths |
| **Undetermined** | No reliable public evidence, or only a hunch. | "backend probably Node.js" |

Never upgrade `Likely` to `Verified` because it "looks obvious".

## Two failure modes to avoid

- **Over-claiming** — naming a stack you only guessed, so the user acts on a false premise.
- **Over-refusing** — saying "not possible" while a permitted structured surface exists (sitemap,
  public API, SSR HTML, owner export). Exhaust permitted surfaces before refusing.

## Areas to examine

- **Frontend:** HTML/CSS, style frameworks, JS libraries, SPA/SSR, observable client behaviour.
- **Backend:** externally verifiable language/framework, REST/GraphQL hints. Often undeterminable.
- **Database:** state only with reliable public evidence; otherwise `Undetermined`.
- **CMS:** infer from meta tags, asset paths, page markers; state confidence.
- **Server/CDN:** headers and source traces; signatures may be shared or spoofed.
- **Architecture/rendering:** SSR, CSR, SSG, Jamstack — only with evidence.
- **Access conditions:** content access, terms, robots directives, technical barriers.

## Reference files

Load only what the current task needs (progressive disclosure):

| File | Use it for |
|---|---|
| `references/decision-matrix.md` | Choosing a method; refusal wording; anti-patterns |
| `references/permitted-sources.md` | Hierarchy of allowed sources; sitemap-first strategy |
| `references/evidence-checklist.md` | What to ask the user for when you cannot browse |
| `references/report-template.md` | Full 8-section report skeleton |
| `references/worked-example.md` | A complete SSR + sitemap case study |

## Response shape

Default answer = **brief summary + technology table + access/rules block + 5-step roadmap + next step**.
Use `references/report-template.md` when the user wants a full report or a document.
