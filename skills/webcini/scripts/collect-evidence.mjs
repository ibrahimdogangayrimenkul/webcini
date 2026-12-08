#!/usr/bin/env node
/**
 * Webcini — evidence collector (run locally by the user).
 *
 * Purpose: turn "I think it's X" into "here is the header that proves X".
 * Read-only, robots-aware, no circumvention of any kind.
 *
 *   node collect-evidence.mjs https://example.com
 *   node collect-evidence.mjs https://example.com/some/path/ --json
 *
 * What it does NOT do: execute JavaScript, solve CAPTCHAs, rotate IPs,
 * spoof browsers, or touch Disallow'ed paths.
 */

const UA = 'WebciniEvidenceCollector/2.0 (+https://github.com/ibrahimdogangayrimenkul/webcini)';
const DELAY_MS = 900;

const uyku = (ms) => new Promise((r) => setTimeout(r, ms));

async function al(url, { timeoutMs = 20000, yonlendir = 'follow' } = {}) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), timeoutMs);
  const bas = Date.now();
  try {
    const y = await fetch(url, {
      redirect: yonlendir,
      signal: c.signal,
      headers: { 'User-Agent': UA, Accept: 'text/html,application/xml,*/*;q=0.8' },
    });
    const govde = await y.text();
    return {
      ok: y.ok,
      durum: y.status,
      basliklar: Object.fromEntries(y.headers.entries()),
      govde,
      sureMs: Date.now() - bas,
      sonUrl: y.url,
    };
  } catch (e) {
    return { ok: false, durum: 0, basliklar: {}, govde: '', sureMs: Date.now() - bas, hata: String(e.message || e) };
  } finally {
    clearTimeout(t);
  }
}

/** Minimal robots.txt parser: groups, allow/disallow, crawl-delay, sitemaps. */
export function robotsOku(icerik) {
  const gruplar = [];
  let g = null;
  for (const ham of String(icerik || '').split(/\r?\n/)) {
    const satir = ham.replace(/#.*$/, '').trim();
    if (!satir) continue;
    const i = satir.indexOf(':');
    if (i < 0) continue;
    const k = satir.slice(0, i).trim().toLowerCase();
    const v = satir.slice(i + 1).trim();
    if (k === 'user-agent') {
      if (!g || g.kurallar.length) {
        g = { ajanlar: [], kurallar: [], gecikme: null };
        gruplar.push(g);
      }
      g.ajanlar.push(v);
    } else if (g) {
      if (k === 'allow') g.kurallar.push({ izin: true, yol: v });
      else if (k === 'disallow') g.kurallar.push({ izin: false, yol: v });
      else if (k === 'crawl-delay') g.gecikme = Number(v.replace(',', '.')) || null;
    }
  }
  const genel = gruplar.filter((x) => x.ajanlar.includes('*'));
  return {
    sitemaps: [...String(icerik || '').matchAll(/^\s*sitemap:\s*(\S+)/gim)].map((m) => m[1]),
    sinyaller: String(icerik || '').match(/content-signal:[^\n]*/gi) || [],
    kurallar: genel.flatMap((x) => x.kurallar),
    gecikme: genel.map((x) => x.gecikme).find(Boolean) || null,
    yasakAjanlar: gruplar
      .filter((x) => !x.ajanlar.includes('*') && x.kurallar.some((r) => !r.izin && r.yol === '/'))
      .flatMap((x) => x.ajanlar),
  };
}

/** Longest-match rule wins; empty Disallow means everything allowed. */
export function yolIzinliMi(robots, yol) {
  let enIyi = null;
  for (const r of robots.kurallar || []) {
    if (!r.yol) continue;
    let ok;
    try {
      ok = new RegExp('^' + r.yol.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')).test(yol);
    } catch {
      ok = yol.startsWith(r.yol);
    }
    if (ok && (!enIyi || r.yol.length > enIyi.yol.length)) enIyi = r;
  }
  return { izinli: enIyi ? enIyi.izin : true, kural: enIyi };
}

function ipuclari(govde, basliklar) {
  const f = [];
  const ekle = (kat, ad, kanit) => f.push({ kat, ad, kanit, guven: 'Likely' });

  if (/\/_next\/|__NEXT_DATA__/.test(govde)) ekle('frontend', 'Next.js', '/_next/ or __NEXT_DATA__');
  else if (/data-reactroot|__REACT/.test(govde)) ekle('frontend', 'React', 'react marker');
  if (/data-v-[0-9a-f]{6,}|__VUE__/.test(govde)) ekle('frontend', 'Vue.js', 'data-v- hash');
  if (/__NUXT__/.test(govde)) ekle('frontend', 'Nuxt', '__NUXT__');
  if (/ng-version=/.test(govde)) ekle('frontend', 'Angular', 'ng-version');
  if (/bootstrap(?:\.bundle)?(?:\.min)?\.(?:js|css)/i.test(govde)) ekle('frontend', 'Bootstrap', 'bootstrap asset');
  if (/tailwindcss|tailwind(?:\.min)?\.css/i.test(govde)) ekle('frontend', 'Tailwind CSS', 'tailwind asset');
  if (/jquery(?:-[\d.]+)?(?:\.min)?\.js/i.test(govde)) ekle('frontend', 'jQuery', 'jquery asset');
  if (/leaflet/i.test(govde)) ekle('frontend', 'Leaflet', 'leaflet asset');
  if (/\.wasm|WebAssembly\./.test(govde)) ekle('frontend', 'WebAssembly', '.wasm reference');

  if (/\/wp-content\/|\/wp-includes\//.test(govde)) ekle('cms', 'WordPress', '/wp-content/ path');
  if (/joomla!/i.test(govde)) ekle('cms', 'Joomla', 'joomla marker');
  if (/cdn\.shopify\.com/i.test(govde)) ekle('cms', 'Shopify', 'shopify CDN');

  if (basliklar['x-powered-by']) {
    const v = basliklar['x-powered-by'];
    f.push({ kat: 'backend', ad: v, kanit: `X-Powered-By: ${v}`, guven: 'Verified' });
  }
  if (basliklar['cf-ray']) f.push({ kat: 'server', ad: 'Cloudflare', kanit: `CF-Ray: ${basliklar['cf-ray']}`, guven: 'Verified' });
  if (basliklar.server) f.push({ kat: 'server', ad: basliklar.server, kanit: `Server: ${basliklar.server}`, guven: 'Verified' });

  return f;
}

function dinlenme(govde) {
  const bos = /<div id="(?:root|app|__next)"[^>]*>\s*<\/div>/i.test(govde);
  const kisa = govde.length < 60000;
  const scriptVar = /<script[^>]*src=/i.test(govde);
  if (bos && kisa && scriptVar) return { tur: 'CSR (client-rendered)', guven: 'Likely', kanit: 'empty root div + short HTML' };
  if (/__NEXT_DATA__|__NUXT__/.test(govde)) return { tur: 'SSR + hydration', guven: 'Verified', kanit: 'framework data blob' };
  if (govde.length > 100000 && /<h1/i.test(govde)) return { tur: 'SSR / server-rendered', guven: 'Verified', kanit: 'large HTML with content' };
  return { tur: 'MPA / unknown', guven: 'Undetermined', kanit: 'insufficient signal' };
}

async function ana() {
  const arg = process.argv.slice(2);
  const url = arg.find((a) => !a.startsWith('--'));
  const jsonCikti = arg.includes('--json');

  if (!url) {
    console.error('Usage: node collect-evidence.mjs <URL> [--json]');
    process.exit(1);
  }

  const u = new URL(url);
  const kok = u.origin;
  const rapor = { target: url, time: new Date().toISOString(), ua: UA };

  const sayfa = await al(url);
  rapor.page = {
    status: sayfa.durum,
    finalUrl: sayfa.sonUrl,
    ms: sayfa.sureMs,
    bytes: sayfa.govde.length,
    headers: sayfa.basliklar,
    redirect: sayfa.sonUrl !== url ? `${url} -> ${sayfa.sonUrl}` : 'none',
  };

  await uyku(DELAY_MS);
  const r = await al(`${kok}/robots.txt`);
  const robots = r.ok && !/<html/i.test(r.govde) ? robotsOku(r.govde) : null;
  const izin = robots ? yolIzinliMi(robots, u.pathname) : { izinli: true, kural: null };
  rapor.robots = robots
    ? {
        present: true,
        rules: robots.kurallar.length,
        crawlDelay: robots.gecikme,
        contentSignal: robots.sinyaller,
        blockedAgents: robots.yasakAjanlar,
        targetPathAllowed: izin.izinli,
        matchedRule: izin.kural,
        sitemaps: robots.sitemaps,
      }
    : { present: false };

  rapor.sitemaps = [];
  for (const sm of (robots?.sitemaps || []).slice(0, 5)) {
    await uyku(DELAY_MS);
    const s = await al(sm);
    rapor.sitemaps.push({
      url: sm,
      status: s.durum,
      bytes: s.govde.length,
      urlCount: (s.govde.match(/<loc>/g) || []).length,
      sample: [...s.govde.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]).slice(0, 5),
    });
  }

  rapor.signals = ipuclari(sayfa.govde, sayfa.basliklar);
  rapor.rendering = dinlenme(sayfa.govde);
  rapor.securityHeaders = {
    hsts: !!sayfa.basliklar['strict-transport-security'],
    csp: !!sayfa.basliklar['content-security-policy'],
    xFrameOptions: sayfa.basliklar['x-frame-options'] || null,
    xContentTypeOptions: sayfa.basliklar['x-content-type-options'] || null,
    referrerPolicy: sayfa.basliklar['referrer-policy'] || null,
  };

  const engel = [];
  if (/challenges\.cloudflare\.com|cf-chl-|Just a moment\.\.\./i.test(sayfa.govde)) engel.push('Cloudflare challenge present');
  if (sayfa.durum === 403 || sayfa.durum === 429) engel.push(`HTTP ${sayfa.durum} - rate limited or forbidden`);
  if (/g-recaptcha|hcaptcha|cf-turnstile/i.test(sayfa.govde)) engel.push('CAPTCHA present');
  if (robots && !izin.izinli) engel.push(`robots.txt disallows ${u.pathname}`);
  if ((robots?.sinyaller || []).some((s) => /ai-train\s*=\s*no/i.test(s))) engel.push('Content-Signal: ai-train=no - reference use only');
  rapor.obstacles = engel;

  rapor.verdict = engel.some((e) => /challenge|CAPTCHA|disallows/i.test(e))
    ? 'BLOCKED - pursue official API or owner permission (Level 5)'
    : rapor.rendering.tur.startsWith('SSR')
    ? 'PERMITTED - server-rendered, Level 3 (plain HTTP GET)'
    : 'NEEDS RENDERING - confirm permission before Level 4';

  if (jsonCikti) {
    console.log(JSON.stringify(rapor, null, 2));
    return;
  }

  console.log(`# Evidence - ${url}\n`);
  console.log(`Access: HTTP ${rapor.page.status} | ${rapor.page.bytes} bytes | ${rapor.page.ms} ms`);
  console.log(`Rendering: ${rapor.rendering.tur} (${rapor.rendering.guven}) - ${rapor.rendering.kanit}`);
  console.log(`robots.txt: ${rapor.robots.present ? rapor.robots.rules + ' rules' : 'not found'}`);
  if (rapor.robots.present) {
    console.log(`  target path allowed: ${rapor.robots.targetPathAllowed ? 'YES' : 'NO'}`);
    console.log(`  crawl-delay: ${rapor.robots.crawlDelay ?? 'none'}`);
    if (rapor.robots.contentSignal.length) console.log(`  ${rapor.robots.contentSignal.join(' | ')}`);
    console.log(`  sitemaps declared: ${rapor.robots.sitemaps.length}`);
  }
  for (const s of rapor.sitemaps) console.log(`  - ${s.url} -> ${s.urlCount} URLs`);
  console.log('\nSignals:');
  for (const i of rapor.signals) console.log(`  [${i.kat}] ${i.ad} - ${i.kanit} (${i.guven})`);
  console.log('\nObstacles: ' + (rapor.obstacles.length ? rapor.obstacles.join('; ') : 'none observed'));
  console.log(`\nVERDICT: ${rapor.verdict}\n`);
}

ana().catch((e) => {
  console.error('error:', e.message);
  process.exit(1);
});


