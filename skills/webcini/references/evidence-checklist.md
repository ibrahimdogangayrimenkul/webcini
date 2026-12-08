# Evidence Checklist — When You Cannot Browse

If your environment has no live browser or network access, **do not fake an analysis**.
Ask the user for the smallest set of evidence that answers the question, then analyse that.

## Tier 1 — 30 seconds of work, answers most questions

| Ask for | Paste command | What it proves |
|---|---|---|
| Response headers | `curl -sI https://site.com` | Server, `X-Powered-By`, cookies, CDN |
| First 200 lines of HTML | `curl -s https://site.com \| head -200` | Framework/CMS markers, meta generator |
| robots.txt | `curl -s https://site.com/robots.txt` | Disallow/Allow, sitemaps, `Content-Signal` |

## Tier 2 — when the answer is "it loads with JavaScript"

| Ask for | Paste command | What it proves |
|---|---|---|
| Sitemap index | `curl -s https://site.com/sitemap.xml \| head -50` | Whether structured URLs exist |
| Rendered DOM | DevTools → Elements → right-click `<html>` → Copy → Copy outerHTML | Whether data exists after JS |
| Network calls | DevTools → Network → filter Fetch/XHR → screenshot of rows (URL + status) | Public API endpoints |
| Disable-JS test | DevTools → Settings → Debugger → Disable JavaScript, reload | Static vs dynamic definitively |

The **disable-JS test** is the single most valuable 5-second check: if content disappears, the page is
client-rendered; if it survives, it is server-rendered and Level 3 applies.

## Tier 3 — scale and permission questions

| Ask for | Why |
|---|---|
| `curl -s .../sitemap-content.xml \| grep -c '<loc>'` | Volume estimate |
| Screenshot of the site's Terms / "Veri Kullanımı" page | Permission status |
| `curl -sI` twice, 10 s apart, compare `Date`/`CF-Ray` | Cache behaviour, rate-limit hints |

## How to phrase the request

> "I can't execute JavaScript or open the live site from here, so anything I say about its stack would
> be a guess. Please paste the output of these three commands and I'll give you a verified analysis:
> `curl -sI https://site.com` …"

Never write "the site uses React" when all you had was a URL.

## What to report when evidence is missing

| Field | Allowed statement |
|---|---|
| Frontend | `Undetermined — needs rendered DOM or script URLs` |
| Backend | `Undetermined — headers not provided` |
| Database | `Undetermined — not observable externally` |
| Access conditions | `Partially known — robots.txt provided, terms not reviewed` |
