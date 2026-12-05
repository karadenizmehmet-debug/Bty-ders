/* ============================================================
   7. Sınıf Yapay Zekâ · 1. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: öğrenme çıktısı sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={

/* ---------- 🔍 BİLİM DEDEKTİFİ ---------- */
vaka:[
{o:0,b:"Kuşu Tanımayan Uygulama",
 v:"Bir hayvan tanıma uygulaması kedi ve köpekleri çok iyi tanıyor. Can, uygulamaya bahçede çektiği bir serçe fotoğrafını gösteriyor. Uygulama “Bu bir kedi.” diyor.",
 i:["Yapay zekâ, kendisine gösterilen örneklerden öğrenir.","Uygulama eğitilirken kuş fotoğrafı kullanılmamış olabilir.","Yapay zekâ veriye bağımlıdır; görmediği şeyleri tanımakta zorlanır."],
 q:"Uygulama neden yanılmış olabilir?",
 c:["Eğitim verisinde kuş fotoğrafı yoktu ya da çok azdı.","Telefonun şarjı azdı.","Serçe çok hızlı uçtuğu için."],d:0,
 a:"Yapay zekâ öğrendiği veriler kadar doğru çalışır. Yeni bir türü tanıması için o türden çok sayıda örnek görmelidir."},
{o:1,b:"Kendi Kendine Yanan Lamba",
 v:"Okulun koridorundaki lambalar biri yürüyünce yanıyor, kimse yokken birkaç dakika sonra kendiliğinden sönüyor. Ayşe bunun nasıl olduğunu merak ediyor.",
 i:["Lambanın çevreyi algılayan bir parçası olmalı.","Bu parça hareketi algılayıp bir veri üretir.","Hareket algılayan bu parçaya sensör denir."],
 q:"Lambalar nasıl çalışıyor olabilir?",
 c:["Hareket sensörü hareketi algılar, sistem lambayı yakar.","Biri uzaktan sürekli düğmeye basıyor.","Lambalar rastgele yanıp söner."],d:0,
 a:"Akıllı sistemler sensörlerle çevreden veri alır (girdi), karar verir ve bir eylem yapar (çıktı)."},
{o:2,b:"Çizgi Film Uygulaması",
 v:"Zehra, yüzünü çizgi film karakterine dönüştüren bir uygulama indiriyor. Uygulama açılırken fotoğraflarına, rehberine ve konumuna izin istiyor. Uygulamanın kime ait olduğu belli değil.",
 i:["Yüz değiştirmek için uygulamanın rehbere ve konuma ihtiyacı yok.","Gereksiz izinler kişisel verilerin toplanmasına yol açabilir.","Yüz fotoğrafları izinsiz kullanılıp sahte videolar yapılabilir."],
 q:"Zehra ne yapmalıdır?",
 c:["Gereksiz izinleri vermemeli; güvenilir olmayan uygulamayı kullanmamalı.","Bütün izinleri hemen vermeli.","Arkadaşlarının fotoğraflarını da yüklemeli."],d:0,
 a:"Mahremiyeti korumak için uygulamalara yalnızca gerekli izinler verilir; kaynağı belirsiz uygulamalara kişisel veri yüklenmez."},
{o:3,b:"Uydurulan Kaynak",
 v:"Efe, ödevi için bir yapay zekâ aracından kaynak kitap önermesini istiyor. Araç ona üç kitap adı ve yazar yazıyor. Efe kütüphanede ve internette aradığında bu kitaplardan ikisinin hiç var olmadığını görüyor.",
 i:["Yapay zekâ araçları bazen gerçek olmayan bilgiler üretebilir.","Bu yüzden araçların cevapları olduğu gibi kabul edilmez.","Bilgiler güvenilir kaynaklardan kontrol edilir."],
 q:"Efe bu durumdan ne öğrenmelidir?",
 c:["Yapay zekânın verdiği bilgileri her zaman güvenilir kaynaklardan kontrol etmeli.","Yapay zekâ hiç hata yapmaz, kütüphane yanılıyor.","Kitap adlarını kendisi uydurmalı."],d:0,
 a:"Yapay zekâ araçları hata yapabilir, bazen uydurma bilgi verebilir. Çıktılar mutlaka doğrulanır."},
{o:4,b:"Çalışmayan Kamera",
 v:"Selin, blok tabanlı ortamda yüz ifadesi tanıyan bir uygulama yaptı. Yeşil bayrağa tıkladığında sahnede kamera görüntüsü çıkmıyor ve uygulama hiçbir yüzü tanımıyor.",
 i:["Uygulama yüzü kameradan alacak.","Tarayıcı ya da program kameraya erişmek için izin ister.","İzin verilmezse kamera çalışmaz."],
 q:"Selin ilk olarak neyi kontrol etmelidir?",
 c:["Kameraya erişim izninin verilip verilmediğini","Kuklanın rengini","Projenin adını"],d:0,
 a:"Kamera ve mikrofon kullanan uygulamalarda ortamın hazırlanması için önce cihaz izinleri kontrol edilir."},
{o:5,b:"Hep “Maske Var” Diyen Model",
 v:"Sınıf, maske takılıp takılmadığını tanıyan bir model eğitti. “Maske var” sınıfına 40, “Maske yok” sınıfına yalnızca 3 fotoğraf eklendi. Model, maskesiz yüzleri de çoğu zaman “Maske var” olarak tanıyor.",
 i:["Sınıflardaki örnek sayıları çok farklı.","Model az örnek gördüğü sınıfı iyi öğrenememiş.","Her sınıfa yeterli ve dengeli sayıda örnek eklenmelidir."],
 q:"Model nasıl iyileştirilir?",
 c:["“Maske yok” sınıfına çok sayıda çeşitli fotoğraf ekleyip yeniden eğitmek","“Maske var” sınıfındaki fotoğrafları çoğaltmak","Modeli hiç test etmemek"],d:0,
 a:"Model dengeli ve çeşitli verilerle eğitilir; değişiklikten sonra yeniden eğitilip test edilir."}
],

/* ---------- ✅ DOĞRU MU YANLIŞ MI ---------- */
dy:[
{o:0,i:"Yapay zekânın duyguları vardır; insanlar gibi sevinir ve üzülür.",d:false,a:"Yapay zekâ duygu hissetmez; yalnızca verilere bakarak tahmin yapar."},
{o:0,i:"Makine öğrenmesi, bilgisayarın örneklerden (verilerden) öğrenmesidir.",d:true,a:"Ne kadar çok ve doğru örnek, o kadar iyi öğrenme."},
{o:1,i:"Yüz tanıma, görüntü işlemenin bir uygulamasıdır.",d:true,a:"Görüntü işleme fotoğraf ve videolardaki yüz, nesne ve yazıları tanır."},
{o:1,i:"Sesli asistanlar doğal dil işleme sayesinde konuşmamızı anlar.",d:true,a:"Doğal dil işleme insan dilini anlamayı sağlar."},
{o:1,i:"Sensörler yapay zekâ uygulamalarına çevreden veri sağlar.",d:true,a:"Kamera, mikrofon ve sensörler girdi toplar."},
{o:2,i:"Tek taraflı verilerle eğitilen bir yapay zekâ bazı insanlara haksızlık yapabilir.",d:true,a:"Önyargılı veri ayrımcı kararlara yol açabilir."},
{o:2,i:"Yapay zekâ sohbet araçlarına adresimizi ve şifremizi yazmamızda sakınca yoktur.",d:false,a:"Kişisel bilgiler hiçbir araca yazılmaz."},
{o:3,i:"Yapay zekâ araçlarının verdiği her cevap kesinlikle doğrudur.",d:false,a:"Araçlar hata yapabilir; cevaplar kontrol edilir."},
{o:3,i:"Bir aracı seçerken önce ne yapmak istediğimize karar veririz.",d:true,a:"Amaca uygun araç seçilir: resim için görsel üretme, çeviri için çeviri aracı."},
{o:4,i:"Blok tabanlı ortamlarda program yazmak için uzun kodlar yazmak gerekir.",d:false,a:"Bloklar sürüklenip birleştirilerek program yapılır."},
{o:4,i:"Yapay zekâ blokları bazı ortamlarda uzantılar bölümünden eklenir.",d:true,a:"mBlock’ta Bilişsel Hizmetler gibi uzantılar eklenir."},
{o:5,i:"“Yeşil bayrağa tıklanınca” bloğu bir olay bloğudur.",d:true,a:"Olay blokları programın ne zaman başlayacağını belirler."},
{o:5,i:"Bir model eğitildikten sonra test etmeye gerek yoktur.",d:false,a:"Model, daha önce görmediği örneklerle test edilip değerlendirilir."}
],

/* ---------- 📝 TEST ---------- */
test:[
{o:0,s:"İnsan beynindeki sinir hücrelerinden ilham alan bir yapay zekâ alt boyutu var.",
 q:"Bu alt boyut hangisidir?",
 c:["Yapay sinir ağları","Görüntü işleme","Doğal dil işleme","Bulut bilişim"],d:0,a:"Yapay sinir ağları beyindeki nöronları taklit eder."},
{o:1,s:"Trafik kamerası araçların plakalarını okuyup kaydediyor.",
 q:"Bu uygulama hangi alt boyutla ilişkilidir?",
 c:["Görüntü işleme","Doğal dil işleme","Makine çevirisi","Ses tanıma"],d:0,a:"Plaka okuma, görüntüdeki yazıyı tanıyan bir görüntü işleme uygulamasıdır."},
{o:1,s:"Robot süpürge önündeki engeli algılayıp yön değiştiriyor.",
 q:"Engeli algılayan parça hangisidir?",
 c:["Sensör","Klavye","Hoparlör","Yazıcı"],d:0,a:"Sensörler çevreden veri toplar."},
{o:2,s:"Biri, yapay zekâ ile ünlü bir kişinin hiç söylemediği sözleri söylüyormuş gibi bir video hazırlıyor.",
 q:"Bu tür sahte videolara ne ad verilir?",
 c:["Deepfake","Sensör","Algoritma","Uzantı"],d:0,a:"Birinin yüzü veya sesiyle yapılan sahte videolara deepfake denir."},
{o:2,s:"Türkiye’de kişisel verilerimizi koruyan bir kanun var.",
 q:"Bu kanunun kısa adı nedir?",
 c:["KVKK","DDİ","YZU","BTK"],d:0,a:"KVKK: Kişisel Verilerin Korunması Kanunu."},
{o:3,s:"Bir öğrenci İngilizce bir metni Türkçeye çevirmek istiyor.",
 q:"Hangi araç en uygundur?",
 c:["Çeviri aracı","Görsel üretme aracı","Video düzenleme programı","Hesap makinesi"],d:0,a:"Amaca uygun araç seçilir."},
{o:3,s:"Yapay zekâ aracından iyi sonuç almak için istem (komut) yazılıyor.",
 q:"Hangisi en iyi istemdir?",
 c:["“7. sınıf için deprem hakkında 3 maddelik kısa bir özet yaz.”","“Deprem.”","“Bir şey yaz.”","“?”"],d:0,a:"Açık ve ayrıntılı istemler daha iyi sonuç verir."},
{o:4,s:"Blok tabanlı ortamda programın sonucu kuklanın konuştuğu bir alanda görülüyor.",
 q:"Bu alana ne ad verilir?",
 c:["Sahne","Kod alanı","Uzantı","Değişken"],d:0,a:"Programın sonucu sahnede görülür."},
{o:5,s:"Bir uygulamada oyuncunun puanı her doğru cevapta 1 artıyor.",
 q:"Puanı saklamak için ne kullanılır?",
 c:["Değişken","Olay bloğu","Sahne","Sensör"],d:0,a:"Değişken, değeri değişebilen bir bilgiyi saklar."},
{o:5,s:"Model eğitirken “Elma” ve “Armut” adlı iki grup oluşturuluyor.",
 q:"Bu gruplara ne ad verilir?",
 c:["Sınıf (etiket)","Kukla","Uzantı","Sahne"],d:0,a:"Modelin ayıracağı her gruba sınıf (etiket) denir."}
],

/* ---------- 🔗 EŞLEŞTİRME ---------- */
esles:[
{b:"Set 1 · Alt boyutlar ve uygulamalar",c:[
 ["Görüntü işleme","Yüz tanıma, plaka okuma"],
 ["Doğal dil işleme","Sesli asistan, çeviri"],
 ["Makine öğrenmesi","Dinlediklerine göre şarkı önerisi"],
 ["Yapay sinir ağları","Beyindeki nöronlardan ilham alan yapı"]]},
{b:"Set 2 · Etik ve araçlar",c:[
 ["Mahremiyet","Kişisel bilgilerin ve özel hayatın korunması"],
 ["Ayrımcılık","Bazı insanlara haksız davranılması"],
 ["Şeffaflık","Yapay zekâ ürünü olduğunun belirtilmesi"],
 ["İstem","Araca ne istediğimizi anlatan yazı"]]},
{b:"Set 3 · Blok tabanlı ortam",c:[
 ["Sahne","Programın sonucunun görüldüğü alan"],
 ["Kukla","Sahnede hareket eden karakter"],
 ["Olay bloğu","Programın ne zaman başlayacağını belirler"],
 ["Uzantı","Ortama yeni bloklar ekler"],
 ["Değişken","Değeri değişebilen bilgiyi saklar"]]}
],

/* ---------- ✏️ BOŞLUK DOLDURMA ---------- */
bosluk:[
{b:"Yapay zekâ ve etik",h:["veri","sensör","görüntü işleme","mahremiyet","ayrımcılık","duygu","sahne"],
 s:[
 {m:"Yapay zekânın öğrenmesi için en çok ___ gerekir.",d:"veri"},
 {m:"Hareket, ısı ve ışık gibi değişiklikleri algılayan parçaya ___ denir.",d:"sensör"},
 {m:"Yüz tanıma, ___ teknolojisinin bir uygulamasıdır.",d:"görüntü işleme"},
 {m:"Kişisel bilgilerimizin ve özel hayatımızın korunmasına ___ denir.",d:"mahremiyet"},
 {m:"Tek taraflı verilerle eğitilen sistem ___ yapabilir.",d:"ayrımcılık"}]},
{b:"Araçlar ve blok tabanlı ortam",h:["istem","uzantı","olay","test","kukla","sensör"],
 s:[
 {m:"Yapay zekâ aracına ne istediğimizi anlatan yazıya ___ denir.",d:"istem"},
 {m:"mBlock’ta yapay zekâ blokları ___ bölümünden eklenir.",d:"uzantı"},
 {m:"“Yeşil bayrağa tıklanınca” bir ___ bloğudur.",d:"olay"},
 {m:"Sahnede konuşan ve hareket eden karaktere ___ denir.",d:"kukla"},
 {m:"Eğitilen model, görmediği örneklerle ___ edilir.",d:"test"}]}
],

/* ---------- 🔢 SIRALAMA ---------- */
sira:[
{b:"Akıllı sistem nasıl çalışır?",y:"Engel algılayan robot süpürgenin çalışma adımlarını sırala.",
 s:["Sensör önündeki engeli algılar","Veri işlemciye gönderilir","Yapay zekâ karar verir","Süpürge yön değiştirir"]},
{b:"Yapay zekâ aracını doğru kullanma",y:"Bir ödev için yapay zekâ aracı kullanacaksın. Doğru sırayı seç.",
 s:["Ne yapmak istediğine karar ver","Amaca uygun aracı seç","Açık bir istem yaz","Cevabı güvenilir kaynaklardan kontrol et","Yapay zekâdan yardım aldığını belirt"]},
{b:"Model ile uygulama geliştirme",y:"Maske kontrol uygulaması geliştireceksin. Adımları sırala.",
 s:["Sınıfları belirle","Her sınıfa örnek fotoğraflar ekle","Modeli eğit","Modeli yeni fotoğraflarla test et","Modeli bloklarla uygulamada kullan"]}
],

/* ---------- 🖊️ KLASİK SORULAR ---------- */
klasik:[
{o:0,q:"Doğal zekâ ile yapay zekâ arasındaki iki farkı yaz.",
 ornek:"Doğal zekâ doğuştan gelir, yapay zekâyı insanlar yapar. İnsanın duyguları vardır, yapay zekânın yoktur. Yapay zekâ çok hızlı işlem yapar ama veriye bağımlıdır.",
 k:["Birinci farkı yazdım","İkinci farkı yazdım","Farkları doğru karşılaştırdım"]},
{o:1,q:"Günlük hayatta kullanılan bir yapay zekâ uygulamasını yaz. Girdisini, işlemini ve çıktısını açıkla.",
 ornek:"Telefonun yüzle kilit açması: Kamera yüzü görür (girdi), yapay zekâ yüzü kayıtlı yüzle karşılaştırır (işlem), kilit açılır (çıktı).",
 k:["Bir uygulama yazdım","Girdiyi yazdım","İşlem ve çıktıyı yazdım"]},
{o:2,q:"Yapay zekâ kullanırken karşılaşılabilecek iki etik ya da güvenlik riskini yaz. Her biri için bir önlem öner.",
 ornek:"Kişisel verilerin çalınması: Araçlara kişisel bilgi yazmam. Sahte video (deepfake): Gördüğüm videoları güvenilir kaynaklardan kontrol ederim.",
 k:["İki risk yazdım","Her riske uygun önlem yazdım","Doğru kavramlar kullandım"]},
{o:3,q:"Bir yapay zekâ aracını seçerken ve kullanırken dikkat etmen gereken üç şeyi yaz.",
 ornek:"Amacıma uygun aracı seçerim, açık bir istem yazarım, cevabı kontrol ederim ve kişisel bilgimi yazmam.",
 k:["Amaca uygun seçimi yazdım","Kontrol etmeyi yazdım","Güvenlik ya da dürüstlükle ilgili bir kural yazdım"]},
{o:4,q:"Blok tabanlı bir yapay zekâ geliştirme ortamını kullanmaya hazırlamak için yapman gereken iki işi yaz.",
 ornek:"Ortamı tarayıcıda açar ya da bilgisayara kurarım, uzantılar bölümünden yapay zekâ uzantısını eklerim, kameraya izin veririm.",
 k:["Ortamı açmayı ya da kurmayı yazdım","Uzantı eklemeyi yazdım","İzin ya da kaydetme gibi bir hazırlık yazdım"]},
{o:5,q:"Kendi yapay zekâ modelini eğitip blok tabanlı ortamda kullanmak için izleyeceğin adımları sırasıyla yaz.",
 ornek:"Sınıfları belirlerim, her sınıfa çok sayıda örnek eklerim, modeli eğitirim, yeni örneklerle test ederim, sonra modelin sonucunu “eğer … ise” bloklarıyla kullanırım.",
 k:["Sınıf ve örnek adımlarını yazdım","Eğitme ve test adımlarını yazdım","Modeli bloklarla kullanmayı yazdım"]}
]

};
