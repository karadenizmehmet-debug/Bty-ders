/* ============================================================
   BTY 5. Sınıf · 1. Dönem 2. Yazılı (1. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"BTY 5. Sınıf",           // üst çubukta ve PDF başlığında
 sinav:"1. Dönem 2. Yazılı",
 emoji:"💻",
 baslik:"Bilişim Teknolojileri ve Yazılım",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Bilişim Teknolojileri ve Yazılım 5",      // PDF üst bilgisindeki ders adı
 dosya:"BTY5_1D2Y"         // PDF dosya adı ön eki
};

/* ---------- ÖĞRENME ÇIKTILARI (1. Dönem 2. Sınav · 1. dönemin tüm konuları, eşit dağılım) ---------- */
const OC=["BTY.5.1.1-2","BTY.5.1.3","BTY.5.1.4","BTY.5.1.5-6","BTY.5.2.1-3","BTY.5.2.4-5","BTY.5.2.6-7","BTY.5.3.1-2","BTY.5.3.3","BTY.5.4.1-2"];
const OCN=["Bilişim teknolojileri ve etkileri","Dijital vatandaşlık","Yapay zekâ","Bilgisayar sistemleri ve dosyalar","Görsel düzenleme ve tasarım","Kelime işlemci","Sunum programları","Bilgisayar ağları","İnternette bilgi arama","Bilişim etiği ve güvenlik"];
const SEN=[1,1,1,1,1,1,1,1,1,1]; /* 10 soruluk sınav dağılımı (eşit dağılım) */

/* ---------- KONU ÖZETİ ---------- */
// [başlık, giriş, kartlar, kazanım no, karşılaştırma etiketleri]
// kart: [emoji, başlık, açıklama, örnek] ya da karşılaştırma: [emoji, başlık, null, null, sol, sağ]
const S=[
["Bilişim Teknolojisi Nedir? 💻","Bilişim teknolojisi kelimesini oluşturan kavramları tanıyalım.",[
["📘","Bilgi","Araştırma, gözlem ve deneyimle öğrendiğimiz gerçeklerdir.","Suyun 100 °C’ta kaynadığını öğrenmek."],
["💬","İletişim","Duygu, düşünce ve bilgilerin başkalarına aktarılmasıdır.","Arkadaşına mesaj göndermek, telefonla konuşmak."],
["🛠️","Teknoloji","İnsanların işini kolaylaştıran araç, gereç ve yöntemlerdir.","Çamaşır makinesi, bilgisayar."],
["🖥️","Bilişim Teknolojisi","Bilginin toplanmasını, işlenmesini, saklanmasını ve iletilmesini sağlayan teknolojilerdir.","Akıllı telefon, bilgisayar, tablet, akıllı tahta."]],0],
["Bilişim Teknolojilerini Sınıflandıralım 🗂️","Bilişim teknolojilerini kullanıldıkları alanlara göre gruplandırabiliriz.",[
["🎓","Eğitim","Ders anlatmaya ve öğrenmeye yardım eder.","Akıllı tahta, EBA, e-Okul."],
["🏥","Sağlık","Hastalıkların teşhisine ve takibine yardım eder.","MR cihazı, röntgen, e-Nabız."],
["🚗","Ulaşım","Yol bulmayı ve yolculuğu kolaylaştırır.","Navigasyon, elektronik bilet, akıllı trafik ışıkları."],
["📱","İletişim","Uzaktaki insanlarla hızlıca haberleşmemizi sağlar.","Akıllı telefon, e-posta, görüntülü konuşma."],
["🎬","Sinema ve Televizyon","Film ve program hazırlamada kullanılır.","Dijital kamera, kurgu programı, yeşil ekran."],
["🏠","Ev","Evdeki işleri kolaylaştırır.","Akıllı TV, robot süpürge, akıllı buzdolabı."]],0],
["Dün ve Bugün ⏳","Bilişim teknolojileri zamanla gelişti; eskiden tek iş yapan araçların yerini çok işlevli cihazlar aldı.",[
["✉️","Haberleşme",null,null,"Mektup yazılır, postayla günlerce sonra ulaşırdı.","Mesaj ve e-posta saniyeler içinde ulaşır."],
["⌨️","Yazı Yazma",null,null,"Daktiloda hata düzeltmek zordu.","Bilgisayarda yazı kolayca düzeltilir ve kaydedilir."],
["☎️","Telefon",null,null,"Ankesörlü telefon sabitti, sadece konuşulurdu.","Akıllı telefon taşınır, fotoğraf çeker."],
["🎵","Müzik",null,null,"Teyp ve kasetle dinlenirdi.","Müzik uygulamalarıyla her yerde dinlenir."],
["🗺️","Yol Bulma",null,null,"Kâğıt haritalar kullanılırdı.","Navigasyon sesli yol tarifi verir."],
["🎞️","Film Çekimi",null,null,"Sahneler gerçek mekânda çekilirdi.","Yeşil ekranla arka plan bilgisayarda değiştirilir."]],0,["🕰️ GEÇMİŞ","📲 BUGÜN"]],
["Bireye ve Topluma Etkileri ⚖️","Bilişim teknolojilerinin hayatımıza olumlu etkileri de olumsuz etkileri de vardır. Önemli olan bilinçli kullanmaktır.",[
["👍","Olumlu Etkiler","İşleri hızlandırır, bilgiye kolay ulaştırır, uzaktaki insanlarla iletişimi kolaylaştırır.","Başka ülkedeki kuzeninle görüntülü konuşmak."],
["🪑","Beden Sağlığı ve Ergonomi","Yanlış oturmak bel, boyun ve göz ağrısı yapabilir. Sırt dik, ekran göz hizasında ve 50–70 cm uzakta olmalı; ara verilmeli.","Kambur oturunca akşam sırtın ağrır."],
["😴","Uyku ve Dikkat","Gece uzun süre ekrana bakmak uyku düzenini bozar, derste dikkat dağılır.","Yatmadan en az 1 saat önce ekranı kapat."],
["🎮","Dijital Bağımlılık","Teknolojiyi kontrolsüz ve aşırı kullanıp ondan uzak kalamamaktır.","Oyun kapanınca çok sinirlenmek, dışarı çıkmak istememek."],
["🏛️","Topluma Etkisi","Pek çok işlem evden yapılabilir hale geldi; ama yüz yüze sohbet azalabilir.","Sıraya girmeden internetten randevu almak."],
["⏱️","Bilinçli Kullanım","Ekran süresini sınırla; spor, kitap ve oyun gibi etkinliklere zaman ayır.","Günlük ekran süresi belirlemek."]],0],
["Dijital Vatandaşlık 🌐","Dijital vatandaş; internette kurallara uyan, kendini ve başkalarını koruyan, saygılı kişidir.",[
["🪪","Dijital Kimlik","İnternetteki varlığımızı gösteren bilgilerdir: kullanıcı adı, profil fotoğrafı, paylaşımlar.","Oyun hesabında takma ad kullanmak."],
["👣","Dijital Ayak İzi","İnternette bıraktığımız izlerdir. Silsek bile başkaları kopyalamış olabilir.","Paylaşımlar, yorumlar, beğeniler, arama geçmişi."],
["🔐","Kişisel Bilgiler","Ev adresi, telefon, okul adı ve şifre gibi bilgiler internette paylaşılmamalıdır.","Güçlü şifre kullanmak ve kimseye söylememek."],
["🤝","Saygı","Başkalarının fotoğrafını izinsiz paylaşmak mahremiyetini ihlal eder.","Paylaşmadan önce arkadaşına sormak."]],1],
["Dijital Vatandaşlık Uygulamaları 🏛️","Devlet hizmetlerinin bir kısmını internetten kullanabiliriz. Ayrıca internette karşılaştığımız sorunlarda ne yapacağımızı bilmeliyiz.",[
["🇹🇷","e-Devlet","Kamu hizmetlerine internetten tek yerden ulaşmamızı sağlar.","Belge almak için sıraya girmemek."],
["🎓","e-Okul ve EBA","e-Okul’da notlar ve devamsızlık görülür; EBA’da dersler ve içerikler vardır.","Velinin notları evden görmesi."],
["🏥","e-Nabız ve MHRS","e-Nabız sağlık bilgilerini gösterir; MHRS ile hastaneden randevu alınır.","Evden doktor randevusu almak."],
["🛑","Siber Zorbalık","İnternette birini kırıcı, tehdit eden mesajlarla rahatsız etmektir. Cevap verme; mesajı kaydet, engelle, bildir ve ailene, öğretmenine anlat.","Oyunda sürekli hakaret eden birini bildirmek."]],1],
["Yapay Zekâ 🤖","Yapay zekâ; makinelerin insan gibi düşünme, öğrenme ve karar verme yeteneği kazanmasıdır.",[
["🎙️","Günlük Hayatta","Sesli asistanlar, yüz tanıma, robot süpürge ve film/müzik önerileri yapay zekâ ile çalışır.","Telefonun yüzünü tanıyıp kilidi açması."],
["🗂️","Veri ile Öğrenir","Yapay zekâ çok sayıda örnekten (veriden) öğrenir. Hiç görmediği şeyleri tanımakta zorlanabilir.","Sadece kedi resmi gören, tavşanı kedi sanabilir."],
["❤️","Doğal Zekâ ve Yapay Zekâ",null,null,"Duygu, sezgi ve yaratıcılığı vardır; yaşayarak öğrenir.","Duygusu yoktur; verilerle çalışır, çok hızlı işlem yapar."],
["🇹🇷","Cahit Arf","Türk matematikçi Cahit Arf, 1959’da “Makine Düşünebilir mi ve Nasıl Düşünebilir?” adlı konferansı verdi.","Yapay zekâ tarihinde önemli bir Türk bilim insanı."]],2,["🧠 DOĞAL ZEKÂ","🤖 YAPAY ZEKÂ"]],
["Bilgisayar Sistemi 🖥️","Bilgisayar sistemi; donanım, yazılım ve kullanıcının birlikte çalışmasıyla oluşur.",[
["🖱️","Donanım","Bilgisayarın elle tutulabilen, gözle görülebilen fiziksel parçalarıdır.","Klavye, fare, monitör, işlemci."],
["💿","Yazılım","Donanımı çalıştıran, elle tutulamayan programlardır.","Resim programı, kelime işlemci, oyunlar."],
["🧑‍💻","Kullanıcı","Bilgisayarı kullanan ve ona komut veren kişidir.","Ödevini yazan öğrenci."],
["⌨️","Giriş Birimleri","Bilgisayara bilgi ve komut vermemizi sağlar.","Klavye, fare, mikrofon, tarayıcı."],
["🖨️","Çıkış Birimleri","Bilgisayarın işlediği sonucu bize gösterir veya verir.","Monitör, yazıcı, hoparlör."],
["👆","Hem Giriş Hem Çıkış","Dokunmatik ekranda dokunarak komut veririz (giriş), görüntüyü de aynı ekranda görürüz (çıkış).","Tablet ve akıllı tahta ekranı."]],3],
["Bilgisayarın Parçaları ⚙️","Bilgisayarın içinde de dışında da önemli görevleri olan parçalar vardır.",[
["🧠","İşlemci (CPU)","Komutları işler, hesaplamaları yapar. “Bilgisayarın beyni” olarak bilinir.","Oyundaki her hareketin hesaplanması."],
["⚡","RAM Bellek","Çalışan programları geçici olarak tutar. Bilgisayar kapanınca içindekiler silinir.","Açık olan oyun ve tarayıcı."],
["🔌","Anakart","Bilgisayarın tüm parçalarını birbirine bağlar.","İşlemci ve RAM anakarta takılır."],
["🪟","İşletim Sistemi","Donanım ile kullanıcı arasında köprü kuran temel yazılımdır.","Windows, Pardus, Android."]],3],
["Veri Birimleri ve Depolama 💾","Bilgisayar her şeyi 0 ve 1’lerle saklar. Dosyalarımızı farklı yerlerde depolayabiliriz.",[
["0️⃣","Bit ve Byte","Bit, yalnızca 0 ya da 1 değerini alan en küçük veri (bellek) ölçü birimidir. 8 bit bir araya gelince 1 byte olur.","Bir harf yaklaşık 1 byte yer kaplar."],
["📏","Büyüklük Sırası","Byte < KB < MB < GB < TB. Her biri bir öncekinin yaklaşık 1024 katıdır.","4 GB, 4 MB’den çok daha büyüktür."],
["🔋","Sabit Disk ve USB Bellek","Sabit disk bilgisayarda kalıcı saklar; USB bellek dosyaları taşımamızı sağlar.","Ödevi USB bellekle okula götürmek."],
["☁️","Bulut Depolama","Dosyaları internetteki bir alanda saklayıp her yerden açmaktır.","Evde kaydettiğin ödevi okulda açmak."],
["🔧","Basit Sorun Çözme","Bilgisayar açılmıyorsa önce kabloyu, fişi ve prizi kontrol et; çözemezsen öğretmene haber ver.","Fişin prizden çıkmış olması."]],3],
["Dosya ve Klasör Yönetimi 📁","Dosyalarımızı klasörlerde düzenli tutarsak aradığımızı kolayca buluruz.",[
["📄","Dosya","Yazı, resim, ses gibi bilgileri içeren birimdir.","Fen ödevi belgesi, tatil fotoğrafı."],
["📂","Klasör","Dosyaları bir arada, düzenli tutmaya yarar.","“Ödevler”, “Resimler”, “Müzik” klasörleri."],
["🏷️","Dosya Uzantısı","Dosya adının sonundaki nokta ve harfler dosyanın türünü gösterir.",".docx belge, .jpg resim, .mp3 ses, .pptx sunu."],
["✂️","Taşıma ve Kopyalama","Taşımada dosya eski yerinden kalkar; kopyalamada iki yerde de olur.","Ctrl+X kes, Ctrl+C kopyala, Ctrl+V yapıştır."],
["✏️","Diğer İşlemler","Yeni klasör oluşturma, yeniden adlandırma ve silme.","Sağ tık > Yeni > Klasör."],
["🗜️","Sıkıştırma","Dosyaları daha az yer kaplayacak şekilde tek dosyada toplamaktır (.zip, .rar).","20 fotoğrafı e-postayla tek dosya olarak göndermek."]],3],
["Görsel Düzenleme Programları 🎨","Görsel düzenleme programlarıyla fotoğraf ve resimleri düzenler, yeni görseller hazırlarız.",[
["🟦","Piksel","Dijital resmi oluşturan küçük renkli karelerdir. Resim çok büyütülünce görünür.","Fotoğrafı sonuna kadar yakınlaştırmak."],
["🖌️","Bitmap ve Vektörel","Bitmap (piksel) resim büyütülünce bozulur; vektörel çizim bozulmaz.","Fotoğraf bitmaptir; logo vektörel olabilir."],
["💻","Örnek Programlar","Bilgisayarda, çevrim içi ve telefonda çalışan programlar vardır.","Paint, GIMP, Pinta, Krita, Inkscape."],
["✂️","Temel Araçlar","Kırpma, döndürme, boyutlandırma, renk ayarı ve yazı ekleme.","Fotoğrafın kenarını kırpmak."],
["📚","Katman","Görselin üst üste duran saydam sayfalar gibi ayrı parçalarıdır.","Arka plan, kişi ve yazı ayrı katmanda."],
["🗂️","Dosya Türleri","Görseller farklı uzantılarla kaydedilir.",".jpg (fotoğraf), .png (saydam arka plan), .bmp."]],4],
["Görsel Tasarım İçin Kurgu 🧩","Tasarıma başlamadan önce plan (kurgu) yapılır. İyi bir plan, iyi bir görsel demektir.",[
["❓","Problemi Belirle","Görselle hangi sorunu çözeceğimizi ya da neyi duyuracağımızı belirleriz.","Okulda su israfını azaltmak için afiş."],
["👥","Hedef Kitle","Görseli kimlerin göreceğini düşünürüz.","Öğrenciler, veliler, öğretmenler."],
["📝","Hikâye / Senaryo","Görselde verilecek mesajı ve anlatılacak olayı kısaca yazarız.","Damlayan musluk + “Her damla değerli!” yazısı."],
["🎨","Tasarım Unsurları","Başlık, görsel, renk, yazı tipi ve bunların yerleşimi seçilir.","Mavi tonlar, büyük ve okunaklı bir başlık."],
["✅","Değerlendirme","Bitmiş görsel ölçütlere göre kontrol edilir: Mesaj anlaşılıyor mu? Yazılar okunuyor mu?","Arkadaşlardan görüş almak."],
["©️","Telif ve Kaynak","Başkasının resmini izinsiz kullanmayız; izinli olanı seçip kaynağını yazarız.","Serbest kullanım izinli görseller."]],4],
["Kelime İşlemci Programları 📝","Kelime işlemci programlarıyla yazı yazar, düzenler ve belgeler hazırlarız.",[
["💻","Örnek Programlar","Bilgisayarda ve çevrim içi çalışan kelime işlemciler vardır.","LibreOffice Writer, Microsoft Word, Google Dokümanlar."],
["🔤","Yazı Biçimi","Yazı tipi, yazı boyutu ve yazı rengi değiştirilebilir.","Başlığı 20, metni 12 punto yapmak."],
["✒️","Kalın – İtalik – Altı Çizili","Önemli yerleri vurgulamak için kullanılır. Word’de K kalın, T italik (eğik), A altı çizili düğmesidir.","Önemli bir kelimeyi kalın yapmak."],
["↔️","Hizalama","Yazı sola, ortaya, sağa ya da iki yana yaslanabilir.","Başlık ortalanır, paragraf iki yana yaslanır."],
["🖼️","Ekle Menüsü","Belgeye resim, tablo, şekil ve sayfa numarası eklenir.","Ödeve konuyla ilgili bir resim eklemek."],
["💾","Kaydetme","Kaydet ile dosya güncellenir; Farklı Kaydet ile yeni ad ya da tür seçilir.",".docx, .odt; değiştirilmesin diye .pdf."]],5],
["Belge Hazırlarken ✍️","Güzel bir belge hem doğru hem düzenli olmalıdır.",[
["🏷️","Başlık","Belgenin konusunu gösteren kısa ve dikkat çekici bir başlık yazılır.","“Geri Dönüşümün Önemi”"],
["📄","Paragraf","Her yeni düşünce yeni bir paragrafla başlar.","Giriş, gelişme ve sonuç paragrafları."],
["🔍","Yazım Denetimi","Program yanlış yazılan kelimelerin altını kırmızı çizer; biz de düzeltiriz.","“yanlız” → “yalnız”"],
["📐","Sayfa Düzeni","Kenar boşlukları, sayfa yönü (dikey/yatay) ve satır aralığı ayarlanır.","Afiş için yatay sayfa."],
["📋","Kontrol Listesi","Bitince kontrol ederiz: Başlık var mı? Yazım doğru mu? Resim uygun mu? Kaynak yazıldı mı?","Arkadaşının belgesini kontrol listesiyle değerlendirmek."]],5],
["Sunum Programları 📽️","Sunum programlarıyla bir konuyu slaytlar hâlinde, görsel ve kısa yazılarla anlatırız.",[
["💻","Örnek Programlar","Bilgisayarda ve çevrim içi çalışan sunum programları vardır.","LibreOffice Impress, PowerPoint."],
["🖼️","Slayt","Sunumun her bir sayfasına slayt denir.","10 slaytlık bir “Güneş Sistemi” sunumu."],
["🎨","Tema (Tasarım)","Slaytların arka plan, renk ve yazı tiplerini birlikte belirleyen hazır görünümdür.","Tüm slaytlara aynı temayı uygulamak."],
["✨","Geçiş ve Animasyon","Geçiş, slaytlar arasındaki efekttir. Animasyon, slayttaki bir nesnenin hareketidir.","Başlığın soldan kayarak gelmesi."],
["▶️","Slayt Gösterisi","Sunum tam ekranda gösterilir (F5 tuşu).","Sınıfa sunum yapmak."],
["🗂️","Dosya Türleri","Sunumlar farklı uzantılarla kaydedilir.",".pptx, .odp; her yerde aynı görünsün diye .pdf."]],6],
["Etkili Sunum Hazırlama 🌟","İyi bir sunum, dinleyenlerin konuyu kolayca anlamasını sağlar.",[
["✂️","Az ve Öz Yazı","Slayta uzun paragraflar değil, kısa maddeler yazılır.","Her slaytta 3–5 madde."],
["🔠","Okunaklı Yazı","Yazılar sınıfın arkasından da okunacak kadar büyük olmalıdır.","Başlık 36, madde 24 punto."],
["🌈","Renk Uyumu","Yazı ve arka plan rengi birbirinden kolayca ayrılmalıdır.","Koyu mavi zemin üzerine beyaz yazı."],
["🖼️","Görsel Kullanımı","Konuya uygun resim, grafik ve kısa videolar anlatımı güçlendirir.","Gezegenler konusunda gezegen resimleri."],
["🧭","Düzen","Giriş, gelişme ve sonuç slaytları sırayla gelir; son slaytta kaynaklar yazılır.","Kapak – konu – özet – kaynakça."]],6],
["Bilgisayar Ağları 🌐","Cihazların bilgi ve kaynak paylaşmak için birbirine bağlanmasıyla oluşan yapıya bilgisayar ağı denir.",[
["🤝","Ağ Neden Kurulur?","Dosya, yazıcı ve internet bağlantısı paylaşılır; cihazlar birbiriyle haberleşir.","Sınıftaki bütün bilgisayarların tek yazıcıyı kullanması."],
["📡","Modem","İnternet bağlantısını eve ya da okula getiren cihazdır.","Evdeki ışıklı internet kutusu."],
["📶","Yönlendirici (Router)","İnternet bağlantısını ağdaki cihazlara dağıtır. Evdeki modemlerin çoğunda bu özellik vardır.","Telefon, tablet ve bilgisayarın aynı anda bağlanması."],
["🔌","Kablo ve Ağ Kartı","Kablolar cihazları birbirine bağlar; ağ kartı cihazın ağa bağlanmasını sağlar.","Ethernet kablosu, kablosuz ağ kartı."],
["🏫","Yerel Ağ (LAN)","Ev, okul ya da bina gibi küçük bir alandaki ağdır.","Okulun bilişim sınıfındaki ağ."],
["🌍","Geniş Ağ (WAN)","Şehirleri ve ülkeleri birbirine bağlayan büyük ağdır. En büyük geniş ağ internettir.","İnternet."]],7],
["Bağlanma Yöntemleri 🔗","Cihazlar ağa ve internete farklı yollarla bağlanabilir.",[
["🔌","Kablolu (Ethernet)","Cihaz ağa ethernet kablosuyla bağlanır. Genellikle daha hızlı ve kesintisizdir.","Masaüstü bilgisayarın modeme kabloyla bağlanması."],
["📶","Kablosuz (Wi-Fi)","Cihaz ağa kablo olmadan bağlanır. Modemin çekim alanı içinde rahatça dolaşabiliriz.","Telefonun evdeki Wi-Fi ağına bağlanması."],
["📱","Mobil Veri","Telefon, operatörün baz istasyonları üzerinden internete bağlanır.","4.5G ya da 5G ile dışarıda internete girmek."],
["🎧","Bluetooth","Yakındaki iki cihazı kablosuz olarak birbirine bağlar; kısa mesafede çalışır.","Kablosuz kulaklığı telefona bağlamak."],
["⚖️","Hangisini Seçelim?","İhtiyaca göre seçilir: hız ve kesintisizlik için kablolu, hareket özgürlüğü için kablosuz.","Çevrim içi sınavda kablolu bağlantı."]],7],
["İnternette Bilgi Arama 🔎","İnternette doğru bilgiye ulaşmak için doğru araçları ve güvenilir kaynakları kullanırız.",[
["🧭","Web Tarayıcı","İnternet sitelerini açıp gezmemizi sağlayan programdır.","Chrome, Firefox, Edge, Safari."],
["🔍","Arama Motoru","Anahtar kelimelerle internette bilgi aramamızı sağlayan sitedir.","Google, Yandex, Bing."],
["🗝️","Anahtar Kelime","Aradığımız konuyu en iyi anlatan birkaç kelimedir.","“kelebek ömrü kaç gün”"],
["🏛️","Güvenilir Kaynak","Resmî kurumların, üniversitelerin ve uzmanların siteleri daha güvenilirdir.",".gov.tr ve .edu.tr uzantılı siteler."],
["📅","Kaynağı Kontrol Et","Yazarı kim? Ne zaman yazılmış? Konuyla ilgili mi? Bilgiyi en az iki kaynakta karşılaştırırız.","İki sitede farklı sayı varsa resmî kaynağa bakmak."],
["📚","Kaynak Göstermek","Ödevde kullandığımız bilgilerin nereden alındığını yazarız.","Ödevin sonuna site adresini eklemek."]],8],
["Bilişim Etiği ⚖️","Bilişim etiği; teknolojiyi kullanırken uymamız gereken doğru davranış kurallarıdır.",[
["🙋","Saygılı İletişim","İnternette de kibar ve saygılı bir dil kullanırız.","Yorum yazarken kimseyle alay etmemek."],
["📸","İzin Almak","Başkasının fotoğrafını, videosunu ya da bilgisini izinsiz paylaşmayız.","Paylaşmadan önce arkadaşına sormak."],
["©️","Emeğe Saygı","Başkasının yazısını, resmini, müziğini kendimizinmiş gibi kullanmayız.","Ödevde resmin kaynağını yazmak."],
["🚫","Hesaplara Girmemek","Başkasının hesabına, şifresine ve dosyalarına izinsiz girmeyiz.","Açık kalan hesaptan çıkış yapmak."],
["💿","Lisanslı Yazılım","Program ve oyunları yasal yollardan ediniriz; korsan yazılım kullanmayız.","Programı resmî sitesinden indirmek."]],9],
["Dijital Ortamda Gizlilik ve Güvenlik 🛡️","İnternette kişisel bilgilerimizi ve hesaplarımızı korumak için önlem alırız.",[
["🪪","Kişisel Veri","Bizi tanıtan bilgilerdir; tanımadığımız kişi ve sitelerle paylaşmayız.","Adres, telefon, okul adı, T.C. kimlik numarası."],
["🔑","Güçlü Şifre","En az 8 karakterli; harf, rakam ve sembol içerir. Kimseyle paylaşılmaz.","“Kitap!Okur7” güçlü, “123456” zayıf."],
["🎣","Sahte Bağlantılar","“Hediye kazandın!” gibi mesajlardaki bağlantılar bilgi çalmak için olabilir.","Tanımadığın bağlantıya tıklamamak."],
["🦠","Zararlı Yazılım","Virüs gibi programlar cihaza zarar verir. Antivirüs ve güncelleme kullanırız.","Bilinmeyen dosyaları indirmemek."],
["🚨","Güvenlik ve Emniyet","Hesap çalınması güvenlik sorunudur; siber zorbalık emniyetimizi bozar.","İkisinde de güvendiğin bir büyüğe anlat."],
["📞","Yardım İste","Kötü bir durumda ailene, öğretmenine ya da rehber öğretmenine söyle.","BTK İhbar Merkezi’ne bildirmek."]],9]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Anahtar Kelime","Aranan konuyu en iyi anlatan kelimeler.","“kelebek ömrü”"],
["Animasyon","Slayttaki bir nesneye verilen hareket.","Resmin dönerek gelmesi."],
["Antivirüs","Zararlı yazılımları bulup temizleyen program.","Bilgisayarı virüslere karşı korumak."],
["Arama Motoru","Anahtar kelimeyle bilgi aramamızı sağlayan site.","Google, Yandex."],
["Bilgisayar Ağı","Kaynak paylaşmak için birbirine bağlanan cihazlar.","Okuldaki bilgisayarların tek yazıcıyı kullanması."],
["Bilişim Etiği","Teknolojiyi kullanırken uyulması gereken doğru davranış kuralları.","İzinsiz fotoğraf paylaşmamak."],
["Bilişim Teknolojisi","Bilgiyi toplayan, işleyen, saklayan ve ileten teknolojiler.","Bilgisayar, akıllı telefon."],
["Bulut Depolama","Dosyaları internetteki bir alanda saklamak.","Ödevi her yerden açabilmek."],
["Dijital Ayak İzi","İnternette bıraktığımız, kolay silinmeyen izler.","Paylaşım, yorum, beğeni."],
["Dijital Kimlik","İnternette bizi tanıtan bilgiler.","Kullanıcı adı, profil fotoğrafı."],
["Donanım","Bilgisayarın elle tutulabilen parçaları.","Klavye, fare, işlemci."],
["Dosya Uzantısı","Dosyanın türünü gösteren, adın sonundaki kısım.",".jpg resim, .mp3 ses."],
["Ergonomi","Araçları sağlığımıza uygun şekilde kullanma.","Dik oturmak, ekranı göz hizasına koymak."],
["Ethernet","Kablolu ağ bağlantısı ve kablosu.","Bilgisayarı modeme kabloyla bağlamak."],
["Güçlü Şifre","Harf, rakam ve sembol içeren, en az 8 karakterli şifre.","Kitap!Okur7"],
["Hedef Kitle","Hazırlanan ürünü görecek ya da kullanacak kişiler.","Afiş için öğrenciler ve veliler."],
["Hizalama","Yazının sola, ortaya, sağa ya da iki yana yaslanması.","Başlığı ortalamak."],
["İşletim Sistemi","Donanım ile kullanıcı arasında köprü kuran temel yazılım.","Windows, Pardus, Android."],
["Katman","Görselde üst üste duran saydam sayfalar gibi ayrı bölümler.","Arka plan ve yazı ayrı katmanda."],
["Kelime İşlemci","Yazı yazıp düzenlediğimiz program.","LibreOffice Writer, Word."],
["Kırpma","Görselin istenmeyen kenar bölümlerini atmak.","Fotoğraftaki fazlalığı kesmek."],
["Kişisel Veri","Bir kişiyi tanıtan bilgiler.","Ad-soyad, adres, telefon."],
["Klasör","Dosyaları bir arada tutan düzenleme alanı.","“Ödevler” klasörü."],
["Kurgu","Bir ürünü hazırlamadan önce yapılan plan ve hikâye.","Afişte verilecek mesajı belirlemek."],
["LAN / WAN","LAN küçük alandaki yerel ağ; WAN şehirleri ve ülkeleri bağlayan geniş ağ.","Okul ağı LAN, internet WAN."],
["Modem","İnternet bağlantısını eve ya da okula getiren cihaz.","Evdeki internet kutusu."],
["PDF","Her cihazda aynı görünen, kolay değiştirilemeyen belge türü.","odev.pdf"],
["Piksel","Dijital resmi oluşturan küçük renkli karelerden her biri.","1920 × 1080 piksellik fotoğraf."],
["Sahte Mesaj","Bilgi çalmak için gönderilen aldatıcı mesaj ya da bağlantı.","“Telefon kazandınız, tıklayın!”"],
["Siber Zorbalık","İnternette birini kırıcı, tehdit eden mesajlarla rahatsız etmek.","Oyunda sürekli hakaret etmek."],
["Slayt","Sunumdaki her bir sayfa.","Kapak slaytı."],
["Sunum Programı","Konuyu slaytlarla anlatmaya yarayan program.","LibreOffice Impress, PowerPoint."],
["Telif Hakkı","Bir eserin sahibine ait olan kullanım hakkı.","Şarkıyı izinsiz kullanmamak."],
["Vektörel Çizim","Çizgi ve şekillerden oluşan, büyütülünce bozulmayan çizim.","Logo, simge."],
["Yapay Zekâ","Makinelerin insan gibi düşünme, öğrenme ve karar verme yeteneği.","Sesli asistan, yüz tanıma."],
["Yazılım","Donanımı çalıştıran, elle tutulamayan programlar.","Resim programı, oyun."],
["Web Tarayıcı","İnternet sitelerini açtığımız program.","Chrome, Firefox."],
["Wi-Fi","Kablosuz ağ bağlantısı.","Telefonun evdeki ağa bağlanması."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta, 3 zor, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* BTY.5.1.1-2 · Bilişim teknolojileri ve etkileri */
{o:0,d:1,s:"Hastanedeki MR cihazı",g:{tur:"cizim",liste:[{ad:"mr",yazi:"MR cihazı"}]},t:"Sınıflandırma",q:"Ayşe’nin dedesi bel ağrısı yüzünden hastaneye gidiyor. Doktor, vücudunun içini görmek için onu görseldeki büyük MR cihazına yatırıyor ve görüntüler bilgisayar ekranına geliyor. Bu bilişim teknolojisi hangi alanda kullanılmaktadır?",h:"Hastane, doktor, hastalık…",a:"<em>Sağlık</em> alanında."},
{o:0,d:2,s:"Kambur oturan Mert",g:{tur:"cizim",liste:[{ad:"kambur",yazi:"Mert’in oturuşu"}]},t:"Ergonomi",q:"Mert ödevini yaparken görseldeki gibi bilgisayar başında kambur oturuyor ve yüzünü ekrana çok yaklaştırıyor. Akşam olunca sırtı ve gözleri ağrıyor. Mert’e doğru oturuş için bir öneri yazınız.",h:"Sırt, ekran, mesafe…",a:"<em>Sırtını dik</em> tutmalı; ekranı <em>göz hizasında ve 50–70 cm uzakta</em> tutmalı; arada <em>mola</em> vermelidir."},
{o:0,d:2,f:1,s:"Günde bir saat tablet",t:"Fikir Sorusu",q:"Mehmet’in ailesi, ders dışında tablet kullanımına günde bir saat sınır koyuyor. Mehmet bu sürenin az olduğunu, ablası ise yeterli olduğunu düşünüyor. Sizce çocuklar için böyle bir süre sınırı konması doğru mu? Nedenini yazınız.",h:"<em>Göz ve uyku</em> sağlığı… <em>Oyun ve araştırma</em> için zaman…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.1.3 · Dijital vatandaşlık */
{o:1,d:1,s:"İzinsiz fotoğraf paylaşımı",g:{tur:"telefon",baslik:"Sosyal Medya",ogeler:[{tip:"gonderi",kisi:"elif_gezide",t:"Defne’nin komik hâli :D",alt:"124 beğeni · 37 yorum"}]},t:"Saygı",q:"Elif sınıf gezisinde arkadaşı Defne’nin komik bir fotoğrafını çekiyor. Defne’ye sormadan bu fotoğrafı görseldeki gibi sosyal medyada paylaşıyor. Elif’in davranışı doğru mudur? Nedenini yazınız.",h:"Defne’nin <em>izni</em>…",a:"<em>Doğru değildir.</em> Başkasının fotoğrafını <em>izinsiz paylaşmak</em> onun mahremiyetine saygısızlıktır."},
{o:1,d:2,s:"Oyun hesabı açan Emre",g:{tur:"telefon",baslik:"Yeni Hesap Oluştur",ogeler:[{tip:"alan",ad:"Kullanıcı adı"},{tip:"alan",ad:"Ad Soyad"},{tip:"alan",ad:"Ev adresi",uyari:1},{tip:"alan",ad:"Okulun adı",uyari:1},{tip:"alan",ad:"Şifre"},{tip:"buton",t:"Kayıt Ol"}]},t:"Dijital Kimlik",q:"Emre yeni bir oyun hesabı açıyor. Görseldeki kayıt ekranında kullanıcı adı, ev adresi ve okul bilgisi yazabileceği yerler var. Dijital kimliğini korumak için Emre ne yapmalıdır?",h:"Hangi bilgiler <em>özeldir</em>?",a:"Gerçek adını, <em>adresini ve okulunu yazmamalı</em>; <em>takma bir kullanıcı adı</em> ve <em>güçlü bir şifre</em> kullanmalıdır."},
/* BTY.5.1.4 · Yapay zekâ */
{o:2,d:2,s:"Ağlayan Ayşe ve robot süpürge",g:{tur:"cizim",liste:[{ad:"robotsupurge",yazi:"Ayşe ve robot süpürge"}]},t:"Karşılaştırma",q:"Ödevini yapamadığı için ağlayan Ayşe’yi annesi hemen fark ediyor ve ona sarılıyor. Aynı odadaki robot süpürge ise hiçbir şey olmamış gibi çalışmaya devam ediyor. Annede olup yapay zekâda olmayan bu özellik nedir?",h:"Üzülmek, sevinmek, <em>hissetmek</em>…",a:"<em>Duygular</em> (empati). Yapay zekânın duyguları yoktur."},
{o:2,d:3,s:"Tavşanı kedi sanan YZ",g:{tur:"veriseti",egitim:[["kedi",10]],test:"tavsan",cevap:"Bu bir kedi."},t:"Veri",q:"Görseldeki yapay zekâ yalnızca binlerce kedi resmiyle eğitilmiş. Ona bir tavşan resmi gösterildiğinde “Bu bir kedi.” cevabını veriyor. Sizce yapay zekâ neden yanılmış olabilir?",h:"Yapay zekâ <em>gördüğü örneklerden</em> öğrenir…",a:"<em>Hiç tavşan resmi görmediği</em> için. Yapay zekâ <em>öğrendiği verilere bağlıdır</em>; görmediği şeyleri tanımakta zorlanır."},
/* BTY.5.1.5-6 · Bilgisayar sistemleri ve dosyalar */
{o:3,d:1,s:"Bilgisayarın beyni",g:{tur:"cizim",liste:[{ad:"islemci",yazi:"?"}]},t:"Parçalar",q:"Kerem bilgisayarda oyun oynarken oyundaki her hareket için hızlı hesaplamalar yapılıyor. Görseldeki, bu komutları işleyen ve “bilgisayarın beyni” olarak bilinen parça hangisidir?",h:"Kısaca <em>CPU</em> denir…",a:"<em>İşlemci</em> (CPU)"},
{o:3,d:3,s:"Taşınan dosya nerede?",g:{tur:"klasor",ok:"kes–yapıştır",paneller:[{baslik:"Ödevler",ogeler:["tarih.docx",{ad:"fen.docx",vurgu:1,soluk:1},"mat.xlsx"]},{baslik:"Fen",ogeler:["deney.jpg",{ad:"fen.docx",vurgu:1}]}]},t:"İşlemler",q:"Ali, görseldeki gibi “Ödevler” klasöründeki bir dosyayı kes–yapıştır yaparak “Fen” klasörüne taşıdı. Sonra “Ödevler” klasörünü yeniden açtı. Taşıdığı dosya hâlâ “Ödevler” klasöründe durur mu? Nedenini yazınız.",h:"<em>Kes</em> mi, <em>kopyala</em> mı?",a:"<em>Durmaz.</em> Taşımada dosya <em>eski yerinden kalkar</em>, yeni yere gider. (Kopyalasaydı iki klasörde de olurdu.)"},
/* BTY.5.2.1-3 · Görsel düzenleme ve tasarım */
{o:4,d:1,s:"Kareli fotoğraf",g:{tur:"cizim",liste:[{ad:"piksel",yazi:"Fotoğraf yakınlaştırılınca"}]},t:"Kavram",q:"Zeynep tatilde çektiği bir fotoğrafı telefonunda iki parmağıyla sonuna kadar büyütüyor. Görseldeki gibi resmin küçük renkli karelerden oluştuğunu fark ediyor. Dijital bir resmi oluşturan bu küçük karelere ne ad verilir?",h:"Ekran ve fotoğraf boyutu “1920 × 1080 …” diye söylenir…",a:"<em>Piksel</em>"},
{o:4,d:2,s:"Kenarlardaki fazlalık",g:{tur:"pencere",baslik:"Görsel Düzenleme Programı",renk:"#2b8a3e",menu:["Dosya","Düzen","Görüntü","Araçlar"],arac:["Döndür",{t:" ? ",vurgu:1},"Boyut","Parlaklık","Yazı"],govde:"resim",kirp:true,durum:"Resim boyutu: 1920 × 1080 piksel"},t:"Araçlar",q:"Can, okul bahçesinde çektiği fotoğrafı okul dergisine gönderecek ama fotoğrafın iki kenarında istemediği bölümler var. Görseldeki programda “?” ile gösterilen aracı seçiyor ve fotoğrafın yalnızca kesik çizgili bölümünü bırakıyor. Can’ın yaptığı bu işleme ne ad verilir?",h:"Kâğıttaki fazlalığı <em>makasla</em> kesmek gibi…",a:"<em>Kırpma</em>"},
{o:4,d:3,s:"Su tasarrufu afişi",t:"Kurgu",q:"Okulda lavabo musluklarının sık sık açık unutulduğu fark ediliyor. Okul yönetimi Elif’ten öğrencilerin dikkatini çekecek bir afiş tasarlamasını istiyor. Elif tasarıma başlamadan önce nelere karar vermelidir? İki tanesini yazınız.",h:"Afişi <em>kimler</em> görecek? Afişte hangi <em>mesaj</em> olacak?",a:"Afişi kimlerin göreceğine (<em>hedef kitle</em>), vereceği <em>mesaja</em> (ör. “Her damla değerli!”), kullanacağı <em>görsel, renk ve yazı tipine</em> karar vermelidir."},
/* BTY.5.2.4-5 · Kelime işlemci */
{o:5,d:1,s:"Kalınlaşan başlık",g:{tur:"pencere",baslik:"Ödev – Kelime İşlemci",renk:"#1c5fb8",menu:["Dosya","Giriş","Ekle","Düzen"],menuAktif:1,arac:["Calibri","18",{t:"K",vurgu:1},"T","A","Sola","Ortala","Sağa"],govde:"belge",satirlar:[{t:"Geri Dönüşüm",kalin:1,boyut:18,hiza:"orta"},{t:"Kâğıt, cam, plastik ve metal atıklar geri dönüştürülerek yeniden kullanılabilir. Böylece doğal kaynaklarımızı koruruz."}]},t:"Biçimlendirme",q:"Mert, “Geri Dönüşüm” ödevini kelime işlemci programında yazıyor. Başlığın daha dikkat çekici olması için başlığı seçip görselde işaretli “K” düğmesine basıyor. Bu düğme başlığa ne yapmıştır?",h:"Harflerin <em>çizgilerine</em> bak: önceki hâlinden farkı ne?",a:"Başlığı <em>kalın</em> yapmıştır (K: Kalın)."},
{o:5,d:2,s:"Değiştirilemeyen ödev",g:{tur:"klasor",genislik:240,paneller:[{baslik:"Ödevlerim",sutun:3,ogeler:["odev.docx","odev.pdf","resim.jpg"]}]},t:"Kaydetme",q:"Defne ödevini kelime işlemci programında hazırladı. Öğretmenine e-postayla gönderecek ve belgenin her cihazda aynı görünmesini, kolayca değiştirilememesini istiyor. Defne ödevini görseldeki dosya türlerinden hangisiyle kaydetmelidir?",h:"Kitap ve dergilerin internetteki hâli genelde bu türdedir…",a:"<em>PDF</em> (.pdf). Farklı Kaydet ya da “PDF olarak dışa aktar” ile kaydedilir."},
/* BTY.5.2.6-7 · Sunum programları */
{o:6,d:1,s:"Sunumun sayfaları",g:{tur:"pencere",baslik:"Güneş Sistemi – Sunum Programı",renk:"#c2410c",menu:["Dosya","Giriş","Ekle","Tasarım","Geçişler"],arac:["Yeni","Tema","Geçiş","Animasyon","Başlat"],govde:"sunum",slaytlar:["Güneş Sistemi","Gezegenler","Dünya","Mars"],aktif:1,slayt:{baslik:"Gezegenler",maddeler:["8 gezegen vardır","Güneş’in çevresinde dönerler","En büyüğü Jüpiter’dir"],resim:1}},t:"Kavram",q:"Ayşe, fen dersi için “Güneş Sistemi” sunumunu hazırlıyor. Görselde sol tarafta sunumun dört sayfası küçük resimler hâlinde görünüyor. Sunum programında her bir sayfaya ne ad verilir?",h:"Sunum gösterisinde ekrana <em>sırayla</em> gelen sayfalar…",a:"<em>Slayt</em>"},
{o:6,d:2,s:"Kalabalık slayt",g:{tur:"pencere",baslik:"Depremler – Sunum Programı",renk:"#c2410c",govde:"sunum",slaytlar:["Depremler","Neden olur?","Korunma"],aktif:1,slayt:{baslik:"Deprem Neden Olur?",kalabalik:"Yer kabuğu levha adı verilen büyük parçalardan oluşur ve bu levhalar çok yavaş hareket eder. Levhalar birbirine sürtünür, çarpışır ya da birbirinden uzaklaşır. Bu hareketler sırasında biriken enerji aniden açığa çıkar ve yer sarsılır. Bu sarsıntıya deprem denir. Türkiye deprem kuşağında olduğu için depremlere hazırlıklı olmalıyız. Evimizde deprem çantası hazırlamalı, eşyaları sabitlemeli ve toplanma alanını öğrenmeliyiz. Deprem anında çök-kapan-tutun hareketini yapmalıyız."}},t:"Etkili Sunum",q:"Emir’in hazırladığı slayt görseldeki gibi uzun paragraflarla dolu ve yazılar çok küçük. Sunum sırasında arka sıralardaki öğrenciler slaytı okuyamıyor. Emir slaytını daha anlaşılır hâle getirmek için ne yapmalıdır? İki öneri yazınız.",h:"<em>Az</em> yazı, <em>büyük</em> harf…",a:"Uzun paragraf yerine <em>kısa maddeler</em> yazmalı, <em>yazıları büyütmeli</em>, konuya uygun bir <em>görsel</em> eklemeli ya da bilgileri <em>birkaç slayta bölmelidir</em>."},
/* BTY.5.3.1-2 · Bilgisayar ağları */
{o:7,d:1,s:"Evdeki internet kutusu",g:{tur:"agsema",soru:true,cihazlar:[{ad:"Bilgisayar",tur:"pc",bag:"kablo"},{ad:"Telefon",tur:"tel",bag:"wifi"},{ad:"Tablet",tur:"tablet",bag:"wifi"},{ad:"Akıllı TV",tur:"tv",bag:"wifi"}]},t:"Ağ Bileşenleri",q:"Kaan’ın evinde bilgisayar, telefon, tablet ve akıllı TV aynı anda internete bağlanabiliyor. Görselde bu cihazların bağlandığı ve internet bağlantısını eve getiren cihaz “?” ile gösterilmiştir. Bu cihazın adı nedir?",h:"Üzerinde genellikle <em>antenleri</em> ve yanıp sönen ışıkları olan kutu…",a:"<em>Modem</em>"},
{o:7,d:2,s:"Tek yazıcı, 20 bilgisayar",g:{tur:"agsema",internet:false,modem:"Ağ Cihazı",cihazlar:[{ad:"1. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"2. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"3. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"Yazıcı",tur:"yazici",bag:"kablo"}]},t:"Bilgisayar Ağı",q:"Okulun bilişim sınıfında 20 bilgisayar ama yalnızca bir yazıcı var. Öğrenciler hangi bilgisayardan çıktı alırsa alsın, belgeler bu yazıcıdan çıkıyor. Cihazların görseldeki gibi birbirine bağlanarak yazıcıyı ortak kullanmasını sağlayan bu yapıya ne ad verilir?",h:"Cihazlar birbirine <em>bağlanarak</em> kaynak paylaşır…",a:"<em>Bilgisayar ağı</em> (okul içinde kurulduğu için yerel ağ – LAN)."},
{o:7,d:3,s:"Kablolu mu, kablosuz mu?",g:{tur:"agsema",cihazlar:[{ad:"Babasının bilgisayarı",tur:"pc",bag:"kablo"},{ad:"Ayşe’nin telefonu",tur:"tel",bag:"wifi"}]},t:"Bağlanma Yöntemi",q:"Ayşe’nin babası masaüstü bilgisayarını modeme görseldeki gibi kabloyla bağlıyor. Ayşe ise telefonunu kablo kullanmadan internete bağlıyor. Bu iki bağlanma yöntemi arasındaki bir farkı yazınız.",h:"Hangisinde evin içinde <em>dolaşabilirsin</em>? Hangisi daha <em>kesintisiz</em>?",a:"<em>Kablolu (ethernet)</em> bağlantı genellikle daha hızlı ve kesintisizdir. <em>Kablosuz (Wi-Fi)</em> bağlantıda kablo gerekmez, evin içinde dolaşılabilir."},
/* BTY.5.3.3 · İnternette bilgi arama */
{o:8,d:1,s:"Kelebeğin ömrü",g:{tur:"pencere",baslik:"Web Tarayıcı",renk:"#495057",govde:"tarayici",adres:"https://www.google.com",arama:"kelebek ömrü kaç gün"},t:"Arama",q:"Elif, fen ödevi için kelebeklerin ne kadar yaşadığını merak ediyor. Görseldeki gibi bir siteye girip arama kutusuna “kelebek ömrü kaç gün” yazıyor ve binlerce sonuç listeleniyor. Elif’in bilgi bulmak için kullandığı bu tür sitelere ne ad verilir?",h:"Bilgiyi <em>arar</em>, bulduğu sonuçları sıralar…",a:"<em>Arama motoru</em> (Google, Yandex gibi)."},
{o:8,d:2,s:"İki farklı sayı",g:{tur:"pencere",baslik:"Web Tarayıcı",renk:"#495057",govde:"tarayici",adres:"Arama: Türkiye’nin nüfusu",sonuclar:[{adres:"www.tuik.gov.tr",baslik:"Türkiye İstatistik Kurumu – Nüfus",t:"Türkiye İstatistik Kurumunun açıkladığı resmî nüfus sonuçları."},{adres:"bilgi-cennetim.blogspot.com",baslik:"Türkiye’nin Nüfusu Ne Kadar? ŞOK!!!",t:"Bence nüfus 100 milyonu geçti, kesin bilgi!!!"}]},t:"Güvenilir Kaynak",q:"Kerem, sosyal bilgiler ödevi için Türkiye’nin nüfusunu araştırıyor. Görseldeki iki sitede birbirinden farklı sayılar yazıyor. Kerem hangi siteye güvenmelidir? Nedenini yazınız.",h:"Siteyi <em>kim</em> hazırlamış? Adresin sonu ne?",a:"<em>tuik.gov.tr</em>’ye güvenmelidir. Çünkü <em>resmî bir devlet kurumunun</em> sitesidir (.gov.tr); diğeri kaynağı belli olmayan kişisel bir blogdur."},
{o:8,d:2,f:1,s:"İnternet mi, kitap mı?",t:"Fikir Sorusu",q:"Sınıfta proje ödevi için bilgi toplanacak. Bazı öğrenciler internetin daha hızlı olduğunu, bazıları ise kütüphanedeki kitapların daha güvenilir olduğunu söylüyor. Sizce ödev hazırlarken hangisi daha iyi bir kaynaktır? Nedenini yazınız.",h:"İnternet <em>hızlı ve güncel</em>… Kitaplar basılmadan önce <em>kontrol edilir</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.4.1-2 · Bilişim etiği ve güvenlik */
{o:9,d:1,s:"Şifresi 123456",g:{tur:"telefon",baslik:"Oyun Hesabı",ogeler:[{tip:"alan",ad:"Kullanıcı adı",deger:"can_oyuncu"},{tip:"alan",ad:"Şifre",deger:"123456",uyari:1},{tip:"buton",t:"Giriş Yap"}]},t:"Güçlü Şifre",q:"Can, oyun hesabının şifresini kolay hatırlamak için görseldeki gibi “123456” yapmış. Bir gün hesabına başka birinin girdiğini ve oyunlarını sildiğini fark ediyor. Can’ın hesabı neden kolayca ele geçirilmiştir?",h:"Bu şifreyi <em>tahmin</em> etmek ne kadar zor?",a:"Şifresi <em>kısa ve tahmin edilmesi çok kolaydır</em>. Güçlü bir şifre en az 8 karakterli olmalı; <em>büyük-küçük harf, rakam ve sembol</em> içermelidir."},
{o:9,d:2,s:"Kopyala-yapıştır ödev",g:{tur:"pencere",baslik:"Okyanuslar – Kelime İşlemci",renk:"#1c5fb8",govde:"belge",satirlar:[{t:"Okyanuslar",kalin:1,boyut:16,hiza:"orta"},{t:"[Bir internet sitesinden kopyalandı] Okyanuslar Dünya yüzeyinin yaklaşık dörtte üçünü kaplar…",vurgu:1},{t:"Hazırlayan: Selin",italik:1,hiza:"sag"}]},t:"Bilişim Etiği",q:"Selin, ödevindeki bütün yazıları bir internet sitesinden kopyalayıp yapıştırıyor. Ödevini görseldeki gibi kendisi yazmış gibi teslim ediyor ve hiçbir yerde kaynak belirtmiyor. Selin’in bu davranışı bilişim etiğine uygun mudur? Nedenini yazınız.",h:"Yazıyı aslında <em>kim</em> emek vererek yazdı?",a:"<em>Uygun değildir.</em> Başkasının emeğini kendisininmiş gibi kullanmıştır. Bilgiyi kendi cümleleriyle yazmalı ve <em>kaynak göstermelidir</em>."},
{o:9,d:2,s:"Hediye telefon mesajı",g:{tur:"telefon",baslik:"Mesajlar",ogeler:[{tip:"sol",kim:"Bilinmeyen numara",t:"TEBRİKLER! Yeni telefon kazandınız. Hediyenizi almak için hemen tıklayın: hediye-kazan.xyz",renk:"#fff3bf"}]},t:"Güvenlik",q:"Defne’nin telefonuna görseldeki gibi tanımadığı bir numaradan mesaj geliyor. Mesajda yeni bir telefon kazandığı ve hediyesini almak için bağlantıya tıklaması gerektiği yazıyor. Defne bu mesaj karşısında ne yapmalıdır?",h:"Hiç katılmadığın bir yarışmayı <em>kazanabilir</em> misin?",a:"<em>Bağlantıya tıklamamalı</em>, bilgilerini paylaşmamalı ve ailesine haber vermelidir. Bu, bilgi çalmak için gönderilen <em>sahte</em> bir mesajdır."}];
