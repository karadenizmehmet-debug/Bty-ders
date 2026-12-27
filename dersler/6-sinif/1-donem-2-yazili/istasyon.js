/* ============================================================
   BTY 6. Sınıf · 1. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: öğrenme çıktısı sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={

/* ---------- 🔍 BİLİM DEDEKTİFİ ---------- */
vaka:[
{o:0,b:"Kantinin Boş Rafı",
 v:"Kantinde ayran her cuma öğleden önce bitiyor. Kantin sorumlusu her gün aynı sayıda ayran getiriyor. Elinde bir aylık satış tablosu var ama tabloda yüzlerce satır olduğu için bir sonuç çıkaramıyor.",
 i:["Yüzlerce satırı tek tek okumak zordur.","Satışlar günlere göre toplanırsa günler karşılaştırılabilir.","Sütun grafiğinde en uzun sütun en çok satılan günü gösterir."],
 q:"Kantin sorumlusu ne yapmalıdır?",
 c:["Satışları günlere göre toplayıp sütun grafiği çizmeli ve cuma günü daha çok ayran getirmeli.","Tabloyu silip yeniden başlamalı.","Ayran satmayı bırakmalı."],d:0,
 a:"Toplama, sıralama ve grafik tablodaki verileri bulguya dönüştürür. Bulgu da doğru karar vermeye yardım eder."},
{o:1,b:"Jaguar Araştırması",
 v:"Deniz, fen ödevi için jaguar adlı hayvanı araştırıyor. Arama motoruna “jaguar” yazınca sonuçların çoğu aynı adlı bir otomobil markasıyla ilgili çıkıyor.",
 i:["Arama motoru “jaguar” geçen bütün sayfaları getiriyor.","İstemediğimiz bir kelimeyi sonuçlardan çıkarmanın bir yolu var.","Kelimenin önüne eksi (-) işareti konunca o kelimenin geçtiği sonuçlar çıkarılır."],
 q:"Deniz aramasını nasıl yazmalıdır?",
 c:["jaguar hayvan -araba","jaguar araba","\"jaguar\" araba fiyatları"],d:0,
 a:"Eksi işareti istenmeyen kelimeyi dışarıda bırakır; “hayvan” kelimesi de aramayı daraltır."},
{o:2,b:"Kapanacak Hesap Mesajı",
 v:"Zeynep’e “Hesabınız 24 saat içinde kapatılacak! Kapatılmaması için şifrenizi bu bağlantıya girin.” yazan bir e-posta geliyor. Gönderen adresi resmî görünmüyor ve mesajda yazım hataları var.",
 i:["Gerçek kurumlar şifreni e-postayla istemez.","Korkutup acele ettiren mesajlar dolandırıcıların sık kullandığı bir yoldur.","Bu tür sahte mesajlarla şifre ve bilgi çalmaya oltalama denir."],
 q:"Zeynep ne yapmalıdır?",
 c:["Bağlantıya tıklamamalı, şifresini girmemeli ve durumu ailesine bildirmeli.","Hesabı kapanmasın diye şifresini hemen yazmalı.","Mesajı bütün arkadaşlarına iletmeli."],d:0,
 a:"Şifre isteyen, acele ettiren mesajlar dolandırıcılık (oltalama) olabilir. Bağlantıya tıklanmaz, şifre paylaşılmaz."},
{o:3,b:"Dergideki Tanıdık Şiir",
 v:"Okul dergisinde Berat’ın adıyla bir şiir yayımlanıyor. Bir öğrenci, aynı şiirin yıllar önce basılmış bir kitapta başka bir şairin adıyla yer aldığını fark ediyor.",
 i:["Şiir de resim ve müzik gibi bir eserdir.","Eserin sahibi, onu ortaya koyan kişidir.","Başkasının eserini kendi adıyla yayımlamak eser sahibinin hakkını çiğner."],
 q:"Berat’ın yaptığı yanlış nedir?",
 c:["Başkasının eserini kendisininmiş gibi yayımlamıştır.","Şiiri çok kısa yazmıştır.","Şiiri kitaptan okumuştur."],d:0,
 a:"Bu davranış telif hakkını çiğner. Eserin sahibi mutlaka belirtilir, yayımlamak için izin alınır."},
{o:4,b:"Kaybolan Fotoğraflar",
 v:"Arda’nın bilgisayarı bozuluyor ve tüm tatil fotoğrafları kayboluyor. Fotoğrafların başka hiçbir yerde kopyası yok.",
 i:["Cihazlar bozulabilir, çalınabilir ya da virüs bulaşabilir.","Önemli dosyaların başka bir yerde de kopyası olmalıdır.","Bu kopyaya yedek denir; harici diskte ya da bulutta saklanabilir."],
 q:"Arda bundan sonra ne yapmalıdır?",
 c:["Önemli dosyalarını düzenli olarak harici diske ya da buluta yedeklemeli.","Fotoğraf çekmeyi bırakmalı.","Bilgisayarını hiç açmamalı."],d:0,
 a:"Düzenli yedekleme, cihaz bozulsa bile dosyaların kaybolmamasını sağlar."},
{o:5,b:"Kırılmış Oyun",
 v:"Umut, ücretli bir oyunun “bedava” sürümünü bilinmeyen bir siteden indiriyor. Oyunu kurduktan sonra bilgisayarı yavaşlıyor, ekranda sürekli reklamlar açılıyor.",
 i:["Oyunun lisansı ücretli; yani satın alınarak kullanılır.","Lisansı kırılıp dağıtılan yazılıma korsan yazılım denir.","Korsan yazılımların içine zararlı yazılım gizlenmiş olabilir."],
 q:"Umut ne yapmalıydı?",
 c:["Oyunu resmî sitesinden almalı ya da ücretsiz lisanslı bir oyun seçmeliydi.","Aynı oyunu başka bir korsan siteden indirmeliydi.","Antivirüs programını kapatmalıydı."],d:0,
 a:"Korsan yazılım hem yasal değildir hem de cihaza zarar verebilir. Yazılımlar resmî sitelerinden, lisansına uygun edinilir."},
{o:6,b:"Kediyi Tanımayan Model",
 v:"Sınıf, kedi ve köpekleri ayıran bir model geliştirdi. Modele yüklenen kedi resimlerinin hepsi beyaz kedilerdi. Test sırasında model, siyah bir kediyi “köpek” olarak tanıdı.",
 i:["Model yalnızca kendisine gösterilen örneklerden öğrenir.","Bütün kedi örnekleri aynı renkteydi.","Veri çeşitli olmazsa model farklı örnekleri tanıyamaz."],
 q:"Modelin hata yapmasının nedeni nedir?",
 c:["Eğitim verisi çeşitli değildi; farklı renklerde kedi resmi yoktu.","Bilgisayarın ekranı küçüktü.","Model çok fazla resimle eğitilmişti."],d:0,
 a:"Yapay zekâ çıktısı girdilere bağlıdır. Veri dengeli, çeşitli ve doğru etiketli olmalıdır."}
],

/* ---------- ✅ DOĞRU MU YANLIŞ MI ---------- */
dy:[
{o:0,i:"Sütun grafiğinde en uzun sütun en büyük değeri gösterir.",d:true,a:"Sütunun boyu değerle birlikte artar."},
{o:0,i:"MAK fonksiyonu sayıların toplamını bulur.",d:false,a:"MAK en büyük değeri bulur. Toplam için TOPLA kullanılır."},
{o:1,i:"Tırnak içine yazılan kelimeler yan yana ve aynen aranır.",d:true,a:"Örnek: \"Yunus Emre şiirleri\""},
{o:1,i:"Arama sonuçlarında ilk sırada çıkan bilgi her zaman doğrudur.",d:false,a:"Bilgi güvenilir kaynaklardan kontrol edilir ve karşılaştırılır."},
{o:2,i:"Arkadaşımızın şifresini biliyorsak hesabına girmemizde sakınca yoktur.",d:false,a:"Başkasının hesabına izinsiz girmek etik değildir ve suçtur."},
{o:2,i:"Ortak kullanılan bilgisayarda işimiz bitince hesabımızdan çıkış yapmalıyız.",d:true,a:"Açık kalan hesaba başkaları girebilir."},
{o:3,i:"İnternetteki her resim ve müzik izin almadan kullanılabilir.",d:false,a:"Eserler telif hakkıyla korunur; izin ya da serbest kullanım lisansı gerekir."},
{o:3,i:"Bir öğrencinin çizdiği resim de bir eserdir ve telif hakkı vardır.",d:true,a:"Eser, kim üretirse üretsin emeğin ürünüdür."},
{o:4,i:"İki adımlı doğrulama, şifre çalınsa bile hesabı korumaya yardım eder.",d:true,a:"Girişte telefona gelen ikinci kod da istenir."},
{o:4,i:"Programların güncellemelerini yapmak güvenliği artırır.",d:true,a:"Güncellemeler güvenlik açıklarını kapatır."},
{o:5,i:"Açık kaynak kodlu yazılımların kodları herkese açıktır ve geliştirilebilir.",d:true,a:"Pardus ve LibreOffice açık kaynak kodlu yazılımlardır."},
{o:5,i:"Ücretsiz olan her programın kaynak kodu değiştirilebilir.",d:false,a:"Ücretsiz (freeware) programların kodu kapalı olabilir. Kodu değiştirilebilenler açık kaynak kodludur."},
{o:6,i:"Yapay zekâ modeline yanlış etiketli resimler verilirse model yanlış öğrenebilir.",d:true,a:"Çıktının doğruluğu girdinin doğruluğuna bağlıdır."}
],

/* ---------- 📝 TEST ---------- */
test:[
{o:0,s:"Sınıftaki öğrencilerin en sevdiği meyveler sayıldı: elma 9, muz 12, çilek 7.",
 q:"Hangi meyvenin daha çok sevildiğini bir bakışta karşılaştırmak için hangisi kullanılır?",
 c:["Sütun grafiği","Ses kaydı","Slayt geçişi","E-posta"],d:0,a:"Değerleri karşılaştırmak için sütun grafiği uygundur."},
{o:0,s:"B2’den B31’e kadar öğrencilerin boyları yazılı.",
 q:"En uzun boyu bulan formül hangisidir?",
 c:["=MAK(B2:B31)","=MİN(B2:B31)","=TOPLA(B2:B31)","MAK B2 B31"],d:0,a:"MAK en büyük değeri bulur; formül = ile başlar."},
{o:1,s:"Güneş sistemi hakkında yalnızca PDF dosyaları aranacak.",
 q:"Arama nasıl yazılmalıdır?",
 c:["güneş sistemi filetype:pdf","güneş sistemi -pdf","\"pdf\"","site:pdf"],d:0,a:"filetype: komutu belirli türdeki dosyaları arar."},
{o:2,s:"Biri, başkasının adını ve fotoğraflarını kullanarak sahte bir hesap açıyor.",
 q:"Bu hangi siber suçtur?",
 c:["Kimlik hırsızlığı","Korsanlık","Yedekleme","Geri bildirim"],d:0,a:"Başkasının bilgilerini kullanıp onun adına hareket etmek kimlik hırsızlığıdır."},
{o:2,s:"Ayça, sınıf gezisinde çektiği grup fotoğrafını herkese açık hesabında paylaşmak istiyor.",
 q:"Paylaşmadan önce ne yapmalıdır?",
 c:["Fotoğraftaki kişilerden izin almalı","Fotoğrafı büyütmeli","Arkadaşlarının adreslerini eklemeli","Yorumları kapatıp hemen paylaşmalı"],d:0,a:"Başkasının görüntüsü izinsiz paylaşılmaz."},
{o:3,s:"Bir grup, video ödevine arka plan müziği ekleyecek.",
 q:"Hangi müziği güvenle kullanabilirler?",
 c:["Kullanımına izin verilen telifsiz bir müziği","En çok dinlenen yeni şarkıyı","İnternetten izinsiz indirdikleri bir şarkıyı","Başka bir grubun habersiz aldıkları kaydını"],d:0,a:"Telifsiz ya da kullanım izni verilmiş müzikler seçilir, koşulları okunur."},
{o:4,s:"Bir zararlı yazılım bilgisayardaki dosyaları kilitleyip açmak için para istiyor.",
 q:"Bu zararlı yazılımın adı nedir?",
 c:["Fidye yazılımı","Antivirüs","Tarayıcı","Açık kaynak"],d:0,a:"Dosyaları rehin alıp para isteyen yazılım fidye yazılımıdır."},
{o:4,s:"Sınavdan sonra notlar sisteme giriliyor. Birisi notları izinsizce değiştiriyor.",
 q:"Bilgi güvenliğinin hangi bileşeni zarar görmüştür?",
 c:["Bütünlük","Erişilebilirlik","Geri bildirim","Gürültü"],d:0,a:"Bilginin izinsiz değiştirilmesi bütünlüğü bozar."},
{o:5,s:"Bir oyunu 7 gün ücretsiz oynayabiliyorsun, sonra satın alman isteniyor.",
 q:"Bu oyunun lisans türü hangisidir?",
 c:["Deneme sürümü","Açık kaynak kodlu","Korsan","Tamamen ücretsiz"],d:0,a:"Belirli süre denenip sonra satın alınan yazılıma deneme sürümü denir."},
{o:6,s:"Bir model geri dönüşüm atıklarını ayıracak. Öğrenciler önce “plastik”, “kâğıt”, “cam” gruplarına resimler yüklüyor.",
 q:"Bu adımda ne yapılmaktadır?",
 c:["Veri toplanıp etiketleniyor","Model test ediliyor","Sonuç paylaşılıyor","Program siliniyor"],d:0,a:"Model geliştirmede önce veri toplanır ve etiketlenir, sonra model eğitilir ve test edilir."},
{o:6,s:"Öğrenciler kuşları seslerinden tanıyan bir yapay zekâ modeli yapacak.",
 q:"Modele hangi tür girdi verilmelidir?",
 c:["Kuş sesi kayıtları","Kuşlar hakkında şiirler","Uçak fotoğrafları","Sınıf listesi"],d:0,a:"Girdinin türü modelin amacına uygun olmalıdır."}
],

/* ---------- 🔗 EŞLEŞTİRME ---------- */
esles:[
{b:"Set 1 · Tablolama ve arama",c:[
 ["ORTALAMA","Seçilen sayıların ortalamasını bulur"],
 ["MAK","En büyük değeri bulur"],
 ["Filtreleme","Yalnızca istenen satırları gösterir"],
 ["Tırnak işareti","Kelimeleri yan yana ve aynen arar"],
 ["site:","Yalnızca belirli bir sitede arar"]]},
{b:"Set 2 · Etik ve güvenlik",c:[
 ["Gizlilik","Bilgiyi yetkisiz kişilerin görmemesi"],
 ["Bütünlük","Bilginin izinsiz değiştirilmemesi"],
 ["Erişilebilirlik","Bilgiye gerektiğinde ulaşabilmek"],
 ["Oltalama","Sahte mesajlarla şifre çalma"],
 ["Telif hakkı","Eser sahibinin eseri üzerindeki hakkı"]]},
{b:"Set 3 · Lisans ve yapay zekâ girdileri",c:[
 ["Açık kaynak kod","Kodları herkese açık, geliştirilebilen yazılım"],
 ["Deneme sürümü","Belirli süre ücretsiz kullanılıp sonra satın alınır"],
 ["Girdi","Yapay zekâya öğrenmesi için verilen veri"],
 ["Etiketli veri","Her örneğin ne olduğu yazılmış veri"],
 ["Açık veri","Herkesin kullanımına izin verilen veri"]]}
],

/* ---------- ✏️ BOŞLUK DOLDURMA ---------- */
bosluk:[
{b:"Tablolama ve internette arama",h:["formül","ORTALAMA","grafik","eksi","görsel","hoparlör","tırnak"],
 s:[
 {m:"= ile başlayan hesaplama ifadesine ___ denir.",d:"formül"},
 {m:"Sayıların ortalamasını ___ fonksiyonu bulur.",d:"ORTALAMA"},
 {m:"Tablodaki değerleri çizimle göstermek için ___ kullanılır.",d:"grafik"},
 {m:"İstemediğimiz kelimeyi aramadan çıkarmak için önüne ___ işareti koyarız.",d:"eksi"},
 {m:"Fotoğraf kullanarak yapılan aramaya ___ arama denir.",d:"görsel"}]},
{b:"Etik, güvenlik ve yapay zekâ",h:["telif","fidye","açık kaynak","girdi","yedek","izin","piksel"],
 s:[
 {m:"Bir eserin sahibine ait kullanım hakkına ___ hakkı denir.",d:"telif"},
 {m:"Dosyaları kilitleyip para isteyen zararlı programa ___ yazılımı denir.",d:"fidye"},
 {m:"Pardus ve LibreOffice ___ kodlu yazılımlardır.",d:"açık kaynak"},
 {m:"Yapay zekâya öğrenmesi için verilen verilere ___ denir.",d:"girdi"},
 {m:"Önemli dosyaların başka yerde saklanan kopyasına ___ denir.",d:"yedek"},
 {m:"Arkadaşımızın fotoğrafını kullanmadan önce ondan ___ almalıyız.",d:"izin"}]}
],

/* ---------- 🔢 SIRALAMA ---------- */
sira:[
{b:"Tablolamayla araştırma",y:"Tablolama programıyla bir araştırma yapacaksın. Adımları sırala.",
 s:["Merak ettiğin durumu belirle","Araştırma sorusunu yaz","Verileri topla","Verileri tabloya düzenli yaz","Hesapla, sırala ve grafik çiz","Bulguları yorumla"]},
{b:"Ödevde internetten resim kullanma",y:"Ödevine internette bulduğun bir resmi ekleyeceksin. Telif hakkına uygun sırayı seç.",
 s:["Konuya uygun resmi ara","Resmin kullanım iznine bak","İzin yoksa sahibinden izin iste","Resmi ödevine ekle","Resmin altına sahibini ve kaynağını yaz"]},
{b:"Yapay zekâ için girdi toplama",y:"Atıkları ayıran bir model için veri toplayacaksın. Adımları sırala.",
 s:["Modelin amacını belirle","Toplanacak veri türünü seç","Fotoğrafları çek ya da izinli kaynaklardan bul","Fotoğrafları “plastik”, “kâğıt”, “cam” diye etiketle","Etiketleri ve sayıları kontrol et","Verileri modele yükle"]}
],

/* ---------- 🖊️ KLASİK SORULAR ---------- */
klasik:[
{o:0,q:"Sınıfındaki öğrencilerin haftada kaç saat kitap okuduğunu tabloya yazdın. Bu tablodan sonuç çıkarmak için yapabileceğin iki işlemi yaz.",
 ornek:"Saatleri büyükten küçüğe sıralayıp en çok okuyanı bulurum. ORTALAMA fonksiyonuyla sınıfın ortalamasını hesaplarım. Sütun grafiği çizip karşılaştırırım.",
 k:["İki işlem yazdım","Her işlemle ne bulacağımı yazdım","Doğru kavramlar kullandım"]},
{o:1,q:"Arama motorunda daha doğru sonuç bulmak için kullanabileceğin iki yolu örnekle yaz.",
 ornek:"Kelimeleri tırnak içine alırım: \"Yunus Emre şiirleri\". Yalnızca PDF ararım: güneş sistemi filetype:pdf.",
 k:["Birinci yolu yazdım","İkinci yolu yazdım","Örnek verdim"]},
{o:2,q:"İnternette karşılaşılabilecek iki siber suç türünü yaz. Bu suçlardan korunmak için birer önlem öner.",
 ornek:"Dolandırıcılık (oltalama): şifre isteyen bağlantılara tıklamam. Kimlik hırsızlığı: kişisel bilgilerimi ve şifremi kimseyle paylaşmam.",
 k:["İki siber suç türü yazdım","Her birine uygun önlem yazdım","Örnekler doğru"]},
{o:3,q:"Ödevinde internetten bulduğun bir resmi kullanacaksın. Telif hakkına uygun davranmak için neler yaparsın?",
 ornek:"Resmin kullanım iznine bakarım; izin verilmiş bir resim seçerim. Gerekirse sahibinden izin isterim. Ödevime resmin sahibini ve sitesini yazarım.",
 k:["İzni kontrol etmeyi yazdım","Kaynak göstermeyi yazdım","Cümlelerim anlaşılır"]},
{o:4,q:"Bilgisayarını ve hesaplarını siber saldırılardan korumak için alacağın üç önlemi yaz.",
 ornek:"Güçlü şifre kullanırım, iki adımlı doğrulamayı açarım, antivirüs programını güncel tutarım, önemli dosyalarımı yedeklerim.",
 k:["Hesapla ilgili bir önlem yazdım","Cihazla ilgili bir önlem yazdım","Üç önlem yazdım"]},
{o:5,q:"Açık kaynak kodlu yazılım ile ücretli (ticari) yazılımı karşılaştır. Birer benzerlik ve fark yaz.",
 ornek:"Benzerlik: İkisinin de bir lisansı ve kullanım koşulları vardır. Fark: Açık kaynak kodlu yazılım ücretsizdir ve kodu değiştirilebilir; ücretli yazılım satın alınır ve kodu değiştirilemez.",
 k:["Bir benzerlik yazdım","Bir fark yazdım","Örnek verdim ya da doğru kavram kullandım"]},
{o:6,q:"Bir yapay zekâ modelinin doğru sonuç vermesi için verinin nasıl olması gerektiğini üç maddede yaz.",
 ornek:"Veri doğru etiketlenmiş olmalı, her gruptan yeterli ve dengeli sayıda örnek olmalı, örnekler çeşitli ve güncel olmalı. Kişisel veriler izinsiz kullanılmamalı.",
 k:["Doğru etiketlemeyi yazdım","Dengeli ya da yeterli veriyi yazdım","Çeşitlilik, güncellik ya da izin konusunu yazdım"]}
]

};
