/* ============================================================
   BTY 5. Sınıf · 1. Dönem 2. Yazılı (Konya zümresi · Senaryo 5)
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
 dosya:"BTY5_1D2Y",        // PDF dosya adı ön eki
 sunu:true                 // resimli konu anlatımı: aynı klasördeki sunu.js
};

/* ---------- ÖĞRENME ÇIKTILARI (1. Dönem 2. Sınav · Konu Soru Dağılım Tablosu, okul geneli Senaryo 5) ---------- */
const OC=["BTY.5.2.3","BTY.5.2.4","BTY.5.2.5","BTY.5.2.6","BTY.5.2.7","BTY.5.3.1","BTY.5.3.2"];
const OCN=["Görsel dosyası geliştirme","Kelime işlemci programları","Kelime işlemci dosyası geliştirme","Sunum programları","Sunum dosyası geliştirme","Bilgisayar ağları ve bileşenleri","Ağ türleri ve bağlanma yöntemleri"];
const SEN=[1,1,1,1,1,1,1]; /* Senaryo 5 soru sayıları, toplam 7 */

/* ---------- KISA ÖZET (resimli konu anlatımı sunu.js dosyasında) ---------- */
// [başlık, giriş, kartlar, kazanım no, karşılaştırma etiketleri]
// kart: [emoji, başlık, açıklama, örnek] ya da karşılaştırma: [emoji, başlık, null, null, sol, sağ]
const S=[
["Görsel Düzenleme Programları 🎨","Görsel düzenleme programlarıyla fotoğraf ve resimleri düzenler, yeni görseller hazırlarız.",[
["🟦","Piksel","Dijital resmi oluşturan küçük renkli karelerdir. Resim çok büyütülünce görünür.","Fotoğrafı sonuna kadar yakınlaştırmak."],
["🖌️","Bitmap ve Vektörel","Bitmap (piksel) resim büyütülünce bozulur; vektörel çizim bozulmaz.","Fotoğraf bitmaptir; logo vektörel olabilir."],
["💻","Örnek Programlar","Bilgisayarda, çevrim içi ve telefonda çalışan programlar vardır.","Paint, GIMP, Pinta, Krita, Inkscape."],
["✂️","Temel Araçlar","Kırpma, döndürme, boyutlandırma, renk ayarı ve yazı ekleme.","Fotoğrafın kenarını kırpmak."],
["📚","Katman","Görselin üst üste duran saydam sayfalar gibi ayrı parçalarıdır.","Arka plan, kişi ve yazı ayrı katmanda."],
["🗂️","Dosya Türleri","Görseller farklı uzantılarla kaydedilir.",".jpg (fotoğraf), .png (saydam arka plan), .bmp."]],0],
["Görsel Dosyası Geliştirme 🖼️","Afiş gibi bir görseli önce planlar, sonra programda hazırlar, en son kontrol edip kaydederiz.",[
["📝","Plana Uy","Afişi kimler görecek ve hangi mesajı verecek? Tasarım bu plana göre yapılır.","Öğrencilere: “Her damla değerli!”"],
["📚","Katmanlarla Çalış","Arka plan, resim ve yazı ayrı katmanlara konur. Böylece biri değişince diğerleri bozulmaz.","Yalnızca yazının yerini değiştirmek."],
["🔠","Okunaklı Yazı","Yazı büyük olmalı; rengi arka plandan kolayca ayrılmalıdır.","Koyu mavi zemin üzerine beyaz yazı."],
["©️","İzinli Görsel","Başkasının resmini izinsiz kullanmayız; izinli olanı seçip kaynağını yazarız.","Afişin köşesine kaynağı yazmak."],
["💾","Kaydet","Fotoğraflar için .jpg, saydam arka plan için .png seçilir.","okul_logosu.png"],
["✅","Kontrol Et","Mesaj anlaşılıyor mu? Yazılar okunuyor mu? Yazım yanlışı var mı?","Arkadaşından görüş almak."]],0],
["Kelime İşlemci Programları 📝","Kelime işlemci programlarıyla yazı yazar, düzenler ve belgeler hazırlarız.",[
["💻","Örnek Programlar","Bilgisayarda ve çevrim içi çalışan kelime işlemciler vardır.","LibreOffice Writer, Microsoft Word, Google Dokümanlar."],
["🔤","Yazı Biçimi","Yazı tipi, yazı boyutu ve yazı rengi değiştirilebilir.","Başlığı 20, metni 12 punto yapmak."],
["✒️","Kalın – İtalik – Altı Çizili","Önemli yerleri vurgulamak için kullanılır. Word’de K kalın, T italik (eğik), A altı çizili düğmesidir.","Önemli bir kelimeyi kalın yapmak."],
["↔️","Hizalama","Yazı sola, ortaya, sağa ya da iki yana yaslanabilir.","Başlık ortalanır, paragraf iki yana yaslanır."],
["🖼️","Ekle Menüsü","Belgeye resim, tablo, şekil ve sayfa numarası eklenir.","Ödeve konuyla ilgili bir resim eklemek."],
["💾","Kaydetme","Kaydet ile dosya güncellenir; Farklı Kaydet ile yeni ad ya da tür seçilir.",".docx, .odt; değiştirilmesin diye .pdf."]],1],
["Belge Hazırlarken ✍️","Güzel bir belge hem doğru hem düzenli olmalıdır.",[
["🏷️","Başlık","Belgenin konusunu gösteren kısa ve dikkat çekici bir başlık yazılır.","“Geri Dönüşümün Önemi”"],
["📄","Paragraf","Her yeni düşünce yeni bir paragrafla başlar.","Giriş, gelişme ve sonuç paragrafları."],
["🔍","Yazım Denetimi","Program yanlış yazılan kelimelerin altını kırmızı çizer; biz de düzeltiriz.","“yanlız” → “yalnız”"],
["📐","Sayfa Düzeni","Kenar boşlukları, sayfa yönü (dikey/yatay) ve satır aralığı ayarlanır.","Afiş için yatay sayfa."],
["📋","Kontrol Listesi","Bitince kontrol ederiz: Başlık var mı? Yazım doğru mu? Resim uygun mu? Kaynak yazıldı mı?","Arkadaşının belgesini kontrol listesiyle değerlendirmek."]],2],
["Sunum Programları 📽️","Sunum programlarıyla bir konuyu slaytlar hâlinde, görsel ve kısa yazılarla anlatırız.",[
["💻","Örnek Programlar","Bilgisayarda ve çevrim içi çalışan sunum programları vardır.","LibreOffice Impress, PowerPoint."],
["🖼️","Slayt","Sunumun her bir sayfasına slayt denir.","10 slaytlık bir “Güneş Sistemi” sunumu."],
["🎨","Tema (Tasarım)","Slaytların arka plan, renk ve yazı tiplerini birlikte belirleyen hazır görünümdür.","Tüm slaytlara aynı temayı uygulamak."],
["✨","Geçiş ve Animasyon","Geçiş, slaytlar arasındaki efekttir. Animasyon, slayttaki bir nesnenin hareketidir.","Başlığın soldan kayarak gelmesi."],
["▶️","Slayt Gösterisi","Sunum tam ekranda gösterilir (F5 tuşu).","Sınıfa sunum yapmak."],
["🗂️","Dosya Türleri","Sunumlar farklı uzantılarla kaydedilir.",".pptx, .odp; her yerde aynı görünsün diye .pdf."]],3],
["Etkili Sunum Hazırlama 🌟","İyi bir sunum, dinleyenlerin konuyu kolayca anlamasını sağlar.",[
["✂️","Az ve Öz Yazı","Slayta uzun paragraflar değil, kısa maddeler yazılır.","Her slaytta 3–5 madde."],
["🔠","Okunaklı Yazı","Yazılar sınıfın arkasından da okunacak kadar büyük olmalıdır.","Başlık 36, madde 24 punto."],
["🌈","Renk Uyumu","Yazı ve arka plan rengi birbirinden kolayca ayrılmalıdır.","Koyu mavi zemin üzerine beyaz yazı."],
["🖼️","Görsel Kullanımı","Konuya uygun resim, grafik ve kısa videolar anlatımı güçlendirir.","Gezegenler konusunda gezegen resimleri."],
["🧭","Düzen","Giriş, gelişme ve sonuç slaytları sırayla gelir; son slaytta kaynaklar yazılır.","Kapak – konu – özet – kaynakça."]],4],
["Bilgisayar Ağları 🌐","Cihazların bilgi ve kaynak paylaşmak için birbirine bağlanmasıyla oluşan yapıya bilgisayar ağı denir.",[
["🤝","Ağ Neden Kurulur?","Dosya, yazıcı ve internet bağlantısı paylaşılır; cihazlar birbiriyle haberleşir.","Sınıftaki bütün bilgisayarların tek yazıcıyı kullanması."],
["📡","Modem","İnternet bağlantısını eve ya da okula getiren cihazdır.","Evdeki ışıklı internet kutusu."],
["📶","Yönlendirici (Router)","İnternet bağlantısını ağdaki cihazlara dağıtır. Evdeki modemlerin çoğunda bu özellik vardır.","Telefon, tablet ve bilgisayarın aynı anda bağlanması."],
["🔀","Ağ Anahtarı (Switch)","Aynı ağdaki çok sayıda bilgisayarı kablolarla birbirine bağlar.","Bilişim sınıfındaki 20 bilgisayarın bağlandığı kutu."],
["🔌","Ağ Kablosu","Cihazları birbirine ya da modeme bağlar; veriler kablodan geçer.","Ethernet kablosu."],
["💳","Ağ Kartı","Bilgisayarın içindedir; cihazın ağa bağlanmasını sağlar.","Kablolu ya da kablosuz ağ kartı."]],5],
["Ağ Türleri 🗺️","Bilgisayar ağları kapladıkları alanın büyüklüğüne göre sınıflandırılır.",[
["🏫","Yerel Ağ (LAN)","Ev, okul ya da bina gibi küçük bir alandaki ağdır.","Okulun bilişim sınıfındaki ağ."],
["🏙️","Şehir Ağı (MAN)","Bir şehrin farklı yerlerini birbirine bağlayan ağdır.","Aynı şehirdeki belediye binalarını bağlayan ağ."],
["🌍","Geniş Ağ (WAN)","Şehirleri ve ülkeleri birbirine bağlayan büyük ağdır. En büyük geniş ağ internettir.","İnternet."]],6],
["Bağlanma Yöntemleri 🔗","Cihazlar ağa ve internete farklı yollarla bağlanabilir.",[
["🔌","Kablolu (Ethernet)","Cihaz ağa ethernet kablosuyla bağlanır. Genellikle daha hızlı ve kesintisizdir.","Masaüstü bilgisayarın modeme kabloyla bağlanması."],
["📶","Kablosuz (Wi-Fi)","Cihaz ağa kablo olmadan bağlanır. Modemin çekim alanı içinde rahatça dolaşabiliriz.","Telefonun evdeki Wi-Fi ağına bağlanması."],
["📱","Mobil Veri","Telefon, operatörün baz istasyonları üzerinden internete bağlanır.","4.5G ya da 5G ile dışarıda internete girmek."],
["🎧","Bluetooth","Yakındaki iki cihazı kablosuz olarak birbirine bağlar; kısa mesafede çalışır.","Kablosuz kulaklığı telefona bağlamak."],
["⚖️","Hangisini Seçelim?","İhtiyaca göre seçilir: hız ve kesintisizlik için kablolu, hareket özgürlüğü için kablosuz.","Çevrim içi sınavda kablolu bağlantı."]],6]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Ağ Anahtarı","Aynı ağdaki bilgisayarları kabloyla birbirine bağlayan cihaz (switch).","Bilişim sınıfındaki bağlantı kutusu."],
["Ağ Kartı","Cihazın ağa bağlanmasını sağlayan parça.","Kablosuz ağ kartı."],
["Animasyon","Slayttaki bir nesneye verilen hareket.","Resmin dönerek gelmesi."],
["Bilgisayar Ağı","Kaynak paylaşmak için birbirine bağlanan cihazlar.","Okuldaki bilgisayarların tek yazıcıyı kullanması."],
["Bluetooth","Yakındaki iki cihazı kablosuz bağlayan yöntem.","Kablosuz kulaklık."],
["Ethernet","Kablolu ağ bağlantısı ve kablosu.","Bilgisayarı modeme kabloyla bağlamak."],
["Geçiş","Bir slayttan diğerine geçerken görülen efekt.","Sayfanın kayarak değişmesi."],
["Hedef Kitle","Hazırlanan ürünü görecek ya da kullanacak kişiler.","Afiş için öğrenciler ve veliler."],
["Hizalama","Yazının sola, ortaya, sağa ya da iki yana yaslanması.","Başlığı ortalamak."],
["Katman","Görselde üst üste duran saydam sayfalar gibi ayrı bölümler.","Arka plan ve yazı ayrı katmanda."],
["Kelime İşlemci","Yazı yazıp düzenlediğimiz program.","LibreOffice Writer, Word."],
["Kırpma","Görselin istenmeyen kenar bölümlerini atmak.","Fotoğraftaki fazlalığı kesmek."],
["LAN (Yerel Ağ)","Ev, okul gibi küçük alandaki ağ.","Okulun ağı."],
["Mobil Veri","Telefonun, operatörün baz istasyonları üzerinden internete bağlanması.","Parkta 4.5G ile internete girmek."],
["Modem","İnternet bağlantısını eve ya da okula getiren cihaz.","Evdeki internet kutusu."],
["PDF","Her cihazda aynı görünen, kolay değiştirilemeyen belge türü.","odev.pdf"],
["Piksel","Dijital resmi oluşturan küçük renkli karelerden her biri.","1920 × 1080 piksellik fotoğraf."],
["Slayt","Sunumdaki her bir sayfa.","Kapak slaytı."],
["Sunum Programı","Konuyu slaytlarla anlatmaya yarayan program.","LibreOffice Impress, PowerPoint."],
["Telif Hakkı","Bir eserin sahibine ait olan kullanım hakkı.","Şarkıyı izinsiz kullanmamak."],
["Tema","Slaytların renk, yazı tipi ve arka planını birlikte belirleyen hazır görünüm.","Tüm slaytların mavi zeminli olması."],
["Vektörel Çizim","Çizgi ve şekillerden oluşan, büyütülünce bozulmayan çizim.","Logo, simge."],
["WAN (Geniş Ağ)","Şehirleri ve ülkeleri birbirine bağlayan ağ.","İnternet."],
["Wi-Fi","Kablosuz ağ bağlantısı.","Telefonun evdeki ağa bağlanması."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: öğrenme çıktısı (OC sırası), d: 1 basit, 2 orta, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
// Her öğrenme çıktısından 1 basit + 1 orta + 1 fikir (düşünce) sorusu vardır; zor soru yoktur.
const Q=[
/* BTY.5.2.3 · Görsel dosyası geliştirme */
{o:0,d:1,s:"Kenarlardaki fazlalık",g:{tur:"pencere",baslik:"Görsel Düzenleme Programı",renk:"#2b8a3e",menu:["Dosya","Düzen","Görüntü","Araçlar"],arac:["Döndür",{t:" ? ",vurgu:1},"Boyut","Parlaklık","Yazı"],govde:"resim",kirp:true,durum:"Resim boyutu: 1920 × 1080 piksel"},t:"Araçlar",q:"Can, okul bahçesinde çektiği fotoğrafı okul dergisine gönderecek ama fotoğrafın iki kenarında istemediği bölümler var. Görseldeki programda “?” ile gösterilen aracı seçiyor ve fotoğrafın yalnızca kesik çizgili bölümünü bırakıyor. Can’ın yaptığı bu işleme ne ad verilir?",h:"Kâğıttaki fazlalığı <em>makasla</em> kesmek gibi…",a:"<em>Kırpma</em>"},
{o:0,d:2,s:"Okunmayan afiş",g:{tur:"pencere",baslik:"Afiş – Görsel Düzenleme Programı",renk:"#2b8a3e",menu:["Dosya","Düzen","Görüntü","Araçlar"],govde:"resim",yazi:"Doğayı koruyalım!",yaziBoyut:9,yaziRenk:"#c5e4fb",yaziCizgi:"none",durum:"Yazı boyutu: 9 · Yazı rengi: açık mavi"},t:"Değerlendirme",q:"Yusuf, okul koridoruna asmak için görseldeki çevre afişini hazırladı. Afişi asınca arkadaşları üzerindeki “Doğayı koruyalım!” yazısını fark etmedi. Yusuf yazının kolayca okunması için afişinde neleri değiştirmelidir? İki öneri yazınız.",h:"Yazının <em>boyutuna</em> ve <em>rengine</em> bak…",a:"Yazıyı <em>büyütmeli</em> ve arka plandan kolayca ayrılan <em>koyu bir renk</em> seçmelidir."},
{o:0,d:2,f:1,s:"Az yazılı mı, bol bilgili mi?",t:"Fikir Sorusu",q:"İki grup geri dönüşüm için afiş hazırlıyor. Birinci grup kocaman bir resim ve tek bir cümle kullanıyor. İkinci grup ise küçük bir resmin altına bol bol bilgi yazıyor. Sizce hangi afiş öğrencileri daha çok etkiler? Nedenini yazınız.",h:"Koridordan geçerken <em>bir bakışta</em> anlamak… Konuyu <em>ayrıntılı</em> öğrenmek…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.2.4 · Kelime işlemci programları */
{o:1,d:1,s:"Kalınlaşan başlık",g:{tur:"pencere",baslik:"Ödev – Kelime İşlemci",renk:"#1c5fb8",menu:["Dosya","Giriş","Ekle","Düzen"],menuAktif:1,arac:["Calibri","18",{t:"K",vurgu:1},"T","A","Sola","Ortala","Sağa"],govde:"belge",satirlar:[{t:"Geri Dönüşüm",kalin:1,boyut:18,hiza:"orta"},{t:"Kâğıt, cam, plastik ve metal atıklar geri dönüştürülerek yeniden kullanılabilir. Böylece doğal kaynaklarımızı koruruz."}]},t:"Biçimlendirme",q:"Mert, “Geri Dönüşüm” ödevini kelime işlemci programında yazıyor. Başlığın daha dikkat çekici olması için başlığı seçip görselde işaretli “K” düğmesine basıyor. Bu düğme başlığa ne yapmıştır?",h:"Harflerin <em>çizgilerine</em> bak: önceki hâlinden farkı ne?",a:"Başlığı <em>kalın</em> yapmıştır (K: Kalın)."},
{o:1,d:2,s:"Değiştirilemeyen ödev",g:{tur:"klasor",genislik:240,paneller:[{baslik:"Ödevlerim",sutun:3,ogeler:["odev.docx","odev.pdf","resim.jpg"]}]},t:"Kaydetme",q:"Defne ödevini kelime işlemci programında hazırladı. Öğretmenine e-postayla gönderecek ve belgenin her cihazda aynı görünmesini, kolayca değiştirilememesini istiyor. Defne ödevini görseldeki dosya türlerinden hangisiyle kaydetmelidir?",h:"Kitap ve dergilerin internetteki hâli genelde bu türdedir…",a:"<em>PDF</em> (.pdf). Farklı Kaydet ya da “PDF olarak dışa aktar” ile kaydedilir."},
{o:1,d:2,f:1,s:"Ödev elle mi, bilgisayarla mı?",t:"Fikir Sorusu",q:"Öğretmen, Türkçe ödevini isteyenin defterine elle, isteyenin kelime işlemci programında hazırlayabileceğini söylüyor. Bazı öğrenciler elle yazmayı, bazıları bilgisayarda yazmayı seçiyor. Siz hangisini seçerdiniz? Nedenini yazınız.",h:"Yanlışı <em>kolayca düzeltmek</em>… <em>El yazısını</em> geliştirmek…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.2.5 · Kelime işlemci dosyası geliştirme */
{o:2,d:1,s:"Kırmızı çizgili kelime",g:{tur:"pencere",baslik:"Gezi Yazısı – Kelime İşlemci",renk:"#1c5fb8",menu:["Dosya","Giriş","Ekle","Gözden Geçir"],govde:"belge",satirlar:[{t:"Gezi Yazım",kalin:1,boyut:16,hiza:"orta"},{t:"Dün müzeye gittik. Orada çok eski paralar gördük."},{t:"yanlız",alti:1,renk:"#e03131",kalin:1},{t:"zamanımız az olduğu için hepsini gezemedik."}]},t:"Yazım Denetimi",q:"Zehra gezi yazısını kelime işlemci programında yazıyor. Program, görseldeki “yanlız” kelimesinin altını kırmızı çiziyor. Program bu kelimenin altını neden çizmiştir?",h:"Kelimenin <em>harflerinin sırasına</em> dikkat et…",a:"Kelime <em>yanlış yazıldığı</em> için. Doğrusu <em>“yalnız”</em>dır."},
{o:2,d:2,s:"Karışık ders programı",g:{tur:"pencere",baslik:"Ders Programı – Kelime İşlemci",renk:"#1c5fb8",menu:["Dosya","Giriş","Ekle","Düzen"],menuAktif:2,arac:["Resim","Tablo","Şekil","Sayfa No"],govde:"belge",satirlar:[{t:"Ders Programım",kalin:1,boyut:16,hiza:"orta"},{t:"Pazartesi Türkçe Matematik Fen Salı İngilizce Türkçe Müzik Çarşamba Matematik Bilişim Resim"}]},t:"Belge Düzenleme",q:"Ahmet haftalık ders programını görseldeki gibi yan yana yazmış. Hangi dersin hangi günde olduğu zor anlaşılıyor. Ahmet günleri ve dersleri satır ve sütunlarda düzenli göstermek için Ekle menüsünden ne eklemelidir?",h:"<em>Satırları ve sütunları</em> olan bir şey…",a:"<em>Tablo</em> eklemelidir."},
{o:2,d:2,f:1,s:"Süslü belge, sade belge",t:"Fikir Sorusu",q:"Hiranur ödev belgesinde her başlığı farklı renkte ve süslü yazı tipiyle yazıyor, sayfaya birçok resim ekliyor. Arkadaşı Eymen ise tek yazı tipi ve tek resim kullanarak sade bir belge hazırlıyor. Siz ödevinizi hangisi gibi hazırlardınız? Nedenini yazınız.",h:"<em>Dikkat çekmek</em>… <em>Kolay okunmak</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.2.6 · Sunum programları */
{o:3,d:1,s:"Sunumun sayfaları",g:{tur:"pencere",baslik:"Güneş Sistemi – Sunum Programı",renk:"#c2410c",menu:["Dosya","Giriş","Ekle","Tasarım","Geçişler"],arac:["Yeni","Tema","Geçiş","Animasyon","Başlat"],govde:"sunum",slaytlar:["Güneş Sistemi","Gezegenler","Dünya","Mars"],aktif:1,slayt:{baslik:"Gezegenler",maddeler:["8 gezegen vardır","Güneş’in çevresinde dönerler","En büyüğü Jüpiter’dir"],resim:1}},t:"Kavram",q:"Ayşe, fen dersi için “Güneş Sistemi” sunumunu hazırlıyor. Görselde sol tarafta sunumun dört sayfası küçük resimler hâlinde görünüyor. Sunum programında her bir sayfaya ne ad verilir?",h:"Sunum gösterisinde ekrana <em>sırayla</em> gelen sayfalar…",a:"<em>Slayt</em>"},
{o:3,d:2,s:"Tek tıkla aynı görünüm",g:{tur:"pencere",baslik:"Ormanlar – Sunum Programı",renk:"#c2410c",menu:["Dosya","Giriş","Ekle","Tasarım","Geçişler"],menuAktif:3,govde:"sunum",slaytlar:["Ormanlar","Ağaçlar","Hayvanlar","Sonuç"],aktif:0,slayt:{baslik:"Ormanlar",maddeler:["Oksijen üretir","Hayvanlara yuva olur"],resim:1}},t:"Tasarım",q:"Meryem’in sunumundaki her slaydın rengi ve yazı tipi birbirinden farklı. Tasarım menüsünden hazır bir görünüm seçince bütün slaytların arka planı, renkleri ve yazı tipleri aynı anda uyumlu hâle geliyor. Meryem’in seçtiği bu hazır görünüme ne ad verilir?",h:"Telefonlarda da renkleri ve görünümü değiştiren bir <em>…</em> seçeriz; 4 harfli.",a:"<em>Tema</em>"},
{o:3,d:2,f:1,s:"Sunum mu, karton afiş mi?",t:"Fikir Sorusu",q:"Sınıfta herkes sevdiği bir hayvanı tanıtacak. Öğrenciler isterse sunum programında slayt hazırlayacak, isterse büyük bir kartona resim yapıştırıp anlatacak. Siz hangi yolu seçerdiniz? Nedenini yazınız.",h:"<em>Video ve animasyon</em> ekleyebilmek… Elektrik ya da bilgisayar <em>olmadan</em> da anlatabilmek…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.2.7 · Sunum dosyası geliştirme */
{o:4,d:1,s:"Son slaytta ne var?",g:{tur:"sira",baslik:"Selin’in “Volkanlar” sunumu",etiket:"slayt",bloklar:["Kapak\nVolkanlar","Konu\nNasıl oluşur?","Özet\nNeler öğrendik?","?"]},t:"Sunum Düzeni",q:"Selin “Volkanlar” sunumunu hazırlarken iki internet sitesinden ve bir kitaptan yararlandı. Sunumunun slaytları görseldeki sırayla ilerliyor. Selin, “?” ile gösterilen son slayta ne yazmalıdır?",h:"Bilgileri <em>nereden</em> aldı?",a:"Yararlandığı <em>kaynakları</em> (kaynakça) yazmalıdır."},
{o:4,d:2,s:"Kalabalık slayt",g:{tur:"pencere",baslik:"Depremler – Sunum Programı",renk:"#c2410c",govde:"sunum",slaytlar:["Depremler","Neden olur?","Korunma"],aktif:1,slayt:{baslik:"Deprem Neden Olur?",kalabalik:"Yer kabuğu levha adı verilen büyük parçalardan oluşur ve bu levhalar çok yavaş hareket eder. Levhalar birbirine sürtünür, çarpışır ya da birbirinden uzaklaşır. Bu hareketler sırasında biriken enerji aniden açığa çıkar ve yer sarsılır. Bu sarsıntıya deprem denir. Türkiye deprem kuşağında olduğu için depremlere hazırlıklı olmalıyız. Evimizde deprem çantası hazırlamalı, eşyaları sabitlemeli ve toplanma alanını öğrenmeliyiz. Deprem anında çök-kapan-tutun hareketini yapmalıyız."}},t:"Etkili Sunum",q:"Emir’in hazırladığı slayt görseldeki gibi uzun paragraflarla dolu ve yazılar çok küçük. Sunum sırasında arka sıralardaki öğrenciler slaytı okuyamıyor. Emir slaytını daha anlaşılır hâle getirmek için ne yapmalıdır? İki öneri yazınız.",h:"<em>Az</em> yazı, <em>büyük</em> harf…",a:"Uzun paragraf yerine <em>kısa maddeler</em> yazmalı, <em>yazıları büyütmeli</em>, konuya uygun bir <em>görsel</em> eklemeli ya da bilgileri <em>birkaç slayta bölmelidir</em>."},
{o:4,d:2,f:1,s:"Slayttan okumak",t:"Fikir Sorusu",q:"Sınıfta sunum yapan bazı öğrenciler slayttaki yazıları aynen okuyor. Bazıları ise slayta yalnızca birkaç kelime yazıp konuyu kendi cümleleriyle anlatıyor. Sizce hangi sunum daha etkili olur? Nedenini yazınız.",h:"Okuyunca <em>unutma derdi</em> olmaz… Anlatınca dinleyenlerle <em>göz göze</em> gelirsin…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.3.1 · Bilgisayar ağları ve bileşenleri */
{o:5,d:1,s:"Evdeki internet kutusu",g:{tur:"agsema",soru:true,cihazlar:[{ad:"Bilgisayar",tur:"pc",bag:"kablo"},{ad:"Telefon",tur:"tel",bag:"wifi"},{ad:"Tablet",tur:"tablet",bag:"wifi"},{ad:"Akıllı TV",tur:"tv",bag:"wifi"}]},t:"Ağ Bileşenleri",q:"Kaan’ın evinde bilgisayar, telefon, tablet ve akıllı TV aynı anda internete bağlanabiliyor. Görselde bu cihazların bağlandığı ve internet bağlantısını eve getiren cihaz “?” ile gösterilmiştir. Bu cihazın adı nedir?",h:"Üzerinde genellikle <em>antenleri</em> ve yanıp sönen ışıkları olan kutu…",a:"<em>Modem</em>"},
{o:5,d:2,s:"Tek yazıcı, 20 bilgisayar",g:{tur:"agsema",internet:false,modem:"Ağ Cihazı",cihazlar:[{ad:"1. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"2. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"3. Bilgisayar",tur:"pc",bag:"kablo"},{ad:"Yazıcı",tur:"yazici",bag:"kablo"}]},t:"Bilgisayar Ağı",q:"Okulun bilişim sınıfında 20 bilgisayar ama yalnızca bir yazıcı var. Öğrenciler hangi bilgisayardan çıktı alırsa alsın, belgeler bu yazıcıdan çıkıyor. Cihazların görseldeki gibi birbirine bağlanarak yazıcıyı ortak kullanmasını sağlayan bu yapıya ne ad verilir?",h:"Cihazlar birbirine <em>bağlanarak</em> kaynak paylaşır…",a:"<em>Bilgisayar ağı</em> (okul içinde kurulduğu için yerel ağ – LAN)."},
{o:5,d:2,f:1,s:"Ortak yazıcı mı, ayrı yazıcı mı?",g:{tur:"agsema",internet:false,modem:"Ağ Cihazı",cihazlar:[{ad:"5/A",tur:"pc",bag:"kablo"},{ad:"5/B",tur:"pc",bag:"kablo"},{ad:"5/C",tur:"pc",bag:"kablo"},{ad:"Ortak yazıcı",tur:"yazici",bag:"kablo"}]},t:"Fikir Sorusu",q:"Bir okulda bütün öğretmenler ağa bağlı tek bir yazıcıyı ortak kullanıyor. Bazı öğretmenler bunun yeterli olduğunu, bazıları ise her sınıfta ayrı bir yazıcı olması gerektiğini söylüyor. Sizce hangisi daha iyidir? Nedenini yazınız.",h:"<em>Tasarruf</em> etmek… Sıra <em>beklememek</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.3.2 · Ağ türleri ve bağlanma yöntemleri */
{o:6,d:1,s:"Koltukta tablet",g:{tur:"agsema",cihazlar:[{ad:"Masaüstü",tur:"pc",bag:"kablo"},{ad:"Defne’nin tableti",tur:"tablet",bag:"wifi"}]},t:"Bağlanma Yöntemi",q:"Defne evde koltukta otururken tabletinden çizgi film izliyor. Sonra tabletiyle odasına geçiyor ve film hiç kesilmeden devam ediyor. Görselde de tabletten modeme giden bir kablo yok. Defne’nin tableti ağa hangi yöntemle bağlanmıştır?",h:"Kablo <em>yok</em>…",a:"<em>Kablosuz</em> bağlantı (Wi-Fi)."},
{o:6,d:2,s:"Okulun ağı ve internet",g:{tur:"cizim",liste:[{ad:"monitor",metin:"Okul ağı",renk:"#1c7ed6",yazi:"Yalnızca okulda"},{ad:"bulut",yazi:"İnternet: bütün dünyada"}]},t:"Ağ Türleri",q:"Okuldaki bilgisayarlar kendi aralarında dosya paylaşabiliyor; bu ağ yalnızca okul binasında çalışıyor. İnternet ise dünyanın her yerindeki bilgisayarları birbirine bağlıyor. Bu ağlardan hangisi yerel ağ (LAN), hangisi geniş ağdır (WAN)?",h:"Hangisi <em>küçük bir alanda</em>?",a:"Okulun ağı <em>yerel ağdır (LAN)</em>; internet <em>geniş ağdır (WAN)</em>."},
{o:6,d:2,f:1,s:"Okulda ücretsiz Wi-Fi",t:"Fikir Sorusu",q:"Bir okulda bütün öğrencilerin telefon ve tabletleriyle kullanabileceği ücretsiz Wi-Fi açılması düşünülüyor. Bazı öğrenciler bunun derslere yardımcı olacağını, bazıları ise dikkati dağıtacağını söylüyor. Sizce okulda herkese açık Wi-Fi olmalı mı? Nedenini yazınız.",h:"<em>Araştırma</em> yapmak… Derste <em>dikkat</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"}];
