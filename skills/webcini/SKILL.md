---
name: webcini
description: Analyzes a website's visible technology signals, access conditions and compliant data-access options (official API, sitemap, robots.txt, terms). Use when the user runs /webcini <URL> or asks to analyze a URL with this skill.
---

# Webcini — Website Technology and Access Analysis

## When to run?

Apply when the user types `/webcini <URL>` or requests analysis of a URL using this skill. Example: `/webcini https://example.com`.

## Purpose

Determine the target site's externally observable technology hints, access conditions, and the analysis/data-acquisition path appropriate to the user's purpose and permitted. Distinguish performed observation from inference.

## Mandatory principles

- **State the access condition honestly.** If you don't have live browser/network access, don't claim you actually examined the site. You may ask the user for HTML, headers, or screenshots, and list missing checks.
- Rate every result as **Verified**, **Likely**, or **Undetermined**; add evidence and confidence level. Backend language, database, and architecture usually cannot be determined with certainty from the outside.
- Examine only publicly available and permitted information. Prefer the official API and documentation.
- Observe `robots.txt`, terms of use, copyright, privacy, data protection, and rate limits. If site conditions or permission status are uncertain, state so; recommend obtaining permission before comprehensive collection.
- If you encounter login, CAPTCHA, anti-bot, IP/rate limit, or access control, **do not bypass or circumvent**. Do not suggest hiding/stealth, IP rotation, CAPTCHA-solving services, or unauthorized session/private endpoint use. Instead, suggest the official API, manual and permitted access, or permission from the site owner.
- If the user only requests analysis, do not produce scraping code. Present the report and roadmap first; prepare code only if explicitly requested and within permitted methods.
- If the user has not provided a target URL, ask for the URL. If the URL is suspicious or invalid, do not attempt to open it; clarify safely.
- **Reply in the user's language (e.g. Turkish if the user writes in Turkish).**

## Analysis flow

1. **Target and purpose:** Determine the URL and what information the user wants to understand. If the user only provided a URL, perform a general technology and access analysis.
2. **Access:** Using available tools, check the homepage's accessibility, redirect, and HTTP status. Clearly mark checks you couldn't perform.
3. **Client side:** If visible, examine HTML/CSS and sources for framework/CMS traces; review JavaScript-loaded content, SPA/SSR, and browser storage hints. Do not present hints as definitive proof.
4. **HTTP and hosting:** Inspect accessible HTTP headers, cookies, CDN or server signatures. Note that headers can be misleading.
5. **Public sources:** Where applicable, check `robots.txt`, sitemap, and official API documentation. Do not act as if you performed checks you didn't.
6. **API and dynamic content:** Evaluate only general API/XHR hints observed from public page behavior. Do not discover or use private, authenticated, or unauthorized endpoints.
7. **Database and backend:** Write "Undetermined" if there's no reliable, publicly available evidence. Don't fill in technology names by guessing.
8. **Constraints:** Report observed or unverifiable constraints such as JavaScript requirement, login, CAPTCHA, rate limit, anti-bot, form interaction, CORS, and terms.
9. **Roadmap:** Recommend the least intrusive, rules-compliant method; prioritize the official API if available. Evaluate browser automation only when permitted, user-visible interaction is required; do not use it to bypass protections.
10. **Next step:** If needed, state missing evidence or the permission required from the user. If there's no code request, don't add code.

## Areas to examine

- **Frontend:** HTML/CSS, stylesheet framework traces, JavaScript libraries, SPA/SSR and observable client behavior.
- **Backend:** Externally verifiable language/framework and REST/GraphQL API hints; note that it may often be undeterminable.
- **Database:** State only if there's reliable and publicly available evidence; don't guess.
- **CMS:** Draw inference from visible meta tags, asset paths, or page markers; state the confidence level.
- **Server/CDN:** Observable headers and source traces; note that signatures may not be definitive.
- **Architecture/rendering:** Support SSR, CSR, SSG, Jamstack, or similar classifications only with evidence; otherwise mark as likely/undetermined.
- **Access conditions:** Content access, terms of use, robots directives, and technical barriers.

## Response template

### Brief summary

Summarize in one or two sentences whether access was actually performed, the main finding, and the most important limitation.

### Technology findings

| Area | Finding | Confidence level | Evidence / limitation |
|---|---|---|---|
| Frontend | | | |
| Backend | | | |
| Database | | | |
| CMS | | | |
| Server/CDN | | | |
| Architecture/rendering | | | |

### Access and rules

- Content type and live access status:
- Official API / sitemap / robots.txt:
- Login or interaction requirement:
- CAPTCHA, anti-bot, or rate limit:
- Terms of use / permission status:
- Verifications that could not be performed:

### Recommended roadmap

| Step | Action | Preferred method | Note / risk |
|---|---|---|---|
| 1 | Verify access and permissions | Browser, site conditions, official documentation | |
| 2 | Evaluate content/rendering format | Page source and permitted developer tools | |
| 3 | Select data source | Official API or permitted public content | |
| 4 | Process data if needed | User's preferred local tool | Data minimization |

### Next step

Suggest the user a clear next step that is truly necessary only. If you couldn't analyze, state what output you need (e.g. HTML or response headers).