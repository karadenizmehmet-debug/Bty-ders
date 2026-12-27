/* ============================================================
   BTY 6. Sınıf · 1. Dönem 2. Yazılı (Konya zümresi · Senaryo 1)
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
 dosya:"BTY6_1D2Y",        // PDF dosya adı ön eki
 sunu:true                 // resimli konu anlatımı: aynı klasördeki sunu.js
};

/* ---------- ÖĞRENME ÇIKTILARI (1. Dönem 2. Sınav · Konu Soru Dağılım Tablosu, okul geneli Senaryo 1) ---------- */
const OC=["BTY.6.2.4","BTY.6.3.1","BTY.6.4.1","BTY.6.4.2","BTY.6.4.3","BTY.6.4.4","BTY.6.5.1"];
const OCN=["Tablolamayla bulgulara ulaşma","İnternette amaca uygun çalışma","Bilişim etiği ve güvenlik önlemleri","Telif hakkı","Siber ortamda güvenlik","Yazılım lisans türleri","Yapay zekâ girdileri"];
const SEN=[1,1,1,1,1,1,1]; /* Senaryo 1 soru sayıları, toplam 7 */

/* ---------- KISA ÖZET (resimli konu anlatımı sunu.js dosyasında) ---------- */
// [başlık, giriş, kartlar, kazanım no, karşılaştırma etiketleri]
// kart: [emoji, başlık, açıklama, örnek] ya da karşılaştırma: [emoji, başlık, null, null, sol, sağ]
const S=[
["Formüller ve Fonksiyonlar 🧮","Tablolama programları hesaplamaları bizim yerimize yapar. Her formül eşittir (=) işaretiyle başlar.",[
["➕","Dört İşlem","Toplama +, çıkarma −, çarpma *, bölme / işaretleriyle yapılır.","=B2+C2 &nbsp;·&nbsp; =B2*3"],
["Σ","TOPLA","Seçilen hücrelerdeki sayıların toplamını bulur.","=TOPLA(B2:B8) haftalık harçlığın toplamı"],
["➗","ORTALAMA","Seçilen sayıların ortalamasını bulur.","=ORTALAMA(C2:C5) sınav notlarının ortalaması"],
["🔝","MAK ve MİN","MAK en büyük, MİN en küçük değeri bulur.","=MAK(D2:D30) sınıftaki en uzun boy"],
["📐","Hücre Aralığı","İki nokta (:) arasındaki tüm hücreleri gösterir.","B2:B8 → B2’den B8’e kadar olan 7 hücre"],
["🔄","Otomatik Güncelleme","Formüldeki bir sayı değişince sonuç kendiliğinden yeniden hesaplanır.","Bir not düzeltilince ortalama hemen değişir."]],0],
["Bulgulara Ulaşma 🔍","Tablodaki verileri sıralayarak, hesaplayarak ve grafiğe dönüştürerek sonuçlar (bulgular) çıkarırız.",[
["📊","Sütun Grafiği","Değerleri karşılaştırmak için kullanılır. En uzun sütun en büyük değeri gösterir.","Hangi meyvenin daha çok oy aldığını görmek."],
["📈","Çizgi Grafiği","Bir değerin zamanla nasıl değiştiğini gösterir.","Bir hafta boyunca hava sıcaklığının değişimi."],
["🥧","Pasta Grafiği","Bütünün parçalarını ve oranlarını gösterir.","Harçlığın ne kadarının kitaba ayrıldığı."],
["🔃","Sıralayarak Bulmak","Büyükten küçüğe sıralayınca en çok ve en az olan hemen görünür.","Kantinde en çok satılan ürünü bulmak."],
["🔎","Filtreleme","Yalnızca istediğimiz şarta uyan satırları gösterir.","Sadece 6/A sınıfındaki öğrencileri görmek."],
["💡","Yorumlama","Grafik ve sonuçlara bakarak “en çok, en az, arttı, azaldı” gibi çıkarımlar yaparız.","“Öğrenciler en çok cuma günü kitap okumuş.”"]],0],
["İnternette İleri Düzey Arama 🔎","Arama motorlarında özel işaretler ve araçlar kullanarak daha doğru sonuçlara ulaşırız.",[
["❝","Tırnak İşareti","Tırnak içindeki kelimeler yan yana ve aynen aranır.","\"Yunus Emre şiirleri\""],
["➖","Eksi İşareti","Kelimenin önüne konan eksi, o kelimenin geçtiği sonuçları çıkarır.","jaguar -araba"],
["🌐","site:","Yalnızca belirli bir sitede arama yapar.","ortak sınav site:meb.gov.tr"],
["📄","filetype:","Yalnızca belirli türdeki dosyaları arar.","güneş sistemi filetype:pdf"],
["🗓️","Arama Araçları","Sonuçlar tarihe, görsellere, videolara ya da haberlere göre süzülür.","Son bir haftanın haberleri."],
["📷","Yeni Arama Yolları","Fotoğrafla (görsel arama) ya da konuşarak (sesli arama) arama yapılabilir.","Çiçeğin fotoğrafını çekip adını bulmak."]],1],
["Bulduğumuz Bilgi Güvenilir mi? 🧐","Arama sonuçlarında çıkan her bilgi doğru değildir. Kullanmadan önce kaynağı inceleriz.",[
["🏛️","Site Kimin?","Resmî kurum ve üniversite siteleri genellikle daha güvenilirdir.",".gov.tr ve .edu.tr uzantılı siteler."],
["📅","Ne Zaman Yazılmış?","Eski bilgiler bugün geçerli olmayabilir; tarihe bakılır.","5 yıl önceki sınav takvimini kullanmamak."],
["⚖️","Karşılaştır","Aynı bilgi en az iki farklı kaynakta kontrol edilir.","İki sitede farklı sayı varsa resmî kaynağa bakmak."],
["📚","Kaynağını Yaz","Ödevde kullanılan sitenin adı ve adresi yazılır.","Ödevin sonuna adresi eklemek."]],1],
["Bilişim Etiği ve Siber Suçlar ⚖️","Bilişim etiğine uymamak başkalarına zarar verir; bazı davranışlar ise suçtur.",[
["🕵️","İzinsiz Erişim","Başkasının hesabına ya da bilgisayarına izinsiz girmek suçtur.","Arkadaşının şifresiyle hesabına girmek."],
["🎭","Kimlik Hırsızlığı","Başkasının bilgilerini kullanıp onun adına hareket etmektir.","Birinin adına sahte hesap açmak."],
["🎣","Dolandırıcılık","Sahte mesaj ve sitelerle şifre, para ya da bilgi çalmaktır.","“Hesabın kapanacak, bilgilerini gir!” mesajı."],
["😠","Siber Zorbalık","İnternette birini sürekli kırmak, tehdit etmek ya da dışlamaktır.","Birinin fotoğrafıyla alay eden paylaşım."],
["💿","Korsanlık","Program, film, müzik ve oyunları izinsiz kopyalayıp dağıtmaktır.","Ücretli oyunu kırıp paylaşmak."],
["🚨","Ne Yapmalı?","Kanıtı sakla, kişiyi engelle ve bildir; güvendiğin bir yetişkine anlat.","BTK İhbar Merkezi’ne bildirmek."]],2],
["Etik Kurallara Uygun Önlemler 🤝","Bilişim etiğine uymak hem başkalarını hem bizi korur. Bu önlemler günlük alışkanlığımız olmalıdır.",[
["🚪","Oturumu Kapat","Ortak bilgisayarda işimiz bitince hesabımızdan çıkış yaparız.","Bilişim dersinin sonunda e-postadan çıkmak."],
["🤫","Şifreni Paylaşma","Şifre en yakın arkadaşa bile söylenmez; başkasının şifresi de öğrenilmeye çalışılmaz.","“Şifreni ver, oyununa bakayım.” isteğini reddetmek."],
["📸","İzin İste","Başkasının fotoğrafı, videosu ve mesajı izinsiz paylaşılmaz.","Sınıf fotoğrafını paylaşmadan önce sormak."],
["👁️","Gizlilik Ayarları","Paylaşımlarımızı kimlerin görebileceğini seçeriz.","Hesabı yalnızca arkadaşlara açık yapmak."],
["🎣","Şüpheli Mesaj","Şifre isteyen, acele ettiren mesajlara cevap verilmez; bağlantıya tıklanmaz.","“Hesabın kapanacak!” mesajını silmek ve bildirmek."],
["💬","Saygılı Dil","İnternette de yüz yüze olduğu gibi kibar konuşulur.","Yorumda kimseyle alay etmemek."]],2],
["Telif Hakkı ©️","Telif hakkı; bir eseri ortaya koyan kişinin, eseri üzerindeki haklarıdır.",[
["🎨","Eser","Kitap, resim, fotoğraf, müzik, film, yazılım gibi emekle üretilen ürünlerdir.","Defne’nin çizdiği resim bir eserdir."],
["🔒","Eser Sahibinin Hakkı","Eser, sahibinin izni olmadan kopyalanamaz, değiştirilemez ve satılamaz.","Bir şarkıyı izinsiz videoda kullanmamak."],
["📚","Kaynak Göstermek","Bir eserden alıntı yapıldığında eserin ve sahibinin adı yazılır.","Ödevde kitap adını ve yazarını belirtmek."],
["🆓","Serbest Kullanım İzni","Bazı eser sahipleri, belirli kurallarla eserlerinin kullanılmasına izin verir (Creative Commons).","İzinli görsellerle sunum hazırlamak."],
["⚖️","Kanun","Türkiye’de eserler Fikir ve Sanat Eserleri Kanunu ile korunur.","Korsan kitap satmak suçtur."]],3],
["Güvenli Siber Ortam 🛡️","Bilgilerimizi ve cihazlarımızı siber saldırılara karşı korumak için önlem alırız.",[
["🔐","Bilgi Güvenliği","Üç bileşeni vardır: gizlilik, bütünlük (izinsiz değişmez), erişilebilirlik (gerekince ulaşılır).","Notu yalnızca öğretmenin görmesi: gizlilik."],
["🦠","Zararlı Yazılımlar","Virüs, solucan, truva atı, casus ve fidye yazılımı cihaza ve bilgilere zarar verir.","Dosyaları kilitleyen fidye yazılımı."],
["🧰","Güvenlik Yazılımı","Antivirüs ve güvenlik duvarı zararlı yazılımları bulur, engeller.","Güncel antivirüs programı kullanmak."],
["🔑","Güçlü Şifre","En az 8 karakter; büyük-küçük harf, rakam ve özel karakter içerir.","G!tar_Calar82"],
["📲","İki Adımlı Doğrulama","Şifreden sonra telefona gelen kodla giriş yapılır.","Şifre çalınsa bile hesap korunur."],
["💾","Güncelleme ve Yedek","Programlar güncel tutulur; önemli dosyaların yedeği alınır.","Fotoğrafları harici diske yedeklemek."]],4],
["Yazılım Lisans Türleri 📜","Lisans; bir yazılımın nasıl kullanılabileceğini belirleyen izin belgesidir.",[
["💳","Ücretli (Ticari)","Satın alınarak kullanılır; kopyalanıp dağıtılamaz.","Satın alınan bir oyun."],
["🆓","Ücretsiz (Freeware)","Ücret ödemeden kullanılır ama kaynak kodu değiştirilemez.","Ücretsiz bir video oynatıcı."],
["⏳","Deneme Sürümü (Shareware)","Belirli bir süre ya da sınırlı özelliklerle ücretsiz denenir, sonra satın alınır.","30 gün ücretsiz resim programı."],
["🔓","Açık Kaynak Kodlu","Kaynak kodu herkese açıktır; ücretsiz kullanılabilir, değiştirilip geliştirilebilir.","Pardus, LibreOffice, Firefox."],
["⚖️","Benzerlik ve Fark","Hepsinin bir lisansı vardır; ücret, süre ve değiştirme hakkı bakımından ayrılırlar.","Lisans koşullarını okumak."]],5],
["Yapay Zekâda Verinin Rolü 🗂️","Yapay zekâ girdilerden (verilerden) öğrenir. Girdi ne kadar doğru ve uygunsa sonuç o kadar doğru olur.",[
["📥","Girdi","Yapay zekâya verilen metin, görsel, ses ya da sayı gibi verilerdir.","Modele yüklenen kedi resimleri."],
["🏷️","Etiketli Veri","Her örneğin ne olduğu yazılmış veridir. Yanlış etiket yanlış öğrenmeye yol açar.","Köpek resmine “kedi” yazmamak."],
["⚖️","Dengeli ve Çeşitli Veri","Her gruptan yeterli ve farklı örnekler olmalıdır.","Farklı renk ve açılardan elma resimleri."],
["🗓️","Güncel Veri","Eski veriler bugünkü durumu yansıtmayabilir.","Geçen yılın hava verisiyle bugünü tahmin etmemek."],
["🔒","Veri ve Hukuk","Kişisel veri izinsiz kullanılamaz; hazır veri setinin açık veri olduğu kontrol edilir.","Arkadaşının fotoğrafını izinsiz kullanmamak."],
["🔎","Bilgiyi Doğrula","Bulunan bilgiler güvenilir kaynaklardan kontrol edilip kaydedilir.","Bilgiyi iki kaynakta karşılaştırmak."]],6],
["Girdi Toplama Adımları 📥","Bir yapay zekâ modeli için gereken bilgi ve verileri planlı biçimde toplarız.",[
["🎯","Amacı Belirle","Model neyi tanıyacak ya da tahmin edecek?","Geri dönüşüm atıklarını ayırmak."],
["🗂️","Veri Türünü Seç","Amaca göre metin, görsel, ses ya da sayı toplanır.","Atık ayırmak için fotoğraf, kuş sesi tanımak için ses kaydı."],
["🌐","Kaynağını Seç","Kendimiz üretebilir, izinli veri setlerini ya da açık verileri kullanabiliriz.","Kendi çektiğimiz fotoğraflar, belediyenin açık verileri."],
["🔎","Kontrol Et","Veriler doğru mu, güncel mi, dengeli mi, etiketleri doğru mu?","“Cam” grubuna karışan plastik şişe fotoğrafını çıkarmak."],
["🔒","İzin Al","İnsanların yüzü, sesi ve adı kişisel veridir; izinsiz kullanılmaz.","Arkadaşından fotoğrafı için izin istemek."],
["💾","Düzenli Kaydet","Veriler gruplarına göre klasörlenir, kaynağı not edilir.","“plastik”, “kâğıt”, “cam” klasörleri."]],6]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Açık Kaynak Kod","Kaynak kodu herkese açık, değiştirilebilen yazılım.","Pardus, LibreOffice."],
["Açık Veri","Herkesin kullanımına izin verilen veri.","Belediyenin paylaştığı trafik verileri."],
["Arama Operatörü","Aramayı daraltan özel işaret ve komutlar.","Tırnak, eksi, site:, filetype:"],
["Bilgi Güvenliği","Bilginin gizliliğini, bütünlüğünü ve erişilebilirliğini korumak.","Not bilgisini yalnızca öğretmenin görmesi."],
["Bütünlük","Bilginin izinsiz değiştirilmemesi.","Notların başkası tarafından değiştirilememesi."],
["Deneme Sürümü","Belirli süre ücretsiz kullanılıp sonra satın alınan yazılım.","30 günlük deneme."],
["Erişilebilirlik","Bilgiye gerektiğinde ulaşabilmek.","Doktorun hasta kaydını hemen açabilmesi."],
["Etiketli Veri","Her örneğin ne olduğu yazılmış veri.","“Kedi” etiketli kedi resmi."],
["Fidye Yazılımı","Dosyaları kilitleyip açmak için para isteyen zararlı yazılım.","“Dosyalarınız şifrelendi!”"],
["Filtreleme","Tabloda yalnızca istenen şarta uyan satırları göstermek.","Sadece 6/A öğrencilerini görmek."],
["Fonksiyon","Hazır hesaplama komutu.","TOPLA, ORTALAMA, MAK."],
["Formül","= ile başlayan hesaplama ifadesi.","=B2+C2"],
["Girdi","Yapay zekâya verilen veri.","Modele yüklenen resimler."],
["Görsel Arama","Fotoğraf kullanarak yapılan arama.","Çiçeğin fotoğrafıyla adını bulmak."],
["Grafik","Verileri çizimle gösteren şekil.","Sütun, çizgi, pasta grafiği."],
["İki Adımlı Doğrulama","Şifreden sonra telefona gelen kodla yapılan ikinci kontrol.","SMS ile gelen giriş kodu."],
["Kimlik Hırsızlığı","Başkasının bilgilerini kullanıp onun adına hareket etmek.","Birinin adına sahte hesap açmak."],
["Korsan Yazılım","İzinsiz kopyalanıp dağıtılan program, oyun ya da film.","Kırılmış ücretli oyun."],
["Lisans","Bir yazılımın nasıl kullanılabileceğini belirleyen izin.","Kullanım koşulları."],
["Model","Yapay zekânın verilerden öğrenerek oluşturduğu tahmin yapıcı yapı.","Meyveleri tanıyan model."],
["Oltalama","Sahte mesaj ve sitelerle şifre ya da bilgi çalma.","“Hesabın kapanacak, şifreni gir!”"],
["Siber Suç","Bilişim teknolojileri kullanılarak işlenen suç.","Başkasının hesabına izinsiz girmek."],
["Telif Hakkı","Bir eserin sahibine ait olan kullanım hakkı.","Şarkıyı izinsiz kullanmamak."],
["Veri","Toplanan sayı, ad, ölçüm gibi bilgiler.","Öğrencilerin boy uzunlukları."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: öğrenme çıktısı (OC sırası), d: 1 basit, 2 orta, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
// Her öğrenme çıktısından 1 basit + 1 orta + 1 fikir (düşünce) sorusu vardır; zor soru yoktur.
const Q=[
/* BTY.6.2.4 · Tablolamayla bulgulara ulaşma */
{o:0,d:1,s:"En çok hangi gün?",g:{tur:"grafik",baslik:"Kütüphaneden alınan kitaplar",etiket:["Pzt","Sal","Çar","Per","Cum"],deger:[12,8,15,10,24],birim:"kitap"},t:"Grafik Okuma",q:"Kütüphane kulübü bir hafta boyunca her gün kaç kitap ödünç alındığını tabloya yazdı ve görseldeki grafiği çizdi. Kulüp, en yoğun günde görevli sayısını artıracak. Grafiğe göre en çok kitap hangi gün ödünç alınmıştır?",h:"En <em>uzun</em> sütunu bul…",a:"<em>Cuma</em> günü (24 kitap)."},
{o:0,d:2,s:"Kantinin en çok satanı",t:"Bulgu",g:{tur:"tablo",veri:[["Ürün","Satış"],["Simit","120"],["Su","210"],["Tost","95"],["Ayran","160"],["Meyve suyu","140"],["…","…"]],gen:[100,70]},q:"Okul kantininde bir ay boyunca satılan 30 farklı ürünün satış sayıları tabloya yazılmış; görselde tablonun bir bölümü var. Müdür yardımcısı en çok satılan ürünü hızlıca öğrenmek istiyor. Tablolama programında bunu bulmak için ne yapılabilir?",h:"Verileri bir <em>düzene</em> göre dizmek…",a:"Satış sayıları <em>büyükten küçüğe sıralanabilir</em> (en üstteki en çok satandır) ya da <em>MAK</em> fonksiyonu veya grafik kullanılabilir."},
{o:0,d:2,f:1,s:"Panodaki okuma grafiği",g:{tur:"grafik",baslik:"Bu ay okunan kitaplar",etiket:["Ali","Ece","Can","Nur"],deger:[6,9,2,5]},t:"Fikir Sorusu",q:"Sınıf öğretmeni, her öğrencinin ay boyunca okuduğu kitap sayısını görseldeki gibi bir grafiğe dönüştürüyor. Bu grafiği öğrencilerin adlarıyla birlikte sınıf panosuna asmayı düşünüyor. Sizce grafik panoya asılmalı mı? Nedenini yazınız.",h:"Daha çok okumaya <em>istek</em>… Az okuyanın <em>üzülmesi</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.3.1 · İnternette amaca uygun çalışma */
{o:1,d:1,s:"Fotoğrafla çiçek bulmak",g:{tur:"telefon",baslik:"Arama",renk:"#1c7ed6",ogeler:[{tip:"not",t:"Fotoğrafla ara"},{tip:"buton",t:"Fotoğraf çek",renk:"#1c7ed6"},{tip:"not",t:"Sonuç: Bu bir papatya olabilir. Benzer görseller…"}]},t:"Yeni Arama Yolları",q:"Ayşe parkta gördüğü bir çiçeğin adını bilmiyor. Telefonuyla çiçeğin fotoğrafını çekiyor ve görseldeki gibi yazı yazmadan, bu fotoğrafla arama yapıyor. Ayşe’nin kullandığı arama yöntemine ne ad verilir?",h:"Arama kelimeyle değil, bir <em>resimle</em> yapılıyor…",a:"<em>Görsel arama</em> (fotoğrafla arama)."},
{o:1,d:2,s:"Yan yana kelimeler",g:{tur:"pencere",baslik:"Web Tarayıcı",renk:"#495057",govde:"tarayici",adres:"https://www.arama-motoru.com",arama:"Yunus Emre şiirleri",sonuclar:[{adres:"www.ornek-emlak.com",baslik:"Yunus Emre Mahallesinde Satılık Daire",t:"Geniş balkonlu, şiir gibi manzaralı daire…"},{adres:"www.ornek-spor.com",baslik:"Yunus Emre Stadyumu Maç Sonuçları",t:"Dünkü maçın özeti ve golleri…"}]},t:"İleri Arama",q:"Zehra, Yunus Emre’nin şiirlerini arıyor. Ancak görseldeki gibi bu kelimelerin ayrı ayrı geçtiği, konuyla ilgisi olmayan sonuçlar çıkıyor. Kelimelerin yan yana ve aynen geçtiği sayfaları bulmak için Zehra aramasını nasıl yazmalıdır?",h:"Kelimeleri bir arada tutan <em>işaret</em>…",a:"Kelimeleri <em>tırnak içinde</em> yazmalıdır: <em>\"Yunus Emre şiirleri\"</em>"},
{o:1,d:2,f:1,s:"Okul internetinde engelli siteler",t:"Fikir Sorusu",q:"Bir okulun internetinde oyun ve video siteleri açılmıyor. Bazı öğrenciler bunun derse odaklanmayı kolaylaştırdığını söylüyor. Bazıları ise ders videolarına da ulaşamadıklarını anlatıyor. Sizce okul internetinde bazı siteler engellenmeli mi? Nedenini yazınız.",h:"Derse <em>odaklanmak</em>… İhtiyaç duyulan <em>bilgiye ulaşmak</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.4.1 · Bilişim etiği ve güvenlik önlemleri */
{o:2,d:1,s:"Açık kalan hesap",g:{tur:"pencere",baslik:"E-posta – mert.6a",renk:"#1c7ed6",govde:"eposta",alanlar:[{ad:"Kime",d:""},{ad:"Konu",d:""}],govdeYazi:"Oturum açık: Mert"},t:"Etik Davranış",q:"Kaan bilişim sınıfında bir bilgisayarın başına oturuyor. Ekranda, sınıftan çıkmış olan arkadaşı Mert’in e-posta hesabının görseldeki gibi açık kaldığını görüyor. Kaan’ın bilişim etiğine uygun olarak ne yapması gerekir?",h:"Hesap <em>kimin</em>? Oturum <em>açık mı kalmalı</em>?",a:"Mesajlara <em>bakmadan hesaptan çıkış yapmalı</em> ve <em>Mert’e haber vermelidir</em>."},
{o:2,d:2,s:"Arkadaşının hesabına giren Burak",g:{tur:"telefon",baslik:"Sosyal Medya · selin_6a",ogeler:[{tip:"gonderi",kisi:"selin_6a",t:"Ben bugün okula pijamayla geldim :D",alt:"Bu paylaşımı Selin yapmadı!"}]},t:"Siber Suç",q:"Burak, arkadaşı Selin’in şifresini gizlice öğreniyor. Selin’in hesabına girip onun adına görseldeki gibi alaycı paylaşımlar yapıyor. Burak’ın bu davranışı hangi siber suça örnektir?",h:"Başkasının hesabına <em>izinsiz</em> girmek…",a:"Başkasının hesabına <em>izinsiz erişim</em> ve onun adına hareket ederek <em>kimlik hırsızlığı</em>."},
{o:2,d:2,f:1,s:"Uygulamalarda yaş sınırı",t:"Fikir Sorusu",q:"Bazı sosyal medya ve oyun uygulamaları, hesap açarken kullanıcının yaşını sormuyor. Bu yüzden küçük çocuklar da kolayca hesap açabiliyor. Sizce uygulamalar hesap açarken yaş sınırı koymalı mı? Nedenini yazınız.",h:"Çocukların <em>güvenliği</em>… Herkesin <em>kullanabilmesi</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.4.2 · Telif hakkı */
{o:3,d:1,s:"İzinsiz kullanılan resim",g:{tur:"telefon",baslik:"Çocuk Dergisi · Sayfa 12",renk:"#e8590c",ogeler:[{tip:"gonderi",kisi:"cocuk_dergisi",t:"Haftanın resmi!",alt:"Çizen: —"}]},t:"Telif Hakkı",q:"Defne çizdiği bir resmi internette paylaştı. Birkaç gün sonra aynı resmin, Defne’den izin alınmadan ve adı yazılmadan görseldeki dergide kullanıldığını gördü. Dergi, Defne’nin hangi hakkını çiğnemiştir?",h:"Bir eseri <em>ortaya koyan</em> kişinin hakkı…",a:"<em>Telif hakkını</em> (eser sahibinin hakkını)."},
{o:3,d:2,s:"Kitaptan alınan cümleler",g:{tur:"pencere",baslik:"Kuşlar – Ödev",renk:"#1c5fb8",govde:"belge",satirlar:[{t:"Göçmen Kuşlar",kalin:1,boyut:16,hiza:"orta"},{t:"[Kitaptan alındı] Leylekler kışı sıcak ülkelerde geçirir…",vurgu:1},{t:"Kaynakça: ……………",kalin:1}]},t:"Kaynak Gösterme",q:"Nisa, göçmen kuşlar ödevine kütüphaneden aldığı bir kitaptan iki cümle ekliyor. Ödevin sonundaki kaynakça bölümünü ise görseldeki gibi boş bırakıyor. Nisa eser sahibinin hakkına saygı göstermek için kaynakçaya neleri yazmalıdır?",h:"Kitabı <em>kim</em> yazdı, <em>adı</em> ne?",a:"Kitabın <em>adını</em> ve <em>yazarını</em> yazmalıdır. (Yayınevi ve basım yılı da eklenebilir.)"},
{o:3,d:2,f:1,s:"Resmini paylaşır mıydın?",t:"Fikir Sorusu",q:"Güzel bir resim çizdiğinizi ve internette paylaştığınızı düşünün. Bir kişi size yazıp resminizi kendi kitabında ücretsiz kullanmak istediğini söylüyor. Siz buna izin verir miydiniz? Nedenini yazınız.",h:"Resminin <em>çok kişiye ulaşması</em>… Harcadığın <em>emek</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.4.3 · Siber ortamda güvenlik */
{o:4,d:1,s:"Hangi şifre güçlü?",g:{tur:"tablo",veri:[["Öğrenci","Şifre örneği"],["Ali","123456"],["Ece","ece2014"],["Can","G!tar_Calar82"]],gen:[90,130]},t:"Güçlü Şifre",q:"Üç arkadaş yeni açacakları oyun hesapları için görseldeki şifre örneklerini hazırladı. Hesaplarının kolayca ele geçirilmesini istemiyorlar. Hangi öğrencinin şifre örneği daha güçlüdür? Nedenini yazınız.",h:"Uzunluk, büyük-küçük harf, rakam, <em>özel karakter</em>…",a:"<em>Can’ın</em> şifresi. Çünkü <em>uzundur</em>; büyük-küçük harf, rakam ve <em>özel karakter</em> içerir."},
{o:4,d:2,s:"Telefona gelen kod",g:{tur:"telefon",baslik:"Mesajlar",ogeler:[{tip:"sol",kim:"E-posta Hizmeti",t:"Hesabınıza giriş yapılıyor. Doğrulama kodunuz: 482913. Kodu kimseyle paylaşmayın."}]},t:"Hesap Güvenliği",q:"Deniz e-posta hesabına girerken önce şifresini yazıyor. Sonra telefonuna görseldeki kod geliyor ve bu kodu da yazınca hesabı açılıyor. Hesabı daha iyi koruyan bu yönteme ne ad verilir?",h:"Giriş <em>iki</em> aşamada yapılıyor…",a:"<em>İki adımlı doğrulama</em>. (Şifre çalınsa bile kod olmadan hesaba girilemez.)"},
{o:4,d:2,f:1,s:"Aileler şifreleri bilmeli mi?",t:"Fikir Sorusu",q:"Bazı aileler çocuklarının oyun ve e-posta hesaplarının şifresini bilmek istiyor. Bunun çocuğu koruyacağını düşünüyorlar. Bazı çocuklar ise bunun özel alanlarına karışmak olduğunu söylüyor. Sizce aileler çocuklarının şifrelerini bilmeli mi? Nedenini yazınız.",h:"Tehlikelerden <em>korunmak</em>… <em>Özel alan</em> ve güven…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.4.4 · Yazılım lisans türleri */
{o:5,d:1,s:"Kodu açık programlar",g:{tur:"cizim",liste:[{ad:"monitor",metin:"Pardus",renk:"#2b8a3e",yazi:"İşletim sistemi"},{ad:"program",yazi:"LibreOffice"}]},t:"Lisans",q:"Okul bilgisayarlarında kullanılan Pardus ve LibreOffice programlarının kaynak kodları herkese açıktır. Bu programları herkes ücretsiz kullanabilir, inceleyip geliştirebilir. Bu tür yazılımlara ne ad verilir?",h:"Kodları herkese <em>açık</em>…",a:"<em>Açık kaynak kodlu</em> yazılım."},
{o:5,d:2,s:"30 gün sonra uyarı",g:{tur:"pencere",baslik:"Resim Programı",renk:"#868e96",govde:"belge",satirlar:[{t:"Deneme süreniz doldu!",kalin:1,boyut:15,hiza:"orta",renk:"#e03131"},{t:"30 günlük ücretsiz kullanım sona erdi. Kullanmaya devam etmek için programı satın alın.",hiza:"orta"}]},t:"Lisans",q:"Can bir resim programını indirip 30 gün boyunca ücretsiz kullandı. 31. gün program görseldeki uyarıyı vererek açılmadı. Bu programın lisans türü nedir?",h:"Önce <em>dene</em>, beğenirsen satın al…",a:"<em>Deneme sürümü</em> (shareware)."},
{o:5,d:2,f:1,s:"Okula hangi program?",t:"Fikir Sorusu",q:"Okula yeni bir ofis programı seçilecek. Birinci seçenek çok bilinen ama ücretli bir program. İkinci seçenek ise açık kaynak kodlu ve ücretsiz bir program. Siz okul müdürü olsaydınız hangisini seçerdiniz? Nedenini yazınız.",h:"Okulun <em>bütçesi</em>… Öğretmenlerin programa <em>alışkın</em> olması…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.6.5.1 · Yapay zekâ girdileri */
{o:6,d:1,s:"Modele yüklenen resimler",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Kedi",n:50},{ad:"Köpek",n:50}],test:"kedi",sonuc:[{ad:"Kedi",yuzde:96},{ad:"Köpek",yuzde:4}]},t:"Girdi",q:"6/B sınıfı kedi ve köpek resimlerini ayıran bir yapay zekâ modeli geliştiriyor. Görseldeki gibi her gruba 50 resim yükleyip “Modeli Eğit” düğmesine basıyorlar. Modelin öğrenmesi için yüklenen bu resimlere ne ad verilir?",h:"Yapay zekâya <em>verilen</em>, onun öğrendiği şeyler…",a:"<em>Girdi</em> (eğitim verisi, veri seti)."},
{o:6,d:2,s:"Yüz tanıyan model",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Ayşe",n:30},{ad:"Mert",n:30},{ad:"Ela",n:30}],sonuc:[{ad:"Ayşe",yuzde:91},{ad:"Mert",yuzde:6},{ad:"Ela",yuzde:3}]},t:"Kişisel Veri",q:"Yiğit, sınıf arkadaşlarının yüzünü tanıyan bir yapay zekâ modeli yapıyor. Arkadaşlarının sosyal medyadaki fotoğraflarını onlara haber vermeden indirip görseldeki gibi modele yüklüyor. Yiğit fotoğrafları kullanmadan önce ne yapmalıydı? Nedenini yazınız.",h:"Bir kişinin yüzü <em>kime ait</em> bir bilgidir?",a:"Arkadaşlarından (ve ailelerinden) <em>izin almalıydı</em>. Çünkü yüz fotoğrafı <em>kişisel veridir</em>; izinsiz kullanılamaz."},
{o:6,d:2,f:1,s:"Fotoğraflarımız yapay zekâya",t:"Fikir Sorusu",q:"Bir uygulama, kullanıcıların yüklediği fotoğrafları yapay zekâsını geliştirmek için kullanmak istiyor. Bazı kişiler bunun uygulamayı daha iyi yapacağını, bazıları ise fotoğraflarının kullanılmasını istemediğini söylüyor. Siz fotoğraflarınızın kullanılmasına izin verir miydiniz? Nedenini yazınız.",h:"Uygulamanın <em>gelişmesi</em>… Fotoğraflarının <em>gizliliği</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"}];
