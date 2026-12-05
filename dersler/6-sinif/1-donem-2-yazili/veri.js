/* ============================================================
   BTY 6. Sınıf · 1. Dönem 2. Yazılı (1. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"BTY 6. Sınıf",           // üst çubukta ve PDF başlığında
 sinav:"1. Dönem 2. Yazılı",
 emoji:"💻",
 baslik:"Bilişim Teknolojileri ve Yazılım",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Bilişim Teknolojileri ve Yazılım 6",      // PDF üst bilgisindeki ders adı
 dosya:"BTY6_1D2Y"         // PDF dosya adı ön eki
};

/* ---------- ÖĞRENME ÇIKTILARI (1. Dönem 2. Sınav · 1. dönemin tüm konuları, eşit dağılım) ---------- */
const OC=["BTY.6.1.1-2","BTY.6.2.1","BTY.6.2.2-4","BTY.6.2.5-7","BTY.6.2.8-10","BTY.6.3.1","BTY.6.3.2-3","BTY.6.4.1-2","BTY.6.4.3-4","BTY.6.5.1-3"];
const OCN=["Yenilikçi teknolojiler ve gelecek","Tablolama programları","Veri toplama ve bulgular","Ses düzenleme","Video düzenleme","İnternette ileri arama","İletişim teknolojileri","Bilişim etiği ve telif","Siber güvenlik ve lisans","Yapay zekâ"];
const SEN=[1,1,1,1,1,1,1,1,1,1]; /* 10 soruluk sınav dağılımı (eşit dağılım) */

/* ---------- KONU ÖZETİ ---------- */
// [başlık, giriş, kartlar, kazanım no, karşılaştırma etiketleri]
// kart: [emoji, başlık, açıklama, örnek] ya da karşılaştırma: [emoji, başlık, null, null, sol, sağ]
const S=[
["Yenilikçi Bilişim Teknolojileri 🚀","Yenilikçi bilişim teknolojileri; son yıllarda ortaya çıkan ya da hızla gelişen, hayatımızı değiştiren yeni teknolojilerdir.",[
["🤖","Yapay Zekâ","Makinelerin verilerden öğrenip tahmin yapması ve karar vermesidir.","Sesli asistanlar, yüz tanıma, çeviri uygulamaları."],
["🌐","Nesnelerin İnterneti","Eşyaların internete bağlanıp birbirleriyle ve bizimle veri paylaşmasıdır.","Telefondan açılan kombi, süt bitince uyaran buzdolabı."],
["⌚","Giyilebilir Teknolojiler","Üzerimize takıp giydiğimiz akıllı cihazlardır. Adım, nabız, uyku gibi bilgileri ölçebilir.","Akıllı saat, akıllı bileklik."],
["🖨️","3B Yazıcı","Bilgisayarda çizilen bir modeli katman katman basarak gerçek, üç boyutlu bir nesneye dönüştürür.","Kırılan bir oyuncak parçasını yeniden basmak."],
["🦾","Robotik","Belirli işleri insanların yerine ya da onlara yardım ederek yapan makinelerin tasarlanmasıdır.","Fabrikada araba parçası takan robot kol."],
["☁️","Bulut Bilişim","Dosyaları ve programları internetteki sunucularda saklayıp her yerden kullanmaktır.","Evde kaydedilen ödevi okulda açmak."]],0],
["Gerçeklik Teknolojileri ve Araçlar 🥽","Bazı yenilikçi teknolojiler gördüğümüz dünyayı değiştirir, bazıları ise kendi kendine hareket eder.",[
["🥽","Sanal Gerçeklik","Özel bir gözlükle kişiyi tamamen bilgisayarda oluşturulmuş bir ortama götürür.","VR gözlüğüyle sınıftan çıkmadan bir müzeyi gezmek."],
["📱","Artırılmış Gerçeklik","Gerçek ortamın görüntüsünün üzerine sanal nesneler ekler. Gerçek dünya görünmeye devam eder.","Telefon kamerasında odaya sanal bir koltuk yerleştirmek."],
["🚗","Otonom (Sürücüsüz) Araç","Kamera ve sensörlerle yolu algılayıp sürücü olmadan ilerleyebilen araçtır.","Bazı şehirlerde denenen sürücüsüz taksiler."],
["🚁","İnsansız Hava Aracı (Dron)","İçinde pilot olmadan, uzaktan kumandayla ya da kendi kendine uçan araçtır.","Tarlayı ilaçlayan, yangını havadan izleyen dronlar."],
["🏠","Akıllı Ev","Evdeki ışık, ısıtma, kilit gibi sistemlerin telefonla ya da otomatik yönetilmesidir.","Eve girince ışıkların kendiliğinden yanması."],
["🗣️","Sesli Asistan","Sesli komutları anlayıp cevap veren yapay zekâ uygulamasıdır.","“Yarın hava nasıl olacak?” diye sormak."]],0],
["Yenilikçi Teknolojileri Sınıflandıralım 🗂️","Yenilikçi teknolojileri kullanıldıkları alanlara göre gruplandırabiliriz. Bir teknoloji birden fazla alanda kullanılabilir.",[
["🏥","Sağlık","Hastalıkların erken fark edilmesine ve takibine yardım eder.","Nabzı ölçen akıllı saat, 3B yazıcıyla basılan protez."],
["🎓","Eğitim","Konuları görerek ve yaşayarak öğrenmeyi sağlar.","Sanal gerçeklikle uzaya yolculuk, artırılmış gerçeklikle 3B kalp modeli."],
["🚦","Ulaşım","Yolculuğu daha güvenli ve kolay hâle getirir.","Sürücüsüz araçlar, akıllı trafik ışıkları."],
["🌾","Tarım","Çiftçinin işini kolaylaştırır, verimi artırır.","Tarlayı ilaçlayan dron, toprağın nemini ölçen sensör."],
["🏭","Sanayi","Üretimi hızlandırır, tehlikeli işlerde insanı korur.","Fabrikadaki robot kollar."],
["🛋️","Ev ve Günlük Hayat","Evdeki işleri kolaylaştırır, enerji tasarrufu sağlar.","Robot süpürge, akıllı priz, akıllı termostat."]],0],
["Bilişim Teknolojisinin Geleceği 🔭","Bugünkü gelişmelere bakarak gelecekte neler olabileceğine dair çıkarım yapabiliriz. Bu çıkarımlar tahmindir, kesin değildir.",[
["🚗","Ulaşım","Sürücüsüz araçlar yaygınlaşabilir; yaşlı ve engelli bireyler daha kolay yolculuk yapabilir.","Bugün denenen sürücüsüz taksiler."],
["🩺","Sağlık","Uzaktan muayene ve giyilebilir cihazlarla sağlık takibi artabilir.","Akıllı saatin düzensiz kalp atışını fark etmesi."],
["📚","Eğitim","Sanal ve artırılmış gerçeklikle dersler daha çok yaşayarak öğrenmeye dönüşebilir.","Tarih dersinde sanal olarak eski bir şehri gezmek."],
["💼","Meslekler","Bazı meslekler değişebilir, bazı işleri makineler yapabilir; yeni meslekler de ortaya çıkabilir.","Dron pilotu, veri analisti, robot teknisyeni."],
["🔐","Dikkat Edilmesi Gerekenler","Teknoloji arttıkça kişisel verilerin korunması ve güvenlik daha önemli hâle gelir.","Akıllı ev cihazlarında güçlü şifre kullanmak."],
["🧭","Nasıl Çıkarım Yaparız?","Bir teknolojinin bugün ne işe yaradığına bakar, yaygınlaşırsa hayatımızı nasıl değiştireceğini düşünürüz.","“Dronlar kargo taşırsa paketler daha hızlı gelebilir.”"]],0],
["Tablolama Programları 📊","Tablolama programları; verileri satır ve sütunlardan oluşan tablolarda düzenlememizi, hesaplama yapmamızı ve grafik çizmemizi sağlar.",[
["💻","Örnek Programlar","LibreOffice Calc, Microsoft Excel ve Google E-Tablolar tablolama programlarıdır.","Pardus’ta LibreOffice Calc kullanılır."],
["➡️","Satır","Tabloda yatay sıralardır. 1, 2, 3 gibi sayılarla gösterilir.","3. satır: Ayşe’nin bilgileri."],
["⬇️","Sütun","Tabloda dikey sıralardır. A, B, C gibi harflerle gösterilir.","B sütunu: öğrencilerin notları."],
["🔲","Hücre","Satır ile sütunun kesiştiği kutucuktur. Veriler hücrelere yazılır.","Bir öğrencinin bir sınav notu bir hücreye yazılır."],
["📍","Hücre Adresi","Hücrenin yerini gösterir: önce sütun harfi, sonra satır numarası yazılır.","B3 = B sütunu ile 3. satırın kesiştiği hücre."],
["📒","Çalışma Kitabı ve Sayfası","Tablolama dosyasına çalışma kitabı denir; içinde birden fazla çalışma sayfası bulunabilir.","“1. Dönem” ve “2. Dönem” adlı iki sayfa."]],1],
["Formüller ve Fonksiyonlar 🧮","Tablolama programları hesaplamaları bizim yerimize yapar. Her formül eşittir (=) işaretiyle başlar.",[
["➕","Dört İşlem","Toplama +, çıkarma −, çarpma *, bölme / işaretleriyle yapılır.","=B2+C2 &nbsp;·&nbsp; =B2*3"],
["Σ","TOPLA","Seçilen hücrelerdeki sayıların toplamını bulur.","=TOPLA(B2:B8) haftalık harçlığın toplamı"],
["➗","ORTALAMA","Seçilen sayıların ortalamasını bulur.","=ORTALAMA(C2:C5) sınav notlarının ortalaması"],
["🔝","MAK ve MİN","MAK en büyük, MİN en küçük değeri bulur.","=MAK(D2:D30) sınıftaki en uzun boy"],
["📐","Hücre Aralığı","İki nokta (:) arasındaki tüm hücreleri gösterir.","B2:B8 → B2’den B8’e kadar olan 7 hücre"],
["🔄","Otomatik Güncelleme","Formüldeki bir sayı değişince sonuç kendiliğinden yeniden hesaplanır.","Bir not düzeltilince ortalama hemen değişir."]],1],
["Tablolamada Sık Karşılaşılan Sorunlar 🛠️","Tablolama programı kullanırken bazı sorunlarla karşılaşabiliriz. Sorunun nedenini bilirsek kolayca çözeriz.",[
["#️⃣","##### Görünmesi","Sayı hücreye sığmıyordur; sütun dardır.","Çözüm: Sütun genişliğini artır."],
["🟰","= Unutulması","Formülün başına = yazılmazsa program onu hesaplamaz, yazı gibi gösterir.","TOPLA(B2:B5) yerine =TOPLA(B2:B5) yazılmalı."],
["0️⃣","Sıfıra Bölme Hatası","Bir sayı 0’a ya da boş hücreye bölünürse #SAYI/0! (bazı programlarda #DIV/0!) hatası çıkar.","Bölünen hücrenin boş olup olmadığını kontrol et."],
["📍","Yanlış Hücre Adresi","Formülde yanlış hücre yazılırsa sonuç da yanlış çıkar.","B5 yerine B6 yazmak."],
["🔤","Sayıyı Yazıyla Yazmak","“on beş” gibi yazıyla girilen değerler hesaplamaya katılmaz.","15 şeklinde rakamla yazılmalı."],
["💾","Kaydetmeyi Unutmak","Elektrik kesilirse kaydedilmemiş çalışma kaybolabilir.","Sık sık Ctrl+S ile kaydet."]],1],
["Veri Toplama ve Düzenleme 📋","Tablolama dosyasına yazacağımız verileri önce toplarız, sonra düzenli ve anlaşılır bir tabloya dönüştürürüz.",[
["🔢","Veri","Bir konu hakkında topladığımız sayı, ad, ölçüm gibi bilgilerdir.","Sınıftaki öğrencilerin boy uzunlukları."],
["📝","Anket","Kişilere sorular sorarak veri toplamaktır.","Sınıfa “En sevdiğin meyve hangisi?” diye sormak."],
["👀","Gözlem ve Ölçüm","Bir olayı izleyerek ya da cetvel, termometre gibi araçlarla ölçerek veri toplamaktır.","Bir hafta boyunca hava sıcaklığını not etmek."],
["🏷️","Sütun Başlıkları","Her sütunun en üstüne o sütunda ne olduğunu yazarız.","Ad Soyad · Boy (cm) · Yaş"],
["📏","Tutarlı Yazım","Aynı sütundaki veriler aynı birimle ve aynı biçimde, rakamla yazılmalıdır.","Hepsi cm olarak: 145, 150, 138"],
["🔃","Sıralama","Verileri küçükten büyüğe, büyükten küçüğe ya da alfabetik dizmektir.","Sınıf listesini A’dan Z’ye sıralamak."]],2],
["Bulgulara Ulaşma 🔍","Tablodaki verileri sıralayarak, hesaplayarak ve grafiğe dönüştürerek sonuçlar (bulgular) çıkarırız.",[
["📊","Sütun Grafiği","Değerleri karşılaştırmak için kullanılır. En uzun sütun en büyük değeri gösterir.","Hangi meyvenin daha çok oy aldığını görmek."],
["📈","Çizgi Grafiği","Bir değerin zamanla nasıl değiştiğini gösterir.","Bir hafta boyunca hava sıcaklığının değişimi."],
["🥧","Pasta Grafiği","Bütünün parçalarını ve oranlarını gösterir.","Harçlığın ne kadarının kitaba ayrıldığı."],
["🔃","Sıralayarak Bulmak","Büyükten küçüğe sıralayınca en çok ve en az olan hemen görünür.","Kantinde en çok satılan ürünü bulmak."],
["🔎","Filtreleme","Yalnızca istediğimiz şarta uyan satırları gösterir.","Sadece 6/A sınıfındaki öğrencileri görmek."],
["💡","Yorumlama","Grafik ve sonuçlara bakarak “en çok, en az, arttı, azaldı” gibi çıkarımlar yaparız.","“Öğrenciler en çok cuma günü kitap okumuş.”"]],2],
["Tablolamada Gerçek Hayat Problemleri ❓","Tablolama programı, verilerle cevaplanabilecek gerçek hayat sorularını çözmemize yardım eder.",[
["🏫","Durumu Belirle","Çevremizde merak ettiğimiz ya da çözmek istediğimiz bir durumu seçeriz.","Sınıf kitaplığındaki kitaplar az okunuyor."],
["❓","Araştırma Sorusu","Verilerle cevaplanabilecek, açık ve ölçülebilir bir soru yazarız.","“Bu ay en çok hangi tür kitap ödünç alındı?”"],
["📋","Veri Planı","Hangi verileri, kimden, nasıl ve ne zaman toplayacağımızı planlarız.","Bir ay boyunca ödünç defterini incelemek."],
["📊","Tabloya Aktar","Verileri başlıklı sütunlara düzenli biçimde yazarız.","Kitap adı – Tür – Ödünç sayısı."],
["💡","Sonuca Ulaş","Hesaplama, sıralama ve grafikle bulgulara ulaşır, soruyu cevaplarız.","En çok macera kitapları okunmuş."]],2],
["Ses Düzenleme Programları 🎧","Ses düzenleme programlarıyla ses kaydı yapabilir, kayıttaki hataları düzeltebilir ve ses dosyası oluşturabiliriz.",[
["🎙️","Kayıt","Mikrofonla konuşma, şarkı ya da çevre sesleri kaydedilir.","Audacity ücretsiz bir ses düzenleme programıdır."],
["✂️","Kesme ve Silme","İstenmeyen bölüm seçilip silinir.","Kayıttaki öksürük sesini çıkarmak."],
["🔊","Ses Yüksekliği","Çok kısık ya da çok yüksek sesler ayarlanır.","Kısık çıkan konuşmayı yükseltmek."],
["📶","Yavaşça Açılma / Kısılma","Ses aniden başlamak ya da bitmek yerine yavaş yavaş yükselir veya azalır.","Müziğin sonunda sesin yavaşça kısılması."],
["🌫️","Gürültü Azaltma","Arka plandaki uğultu ve hışırtı azaltılır.","Kayıttaki buzdolabı uğultusunu azaltmak."],
["📤","Dışa Aktarma","Çalışma, her cihazda açılabilen MP3 ya da WAV gibi bir ses dosyasına dönüştürülür.","Kaydı arkadaşına MP3 olarak göndermek."]],3],
["Ses Kurgusu 🎬","Kurgu; konuşma, müzik ve efekt seslerini bir plan doğrultusunda uygun sırayla bir araya getirmektir.",[
["🗒️","Senaryo (Plan)","Kayda başlamadan önce ne anlatılacağı ve hangi sesin nerede kullanılacağı yazılır.","Okul radyosu için kısa bir metin hazırlamak."],
["📖","Giriş – Gelişme – Sonuç","Ses dosyası anlamlı bir sırayla ilerlemelidir.","Önce kendini tanıt, sonra konuyu anlat, sonunda vedalaş."],
["🎚️","İzler (Katmanlar)","Konuşma, müzik ve efekt sesleri ayrı izlere yerleştirilip birlikte çalınabilir.","Bir izde konuşma, altındaki izde müzik."],
["⚖️","Ses Dengesi","Arka plan müziği, konuşmayı bastırmayacak kadar kısık olmalıdır.","Konuşma başlayınca müziğin sesini kısmak."],
["🌧️","Efekt Sesleri","Anlatılan olayı canlandırmak için kullanılır.","Yağmur anlatılırken yağmur sesi eklemek."],
["©️","Telif Hakkı","Başkasına ait müzik izinsiz kullanılmamalıdır. Telifsiz ya da kullanım izni verilen sesler seçilmelidir.","Telifsiz müzik arşivinden şarkı seçmek."]],3],
["Ses Dosyası Geliştirme 🎙️","Kurguya göre kaydedilen sesler düzenlenir, birleştirilir ve dışa aktarılır.",[
["🗒️","Kurguya Uy","Kayıt, önceden yazılan senaryodaki sıraya göre yapılır.","Giriş müziği – sunucu – röportaj – kapanış."],
["🎚️","Birleştir","Konuşma, müzik ve efekt sesleri ayrı izlere konup dengelenir.","Müzik, konuşmayı bastırmayacak kadar kısık."],
["💾","Ses Biçimleri","Ses dosyaları .mp3, .wav, .wma, .ogg gibi biçimlerde kaydedilir. Kalite arttıkça dosya boyutu büyür.","MP3 az yer kaplar, WAV daha büyüktür."],
["🏷️","Dosya Adı","Dosyaya ne olduğunu anlatan bir ad verilir.","6A_grup1_okul_radyosu.mp3"],
["✅","Değerlendir","Ses net mi? Süre uygun mu? Kurguya uyuldu mu? Telif kurallarına uyuldu mu?","Arkadaşlardan ölçütlere göre görüş almak."]],3],
["Video Düzenleme Programları 🎬","Video düzenleme programlarıyla video parçalarını keser, birleştirir; yazı, müzik ve geçiş ekleriz.",[
["💻","Örnek Programlar","Bilgisayarda, çevrim içi ve telefonda çalışan programlar vardır.","OpenShot, Shotcut, Kdenlive, CapCut."],
["🎞️","Zaman Çizelgesi","Video, ses ve yazıların sırayla yerleştirildiği şerittir.","Klipleri soldan sağa sıralamak."],
["✂️","Kesme ve Bölme","Videonun istenmeyen bölümü bölünüp silinir.","Bulanık çekilen sonu atmak."],
["🔀","Geçiş Efekti","İki video parçası arasında yumuşak bir geçiş sağlar.","Kararıp açılma geçişi."],
["🔤","Yazı ve Ses","Başlık, alt yazı, arka plan müziği ve seslendirme eklenir.","Videonun başına okul adını yazmak."],
["📤","Dışa Aktarma","Çalışma .mp4, .avi, .mov, .mkv gibi video biçimlerinde kaydedilir.","Videoyu .mp4 olarak paylaşmak."]],4],
["Video Kurgusu ve Geliştirme 🎥","Çekime başlamadan önce plan yapılır; video bu plana göre hazırlanır ve değerlendirilir.",[
["❓","Problem ve Amaç","Videonun hangi sorunu anlatacağı ya da neyi tanıtacağı belirlenir.","Okulumuzu yeni öğrencilere tanıtmak."],
["🖼️","Hikâye Taslağı","Sahneler sırayla çizilir, altına kısa açıklamalar yazılır (storyboard).","1. sahne okul kapısı, 2. sahne kütüphane…"],
["📝","Senaryo","Her sahnede ne söyleneceği ve ne gösterileceği yazılır.","Sunucunun söyleyeceği cümleler."],
["©️","Telif ve İzin","Telifli müzik izinsiz kullanılmaz; görüntüsü çekilen kişilerden izin alınır.","Telifsiz müzik kütüphanesi kullanmak."],
["🎭","Gerçek mi?","Yapay zekâyla değiştirilmiş sahte videolara (deepfake) karşı dikkatli olunur.","Ünlü birine söylemediği sözleri söyletmek."],
["✅","Değerlendirme","Video amaca uygun mu? Görüntü ve ses net mi? Süre uygun mu?","Kontrol listesiyle değerlendirmek."]],4],
["İnternette İleri Düzey Arama 🔎","Arama motorlarında özel işaretler ve araçlar kullanarak daha doğru sonuçlara ulaşırız.",[
["❝","Tırnak İşareti","Tırnak içindeki kelimeler yan yana ve aynen aranır.","\"Yunus Emre şiirleri\""],
["➖","Eksi İşareti","Kelimenin önüne konan eksi, o kelimenin geçtiği sonuçları çıkarır.","jaguar -araba"],
["🌐","site:","Yalnızca belirli bir sitede arama yapar.","ortak sınav site:meb.gov.tr"],
["📄","filetype:","Yalnızca belirli türdeki dosyaları arar.","güneş sistemi filetype:pdf"],
["🗓️","Arama Araçları","Sonuçlar tarihe, görsellere, videolara ya da haberlere göre süzülür.","Son bir haftanın haberleri."],
["📷","Yeni Arama Yolları","Fotoğrafla (görsel arama) ya da konuşarak (sesli arama) arama yapılabilir.","Çiçeğin fotoğrafını çekip adını bulmak."]],5],
["İletişim Teknolojileri 📡","İletişim; bir mesajın gönderenden alıcıya bir kanal aracılığıyla ulaşmasıdır.",[
["🗣️","Gönderen ve Alıcı","Mesajı oluşturup gönderen kişi göndericidir; mesajı alan kişi alıcıdır.","Öğretmen duyuruyu gönderir, öğrenciler alır."],
["📨","Mesaj ve Kanal","Mesaj iletilen bilgidir; kanal mesajın taşındığı yoldur.","E-posta, telefon, görüntülü görüşme."],
["🔁","Geri Bildirim","Alıcının mesaja verdiği cevaptır.","“Duyuruyu aldım.” diye yanıt vermek."],
["📢","Gürültü","Mesajın doğru anlaşılmasını engelleyen her şeydir.","Kötü bağlantı, ortamdaki yüksek ses."],
["⚡","Eş Zamanlı İletişim","Kişiler aynı anda iletişim kurar, cevap hemen gelir.","Görüntülü görüşme, canlı ders, telefon."],
["⏳","Farklı Zamanlı İletişim","Mesaj gönderilir, cevap daha sonra verilir.","E-posta, forum, blog yorumu."]],6],
["E-posta Kullanımı ✉️","E-posta, internet üzerinden mesaj ve dosya göndermemizi sağlayan farklı zamanlı bir iletişim aracıdır.",[
["📧","E-posta Adresi","Kullanıcı adı, @ işareti ve alan adından oluşur.","ali.yilmaz@ornek.com"],
["👤","Kime","Mesajın asıl gönderileceği kişinin adresi yazılır.","ogretmen@okul.k12.tr"],
["👥","Bilgi (CC) / Gizli (BCC)","CC’ye yazılanlar mesajın bir kopyasını alır; BCC’deki alıcılar diğer alıcılara görünmez.","Veliye bilgi olarak göndermek."],
["🏷️","Konu","Mesajın ne hakkında olduğunu kısaca anlatır; boş bırakılmaz.","“6/A – Proje Ödevi”"],
["📎","Ek","Mesaja dosya, resim ya da belge eklenir.","proje.pdf dosyasını eklemek."],
["🙂","E-posta Kuralları","Selamla başla, kibar ve kısa yaz, adını yaz; her şeyi BÜYÜK HARFLE yazma.","“Merhaba öğretmenim, …”"]],6],
["Bilişim Etiği ve Siber Suçlar ⚖️","Bilişim etiğine uymamak başkalarına zarar verir; bazı davranışlar ise suçtur.",[
["🕵️","İzinsiz Erişim","Başkasının hesabına ya da bilgisayarına izinsiz girmek suçtur.","Arkadaşının şifresiyle hesabına girmek."],
["🎭","Kimlik Hırsızlığı","Başkasının bilgilerini kullanıp onun adına hareket etmektir.","Birinin adına sahte hesap açmak."],
["🎣","Dolandırıcılık","Sahte mesaj ve sitelerle şifre, para ya da bilgi çalmaktır.","“Hesabın kapanacak, bilgilerini gir!” mesajı."],
["😠","Siber Zorbalık","İnternette birini sürekli kırmak, tehdit etmek ya da dışlamaktır.","Birinin fotoğrafıyla alay eden paylaşım."],
["💿","Korsanlık","Program, film, müzik ve oyunları izinsiz kopyalayıp dağıtmaktır.","Ücretli oyunu kırıp paylaşmak."],
["🚨","Ne Yapmalı?","Kanıtı sakla, kişiyi engelle ve bildir; güvendiğin bir yetişkine anlat.","BTK İhbar Merkezi’ne bildirmek."]],7],
["Telif Hakkı ©️","Telif hakkı; bir eseri ortaya koyan kişinin, eseri üzerindeki haklarıdır.",[
["🎨","Eser","Kitap, resim, fotoğraf, müzik, film, yazılım gibi emekle üretilen ürünlerdir.","Defne’nin çizdiği resim bir eserdir."],
["🔒","Eser Sahibinin Hakkı","Eser, sahibinin izni olmadan kopyalanamaz, değiştirilemez ve satılamaz.","Bir şarkıyı izinsiz videoda kullanmamak."],
["📚","Kaynak Göstermek","Bir eserden alıntı yapıldığında eserin ve sahibinin adı yazılır.","Ödevde kitap adını ve yazarını belirtmek."],
["🆓","Serbest Kullanım İzni","Bazı eser sahipleri, belirli kurallarla eserlerinin kullanılmasına izin verir (Creative Commons).","İzinli görsellerle sunum hazırlamak."],
["⚖️","Kanun","Türkiye’de eserler Fikir ve Sanat Eserleri Kanunu ile korunur.","Korsan kitap satmak suçtur."]],7],
["Güvenli Siber Ortam 🛡️","Bilgilerimizi ve cihazlarımızı siber saldırılara karşı korumak için önlem alırız.",[
["🔐","Bilgi Güvenliği","Üç bileşeni vardır: gizlilik, bütünlük (izinsiz değişmez), erişilebilirlik (gerekince ulaşılır).","Notu yalnızca öğretmenin görmesi: gizlilik."],
["🦠","Zararlı Yazılımlar","Virüs, solucan, truva atı, casus ve fidye yazılımı cihaza ve bilgilere zarar verir.","Dosyaları kilitleyen fidye yazılımı."],
["🧰","Güvenlik Yazılımı","Antivirüs ve güvenlik duvarı zararlı yazılımları bulur, engeller.","Güncel antivirüs programı kullanmak."],
["🔑","Güçlü Şifre","En az 8 karakter; büyük-küçük harf, rakam ve özel karakter içerir.","G!tar_Calar82"],
["📲","İki Adımlı Doğrulama","Şifreden sonra telefona gelen kodla giriş yapılır.","Şifre çalınsa bile hesap korunur."],
["💾","Güncelleme ve Yedek","Programlar güncel tutulur; önemli dosyaların yedeği alınır.","Fotoğrafları harici diske yedeklemek."]],8],
["Yazılım Lisans Türleri 📜","Lisans; bir yazılımın nasıl kullanılabileceğini belirleyen izin belgesidir.",[
["💳","Ücretli (Ticari)","Satın alınarak kullanılır; kopyalanıp dağıtılamaz.","Satın alınan bir oyun."],
["🆓","Ücretsiz (Freeware)","Ücret ödemeden kullanılır ama kaynak kodu değiştirilemez.","Ücretsiz bir video oynatıcı."],
["⏳","Deneme Sürümü (Shareware)","Belirli bir süre ya da sınırlı özelliklerle ücretsiz denenir, sonra satın alınır.","30 gün ücretsiz resim programı."],
["🔓","Açık Kaynak Kodlu","Kaynak kodu herkese açıktır; ücretsiz kullanılabilir, değiştirilip geliştirilebilir.","Pardus, LibreOffice, Firefox."],
["⚖️","Benzerlik ve Fark","Hepsinin bir lisansı vardır; ücret, süre ve değiştirme hakkı bakımından ayrılırlar.","Lisans koşullarını okumak."]],8],
["Yapay Zekâda Verinin Rolü 🗂️","Yapay zekâ girdilerden (verilerden) öğrenir. Girdi ne kadar doğru ve uygunsa sonuç o kadar doğru olur.",[
["📥","Girdi","Yapay zekâya verilen metin, görsel, ses ya da sayı gibi verilerdir.","Modele yüklenen kedi resimleri."],
["🏷️","Etiketli Veri","Her örneğin ne olduğu yazılmış veridir. Yanlış etiket yanlış öğrenmeye yol açar.","Köpek resmine “kedi” yazmamak."],
["⚖️","Dengeli ve Çeşitli Veri","Her gruptan yeterli ve farklı örnekler olmalıdır.","Farklı renk ve açılardan elma resimleri."],
["🗓️","Güncel Veri","Eski veriler bugünkü durumu yansıtmayabilir.","Geçen yılın hava verisiyle bugünü tahmin etmemek."],
["🔒","Veri ve Hukuk","Kişisel veri izinsiz kullanılamaz; hazır veri setinin açık veri olduğu kontrol edilir.","Arkadaşının fotoğrafını izinsiz kullanmamak."],
["🔎","Bilgiyi Doğrula","Bulunan bilgiler güvenilir kaynaklardan kontrol edilip kaydedilir.","Bilgiyi iki kaynakta karşılaştırmak."]],9],
["Yapay Zekâ Araçları ve Model Geliştirme 🧠","Amaca uygun yapay zekâ aracını seçip kullanır, basit modeller geliştiririz.",[
["🧰","Araç Türleri","Metin, görsel, ses, çeviri ve kodlama için farklı yapay zekâ araçları vardır.","Çeviri aracı, görsel üretme aracı."],
["🎯","Amaca Uygun Seçim","İhtiyaca göre araç seçilir; sonucun doğru ve verimli olup olmadığı değerlendirilir.","Çeviriyi kontrol etmek."],
["⚠️","Dikkat!","Yapay zekâ hata yapabilir; cevaplar kontrol edilir, kişisel bilgi girilmez.","Ödev bilgisini kaynaktan doğrulamak."],
["1️⃣","Model Adımları","Problemi belirle → veriyi topla ve etiketle → modeli eğit → test et → değerlendir.","Geri dönüşüm atıklarını ayıran model."],
["🖥️","Model Araçları","Örnek yükleyip model eğitebildiğimiz araçlar vardır.","Teachable Machine, Machine Learning for Kids."],
["🤔","Sorumluluk","Yapay zekâ hatalı karar verirse sorumluluğun kimde olacağı tartışılır.","Geliştirici mi, kullanıcı mı?"]],9]];

/* ---------- SÖZLÜK ---------- */
const W=[
["3B Yazıcı","Modeli katman katman basarak gerçek nesne üreten yazıcı.","Kırılan oyuncak parçasını basmak."],
["Açık Kaynak Kod","Kaynak kodu herkese açık, değiştirilebilen yazılım.","Pardus, LibreOffice."],
["Açık Veri","Herkesin kullanımına izin verilen veri.","Belediyenin paylaştığı trafik verileri."],
["Arama Operatörü","Aramayı daraltan özel işaret ve komutlar.","Tırnak, eksi, site:, filetype:"],
["Araştırma Sorusu","Verilerle cevaplanabilecek, açık ve ölçülebilir soru.","“En çok hangi tür kitap okunuyor?”"],
["Artırılmış Gerçeklik","Gerçek görüntünün üzerine sanal nesneler ekleyen teknoloji.","Kamerada odaya sanal koltuk koymak."],
["Bilgi Güvenliği","Bilginin gizliliğini, bütünlüğünü ve erişilebilirliğini korumak.","Not bilgisini yalnızca öğretmenin görmesi."],
["Bilgi (CC)","E-postanın bir kopyasını alacak kişilerin yazıldığı alan.","Veliyi bilgiye eklemek."],
["Deneme Sürümü","Belirli süre ücretsiz kullanılıp sonra satın alınan yazılım.","30 günlük deneme."],
["Dışa Aktarma","Çalışmayı başka cihazlarda açılabilen bir dosyaya dönüştürmek.","Kaydı MP3 olarak kaydetmek."],
["Eş Zamanlı İletişim","Kişilerin aynı anda iletişim kurduğu, cevabın hemen geldiği iletişim.","Görüntülü görüşme."],
["Etiketli Veri","Her örneğin ne olduğu yazılmış veri.","“Kedi” etiketli kedi resmi."],
["Farklı Zamanlı İletişim","Mesajın cevabının daha sonra verildiği iletişim.","E-posta, forum."],
["Fidye Yazılımı","Dosyaları kilitleyip açmak için para isteyen zararlı yazılım.","“Dosyalarınız şifrelendi!”"],
["Filtreleme","Tabloda yalnızca istenen şarta uyan satırları göstermek.","Sadece 6/A öğrencilerini görmek."],
["Fonksiyon","Hazır hesaplama komutu.","TOPLA, ORTALAMA, MAK."],
["Formül","= ile başlayan hesaplama ifadesi.","=B2+C2"],
["Geçiş Efekti","İki video parçası arasında yumuşak geçiş.","Kararıp açılma."],
["Geri Bildirim","Alıcının mesaja verdiği cevap.","“Duyuruyu aldım.”"],
["Girdi","Yapay zekâya verilen veri.","Modele yüklenen resimler."],
["Görsel Arama","Fotoğraf kullanarak yapılan arama.","Çiçeğin fotoğrafıyla adını bulmak."],
["Grafik","Verileri çizimle gösteren şekil.","Sütun, çizgi, pasta grafiği."],
["Gürültü","Mesajın anlaşılmasını engelleyen her şey.","Kötü bağlantı, yüksek ses."],
["Hikâye Taslağı","Sahnelerin sırayla çizildiği, altına açıklama yazılan plan (storyboard).","4 sahnelik tanıtım videosu planı."],
["Hücre","Satır ile sütunun kesiştiği kutucuk.","Bir öğrencinin notu yazılan kutu."],
["Hücre Adresi","Hücrenin sütun harfi ve satır numarasından oluşan adı.","B3, C10"],
["İki Adımlı Doğrulama","Şifreden sonra telefona gelen kodla yapılan ikinci kontrol.","SMS ile gelen giriş kodu."],
["İz (Kanal)","Ses programında bir sesin yerleştirildiği şerit.","Konuşma izi, müzik izi."],
["Kimlik Hırsızlığı","Başkasının bilgilerini kullanıp onun adına hareket etmek.","Birinin adına sahte hesap açmak."],
["Korsan Yazılım","İzinsiz kopyalanıp dağıtılan program, oyun ya da film.","Kırılmış ücretli oyun."],
["Kurgu","Sesleri bir plana göre uygun sırayla birleştirmek.","Konuşma + müzik + efekt."],
["Lisans","Bir yazılımın nasıl kullanılabileceğini belirleyen izin.","Kullanım koşulları."],
["Model","Yapay zekânın verilerden öğrenerek oluşturduğu tahmin yapıcı yapı.","Meyveleri tanıyan model."],
["Nesnelerin İnterneti","Eşyaların internete bağlanıp veri paylaşması.","Telefondan açılan kombi."],
["Sanal Gerçeklik","Kişiyi tamamen bilgisayarda oluşturulmuş bir ortama götüren teknoloji.","VR gözlüğüyle müze gezmek."],
["Senaryo","Yapılacak kaydın önceden yazılmış planı.","Okul radyosu metni."],
["Siber Suç","Bilişim teknolojileri kullanılarak işlenen suç.","Başkasının hesabına izinsiz girmek."],
["Telif Hakkı","Bir eserin sahibine ait olan kullanım hakkı.","Şarkıyı izinsiz kullanmamak."],
["Veri","Toplanan sayı, ad, ölçüm gibi bilgiler.","Öğrencilerin boy uzunlukları."],
["Zaman Çizelgesi","Video ve seslerin sırayla yerleştirildiği şerit.","Klipleri soldan sağa dizmek."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta, 3 zor, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* BTY.6.1.1-2 · Yenilikçi teknolojiler ve gelecek */
{o:0,d:1,s:"Kırılan oyuncak parçası",t:"Kavram",g:{tur:"cizim",liste:[{ad:"yazici3b",yazi:"Parçayı basan makine"}]},q:"Kerem’in oyuncak arabasının küçük bir parçası kırıldı. Bilişim öğretmeni parçanın modelini bilgisayarda çizdi ve görseldeki makine bu parçayı katman katman üst üste basarak yeniden üretti. Gerçek, üç boyutlu nesneler üreten bu teknoloji hangisidir?",h:"Kâğıda değil, <em>üç boyutlu</em> basar…",a:"<em>3B (üç boyutlu) yazıcı</em>"},
{o:0,d:2,s:"Sürücüsüz araçlar",t:"Çıkarım",g:{tur:"cizim",liste:[{ad:"otonom",yazi:"Sürücüsüz otobüs"}]},q:"Bazı şehirlerde, görseldeki gibi kamera ve sensörlerle yolu algılayıp sürücü olmadan ilerleyen araçlar deneniyor. Bu araçlar yolcuyu istediği yere kendi kendine götürebiliyor. Bu teknoloji yaygınlaşırsa gelecekte ulaşımda nasıl bir değişiklik olabilir? Bir örnek yazınız.",h:"Araç <em>kendi kendine</em> giderse kimler kolay yolculuk eder?",a:"Örneğin: <em>Araç kullanamayan yaşlı ve engelli bireyler</em> kolayca yolculuk edebilir; <em>sürücü hatalarından doğan kazalar azalabilir</em>."},
{o:0,d:2,f:1,s:"Robotlar ve meslekler",t:"Fikir Sorusu",g:{tur:"cizim",liste:[{ad:"robotkol",yazi:"Fabrikadaki robot kol"}]},q:"Bugün bazı fabrikalarda görseldeki gibi robot kollar insanların yaptığı işleri yapıyor. Bazı insanlar gelecekte pek çok mesleğin ortadan kalkacağını, bazıları ise yeni mesleklerin ortaya çıkacağını düşünüyor. Sizce gelecekte robotlar ve yapay zekâ insanların mesleklerini elinden alır mı? Nedenini yazınız.",h:"Robotu kim <em>yapacak</em>, kim <em>tamir edecek</em>?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.2.1 · Tablolama programları */
{o:1,d:1,s:"Ayşe’nin notu nerede?",t:"Hücre Adresi",g:{tur:"tablo",veri:[["Ad Soyad","Not"],["Ali Yılmaz","85"],["Ayşe Kaya","90"],["Can Demir","78"],["Ece Şahin","96"]],gen:[110,70]},q:"Bilişim öğretmeni sınavdan sonra notları görseldeki tabloya yazdı. Ali, Ayşe’nin notunun hangi hücrede olduğunu bulmaya çalışıyor. Görsele göre Ayşe’nin notu hangi hücrede yazılıdır?",h:"Önce <em>sütun harfi</em>, sonra <em>satır numarası</em>…",a:"<em>B3</em> hücresinde. (B sütunu ile 3. satırın kesiştiği hücre)"},
{o:1,d:2,s:"Haftalık harçlık",t:"Fonksiyon",g:{tur:"tablo",veri:[["Gün","Harçlık (TL)"],["Pazartesi","20"],["Salı","15"],["Çarşamba","20"],["Perşembe","10"],["Cuma","25"],["Cumartesi","30"],["Pazar","30"],["Toplam",""]],vurgu:{"B9":"#ffe8a3"},gen:[100,110]},q:"Zeynep bir hafta boyunca her gün aldığı harçlığı görseldeki tabloya yazdı. Haftada toplam ne kadar harçlık aldığını B9 hücresinde hesaplatmak istiyor. Zeynep B9 hücresine hangi formülü yazmalıdır?",h:"<em>=</em> ile başlar, <em>TOPLA</em> kullanılır…",a:"<em>=TOPLA(B2:B8)</em> (Sonuç: 150 TL)"},
/* BTY.6.2.2-4 · Veri toplama ve bulgular */
{o:2,d:1,s:"En sevilen meyve",t:"Veri Toplama",q:"Defne, sınıf arkadaşlarının en çok hangi meyveyi sevdiğini öğrenmek istiyor. Bulduğu sonuçları daha sonra tablolama programına yazıp grafik yapacak. Defne bu verileri toplamak için ne yapabilir?",h:"Arkadaşlarına <em>soru sormak</em>…",a:"Arkadaşlarına <em>anket yapabilir</em> (“En sevdiğin meyve hangisi?” diye sorup cevapları not eder)."},
{o:2,d:2,s:"Kantinin en çok satanı",t:"Bulgu",g:{tur:"tablo",veri:[["Ürün","Satış"],["Simit","120"],["Su","210"],["Tost","95"],["Ayran","160"],["Meyve suyu","140"],["…","…"]],gen:[100,70]},q:"Okul kantininde bir ay boyunca satılan 30 farklı ürünün satış sayıları tabloya yazılmış; görselde tablonun bir bölümü var. Müdür yardımcısı en çok satılan ürünü hızlıca öğrenmek istiyor. Tablolama programında bunu bulmak için ne yapılabilir?",h:"Verileri bir <em>düzene</em> göre dizmek…",a:"Satış sayıları <em>büyükten küçüğe sıralanabilir</em> (en üstteki en çok satandır) ya da <em>MAK</em> fonksiyonu veya grafik kullanılabilir."},
{o:2,d:3,s:"Sınıf kitaplığı araştırması",g:{tur:"tablo",veri:[["Kitap Adı","Tür","Ödünç"],["Define Adası","Macera","…"],["Küçük Prens","Masal","…"],["Uzay Yolcuları","Bilim kurgu","…"],["…","…","…"]],gen:[120,90,70]},t:"Araştırma Sorusu",q:"Sınıf başkanı Ece, sınıf kitaplığındaki kitapların ne kadar okunduğunu merak ediyor. Görseldeki gibi bir tablo hazırlayıp bir ay boyunca ödünç verilen kitapları yazacak. Ece’nin bu verilerle cevaplayabileceği bir araştırma sorusu yazınız.",h:"Soru, tabloya yazılacak <em>sayılarla</em> cevaplanabilmeli…",a:"Örnek: “Bu ay en çok <em>hangi türdeki</em> kitaplar ödünç alındı?” ya da “En çok okunan kitap hangisi?”"},
/* BTY.6.2.5-7 · Ses düzenleme */
{o:3,d:1,s:"Kayıttaki öksürük",t:"Düzenleme",g:{tur:"ses",izler:[{ad:"Şiir",g:.5}],isaret:{bas:.47,son:.56,yazi:"öksürük sesi"}},q:"Selin okul radyosu için bir şiir okuyup kaydetti. Kaydı ses düzenleme programında açınca, görselde işaretlenen yerde bir öksürük sesi olduğunu fark etti. Selin bu istenmeyen sesi kayıttan nasıl çıkarabilir?",h:"O bölümü <em>seç</em>…",a:"Ses düzenleme programında öksürük olan <em>bölümü seçip silmelidir (kesmelidir)</em>."},
{o:3,d:2,s:"Karışan hikâye",t:"Kurgu",g:{tur:"sira",baslik:"Zeynep’in kurgusu",bloklar:["Sorun çözülür\nmutlu son","Olaylar\nyaşanır","Kahraman\ntanıtılır"]},q:"Zeynep sesli bir hikâye hazırladı. Ancak kurgu yaparken parçaları karıştırdı; görseldeki gibi hikâye, sorunun çözüldüğü bölümle başlıyor ve kahramanın tanıtıldığı bölümle bitiyor. Dinleyenlerin hikâyeyi anlayabilmesi için bölümler hangi sırayla olmalıdır?",h:"Önce <em>tanıtım</em>, en sonda <em>çözüm</em>…",a:"<em>Giriş</em> (kahramanın tanıtılması) – <em>gelişme</em> (olaylar) – <em>sonuç</em> (sorunun çözülmesi)."},
{o:3,d:3,s:"Açılmayan ses dosyası",t:"Dışa Aktarma",q:"Ali, ses düzenleme programında hazırladığı çalışmayı programın kendi proje dosyası olarak kaydetti. Bu dosyayı arkadaşına gönderdi ama arkadaşı telefonunda dosyayı açamadı. Ali’nin çalışmasını her cihazda dinlenebilecek hâle getirmek için ne yapması gerekir?",h:"<em>MP3</em> gibi bir dosya…",a:"Çalışmasını <em>MP3 ya da WAV</em> gibi bir ses dosyası olarak <em>dışa aktarmalıdır</em>."},
/* BTY.6.2.8-10 · Video düzenleme */
{o:4,d:1,s:"Bulanık son bölüm",g:{tur:"pencere",baslik:"Video Düzenleme Programı",renk:"#5f3dc4",govde:"video",onizleme:"Okul gezisi",izler:[{ad:"Video",parcalar:[{bas:0,son:.32,t:"Müze girişi",renk:"#748ffc"},{bas:.32,son:.72,t:"Heykeller",renk:"#9775fa"},{bas:.72,son:1,t:"Bulanık çekim",renk:"#e03131",vurgu:1}]},{ad:"Müzik",parcalar:[{bas:0,son:1,t:"Arka plan müziği",renk:"#2eb886"}]}]},t:"Video Düzenleme",q:"Selin, okul gezisinde çektiği videoyu düzenliyor. Görseldeki zaman çizelgesinde videonun sonunda istemediği, bulanık çekilmiş bir bölüm var. Bu bölümü videodan çıkarmak için hangi işlemi yapmalıdır?",h:"Makasla <em>ayırıp</em> atmak gibi…",a:"Bölümü <em>bölüp (kesip) silmelidir</em>. (Kesme işlemi)"},
{o:4,d:2,s:"Sahne sahne plan",g:{tur:"sira",baslik:"Okul tanıtım videosu",bloklar:["1. sahne\nOkul kapısı","2. sahne\nKütüphane","3. sahne\nSpor salonu","4. sahne\nTeşekkür"]},t:"Kurgu",q:"6/A sınıfı okulunu tanıtan bir video çekecek. Öğrenciler çekime başlamadan önce görseldeki gibi sahneleri sırayla belirleyip her sahnede ne gösterileceğini yazıyor. Videodan önce hazırlanan bu sahne sahne plana ne ad verilir?",h:"Filmler de çekilmeden önce bu planla yazılır…",a:"<em>Senaryo</em> (sahneleri çizerek hazırlanan plana <em>hikâye taslağı</em> da denir)."},
{o:4,d:3,s:"Kaldırılan video",g:{tur:"telefon",baslik:"Video Paylaşım Sitesi",renk:"#c92a2a",ogeler:[{tip:"video",t:"Okulumuzu Tanıyalım",renk:"#adb5bd"},{tip:"not",t:"Bu video kaldırıldı: Videoda izinsiz kullanılan bir müzik var."}]},t:"Telif Hakkı",q:"Kerem, hazırladığı tanıtım videosuna çok sevdiği ünlü bir şarkıyı izin almadan arka plan müziği olarak ekleyip internette paylaştı. Birkaç gün sonra video görseldeki uyarıyla kaldırıldı. Kerem bundan sonraki videolarında müzik seçerken neye dikkat etmelidir?",h:"Şarkının <em>sahibinin hakkı</em>…",a:"<em>Telif hakkına</em> dikkat etmeli; <em>telifsiz</em> ya da kullanım izni olan müzikleri seçmeli veya şarkının sahibinden izin almalıdır."},
/* BTY.6.3.1 · İnternette ileri arama */
{o:5,d:1,s:"Fotoğrafla çiçek bulmak",g:{tur:"telefon",baslik:"Arama",renk:"#1c7ed6",ogeler:[{tip:"not",t:"Fotoğrafla ara"},{tip:"buton",t:"Fotoğraf çek",renk:"#1c7ed6"},{tip:"not",t:"Sonuç: Bu bir papatya olabilir. Benzer görseller…"}]},t:"Yeni Arama Yolları",q:"Ayşe parkta gördüğü bir çiçeğin adını bilmiyor. Telefonuyla çiçeğin fotoğrafını çekiyor ve görseldeki gibi yazı yazmadan, bu fotoğrafla arama yapıyor. Ayşe’nin kullandığı arama yöntemine ne ad verilir?",h:"Arama kelimeyle değil, bir <em>resimle</em> yapılıyor…",a:"<em>Görsel arama</em> (fotoğrafla arama)."},
{o:5,d:2,s:"Yan yana kelimeler",g:{tur:"pencere",baslik:"Web Tarayıcı",renk:"#495057",govde:"tarayici",adres:"https://www.arama-motoru.com",arama:"Yunus Emre şiirleri",sonuclar:[{adres:"www.ornek-emlak.com",baslik:"Yunus Emre Mahallesinde Satılık Daire",t:"Geniş balkonlu, şiir gibi manzaralı daire…"},{adres:"www.ornek-spor.com",baslik:"Yunus Emre Stadyumu Maç Sonuçları",t:"Dünkü maçın özeti ve golleri…"}]},t:"İleri Arama",q:"Zehra, Yunus Emre’nin şiirlerini arıyor. Ancak görseldeki gibi bu kelimelerin ayrı ayrı geçtiği, konuyla ilgisi olmayan sonuçlar çıkıyor. Kelimelerin yan yana ve aynen geçtiği sayfaları bulmak için Zehra aramasını nasıl yazmalıdır?",h:"Kelimeleri bir arada tutan <em>işaret</em>…",a:"Kelimeleri <em>tırnak içinde</em> yazmalıdır: <em>\"Yunus Emre şiirleri\"</em>"},
{o:5,d:3,s:"Yalnızca MEB sitesinde",t:"İleri Arama",g:{tur:"pencere",baslik:"Web Tarayıcı",renk:"#495057",govde:"tarayici",adres:"https://www.arama-motoru.com",arama:"ortak sınav takvimi  ?"},q:"Barış, ortak sınav takvimiyle ilgili bilgileri yalnızca Millî Eğitim Bakanlığının sitesinde (meb.gov.tr) aramak istiyor. Görseldeki arama kutusunda “?” yerine ne yazmalıdır?",h:"Belirli bir <em>sitede</em> arama yapan komut…",a:"<em>site:meb.gov.tr</em> yazmalıdır. (ortak sınav takvimi site:meb.gov.tr)"},
/* BTY.6.3.2-3 · İletişim teknolojileri */
{o:6,d:1,s:"Dedeyle görüntülü konuşma",t:"İletişim Türü",g:{tur:"telefon",baslik:"Görüntülü Arama · 05:12",renk:"#2b8a3e",ogeler:[{tip:"not",t:"Dede ile görüntülü konuşma sürüyor…"},{tip:"sol",kim:"Dede",t:"Torunum, okulun nasıl geçiyor?"},{tip:"sag",t:"Çok iyi dedeciğim!"}]},q:"Mert, başka şehirde yaşayan dedesiyle görüntülü konuşuyor. Görseldeki gibi aynı anda birbirlerini görüp duyuyor, sorulara hemen cevap veriyorlar. Bu iletişim eş zamanlı mı, farklı zamanlı mıdır?",h:"Cevap <em>hemen</em> mi geliyor, sonra mı?",a:"<em>Eş zamanlı</em> iletişimdir. (E-posta ise farklı zamanlı iletişime örnektir.)"},
{o:6,d:2,s:"Konusu boş e-posta",g:{tur:"pencere",baslik:"Yeni E-posta",renk:"#1c7ed6",govde:"eposta",alanlar:[{ad:"Kime",d:"ogretmen@okul.k12.tr"},{ad:"Konu",d:"",uyari:1}],ek:"proje.pdf",govdeYazi:"Merhaba öğretmenim, ekte gönderiyorum. Ece"},t:"E-posta",q:"Ece proje ödevini görseldeki e-postayla öğretmenine gönderiyor. Öğretmeni o gün yüzlerce e-posta aldığı için Ece’nin mesajının ne hakkında olduğunu ilk bakışta anlayamıyor. Ece e-postasında hangi alanı doldurmayı unutmuştur?",h:"E-posta listesinde gönderenin adının yanında görünen <em>kısa başlık</em>…",a:"<em>Konu</em> alanını. (Ör. “6/A – Proje Ödevi”)"},
{o:6,d:3,s:"Duyuruyu bastıran ses",t:"İletişim Süreci",q:"Müdür yardımcısı okul bahçesindeki öğrencilere hoparlörden bir duyuru yapıyor. Ancak yan taraftaki inşaatın yüksek sesi yüzünden öğrenciler duyuruyu anlayamıyor. İletişim sürecinde mesajın anlaşılmasını engelleyen bu inşaat sesine ne ad verilir?",h:"Kötü telefon bağlantısı, kalabalık ortam da aynı etkiyi yapar…",a:"<em>Gürültü</em>"},
/* BTY.6.4.1-2 · Bilişim etiği ve telif */
{o:7,d:1,s:"İzinsiz kullanılan resim",g:{tur:"telefon",baslik:"Çocuk Dergisi · Sayfa 12",renk:"#e8590c",ogeler:[{tip:"gonderi",kisi:"cocuk_dergisi",t:"Haftanın resmi!",alt:"Çizen: —"}]},t:"Telif Hakkı",q:"Defne çizdiği bir resmi internette paylaştı. Birkaç gün sonra aynı resmin, Defne’den izin alınmadan ve adı yazılmadan görseldeki dergide kullanıldığını gördü. Dergi, Defne’nin hangi hakkını çiğnemiştir?",h:"Bir eseri <em>ortaya koyan</em> kişinin hakkı…",a:"<em>Telif hakkını</em> (eser sahibinin hakkını)."},
{o:7,d:2,s:"Arkadaşının hesabına giren Burak",g:{tur:"telefon",baslik:"Sosyal Medya · selin_6a",ogeler:[{tip:"gonderi",kisi:"selin_6a",t:"Ben bugün okula pijamayla geldim :D",alt:"Bu paylaşımı Selin yapmadı!"}]},t:"Siber Suç",q:"Burak, arkadaşı Selin’in şifresini gizlice öğreniyor. Selin’in hesabına girip onun adına görseldeki gibi alaycı paylaşımlar yapıyor. Burak’ın bu davranışı hangi siber suça örnektir?",h:"Başkasının hesabına <em>izinsiz</em> girmek…",a:"Başkasının hesabına <em>izinsiz erişim</em> ve onun adına hareket ederek <em>kimlik hırsızlığı</em>."},
/* BTY.6.4.3-4 · Siber güvenlik ve lisans */
{o:8,d:1,s:"Kodu açık programlar",g:{tur:"cizim",liste:[{ad:"monitor",metin:"Pardus",renk:"#2b8a3e",yazi:"İşletim sistemi"},{ad:"program",yazi:"LibreOffice"}]},t:"Lisans",q:"Okul bilgisayarlarında kullanılan Pardus ve LibreOffice programlarının kaynak kodları herkese açıktır. Bu programları herkes ücretsiz kullanabilir, inceleyip geliştirebilir. Bu tür yazılımlara ne ad verilir?",h:"Kodları herkese <em>açık</em>…",a:"<em>Açık kaynak kodlu</em> yazılım."},
{o:8,d:2,s:"30 gün sonra uyarı",g:{tur:"pencere",baslik:"Resim Programı",renk:"#868e96",govde:"belge",satirlar:[{t:"Deneme süreniz doldu!",kalin:1,boyut:15,hiza:"orta",renk:"#e03131"},{t:"30 günlük ücretsiz kullanım sona erdi. Kullanmaya devam etmek için programı satın alın.",hiza:"orta"}]},t:"Lisans",q:"Can bir resim programını indirip 30 gün boyunca ücretsiz kullandı. 31. gün program görseldeki uyarıyı vererek açılmadı. Bu programın lisans türü nedir?",h:"Önce <em>dene</em>, beğenirsen satın al…",a:"<em>Deneme sürümü</em> (shareware)."},
{o:8,d:3,s:"Hastanede kilitlenen dosyalar",g:{tur:"pencere",baslik:"Hastane Bilgi Sistemi",renk:"#c92a2a",govde:"belge",satirlar:[{t:"DOSYALARINIZ ŞİFRELENDİ!",kalin:1,boyut:15,hiza:"orta",renk:"#e03131"},{t:"Hasta kayıtlarınıza ulaşmak için ödeme yapın.",hiza:"orta"}]},t:"Bilgi Güvenliği",q:"Bir hastanenin bilgisayarlarına fidye yazılımı bulaşıyor ve ekranda görseldeki uyarı çıkıyor. Doktorlar ihtiyaç duydukları anda hastaların bilgilerine ulaşamıyor. Bilgi güvenliğinin üç temel bileşeninden hangisi zarar görmüştür?",h:"Bilgiye <em>gerektiğinde ulaşabilmek</em>…",a:"<em>Erişilebilirlik</em>. (Diğer bileşenler: gizlilik ve bütünlük.)"},
{o:8,d:2,f:1,s:"Uygulamalarda yaş sınırı",t:"Fikir Sorusu",q:"Bazı sosyal medya ve oyun uygulamaları, hesap açarken kullanıcının yaşını sormuyor. Bu yüzden küçük çocuklar da kolayca hesap açabiliyor. Sizce uygulamalar hesap açarken yaş sınırı koymalı mı? Nedenini yazınız.",h:"Çocukların <em>güvenliği</em>… Herkesin <em>kullanabilmesi</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.5.1-3 · Yapay zekâ */
{o:9,d:1,s:"Modele yüklenen resimler",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Kedi",n:50},{ad:"Köpek",n:50}],test:"kedi",sonuc:[{ad:"Kedi",yuzde:96},{ad:"Köpek",yuzde:4}]},t:"Girdi",q:"6/B sınıfı kedi ve köpek resimlerini ayıran bir yapay zekâ modeli geliştiriyor. Görseldeki gibi her gruba 50 resim yükleyip “Modeli Eğit” düğmesine basıyorlar. Modelin öğrenmesi için yüklenen bu resimlere ne ad verilir?",h:"Yapay zekâya <em>verilen</em>, onun öğrendiği şeyler…",a:"<em>Girdi</em> (eğitim verisi, veri seti)."},
{o:9,d:2,s:"Yapay zekânın cevabı",g:{tur:"telefon",baslik:"Sohbet Robotu",renk:"#7048e8",ogeler:[{tip:"sag",t:"Türkiye’nin en uzun nehri hangisidir?"},{tip:"sol",kim:"Yapay Zekâ",t:"Türkiye’nin en uzun nehri Fırat’tır."}]},t:"Doğrulama",q:"Ali, ödevi için bir sohbet robotuna görseldeki soruyu soruyor ve cevabı kontrol etmeden ödevine yazıyor. Öğretmeni cevabın yanlış olduğunu, Türkiye sınırları içindeki en uzun nehrin Kızılırmak olduğunu söylüyor. Ali yapay zekâ araçlarının cevaplarını neden kontrol etmelidir?",h:"Yapay zekâ da <em>yanılabilir</em>…",a:"Çünkü yapay zekâ araçları <em>hata yapabilir</em>, yanlış bilgi üretebilir. Cevaplar <em>güvenilir kaynaklardan doğrulanmalıdır</em>."},
{o:9,d:3,s:"Armudu elma sanan model",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Elma",n:80},{ad:"Armut",n:5,uyari:1}],sonuc:[{ad:"Elma",yuzde:88},{ad:"Armut",yuzde:12}]},t:"Model Geliştirme",q:"Mert, meyveleri tanıyan bir model geliştiriyor. Görseldeki gibi elma için 80, armut için yalnızca 5 resim yüklüyor. Model test edilirken armut resimlerini çoğu zaman elma sanıyor. Mert modelini nasıl iyileştirebilir?",h:"Hangi gruba <em>az</em> örnek verilmiş?",a:"Armut için <em>daha çok ve çeşitli</em> resim eklemeli, gruplardaki örnek sayılarını <em>dengelemeli</em> ve modeli yeniden eğitip test etmelidir."}];
