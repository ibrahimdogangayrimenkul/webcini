# Webcini

**Web sitesi teknolojisini ve kurallara uygun veri erişim yollarını analiz eden, farklı yapay zekâ araçlarına taşınabilir bir skill.**

Bir AI aracında `/webcini https://example.com` yazarak (veya URL'yi bu skill ile birlikte vererek) analiz başlatın. Webcini; görünür teknoloji ipuçlarını, erişim koşullarını, belirsizlikleri ve izin verilen veri edinme seçeneklerini raporlamak üzere tasarlanmıştır.

> **Uyumluluk notu:** Markdown skill dosyası tek başına tüm yapay zekâlarda slash komutu kaydetmez. Komut biçimi ve otomatik yükleme, kullandığınız aracın skill/komut desteğine ve kuruluma bağlıdır. Desteklenmiyorsa `skills/webcini/SKILL.md` içeriğini proje talimatlarına ekleyin veya sohbete verin.

## Neler yapar?

- Frontend, CMS, sunucu/CDN ve mimari hakkında gözlemlenebilir ipuçlarını değerlendirir.
- Statik/dinamik içerik ayrımını ve resmi API/sitemap gibi kamuya açık kaynakları inceler.
- Giriş, CAPTCHA, rate limit ve kullanım koşulları gibi erişim kısıtlarını raporlar.
- Bulguları güven düzeyiyle (doğrulandı / olası / belirlenemedi) sunar.
- İzinlere ve site koşullarına saygılı bir analiz ve veri edinme yol haritası hazırlar.

## Kurulum ve kullanım

Skill dosyası: [`skills/webcini/SKILL.md`](skills/webcini/SKILL.md)

1. Bu dosyayı kullandığınız AI aracının desteklediği skills/agents dizinine ekleyin veya ilgili proje talimatlarına dahil edin.
2. Araca göre `/webcini https://example.com` komutunu kullanın. Slash komutu desteklenmiyorsa “Webcini skill'ini kullanarak https://example.com adresini analiz et” deyin.
3. Tarayıcı/ağ erişimi olmayan AI, canlı analiz yapamayacağını belirtmeli; doğrulanamayan noktaları açıkça işaretlemelidir.

Araçlara göre skill klasör yolları değişebilir. Dosyayı eklemeden önce kullandığınız aracın güncel skill yönergelerini kontrol edin.

## v2'de yeni olanlar

- **İzinli kaynak hiyerarşisi** — resmi API → sitemap → sunucu tarafında render edilmiş HTML → izinli
  render → sahip izni. İki klasik hatayı engeller: aşırı iddia ve aşırı ret.
- **Karar matrisi** — triyaj zinciri, ret cümleleri ve net anti-pattern listesi.
- **Kanıt toplayıcı betik** — `skills/webcini/scripts/collect-evidence.mjs` tahmini doğrulanabilir
  gerçeğe çevirir (başlıklar, robots kuralları, sitemap hacmi, render türü); hiçbir atlatma içermez.
- **Güven ölçütleri** — `Doğrulandı` / `Olası` / `Belirlenemedi` için somut testler.
- **Kanıt kontrol listesi** — AI'ın canlı tarayıcısı yokken kullanıcıdan tam olarak ne istenmeli.
- **Tam rapor şablonu** ve **örnek vaka** — "imkânsız görünen" sitenin yalnızca sitemap ile çözümü.

Tam liste: [`CHANGELOG.md`](CHANGELOG.md)

## Depo yapısı

```
skills/webcini/
├── SKILL.md                     # ana skill — giriş noktası
├── references/
│   ├── permitted-sources.md     # izinli erişim seviyeleri
│   ├── decision-matrix.md       # yöntem seçimi, retler, anti-pattern'ler
│   ├── evidence-checklist.md    # kullanıcıdan istenecek kanıtlar
│   ├── report-template.md       # 8 bölümlü rapor iskeleti
│   └── worked-example.md        # SSR + 12 bin URL sitemap vakası
└── scripts/
    └── collect-evidence.mjs     # yerel, robots'a uyan kanıt toplayıcı
```

## Kanıt betiği ile hızlı başlangıç

```bash
node skills/webcini/scripts/collect-evidence.mjs https://example.com
```

Örnek çıktı:

```
Access: HTTP 200 | 412530 bytes | 951 ms
Rendering: SSR / server-rendered (Verified) - large HTML with content
robots.txt: 35 rules
  target path allowed: YES
  crawl-delay: none
  Content-Signal: search=yes,ai-train=no,use=reference
  sitemaps declared: 2
  - https://example.com/sitemap.xml -> 9 URLs
  - https://example.com/sitemap-content.xml -> 12480 URLs

Obstacles: Content-Signal: ai-train=no - reference use only
VERDICT: PERMITTED - server-rendered, Level 3 (plain HTTP GET)
```

Betik yalnızca `GET` isteği yapar, `Crawl-delay`'e uyar, sadece `robots.txt` içinde bildirilen
`Sitemap:` satırlarını okur; JavaScript çalıştırmaz, IP döndürmez, `Disallow` edilmiş yollara dokunmaz.

## Güvenli ve sorumlu kullanım

Webcini yalnızca herkese açık ve erişim izni bulunan bilgilerin analizini hedefler. `robots.txt`, kullanım koşulları, telif, gizlilik ve hız sınırlarına uyun. Skill; CAPTCHA, anti-bot, kimlik doğrulama veya rate limit mekanizmalarını aşmaya yönelik talimat vermez. Mümkün olduğunda resmi API veya site sahibinden alınmış izin kullanın.

Teknoloji tespitleri dışarıdan her zaman doğrulanamayabilir. Skill, kanıt olmayan backend/veritabanı ayrıntılarını gerçekmiş gibi sunmaması için tasarlanmıştır.

## Katkıda bulunma

Hata bildirimi ve iyileştirme önerileri için issue açabilir, pull request gönderebilirsiniz. Değişikliklerin uyumluluk, doğruluk ve sorumlu kullanım ilkelerini korumasına yardımcı olun.

## Destek

Bu proje işinize yararsa GitHub'da **yıldız vererek** destek olabilirsiniz: [⭐ Webcini'ye yıldız ver](https://github.com/ibrahimdogangayrimenkul/webcini/stargazers).

## Lisans

MIT lisansı. Ayrıntılar için [`LICENSE`](LICENSE) dosyasına bakın.
