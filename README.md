# BTY Yazılıya Hazırlık

5. sınıf ve 6. sınıf Bilişim Teknolojileri ve Yazılım ile 7. sınıf Yapay Zekâ dersleri için yazılıya hazırlık uygulaması: konu özeti, sözlük, ipuçlu soru-cevap ve PDF çıktısı. Akıllı tahtaya (16:9), bilgisayara ve telefona uyumludur.

**Adres:** https://karadenizmehmet-debug.github.io/Bty-ders/

## Klasör yapısı

```
index.html            Giriş (yalnızca yükleyici)
giris/                Giriş sayfasının tasarımı ve kodu
surum.js              Sürüm numarası
katalog.js            Dersler ve hangi yazılıların hazır olduğu
motor/
  motor.js            Ortak kod (tüm uygulamalar bunu kullanır)
  motor.css           Ortak tasarım
  istasyon.js         Pekiştirme İstasyonu çizicisi
  sunu.js             Resimli konu anlatımı çizicisi (çizimler ve maskot)
dersler/
  5-sinif/1-donem-1-yazili/      index.html + veri.js + istasyon.js
  6-sinif/1-donem-1-yazili/      index.html + veri.js + istasyon.js
  7-yapay-zeka/1-donem-1-yazili/ index.html + veri.js + istasyon.js
```

Her yazılı klasörü yalnızca **içerik** taşır (`veri.js`). Tasarımdaki ya da koddaki bir düzeltme `motor/` içinde yapılır ve tüm derslere aynı anda yansır.

## Yeni yazılı eklemek

Yazılı klasör adları: `1-donem-1-yazili`, `1-donem-2-yazili`, `2-donem-1-yazili`, `2-donem-2-yazili`.

1. `dersler/<ders>/<yazılı>/` klasörünü oluştur.
2. Aynı dersin başka bir yazılısından `index.html` dosyasını olduğu gibi kopyala.
3. `veri.js` dosyasını yaz (var olan bir `veri.js` örnek alınabilir):
   - `BILGI` – ders adı, yazılı adı, emoji, PDF başlığı, PDF dosya adı ön eki
   - `S` – konu özeti sayfaları, `W` – sözlük, `Q` – sorular
   - `OC`, `OCN`, `SEN` (isteğe bağlı) – öğrenme çıktıları ve sınavdaki soru dağılımı (zümrenin seçtiği senaryo; toplam 7, 10 gibi olabilir). Tanımlanırsa Basit / Orta / Zor PDF'leri bu dağılıma birebir uyar.
4. `katalog.js` içinde o dersin `hazir` listesine yazılıyı ekle: `"1-donem-2-yazili":true`

## Resimli konu anlatımı

`veri.js` içinde `BILGI.sunu:true` olan yazılılarda "Konu" sekmesi resimli slaytları açar; `S` dizisindeki kartlar ayrı "Özet" sekmesinde durur. Slaytlar aynı klasördeki `sunu.js` dosyasındadır (`SUNU_VERI`; alanlar `motor/sunu.js` başında yazılıdır). `sunu` alanı yoksa yalnızca konu özeti gösterilir.

## Pekiştirme İstasyonu

Ana ekrandaki **İstasyonda pekiştir** adımı (ve üstteki İstasyon sekmesi) öğrencinin konuyu anlaması için 7 etkinlik açar: Bilim Dedektifi, Doğru mu Yanlış mı, Test, Eşleştirme, Boşluk Doldurma, Sıralama, Klasik Sorular. Her etkinlikte en çok 3 yıldız kazanılır (%50 → 1, %75 → 2, %90 → 3); yıldızlar tarayıcıda saklanır. PDF yoktur.

İçerik her yazılı klasöründeki `istasyon.js` dosyasındadır (`IST` nesnesi; alanlar `motor/istasyon.js` başında yazılıdır). Dosya yoksa düğme "henüz hazır değil" uyarısı verir. Yeni bir yazılı eklerken `veri.js` ile birlikte `istasyon.js` de yazılabilir.

## Soru alanları

| Alan | Anlamı |
|---|---|
| `o` | Öğrenme çıktısı sırası (`OC` dizisindeki yeri) |
| `d` | Zorluk: 1 basit, 2 orta, 3 zor |
| `f` / `p` | Fikir sorusu; `p` cevap anahtarında yazılacak metin ("Öğrencinin kendi ifadeleri.") |
| `s` | Soru listesinde görünen kısa başlık |
| `t` | Soru türü etiketi |
| `q`, `h`, `a` | Soru, ipucu, cevap |
| `g` | Soru görseli (isteğe bağlı): tablo, grafik, ses, sira, cizim, telefon, klasor, veriseti — ayrıntılar `motor/gorsel.js` başında |

## Sürüm

`surum.js` içindeki `SURUM` her güncellemede bir artırılır; giriş sayfasının üstünde ve uygulamaların altında görünür. Sayfalar açılırken `surum.js` dosyasını her seferinde sunucudan taze alır ve diğer dosyaları bu numarayla yükler; bu yüzden güncellemeler tarayıcı geçmişi silinmeden görünür. HTML dosyaları yalnızca bu yükleyiciyi içerir ve değişmez; giriş sayfasının kodu `giris/` klasöründedir.

## Çevrimdışı HTML

Giriş sayfasının en altındaki **HTML indir** düğmesi (PDF ile aynı şifre) tüm dersleri tek bir `.html` dosyası olarak indirir (`giris/paket.js`). Dosya internet olmadan, çift tıklanarak açılır; PDF indirme de içinde çalışır.

## Yazılıları açıp kapatmak

Giriş sayfasındaki 🔑 düğmesi ya da ders sayfasındaki PDF bölümünde **Yazılıları aç / kapat** düğmesi (ikisi de şifreli) her yazılıyı öğrencilere açar ya da kapatır. Ayar Firestore'da `ayar/yazililar` belgesinde tutulur (`giris/ayar.js`); kayıt yoksa ya da veritabanı açılmamışsa `surum.js` içindeki `ACIK_YAZILILAR` listesi geçerlidir. Çevrimdışı HTML dosyasında her yazılı açıktır.

## Yazılı kâğıdı

PDF bölümündeki **Yazılı kâğıdı hazırla** düğmesi okul, öğretmen, yıl, süre ve soru puanlarını alıp seçili sorulardan başlıklı sınav kâğıdı ve cevap anahtarı üretir (`motor/motor.js` → `yaziliForm`, `yaziliBas`). Bilgiler yalnızca kullanılan tarayıcıda saklanır.

Diğer PDF'lerin başlığında okul adı ile "5. Sınıf Yazılıya Hazırlık Kâğıdı" yazar (`hazirlikBas`). Okul adı PDF bölümündeki kutudan girilir. Tüm sorular seçilse de PDF 2 sayfaya sığana kadar görseller ve yazı küçülür (`LV`).

## PDF şifresi

PDF bölümü şifreyle açılır. Şifre kodda açık yazılmaz, yalnızca özeti saklanır (`motor/motor.js` → `PWH`). Bu yalnızca meraklı gözlerden gizler; gerçek bir güvenlik değildir.

Şifreyi değiştirmek için tarayıcı konsolunda şunu çalıştırıp çıkan değeri `PWH` alanına yaz:

```js
(s=>{let x=0x811c9dc5;for(const c of s){x^=c.codePointAt(0);x=Math.imul(x,0x01000193)>>>0}return x.toString(16)})("bty-ders:YENİŞİFRE")
```

---
© Mehmet Karadeniz, 2026-2027

## Lisans

© Mehmet Karadeniz, 2026-2027. Tüm hakları saklıdır. Ayrıntı için [LICENSE](LICENSE) dosyasına bak.

## Tasarım temaları

Giriş sayfasındaki palet düğmesi altı tasarımdan birini seçtirir: Klasik, Kareli defter, Metro hattı, Renkli afiş, Sakin liste, Bitbit ile oyun. Seçim yalnızca o cihazda saklanır ve bütün sayfalarda geçerlidir. Hiç seçim yapılmamış cihazlarda `surum.js` içindeki `VARSAYILAN_TASARIM` kullanılır. Kurallar `motor/temalar.css`, yazı tipleri (OFL) `motor/yazi` klasöründedir.
