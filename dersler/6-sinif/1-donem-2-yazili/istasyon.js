/* ============================================================
   BTY 6. Sınıf · 1. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: konu grubu sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={

/* ---------- 🔍 BİLİM DEDEKTİFİ ---------- */
vaka:[
{o:4,b:"Çok Büyük Video Dosyası",
 v:"Emir, okul tanıtım videosunu bitirdi. Videoyu arkadaşlarına göndermek istiyor ama video programının kendi proje dosyasını gönderiyor. Arkadaşları dosyayı telefonlarında hiçbir şekilde açamıyor.",
 i:["Proje dosyası yalnızca o video programında açılır.","Video herkesin açabileceği bir biçimde kaydedilmelidir.","Bu işleme dışa aktarma denir; .mp4 en yaygın video biçimidir."],
 q:"Emir ne yapmalıdır?",
 c:["Videoyu .mp4 gibi yaygın bir biçimde dışa aktarıp göndermeli.","Proje dosyasının adını değiştirmeli.","Arkadaşlarından yeni telefon almalarını istemeli."],d:0,
 a:"Video düzenleme programındaki çalışma, her cihazda açılabilmesi için .mp4 gibi bir video biçiminde dışa aktarılır."},
{o:5,b:"Jaguar Araştırması",
 v:"Deniz, fen ödevi için jaguar adlı hayvanı araştırıyor. Arama motoruna “jaguar” yazınca sonuçların çoğu aynı adlı bir otomobil markasıyla ilgili çıkıyor.",
 i:["Arama motoru “jaguar” geçen bütün sayfaları getiriyor.","İstemediğimiz bir kelimeyi sonuçlardan çıkarmanın bir yolu var.","Kelimenin önüne eksi (-) işareti konunca o kelimenin geçtiği sonuçlar çıkarılır."],
 q:"Deniz aramasını nasıl yazmalıdır?",
 c:["jaguar hayvan -araba","jaguar araba","\"jaguar\" araba fiyatları"],d:0,
 a:"Eksi işareti istenmeyen kelimeyi dışarıda bırakır; “hayvan” kelimesi de aramayı daraltır."},
{o:6,b:"Herkese Giden Cevap",
 v:"Öğretmen, 30 velinin adresini e-postanın Kime alanına yazarak bir duyuru gönderiyor. Bir veli “Tamam” yazıp herkese yanıt verince bütün velilere onlarca gereksiz e-posta gidiyor; ayrıca herkesin adresi birbirine görünüyor.",
 i:["Kime alanındaki tüm adresler bütün alıcılara görünür.","Bazı alanlara yazılan adresler diğer alıcılara gösterilmez.","Bu alan Gizli (BCC) alanıdır."],
 q:"Öğretmen veli adreslerini hangi alana yazmalıydı?",
 c:["Gizli (BCC) alanına","Konu alanına","Ek bölümüne"],d:0,
 a:"BCC’ye yazılan alıcılar birbirini görmez; böylece adresler gizli kalır ve herkese yanıt sorunu azalır."},
{o:7,b:"Kapanacak Hesap Mesajı",
 v:"Zeynep’e “Hesabınız 24 saat içinde kapatılacak! Kapatılmaması için şifrenizi bu bağlantıya girin.” yazan bir e-posta geliyor. Gönderen adresi resmî görünmüyor ve mesajda yazım hataları var.",
 i:["Gerçek kurumlar şifreni e-postayla istemez.","Korkutup acele ettiren mesajlar dolandırıcıların sık kullandığı bir yoldur.","Bu tür sahte mesajlarla şifre ve bilgi çalmaya oltalama denir."],
 q:"Zeynep ne yapmalıdır?",
 c:["Bağlantıya tıklamamalı, şifresini girmemeli ve durumu ailesine bildirmeli.","Hesabı kapanmasın diye şifresini hemen yazmalı.","Mesajı bütün arkadaşlarına iletmeli."],d:0,
 a:"Şifre isteyen, acele ettiren mesajlar dolandırıcılık (oltalama) olabilir. Bağlantıya tıklanmaz, şifre paylaşılmaz."},
{o:8,b:"Kaybolan Fotoğraflar",
 v:"Arda’nın bilgisayarı bozuluyor ve tüm tatil fotoğrafları kayboluyor. Fotoğrafların başka hiçbir yerde kopyası yok.",
 i:["Cihazlar bozulabilir, çalınabilir ya da virüs bulaşabilir.","Önemli dosyaların başka bir yerde de kopyası olmalıdır.","Bu kopyaya yedek denir; harici diskte ya da bulutta saklanabilir."],
 q:"Arda bundan sonra ne yapmalıdır?",
 c:["Önemli dosyalarını düzenli olarak harici diske ya da buluta yedeklemeli.","Fotoğraf çekmeyi bırakmalı.","Bilgisayarını hiç açmamalı."],d:0,
 a:"Düzenli yedekleme, cihaz bozulsa bile dosyaların kaybolmamasını sağlar."},
{o:9,b:"Kediyi Tanımayan Model",
 v:"Sınıf, kedi ve köpekleri ayıran bir model geliştirdi. Modele yüklenen kedi resimlerinin hepsi beyaz kedilerdi. Test sırasında model, siyah bir kediyi “köpek” olarak tanıdı.",
 i:["Model yalnızca kendisine gösterilen örneklerden öğrenir.","Bütün kedi örnekleri aynı renkteydi.","Veri çeşitli olmazsa model farklı örnekleri tanıyamaz."],
 q:"Modelin hata yapmasının nedeni nedir?",
 c:["Eğitim verisi çeşitli değildi; farklı renklerde kedi resmi yoktu.","Bilgisayarın ekranı küçüktü.","Model çok fazla resimle eğitilmişti."],d:0,
 a:"Yapay zekâ çıktısı girdilere bağlıdır. Veri dengeli, çeşitli ve doğru etiketli olmalıdır."}
],

/* ---------- ✅ DOĞRU MU YANLIŞ MI ---------- */
dy:[
{o:0,i:"Sanal gerçeklik gözlüğü, kişiyi bilgisayarda oluşturulmuş bir ortama taşır.",d:true,a:"Sanal gerçeklikte kişi tamamen sanal bir ortamdadır."},
{o:1,i:"Tablolama programında formüller = işaretiyle başlar.",d:true,a:"Örnek: =TOPLA(B2:B6)"},
{o:2,i:"“Sınıfımızın en sevdiği meyve hangisidir?” sorusu verilerle cevaplanabilir.",d:true,a:"Anketle veri toplanıp tabloya yazılarak cevaplanabilir."},
{o:3,i:"Ses dosyalarında kalite arttıkça dosya boyutu küçülür.",d:false,a:"Kalite arttıkça dosya boyutu büyür."},
{o:4,i:"Hikâye taslağı (storyboard), video çekildikten sonra hazırlanır.",d:false,a:"Hikâye taslağı çekimden önce hazırlanan sahne sahne plandır."},
{o:4,i:".mp4, bir video dosya biçimidir.",d:true,a:".mp4, .avi, .mov ve .mkv video biçimleridir."},
{o:5,i:"Tırnak içine yazılan kelimeler yan yana ve aynen aranır.",d:true,a:"Örnek: \"Yunus Emre şiirleri\""},
{o:6,i:"E-posta eş zamanlı bir iletişim aracıdır.",d:false,a:"E-postanın cevabı sonradan verilir; farklı zamanlı iletişimdir."},
{o:6,i:"E-postanın konu alanı boş bırakılabilir, önemli değildir.",d:false,a:"Konu, mesajın ne hakkında olduğunu gösterir; doldurulmalıdır."},
{o:7,i:"İnternetteki her resim ve müzik izin almadan kullanılabilir.",d:false,a:"Eserler telif hakkıyla korunur; izin ya da serbest kullanım lisansı gerekir."},
{o:8,i:"Açık kaynak kodlu yazılımların kodları herkese açıktır ve geliştirilebilir.",d:true,a:"Pardus ve LibreOffice açık kaynak kodlu yazılımlardır."},
{o:8,i:"İki adımlı doğrulama, şifre çalınsa bile hesabı korumaya yardım eder.",d:true,a:"Girişte telefona gelen ikinci kod da istenir."},
{o:9,i:"Yapay zekâ araçları hiçbir zaman yanlış bilgi vermez.",d:false,a:"Yapay zekâ hata yapabilir; cevaplar güvenilir kaynaklarla doğrulanmalıdır."}
],

/* ---------- 📝 TEST ---------- */
test:[
{o:0,s:"Bir uygulama, telefon kamerasıyla bakılan odaya sanal bir koltuk yerleştiriyor.",
 q:"Bu hangi teknolojidir?",
 c:["Artırılmış gerçeklik","Sanal gerçeklik","3B yazıcı","Bulut bilişim"],d:0,a:"Gerçek görüntünün üzerine sanal nesne eklemek artırılmış gerçekliktir."},
{o:1,s:"B2’den B6’ya kadar olan hücrelerdeki sayıların ortalaması bulunacak.",
 q:"Hangi formül yazılmalıdır?",
 c:["=ORTALAMA(B2:B6)","=TOPLA(B2:B6)","=MAK(B2:B6)","ORTALAMA B2 B6"],d:0,a:"ORTALAMA fonksiyonu seçilen sayıların ortalamasını bulur."},
{o:2,s:"Haftanın günlerine göre kantinde satılan su şişelerinin sayısı karşılaştırılacak.",
 q:"Hangi grafik en uygundur?",
 c:["Sütun grafiği","Pasta grafiği","Hiçbiri","Harita"],d:0,a:"Değerleri karşılaştırmak için sütun grafiği kullanılır."},
{o:3,s:"Bir ses kaydını her cihazda açılabilmesi için kaydedeceksin.",
 q:"Hangi biçimi seçmelisin?",
 c:[".mp3",".docx",".pptx",".xlsx"],d:0,a:".mp3 yaygın bir ses biçimidir."},
{o:4,s:"Video düzenleme programında iki video parçası arasında görüntü kararıp yeniden açılıyor.",
 q:"Bu özelliğe ne ad verilir?",
 c:["Geçiş efekti","Kırpma","Dışa aktarma","Gürültü"],d:0,a:"İki parça arasındaki yumuşak geçişe geçiş efekti denir."},
{o:5,s:"Güneş sistemi hakkında yalnızca PDF dosyaları aranacak.",
 q:"Arama nasıl yazılmalıdır?",
 c:["güneş sistemi filetype:pdf","güneş sistemi -pdf","\"pdf\"","site:pdf"],d:0,a:"filetype: komutu belirli türdeki dosyaları arar."},
{o:6,s:"Öğretmen, sınıfa canlı ders yapıyor; öğrenciler soruları anında soruyor.",
 q:"Bu iletişim hangi türdedir?",
 c:["Eş zamanlı","Farklı zamanlı","Tek yönlü yazışma","Mektup"],d:0,a:"Kişiler aynı anda iletişim kurduğu için eş zamanlıdır."},
{o:7,s:"Biri, başkasının adını ve fotoğraflarını kullanarak sahte bir hesap açıyor.",
 q:"Bu hangi siber suçtur?",
 c:["Kimlik hırsızlığı","Korsanlık","Yedekleme","Geri bildirim"],d:0,a:"Başkasının bilgilerini kullanıp onun adına hareket etmek kimlik hırsızlığıdır."},
{o:8,s:"Bir zararlı yazılım bilgisayardaki dosyaları kilitleyip açmak için para istiyor.",
 q:"Bu zararlı yazılımın adı nedir?",
 c:["Fidye yazılımı","Antivirüs","Tarayıcı","Açık kaynak"],d:0,a:"Dosyaları rehin alıp para isteyen yazılım fidye yazılımıdır."},
{o:8,s:"Sınavdan sonra notlar sisteme giriliyor. Birisi notları izinsizce değiştiriyor.",
 q:"Bilgi güvenliğinin hangi bileşeni zarar görmüştür?",
 c:["Bütünlük","Erişilebilirlik","Geri bildirim","Gürültü"],d:0,a:"Bilginin izinsiz değiştirilmesi bütünlüğü bozar."},
{o:9,s:"Bir model geri dönüşüm atıklarını ayıracak. Öğrenciler önce “plastik”, “kâğıt”, “cam” gruplarına resimler yüklüyor.",
 q:"Bu adımda ne yapılmaktadır?",
 c:["Veri toplanıp etiketleniyor","Model test ediliyor","Sonuç paylaşılıyor","Program siliniyor"],d:0,a:"Model geliştirmede önce veri toplanır ve etiketlenir, sonra model eğitilir ve test edilir."}
],

/* ---------- 🔗 EŞLEŞTİRME ---------- */
esles:[
{b:"Set 1 · Ses ve video",c:[
 ["Zaman çizelgesi","Video ve seslerin sırayla dizildiği şerit"],
 ["Hikâye taslağı","Çekimden önce sahne sahne çizilen plan"],
 ["Dışa aktarma","Çalışmayı .mp3, .mp4 gibi biçimde kaydetmek"],
 ["Geçiş efekti","İki video parçası arasındaki yumuşak geçiş"]]},
{b:"Set 2 · İnternet ve iletişim",c:[
 ["Tırnak işareti","Kelimeleri yan yana ve aynen arar"],
 ["site:","Yalnızca belirli bir sitede arar"],
 ["Geri bildirim","Alıcının mesaja verdiği cevap"],
 ["Gürültü","Mesajın anlaşılmasını engelleyen etken"],
 ["Bilgi (CC)","E-postanın kopyasını alacak kişiler"]]},
{b:"Set 3 · Güvenlik ve lisans",c:[
 ["Açık kaynak kod","Kodları herkese açık, geliştirilebilen yazılım"],
 ["Deneme sürümü","Belirli süre ücretsiz kullanılıp sonra satın alınır"],
 ["Gizlilik","Bilgiyi yetkisiz kişilerin görmemesi"],
 ["Erişilebilirlik","Bilgiye gerektiğinde ulaşabilmek"],
 ["Telif hakkı","Eser sahibinin eseri üzerindeki hakkı"]]}
],

/* ---------- ✏️ BOŞLUK DOLDURMA ---------- */
bosluk:[
{b:"Dijital ürünler",h:["araştırma sorusu","senaryo","mp4","zaman çizelgesi","formül","grafik","gürültü"],
 s:[
 {m:"Verilerle cevaplanabilecek açık ve ölçülebilir soruya ___ denir.",d:"araştırma sorusu"},
 {m:"Tablolamada hesaplama yapan ifadelere ___ denir ve = ile başlar.",d:"formül"},
 {m:"Video düzenleme programında klipler ___ üzerine sırayla dizilir.",d:"zaman çizelgesi"},
 {m:"Video çekmeden önce her sahnede ne olacağını yazdığımız plana ___ denir.",d:"senaryo"},
 {m:"En yaygın video biçimlerinden biri .___ biçimidir.",d:"mp4"}]},
{b:"İletişim, etik ve güvenlik",h:["eş zamanlı","farklı zamanlı","konu","telif","fidye","açık kaynak","girdi"],
 s:[
 {m:"Görüntülü görüşme ___ iletişime örnektir.",d:"eş zamanlı"},
 {m:"E-posta ___ iletişime örnektir.",d:"farklı zamanlı"},
 {m:"E-postanın ne hakkında olduğunu ___ alanı gösterir.",d:"konu"},
 {m:"Bir eserin sahibine ait kullanım hakkına ___ hakkı denir.",d:"telif"},
 {m:"Dosyaları kilitleyip para isteyen zararlı programa ___ yazılımı denir.",d:"fidye"},
 {m:"Yapay zekâya öğrenmesi için verilen verilere ___ denir.",d:"girdi"}]}
],

/* ---------- 🔢 SIRALAMA ---------- */
sira:[
{b:"Tablolamayla araştırma",y:"Tablolama programıyla bir araştırma yapacaksın. Adımları sırala.",
 s:["Merak ettiğin durumu belirle","Araştırma sorusunu yaz","Verileri topla","Verileri tabloya düzenli yaz","Hesapla, sırala ve grafik çiz","Bulguları yorumla"]},
{b:"Video hazırlama",y:"Okul tanıtım videosu hazırlayacaksın. Doğru sırayı seç.",
 s:["Videonun amacını belirle","Hikâye taslağını ve senaryoyu yaz","Sahneleri çek","Video düzenleme programında kes ve birleştir","Yazı, müzik ve geçiş ekle","Videoyu .mp4 olarak dışa aktar"]},
{b:"Yapay zekâ modeli geliştirme",y:"Bir yapay zekâ modeli geliştireceksin. Adımları sırala.",
 s:["Gerçek hayat problemini belirle","Veri topla ve etiketle","Modeli eğit","Modeli yeni örneklerle test et","Sonuçları değerlendirip modeli iyileştir"]}
],

/* ---------- 🖊️ KLASİK SORULAR ---------- */
klasik:[
{o:2,q:"Okulundaki bir durumla ilgili, tablolama programıyla cevaplayabileceğin bir araştırma sorusu yaz. Hangi verileri toplayacağını belirt.",
 ornek:"Araştırma sorusu: “Okul kantininde bir haftada en çok satılan ürün hangisidir?” Ürün adlarını ve her gün satılan miktarları toplarım.",
 k:["Verilerle cevaplanabilecek bir soru yazdım","Toplayacağım verileri yazdım","Soru açık ve anlaşılır"]},
{o:4,q:"Bir video hazırlarken çekimden önce ve çekimden sonra yapılması gereken birer işi yaz.",
 ornek:"Çekimden önce videonun amacını belirler, hikâye taslağını ve senaryoyu yazarım. Çekimden sonra video düzenleme programında gereksiz yerleri keser, müzik ve yazı ekler, .mp4 olarak dışa aktarırım.",
 k:["Çekim öncesi bir iş yazdım","Çekim sonrası bir iş yazdım","Doğru kavramlar kullandım"]},
{o:6,q:"Eş zamanlı ve farklı zamanlı iletişimi açıkla. Her birine bir örnek ver.",
 ornek:"Eş zamanlı iletişimde kişiler aynı anda iletişim kurar, cevap hemen gelir: görüntülü görüşme. Farklı zamanlı iletişimde cevap sonradan verilir: e-posta.",
 k:["Eş zamanlı iletişimi açıkladım","Farklı zamanlı iletişimi açıkladım","Her birine doğru örnek verdim"]},
{o:7,q:"İnternette karşılaşılabilecek iki siber suç türünü yaz. Bu suçlardan korunmak için birer önlem öner.",
 ornek:"Dolandırıcılık (oltalama): şifre isteyen bağlantılara tıklamam. Kimlik hırsızlığı: kişisel bilgilerimi ve şifremi kimseyle paylaşmam.",
 k:["İki siber suç türü yazdım","Her birine uygun önlem yazdım","Örnekler doğru"]},
{o:8,q:"Açık kaynak kodlu yazılım ile ücretli (ticari) yazılımı karşılaştır. Birer benzerlik ve fark yaz.",
 ornek:"Benzerlik: İkisinin de bir lisansı ve kullanım koşulları vardır. Fark: Açık kaynak kodlu yazılım ücretsizdir ve kodu değiştirilebilir; ücretli yazılım satın alınır ve kodu değiştirilemez.",
 k:["Bir benzerlik yazdım","Bir fark yazdım","Örnek verdim ya da doğru kavram kullandım"]},
{o:9,q:"Bir yapay zekâ modelinin doğru sonuç vermesi için verinin nasıl olması gerektiğini üç maddede yaz.",
 ornek:"Veri doğru etiketlenmiş olmalı, her gruptan yeterli ve dengeli sayıda örnek olmalı, örnekler çeşitli ve güncel olmalı. Kişisel veriler izinsiz kullanılmamalı.",
 k:["Doğru etiketlemeyi yazdım","Dengeli ya da yeterli veriyi yazdım","Çeşitlilik, güncellik ya da izin konusunu yazdım"]}
]

};
