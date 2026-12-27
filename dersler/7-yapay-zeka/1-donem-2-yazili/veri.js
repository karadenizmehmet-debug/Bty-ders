/* ============================================================
   7. Sınıf Yapay Zekâ · 1. Dönem 2. Yazılı (1. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"7. Sınıf Yapay Zekâ",           // üst çubukta ve PDF başlığında
 sinav:"1. Dönem 2. Yazılı",
 emoji:"🤖",
 baslik:"Yapay Zekâ",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Yapay Zekâ",      // PDF üst bilgisindeki ders adı
 dosya:"YZ7_1D2Y",         // PDF dosya adı ön eki
 sunu:true,                 // resimli konu anlatımı: aynı klasördeki sunu.js
 karsilastirma:["🧠 DOĞAL ZEKÂ","🤖 YAPAY ZEKÂ"] // karşılaştırma kartlarının sol/sağ etiketi
};

/* ---------- ÖĞRENME ÇIKTILARI (1. Dönem 2. Sınav · 1. dönemin tüm öğrenme çıktıları) ---------- */
const OC=["YZU1.1.1","YZU1.1.2","YZU1.1.3","YZU1.2.1","YZU1.2.2","YZU1.2.3"];
const OCN=["Yapay zekâ temel kavramları","Yapay zekâ uygulamaları","Etik, güvenlik ve mahremiyet","Yapay zekâ araçları","Blok tabanlı geliştirme ortamı","Blok tabanlı uygulama bileşenleri"];
const SEN=[1,1,1,1,1,1]; /* Zümre tablosu yok: her çıktıdan 1 soru, toplam 6 */

/* ---------- KISA ÖZET (resimli konu anlatımı sunu.js dosyasında) ---------- */
// [başlık, giriş, kartlar, kazanım no, karşılaştırma etiketleri]
// kart: [emoji, başlık, açıklama, örnek] ya da karşılaştırma: [emoji, başlık, null, null, sol, sağ]
const S=[
["Yapay Zekâ Nedir? 🤖","Yapay zekâ; bilgisayarların insan gibi düşünmesini, öğrenmesini ve karar vermesini sağlayan teknolojidir.",[
["🤖","Yapay Zekâ","İnsan zekâsını taklit eden bilgisayar sistemleridir. Öğrenir, problem çözer, karar verir.","Telefonun yüzünü tanıyıp kilidi açması."],
["📈","Makine Öğrenmesi","Bilgisayarın her şeyin tek tek anlatılmasına gerek kalmadan örneklerden (verilerden) kendi kendine öğrenmesidir.","Sık dinlediğin şarkılara göre yeni şarkı önermesi."],
["🗂️","Veri = Yakıt","Yapay zekânın öğrenmesi için en çok VERİYE ihtiyacı vardır. Ne kadar çok ve doğru veri, o kadar doğru karar.","Binlerce kedi resmi görürse kediyi tanır."],
["🔁","Nasıl öğrenir?","1) Çok sayıda örnek görür. 2) Örneklerdeki benzerlikleri bulur. 3) Yeni bir şey görünce tahmin eder.","Spam e-postaları görüp yenisini tanımak."]],0],
["Doğal Zekâ ve Yapay Zekâ ⚖️","İkisi de öğrenir, problem çözer ve karar verir. Ama aralarında önemli farklar var:",[
["🌱","Kaynağı",null,null,"Doğuştan gelir.","İnsanlar tarafından yapılır."],
["❤️","Duygu",null,null,"Sevinir, üzülür, empati kurar.","Duygusu yoktur, hissetmez."],
["💡","Yaratıcılık",null,null,"Özgün, yepyeni fikirler üretir.","Öğrendiği verilere dayanarak üretir; hayal gücü yoktur."],
["📖","Öğrenme",null,null,"Deneyim ve sezgiyle öğrenir.","Veri ve algoritmalarla öğrenir."],
["⚡","Hız",null,null,"Daha yavaş işlem yapar.","Çok hızlı işlem yapar."],
["😅","Hata",null,null,"Yorulur, dikkati dağılır.","Doğru veriyle az hata yapar."]],0],
["Yapay Zekânın Sınırlılıkları 🚧","Yapay zekâ güçlüdür ama her şeyi yapamaz. İnsanın yerine geçemez, ona yardımcı olur.",[
["🎨","Yaratıcılık","Ürettikleri öğrendiği verilere dayanır; insan gibi hayal gücü ve deneyimi yoktur.","Hiç zürafa görmediyse zürafayı hatalı çizebilir."],
["😶","Duyguları Anlama","Duygu hissetmez, sadece yüz ifadesine veya kelimelere bakarak tahmin eder.","Gülerek ağlayan birini anlayamayabilir."],
["❌","Hata Yapabilir","Eksik ya da yanlış veriyle öğrenirse yanlış sonuç verir.","Köpek resmini kedi sanması."],
["📉","Veriye Bağımlı","Öğrendiği veri kadar akıllıdır.","Hiç zürafa görmediyse zürafayı tanımakta zorlanır."]],0],
["Günlük Hayatta Yapay Zekâ 🏠","Farkında olmasak da yapay zekâyı her gün kullanıyoruz!",[
["🎙️","Sesli Asistanlar","Siri, Google Asistan sesimizi anlar ve cevap verir.","“Yarın hava nasıl?” diye sormak."],
["🎬","Öneri Sistemleri","İzlediklerimize göre yeni içerik önerir.","YouTube’un sana video önermesi."],
["🔓","Yüz Tanıma","Yüzümüzü tanıyıp telefonu açar.","Telefonun yüzle kilit açması."],
["🌐","Çeviri ve Yazım","Dilleri çevirir, yazım hatalarını düzeltir.","Google Çeviri, klavyenin otomatik düzeltmesi."],
["🗺️","Navigasyon","Trafiğe bakıp en kısa yolu bulur.","Harita uygulamasının yol tarifi."],
["🧹","Akıllı Cihazlar","Çevresini algılayıp kendi karar verir.","Engellere çarpmadan dolaşan robot süpürge."]],1],
["Yapay Zekânın Alt Boyutları 🧩","Yapay zekâ, farklı işleri yapan alt teknolojilerden oluşur.",[
["💬","Doğal Dil İşleme","Bilgisayarın insan dilini (Türkçe, İngilizce…) anlamasını ve cevap vermesini sağlar.","Sesli asistanlar, çeviri, sohbet robotları."],
["👁️","Görüntü İşleme","Fotoğraf ve videolardaki nesneleri, yüzleri, yazıları tanır. Görüntüyü piksellere ayırarak inceler.","Sürücüsüz aracın yayayı ve trafik işaretini görmesi."],
["🕸️","Yapay Sinir Ağları","İnsan BEYNİNDEKİ sinir hücrelerinden (nöronlardan) ilham alır. Birbirine bağlı yapay hücrelerle öğrenir.","Beyindeki nöronlar gibi çalışan ağ."],
["📈","Makine Öğrenmesi","Verilerden öğrenip zamanla daha iyi tahmin yapar.","Kullandıkça seni daha iyi tanıyan klavye."]],1],
["Kullanım Alanları (1) 🌍","Yapay zekâ insanlara birçok alanda yardımcı olur.",[
["🏥","Sağlık","Röntgen, MR gibi görüntüleri inceleyip hastalığı erkenden bulmaya yardım eder.","Kanser belirtisini doktordan önce fark etmek."],
["🎓","Eğitim","Öğrencinin eksik konularını bulur, ona özel çalışma önerir.","Akıllı ödev ve soru uygulamaları, konu anlatan sohbet robotları."],
["🌾","Tarım ve Hayvancılık","Bitki hastalıklarını tanır, gerektiği kadar sular, hayvanların sağlığını izler.","Drone ile tarlanın taranması, akıllı sulama."],
["🚗","Ulaşım","Sürücüsüz araçlar, akıllı trafik ışıkları ve navigasyon.","Kendi kendine giden otomobil."]],1],
["Kullanım Alanları (2) 🛡️","Büyük veri ve güvenlik alanında yapay zekâ çok önemli bir görev üstlenir.",[
["📊","Büyük Veri","Milyonlarca kişinin ne izlediğini inceleyip anlam çıkarır.","YouTube’un sana göre video önermesi."],
["📷","Görüntü İşleme ve Güvenlik","Kameralar yüzleri ve şüpheli durumları tanır.","Havalimanında yüz tanıma, plaka okuyan trafik kameraları."],
["🏦","Finans ve Bankacılık","Alışkanlıklarına uymayan şüpheli işlemi fark eder ve durdurur.","Kartınla başka şehirde gece alışveriş yapılınca uyarı."],
["🔐","Siber Güvenlik","Bilgisayar saldırılarını, virüsleri ve sahte e-postaları erkenden yakalar.","Şifrene yabancı biri girmeye çalışınca hesabı kilitlemek."]],1],
["Akıllı Sistemler Nasıl Çalışır? ⚙️","Yapay zekâ uygulamaları çevreden veri alır, bu veriyi işler ve bir sonuç (çıktı) üretir.",[
["📷","Girdi (Algılama)","Kamera, mikrofon ve sensörler çevreden veri toplar.","Robot süpürgenin engel sensörü."],
["🧠","İşleme","Yapay zekâ modeli veriyi inceler, öğrendiklerine göre karar verir.","Fotoğraftaki yüzü tanımak."],
["💡","Çıktı (Eylem)","Karar bir sonuca dönüşür: cevap, uyarı, hareket.","Kapının kilidinin açılması."],
["🌡️","Sensör","Isı, ışık, hareket, ses gibi değişiklikleri algılayan parçadır.","Hareket olunca yanan lamba."],
["🌐","Nesnelerin İnterneti","Eşyalar internete bağlanıp veri paylaşır; yapay zekâ bu verileri kullanır.","Süt bitince haber veren buzdolabı."],
["🗂️","Alt Boyuta Göre Gruplama","Her uygulama bir alt boyutla ilişkilidir.","Plaka okuma → görüntü işleme; çeviri → doğal dil işleme."]],1],
["Etik ve Veri Güvenliği 🔒","Yanlış kullanılan yapay zekâ insanlara zarar verebilir. Kişisel verilerimizi korumalıyız.",[
["🚷","Ayrımcılık","Tek taraflı verilerle öğrenen sistem bazı insanlara haksızlık yapabilir.","İş başvurusunda bazı kişileri hep elemek."],
["📰","Yanlış Bilgi","Gerçek olmayan haber, resim ve video üretilebilir.","Sahte bir haberin hızla yayılması."],
["🎭","Deepfake","Birinin yüzü veya sesiyle sahte video yapılmasıdır.","Bir ünlüye hiç söylemediği sözleri söyletmek."],
["🛡️","Nasıl Korunuruz?","Kişisel bilgi ve fotoğrafını her uygulamaya yükleme, güçlü şifre kullan, izinlere dikkat et. Türkiye’de verilerimizi KVKK korur.","Bilmediğin uygulamaya fotoğrafını verme."]],2],
["Etik İlkeler ve Mahremiyet ⚖️","Yapay zekâ insanlara yarar sağlamalı, kimseye haksızlık yapmamalı ve kişisel verileri korumalıdır.",[
["⚖️","Adalet","Yapay zekâ insanları cinsiyet, yaş, görünüş gibi özelliklerine göre ayırmamalıdır.","Herkese eşit davranan bir başvuru sistemi."],
["🧪","Önyargılı Veri","Tek taraflı verilerle eğitilen sistem haksız kararlar verebilir.","Hep aynı gruptan örnek gören sistem."],
["🔍","Şeffaflık","Yapay zekânın nasıl karar verdiği açıklanabilmeli; yapay zekâyla üretilen içerik belirtilmelidir.","“Bu resim yapay zekâ ile üretilmiştir.”"],
["🙋","Sorumluluk","Yapay zekâ hata yaparsa sorumluluk onu yapan ve kullanan insanlardadır.","Hatalı kararı insanların kontrol etmesi."],
["🔒","Mahremiyet","Kişisel bilgiler ve fotoğraflar izinsiz toplanmamalı, paylaşılmamalıdır.","Uygulamaya gereksiz izin vermemek."]],2],
["Yapay Zekâ Araçları 🧰","Farklı işler için farklı yapay zekâ araçları vardır. Amaca uygun aracı seçeriz.",[
["💬","Sohbet ve Metin","Sorulara cevap verir, metin yazar, özetler.","Bir konuyu basitçe anlatmasını istemek."],
["🎨","Görsel Üretme","Yazıyla tarif edilen resmi çizer.","“Uzayda kitap okuyan kedi” resmi."],
["🌐","Çeviri","Metni ya da konuşmayı başka bir dile çevirir.","İngilizce şarkı sözünü Türkçeye çevirmek."],
["🎙️","Sesten Yazıya","Konuşmayı yazıya döker ya da yazıyı seslendirir.","Röportaj kaydını yazıya çevirmek."],
["🎯","Amaca Uygun Seçim","Önce ne yapmak istediğimize karar verir, ona uygun aracı seçeriz.","Resim için görsel üretme aracı."],
["📏","Değerlendirme","Araç doğru mu, hızlı mı, güvenli mi, yaşıma uygun mu?","Çeviriyi kontrol etmek."]],3],
["Araçları Doğru Kullanmak ✅","Yapay zekâ araçları güçlü yardımcılardır; ama sorumluluk bizdedir.",[
["✍️","Açık İstem (Komut)","Ne istediğimizi açık ve ayrıntılı yazarsak daha iyi sonuç alırız.","“7. sınıf için 3 maddelik özet yaz.”"],
["🔎","Kontrol Et","Yapay zekâ hata yapabilir; cevabı güvenilir kaynaklardan doğrularız.","Tarih bilgisini kitaptan kontrol etmek."],
["🚫","Kişisel Bilgi Yok","Adres, telefon, şifre ve fotoğraf gibi bilgileri araçlara yazmayız.","Ad-soyad yerine takma ad kullanmak."],
["🏷️","Dürüstlük","Yapay zekâ ile ürettiğimizi belirtir, başkasının emeğini kendimize mal etmeyiz.","Ödevde “YZ’den yardım alındı” yazmak."],
["📜","Kullanım Koşulları","Birçok aracın yaş sınırı vardır; aile ve öğretmen gözetiminde kullanılır.","Kayıt olmadan önce koşulları okumak."]],3],
["Blok Tabanlı Geliştirme Ortamları 🧩","Kod yazmak yerine renkli blokları sürükleyip birleştirerek yapay zekâ uygulamaları geliştirebiliriz.",[
["🧱","Blok Tabanlı Programlama","Komutlar yap-boz parçası gibi bloklardır; bloklar birbirine eklenerek program yapılır.","Scratch, mBlock."],
["🤖","Yapay Zekâ Ortamları","Yapay zekâ blokları ya da model eğitme bölümü olan ortamlar vardır.","mBlock, PictoBlox, Machine Learning for Kids."],
["🌐","Çevrim İçi ya da Kurulu","Bazı ortamlar tarayıcıda çalışır, bazıları bilgisayara kurulur.","mBlock’u web sitesinden açmak."],
["🧩","Uzantı Ekleme","Yapay zekâ blokları çoğu zaman uzantılar (eklentiler) bölümünden eklenir.","Bilişsel Hizmetler, Makine Öğrenmesi uzantısı."],
["📷","İzinler","Kamera ve mikrofon kullanan uygulamalar için izin verilir.","Tarayıcıda “Kameraya izin ver”."],
["💾","Kaydetme","Proje bilgisayara ya da hesaba kaydedilir.","proje.mblock dosyası."]],4],
["Arayüzü Tanıyalım 🖥️","Blok tabanlı ortamlar benzer bölümlerden oluşur.",[
["🎭","Sahne","Programın sonucunun görüldüğü alandır.","Kuklanın konuştuğu ekran."],
["🐱","Kukla (Karakter)","Sahnede hareket eden, konuşan nesnedir.","Panda kuklası."],
["🎨","Blok Kategorileri","Bloklar renklerine göre gruplanır: Olaylar, Hareket, Görünüm, Kontrol, Algılama…","Turuncu Kontrol, sarı Olaylar blokları."],
["📝","Kod Alanı","Blokların sürüklenip birleştirildiği alandır.","Blokları alt alta eklemek."],
["🟢","Başlat ve Durdur","Yeşil bayrak programı başlatır, kırmızı düğme durdurur.","Yeşil bayrağa tıklamak."]],4],
["Uygulama Bileşenleri 🔧","Bir yapay zekâ uygulaması girdi, işlem ve çıktı bloklarıyla oluşturulur.",[
["⚡","Olay Blokları","Programın ne zaman başlayacağını belirler.","“Yeşil bayrağa tıklanınca”"],
["🔀","Kontrol Blokları","Koşullara göre karar verir, işleri tekrarlar.","“Eğer … ise”, “Sürekli tekrarla”"],
["👁️","Yapay Zekâ Blokları","Görüntü, yüz, yazı ya da ses tanır.","“Kameradaki yüz ifadesini tanı”"],
["📦","Değişken","Bir bilgiyi saklayan kutudur; değeri değişebilir.","Puan değişkeni."],
["➡️","Girdi – İşlem – Çıktı","Kameradan görüntü alınır (girdi), model tanır (işlem), kukla konuşur (çıktı).","El sallayınca “Merhaba!” diyen kukla."]],5],
["Model ile Uygulama Geliştirme 🧠","Kendi modelimizi eğitip blok tabanlı ortamda kullanabiliriz.",[
["🏷️","Sınıflar (Etiketler)","Modelin ayıracağı gruplar belirlenir.","“Maske var” ve “Maske yok”."],
["📸","Örnek Ekle","Her sınıfa çok sayıda ve çeşitli örnek eklenir.","Her sınıf için 30 farklı fotoğraf."],
["🏋️","Eğit","Model örneklerden öğrenir.","“Modeli Eğit” düğmesi."],
["🧪","Test Et","Model, daha önce görmediği örneklerle denenir.","Kameraya yeni bir fotoğraf göstermek."],
["🧩","Bloklarla Kullan","Modelin sonucu bloklarda kullanılır.","“Eğer sonuç = Maske yok ise uyar”."],
["📊","Değerlendir","Doğru mu çalışıyor? Hangi durumlarda yanılıyor? Nasıl iyileştirilir?","Daha çok örnek ekleyip yeniden eğitmek."]],5]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Akıllı Sistem","Çevreden veri alıp karar veren ve buna göre çalışan sistem.","Robot süpürge."],
["Algoritma","Bir işi yapmak için sırayla izlenen adımlar.","Kek tarifi de bir algoritmadır."],
["Alt Boyut","Yapay zekânın farklı işler yapan bölümleri, dalları.","Görüntü işleme bir alt boyuttur."],
["Ayrımcılık","Bazı insanlara haksız ve eşit olmayan davranmak.","Sistemin hep aynı kişileri elemesi."],
["Blok Tabanlı Programlama","Komut bloklarını birleştirerek program yapma.","Scratch, mBlock."],
["Büyük Veri","Çok fazla ve sürekli büyüyen bilgi yığını.","YouTube’da her gün izlenen milyonlarca video."],
["Çıktı","Uygulamanın ürettiği sonuç.","Kuklanın “Merhaba!” demesi."],
["Deepfake","Birinin yüzü veya sesiyle yapılan sahte video ya da ses.","Bir ünlüye söylemediği sözleri söyletmek."],
["Değişken","Bir bilgiyi saklayan, değeri değişebilen kutu.","Puan değişkeni."],
["Doğal Dil İşleme","Bilgisayarın insan dilini anlamasını ve cevap vermesini sağlar.","Sesli asistanlar, çeviri uygulamaları."],
["Doğal Zekâ","İnsanın doğuştan sahip olduğu düşünme ve öğrenme yeteneği.","Yeni bir oyunu kendi kendine öğrenmek."],
["Etik","Doğru ve yanlış davranışları belirleyen kurallar.","İzin almadan fotoğraf paylaşmamak."],
["Etik İhlal","Bu doğru davranış kurallarına uymamak.","Sahte haber yaymak."],
["Girdi","Uygulamaya verilen ya da algılanan veri.","Kameradan alınan görüntü."],
["Görsel Üretme Aracı","Yazıyla tarif edilen resmi çizen yapay zekâ aracı.","“Uzayda kedi çiz.”"],
["Görüntü İşleme","Bilgisayarın fotoğraf ve videolardaki nesneleri tanıması.","Telefonun yüzle kilit açması."],
["İstem (Komut)","Yapay zekâ aracına ne istediğimizi anlatan yazı.","“3 maddelik özet yaz.”"],
["Kişisel Veri","Bir kişiyi tanıtan bilgiler.","Ad-soyad, adres, telefon, fotoğraf."],
["Kukla","Sahnede hareket eden, konuşan karakter.","Panda kuklası."],
["KVKK","Kişisel Verilerin Korunması Kanunu. Türkiye’de bilgilerimizi korur.","Okul, izin almadan bilgini paylaşamaz."],
["Mahremiyet","Kişinin özel bilgilerinin ve hayatının korunması.","Fotoğrafının izinsiz paylaşılmaması."],
["Makine Öğrenmesi","Bilgisayarın örneklerden (verilerden) kendi kendine öğrenmesi.","Sevdiğin şarkılara göre şarkı önerisi."],
["Model","Yapay zekânın örneklerden öğrenerek oluşturduğu yapı.","Maske takılıp takılmadığını tanıyan model."],
["Nesnelerin İnterneti","Eşyaların internete bağlanıp veri paylaşması.","Akıllı buzdolabı."],
["Nöron","Beyindeki sinir hücresi. Bilgiyi taşır.","Yapay sinir ağları nöronları taklit eder."],
["Olay Bloğu","Programın ne zaman başlayacağını belirleyen blok.","“Yeşil bayrağa tıklanınca”"],
["Otonom","Kendi kendine çalışan, insan yönetmeden hareket eden.","Sürücüsüz otomobil."],
["Önyargılı Veri","Tek taraflı, her grubu eşit göstermeyen veri.","Hep aynı kişilerden oluşan örnekler."],
["Sahne","Programın sonucunun görüldüğü alan.","Kuklanın durduğu ekran."],
["Sensör","Isı, ışık, hareket gibi değişiklikleri algılayan parça.","Hareketle yanan lamba."],
["Sesli Asistan","Sesimizi anlayıp bize cevap veren uygulama.","Siri, Google Asistan."],
["Sınıf (Etiket)","Modelin ayırdığı gruplardan her biri.","“Maske var”, “Maske yok”."],
["Siber Güvenlik","Bilgisayarları ve hesapları saldırılara karşı korumak.","Virüs programı, güçlü şifre."],
["Şeffaflık","Yapay zekânın nasıl karar verdiğinin ve YZ ürünü olduğunun açıkça belirtilmesi.","“YZ ile üretildi” notu."],
["Uzantı","Ortama yeni bloklar ekleyen eklenti.","Bilişsel Hizmetler uzantısı."],
["Veri","Bilgisayarın kullandığı bilgiler: yazı, sayı, resim, ses.","Binlerce kedi fotoğrafı."],
["Veri İhlali","Bilgilerimizin izinsiz alınması veya paylaşılması.","Şifrelerin çalınması."],
["Yapay Sinir Ağları","İnsan beynindeki sinir hücrelerini taklit eden yapay zekâ.","Birbirine bağlı yapay hücrelerle öğrenme."],
["Yapay Zekâ","Bilgisayarın insan gibi düşünmesini, öğrenmesini, karar vermesini sağlayan teknoloji.","Robot süpürge, sohbet robotu."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta (zor soru yok), f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* YZU1.1.1 · Yapay zekâ temel kavramları */
{o:0,d:1,s:"Şarkı önerisi ve öğrenme",g:{tur:"telefon",baslik:"Müzik",renk:"#7048e8",ogeler:[{tip:"not",t:"Sana özel öneriler (dinlediklerine göre)"},{tip:"video",t:"Benzer şarkı 1",renk:"#9775fa"},{tip:"video",t:"Benzer şarkı 2",renk:"#9775fa"},{tip:"video",t:"Benzer şarkı 3",renk:"#9775fa"}]},t:"Kavram",q:"Zeynep her akşam müzik uygulamasında en sevdiği şarkıcının şarkılarını dinliyor. Bir hafta sonra uygulama, Zeynep’e daha önce hiç dinlemediği ama çok beğendiği, görseldeki gibi benzer şarkılar önermeye başlıyor. Bilgisayarın örneklerden bu şekilde öğrenmesine ne ad verilir?",h:"Bilgisayar <em>verilerden</em> kendi kendine ne yapıyor?",a:"<em>Makine Öğrenmesi</em>"},
{o:0,d:2,s:"Kedileri tanıyan yapay zekâ",g:{tur:"veriseti",egitim:[["soru",5]],test:"kedi",testYazi:"Fotoğraf",cevap:"Bu ne? Henüz bilmiyorum…"},t:"Kavram",q:"Bir şirket, fotoğraflardaki kedileri tanıyan bir yapay zekâ yapmak istiyor. Ancak bu yapay zekâ henüz kedinin neye benzediğini bilmiyor. Ona kedileri tanımayı öğretmek için en çok neye ihtiyaç vardır? Nedenini yazınız.",h:"Yapay zekâ <em>örnek görerek</em> öğrenir…",a:"Çok sayıda kedi fotoğrafına, yani <em>veriye</em> ihtiyaç vardır. Çünkü yapay zekâ ne kadar çok örnek görürse kediyi o kadar doğru tanır."},
{o:0,d:2,f:1,s:"YZ öğretmenin yerini alır mı?",t:"Fikir Sorusu",q:"Yapay zekâ artık soruları cevaplayabiliyor, konu anlatabiliyor ve ödevleri kontrol edebiliyor. Sizce yapay zekâ ileride öğretmenin yerini alabilir mi? Nedenini yazınız.",h:"Öğretmen <em>üzüldüğünü</em> anlar, seni <em>cesaretlendirir</em>… Yapay zekâ ise çok <em>hızlıdır</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.1.2 · Yapay zekâ uygulamaları */
{o:1,d:1,s:"Sesli asistan nasıl anlar?",g:{tur:"telefon",baslik:"Sesli Asistan",ogeler:[{tip:"sag",t:"Yarın yağmur yağacak mı?"},{tip:"sol",t:"Evet, yarın yağmur bekleniyor. Şemsiyeni almayı unutma!"}]},t:"Alt Boyut",q:"Elif okula gitmeden önce telefonuna “Yarın yağmur yağacak mı?” diye soruyor. Telefon hemen “Evet, yarın yağmur bekleniyor. Şemsiyeni almayı unutma!” diye cevap veriyor. Telefonun, Elif’in cümlesinin ne anlama geldiğini çözmesini sağlayan yapay zekâ teknolojisi hangisidir?",h:"İnsanın konuştuğu <em>dil</em> ile ilgili…",a:"<em>Doğal Dil İşleme</em>"},
{o:1,d:2,s:"Röntgen ve doktor",g:{tur:"cizim",liste:[{ad:"rontgen",yazi:"Can’ın röntgeni"}]},t:"Sağlık",q:"Futbol oynarken düşen Can’ın bileği şişiyor ve hastanede röntgeni çekiliyor. O gün doktorun incelemesi gereken yüzlerce röntgen filmi var. Yapay zekâ bu doktora nasıl yardımcı olabilir?",h:"Hızlıca <em>inceler</em>, hastalığı erkenden…",a:"Röntgenleri hızlıca inceleyip <em>kırık gibi sorunları erkenden bulmasına (teşhis)</em> yardım eder."},
{o:1,d:2,f:1,s:"Şoförsüz otobüse biner misin?",t:"Fikir Sorusu",q:"Bir şehirde şoförü olmayan, yapay zekâ ile giden otobüsler çalışmaya başlıyor. Belediye, bu otobüslerin yorulmadığını ve trafik kurallarına uyduğunu söylüyor. Bazı yolcular ise otobüsün ani bir durumda ne yapacağından emin değil. Siz bu otobüse biner miydiniz? Nedenini yazınız.",h:"<em>Yorulmaz</em>, dikkati dağılmaz… Beklenmedik bir durumda <em>karar vermek</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.1.3 · Etik, güvenlik ve mahremiyet */
{o:2,d:1,s:"Şifresini paylaşan arkadaş",g:{tur:"telefon",baslik:"7/A Sınıf Grubu · 30 kişi",renk:"#2b8a3e",ogeler:[{tip:"sol",kim:"Selin",t:"Oyun hesabıma giremiyorum, biri yardım etsin! Kullanıcı adım: selin_7a şifrem: Selin2014",renk:"#e6fcf5"}]},t:"Veri Güvenliği",q:"Arkadaşınız Selin, oyun hesabına giremeyince yardım istemek için şifresini görseldeki gibi sınıfın mesaj grubuna yazıyor. Grupta 30 kişi var. Veri güvenliğini düşünerek Selin’e ne söylersiniz?",h:"Şifre <em>kimseyle</em>…",a:"“Şifreni <em>kimseyle paylaşma</em>, hemen değiştir. Yoksa hesabın <em>çalınabilir</em>.” derim."},
{o:2,d:2,s:"Sahte fotoğraf paylaşımı",g:{tur:"telefon",baslik:"Sosyal Medya",ogeler:[{tip:"gonderi",kisi:"sehir_haber_x",resim:"sel",t:"Şehrimizi sel bastı! Herkes evinden çıkmasın!!!",alt:"12.400 paylaşım"}]},t:"Etik",q:"Bir kişi yapay zekâ ile hiç yaşanmamış bir sel felaketinin fotoğrafını hazırlıyor ve “Şehrimizi sel bastı!” diye görseldeki gibi internette paylaşıyor. Fotoğraf kısa sürede binlerce kişiye ulaşıyor ve insanlar korkuya kapılıyor. Bu hangi etik ihlale örnektir?",h:"Doğru olmayan <em>bilgi</em>…",a:"<em>Yanlış bilgi yayma</em>"},
{o:2,d:2,f:1,s:"Okul girişinde yüz tanıma",t:"Fikir Sorusu",q:"Bir okul, girişe öğrencileri yüzünden tanıyan kameralar kurmayı düşünüyor. Böylece yoklama kendiliğinden alınacak ve yabancılar okula giremeyecek. Bazı öğrenciler ise yüz görüntülerinin kaydedilmesini istemiyor. Sizce okula bu kameralar kurulmalı mı? Nedenini yazınız.",h:"Okulun <em>güvenliği</em>… Yüz görüntüsünün <em>gizliliği</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.2.1 · Yapay zekâ araçları */
{o:3,d:1,s:"Yazıyla çizilen resim",g:{tur:"telefon",baslik:"Görsel Oluşturucu",renk:"#7048e8",ogeler:[{tip:"sag",t:"Uzayda kitap okuyan sevimli bir kedi çiz."},{tip:"not",t:"Resim hazırlanıyor… Hazır!"},{tip:"buton",t:"Resmi indir",renk:"#7048e8"}]},t:"Araç Türü",q:"Zeynep sınıf panosu için bir resme ihtiyaç duyuyor. Görseldeki uygulamaya “Uzayda kitap okuyan sevimli bir kedi çiz.” yazıyor ve uygulama birkaç saniye içinde resmi hazırlıyor. Zeynep hangi tür yapay zekâ aracını kullanmıştır?",h:"Yazıyı <em>resme</em> dönüştürüyor…",a:"<em>Görsel (resim) üreten</em> yapay zekâ aracı."},
{o:3,d:2,s:"Yanlış doğum yılı",g:{tur:"telefon",baslik:"Sohbet Robotu",renk:"#7048e8",ogeler:[{tip:"sag",t:"Fatih Sultan Mehmet hangi yıl doğdu?"},{tip:"sol",kim:"Yapay Zekâ",t:"Fatih Sultan Mehmet 1462 yılında doğmuştur."}]},t:"Değerlendirme",q:"Kaan tarih ödevi için görseldeki gibi bir sohbet robotuna soru soruyor ve cevabı ödevine yazıyor. Öğretmeni, Fatih Sultan Mehmet’in 1432’de doğduğunu, cevabın yanlış olduğunu söylüyor. Kaan bundan sonra yapay zekâ araçlarını kullanırken ne yapmalıdır?",h:"Yapay zekâ da <em>yanılabilir</em>…",a:"Aldığı cevapları <em>güvenilir kaynaklardan</em> (ders kitabı, resmî siteler) <em>kontrol etmelidir</em>; çünkü yapay zekâ hata yapabilir."},
{o:3,d:2,f:1,s:"YZ resmi yarışmada",t:"Fikir Sorusu",q:"Okulda bir resim yarışması düzenleniyor. Bir öğrenci, yapay zekâ aracıyla ürettiği bir resimle yarışmaya katılmak istiyor. Sizce yapay zekâ ile üretilen resimler resim yarışmalarına katılabilmeli mi? Nedenini yazınız.",h:"Resmi <em>kim</em> çizdi? Fikir kimin?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.2.2 · Blok tabanlı geliştirme ortamı */
{o:4,d:1,s:"Sürükle-bırak bloklar",g:{tur:"pencere",baslik:"Blok Tabanlı Kodlama Ortamı",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffbf00"],["Hareket","#4c97ff"],["Görünüm","#9966ff"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffbf00",olay:1},{t:"10 adım git",renk:"#4c97ff"},{t:"Merhaba! de",renk:"#9966ff"}]},t:"Ortam",q:"Bilişim dersinde öğrenciler hiç kod yazmadan, görseldeki gibi renkli blokları sürükleyip yap-boz gibi birleştirerek program yapıyor. Bu şekilde program geliştirilen ortamlara ne ad verilir?",h:"Komutlar <em>yap-boz parçası</em> gibi…",a:"<em>Blok tabanlı</em> programlama (geliştirme) ortamı. (Scratch, mBlock gibi)"},
{o:4,d:2,s:"Görünmeyen yapay zekâ blokları",g:{tur:"pencere",baslik:"mBlock",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Olaylar","#ffbf00"],["Kontrol","#ffab19"],["+  ?","#adb5bd"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffbf00",olay:1}]},t:"Ortamı Hazırlama",q:"Mert, mBlock ortamında yüz ifadesini tanıyan bir uygulama yapmak istiyor. Ancak blok kategorilerinde görseldeki gibi yapay zekâ bloklarını bulamıyor. Mert bu blokları ortama nasıl eklemelidir?",h:"Kategorilerin en altındaki <em>+</em> işaretli bölüm…",a:"<em>Uzantılar (eklentiler)</em> bölümünden yapay zekâ uzantısını (ör. Bilişsel Hizmetler) <em>ekleyerek</em>."},
{o:4,d:2,f:1,s:"Blok mu, yazılı kod mu?",t:"Fikir Sorusu",q:"Ece, yapay zekâ uygulamasını hazır blokları birleştirerek yapıyor. Ağabeyi ise aynı uygulamayı kodları klavyeyle yazarak geliştiriyor. Ağabeyi, kod yazmanın daha zor olduğunu ama daha çok seçenek sunduğunu söylüyor. Siz yeni bir uygulama yaparken hangisini seçerdiniz? Nedenini yazınız.",h:"<em>Kolay</em> ve hızlı başlamak… Daha çok <em>seçenek</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.2.3 · Blok tabanlı uygulama bileşenleri */
{o:5,d:1,s:"Programı başlatan blok",g:{tur:"pencere",baslik:"Maske Kontrol Uygulaması",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffbf00"],["Kontrol","#ffab19"],["Görünüm","#9966ff"],["Yapay Zekâ","#0fbd8c"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffbf00",olay:1,vurgu:1},{t:"sürekli tekrarla",renk:"#ffab19"},{t:"eğer tanınan sonuç = Maske yok ise",renk:"#ffab19",girinti:1},{t:"Lütfen maske takın! de",renk:"#9966ff",girinti:2}]},t:"Bileşenler",q:"Görseldeki maske kontrol uygulamasında programın ne zaman çalışmaya başlayacağını belirleyen blok işaretlenmiştir. Bu blok hangi blok türündendir?",h:"Bir şey <em>olunca</em> programı başlatır…",a:"<em>Olay</em> bloğudur (“yeşil bayrağa tıklanınca”)."},
{o:5,d:2,s:"Elmayı tanıyan kukla",g:{tur:"pencere",baslik:"Meyve Tanıma Uygulaması",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffbf00"],["Kontrol","#ffab19"],["Görünüm","#9966ff"],["Yapay Zekâ","#0fbd8c"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffbf00",olay:1},{t:"sürekli tekrarla",renk:"#ffab19"},{t:"eğer kameradaki meyve = elma ise",renk:"#ffab19",girinti:1},{t:"Bu bir elma! de",renk:"#9966ff",girinti:2}]},t:"Girdi – Çıktı",q:"Deniz, kameraya gösterilen meyveyi tanıyan bir uygulamayı görseldeki bloklarla yaptı. Kameraya elma gösterince sahnedeki kukla “Bu bir elma!” diyor. Bu uygulamada kuklanın konuşması girdi midir, çıktı mıdır? Nedenini yazınız.",h:"Uygulamaya <em>verilen</em> mi, uygulamanın <em>ürettiği</em> mi?",a:"<em>Çıktıdır.</em> Çünkü uygulamanın <em>ürettiği sonuçtur</em>. (Kameradan alınan elma görüntüsü ise girdidir.)"},
{o:5,d:2,f:1,s:"Sınıfça hangi uygulama?",t:"Fikir Sorusu",q:"Sınıfınız blok tabanlı ortamda bir yapay zekâ uygulaması geliştirecek. Birinci fikir, kameraya gösterilen çöpün hangi geri dönüşüm kutusuna atılacağını söyleyen bir uygulama. İkinci fikir, sınıfta gürültü artınca uyarı veren bir uygulama. Siz hangisini geliştirmek isterdiniz? Nedenini yazınız.",h:"Hangisi daha çok <em>işe yarar</em>? Hangisi için <em>örnek toplamak</em> daha kolay?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"}];
