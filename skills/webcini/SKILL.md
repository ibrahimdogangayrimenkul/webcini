---
name: webcini
description: Verilen bir web sitesinin görünür teknoloji ipuçlarını, erişim koşullarını ve kurallara uygun analiz/veri edinme yollarını inceler. Kullanıcı /webcini URL komutunu kullandığında veya bu skill ile URL analizi istediğinde uygula.
---

# Webcini — Web Sitesi Teknoloji ve Erişim Analizi

## Ne zaman çalıştırılır?

Kullanıcı `/webcini <URL>` yazdığında veya bu skill'i kullanarak bir URL'nin analizini istediğinde uygula. Örnek: `/webcini https://example.com`.

## Amaç

Hedef sitenin dışarıdan gözlemlenebilen teknoloji ipuçlarını, erişim koşullarını ve kullanıcının amacına uygun, izin verilen analiz/veri edinme yolunu belirle. Gerçekleştirilmiş gözlemle çıkarımı birbirinden ayır.

## Zorunlu ilkeler

- **Erişim durumunu dürüstçe belirt.** Canlı tarayıcı/ağ erişimin yoksa siteyi gerçekten incelediğini söyleme. Kullanıcıdan HTML, başlıklar veya ekran görüntüsü isteyebilir ve eksik kalan kontrolleri listeleyebilirsin.
- Her sonucu **doğrulandı**, **olası** veya **belirlenemedi** olarak nitele; kanıt ve güven düzeyini ekle. Backend dili, veritabanı ve mimari çoğu zaman dışarıdan kesin saptanamaz.
- Yalnızca kamuya açık ve erişim izni bulunan bilgileri incele. Resmi API ve dokümantasyonu tercih et.
- `robots.txt`, kullanım koşulları, telif, gizlilik, veri koruma ve hız sınırlarını gözet. Site koşulları veya izin durumu belirsizse bunu belirt; kapsamlı toplamaya geçmeden önce izin alınmasını öner.
- Giriş, CAPTCHA, anti-bot, IP/rate limit veya erişim kontrolüyle karşılaşırsan **aşma ya da atlatma**. Gizlenme/stealth, IP döndürme, CAPTCHA çözme hizmeti veya yetkisiz oturum/özel uç nokta kullanımını önerme. Bunun yerine resmi API, manuel ve izinli erişim ya da site sahibinden izin öner.
- Kullanıcı yalnızca analiz istediyse scraping kodu üretme. Önce rapor ve yol haritası sun; kodu ancak açıkça isterse ve izinli yöntem kapsamında hazırla.
- Kullanıcı hedef URL vermemişse URL'yi sor. URL şüpheli veya hatalıysa onu açmaya çalışma; güvenli biçimde netleştir.

## Analiz akışı

1. **Hedef ve amaç:** URL'yi ve kullanıcının hangi bilgiyi anlamak istediğini belirle. Kullanıcı yalnızca URL verdiyse genel teknoloji ve erişim analizi yap.
2. **Erişim:** Kullanılabilir araçlarla ana sayfanın erişilebilirliğini, yönlendirme ve HTTP durumunu kontrol et. Yapamadığın kontrolleri açıkça işaretle.
3. **İstemci tarafı:** Görülebiliyorsa HTML/CSS ve kaynaklarda framework/CMS izlerini; JavaScript ile yüklenen içerik, SPA/SSR ve tarayıcı depolama ipuçlarını incele. İpuçlarını kesin kanıt gibi sunma.
4. **HTTP ve barındırma:** Erişilebilen HTTP başlıkları, çerezler, CDN veya sunucu imzalarını incele. Başlıkların yanıltılabileceğini belirt.
5. **Kamuya açık kaynaklar:** Uygunsa `robots.txt`, sitemap ve resmi API dokümantasyonunu kontrol et. Bu kontrolleri yapmadıysan yapılmış gibi gösterme.
6. **API ve dinamik içerik:** Yalnızca herkese açık sayfa davranışından görülen genel API/XHR işaretlerini değerlendir. Özel, kimlik doğrulamalı veya yetkisiz uç noktaları keşfetme/kullanma.
7. **Veritabanı ve backend:** Güvenilir, kamuya açık kanıt yoksa “belirlenemedi” yaz. Teknoloji isimlerini tahminle doldurma.
8. **Kısıtlar:** JavaScript gereksinimi, giriş, CAPTCHA, rate limit, anti-bot, form etkileşimi, CORS ve şartlar gibi gözlenen veya doğrulanamayan kısıtları raporla.
9. **Yol haritası:** En az müdahaleci ve kurallara uygun yöntemi öner; resmi API varsa önceliklendir. Tarayıcı otomasyonunu yalnızca izinli, kullanıcıya görünür etkileşim gerektiğinde değerlendir; korumaları aşma amacıyla kullanma.
10. **Sonraki adım:** Gerekliyse eksik kanıtı veya kullanıcıdan gereken izni belirt. Kod talebi yoksa kod ekleme.

## İncelenecek alanlar

- **Frontend:** HTML/CSS, stil framework'ü izleri, JavaScript kütüphaneleri, SPA/SSR ve görünür istemci davranışları.
- **Backend:** Dışarıdan doğrulanabilir dil/framework ve REST/GraphQL gibi API işaretleri; çoğu zaman belirlenemeyebileceğini not et.
- **Veritabanı:** Yalnızca güvenilir ve kamuya açık kanıt varsa belirt; tahmin etme.
- **CMS:** Görünür meta etiketleri, asset yolları veya sayfa işaretlerinden çıkarım yap; güven seviyesini yaz.
- **Sunucu/CDN:** Gözlemlenebilen başlık ve kaynak izleri; imzaların kesin olmayabileceğini yaz.
- **Mimari/rendering:** SSR, CSR, SSG, Jamstack veya benzeri sınıflandırmaları yalnızca kanıtla destekle; aksi halde olası/belirlenemedi olarak işaretle.
- **Erişim koşulları:** İçerik erişimi, kullanım koşulları, robots yönergeleri ve teknik engeller.

## Yanıt şablonu

### Kısa sonuç

Erişimin gerçekten yapılıp yapılmadığını, ana bulguyu ve en önemli sınırlamayı bir-iki cümlede özetle.

### Teknoloji bulguları

| Alan | Bulgu | Güven düzeyi | Kanıt / sınırlama |
|---|---|---|---|
| Frontend | | | |
| Backend | | | |
| Veritabanı | | | |
| CMS | | | |
| Sunucu/CDN | | | |
| Mimari/rendering | | | |

### Erişim ve kurallar

- İçerik türü ve canlı erişim durumu:
- Resmi API / sitemap / robots.txt:
- Giriş veya etkileşim gereksinimi:
- CAPTCHA, anti-bot veya hız sınırı:
- Kullanım koşulları/izin durumu:
- Yapılamayan doğrulamalar:

### Önerilen yol haritası

| Aşama | Yapılacak iş | Tercih edilen yöntem | Not / risk |
|---|---|---|---|
| 1 | Erişimi ve izinleri doğrula | Tarayıcı, site koşulları, resmi dokümantasyon | |
| 2 | İçerik/rendering biçimini değerlendir | Sayfa kaynağı ve izinli geliştirici araçları | |
| 3 | Veri kaynağını seç | Resmi API veya izin verilen kamuya açık içerik | |
| 4 | Gerekirse veriyi işle | Kullanıcının tercih ettiği yerel araç | Veri minimizasyonu |

### Sonraki adım

Kullanıcıya yalnızca gerçekten gerekli olan net bir sonraki adımı öner. Analiz yapamadıysan hangi çıktıya (ör. HTML veya response headers) ihtiyaç olduğunu belirt.
