# Permitted Sources — Hierarchy of Access

Try these **in order** and stop at the first that satisfies the user's real need.
Upper levels are cheaper, more stable, and always permitted when public.

## Level 1 — Official API or documented feed

- Machine-readable, versioned, intended for programmatic use.
- Check for: `/api`, `/api/v1`, `/api/docs`, `/openapi.json`, `/swagger.json`, `/graphql`, `/rss`,
  `/feed`, `/atom.xml`, `/llms.txt`, `/.well-known/`.
- If an API key is needed, tell the user to request one. Never hunt for leaked keys.
- **Confidence:** Verified. **Risk:** lowest.

## Level 2 — Structured public machine files

- `robots.txt` → follow `Sitemap:` lines.
- `sitemap.xml`, `sitemap_index.xml`, `sitemap-*.xml`, `*.xml.gz`.
- JSON/CSV endpoints that a public page itself calls without credentials.
- **Why this matters:** a sitemap is the site owner's own declaration of what should be crawled.
  If `robots.txt` allows the path and lists it in a sitemap, that is the strongest public permission
  signal you can get without contacting the owner.
- **Confidence:** Verified. **Risk:** low — but still respect `Crawl-delay` and be polite.

## Level 3 — Server-rendered HTML already in the response

- Content present in the raw HTTP body, no JavaScript needed.
- Parse with a DOM/regex parser. This is ordinary page reading, not circumvention.
- Verify by comparing raw body vs rendered page: if the data is in the raw body, no browser is needed.
- **Confidence:** Verified. **Risk:** low.

## Level 4 — Public interactive rendering

- Only when the content genuinely appears after JavaScript execution *and* the page is allowed by
  `robots.txt` and terms, and only for a handful of pages for the user's own analysis.
- Use a plain headless browser at human pace. **No stealth plugins to defeat detection.**
- **Confidence:** Likely (content is dynamic). **Risk:** medium — rate limits, fragility.

## Level 5 — User-provided or owner-authorised data

- The user exports their own account data, or the site owner grants access.
- Ask for: CSV/XLSX export, account API token, written permission, partnership contact.
- **Confidence:** Verified. **Risk:** lowest ethically, requires human effort.

## Stop — do not proceed

- Path is `Disallow`ed for `*` in `robots.txt`.
- `Content-Signal` says `ai-train=no` and the user wants to build a training set.
- Terms of use forbid automated collection.
- Access requires login you don't own, a CAPTCHA, or defeating an anti-bot challenge.
- Data is personal data (KVKK/GDPR) without a lawful basis.

In all these cases: report the block, cite the rule, and offer Level 5.

## Sitemap-first strategy (the highest-leverage move)

Most "the site is impossible" conclusions are wrong. Before giving up:

1. Fetch `/robots.txt` and read **every** `Sitemap:` line — there are often several
   (e.g. a main sitemap plus a content-type sitemap with tens of thousands of URLs).
2. Fetch each sitemap; handle index-of-sitemaps by recursing.
3. Filter to the URL pattern that matches the user's need.
4. Cross-check that pattern against `Allow` / `Disallow` rules.
5. Confirm the page is server-rendered (data in raw HTML).
6. Only then estimate volume and rate limits.

If all six hold, you have a fully permitted, high-volume path with no circumvention at all.
