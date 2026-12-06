/* ============================================================
   BTY 6. Sınıf · 2. Dönem 2. Yazılı (2. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"BTY 6. Sınıf",           // üst çubukta ve PDF başlığında
 sinav:"2. Dönem 2. Yazılı",
 emoji:"💻",
 baslik:"Bilişim Teknolojileri ve Yazılım",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Bilişim Teknolojileri ve Yazılım 6",      // PDF üst bilgisindeki ders adı
 dosya:"BTY6_2D2Y"         // PDF dosya adı ön eki
};

/* ---------- ÖĞRENME ÇIKTILARI (2. Dönem 2. Yazılı · eşit dağılım) ---------- */
const OC=["BTY.6.6.1","BTY.6.6.1","BTY.6.6.1","BTY.6.6.1","BTY.6.6.1","BTY.6.6.1","BTY.6.6.2","BTY.6.6.2","BTY.6.6.3","BTY.6.6.3"];
const OCN=["Blok tabanlı ortama giriş","Hareket, görünüm ve olay blokları","Döngüler","Koşul (karar) blokları","Değişkenler ve operatörler","Fonksiyonlar","Yazılım geliştirme süreci: planlama ve tasarım","Test, hata ayıklama ve değerlendirme","Yapay zekâ destekli ürün: gereksinim ve araçlar","Yapay zekâ destekli ürünü oluşturma"];
const SEN=[1,1,1,1,1,1,1,1,1,1]; /* 10 soruluk sınav dağılımı */

/* ---------- KONU ÖZETİ ---------- */
// [başlık, giriş, kartlar, konu no]  kart: [emoji, başlık, açıklama, örnek]
const S=[
["Blok Tabanlı Programlama Ortamı 🧱","Blok tabanlı ortamlarda komut bloklarını sürükleyip birleştirerek program yaparız.",[
["💻","Örnek Ortamlar","Çevrim içi ya da bilgisayara kurularak çalışan ortamlar vardır.","Scratch, mBlock, PictoBlox."],
["🖱️","Sürükle-Bırak","Bloklar kod alanına sürüklenir ve yap-boz gibi birbirine eklenir.","Hareket bloğunu olay bloğunun altına eklemek."],
["🎭","Sahne","Programın sonucunun görüldüğü alandır.","Kuklanın yürüdüğü ekran."],
["🐱","Kukla","Sahnede hareket eden, konuşan karakterdir. Kuklanın farklı görünümlerine kostüm denir.","Yürüyen kedinin iki kostümü."],
["🖼️","Dekor","Sahnenin arka plan resmidir.","Okul bahçesi dekoru."],
["📍","Koordinat","Sahnede konum x (sağ-sol) ve y (yukarı-aşağı) ile belirtilir; orta nokta x: 0, y: 0’dır.","x: 100, y: 0 ortanın sağı."]],0],
["Hareket, Görünüm ve Olay Blokları 🎬","Kuklaları hareket ettiren, konuşturan ve programı başlatan bloklar.",[
["🚶","Hareket","Kuklayı ilerletir, döndürür, belirli bir konuma götürür.","10 adım git, 15 derece dön, x: 0 y: 0’a git."],
["🛝","Süzül","Kukla belirtilen sürede bir konuma kayarak gider.","2 saniyede x: 200’e süzül."],
["💬","Görünüm","Kuklayı konuşturur, kostümünü değiştirir, gösterir ya da gizler.","Merhaba! de, sonraki kostüm."],
["⚡","Olaylar","Programın ne zaman çalışacağını belirler.","Yeşil bayrağa tıklanınca, boşluk tuşuna basılınca."],
["📣","Haber Sal","Bir kukla diğer kuklalara mesaj gönderir; mesajı alan kukla çalışmaya başlar.","“oyun bitti” haberini salmak."]],1],
["Döngüler 🔁","Döngüler, bir ya da birkaç bloğun tekrar tekrar çalışmasını sağlar.",[
["🔢","… Kez Tekrarla","İçindeki bloklar verilen sayı kadar tekrarlanır.","10 kez tekrarla."],
["♾️","Sürekli Tekrarla","Program durdurulana kadar tekrar eder.","Oyun boyunca çalan müzik."],
["⏹️","… Olana Kadar Tekrarla","Koşul doğru olana kadar tekrar eder.","Kenara değene kadar yürü."],
["🪆","İç İçe Döngü","Bir döngünün içinde başka bir döngü vardır; tekrar sayıları çarpılır.","3 kez içinde 4 kez = 12 tekrar."],
["✂️","Neden Döngü?","Aynı blokları tekrar tekrar yazmadan kısa ve düzenli program yazarız.","Kare için 4 kez tekrarla."]],2],
["Koşul (Karar) Blokları 🔀","Koşul blokları, programın duruma göre karar vermesini sağlar.",[
["❓","Eğer – İse","Koşul doğruysa içindeki bloklar çalışır.","Eğer kırmızıya dokunuyorsa “Yandın!” de."],
["↔️","Eğer – İse – Değilse","Koşul doğruysa bir iş, yanlışsa başka bir iş yapılır.","Puan > 10 ise “Kazandın!”, değilse “Tekrar dene!”."],
["👁️","Algılama Blokları","Dokunma, renk, tuş ve fare durumlarını kontrol eder.","Köpekbalığına dokunuyor mu?"],
["🔗","Mantıksal Operatörler","Koşulları birleştirir: ve (ikisi de doğru), veya (biri doğru), değil (tersi).","Süre > 0 VE anahtar alındı."],
["🛑","Durdur","Oyun bittiğinde tüm program durdurulabilir.","Tümünü durdur bloğu."]],3],
["Değişkenler ve Operatörler 🔢","Değişkenler bilgi saklar; operatörler hesaplama ve karşılaştırma yapar.",[
["📦","Değişken","Değeri değişebilen bilgi kutusudur; Değişkenler bölümünden oluşturulur.","puan, can, süre."],
["0️⃣","… Yap","Değişkene yeni bir değer verir.","puan’ı 0 yap."],
["➕","… Değiştir","Değişkenin değerini artırır ya da azaltır.","puan’ı 2 değiştir, süre’yi -1 değiştir."],
["🧮","Matematiksel Operatörler","Toplama, çıkarma, çarpma ve bölme yapar.","puan * 2"],
["🎲","Rastgele Sayı","Verilen iki sayı arasında rastgele bir sayı tutar.","1 ile 6 arasında rastgele sayı (zar)."],
["⚖️","Karşılaştırma","İki değeri karşılaştırır: >, <, =.","süre = 0"]],4],
["Fonksiyonlar (Bloklarım) 🧩","Fonksiyon, belirli bir işi yapan ve bir adla çağrılan blok grubudur.",[
["🏷️","Blok Tanımlama","“Bloklarım” bölümünden yeni bir blok oluşturulur ve ne yapacağı tanımlanır.","“zıpla” bloğu tanımlamak."],
["📞","Çağırma","Tanımlanan blok, programda istenen yerde kullanılır.","Her boşluk tuşunda “zıpla”."],
["🎛️","Parametre","Fonksiyona verilen ve her kullanımda değişebilen değerdir.","“zıpla (yükseklik)”."],
["♻️","Tekrar Kullanım","Aynı blokları tekrar tekrar yazmaya gerek kalmaz.","Üç kuklada aynı fonksiyon."],
["🔍","Okunabilirlik","Program kısa ve anlaşılır olur; hata tek yerde düzeltilir.","“zıpla”daki hatayı bir kez düzeltmek."]],5],
["Yazılım Geliştirme Süreci 🗓️","Bir yazılım planlama, tasarım, oluşturma, test ve değerlendirme aşamalarıyla geliştirilir.",[
["❓","Problemi Belirle","Programın hangi sorunu çözeceği ve kimin kullanacağı belirlenir.","Küçük kardeşler için toplama oyunu."],
["🗒️","Planla","Amaç, kuklalar, kurallar ve iş bölümü planlanır.","Ayşe dekoru, Can kodları hazırlayacak."],
["✏️","Tasarla","Algoritma, akış şeması ve ekran taslağı hazırlanır.","Kâğıda oyun ekranını çizmek."],
["🧱","Oluştur","Tasarıma göre bloklar birleştirilir.","Kuklaları ve kodları eklemek."],
["🧪","Test Et","Program farklı durumlarda denenir.","Yanlış cevap verince ne oluyor?"],
["✅","Değerlendir ve Sun","Ürün ölçütlere göre değerlendirilir, sınıfa sunulur.","Rubrikle puanlamak."]],6],
["Test, Hata Ayıklama ve Değerlendirme 🐞","Program hatasız çalışana kadar test edilir ve hatalar ayıklanır.",[
["🔀","Sıralama Hatası","Bloklar yanlış sırada olduğu için program beklenenden farklı çalışır.","Konuşmadan önce gizlenen kukla."],
["🧱","Eksik Blok","Gerekli bir blok unutulmuştur.","“bekle” bloğu olmadığı için çok hızlı değişen kostüm."],
["❓","Yanlış Koşul","Koşul yanlış yazıldığı için karar hatalı verilir.","puan > 10 yerine puan < 10."],
["👀","Değişkeni İzle","Değişkenin değeri sahnede gösterilerek hata aranır.","Puanın nasıl değiştiğini görmek."],
["👥","Akran Değerlendirmesi","Arkadaşlar programı dener ve görüş bildirir.","“Oyunun kuralları belli değil.”"],
["📋","Ölçütler","Program amaca uygun mu, hatasız mı, özgün mü, kolay kullanılıyor mu?","Kontrol listesi, rubrik."]],7],
["Yapay Zekâ Destekli Ürün 🚦","Blok tabanlı ortamda, yapay zekâ ile çalışan bir ürün geliştirebiliriz.",[
["🎯","Gereksinimler","Ürünün ne yapacağı ve hangi ölçütleri karşılayacağı belirlenir.","Trafik işaretini tanıyıp uyarı vermek."],
["🧰","Araçlar","Blok tabanlı ortam ve yapay zekâ (makine öğrenmesi) uzantısı seçilir.","mBlock, PictoBlox."],
["🔌","Malzemeler","Kamera, robotik kart, LED, servo motor gibi malzemeler kullanılabilir.","Tanınan işarete göre yanan LED."],
["🗂️","Veri","Her sınıf için çok sayıda ve çeşitli örnek resim toplanır.","Farklı açı ve ışıkta “Dur” işareti."],
["🏷️","Sınıflar","Modelin tanıyacağı gruplardır.","Dur, Yaya geçidi, Okul geçidi."],
["📊","Güven Oranı","Modelin tahminden ne kadar emin olduğunu gösterir.","“Dur: %94”."]],8],
["Ürünü Oluşturma ve Çalıştırma 🛠️","Model eğitilir, bloklarla kullanılır ve ölçütlere göre çalışır hâle getirilir.",[
["🏋️","Modeli Eğit","Toplanan örneklerle model eğitilir.","Makine öğrenmesi uzantısında “Eğit”."],
["🧩","Bloklarla Kullan","Modelin sonucu koşul bloklarında kullanılır.","Eğer tanınan sınıf = Dur ise kırmızı LED’i yak."],
["🧪","Test Et","Ürün yeni resimlerle ve gerçek ortamda denenir.","Kameraya basılı işaret göstermek."],
["🎚️","İyileştir","Yanlış tanımalar için daha çok örnek eklenir, eşik değeri belirlenir.","Güven %80’in üzerindeyse tepki ver."],
["🎤","Sun","Ürün sınıfa tanıtılır; nasıl çalıştığı ve neler öğrenildiği anlatılır.","Proje sunumu."]],9]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Akış Şeması","Algoritmanın şekil ve oklarla gösterimi.","Başla – işlem – karar – bitir."],
["Algılama","Dokunma, renk, tuş gibi durumları kontrol eden bloklar.","Kenara dokunuyor mu?"],
["Blok Tabanlı Programlama","Komut bloklarını sürükleyip birleştirerek program yapma.","Scratch, mBlock."],
["Değişken","Değeri değişebilen bilgi kutusu.","puan, can."],
["Dekor","Sahnenin arka plan resmi.","Okul bahçesi dekoru."],
["Döngü","Blokların tekrar tekrar çalışması.","10 kez tekrarla."],
["Eşik Değeri","Tepki vermek için gereken en düşük güven oranı.","%80’in üzeri."],
["Fonksiyon","Belirli bir işi yapan, adla çağrılan blok grubu.","“zıpla” bloğu."],
["Güven Oranı","Modelin tahminden ne kadar emin olduğu.","Dur: %94."],
["Haber Salmak","Bir kuklanın diğerlerine mesaj göndermesi.","“oyun bitti” haberi."],
["Hata Ayıklama","Programdaki hatayı bulup düzeltme.","Yanlış koşulu düzeltmek."],
["İç İçe Döngü","Bir döngünün içinde başka bir döngü olması.","3 kez içinde 4 kez."],
["Koordinat","Sahnedeki konumu gösteren x ve y değerleri.","x: 0, y: 0 sahnenin ortası."],
["Kostüm","Kuklanın farklı görünümlerinden her biri.","Yürüyen kedinin iki kostümü."],
["Koşul","Doğru ya da yanlış olabilen ifade.","puan > 10"],
["Kukla","Sahnede hareket eden karakter.","Kedi kuklası."],
["Mantıksal Operatör","Koşulları birleştiren ve, veya, değil.","Süre > 0 ve anahtar = 1."],
["Olay Bloğu","Programın ne zaman çalışacağını belirleyen blok.","Yeşil bayrağa tıklanınca."],
["Operatör","Hesaplama ya da karşılaştırma yapan blok.","+, -, >, rastgele sayı."],
["Parametre","Fonksiyona verilen, değişebilen değer.","zıpla (yükseklik)."],
["Planlama","Projenin amacının, görevlerin ve iş bölümünün belirlenmesi.","Kim ne yapacak?"],
["Robotik Kart","LED, motor gibi parçaları programla kontrol eden kart.","Tanınan işarette LED yakmak."],
["Rubrik","Ölçütleri ve puanları gösteren değerlendirme tablosu.","Özgünlük: 3 puan."],
["Yapay Zekâ Destekli Ürün","Yapay zekâ ile çalışan ürün.","Trafik işareti tanıyan sistem."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta, 3 zor, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* BTY.6.6.1 · Blok tabanlı ortama giriş */
{o:0,d:1,s:"Okul bahçesi arka planı",t:"Arayüz",q:"Mert, blok tabanlı ortamda bir oyun yapıyor. Oyunun arka planında okul bahçesinin resminin görünmesini istiyor. Sahnenin arka planına eklenen bu resme ne ad verilir?",h:"Tiyatroda sahnenin arkasındaki resimli perde…",a:"<em>Dekor</em>"},
{o:0,d:2,s:"Sahnenin ortası",t:"Koordinat",q:"Kukla sahnede sağa gidince x, yukarı gidince y değeri artıyor. Görseldeki tabloda bazı konumların koordinatları verilmiştir. Kukla sahnenin tam ortasındayken x ve y değerleri kaçtır?",h:"Orta nokta, sağ ile sol arasında <em>sıfır</em> noktasıdır…",a:"<em>x: 0, y: 0</em>",g:{tur:"tablo",veri:[["Konum","x","y"],["Ortanın sağı","100","0"],["Ortanın üstü","0","100"],["Sahnenin ortası","?","?"]],gen:[150,60,60]}},
/* BTY.6.6.1 · Hareket, görünüm ve olay blokları */
{o:1,d:1,s:"Boşluk tuşuyla zıplayan kedi",t:"Olay Bloğu",q:"Görseldeki programda kedi “Hop!” diyerek ileri gidiyor. Ancak yeşil bayrağa tıklandığında kedi hiç hareket etmiyor. Bu program ne zaman çalışır?",h:"En üstteki <em>olay</em> bloğuna bak…",a:"<em>Boşluk tuşuna basıldığında</em> çalışır.",g:{tur:"pencere",baslik:"Zıplayan Kedi",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Kontrol","#ffbf00"]],bloklar:[{t:"boşluk tuşuna basılınca",renk:"#ffab19",olay:1},{t:"10 adım git",renk:"#4c97ff",girinti:0},{t:"Hop! de",renk:"#9966ff",girinti:0}]}},
{o:1,d:2,s:"Süzülen kedi",t:"Hareket",q:"Görseldeki programda kedi önce bir konuma gidiyor, sonra işaretli blokla hareket ediyor. Yeşil bayrağa tıklanınca kedi nereden nereye ve nasıl hareket eder?",h:"x artarsa kukla <em>sağa</em> gider; “süzül” kayarak gitmektir…",a:"Kedi sahnenin <em>ortasından</em> (x: 0) <em>sağa doğru</em> (x: 200) <em>2 saniyede kayarak</em> gider.",g:{tur:"pencere",baslik:"Süzülme",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Kontrol","#ffbf00"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"x: 0 y: 0 konumuna git",renk:"#4c97ff",girinti:0},{t:"2 saniyede x: 200 y: 0 konumuna süzül",renk:"#4c97ff",girinti:0,vurgu:1}]}},
/* BTY.6.6.1 · Döngüler */
{o:2,d:1,s:"Değişen kostüm",t:"Döngü",q:"Görseldeki program kedinin yürüyormuş gibi görünmesini sağlıyor. Kedi her seferinde bir sonraki kostümüne geçiyor. Yeşil bayrağa tıklanınca kedinin kostümü kaç kez değişir?",h:"Döngü bloğundaki <em>sayıya</em> bak…",a:"<em>10 kez</em> değişir.",g:{tur:"pencere",baslik:"Yürüyen Kedi",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Kontrol","#ffbf00"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"10 kez tekrarla",renk:"#ffbf00",girinti:0},{t:"sonraki kostüm",renk:"#9966ff",girinti:1},{t:"0.2 saniye bekle",renk:"#ffbf00",girinti:1}]}},
{o:2,d:2,s:"Hiç durmayan müzik",t:"Döngü",q:"Ece oyununda arka plan müziğinin oyun boyunca hiç durmadan çalmasını istiyor. Görseldeki programda “?” ile gösterilen yere bir döngü bloğu koyacak. Ece hangi döngü bloğunu kullanmalıdır?",h:"Oyun durdurulana kadar <em>hiç bitmeyen</em> döngü…",a:"<em>Sürekli tekrarla</em> bloğu.",g:{tur:"pencere",baslik:"Oyun Müziği",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Ses","#cf63cf"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:" ? ",renk:"#ffbf00",girinti:0,vurgu:1},{t:"müzik sesini bitene kadar çal",renk:"#cf63cf",girinti:1}]}},
{o:2,d:2,s:"Kenara kadar",t:"Döngü",q:"Görseldeki programda kedi 5’er adım ilerliyor. Yürüyüş bir koşula bağlı olarak sona eriyor. Kedi ne zaman durur?",h:"“… <em>olana kadar</em> tekrarla”…",a:"Sahnenin <em>kenarına değdiğinde</em> durur.",g:{tur:"pencere",baslik:"Yürüyüş",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Kontrol","#ffbf00"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"kenara değene kadar tekrarla",renk:"#ffbf00",girinti:0},{t:"5 adım git",renk:"#4c97ff",girinti:1}]}},
{o:2,d:3,s:"İç içe tekrar",t:"İç İçe Döngü",q:"Görseldeki programda bir döngünün içinde başka bir döngü vardır. İçteki döngüde zıplama sesi çalınıyor. Yeşil bayrağa tıklanınca zıplama sesi toplam kaç kez çalar?",h:"Dış döngünün her turunda iç döngü <em>baştan</em> çalışır…",a:"3 × 4 = <em>12 kez</em> çalar.",g:{tur:"pencere",baslik:"Zıplama Sesi",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Ses","#cf63cf"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"3 kez tekrarla",renk:"#ffbf00",girinti:0},{t:"4 kez tekrarla",renk:"#ffbf00",girinti:1},{t:"zıpla sesini çal",renk:"#cf63cf",girinti:2}]}},
/* BTY.6.6.1 · Koşul (karar) blokları */
{o:3,d:1,s:"Kırmızı çizgi",t:"Koşul",q:"Bir labirent oyununda duvarlar kırmızı renkte. Görseldeki program kedinin duvara çarpıp çarpmadığını sürekli kontrol ediyor. Kedi kırmızı renge dokununca ne olur?",h:"“Eğer … ise” bloğunun <em>içindeki</em> bloklara bak…",a:"Kedi <em>“Yandın!”</em> der ve <em>başlangıç noktasına</em> (x: -200, y: 0) döner.",g:{tur:"pencere",baslik:"Labirent",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"sürekli tekrarla",renk:"#ffbf00",girinti:0},{t:"eğer kırmızı renge dokunuyor ise",renk:"#ffbf00",girinti:1},{t:"Yandın! de",renk:"#9966ff",girinti:2},{t:"x: -200 y: 0 konumuna git",renk:"#4c97ff",girinti:2}]}},
{o:3,d:2,s:"Kazandın mı?",t:"Eğer – Değilse",q:"Görseldeki program oyun sonunda puana göre mesaj veriyor. Puan 10’dan büyükse bir mesaj, değilse başka bir mesaj gösteriliyor. Puanı 8 olan oyuncu için kukla ne der?",h:"8, 10’dan büyük mü? Değilse hangi yol?",a:"<em>“Tekrar dene!”</em> der. (8, 10’dan büyük olmadığı için “değilse” bölümü çalışır.)",g:{tur:"pencere",baslik:"Sonuç",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"eğer puan > 10 ise",renk:"#ffbf00",girinti:0},{t:"Kazandın! de",renk:"#9966ff",girinti:1},{t:"değilse",renk:"#ffbf00",girinti:0},{t:"Tekrar dene! de",renk:"#9966ff",girinti:1}]}},
{o:3,d:2,s:"Köpekbalığına dokunan balık",t:"Koşul ve Algılama",q:"Deniz bir balık oyunu yapıyor. Oyuncunun yönettiği balık köpekbalığına değdiğinde oyunun bitmesini istiyor. Bu kontrol için hangi tür bloklar kullanılmalıdır?",h:"<em>Eğer</em> … <em>dokunuyor</em> ise…",a:"<em>Koşul bloğu</em> (eğer … ise) ile <em>algılama bloğu</em> (köpekbalığına dokunuyor mu?) birlikte kullanılır; içine “tümünü durdur” eklenir."},
{o:3,d:3,s:"İki koşullu kapı",t:"Mantıksal Operatör",q:"Görseldeki kaçış oyununda kapı, iki koşul “ve” ile birleştirilerek açılıyor. Oyuncu bir koşulu sağlasa da kapı açılmıyor. Kapının açılması için hangi iki koşul birlikte doğru olmalıdır?",h:"“<em>ve</em>” operatöründe iki koşul da doğru olmalı…",a:"<em>Süre 0’dan büyük</em> olmalı <em>ve</em> <em>anahtar alınmış</em> (anahtar = 1) olmalıdır.",g:{tur:"pencere",baslik:"Kaçış Oyunu",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"sürekli tekrarla",renk:"#ffbf00",girinti:0},{t:"eğer (süre > 0) ve (anahtar = 1) ise",renk:"#ffbf00",girinti:1},{t:"Kapı açıldı! de",renk:"#9966ff",girinti:2}]}},
/* BTY.6.6.1 · Değişkenler ve operatörler */
{o:4,d:1,s:"Kalan canlar",t:"Değişken",q:"Selin’in oyununda oyuncunun 3 canı var. Oyuncu her düşmana çarptığında canı 1 azalıyor ve kalan can sahnede görünüyor. Kalan can sayısını saklamak için ne oluşturulmalıdır?",h:"Değeri oyun boyunca <em>değişen</em> bir bilgi…",a:"<em>“can” adlı bir değişken</em> oluşturulmalıdır."},
{o:4,d:2,s:"Puan kaç oldu?",t:"Değişken",q:"Görseldeki programda puan önce 0 yapılıyor, sonra bir döngüyle artırılıyor. Döngü her çalıştığında puan 2 artıyor. Program bittiğinde puan kaç olur?",h:"Kaç kez tekrar ediyor? Her seferinde kaç artıyor?",a:"5 × 2 = <em>10</em>",g:{tur:"pencere",baslik:"Puan",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"puan’ı 0 yap",renk:"#ff8c1a",girinti:0},{t:"5 kez tekrarla",renk:"#ffbf00",girinti:0},{t:"puan’ı 2 değiştir",renk:"#ff8c1a",girinti:1}]}},
{o:4,d:2,s:"Zar atan kukla",t:"Operatörler",q:"Kerem kuklaya tıklandığında zar atılmasını istiyor. Görseldeki programda zar değişkenine her tıklamada farklı bir sayı veriliyor. Bu sayının 1 ile 6 arasında rastgele seçilmesini sağlayan blok hangi kategoridedir?",h:"Hesaplama ve <em>rastgele</em> sayı blokları…",a:"<em>Operatörler</em> kategorisindedir (“1 ile 6 arasında rastgele sayı” bloğu).",g:{tur:"pencere",baslik:"Zar",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Görünüm","#9966ff"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"bu kukla tıklandığında",renk:"#ffab19",olay:1},{t:"zar’ı (1 ile 6 arasında rastgele sayı) yap",renk:"#ff8c1a",girinti:0},{t:"zar de",renk:"#9966ff",girinti:0}]}},
{o:4,d:3,s:"Geri sayım",t:"Değişken ve Döngü",q:"Görseldeki program bir oyun için süre tutuyor. Süre 30’dan başlıyor ve her saniye değişiyor. Bu program ne yapar ve “Süre bitti!” ne zaman söylenir?",h:"Süre her saniye <em>1 azalıyor</em>…",a:"30’dan <em>geriye doğru sayar</em>; süre 0 olunca, yani <em>yaklaşık 30 saniye sonra</em> “Süre bitti!” der.",g:{tur:"pencere",baslik:"Geri Sayım",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Operatörler","#59c059"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"süre’yi 30 yap",renk:"#ff8c1a",girinti:0},{t:"süre = 0 olana kadar tekrarla",renk:"#ffbf00",girinti:0},{t:"1 saniye bekle",renk:"#ffbf00",girinti:1},{t:"süre’yi -1 değiştir",renk:"#ff8c1a",girinti:1},{t:"Süre bitti! de",renk:"#9966ff",girinti:0}]}},
/* BTY.6.6.1 · Fonksiyonlar */
{o:5,d:2,s:"zıpla bloğu",t:"Fonksiyon",q:"Görseldeki programda “zıpla” adıyla yeni bir blok tanımlanmış ve boşluk tuşuna basılınca bu blok kullanılıyor. Kuklanın zıplama hareketi bu blokla tek komut gibi yapılıyor. Belirli bir işi yapan ve adıyla çağrılan bu blok grubuna ne ad verilir?",h:"“Bloklarım” bölümünde oluşturulur…",a:"<em>Fonksiyon</em> (Bloklarım ile tanımlanan blok).",g:{tur:"pencere",baslik:"Bloklarım",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Kontrol","#ffbf00"],["Bloklarım","#ff6680"]],bloklar:[{t:"tanımla: zıpla",renk:"#ff6680",girinti:0,vurgu:1},{t:"y’yi 50 değiştir",renk:"#4c97ff",girinti:1},{t:"0.3 saniye bekle",renk:"#ffbf00",girinti:1},{t:"y’yi -50 değiştir",renk:"#4c97ff",girinti:1},{t:"boşluk tuşuna basılınca",renk:"#ffab19",olay:1},{t:"zıpla",renk:"#ff6680",girinti:0}]}},
{o:5,d:3,s:"Neden fonksiyon?",t:"Fonksiyon",q:"Ayşe’nin oyununda üç farklı kukla da aynı şekilde zıplıyor. Ayşe zıplama bloklarını her kuklaya ayrı ayrı yazmak yerine bir “zıpla” fonksiyonu oluşturuyor. Fonksiyon kullanmanın iki faydasını yazınız.",h:"Aynı blokları <em>kaç kez</em> yazmak gerekirdi? Hata olsa?",a:"Aynı blokları <em>tekrar yazmaya gerek kalmaz</em>, program <em>kısa ve anlaşılır</em> olur, bir hata <em>tek yerde düzeltilir</em>."},
/* BTY.6.6.2 · Yazılım geliştirme süreci: planlama ve tasarım */
{o:6,d:1,s:"Şekillerle algoritma",t:"Tasarım",q:"Bir grup, bilgi yarışması oyunu yapmadan önce algoritmasını görseldeki gibi şekil ve oklarla gösteriyor. Programın adımlarının şekiller ve oklarla gösterildiği bu çizime ne ad verilir?",h:"Adımlar okların <em>akışıyla</em> ilerliyor…",a:"<em>Akış şeması</em>",g:{tur:"akis",adimlar:[{t:"Başla",tip:"bas"},{t:"Soruyu sor",tip:"gc"},{t:"Cevap doğru mu?",tip:"karar",hayir:"“Tekrar dene” de"},{t:"Puanı 1 artır",tip:"islem"},{t:"Bitir",tip:"bas"}]}},
{o:6,d:2,s:"Grup projesinin planı",t:"Planlama",q:"6/A sınıfı dört kişilik gruplar hâlinde küçük kardeşleri için bir toplama oyunu geliştirecek. Öğretmen, bloklara başlamadan önce her grubun bir plan hazırlamasını istiyor. Planlama aşamasında yapılması gereken iki şeyi yazınız.",h:"Oyun <em>ne</em> yapacak? Grupta <em>kim</em> ne yapacak?",a:"Oyunun <em>amacı ve kuralları</em> belirlenir, <em>kuklalar ve sahne</em> seçilir, <em>iş bölümü</em> yapılır, zaman planı hazırlanır."},
{o:6,d:2,f:1,s:"Tek başına mı, grupla mı?",t:"Fikir Sorusu",q:"Okulda bir yazılım projesi yarışması düzenleniyor. Bazı öğrenciler projeyi tek başına geliştirmek, bazıları ise grupla çalışmak istiyor. Sizce bir yazılım projesini grupla mı, tek başına mı geliştirmek daha iyidir? Nedenini yazınız.",h:"<em>İş bölümü</em>… <em>Kendi hızında</em> çalışmak…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.6.2 · Test, hata ayıklama ve değerlendirme */
{o:7,d:2,s:"Hemen kaybolan kedi",t:"Hata Ayıklama",q:"Can, kedinin görünüp “Merhaba!” dedikten sonra gizlenmesini istiyor. Ancak görseldeki programı çalıştırınca kedi göründüğü anda kayboluyor ve “Merhaba!” yazısı okunamıyor. Programdaki hata nedir? Nasıl düzeltilmelidir?",h:"Kedi konuştuktan sonra <em>ne kadar</em> bekliyor?",a:"“Merhaba! de” ile “gizle” arasında <em>bekleme yoktur</em>. “<em>Merhaba! de 2 saniye</em>” bloğu ya da “2 saniye bekle” bloğu kullanılmalıdır.",g:{tur:"pencere",baslik:"Selamlama",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Kontrol","#ffbf00"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"göster",renk:"#9966ff",girinti:0},{t:"Merhaba! de",renk:"#9966ff",girinti:0},{t:"gizle",renk:"#9966ff",girinti:0,vurgu:1}]}},
{o:7,d:3,s:"Sahnede görünen değişken",t:"Hata Ayıklama",q:"Zeynep’in oyununda araba bazen çok hızlı, bazen çok yavaş gidiyor. Zeynep hız değişkeninin sahnede görünmesini sağlıyor ve oyunu oynarken bu değeri izliyor. Zeynep bunu neden yapıyor olabilir?",h:"Hatayı bulmak için değerin nasıl <em>değiştiğini</em> görmek…",a:"<em>Hatayı bulmak</em> için. Değişkenin değerini izleyerek hızın nerede yanlış değiştiğini anlayabilir (<em>hata ayıklama</em>)."},
/* BTY.6.6.3 · Yapay zekâ destekli ürün: gereksinim ve araçlar */
{o:8,d:2,s:"Trafik işareti projesi",t:"Araç ve Malzeme",q:"Sınıf, kameraya gösterilen trafik işaretini tanıyıp uyarı veren bir ürün geliştirecek. Ürün “Dur” işaretini görünce kırmızı ışık yakacak. Bu ürün için gereken iki araç ya da malzemeyi yazınız.",h:"Programı nerede yapacaklar? İşareti ne <em>görecek</em>? Işığı ne <em>yakacak</em>?",a:"Örnek: <em>Blok tabanlı ortam</em> ve <em>makine öğrenmesi uzantısı</em>, <em>kamera</em>, <em>robotik kart</em> ve <em>LED</em>."},
{o:8,d:3,s:"İki resimle model",t:"Veri",q:"Bir grup trafik işaretlerini tanıyan modeline görseldeki gibi her işaret için yalnızca 2 resim yükledi. Model test edilirken işaretleri çoğu zaman karıştırıyor. Modelin daha doğru çalışması için ne yapılmalıdır?",h:"Her sınıfta <em>kaç</em> örnek var?",a:"Her işaret için <em>çok sayıda ve çeşitli</em> (farklı açı, ışık, uzaklık) resim eklenip model <em>yeniden eğitilmelidir</em>.",g:{tur:"pencere",baslik:"Makine Öğrenmesi",renk:"#7048e8",govde:"model",siniflar:[{ad:"Dur",n:2,uyari:1},{ad:"Yaya geçidi",n:2,uyari:1},{ad:"Okul geçidi",n:2,uyari:1}],sonuc:[{ad:"Dur",yuzde:40},{ad:"Yaya",yuzde:35},{ad:"Okul",yuzde:25}]}},
{o:8,d:2,f:1,s:"Sürücüsüz araçlar",t:"Fikir Sorusu",q:"Trafik işaretlerini yapay zekâ ile tanıyan sürücüsüz araçlar bazı şehirlerde denenmeye başladı. Bazı insanlar bu araçların kazaları azaltacağını, bazıları ise tehlikeli olabileceğini düşünüyor. Sizce sürücüsüz araçlar trafikte güvenli olur mu? Nedenini yazınız.",h:"Yapay zekâ <em>yorulmaz</em>… ama <em>yanılabilir</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.6.3 · Yapay zekâ destekli ürünü oluşturma */
{o:9,d:2,s:"Dur işaretinde kırmızı ışık",t:"Ürünü Çalıştırma",q:"Görseldeki program, kameraya gösterilen trafik işaretini makine öğrenmesi modeliyle tanıyor. Program robotik karta bağlı ışığı da kontrol ediyor. Kameraya “Dur” işareti gösterilince ne olur?",h:"“Eğer … ise” bloğunun <em>içine</em> bak…",a:"<em>Kırmızı LED yanar</em> ve kukla <em>“Dur!”</em> der.",g:{tur:"pencere",baslik:"Trafik Asistanı",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Makine Öğrenmesi","#0fbd8c"],["Robotik Kart","#0d8bd9"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"sürekli tekrarla",renk:"#ffbf00",girinti:0},{t:"eğer tanınan sınıf = Dur ise",renk:"#ffbf00",girinti:1},{t:"kırmızı LED’i yak",renk:"#0d8bd9",girinti:2},{t:"Dur! de",renk:"#9966ff",girinti:2}]}},
{o:9,d:3,s:"Kararsız model",t:"İyileştirme",q:"Ürün test edilirken model “Okul geçidi” işaretini bazen “Yaya geçidi” sanıyor. Model bu işaretler için yalnızca %55 güven oranı veriyor ve yanlış uyarılar oluyor. Ürünün daha doğru çalışması için iki öneri yazınız.",h:"Daha çok <em>örnek</em>… Tepki vermek için bir <em>eşik</em>…",a:"Bu iki işaret için <em>daha çok ve çeşitli örnek</em> eklenip model yeniden eğitilmeli; ürün yalnızca güven oranı belirli bir <em>eşiğin</em> (ör. %80) üzerindeyken tepki vermelidir."}];
