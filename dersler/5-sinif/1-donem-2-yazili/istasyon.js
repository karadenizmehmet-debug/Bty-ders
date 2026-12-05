/* ============================================================
   BTY 5. Sınıf · 1. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: konu grubu sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={

/* ---------- 🔍 BİLİM DEDEKTİFİ ---------- */
vaka:[
{o:7,b:"Bütün Evde İnternet Yok",
 v:"Akşam Ayşe’nin telefonu, kardeşinin tableti ve evdeki akıllı TV aynı anda internete bağlanamıyor. Ayşe modeme bakınca üzerindeki ışıkların hiç yanmadığını görüyor.",
 i:["Sorun tek bir cihazda değil, evdeki bütün cihazlarda.","Bütün cihazlar internete modem üzerinden bağlanıyor.","Modemin ışıkları yanmıyorsa modeme elektrik gelmiyor olabilir."],
 q:"Önce ne kontrol edilmelidir?",
 c:["Modemin fişinin ve elektrik bağlantısının takılı olup olmadığı","Telefonun ekran parlaklığı","Tabletteki oyunların sayısı"],d:0,
 a:"Bütün cihazlarda sorun varsa ortak noktaları olan modem kontrol edilir. Işıklar yanmıyorsa önce fiş ve elektrik bağlantısına bakılır."},
{o:8,b:"Ödevdeki Yanlış Bilgi",
 v:"Ece, Ay hakkında ödev hazırlıyor. İlk açtığı bir blogda “Ay’ın yüzeyinde büyük okyanuslar vardır.” yazıyor. Ece bu bilgiyi hiç kontrol etmeden ödevine yazıyor ve öğretmeni bilginin yanlış olduğunu söylüyor.",
 i:["Blogları çoğu zaman herkes yazabilir; bilgiler kontrol edilmemiş olabilir.","Bilim insanlarının ve resmî kurumların siteleri daha güvenilirdir.","Bir bilgi en az iki farklı kaynakta karşılaştırılmalıdır."],
 q:"Ece ne yapmalıydı?",
 c:["Bilgiyi bilimsel ya da resmî kaynaklardan kontrol edip karşılaştırmalıydı.","İlk bulduğu siteye güvenmeye devam etmeliydi.","Hiç kaynak kullanmadan ödevi uydurmalıydı."],d:0,
 a:"İnternette her bilgi doğru değildir. Bilgi güvenilir kaynaklarda kontrol edilir ve en az iki kaynakla karşılaştırılır."},
{o:9,b:"Açık Kalan Hesap",
 v:"Bilişim dersinden sonra Kaan, okul bilgisayarında arkadaşı Mert’in e-posta hesabının açık kaldığını görüyor. Mert sınıftan çıkmış, Kaan ekranın başında yalnız.",
 i:["Hesap Mert’e ait; Kaan’ın orada işi yok.","Başkasının hesabına izinsiz bakmak ya da onun adına bir şey yazmak bilişim etiğine aykırıdır.","Doğru davranış, hesabı kapatıp sahibine haber vermektir."],
 q:"Kaan ne yapmalıdır?",
 c:["Hiçbir şeye dokunmadan hesaptan çıkış yapmalı ve Mert’e haber vermeli.","Mert’in mesajlarını okumalı.","Mert’in adına arkadaşlarına şaka mesajı göndermeli."],d:0,
 a:"Başkasının hesabına izinsiz girilmez, bakılmaz. Hesaptan çıkış yapılır ve sahibine haber verilir."},
{o:6,b:"Okunmayan Slayt",
 v:"Zehra sunumunu sarı bir arka plan üzerine beyaz yazılarla hazırlıyor. Sunum başlayınca sınıftaki hiç kimse slaytlardaki yazıları okuyamıyor.",
 i:["Yazıların büyüklüğünde sorun yok; renklere dikkat et.","Sarı ve beyaz, ikisi de çok açık renklerdir.","Yazı ile arka plan rengi birbirinden kolayca ayrılmalıdır."],
 q:"Slaytlardaki sorun nedir?",
 c:["Yazı rengi ile arka plan rengi birbirinden ayrılmıyor.","Slayt sayısı çok az.","Sunumda geçiş efekti yok."],d:0,
 a:"Açık renk zemin üzerine açık renk yazı okunmaz. Koyu zemine açık yazı ya da açık zemine koyu yazı kullanılır."},
{o:4,b:"Bulanıklaşan Afiş",
 v:"Mert internetten küçük bir kedi resmi buluyor. Resmi büyük bir afişin tamamını kaplayacak kadar büyütüyor. Afişi yazdırınca kedinin bulanık ve kare kare göründüğünü fark ediyor.",
 i:["Fotoğraf gibi resimler küçük renkli karelerden oluşur.","Resim çok büyütülünce bu kareler de büyür.","Büyüyen kareler (pikseller) gözle görülür hâle gelir."],
 q:"Resim neden bozuldu?",
 c:["Resim piksellerden oluştuğu için fazla büyütülünce pikseller göründü.","Yazıcının kâğıdı bitti.","Afiş çok renkli olduğu için."],d:0,
 a:"Piksellerden oluşan (bitmap) resimler fazla büyütülünce bozulur. Büyük baskı için yüksek çözünürlüklü resim ya da vektörel çizim seçilir."},
{o:5,b:"Kaybolan Ödev",
 v:"Defne iki saattir kelime işlemci programında ödevini yazıyor. Hiç kaydetmeden çalışırken birden elektrik kesiliyor. Bilgisayar yeniden açıldığında ödevin büyük kısmı kaybolmuş.",
 i:["Program açıkken yazılanlar kaydedilmezse kalıcı olmaz.","Kaydet komutu yazılanları dosyaya yazar.","Kısayolu Ctrl+S’dir."],
 q:"Defne bundan sonra ne yapmalıdır?",
 c:["Çalışırken sık sık kaydetmeli (Ctrl+S).","Ödevi bitirince hiç kaydetmemeli.","Yalnızca elektrik kesilmeyen günlerde çalışmalı."],d:0,
 a:"Belgeye başlarken bir ad verip kaydedilir; çalışırken de sık sık Ctrl+S ile kaydedilir."}
],

/* ---------- ✅ DOĞRU MU YANLIŞ MI ---------- */
dy:[
{o:0,i:"Akıllı tahta eğitim alanında kullanılan bir bilişim teknolojisidir.",d:true,a:"Akıllı tahta, ders anlatmaya ve öğrenmeye yardım eder."},
{o:1,i:"İnternette paylaştığımız bir fotoğraf silinince tamamen ve her yerden yok olur.",d:false,a:"Ekran görüntüsü alınmış ya da kopyalanmış olabilir. Bu izlere dijital ayak izi denir."},
{o:2,i:"Yapay zekâ, kendisine gösterilen örneklerden (verilerden) öğrenir.",d:true,a:"Yapay zekâ ne kadar çok ve doğru veri görürse o kadar iyi öğrenir."},
{o:3,i:"Fare ve klavye yazılım örnekleridir.",d:false,a:"Fare ve klavye elle tutulabilen donanım birimleridir."},
{o:4,i:"Piksellerden oluşan bir fotoğraf çok büyütülünce bozulabilir.",d:true,a:"Büyütülünce pikseller görünür hâle gelir; resim kare kare olur."},
{o:4,i:"Afiş tasarlarken önce görseli kimin göreceği düşünülür.",d:true,a:"Hedef kitleyi belirlemek kurgunun ilk adımlarındandır."},
{o:5,i:"Kelime işlemci programında başlığı ortalamak için hizalama düğmeleri kullanılır.",d:true,a:"Sola, ortaya, sağa ve iki yana yaslama hizalama düğmeleridir."},
{o:6,i:"Bir slayta ne kadar çok yazı yazılırsa sunum o kadar iyi anlaşılır.",d:false,a:"Slaytlarda kısa maddeler ve okunaklı, büyük yazılar kullanılır."},
{o:7,i:"Kablosuz (Wi-Fi) bağlantıda cihaz modeme kabloyla bağlanır.",d:false,a:"Wi-Fi kablosuz bağlantıdır. Kabloyla bağlanmaya kablolu (ethernet) bağlantı denir."},
{o:7,i:"İnternet, dünyanın en büyük geniş alan ağıdır (WAN).",d:true,a:"İnternet, ülkeleri ve şehirleri birbirine bağlayan çok büyük bir ağdır."},
{o:8,i:"Web tarayıcı ile arama motoru aynı şeydir.",d:false,a:"Web tarayıcı siteleri açan programdır (Chrome). Arama motoru bilgi aradığımız sitedir (Google)."},
{o:9,i:"Güçlü bir şifre harf, rakam ve sembol içerir; kimseyle paylaşılmaz.",d:true,a:"En az 8 karakterli ve karışık şifreler tahmin edilmesi zor şifrelerdir."},
{o:9,i:"Ödevde başkasının yazısını kullandıysak kaynak göstermemize gerek yoktur.",d:false,a:"Başkasının emeğine saygı için kaynak gösterilir."}
],

/* ---------- 📝 TEST ---------- */
test:[
{o:0,s:"Hastanede doktor, hastanın vücudunun içini görmek için MR cihazını kullanıyor.",
 q:"Bu bilişim teknolojisi hangi alanda kullanılmaktadır?",
 c:["Sağlık","Ulaşım","Eğlence","Tarım"],d:0,a:"MR cihazı hastalıkların teşhisine yardım eder; sağlık alanındadır."},
{o:3,s:"Bilgisayar açılınca ekrana Pardus yazısı geliyor.",
 q:"Pardus ne tür bir yazılımdır?",
 c:["İşletim sistemi","Oyun","Antivirüs","Kelime işlemci"],d:0,a:"Pardus, Windows gibi bir işletim sistemidir; donanım ile kullanıcı arasında köprü kurar."},
{o:4,s:"Arda arka planı saydam (şeffaf) bir logo hazırladı ve bu özelliğin korunmasını istiyor.",
 q:"Logoyu hangi dosya türünde kaydetmelidir?",
 c:[".png",".mp3",".docx",".pptx"],d:0,a:".png dosyaları saydam arka planı korur."},
{o:4,s:"Bir görselde arka plan, kişi ve yazı ayrı ayrı düzenlenebiliyor. Yazıyı değiştirince fotoğraf bozulmuyor.",
 q:"Bunu sağlayan özellik hangisidir?",
 c:["Katman","Kırpma","Döndürme","Piksel"],d:0,a:"Katmanlar sayesinde görselin her parçası ayrı düzenlenir."},
{o:5,s:"Elif belgesindeki önemli kelimelerin eğik yazılmasını istiyor.",
 q:"Hangi biçimi kullanmalıdır?",
 c:["İtalik","Kalın","Altı çizili","Ortala"],d:0,a:"İtalik, yazıyı sağa doğru eğik yazar."},
{o:6,s:"Burak’ın sunumunda bir slayttan diğerine geçerken sayfa dönerek değişiyor.",
 q:"Bu efekte ne ad verilir?",
 c:["Geçiş","Tema","Yazı tipi","Kaydetme"],d:0,a:"Slaytlar arasında görülen efekte geçiş denir."},
{o:7,s:"Selin kablosuz kulaklığını telefonuna yakından bağlıyor; bunun için modem ya da internet gerekmiyor.",
 q:"Selin hangi bağlantıyı kullanmıştır?",
 c:["Bluetooth","Ethernet","Mobil veri","Kablolu ağ"],d:0,a:"Bluetooth, yakındaki iki cihazı kablosuz bağlar."},
{o:8,s:"Ali “kartal” diye arattığında çok farklı konularda sonuçlar çıkıyor. Kartalın ne yediğini öğrenmek istiyor.",
 q:"Ali hangi anahtar kelimeleri kullanmalıdır?",
 c:["kartal ne ile beslenir","kartal","hayvan","kuş resmi"],d:0,a:"Anahtar kelimeler aranan konuyu en iyi anlatan kelimeler olmalıdır."},
{o:8,s:"Ödev için dört site bulundu.",
 q:"Hangisi daha güvenilir bir kaynaktır?",
 c:["www.meb.gov.tr","rastgele-bilgiler.blogspot.com","bir oyun forumu","adı bilinmeyen bir sosyal medya hesabı"],d:0,a:".gov.tr uzantılı resmî kurum siteleri daha güvenilirdir."},
{o:9,s:"Bir uygulama kayıt olurken ev adresini, okul adını ve telefon numarasını istiyor.",
 q:"Bu bilgilere ne ad verilir?",
 c:["Kişisel veri","Piksel","Slayt","Anahtar kelime"],d:0,a:"Bizi tanıtan bu bilgiler kişisel veridir; tanımadığımız yerlerle paylaşılmaz."},
{o:9,s:"Aşağıda dört şifre verilmiştir.",
 q:"En güçlü şifre hangisidir?",
 c:["Yildiz*Kus58","12345678","ayse","qwerty"],d:0,a:"Büyük-küçük harf, rakam ve sembol içeren uzun şifre en güçlüsüdür."}
],

/* ---------- 🔗 EŞLEŞTİRME ---------- */
esles:[
{b:"Set 1 · Programlar ve dosya türleri",c:[
 ["Kelime işlemci","Yazı yazıp belge hazırlamaya yarar (.docx, .odt)."],
 ["Sunum programı","Konuyu slaytlarla anlatmaya yarar (.pptx, .odp)."],
 ["Görsel düzenleme programı","Fotoğraf ve resimleri düzenlemeye yarar (.jpg, .png)."],
 ["PDF","Her cihazda aynı görünen, kolay değiştirilmeyen belge türü."]]},
{b:"Set 2 · Ağ ve internet",c:[
 ["Modem","İnternet bağlantısını eve getiren cihaz."],
 ["Wi-Fi","Kablosuz ağ bağlantısı."],
 ["Ethernet","Kablolu ağ bağlantısı."],
 ["Web tarayıcı","İnternet sitelerini açmaya yarayan program."],
 ["Arama motoru","Anahtar kelimelerle bilgi aramamızı sağlayan site."]]},
{b:"Set 3 · Etik ve güvenlik",c:[
 ["Kişisel veri","Ad-soyad, adres, telefon gibi bizi tanıtan bilgiler."],
 ["Telif hakkı","Bir eserin sahibine ait kullanım hakkı."],
 ["Antivirüs","Zararlı yazılımları bulup temizleyen program."],
 ["Siber zorbalık","İnternette birini kırıcı, tehdit eden mesajlarla rahatsız etmek."]]}
],

/* ---------- ✏️ BOŞLUK DOLDURMA ---------- */
bosluk:[
{b:"Programlar",h:["piksel","kırpma","slayt","tema","kalın","PDF","katman","modem"],
 s:[
 {m:"Dijital resmi oluşturan küçük renkli karelere ___ denir.",d:"piksel"},
 {m:"Fotoğrafın istenmeyen kenarlarını atma işlemine ___ denir.",d:"kırpma"},
 {m:"Sunumdaki her bir sayfaya ___ denir.",d:"slayt"},
 {m:"Bütün slaytların renk ve yazı tiplerini birlikte belirleyen hazır görünüme ___ denir.",d:"tema"},
 {m:"Belgenin her cihazda aynı görünmesi için ___ olarak kaydederiz.",d:"PDF"}]},
{b:"Ağ, internet ve güvenlik",h:["yerel","kablosuz","arama motoru","kaynak","şifre","geniş","işlemci"],
 s:[
 {m:"Okul ya da ev gibi küçük bir alandaki ağa ___ ağ (LAN) denir.",d:"yerel"},
 {m:"Wi-Fi, ___ bir bağlantı yöntemidir.",d:"kablosuz"},
 {m:"Google ve Yandex birer ___ örneğidir.",d:"arama motoru"},
 {m:"Ödevde kullandığımız bilginin nereden alındığını yazmaya ___ göstermek denir.",d:"kaynak"},
 {m:"Güçlü bir ___ harf, rakam ve sembol içerir.",d:"şifre"}]}
],

/* ---------- 🔢 SIRALAMA ---------- */
sira:[
{b:"Afiş tasarlama",y:"Okul için bir afiş hazırlayacaksın. Adımları doğru sırayla seç.",
 s:["Afişle çözülecek sorunu belirle","Afişi kimlerin göreceğini düşün","Mesajı ve hikâyeyi yaz","Görsel, renk ve yazı tipini seç","Afişi hazırla","Ölçütlere göre kontrol et"]},
{b:"Belgeyi PDF olarak kaydetme",y:"Ödevini PDF olarak kaydedeceksin. Adımları sırala.",
 s:["Dosya menüsünü aç","Farklı Kaydet’i (ya da PDF olarak dışa aktar’ı) seç","Dosya türü olarak PDF’i seç","Dosyaya bir ad ver","Kaydet düğmesine bas"]},
{b:"İnternette güvenilir bilgi bulma",y:"Ödevin için internette araştırma yapacaksın. Doğru sırayı seç.",
 s:["Web tarayıcıyı aç","Arama motoruna anahtar kelimeleri yaz","Güvenilir görünen sonuçları seç","Bilgiyi en az iki kaynakta karşılaştır","Kaynağı ödevine yaz"]}
],

/* ---------- 🖊️ KLASİK SORULAR ---------- */
klasik:[
{o:4,q:"Okulun kitap okuma haftası için afiş hazırlayacaksın. Tasarıma başlamadan önce vereceğin üç kararı yaz.",
 ornek:"Afişi kimlerin göreceğine (öğrenciler), vereceğim mesaja (“Kitap oku, dünyayı gez!”) ve kullanacağım görsel, renk ve yazı tipine karar veririm.",
 k:["Hedef kitleyi yazdım","Mesajı yazdım","Görsel, renk ya da yazı tipi seçimini yazdım"]},
{o:5,q:"Kelime işlemci programında bir ödev belgesi hazırlarken kullanabileceğin üç biçimlendirme özelliğini örnekle yaz.",
 ornek:"Başlığı kalın ve büyük yaparım, başlığı ortalarım, önemli kelimeleri italik yazarım, belgeye resim eklerim.",
 k:["Bir yazı biçimi özelliği yazdım","Hizalamayı yazdım","Örnek verdim"]},
{o:6,q:"İyi bir sunum hazırlamak için dikkat edilmesi gereken üç kuralı yaz.",
 ornek:"Slaytlara az ve kısa yazı yazılır, yazılar büyük ve okunaklı olur, yazı ve arka plan renkleri birbirinden ayrılır, konuya uygun görseller kullanılır.",
 k:["Yazı miktarıyla ilgili kuralı yazdım","Okunaklılık ya da renk kuralını yazdım","Görsel kullanımıyla ilgili kuralı yazdım"]},
{o:7,q:"Kablolu ve kablosuz bağlantıyı karşılaştır. Her birine bir örnek ver.",
 ornek:"Kablolu (ethernet) bağlantıda cihaz modeme kabloyla bağlanır, genellikle daha hızlı ve kesintisizdir; masaüstü bilgisayar örnektir. Kablosuz (Wi-Fi) bağlantıda kablo gerekmez, evin içinde dolaşılabilir; telefon örnektir.",
 k:["Kablolu bağlantıyı açıkladım","Kablosuz bağlantıyı açıkladım","Her birine örnek verdim"]},
{o:8,q:"İnternette bulduğun bir bilginin güvenilir olup olmadığını nasıl anlarsın? Üç yol yaz.",
 ornek:"Sitenin resmî bir kurum mu olduğuna (.gov.tr, .edu.tr) bakarım, yazarını ve yazıldığı tarihi kontrol ederim, bilgiyi başka bir kaynakla karşılaştırırım.",
 k:["Sitenin kimin olduğunu kontrol etmeyi yazdım","Tarih ya da yazar kontrolünü yazdım","Başka kaynakla karşılaştırmayı yazdım"]},
{o:9,q:"İnternette kişisel bilgilerini ve hesaplarını korumak için alacağın üç önlemi yaz.",
 ornek:"Güçlü şifre kullanır ve kimseyle paylaşmam, tanımadığım bağlantılara tıklamam, adresimi ve telefonumu tanımadığım kişilerle paylaşmam, antivirüs kullanırım.",
 k:["Şifreyle ilgili bir önlem yazdım","Bağlantı ya da kişisel bilgiyle ilgili bir önlem yazdım","Üç önlem yazdım"]}
]

};
