/* ============================================================
   BTY 5. Sınıf · 2. Dönem 2. Yazılı (2. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"BTY 5. Sınıf",           // üst çubukta ve PDF başlığında
 sinav:"2. Dönem 2. Yazılı",
 emoji:"💻",
 baslik:"Bilişim Teknolojileri ve Yazılım",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Bilişim Teknolojileri ve Yazılım 5",      // PDF üst bilgisindeki ders adı
 dosya:"BTY5_2D2Y"         // PDF dosya adı ön eki
};

/* ---------- ÖĞRENME ÇIKTILARI (2. Dönem 2. Yazılı · eşit dağılım) ---------- */
const OC=["BTY.5.5.1","BTY.5.5.1","BTY.5.5.2","BTY.5.6.1","BTY.5.6.1","BTY.5.6.2","BTY.5.6.3","BTY.5.6.3","BTY.5.6.4","BTY.5.6.4"];
const OCN=["Yapay zekâ uygulamaları ve çalışma sistemi","Yapay zekânın alt boyutları","Yapay zekâda etik, güvenlik ve gizlilik","Problem, girdi-çıktı ve algoritma","Akış şeması","Algoritmayı test etme ve hata ayıklama","Değişken, sabit ve operatörler","Karar ve döngü yapıları","Blok tabanlı kodlama ortamı","Blok tabanlı ortamda program geliştirme"];
const SEN=[1,1,1,1,1,1,1,1,1,1]; /* 10 soruluk sınav dağılımı */

/* ---------- KONU ÖZETİ ---------- */
// [başlık, giriş, kartlar, konu no]  kart: [emoji, başlık, açıklama, örnek]
const S=[
["Yapay Zekâ Uygulamaları 🤖","Yapay zekâ, bilgisayarların insanlar gibi öğrenip karar verebilmesini sağlayan teknolojidir.",[
["💡","Yapay Zekâ","Verilerden öğrenen, tahmin yapan ve karar veren bilgisayar sistemleridir.","Sesli asistanın sorumuzu cevaplaması."],
["📱","Günlük Hayatta","Telefonlarda, oyunlarda, haritalarda ve video sitelerinde kullanılır.","Video sitesinin bize video önermesi."],
["🏥","Sağlık","Hastalıkların erken fark edilmesine yardım eder.","Röntgen görüntüsünü inceleyen program."],
["🚗","Ulaşım","Yol durumunu tahmin eder, araçlara yön bulmada yardım eder.","Trafiğe göre yol öneren harita."],
["🌾","Tarım","Bitki hastalıklarını ve sulama zamanını belirler.","Tarlayı inceleyen kameralı dron."],
["🎓","Eğitim","Öğrencinin seviyesine göre etkinlik önerir, çeviri yapar.","Kelime öğreten uygulama."]],0],
["Yapay Zekâ Nasıl Çalışır? ⚙️","Yapay zekâ uygulamaları veri alır, bu veriyi işler ve bir sonuç üretir.",[
["📥","Girdi","Uygulamaya verilen ya da algılanan veridir.","Kameradan gelen yüz görüntüsü."],
["🧠","İşlem","Yapay zekâ veriyi inceler, öğrendiklerine göre tahmin yapar.","Yüzün telefon sahibine ait olup olmadığına bakmak."],
["📤","Çıktı","Ortaya çıkan sonuç, cevap ya da harekettir.","Telefonun kilidinin açılması."],
["📚","Örneklerden Öğrenme","Yapay zekâ çok sayıda örnek görerek öğrenir.","Yüzlerce elma resmi görüp elmayı tanımak."],
["🎯","Tahmin","Yapay zekâ kesin bilmez; en olası cevabı tahmin eder.","“Bu resim %92 elma.”"]],0],
["Yapay Zekânın Alt Boyutları 🧩","Yapay zekâ farklı işler yapan alt boyutlardan (alt dallardan) oluşur.",[
["📈","Makine Öğrenmesi","Bilgisayarın örneklerden öğrenip tahmin yapmasıdır.","Dinlediğin şarkılara göre yeni şarkı önermek."],
["👁️","Görüntü İşleme","Fotoğraf ve videolardaki yüz, nesne ve yazıları tanır.","Yüzle açılan telefon kilidi."],
["💬","Doğal Dil İşleme","İnsan dilini anlar, metin yazar, çeviri yapar.","Çeviri uygulaması, sesli asistan."],
["🎙️","Ses Tanıma","Konuşmayı tanıyıp yazıya ya da komuta çevirir.","Sesle mesaj yazmak."],
["🦾","Robotik","Yapay zekâ ile çalışan, hareket edebilen makinelerdir.","Engelleri fark eden robot süpürge."]],1],
["Meyve Sınıflandırma Örneği 🍎","Basit bir model ile makine öğrenmesinin nasıl tahmin yaptığını görebiliriz.",[
["🏷️","Sınıflar","Modelin ayıracağı gruplar belirlenir.","“Elma” ve “Muz”."],
["🖼️","Örnekler","Her sınıfa çok sayıda ve farklı örnek resim eklenir.","Kırmızı, yeşil, sarı elmalar."],
["🏋️","Eğitme","Model örneklerden öğrenir.","“Modeli Eğit” düğmesi."],
["🧪","Test","Model daha önce görmediği bir resimle denenir.","Yeni bir elma resmi göstermek."],
["⚠️","Yanılma","Model görmediği şeyleri tanıyamaz; yanlış tahmin yapabilir.","Portakalı “elma” sanması."]],1],
["Yapay Zekâda Etik 🤝","Yapay zekâ insanlara yarar sağlamalı, kimseye zarar vermemeli ve haksızlık yapmamalıdır.",[
["⚖️","Adalet","Yapay zekâ insanlar arasında ayrım yapmamalıdır.","Herkese eşit davranan bir sistem."],
["🙋","Sorumluluk","Yapay zekâ hata yaparsa sorumluluk onu yapan ve kullanan insanlardadır.","Sonuçları bir insanın kontrol etmesi."],
["🏷️","Şeffaflık","Yapay zekâ ile üretilen içerik belirtilmelidir.","“Bu resim yapay zekâ ile yapıldı.”"],
["✍️","Dürüstlük","Yapay zekânın yaptığını kendi emeğimiz gibi göstermeyiz.","Ödevde “YZ’den yardım aldım” yazmak."],
["©️","Telif Hakkı","Başkasına ait resim, yazı ve müzikler izinsiz kullanılmaz.","Ünlü bir şarkıyı izinsiz kopyalamamak."],
["🎭","Sahte İçerik","Yapay zekâ ile sahte fotoğraf ve video (deepfake) yapılabilir.","Videoyu paylaşmadan önce doğrulamak."]],2],
["Yapay Zekâda Güvenlik ve Gizlilik 🔐","Yapay zekâ uygulamalarını kullanırken bilgilerimizi korumalıyız.",[
["🪪","Kişisel Veri","Adımız, adresimiz, fotoğrafımız gibi bizi tanıtan bilgilerdir.","Sohbet robotuna adres yazmamak."],
["📜","KVKK","Türkiye’de kişisel verileri koruyan kanundur.","Kişisel veriler izinsiz toplanamaz."],
["📷","İzinler","Uygulamalara yalnızca gerekli izinler verilir.","Hesap makinesine kamera izni vermemek."],
["🔍","Doğrulama","Yapay zekâ yanılabilir; bilgiler güvenilir kaynaklardan kontrol edilir.","Cevabı ders kitabından kontrol etmek."],
["🔐","Bilgi Güvenliği","Gizlilik (yetkisiz kişi görmez), bütünlük (bilgi bozulmaz), erişilebilirlik (gerekince ulaşılır).","Şifreli hesap, yedekli dosya."]],2],
["Problem ve Algoritma 🧠","Bir problemi çözmek için önce problemi anlar, sonra adım adım bir plan yaparız.",[
["❓","Problem","Çözülmesi gereken bir durum ya da sorudur.","Sınıfta tahtayı kimin sileceği."],
["📥","Girdi","Problemi çözmek için gereken bilgilerdir.","Öğrenci listesi, günün tarihi."],
["📤","Çıktı","Çözümden sonra elde edilen sonuçtur.","O günün nöbetçi öğrencisi."],
["🪜","Algoritma","Bir problemi çözmek için sırayla izlenen adımlardır.","Kek tarifi."],
["🧩","Bilgi İşlemsel Düşünme","Problemi parçalara ayırma, benzerlikleri bulma, önemli olana odaklanma ve algoritma oluşturma.","Büyük bir işi küçük adımlara bölmek."],
["➡️","Doğrusal Mantık","Adımlar belirli bir sırayla, birbiri ardına uygulanır.","Önce macun sür, sonra fırçala."]],3],
["Akış Şeması 🔷","Akış şeması, algoritmanın şekil ve oklarla gösterilmesidir.",[
["⭕","Başla / Bitir","Oval (yuvarlak köşeli) şekille gösterilir.","Başla"],
["▱","Girdi / Çıktı","Paralelkenar ile gösterilir; bilgi alınır ya da yazdırılır.","Sayıyı al, sonucu yaz."],
["▭","İşlem","Dikdörtgen ile gösterilir; hesaplama ya da iş yapılır.","Sayıları topla."],
["◇","Karar","Eşkenar dörtgen ile gösterilir; soru sorulur, cevaba göre yol ayrılır.","Not 50’den büyük mü?"],
["⬇️","Akış Okları","Adımların hangi sırayla yapılacağını gösterir.","Yukarıdan aşağıya oklar."]],4],
["Test Et, Hatayı Bul 🐞","Algoritmayı yazdıktan sonra deneriz; hata varsa bulur ve düzeltiriz.",[
["🧪","Test Etme","Algoritmayı farklı girdilerle deneyip doğru sonuç verip vermediğine bakmaktır.","Ortalama programını 4 ve 6 ile denemek."],
["🐞","Hata (Bug)","Algoritmanın yanlış çalışmasına neden olan yanlışlıktır.","Yanlış sıradaki bir adım."],
["🔧","Hata Ayıklama","Hatayı bulup düzeltmektir.","Yanlış işlemi doğrusuyla değiştirmek."],
["💬","Geri Bildirim","Başkalarının algoritmamızı deneyip görüş bildirmesidir.","Arkadaşının “3. adım eksik” demesi."],
["🔁","Yeniden Dene","Düzelttikten sonra algoritma tekrar test edilir.","Hata kalmayana kadar denemek."]],5],
["Değişken, Sabit ve Operatörler 🔢","Programlar bilgileri saklar ve bu bilgilerle işlem yapar.",[
["📦","Değişken","Değeri program çalışırken değişebilen, bilgi saklayan kutudur.","Oyundaki puan, can sayısı."],
["📌","Sabit","Değeri hiç değişmeyen bilgidir.","Haftanın gün sayısı: 7."],
["➕","Matematiksel Operatörler","Hesaplama yapar: + (topla), - (çıkar), × (çarp), ÷ (böl).","puan + 1"],
["⚖️","Karşılaştırma","İki değeri karşılaştırır: > (büyük), < (küçük), = (eşit).","not > 50"],
["🔗","Mantıksal Operatörler","Koşulları birleştirir: ve, veya, değil.","Hava güneşli VE hafta sonu ise pikniğe git."]],6],
["Karar ve Döngü Yapıları 🔁","Programlar duruma göre karar verir ve işleri tekrar eder.",[
["🔀","Karar (Eğer – İse)","Koşul doğruysa bir iş, değilse başka bir iş yapılır.","Eğer yağmur yağıyorsa şemsiye al, değilse gözlük al."],
["🔁","Döngü","Bir ya da birkaç adımın tekrar tekrar yapılmasıdır.","4 kez tekrarla: 100 adım git, 90 derece dön."],
["🔢","Belirli Sayıda Tekrar","İş, verilen sayı kadar tekrarlanır.","10 kez tekrarla."],
["♾️","Sürekli Tekrarla","Program durdurulana kadar tekrar eder.","Kuklanın sürekli yürümesi."],
["⏹️","Koşula Kadar Tekrarla","Koşul gerçekleşene kadar tekrar eder.","Kenara değene kadar yürü."]],7],
["Blok Tabanlı Kodlama Ortamı 🧱","Blok tabanlı ortamlarda komutlar yap-boz parçası gibi bloklardır; sürükleyip birleştiririz.",[
["💻","Örnek Ortamlar","Bilgisayarda ve çevrim içi çalışan blok tabanlı ortamlar vardır.","Scratch, mBlock, code.org."],
["🎭","Sahne","Programın sonucunun görüldüğü alandır.","Kedinin yürüdüğü ekran."],
["🐱","Kukla","Sahnede hareket eden, konuşan karakterdir.","Scratch kedisi."],
["🎨","Blok Kategorileri","Bloklar renklerine göre gruplanır.","Hareket, Görünüm, Ses, Olaylar, Kontrol, Algılama."],
["📝","Kod Alanı","Blokların sürüklenip birleştirildiği yerdir.","Blokları alt alta eklemek."],
["🟢","Yeşil Bayrak","Programı başlatır; kırmızı düğme durdurur.","“Yeşil bayrağa tıklanınca” bloğu."]],8],
["Program Geliştirme Süreci 🛠️","Blok tabanlı ortamda bir programı plan yaparak adım adım geliştiririz.",[
["🗒️","Planla","Programın amacına, kuklalara, sahneye ve kurallara karar verilir.","Labirent oyunu: kedi peyniri bulacak."],
["✏️","Tasarla","Algoritma ve akış şeması hazırlanır.","Ok tuşlarıyla hareket eden kedi."],
["🧱","Oluştur","Bloklar birleştirilerek program yapılır.","Hareket ve koşul blokları."],
["🧪","Test Et","Program denenir, hatalar ayıklanır.","Kedi duvardan geçiyor mu?"],
["✅","Değerlendir","Program ölçütlere göre kontrol edilir: amaca uygun mu, hatasız mı, kullanışlı mı?","Kontrol listesiyle değerlendirmek."],
["💾","Kaydet ve Paylaş","Proje kaydedilir, arkadaşlarla paylaşılır.","Projeyi bilgisayara kaydetmek."]],9]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Akış Şeması","Algoritmanın şekil ve oklarla gösterimi.","Oval, dikdörtgen, eşkenar dörtgen."],
["Algoritma","Problemi çözmek için sırayla izlenen adımlar.","Kek tarifi."],
["Bilgi İşlemsel Düşünme","Problemleri bilgisayar gibi adım adım çözme yolu.","Problemi parçalara ayırmak."],
["Blok Tabanlı Kodlama","Komut bloklarını birleştirerek program yapma.","Scratch."],
["Çıktı","İşlem sonucunda ortaya çıkan sonuç.","Ekrana yazılan cevap."],
["Deepfake","Yapay zekâ ile hazırlanan sahte video ya da fotoğraf.","Ünlüye söylemediği sözü söyletmek."],
["Değişken","Değeri değişebilen, bilgi saklayan kutu.","Puan."],
["Doğal Dil İşleme","İnsan dilini anlama ve üretme.","Çeviri uygulaması."],
["Döngü","Adımların tekrar tekrar yapılması.","4 kez tekrarla."],
["Etik","Doğru ve yanlış davranışları belirleyen ilkeler.","Kimseye haksızlık yapmamak."],
["Girdi","Uygulamaya ya da algoritmaya verilen bilgi.","Kameradan gelen görüntü."],
["Görüntü İşleme","Fotoğraf ve videolardaki nesneleri tanıma.","Yüz tanıma."],
["Hata Ayıklama","Hatayı bulup düzeltme.","Yanlış adımı değiştirmek."],
["Karar Yapısı","Koşula göre farklı işlem yapma.","Eğer – ise – değilse."],
["Kişisel Veri","Bir kişiyi tanıtan bilgiler.","Ad-soyad, adres, fotoğraf."],
["Kukla","Sahnede hareket eden karakter.","Scratch kedisi."],
["KVKK","Kişisel Verilerin Korunması Kanunu.","Verilerin izinsiz toplanmaması."],
["Makine Öğrenmesi","Bilgisayarın örneklerden öğrenmesi.","Şarkı önerisi."],
["Model","Yapay zekânın örneklerden öğrenerek oluşturduğu yapı.","Meyve tanıyan model."],
["Operatör","İşlem ya da karşılaştırma yapan işaret.","+, -, >, =, ve, veya."],
["Problem","Çözülmesi gereken durum.","Nöbetçiyi belirlemek."],
["Proje","Planlanarak hazırlanan program ya da ürün.","Labirent oyunu."],
["Sabit","Değeri değişmeyen bilgi.","Haftanın gün sayısı 7."],
["Sahne","Programın sonucunun görüldüğü alan.","Kedinin yürüdüğü ekran."],
["Sınıf (Etiket)","Modelin ayırdığı gruplardan her biri.","“Elma”, “Muz”."],
["Tahmin","Yapay zekânın verdiği en olası cevap.","“%92 elma.”"],
["Telif Hakkı","Bir eserin sahibine ait kullanım hakkı.","İzinsiz şarkı kullanmamak."],
["Test Etme","Algoritmayı ya da programı farklı girdilerle denemek.","4 ve 6 ile ortalama bulmak."],
["Yapay Zekâ","Verilerden öğrenip tahmin yapan, karar veren bilgisayar sistemi.","Sesli asistan."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta, 3 zor, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* BTY.5.5.1 · Yapay zekâ uygulamaları ve çalışma sistemi */
{o:0,d:1,s:"Röntgen inceleyen program",t:"Kullanım Alanı",q:"Hastanede bir yapay zekâ programı, binlerce röntgen görüntüsünü saniyeler içinde inceliyor. Hastalık belirtisi gördüğü görüntüleri doktora işaretleyerek gösteriyor. Bu yapay zekâ uygulaması hangi alanda kullanılmaktadır?",h:"Doktorlar, hastalar, hastane…",a:"<em>Sağlık</em> alanında.",g:{tur:"cizim",liste:[{ad:"rontgen",yazi:"Röntgen görüntüsü"}]}},
{o:0,d:1,s:"Senin için önerilenler",t:"Yapay Zekâ Uygulaması",q:"Emir bir video uygulamasında hep uzay ve robot çizgi filmleri izliyor. Bir süre sonra uygulama ona görseldeki gibi benzer çizgi filmler önermeye başlıyor. Uygulamanın Emir’e uygun öneriler yapmasını sağlayan teknoloji nedir?",h:"İzlediklerinden <em>öğrenip</em> tahmin yapıyor…",a:"<em>Yapay zekâ</em> (izlenen videolardan öğrenen öneri sistemi, makine öğrenmesi).",g:{tur:"telefon",baslik:"Video Uygulaması",renk:"#c92a2a",ogeler:[{tip:"not",t:"Senin için önerilenler"},{tip:"video",t:"Uzay Kaşifleri 3. bölüm",renk:"#748ffc"},{tip:"video",t:"Robot Arkadaşım",renk:"#9775fa"}]}},
{o:0,d:2,s:"Sesli asistanın adımları",t:"Çalışma Sistemi",q:"Ali sesli asistana “Yarın hava nasıl olacak?” diye soruyor. Görselde asistanın bu soruyu cevaplarken izlediği adımlar gösterilmiştir. “?” ile gösterilen adımda ne olur?",h:"Ses alındı… Cevap verilmeden önce ne yapılmalı?",a:"Yapay zekâ konuşmayı <em>anlar ve işler</em>, cevabı bulur (işlem adımı).",g:{tur:"sira",baslik:"Sesli asistan",etiket:"adım",bloklar:["Mikrofon\nsesi alır","?","Cevap\nseslendirilir"]}},
{o:0,d:3,s:"Tarladaki dron",t:"Girdi – Çıktı",q:"Hasan Amca’nın tarlasının üzerinde kameralı bir dron uçuyor. Dron hastalanmış yaprakları fark ettiğinde Hasan Amca’nın telefonuna uyarı mesajı gönderiyor. Bu yapay zekâ uygulamasında girdi ve çıktı nedir?",h:"Dron neyi <em>alıyor</em>? Sonunda ne <em>oluyor</em>?",a:"<em>Girdi:</em> kameranın çektiği yaprak görüntüleri. <em>Çıktı:</em> telefona gönderilen uyarı mesajı.",g:{tur:"cizim",liste:[{ad:"dron",yazi:"Kameralı dron"},{ad:"tarla",yazi:"Tarla"}]}},
/* BTY.5.5.1 · Yapay zekânın alt boyutları */
{o:1,d:1,s:"Yüzle açılan kilit",t:"Alt Boyut",q:"Zeynep’in annesi telefonuna baktığında telefonun kilidi kendiliğinden açılıyor. Zeynep baktığında ise kilit açılmıyor. Telefonun yüzleri tanımasını sağlayan yapay zekâ alt boyutu hangisidir?",h:"Kamera bir <em>görüntüyü</em> inceliyor…",a:"<em>Görüntü işleme</em> (yüz tanıma).",g:{tur:"cizim",liste:[{ad:"akillitel",yazi:"Yüz tanıma kilidi"}]}},
{o:1,d:2,s:"Konuşan çeviri uygulaması",t:"Alt Boyut",q:"Ayşe tatilde yabancı bir turiste yol tarif etmek istiyor. Telefonundaki uygulamaya Türkçe konuşuyor, uygulama görseldeki gibi söylediklerini İngilizceye çeviriyor. Bu uygulama yapay zekânın hangi alt boyutuyla ilgilidir?",h:"İnsanların <em>dilini</em> anlıyor…",a:"<em>Doğal dil işleme</em>",g:{tur:"telefon",baslik:"Çeviri",renk:"#1c7ed6",ogeler:[{tip:"sag",t:"Müzeye nasıl gidebilirim?"},{tip:"sol",kim:"İngilizce",t:"How can I get to the museum?"}]}},
{o:1,d:2,s:"Elmayı tanıyan model",t:"Makine Öğrenmesi",q:"Sınıfta elma ve muz resimlerini ayıran bir model hazırlandı. Görseldeki gibi her gruba 30 resim yüklendi ve model eğitildi. Modele yeni bir elma resmi gösterilince “%92 elma” dedi. Model elmayı tanımayı nasıl öğrenmiştir?",h:"Ona daha önce ne <em>gösterildi</em>?",a:"Kendisine gösterilen çok sayıda elma ve muz <em>örneğinden (veriden) öğrenerek</em>. Buna <em>makine öğrenmesi</em> denir.",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Elma",n:30},{ad:"Muz",n:30}],sonuc:[{ad:"Elma",yuzde:92},{ad:"Muz",yuzde:8}]}},
{o:1,d:3,s:"Portakalı elma sanan model",t:"Tahmin",q:"Aynı modele bu kez bir portakal resmi gösterildi. Model görseldeki gibi portakal için “%61 elma” dedi. Model neden yanlış tahmin yapmıştır?",h:"Model daha önce hiç <em>portakal</em> gördü mü?",a:"Model yalnızca elma ve muz örnekleriyle eğitildi, hiç <em>portakal örneği görmedi</em>. Portakal sınıfı ve örnekleri eklenip model yeniden eğitilmelidir.",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Elma",n:30},{ad:"Muz",n:30}],sonuc:[{ad:"Elma",yuzde:61},{ad:"Muz",yuzde:39}]}},
/* BTY.5.5.2 · Yapay zekâda etik, güvenlik ve gizlilik */
{o:2,d:1,s:"Sohbet robotuna adres",t:"Gizlilik",q:"Ali bir sohbet robotuna görseldeki mesajı yazıyor. Mesajında adını, soyadını ve ev adresini paylaşıyor. Ali’nin bu davranışı doğru mudur? Nedenini yazınız.",h:"Ad ve adres bizi <em>tanıtan</em> bilgilerdir…",a:"<em>Doğru değildir.</em> Ad-soyad ve adres <em>kişisel veridir</em>; yapay zekâ araçlarıyla paylaşılmamalıdır.",g:{tur:"telefon",baslik:"Sohbet Robotu",renk:"#7048e8",ogeler:[{tip:"sag",t:"Benim adım Ali Yılmaz. Adresim Çiçek Sokak No: 5. Bana yakın parkları söyler misin?",renk:"#ffe3e3"}]}},
{o:2,d:2,s:"Yapay zekâya yazdırılan ödev",t:"Etik",q:"Elif, Türkçe ödevi olan hikâyeyi tamamen bir yapay zekâ aracına yazdırıyor. Hikâyeyi kendisi yazmış gibi öğretmenine teslim ediyor ve yapay zekâdan yardım aldığını söylemiyor. Elif’in davranışı hangi etik ilkeye aykırıdır?",h:"Emeği aslında <em>kime</em> ait?",a:"<em>Dürüstlük</em> ilkesine (ve şeffaflığa) aykırıdır. Yapay zekânın yaptığını kendi emeği gibi göstermiştir."},
{o:2,d:2,s:"Ünlünün sahte videosu",t:"Sahte İçerik",q:"Sosyal medyada ünlü bir futbolcunun futbolu bıraktığını söylediği bir video hızla yayılıyor. Daha sonra futbolcu böyle bir şey söylemediğini, videonun yapay zekâ ile hazırlandığını açıklıyor. Bu tür videolarla karşılaşınca ne yapmalıyız?",h:"Her video <em>gerçek</em> olmayabilir…",a:"Videoyu hemen paylaşmamalı, <em>güvenilir kaynaklardan doğrulamalıyız</em>. Yapay zekâ ile hazırlanmış sahte (deepfake) video olabilir.",g:{tur:"telefon",baslik:"Sosyal Medya",ogeler:[{tip:"video",t:"ŞOK! Ünlü futbolcu futbolu bırakıyor!",renk:"#adb5bd"},{tip:"not",t:"1 milyon paylaşım"}]}},
{o:2,d:3,s:"Kamera isteyen hesap makinesi",t:"Güvenlik",q:"Can telefonuna bir hesap makinesi uygulaması indiriyor. Uygulama açılırken görseldeki gibi kamera, rehber ve konum izni istiyor. Can bu izinleri vermeli midir? Nedenini yazınız.",h:"Hesap yapmak için <em>kameraya</em> gerek var mı?",a:"<em>Vermemelidir.</em> Hesap makinesinin bu izinlere ihtiyacı yoktur; gereksiz izinler <em>kişisel verilerin</em> toplanmasına yol açabilir.",g:{tur:"telefon",baslik:"Hesap Makinesi",renk:"#495057",ogeler:[{tip:"not",t:"Bu uygulama şunlara erişmek istiyor:"},{tip:"alan",ad:"Kamera",deger:"İzin ver?",uyari:1},{tip:"alan",ad:"Rehber",deger:"İzin ver?",uyari:1},{tip:"alan",ad:"Konum",deger:"İzin ver?",uyari:1}]}},
{o:2,d:2,f:1,s:"Ödevlerde yapay zekâ",t:"Fikir Sorusu",q:"Bazı öğrenciler ödev hazırlarken yapay zekâ araçlarından yardım alıyor. Bazı öğretmenler buna izin verirken bazıları izin vermiyor. Sizce öğrencilerin ödevlerinde yapay zekâ araçlarını kullanmasına izin verilmeli mi? Nedenini yazınız.",h:"<em>Öğrenmeye</em> yardım mı eder, engel mi olur?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* BTY.5.6.1 · Problem, girdi-çıktı ve algoritma */
{o:3,d:1,s:"Kek tarifi",t:"Algoritma",q:"Mert’in annesi ona kek yapmayı görseldeki gibi adım adım anlatan bir tarif veriyor. Mert adımları sırayla uygulayınca kek hazır oluyor. Bir problemi çözmek için sırayla izlenen bu adımlara ne ad verilir?",h:"Bilgisayarlar da işleri bu <em>adımlarla</em> yapar…",a:"<em>Algoritma</em>",g:{tur:"sira",baslik:"Kek tarifi",etiket:"adım",bloklar:["Yumurta ve\nşekeri çırp","Unu ekle","Kalıba dök","Fırında\npişir"]}},
{o:3,d:2,s:"Toplama programı",t:"Girdi – Çıktı",q:"Görseldeki program iki sayıyı topluyor. Kullanıcı 5 ve 3 sayılarını yazınca program ekrana 8 yazıyor. Bu programın girdileri ve çıktısı nedir?",h:"Kullanıcı ne <em>verdi</em>? Program ne <em>verdi</em>?",a:"<em>Girdiler:</em> 5 ve 3. <em>Çıktı:</em> 8.",g:{tur:"pencere",baslik:"Toplama Programı",renk:"#2b8a3e",govde:"belge",satirlar:[{t:"Birinci sayı: 5"},{t:"İkinci sayı: 3"},{t:"Sonuç: 8",kalin:1,boyut:15}]}},
{o:3,d:2,s:"Karışan diş fırçalama adımları",t:"Doğrusal Mantık",q:"Ali diş fırçalama algoritmasını görseldeki gibi yazmış. Ancak adımların sırasında hata var ve bu sırayla dişler fırçalanamaz. Algoritmanın doğru sıralamasını yazınız.",h:"Macunu sürmek için önce fırça <em>elinde</em> olmalı…",a:"Fırçayı eline al – Macunu fırçaya sür – Dişlerini fırçala – Ağzını çalkala.",g:{tur:"sira",baslik:"Ali’nin algoritması",etiket:"adım",bloklar:["Dişlerini\nfırçala","Macunu\nfırçaya sür","Fırçayı\neline al","Ağzını\nçalkala"]}},
{o:3,d:3,s:"Tahta nöbetçisi",t:"Problem",q:"Sınıfta her sabah tahtayı kimin sileceği tartışılıyor. Öğretmen, her gün nöbetçi öğrenciyi söyleyen bir program yazılmasını istiyor. Bu problemin girdisi ve çıktısı ne olabilir?",h:"Program hangi bilgileri <em>kullanır</em>? Sonunda ne <em>söyler</em>?",a:"<em>Girdi:</em> sınıf listesi ve günün tarihi. <em>Çıktı:</em> o günün nöbetçi öğrencisinin adı."},
/* BTY.5.6.1 · Akış şeması */
{o:4,d:1,s:"Oval şekiller",t:"Akış Şeması",q:"Görselde el yıkama algoritmasının akış şeması verilmiştir. Şemanın en başında ve en sonunda işaretli şekiller vardır. Bu şekiller akış şemasında neyi gösterir?",h:"Algoritma nerede <em>başlar</em>, nerede <em>biter</em>?",a:"<em>Başla ve Bitir</em> adımlarını gösterir (oval şekil).",g:{tur:"akis",adimlar:[{t:"Başla",tip:"bas",vurgu:1},{t:"Ellerini ıslat",tip:"islem"},{t:"Sabunla",tip:"islem"},{t:"Durula",tip:"islem"},{t:"Bitir",tip:"bas",vurgu:1}]}},
{o:4,d:2,s:"Geçti mi, kaldı mı?",t:"Karar Adımı",q:"Görseldeki akış şeması bir öğrencinin dersten geçip geçmediğini buluyor. Şemada eşkenar dörtgen ile bir soru soruluyor. Notu 40 olan bir öğrenci için ekrana ne yazılır?",h:"40, 50’den büyük ya da eşit mi? <em>Hayır</em> yolunu izle…",a:"<em>“Kaldı”</em> yazılır. (40, 50’den küçük olduğu için Hayır yoluna gidilir.)",g:{tur:"akis",adimlar:[{t:"Başla",tip:"bas"},{t:"Notu al",tip:"gc"},{t:"Not 50 ve üstü mü?",tip:"karar",hayir:"“Kaldı” yaz"},{t:"“Geçti” yaz",tip:"gc"},{t:"Bitir",tip:"bas"}]}},
/* BTY.5.6.2 · Algoritmayı test etme ve hata ayıklama */
{o:5,d:1,s:"Duvardan geçen kedi",t:"Hata Ayıklama",q:"Kerem’in yaptığı labirent oyununda kedi duvarlardan geçiyor. Kerem programını tekrar tekrar deneyerek hatanın nerede olduğunu buluyor ve düzeltiyor. Programdaki hataları bulup düzeltme işlemine ne ad verilir?",h:"İngilizcede “debugging” denir…",a:"<em>Hata ayıklama</em>"},
{o:5,d:2,s:"Yanlış ortalama",t:"Test Etme",q:"Defne iki sayının ortalamasını bulan algoritmayı görseldeki gibi yazdı. Algoritmayı 4 ve 6 sayılarıyla test edince sonuç 5 yerine 3,33 çıktı. Hatalı adım hangisidir? Nasıl düzeltilmelidir?",h:"İki sayının ortalaması için toplam <em>kaça</em> bölünür?",a:"“Toplamı 3’e böl” adımı hatalıdır. Toplam <em>2’ye</em> bölünmelidir.",g:{tur:"akis",adimlar:[{t:"Başla",tip:"bas"},{t:"İki sayıyı al",tip:"gc"},{t:"Sayıları topla",tip:"islem"},{t:"Toplamı 3’e böl",tip:"islem"},{t:"Sonucu yaz",tip:"gc"},{t:"Bitir",tip:"bas"}]}},
/* BTY.5.6.3 · Değişken, sabit ve operatörler */
{o:6,d:1,s:"Artan puan",t:"Değişken",q:"Selin bir elma toplama oyunu yapıyor. Görseldeki gibi oyunun başında puan 0 oluyor, kedi her elmaya dokunduğunda puan 1 artıyor. Değeri oyun boyunca değişen “puan” hangi program bileşenidir?",h:"Değeri <em>değişebilen</em> bilgi kutusu…",a:"<em>Değişken</em>",g:{tur:"pencere",baslik:"Elma Toplama Oyunu",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Algılama","#5cb1d6"],["Değişkenler","#ff8c1a"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"puan’ı 0 yap",renk:"#ff8c1a",vurgu:1},{t:"sürekli tekrarla",renk:"#ffbf00"},{t:"eğer elmaya dokunuyor ise",renk:"#ffbf00",girinti:1},{t:"puan’ı 1 artır",renk:"#ff8c1a",girinti:2}]}},
{o:6,d:2,s:"Hiç değişmeyen 7",t:"Sabit",q:"Bir program, girilen hafta sayısının kaç gün ettiğini buluyor. Bunun için hafta sayısını her zaman 7 ile çarpıyor; 7 sayısı programda hiç değişmiyor. Programda değeri hiç değişmeyen bu 7 sayısına ne ad verilir?",h:"<em>Değişken</em>in tersi…",a:"<em>Sabit</em>. (Çarpma işlemi ise matematiksel bir operatördür.)"},
/* BTY.5.6.3 · Karar ve döngü yapıları */
{o:7,d:1,s:"Kare çizen kedi",t:"Döngü",q:"Kedi kuklası görseldeki bloklarla bir kare çiziyor. Aynı iki bloğu dört kez alt alta eklemek yerine işaretli “4 kez tekrarla” bloğu kullanılmış. Bu blok hangi yapıya örnektir?",h:"Bir işi <em>tekrar tekrar</em> yapmak…",a:"<em>Döngü</em> (tekrar yapısı).",g:{tur:"pencere",baslik:"Kare Çizme",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Hareket","#4c97ff"],["Kontrol","#ffbf00"],["Kalem","#0fbd8c"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"kalemi bastır",renk:"#0fbd8c"},{t:"4 kez tekrarla",renk:"#ffbf00",vurgu:1},{t:"100 adım git",renk:"#4c97ff",girinti:1},{t:"90 derece dön",renk:"#4c97ff",girinti:1}]}},
{o:7,d:2,s:"Yağmur varsa şemsiye",t:"Karar Yapısı",q:"Görseldeki program hava durumuna göre farklı mesajlar veriyor. Hava yağmurluysa kedi “Şemsiyeni al!”, değilse “Güneş gözlüğünü al!” diyor. Programın duruma göre farklı işlem yapmasını sağlayan bu yapıya ne ad verilir?",h:"“<em>Eğer</em> … ise … değilse …”",a:"<em>Karar (koşul)</em> yapısı.",g:{tur:"pencere",baslik:"Hava Durumu",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Görünüm","#9966ff"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"eğer hava = yağmurlu ise",renk:"#ffbf00"},{t:"Şemsiyeni al! de",renk:"#9966ff",girinti:1},{t:"değilse",renk:"#ffbf00"},{t:"Güneş gözlüğünü al! de",renk:"#9966ff",girinti:1}]}},
/* BTY.5.6.4 · Blok tabanlı kodlama ortamı */
{o:8,d:1,s:"Programı başlatan blok",t:"Bloklar",q:"Görseldeki programda işaretli blok olmadan kedi hiç hareket etmiyor. Bu blok hangi kategoridedir ve programda ne işe yarar?",h:"Rengi <em>sarı-turuncu</em>…",a:"<em>Olaylar</em> kategorisindedir. Yeşil bayrağa tıklanınca <em>programı başlatır</em>.",g:{tur:"pencere",baslik:"Scratch",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Hareket","#4c97ff"],["Görünüm","#9966ff"],["Ses","#cf63cf"],["Olaylar","#ffab19"],["Kontrol","#ffbf00"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1,vurgu:1},{t:"10 adım git",renk:"#4c97ff"},{t:"Merhaba! de",renk:"#9966ff"}]}},
{o:8,d:2,s:"Kedinin yürüdüğü alan",t:"Arayüz",q:"Zeynep blok tabanlı ortamda kedinin yürüyüp “Merhaba!” dediği bir program yaptı. Yeşil bayrağa tıklayınca kedi ekranın sağ üstündeki alanda yürüyor. Programın sonucunun görüldüğü bu alana ne ad verilir?",h:"Tiyatroda oyuncuların oynadığı yer…",a:"<em>Sahne</em>. (Sahnedeki kedi ise bir <em>kukla</em>dır.)"},
/* BTY.5.6.4 · Blok tabanlı ortamda program geliştirme */
{o:9,d:2,s:"Plansız labirent oyunu",t:"Planlama",q:"Ahmet bir labirent oyunu yapmak istiyor. Hiç plan yapmadan rastgele bloklar eklemeye başlıyor ve oyun bir türlü istediği gibi çalışmıyor. Ahmet blokları eklemeden önce ne yapmalıydı?",h:"İyi bir program önce <em>kâğıt üzerinde</em> başlar…",a:"<em>Planlama</em> yapmalıydı: oyunun amacını, kuklaları ve kuralları belirlemeli, algoritma ya da akış şeması hazırlamalıydı."},
{o:9,d:3,s:"Oyunları değerlendirme",t:"Değerlendirme",q:"Sınıfta öğrencilerin blok tabanlı ortamda yaptığı oyunlar değerlendirilecek. Öğretmen her oyuna aynı ölçütlerle puan vermek istiyor. Bir oyunu değerlendirirken kullanılabilecek iki ölçüt yazınız.",h:"Oyun <em>çalışıyor</em> mu? <em>Kolay</em> mı oynanıyor?",a:"Örnek: <em>Amaca uygun</em> çalışıyor mu? <em>Hatasız</em> mı? <em>Kolay kullanılıyor</em> mu? <em>Özgün</em> mü?"},
{o:9,d:2,f:1,s:"Herkes kodlama öğrenmeli mi?",t:"Fikir Sorusu",q:"Okulda kodlama kulübü açılıyor. Bazı öğrenciler kodlamanın herkes için gerekli olduğunu, bazıları ise yalnızca bilgisayarcı olmak isteyenlerin öğrenmesi gerektiğini söylüyor. Sizce herkes kodlama öğrenmeli mi? Nedenini yazınız.",h:"Kodlama yalnızca <em>bilgisayar</em> için mi faydalı?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"}];
