/* ============================================================
   BTY 6. Sınıf · 2. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: konu grubu sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={
vaka:[
{o:0,b:"Kaybolan Kukla",v:"Ali, kedisini sahnede x: 400, y: 0 konumuna gönderdi. Yeşil bayrağa tıklayınca kedi sahnede görünmüyor, yalnızca bir parçası kenarda kalıyor.",i:["Sahnenin ortası x: 0, y: 0’dır.","Sahne genişliği sınırlıdır; x değerleri yaklaşık -240 ile 240 arasındadır.","400 bu sınırın dışında kalır."],q:"Kedi neden görünmüyor?",c:["x değeri sahnenin sınırının dışında kaldı.","Kedinin kostümü yok.","Bilgisayarın sesi kapalı."],d:0,a:"Koordinatlar sahnenin sınırları içinde seçilmelidir."},
{o:2,b:"Bitmeyen Selam",v:"Zeynep kedinin 3 kez “Merhaba!” demesini istiyor. “Merhaba! de 1 saniye” bloğunu “sürekli tekrarla” bloğunun içine koyuyor. Kedi hiç susmuyor.",i:["Sürekli tekrarla, program durdurulana kadar çalışır.","Zeynep belirli sayıda tekrar istiyor.","“3 kez tekrarla” bloğu kullanılmalıydı."],q:"Hata nedir?",c:["Yanlış döngü seçildi; “3 kez tekrarla” kullanılmalıydı.","Kedinin kostümü yanlış.","Mesaj çok kısa."],d:0,a:"Belirli sayıda tekrar için “… kez tekrarla”, sürekli tekrar için “sürekli tekrarla” kullanılır."},
{o:3,b:"Hep Kazanan Oyuncu",v:"Burak’ın oyununda puanı 10’dan küçük olan oyuncular da “Kazandın!” mesajı alıyor. Burak koşul bloğuna “puan < 10” yazmış.",i:["Kazanmak için puanın 10’dan büyük olması gerekiyordu.","Burak karşılaştırma işaretini ters yazmış.","Koşul “puan > 10” olmalıydı."],q:"Programdaki hata hangisidir?",c:["Koşulda yanlış karşılaştırma işareti kullanılmış.","Döngü eksik.","Kukla yanlış seçilmiş."],d:0,a:"Yanlış yazılan koşul, programın yanlış karar vermesine yol açar."},
{o:4,b:"Sıfırlanmayan Puan",v:"Defne oyununu ikinci kez başlattığında puan 0’dan değil, önceki oyunun puanından başlıyor.",i:["Puan bir değişkendir; değeri saklanır.","Oyun başında puana yeni bir değer verilmemiş.","Yeşil bayrağa tıklanınca “puan’ı 0 yap” bloğu çalışmalıydı."],q:"Defne ne eklemelidir?",c:["Oyunun başına “puan’ı 0 yap” bloğu","Daha çok kukla","Yeni bir dekor"],d:0,a:"Değişkenler programın başında başlangıç değerine ayarlanmalıdır."},
{o:7,b:"Çok Hızlı Kostüm",v:"Kerem kuşun kanat çırpmasını istiyor. Kostüm değiştirme bloğunu bir döngüye koyuyor ama kuş titriyormuş gibi görünüyor; kanatlar fark edilmiyor.",i:["Döngü çok hızlı çalışıyor.","Kostümler arasında hiç bekleme yok.","Döngünün içine kısa bir “bekle” bloğu eklenmeli."],q:"Hata nasıl ayıklanır?",c:["Döngüye “0.2 saniye bekle” bloğu eklenir.","Kuş silinir.","Döngü kaldırılır, kostüm hiç değişmez."],d:0,a:"Eksik blok hatası; test edip gözlemleyerek bulunur ve düzeltilir."},
{o:9,b:"Gece Çalışmayan Ürün",v:"Trafik asistanı sınıfta çok iyi çalışıyor. Akşam loş ışıkta denendiğinde “Dur” işaretini tanıyamıyor.",i:["Model yalnızca aydınlık ortamda çekilmiş resimlerle eğitildi.","Model görmediği koşullarda zorlanır.","Farklı ışık koşullarında örnekler eklenmeli."],q:"Ürün nasıl iyileştirilir?",c:["Loş ışıkta çekilmiş örnekler ekleyip modeli yeniden eğitmek","Kamerayı kapatmak","LED’i söküp atmak"],d:0,a:"Veri çeşitli olmalıdır; ürün gerçek koşullarda test edilerek iyileştirilir."}
],

dy:[
{o:0,i:"Sahnenin arka plan resmine dekor denir.",d:true,a:"Dekor sahnenin arka planıdır."},
{o:0,i:"Sahnenin tam ortası x: 0, y: 0’dır.",d:true,a:"x sağ-sol, y yukarı-aşağı konumu gösterir."},
{o:1,i:"“Yeşil bayrağa tıklanınca” bir hareket bloğudur.",d:false,a:"Bu bir olay bloğudur."},
{o:1,i:"“Süzül” bloğu kuklayı belirtilen sürede kayarak götürür.",d:true,a:"Örnek: 2 saniyede x: 200’e süzül."},
{o:2,i:"3 kez tekrarla içinde 4 kez tekrarla varsa iç bloklar 7 kez çalışır.",d:false,a:"Tekrar sayıları çarpılır: 3 × 4 = 12."},
{o:2,i:"Sürekli tekrarla, program durdurulana kadar çalışır.",d:true,a:"Oyun müziği için uygundur."},
{o:3,i:"“Eğer – ise – değilse” bloğunda koşul yanlışsa “değilse” bölümü çalışır.",d:true,a:"Koşul doğruysa ilk bölüm, yanlışsa ikinci bölüm çalışır."},
{o:3,i:"“ve” operatöründe koşullardan birinin doğru olması yeterlidir.",d:false,a:"“ve”de ikisi de doğru olmalı; “veya”da biri yeterli."},
{o:4,i:"“puan’ı 2 değiştir” bloğu puanı 2 artırır.",d:true,a:"Değiştir, değişkene verilen sayıyı ekler."},
{o:5,i:"Fonksiyon kullanmak programı uzatır ve karmaşıklaştırır.",d:false,a:"Fonksiyonlar programı kısaltır ve anlaşılır yapar."},
{o:6,i:"Yazılım geliştirmede önce planlama yapılır.",d:true,a:"Planla – tasarla – oluştur – test et – değerlendir."},
{o:7,i:"Değişkeni sahnede göstermek hata ayıklamaya yardım edebilir.",d:true,a:"Değerin nasıl değiştiği izlenir."},
{o:8,i:"Yapay zekâ modeli için her sınıfa tek bir örnek resim yeterlidir.",d:false,a:"Çok sayıda ve çeşitli örnek gerekir."},
{o:9,i:"Güven oranı, modelin tahminden ne kadar emin olduğunu gösterir.",d:true,a:"Örnek: Dur %94."}
],

test:[
{o:0,s:"Kedinin yürürken farklı görünmesi için iki resmi var.",q:"Bu resimlere ne ad verilir?",c:["Kostüm","Dekor","Sahne","Değişken"],d:0,a:"Kuklanın farklı görünümleri kostümdür."},
{o:1,s:"Oyun bittiğinde kedi diğer kuklalara “oyun bitti” mesajı gönderiyor.",q:"Hangi blok kullanılır?",c:["Haber sal","Süzül","Dön","Rastgele sayı"],d:0,a:"Haber sal bloğu kuklalar arasında mesaj gönderir."},
{o:2,s:"Kedi kare çizecek: 100 adım git, 90 derece dön.",q:"Bu iki blok döngüde kaç kez tekrarlanmalı?",c:["4","2","3","90"],d:0,a:"Karenin 4 kenarı vardır."},
{o:3,s:"Oyuncu yukarı ok tuşuna basıyor mu, kontrol edilecek.",q:"Bu kontrol hangi kategoridedir?",c:["Algılama","Görünüm","Ses","Kalem"],d:0,a:"Tuş, dokunma, renk kontrolleri algılamadadır."},
{o:3,s:"Kapı, oyuncu anahtarı aldıysa VEYA şifreyi bildiyse açılacak.",q:"Kaç koşulun doğru olması yeterlidir?",c:["En az biri","İkisi de","Hiçbiri","Üçü de"],d:0,a:"“veya”da koşullardan biri yeterlidir."},
{o:4,s:"Can değişkeni 3. Oyuncu 2 kez düşmana çarpıyor; her çarpmada can -1 değişiyor.",q:"Kalan can kaçtır?",c:["1","2","3","5"],d:0,a:"3 - 2 = 1."},
{o:5,s:"Programda “dans et” adlı bir blok oluşturulacak.",q:"Hangi bölüm kullanılır?",c:["Bloklarım","Görünüm","Sesler","Dekor"],d:0,a:"Yeni bloklar Bloklarım bölümünde tanımlanır."},
{o:6,s:"Grup, oyunun ekranını kâğıda çiziyor ve algoritmasını yazıyor.",q:"Bu hangi aşamadır?",c:["Tasarım","Sunum","Test","Değerlendirme"],d:0,a:"Algoritma ve ekran taslağı tasarım aşamasındadır."},
{o:7,s:"Bir oyunu puanlamak için ölçütlerin ve puanların yazdığı tablo kullanılıyor.",q:"Bu tabloya ne ad verilir?",c:["Rubrik","Dekor","Kostüm","Döngü"],d:0,a:"Rubrik bir değerlendirme aracıdır."},
{o:8,s:"Trafik işareti tanıyan ürün için modelin tanıyacağı gruplar belirleniyor.",q:"“Dur”, “Yaya geçidi” gibi gruplara ne ad verilir?",c:["Sınıf","Dekor","Kostüm","Operatör"],d:0,a:"Modelin ayırdığı gruplar sınıftır."},
{o:9,s:"Model “Dur” işaretini %95 güvenle tanıdı.",q:"Ürün ne yapmalıdır?",c:["Kırmızı LED’i yakıp uyarı vermeli","Hiçbir şey yapmamalı","Yeşil LED’i yakmalı","Programı silmeli"],d:0,a:"Model sonucu koşul bloklarında kullanılır."}
],

klasik:[
{o:0,q:"Blok tabanlı programlama ortamının üç bölümünü yaz ve ne işe yaradıklarını açıkla.",ornek:"Sahne: sonucun görüldüğü yer. Kod alanı: blokların birleştirildiği yer. Blok kategorileri: blokların gruplandığı yer.",k:["Üç bölüm yazdım","Görevlerini açıkladım","Kavramları doğru kullandım"]},
{o:2,q:"Döngü kullanmanın programa iki faydasını yaz. Bir döngü örneği ver.",ornek:"Aynı blokları tekrar yazmayız, program kısa ve düzenli olur. Örnek: 4 kez tekrarla 100 adım git, 90 derece dön.",k:["İki fayda yazdım","Bir döngü örneği verdim","Örnek doğru"]},
{o:3,q:"Bir oyunda koşul blokları neden kullanılır? Bir örnekle açıkla.",ornek:"Programın duruma göre karar vermesi için kullanılır. Örnek: Eğer kedi kırmızıya dokunursa “Yandın!” der ve başa döner.",k:["Koşulun görevini yazdım","Örnek verdim","Örnekte koşul ve sonuç var"]},
{o:4,q:"Bir oyunda kullanabileceğin iki değişkeni yaz ve ne işe yarayacaklarını açıkla.",ornek:"puan: toplanan elmaları sayar. süre: oyunun ne kadar kaldığını gösterir.",k:["İki değişken yazdım","Görevlerini açıkladım","Değişkenler oyuna uygun"]},
{o:6,q:"Yazılım geliştirme sürecinin aşamalarını sırayla yaz.",ornek:"Problemi belirleme ve planlama, tasarım, oluşturma, test etme ve hata ayıklama, değerlendirme ve sunum.",k:["Planlama ve tasarımı yazdım","Oluşturma ve testi yazdım","Değerlendirmeyi yazdım"]},
{o:8,q:"Yapay zekâ destekli bir ürün fikri yaz. Gereken araç ve malzemeleri belirt.",ornek:"Geri dönüşüm atıklarını ayıran ürün: blok tabanlı ortam, makine öğrenmesi uzantısı, kamera, robotik kart ve servo motor.",k:["Bir ürün fikri yazdım","Araçları yazdım","Malzemeleri yazdım"]},
{o:9,q:"Yapay zekâ destekli ürünün doğru çalıştığını nasıl test edersin? İki yol yaz.",ornek:"Kameraya farklı açı ve ışıkta işaretler gösteririm, güven oranlarını kontrol ederim, arkadaşlarımın denemesini isterim.",k:["Bir test yolu yazdım","İkinci test yolunu yazdım","İyileştirme önerisi verdim"]}
],

esles:[
{b:"Set 1 · Ortam ve bloklar",c:[["Sahne","Sonucun görüldüğü alan"],["Dekor","Sahnenin arka plan resmi"],["Kostüm","Kuklanın farklı görünümü"],["Olay bloğu","Programın ne zaman çalışacağını belirler"],["Haber sal","Kuklalar arasında mesaj gönderir"]]},
{b:"Set 2 · Program yapıları",c:[["Döngü","Blokları tekrar tekrar çalıştırır"],["Eğer – ise","Koşul doğruysa çalışır"],["Değişken","Değeri değişen bilgiyi saklar"],["Rastgele sayı","İki sayı arasında rastgele değer verir"],["Fonksiyon","Adla çağrılan blok grubu"]]},
{b:"Set 3 · Süreç ve yapay zekâ",c:[["Planlama","Amaç ve iş bölümünü belirleme"],["Hata ayıklama","Hatayı bulup düzeltme"],["Rubrik","Değerlendirme tablosu"],["Güven oranı","Modelin tahminden ne kadar emin olduğu"],["Robotik kart","LED ve motorları kontrol eder"]]}
],

bosluk:[
{b:"Ortam ve döngüler",h:["dekor","kostüm","olay","sürekli tekrarla","süzül","değişken"],s:[{m:"Sahnenin arka plan resmine ___ denir.",d:"dekor"},{m:"Kuklanın farklı görünümlerine ___ denir.",d:"kostüm"},{m:"“Yeşil bayrağa tıklanınca” bir ___ bloğudur.",d:"olay"},{m:"Oyun boyunca çalan müzik için ___ bloğu kullanılır.",d:"sürekli tekrarla"},{m:"Kuklayı belirli sürede kayarak götüren blok ___ bloğudur.",d:"süzül"}]},
{b:"Koşul, değişken ve fonksiyon",h:["değilse","ve","değişken","operatörler","fonksiyon","dekor"],s:[{m:"Koşul yanlış olduğunda “___” bölümündeki bloklar çalışır.",d:"değilse"},{m:"İki koşulun da doğru olması gerektiğinde “___” operatörü kullanılır.",d:"ve"},{m:"Puanı saklamak için bir ___ oluşturulur.",d:"değişken"},{m:"Rastgele sayı bloğu ___ kategorisindedir.",d:"operatörler"},{m:"Adla çağrılan blok grubuna ___ denir.",d:"fonksiyon"}]},
{b:"Süreç ve yapay zekâ",h:["planlama","test","rubrik","sınıf","güven oranı","kostüm"],s:[{m:"Yazılım geliştirme süreci ___ ile başlar.",d:"planlama"},{m:"Programı farklı durumlarda denemeye ___ etme denir.",d:"test"},{m:"Ölçüt ve puanların yazdığı değerlendirme tablosuna ___ denir.",d:"rubrik"},{m:"Modelin tanıdığı “Dur”, “Yaya geçidi” gibi gruplara ___ denir.",d:"sınıf"},{m:"Modelin tahminden ne kadar emin olduğunu ___ gösterir.",d:"güven oranı"}]}
],

sira:[
{b:"Kare çizme",y:"Kedi kalemle kare çizecek. Blokları doğru sıraya koy.",s:["yeşil bayrağa tıklanınca","kalemi bastır","4 kez tekrarla","100 adım git","90 derece dön"]},
{b:"Yazılım geliştirme",y:"Bir oyun projesi geliştireceksiniz. Aşamaları sırala.",s:["Problemi belirle ve planla","Algoritmayı ve ekranı tasarla","Blokları birleştir","Test et ve hataları ayıkla","Değerlendir ve sun"]},
{b:"Trafik asistanı",y:"Yapay zekâ destekli trafik asistanı yapacaksınız. Adımları sırala.",s:["Sınıfları belirle","Her işaret için örnek resimler topla","Modeli eğit","Modeli bloklarla ve LED ile kullan","Ürünü test edip iyileştir"]}
]
};
