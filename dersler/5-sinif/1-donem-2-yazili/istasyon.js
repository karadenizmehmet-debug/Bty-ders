/* ============================================================
   BTY 5. Sınıf · 1. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: öğrenme çıktısı sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={

/* ---------- 🔍 BİLİM DEDEKTİFİ ---------- */
vaka:[
{o:5,b:"Bütün Evde İnternet Yok",
 v:"Akşam Ayşe’nin telefonu, kardeşinin tableti ve evdeki akıllı TV aynı anda internete bağlanamıyor. Ayşe modeme bakınca üzerindeki ışıkların hiç yanmadığını görüyor.",
 i:["Sorun tek bir cihazda değil, evdeki bütün cihazlarda.","Bütün cihazlar internete modem üzerinden bağlanıyor.","Modemin ışıkları yanmıyorsa modeme elektrik gelmiyor olabilir."],
 q:"Önce ne kontrol edilmelidir?",
 c:["Modemin fişinin ve elektrik bağlantısının takılı olup olmadığı","Telefonun ekran parlaklığı","Tabletteki oyunların sayısı"],d:0,
 a:"Bütün cihazlarda sorun varsa ortak noktaları olan modem kontrol edilir. Işıklar yanmıyorsa önce fiş ve elektrik bağlantısına bakılır."},
{o:4,b:"Okunmayan Slayt",
 v:"Zehra sunumunu sarı bir arka plan üzerine beyaz yazılarla hazırlıyor. Sunum başlayınca sınıftaki hiç kimse slaytlardaki yazıları okuyamıyor.",
 i:["Yazıların büyüklüğünde sorun yok; renklere dikkat et.","Sarı ve beyaz, ikisi de çok açık renklerdir.","Yazı ile arka plan rengi birbirinden kolayca ayrılmalıdır."],
 q:"Slaytlardaki sorun nedir?",
 c:["Yazı rengi ile arka plan rengi birbirinden ayrılmıyor.","Slayt sayısı çok az.","Sunumda geçiş efekti yok."],d:0,
 a:"Açık renk zemin üzerine açık renk yazı okunmaz. Koyu zemine açık yazı ya da açık zemine koyu yazı kullanılır."},
{o:0,b:"Bulanıklaşan Afiş",
 v:"Mert internetten küçük bir kedi resmi buluyor. Resmi büyük bir afişin tamamını kaplayacak kadar büyütüyor. Afişi yazdırınca kedinin bulanık ve kare kare göründüğünü fark ediyor.",
 i:["Fotoğraf gibi resimler küçük renkli karelerden oluşur.","Resim çok büyütülünce bu kareler de büyür.","Büyüyen kareler (pikseller) gözle görülür hâle gelir."],
 q:"Resim neden bozuldu?",
 c:["Resim piksellerden oluştuğu için fazla büyütülünce pikseller göründü.","Yazıcının kâğıdı bitti.","Afiş çok renkli olduğu için."],d:0,
 a:"Piksellerden oluşan (bitmap) resimler fazla büyütülünce bozulur. Büyük baskı için yüksek çözünürlüklü resim ya da vektörel çizim seçilir."},
{o:1,b:"Kaybolan Ödev",
 v:"Defne iki saattir kelime işlemci programında ödevini yazıyor. Hiç kaydetmeden çalışırken birden elektrik kesiliyor. Bilgisayar yeniden açıldığında ödevin büyük kısmı kaybolmuş.",
 i:["Program açıkken yazılanlar kaydedilmezse kalıcı olmaz.","Kaydet komutu yazılanları dosyaya yazar.","Kısayolu Ctrl+S’dir."],
 q:"Defne bundan sonra ne yapmalıdır?",
 c:["Çalışırken sık sık kaydetmeli (Ctrl+S).","Ödevi bitirince hiç kaydetmemeli.","Yalnızca elektrik kesilmeyen günlerde çalışmalı."],d:0,
 a:"Belgeye başlarken bir ad verip kaydedilir; çalışırken de sık sık Ctrl+S ile kaydedilir."},
{o:2,b:"Kayıp Başlık",
 v:"Sınıf panosuna asılacak üç yazıdan ikisi hemen okunuyor, Ömer’in yazısına kimse bakmıyor. Ömer’in belgesinde yazılar tek parça hâlinde, hepsi aynı boyutta ve en üstte konuyu söyleyen bir satır yok.",
 i:["Diğer iki yazının konusu uzaktan bile anlaşılıyor.","Belgenin en üstünde konuyu gösteren büyük ve kalın bir yazı olur.","Farklı düşünceler ayrı paragraflara yazılırsa okumak kolaylaşır."],
 q:"Ömer belgesinde neyi düzeltmelidir?",
 c:["Dikkat çekici bir başlık yazmalı ve yazıyı paragraflara ayırmalı.","Bütün yazıyı daha da küçültmeli.","Belgeyi kaydetmeden kapatmalı."],d:0,
 a:"Başlık belgenin konusunu gösterir; paragraflar okumayı kolaylaştırır. İyi bir belge hem doğru hem düzenlidir."},
{o:3,b:"Kaybolan Yazı Tipi",
 v:"Hatice sunumunu evde süslü bir yazı tipiyle hazırlıyor. Okuldaki bilgisayarda sunumu açınca yazı tipi değişmiş, yazılar slayttan taşmış.",
 i:["Okuldaki bilgisayarda Hatice’nin kullandığı yazı tipi yüklü değil.","Sunum dosyası (.pptx) başka bilgisayarda farklı görünebilir.","Bir dosya türü her cihazda aynı görünür."],
 q:"Hatice sunumunun her yerde aynı görünmesi için ne yapabilir?",
 c:["Sunumunu PDF olarak da kaydedebilir.","Slayt sayısını iki katına çıkarabilir.","Dosyanın adını değiştirebilir."],d:0,
 a:"PDF her cihazda aynı görünür. Ama PDF’te animasyonlar çalışmaz; bu yüzden asıl sunum dosyası da saklanır."},
{o:6,b:"Bahçede Kesilen İnternet",
 v:"Emre evin içinde tabletiyle sorunsuz video izliyor. Bahçenin en uzak köşesine gidince video donuyor. Eve yaklaşınca video yeniden çalışıyor. Annesinin salondaki kablolu bilgisayarında ise hiç sorun yok.",
 i:["Tablet modeme kablosuz (Wi-Fi) bağlanıyor.","Sorun yalnızca modemden uzaklaşınca oluyor.","Kablosuz bağlantının bir çekim alanı vardır."],
 q:"Videonun donmasının nedeni nedir?",
 c:["Tablet, modemin Wi-Fi çekim alanının dışına çıkmıştır.","Tabletin ekranı bozulmuştur.","Video çok kısadır."],d:0,
 a:"Wi-Fi sinyali modemden uzaklaştıkça zayıflar. Modeme yaklaşınca bağlantı düzelir."}
],

/* ---------- ✅ DOĞRU MU YANLIŞ MI ---------- */
dy:[
{o:0,i:"Piksellerden oluşan bir fotoğraf çok büyütülünce bozulabilir.",d:true,a:"Büyütülünce pikseller görünür hâle gelir; resim kare kare olur."},
{o:0,i:"Afiş tasarlarken önce görseli kimin göreceği düşünülür.",d:true,a:"Hedef kitleyi belirlemek kurgunun ilk adımlarındandır."},
{o:1,i:"Kelime işlemci programında başlığı ortalamak için hizalama düğmeleri kullanılır.",d:true,a:"Sola, ortaya, sağa ve iki yana yaslama hizalama düğmeleridir."},
{o:1,i:"Yazıyı seçip K düğmesine basınca yazı silinir.",d:false,a:"K düğmesi yazıyı kalın yapar."},
{o:2,i:"Kelime işlemci programı yanlış yazılan kelimelerin altını kırmızı çizebilir.",d:true,a:"Bu özelliğe yazım denetimi denir."},
{o:2,i:"Bir belgede bütün düşünceler tek paragrafta yazılmalıdır.",d:false,a:"Her yeni düşünce yeni bir paragrafla başlar."},
{o:3,i:"Sunumdaki her bir sayfaya slayt denir.",d:true,a:"Sunum, art arda gelen slaytlardan oluşur."},
{o:3,i:"Tema, yalnızca tek bir harfin rengini değiştirir.",d:false,a:"Tema, slaytların arka planını, renklerini ve yazı tiplerini birlikte belirler."},
{o:4,i:"Bir slayta ne kadar çok yazı yazılırsa sunum o kadar iyi anlaşılır.",d:false,a:"Slaytlarda kısa maddeler ve okunaklı, büyük yazılar kullanılır."},
{o:5,i:"Modem, internet bağlantısını eve ya da okula getiren cihazdır.",d:true,a:"Evdeki cihazlar internete modem üzerinden bağlanır."},
{o:5,i:"Bilgisayarlar ağ ile birbirine bağlanınca aynı yazıcıyı ortak kullanabilir.",d:true,a:"Kaynak paylaşmak, ağ kurmanın nedenlerinden biridir."},
{o:6,i:"Kablosuz (Wi-Fi) bağlantıda cihaz modeme kabloyla bağlanır.",d:false,a:"Wi-Fi kablosuz bağlantıdır. Kabloyla bağlanmaya kablolu (ethernet) bağlantı denir."},
{o:6,i:"İnternet, dünyanın en büyük geniş alan ağıdır (WAN).",d:true,a:"İnternet, ülkeleri ve şehirleri birbirine bağlayan çok büyük bir ağdır."}
],

/* ---------- 📝 TEST ---------- */
test:[
{o:0,s:"Arda arka planı saydam (şeffaf) bir logo hazırladı ve bu özelliğin korunmasını istiyor.",
 q:"Logoyu hangi dosya türünde kaydetmelidir?",
 c:[".png",".mp3",".docx",".pptx"],d:0,a:".png dosyaları saydam arka planı korur."},
{o:0,s:"Bir görselde arka plan, kişi ve yazı ayrı ayrı düzenlenebiliyor. Yazıyı değiştirince fotoğraf bozulmuyor.",
 q:"Bunu sağlayan özellik hangisidir?",
 c:["Katman","Kırpma","Döndürme","Piksel"],d:0,a:"Katmanlar sayesinde görselin her parçası ayrı düzenlenir."},
{o:1,s:"Elif belgesindeki önemli kelimelerin eğik yazılmasını istiyor.",
 q:"Hangi biçimi kullanmalıdır?",
 c:["İtalik","Kalın","Altı çizili","Ortala"],d:0,a:"İtalik, yazıyı sağa doğru eğik yazar."},
{o:1,s:"Hasan yazısının başlığını sayfanın tam ortasına almak istiyor.",
 q:"Hangi düğmeyi kullanmalıdır?",
 c:["Ortala","Sola yasla","Kalın","Yazdır"],d:0,a:"Ortala düğmesi yazıyı satırın ortasına getirir; bu bir hizalama işlemidir."},
{o:2,s:"Fatma belgesini bitirdi ve öğretmenine göndermeden önce son bir kez bakıyor.",
 q:"Hangisi belge kontrol listesinde <b>bulunmaz</b>?",
 c:["Bilgisayarın markası yazıldı mı?","Başlık var mı?","Yazım yanlışı var mı?","Kaynak yazıldı mı?"],d:0,a:"Belgede başlık, yazım, düzen, resim ve kaynak kontrol edilir."},
{o:3,s:"Burak’ın sunumunda bir slayttan diğerine geçerken sayfa dönerek değişiyor.",
 q:"Bu efekte ne ad verilir?",
 c:["Geçiş","Tema","Yazı tipi","Kaydetme"],d:0,a:"Slaytlar arasında görülen efekte geçiş denir."},
{o:3,s:"Öğretmen, sunumu tam ekranda sınıfa göstermeye başlıyor.",
 q:"Bunun için sunum programında hangi komut kullanılır?",
 c:["Slayt gösterisini başlat","Farklı kaydet","Yeni slayt ekle","Yazım denetimi"],d:0,a:"Slayt gösterisi sunumu tam ekran yapar; çoğu programda F5 tuşuyla başlar."},
{o:4,s:"Dört öğrenci aynı konuda birer slayt hazırlıyor.",
 q:"Hangi slayt sınıfın arkasından en kolay okunur?",
 c:["Koyu zeminde büyük beyaz yazılarla 4 kısa madde","Sarı zeminde beyaz yazılar","Küçük yazıyla iki uzun paragraf","Hiç başlığı olmayan karışık yazılar"],d:0,a:"Az ve büyük yazı, zeminden ayrılan renk slaytı okunaklı yapar."},
{o:5,s:"Bilişim sınıfındaki 20 bilgisayar, kablolarla aynı kutuya bağlanarak birbirleriyle haberleşiyor.",
 q:"Bilgisayarları kabloyla birbirine bağlayan bu cihaz hangisidir?",
 c:["Ağ anahtarı (switch)","Hoparlör","Tarayıcı","USB bellek"],d:0,a:"Ağ anahtarı, aynı ağdaki bilgisayarları kablolarla birbirine bağlar."},
{o:6,s:"Selin kablosuz kulaklığını telefonuna yakından bağlıyor; bunun için modem ya da internet gerekmiyor.",
 q:"Selin hangi bağlantıyı kullanmıştır?",
 c:["Bluetooth","Ethernet","Mobil veri","Kablolu ağ"],d:0,a:"Bluetooth, yakındaki iki cihazı kablosuz bağlar."},
{o:6,s:"Kübra otobüste giderken Wi-Fi olmadan telefonundan internete giriyor.",
 q:"Kübra hangi bağlantıyı kullanmaktadır?",
 c:["Mobil veri","Ethernet","Bluetooth","Yerel ağ kablosu"],d:0,a:"Mobil veri, operatörün baz istasyonları üzerinden internete bağlanmayı sağlar."}
],

/* ---------- 🔗 EŞLEŞTİRME ---------- */
esles:[
{b:"Set 1 · Programlar ve dosya türleri",c:[
 ["Kelime işlemci","Yazı yazıp belge hazırlamaya yarar (.docx, .odt)."],
 ["Sunum programı","Konuyu slaytlarla anlatmaya yarar (.pptx, .odp)."],
 ["Görsel düzenleme programı","Fotoğraf ve resimleri düzenlemeye yarar (.jpg, .png)."],
 ["PDF","Her cihazda aynı görünen, kolay değiştirilmeyen belge türü."]]},
{b:"Set 2 · Belge ve sunum",c:[
 ["Hizalama","Yazıyı sola, ortaya, sağa ya da iki yana yaslama"],
 ["Yazım denetimi","Yanlış yazılan kelimelerin altını çizen özellik"],
 ["Tema","Slaytların renk ve yazı tipini birlikte belirler"],
 ["Geçiş","Slaytlar arasındaki efekt"],
 ["Animasyon","Slayttaki bir nesnenin hareketi"]]},
{b:"Set 3 · Ağlar ve bağlantı",c:[
 ["Modem","İnternet bağlantısını eve getiren cihaz"],
 ["Yerel ağ (LAN)","Okul ya da ev gibi küçük alandaki ağ"],
 ["Geniş ağ (WAN)","Şehirleri ve ülkeleri bağlayan ağ"],
 ["Wi-Fi","Kablosuz ağ bağlantısı"],
 ["Ethernet","Kablolu ağ bağlantısı"]]}
],

/* ---------- ✏️ BOŞLUK DOLDURMA ---------- */
bosluk:[
{b:"Programlar",h:["piksel","kırpma","slayt","tema","kalın","PDF","katman","yazıcı"],
 s:[
 {m:"Dijital resmi oluşturan küçük renkli karelere ___ denir.",d:"piksel"},
 {m:"Fotoğrafın istenmeyen kenarlarını atma işlemine ___ denir.",d:"kırpma"},
 {m:"Sunumdaki her bir sayfaya ___ denir.",d:"slayt"},
 {m:"Bütün slaytların renk ve yazı tiplerini birlikte belirleyen hazır görünüme ___ denir.",d:"tema"},
 {m:"Belgenin her cihazda aynı görünmesi için ___ olarak kaydederiz.",d:"PDF"}]},
{b:"Ağlar ve bağlanma yöntemleri",h:["yerel","geniş","kablosuz","modem","Bluetooth","ağ","klavye"],
 s:[
 {m:"Okul ya da ev gibi küçük bir alandaki ağa ___ ağ (LAN) denir.",d:"yerel"},
 {m:"İnternet, dünyanın en büyük ___ ağıdır (WAN).",d:"geniş"},
 {m:"Wi-Fi, ___ bir bağlantı yöntemidir.",d:"kablosuz"},
 {m:"İnternet bağlantısını eve getiren cihaza ___ denir.",d:"modem"},
 {m:"Kablosuz kulaklık telefona ___ ile bağlanır.",d:"Bluetooth"}]}
],

/* ---------- 🔢 SIRALAMA ---------- */
sira:[
{b:"Afiş tasarlama",y:"Okul için bir afiş hazırlayacaksın. Adımları doğru sırayla seç.",
 s:["Afişle çözülecek sorunu belirle","Afişi kimlerin göreceğini düşün","Mesajı ve hikâyeyi yaz","Görsel, renk ve yazı tipini seç","Afişi hazırla","Ölçütlere göre kontrol et"]},
{b:"Belgeyi PDF olarak kaydetme",y:"Ödevini PDF olarak kaydedeceksin. Adımları sırala.",
 s:["Dosya menüsünü aç","Farklı Kaydet’i (ya da PDF olarak dışa aktar’ı) seç","Dosya türü olarak PDF’i seç","Dosyaya bir ad ver","Kaydet düğmesine bas"]},
{b:"Sunum hazırlama",y:"“Gezegenler” konusunda bir sunum hazırlayacaksın. Adımları sırala.",
 s:["Konuyu ve dinleyicileri belirle","Güvenilir kaynaklardan bilgi topla","Slaytlara kısa maddeler ve görseller ekle","Son slayta kaynakları yaz","Slaytları kontrol edip düzelt","Slayt gösterisini başlat ve sun"]}
],

/* ---------- 🖊️ KLASİK SORULAR ---------- */
klasik:[
{o:0,q:"Okulun kitap okuma haftası için afiş hazırlayacaksın. Tasarıma başlamadan önce vereceğin üç kararı yaz.",
 ornek:"Afişi kimlerin göreceğine (öğrenciler), vereceğim mesaja (“Kitap oku, dünyayı gez!”) ve kullanacağım görsel, renk ve yazı tipine karar veririm.",
 k:["Hedef kitleyi yazdım","Mesajı yazdım","Görsel, renk ya da yazı tipi seçimini yazdım"]},
{o:1,q:"Kelime işlemci programında bir ödev belgesi hazırlarken kullanabileceğin üç biçimlendirme özelliğini örnekle yaz.",
 ornek:"Başlığı kalın ve büyük yaparım, başlığı ortalarım, önemli kelimeleri italik yazarım, belgeye resim eklerim.",
 k:["Bir yazı biçimi özelliği yazdım","Hizalamayı yazdım","Örnek verdim"]},
{o:2,q:"Arkadaşının hazırladığı bir belgeyi değerlendireceksin. Belgede kontrol edeceğin üç şeyi yaz.",
 ornek:"Başlığı var mı, yazım yanlışı var mı, paragraflara ayrılmış mı, resim konuya uygun mu, kaynak yazılmış mı diye bakarım.",
 k:["Başlık ya da paragraf düzenini yazdım","Yazım kontrolünü yazdım","Üç madde yazdım"]},
{o:3,q:"Sunum programındaki geçiş ile animasyon arasındaki farkı bir örnekle açıkla.",
 ornek:"Geçiş, bir slayttan diğerine geçerken görülen efekttir; sayfanın kayması gibi. Animasyon ise slaytın içindeki bir nesnenin hareketidir; başlığın dönerek gelmesi gibi.",
 k:["Geçişi açıkladım","Animasyonu açıkladım","Örnek verdim"]},
{o:4,q:"İyi bir sunum hazırlamak için dikkat edilmesi gereken üç kuralı yaz.",
 ornek:"Slaytlara az ve kısa yazı yazılır, yazılar büyük ve okunaklı olur, yazı ve arka plan renkleri birbirinden ayrılır, konuya uygun görseller kullanılır.",
 k:["Yazı miktarıyla ilgili kuralı yazdım","Okunaklılık ya da renk kuralını yazdım","Görsel kullanımıyla ilgili kuralı yazdım"]},
{o:5,q:"Bir okulda bilgisayar ağı kurulmasının iki yararını yaz. Ağda kullanılan iki cihazın adını da ekle.",
 ornek:"Bütün bilgisayarlar aynı yazıcıyı kullanabilir ve dosyalar paylaşılabilir. Ağda modem ve ağ anahtarı (switch) kullanılır.",
 k:["İki yarar yazdım","İki ağ cihazı yazdım","Cümlelerim anlaşılır"]},
{o:6,q:"Kablolu ve kablosuz bağlantıyı karşılaştır. Her birine bir örnek ver.",
 ornek:"Kablolu (ethernet) bağlantıda cihaz modeme kabloyla bağlanır, genellikle daha hızlı ve kesintisizdir; masaüstü bilgisayar örnektir. Kablosuz (Wi-Fi) bağlantıda kablo gerekmez, evin içinde dolaşılabilir; telefon örnektir.",
 k:["Kablolu bağlantıyı açıkladım","Kablosuz bağlantıyı açıkladım","Her birine örnek verdim"]}
]

};
