# Decision Matrix and Anti-Patterns

## Method selection matrix

| Situation | Permitted method | Typical tool | Risk |
|---|---|---|---|
| Static HTML, data in raw body | Plain HTTP GET + parser | `curl`, `requests`, `fetch`, `cheerio`, `BeautifulSoup` | Low |
| Public API exists | Call the documented API | `requests`, `Postman`, `openapi` client | Low |
| Sitemap lists allowed URLs | Sitemap discovery → per-page GET | `requests`, `sitemap` parsers | Low |
| Content only after JS, page allowed | Plain headless browser at human pace | Playwright, Puppeteer | Medium |
| Login required and user owns the account | Session/cookie from the user | `requests.Session`, storage state | Medium |
| CAPTCHA present | Stop. Ask owner / use official channel. | — | Not permitted |
| Cloudflare / anti-bot challenge | Stop. Ask owner / official API. | — | Not permitted |
| Rate limit (429) | Slow down, honour `Crawl-delay`, reduce scope | backoff | Low if respected |
| Database directly | Not available externally; use API | — | — |
| Personal data | Needs lawful basis (KVKK/GDPR) | — | Legal risk |

## Triage question chain

Ask in this order; the first "yes" decides the level.

1. Is there a documented public API or feed? → **Level 1**
2. Does `robots.txt` list a sitemap whose URLs cover the need? → **Level 2**
3. Is the data already in the raw HTML response? → **Level 3**
4. Does the page need JS but is allowed and low-volume? → **Level 4**
5. Can the user export it themselves or can the owner grant access? → **Level 5**
6. None of the above? → **Report the block. Do not improvise.**

## Refusal wording (use these patterns)

Be specific, cite the rule, and always leave a door open.

> "`robots.txt` disallows `/api/` for all agents, so automated collection from that path is not
> something I can recommend. The site also publishes `sitemap-land-prices.xml`, and
> `/.../land-prices/` is explicitly `Allow`ed — that is the permitted surface for this data."

> "This path returns a Cloudflare challenge. To respect the site's access controls I won't suggest
> evasion. The compliant options are the official API or a written permission request to the owner."

> "The page needs JavaScript and the terms restrict automated access. A plain headless run at human
> pace is the limit of what I would suggest, and honestly for more than a few pages you should ask
> the owner first."

## Anti-patterns — never include these

- `--disable-blink-features=AutomationControlled`, `navigator.webdriver` spoofing, random user-agent
  rotation to dodge bans, proxy pools / IP rotation for evasion.
- CAPTCHA-solving services, cookie stuffing, session hijacking, guessing admin paths.
- Harvesting emails/phones for outreach, building a competitor clone of the whole content.
- Scraping `Disallow`ed paths "just to test".
- Presenting a guessed stack as fact, or quoting a header as proof of a framework that merely
  happens to set it.

## When you may write code

All must hold:

1. The user explicitly asked for code.
2. The target path is allowed by `robots.txt` and terms.
3. The code includes a robots pre-check, a `Crawl-delay`-aware delay, and a bounded scope.
4. No evasion feature is present.

If any fails → deliver the roadmap, not the code, and explain which condition failed.
