# Worked Example — "The site looks impossible, then a sitemap saves it"

A sanitised case study showing the intended reasoning path. Domain replaced with a placeholder;
every pattern described is generic and reused on many sites.

## The request

> "I want land-price data from `https://example-estate.com`. Is it possible?"

Naive answer: *"It's behind Cloudflare and PHP, so no."* — **over-refusing.**
Correct process below.

## Step 1 — Access and headers

```
HTTP/1.1 200 OK
Server: cloudflare
X-Powered-By: PHP/8.1.2
Set-Cookie: PHPSESSID=...; SameSite=Lax; HttpOnly; Secure
CF-RAY: ...
Strict-Transport-Security: max-age=31536000; includeSubDomains
```

Findings:

| Layer | Finding | Confidence |
|---|---|---|
| Server / CDN | Cloudflare in front of an origin server | **Verified** |
| Backend | PHP 8.1.2 | **Verified** (`X-Powered-By`) |
| Frontend | No React/Next/Vue markers in raw HTML | **Likely** classic MPA |
| Database | — | **Undetermined** |
| CMS | no `/wp-content/`, no generator tag | **Likely** custom |

Key point: `Cloudflare` in the `Server` header does **not** mean a bot challenge exists. Many sites
proxy through Cloudflare with no challenge at all. Check for `cf-chl-`, `Just a moment...`,
`challenges.cloudflare.com` before assuming anything.

## Step 2 — Is it server-rendered?

```
curl -s https://example-estate.com/city-a/district-b/neighbourhood-c-land-prices/ | grep -c '₺/m²'
```

Result: matches present in the **raw body**, page ~1.7 MB.

→ `Verified`: content is **server-rendered**. No browser needed. Level 3 applies.
This single check flips the project from "needs Playwright" to "needs `curl` + a parser".

## Step 3 — robots.txt is not a wall, it is a map

```
User-agent: *
Content-Signal: search=yes,ai-train=no,use=reference
Allow: /

User-agent: GPTBot
Disallow: /
...
Disallow: /api/
Disallow: /login
Allow: /*/*/land-prices/
Allow: /*/*/*-land-prices/
Sitemap: https://example-estate.com/sitemap.xml
Sitemap: https://example-estate.com/sitemap-land-prices.xml
```

Read what the owner actually said:

- `/api/` and `/login` → **off limits**. Do not touch them. ✔ respected
- `/…/land-prices/` → **explicitly allowed**, twice, with wildcards. ✔ this is the surface
- `Content-Signal: ai-train=no` → do **not** use this data to train a model. Use for reference only.
- Two sitemaps → the second one is the interesting one.

## Step 4 — The sitemap is the permission letter

```
curl -s https://example-estate.com/sitemap-land-prices.xml | grep -c '<loc>'
→ 12480
```

12,480 URLs of the exact pattern the owner marked `Allow`. Three levels exist naturally:

```
https://example-estate.com/{il}/
https://example-estate.com/{il}/{ilce}/land-prices/
https://example-estate.com/{il}/{ilce}/{mahalle}-land-prices/
```

→ A permitted, high-volume, stable path with **zero circumvention**.

## Step 5 — Field extraction (still Level 3)

Data sits in repeated server-rendered blocks with stable class names:

```html
<div class="lp-price" data-cat="tarla">
  <span class="lp-price__lab">Tarla</span>
  <span class="lp-price__val"><b>500</b> ₺/m²</span>
</div>
<div class="lp-stat"><b>38<small> gün</small></b><span>Ortalama ilan süresi</span></div>
```

Parse rules that matter for Turkish data:

- Thousands separator is `.`, decimal is `,` — `"8.200"` → `8200`, `"1.668,50"` → `1668.5`.
- `₺/m²` must be stripped before `Number()`.
- Decode HTML entities (`&#39;`, `&quot;`) before comparing strings.
- Match by `data-cat` key, not by position — order changes between pages.

## Step 6 — Politeness

| Rule | Applied |
|---|---|
| `Crawl-delay` | none declared for `*` → self-imposed 700–1000 ms between requests |
| Concurrency | 3 at a time, never unbounded |
| Scope | only `Allow`ed patterns; `/api/` never called |
| Volume | bounded sample first, full run only after the user reviews the sample |
| Retry | exponential backoff on 429, then **stop**, do not rotate IPs |

## Step 7 — What was refused

- Calling `/api/internal/lookup` — `Disallow`ed, even though it is publicly reachable.
  Publicly reachable ≠ permitted. This is the line most tools cross; do not cross it.
- Any Cloudflare evasion: unnecessary here, and never acceptable.
- Using the data to train a model: `ai-train=no`.
- Scraping `/login`, `/user`, `/checkout`: `Disallow`ed.

## Step 8 — The lesson

The "impossible" site had:

- a **server-rendered** front end (no JS needed),
- an **explicit `Allow`** for the exact URL pattern,
- a **12k-URL sitemap**,

and the only real constraint was a **content-use restriction** (`ai-train=no`) plus two disallowed
subtrees. The compliant path was wider than the blocked one.

**Rule of thumb:** before telling a user "not possible", always fetch `robots.txt`, read *every*
`Sitemap:` line, and run the disable-JS test on one target page. Most refusals are premature.
