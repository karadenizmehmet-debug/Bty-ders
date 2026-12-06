/* ============================================================
   7. Sınıf Yapay Zekâ · 2. Dönem 2. Yazılı (2. dönemin tüm konuları)
   Bu dosya yalnızca İÇERİK içerir (özet, sözlük, sorular).
   Tasarım ve kod: /motor/motor.js + /motor/motor.css
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const BILGI={
 ders:"7. Sınıf Yapay Zekâ",           // üst çubukta ve PDF başlığında
 sinav:"2. Dönem 2. Yazılı",
 emoji:"🤖",
 baslik:"Yapay Zekâ",         // açılış ekranındaki büyük başlık
 pdfBaslik:"Yapay Zekâ",      // PDF üst bilgisindeki ders adı
 dosya:"YZ7_2D2Y"         // PDF dosya adı ön eki
};

/* ---------- ÖĞRENME ÇIKTILARI (2. Dönem 2. Yazılı · eşit dağılım) ---------- */
const OC=["YZU1.3.1","YZU1.3.1","YZU1.3.1","YZU1.3.1","YZU1.3.2","YZU1.3.2","YZU1.3.2","YZU1.3.2"];
const OCN=["Model girdileri için uygun araçlar","Girdiler hakkında bilgi bulma","Girdileri doğrulama","Girdileri kaydetme","Gerçek hayattan problem belirleme","Model oluşturma","Modeli uygulama","Süreç ve sonuçları değerlendirme"];
const SEN=[1,2,1,1,1,2,1,1]; /* 10 soruluk sınav dağılımı */

/* ---------- KONU ÖZETİ ---------- */
// [başlık, giriş, kartlar, konu no]  kart: [emoji, başlık, açıklama, örnek]
const S=[
["Model Girdileri ve Araçlar 🧰","Bir yapay zekâ modeli girdilerden (verilerden) öğrenir. Girdinin türüne göre uygun aracı seçeriz.",[
["📥","Girdi","Modelin öğrenmesi için verilen veridir: görüntü, ses, metin ya da sayı.","Maske takan ve takmayan yüz fotoğrafları."],
["📷","Görüntü İçin","Kamera, fotoğraf makinesi, tarayıcı (scanner) kullanılır.","Yaprak fotoğrafları çekmek."],
["🎙️","Ses İçin","Mikrofon ve ses kayıt uygulaması kullanılır.","Kuş seslerini kaydetmek."],
["🌡️","Sayısal Veri İçin","Sensörler, anket ve formlar kullanılır.","Sınıfın sıcaklığını ölçen sensör."],
["🗂️","Hazır Veri Setleri","Güvenilir kurumların paylaştığı açık veri setleri kullanılabilir.","Resmî kurumların açık veri portalları."],
["🎯","Uygun Araç","Araç; veri türüne, problemin amacına ve imkânlara göre seçilir.","Ses modeli için kamera değil mikrofon."]],0],
["Girdiler Hakkında Bilgi Bulma 🔎","Modeli eğitmeden önce hangi verilere ihtiyaç olduğunu ve nereden bulunacağını araştırırız.",[
["❓","Ne Gerekli?","Problemi çözmek için hangi verilerin gerektiği belirlenir.","Çini motiflerini tanımak için motif fotoğrafları."],
["🏛️","Güvenilir Kaynak","Bilgiler müze, üniversite, resmî kurum gibi doğrulanabilir kaynaklardan alınır.","Müzenin resmî sitesi."],
["🏷️","Sınıf ve Etiket","Verilerin hangi gruplara ayrılacağı ve nasıl etiketleneceği belirlenir.","“Lale motifi”, “Rumi motifi”."],
["🔢","Yeterli Sayı","Her sınıf için yeterli ve birbirine yakın sayıda örnek planlanır.","Her sınıfa en az 30 örnek."],
["🌈","Çeşitlilik","Farklı açı, ışık, kişi ve ortamlardan örnekler toplanır.","Gece ve gündüz çekilmiş fotoğraflar."],
["👥","İş Birliği","Görevler paylaşılır; bulunan bilgiler grupla karşılaştırılır.","Herkes bir sınıfın örneklerini toplar."]],1],
["Girdileri Doğrulama ✅","Toplanan veriler kullanılmadan önce kontrol edilir. Yanlış veri, yanlış model demektir.",[
["🏷️","Doğru Etiket","Her örnek doğru sınıfa konmalıdır.","Kedi resmi “köpek” klasöründe olmamalı."],
["🧹","Hatalı ve Tekrar Eden Veri","Bulanık, ilgisiz ya da aynı olan örnekler ayıklanır.","Aynı fotoğrafın 10 kopyası silinir."],
["⚖️","Dengeli Veri","Sınıflardaki örnek sayıları birbirine yakın olmalıdır.","40 elma – 5 armut dengesizdir."],
["🔍","Kaynak Kontrolü","Bilginin kaynağı güvenilir ve doğrulanabilir mi diye bakılır.","Bilgiyi iki kaynakta karşılaştırmak."],
["🗓️","Güncellik","Veriler bugünkü durumu yansıtmalıdır.","Eski trafik verisi yerine güncel veri."],
["🔒","İzin ve Gizlilik","Kişisel veriler izinsiz kullanılmaz (KVKK).","Arkadaşının fotoğrafı için izin almak."]],2],
["Girdileri Kaydetme 💾","Doğrulanan veriler düzenli kaydedilir; böylece kolayca bulunur ve tekrar kullanılır.",[
["📁","Klasörleme","Her sınıfın örnekleri kendi adını taşıyan klasöre konur.","“maskeli” ve “maskesiz” klasörleri."],
["🏷️","Dosya Adı","Dosyalara anlaşılır ve düzenli adlar verilir.","maskeli_01.jpg, maskeli_02.jpg"],
["📊","Veri Tablosu","Örnek no, sınıf, kaynak ve tarih bir tabloya yazılır.","Tablolama programında veri listesi."],
["📝","Kaynak Notu","Verinin nereden alındığı not edilir.","“Fotoğraf: kendi çekimimiz, 12 Mart.”"],
["☁️","Yedekleme","Veriler kaybolmasın diye ikinci bir yere kopyalanır.","Bulut ya da harici disk."]],3],
["Gerçek Hayattan Problem 🌍","Yapay zekâ modeli, gerçek hayattaki bir problemi çözmek ya da bir riski önlemek için geliştirilir.",[
["🔍","Problemi Gözlemle","Çevremizde yapay zekâ ile kolaylaşabilecek durumlar aranır.","Kantinde çöplerin yanlış kutuya atılması."],
["🎯","Amacı Yaz","Modelin ne yapacağı tek cümleyle yazılır.","“Atığın plastik mi kâğıt mı olduğunu söylesin.”"],
["🧠","YZ’ye Uygun mu?","Problem, örneklerle öğrenilebilecek bir sınıflandırma olmalıdır.","Görüntüden atık türünü tanımak."],
["🏺","Kültürel Mirasımız","Kültürel mirasımızla ilgili problemler de seçilebilir.","Çini ve kilim motiflerini tanıyan model."],
["⚠️","Riskleri Düşün","Model yanılırsa ne olur? Kimin verisi kullanılıyor?","Yüz fotoğrafı yerine nesne fotoğrafı seçmek."]],4],
["Model Oluşturma 🏗️","Blok tabanlı ortamda ya da model eğitme aracında girdilerle bir model oluşturulur.",[
["🧩","Model Türü","Probleme göre görüntü, ses ya da poz (vücut hareketi) modeli seçilir.","Atıklar için görüntü modeli."],
["🏷️","Sınıfları Ekle","Modelin ayıracağı gruplar oluşturulur.","Plastik, Kâğıt, Cam."],
["📸","Örnekleri Yükle","Doğrulanmış ve kaydedilmiş örnekler sınıflara yüklenir.","Klasördeki fotoğrafları eklemek."],
["🏋️","Eğit","Model örneklerden öğrenir.","“Modeli Eğit” düğmesi."],
["🧪","Test Et","Model, eğitimde kullanılmayan yeni örneklerle denenir.","Yeni bir şişe fotoğrafı göstermek."],
["📊","Güven Oranı","Modelin tahminden ne kadar emin olduğunu gösterir.","“Plastik: %91”."]],5],
["Modeli Uygulama ▶️","Eğitilen model blok tabanlı ortamda bir uygulamaya dönüştürülür.",[
["🔌","Modeli Bağla","Model, blok tabanlı ortamdaki makine öğrenmesi bölümüne aktarılır.","PictoBlox, mBlock."],
["⚡","Olay","Uygulamanın ne zaman çalışacağı belirlenir.","Yeşil bayrağa tıklanınca."],
["🔀","Karar","Modelin sonucuna göre farklı işler yapılır.","Eğer sınıf = Plastik ise “Sarı kutuya at!” de."],
["🎚️","Eşik","Yalnızca güven oranı yüksekse tepki verilir.","Güven > %80 ise."],
["🎭","Çıktı","Kukla konuşur, ses çalar, ışık yanar.","Kuklanın doğru kutuyu söylemesi."]],6],
["Süreci ve Sonuçları Değerlendirme 📋","Model ve geliştirme süreci ölçütlere göre değerlendirilir, gerekirse iyileştirilir.",[
["🎯","Doğruluk","Test örneklerinin kaçının doğru tanındığına bakılır.","20 testten 18’i doğru: %90."],
["🔀","Karıştırılan Sınıflar","Model hangi sınıfları birbirine karıştırıyor?","Cam şişe ile plastik şişe."],
["🔧","İyileştirme","Karıştırılan sınıflara daha çok ve çeşitli örnek eklenir, model yeniden eğitilir.","Farklı ışıkta cam fotoğrafları."],
["👥","Süreç","İş bölümü, zaman kullanımı ve iletişim değerlendirilir.","Öz ve akran değerlendirme formu."],
["⚖️","Etik ve Risk","Model kimseye haksızlık yapıyor mu? Gizlilik korundu mu?","Kişisel veri kullanılmadı."]],7]];

/* ---------- SÖZLÜK ---------- */
const W=[
["Açık Veri","Herkesin kullanımına izin verilen veri.","Kurumların paylaştığı veri setleri."],
["Akran Değerlendirmesi","Arkadaşların çalışmayı değerlendirmesi.","Değerlendirme formu."],
["Basit Yapay Zekâ Modeli","Az sayıda sınıfı tanıyan, örneklerle eğitilen model.","Maskeli – maskesiz."],
["Dengeli Veri","Sınıflarda birbirine yakın sayıda örnek olması.","Her sınıfa 40 örnek."],
["Doğruluk","Testlerin ne kadarının doğru tanındığı.","20’de 18 = %90."],
["Eğitim","Modelin örneklerden öğrenmesi.","“Modeli Eğit” düğmesi."],
["Eşik Değeri","Tepki için gereken en düşük güven oranı.","%80."],
["Etiket","Bir örneğin hangi sınıfa ait olduğunu gösteren ad.","“Plastik”."],
["Girdi","Modelin öğrenmesi için verilen veri.","Yaprak fotoğrafları."],
["Güven Oranı","Modelin tahminden ne kadar emin olduğu.","%91."],
["KVKK","Kişisel Verilerin Korunması Kanunu.","İzinsiz fotoğraf kullanmamak."],
["Problem Tanımlama","Çözülecek sorunun ve amacın açıkça yazılması.","Atıkları ayıran model."],
["Sensör","Isı, ışık, nem gibi değerleri ölçen parça.","Sıcaklık sensörü."],
["Sınıf","Modelin ayırdığı gruplardan her biri.","Plastik, Kâğıt."],
["Test","Modelin yeni örneklerle denenmesi.","Yeni bir fotoğraf göstermek."],
["Veri Doğrulama","Verilerin doğru, güvenilir ve uygun olup olmadığını kontrol etme.","Yanlış klasördeki fotoğrafı düzeltmek."],
["Veri Kaydetme","Verileri düzenli biçimde saklama.","Sınıf adlı klasörler."],
["Veri Seti","Bir amaç için toplanmış örneklerin tamamı.","500 atık fotoğrafı."],
["Veri Toplama","Modele gerekli örneklerin bir araya getirilmesi.","Kuş seslerini kaydetmek."],
["Yedekleme","Verinin ikinci bir yere kopyalanması.","Harici disk, bulut."]];
const WP=12,WN=Math.ceil(W.length/WP);

/* ---------- SORULAR (açık uçlu / kısa cevaplı) ---------- */
// o: konu grubu (OC sırası), d: 1 basit, 2 orta, 3 zor, f: fikir sorusu, g: soru görseli (motor/gorsel.js)
const Q=[
/* YZU1.3.1 · Model girdileri için uygun araçlar */
{o:0,d:1,s:"Kuş sesleri",t:"Uygun Araç",q:"Defne bahçedeki kuşları seslerinden tanıyan bir model yapmak istiyor. Bunun için farklı kuşların seslerini toplaması gerekiyor. Defne bu girdileri toplamak için hangi aracı kullanmalıdır?",h:"Sesi <em>kaydeden</em> araç…",a:"<em>Mikrofon</em> (ses kayıt uygulaması)."},
{o:0,d:1,s:"Hasta yapraklar",t:"Girdi Türü",q:"Bir grup, domates yapraklarının hasta olup olmadığını tanıyan bir model geliştirecek. Model yaprakların görüntüsüne bakarak karar verecek. Bu modelin girdisi hangi türdedir ve hangi araçla toplanır?",h:"Model neye <em>bakarak</em> karar veriyor?",a:"Girdi <em>görüntüdür</em>; <em>kamera</em> (fotoğraf makinesi, telefon kamerası) ile toplanır.",g:{tur:"cizim",liste:[{ad:"tarla",yazi:"Domates tarlası"}]}},
{o:0,d:2,s:"Sınıfın sıcaklığı",t:"Sayısal Girdi",q:"Ece, sınıfın havasının ne zaman çok ısındığını tahmin eden bir model yapmak istiyor. Bunun için her saat sınıfın sıcaklık değerini kaydetmesi gerekiyor. Ece bu sayısal girdileri hangi araçla toplayabilir?",h:"Sıcaklığı <em>ölçen</em> parça…",a:"<em>Sıcaklık sensörü</em> (termometre) ile; değerleri bir tabloya kaydeder."},
{o:0,d:3,s:"Yanlış araç",t:"Araç Seçimi",q:"Mert, öğrencilerin el hareketlerini (alkış, el sallama) tanıyan bir model yapacak. Arkadaşı girdileri mikrofonla toplamayı öneriyor. Bu araç seçimi uygun mudur? Nedenini yazınız.",h:"El hareketi <em>görülür</em> mü, <em>duyulur</em> mu?",a:"<em>Uygun değildir.</em> El hareketleri <em>görüntü</em> verisidir; <em>kamera</em> kullanılmalıdır. (Alkış sesi için mikrofon olabilir ama el sallama duyulmaz.)"},
/* YZU1.3.1 · Girdiler hakkında bilgi bulma */
{o:1,d:1,s:"Motif fotoğrafları",t:"Bilgi Bulma",q:"7/A sınıfı, çini motiflerini tanıyan bir model yapacak. Grup, lale ve rumi motiflerinin fotoğraflarını bulmak için internette araştırma yapıyor. Fotoğrafları ve bilgileri hangi tür kaynaklardan almalıdırlar?",h:"Bilgisi <em>doğrulanabilir</em> kurumlar…",a:"<em>Güvenilir kaynaklardan</em>: müzelerin, üniversitelerin, Kültür ve Turizm Bakanlığının resmî sitelerinden ya da kendi çektikleri fotoğraflardan."},
{o:1,d:2,s:"Hep aynı açı",t:"Çeşitlilik",q:"Burak kedileri tanıyan bir model için görseldeki gibi kedi fotoğraflarının hepsini önden ve aynı odada çekti. Model test edilirken yandan çekilmiş bir kediyi tanıyamadı. Burak veri toplarken neye dikkat etmeliydi?",h:"Fotoğraflar birbirine çok <em>benziyor</em>…",a:"<em>Çeşitliliğe</em>: farklı açılardan, farklı ışık ve ortamlarda, farklı kedilerin fotoğraflarını toplamalıydı.",g:{tur:"veriseti",egitim:[["kedi",8]],sutun:4,test:"kedi",testYazi:"Yandan",cevap:"Tanıyamadım"}},
{o:1,d:2,s:"Kaç örnek?",t:"Yeterli Sayı",q:"Bir grup, maske takıp takmadığını tanıyan bir model yapacak. Grup “maskeli” sınıfı için 3, “maskesiz” sınıfı için 3 fotoğraf toplamayı planlıyor. Bu plan uygun mudur? Nedenini yazınız.",h:"Model bu kadar az örnekten <em>öğrenebilir</em> mi?",a:"<em>Uygun değildir.</em> Model iyi öğrenmek için her sınıfta <em>çok sayıda ve çeşitli</em> örneğe ihtiyaç duyar."},
{o:1,d:3,s:"Sınıflara karar vermek",t:"Sınıf ve Etiket",q:"Okulun kantininde atıklar yanlış kutulara atılıyor. Bir grup, atığın türünü tanıyan bir model için veri toplayacak. Toplamaya başlamadan önce hangi sınıfları (etiketleri) belirlemeleri gerekir? Örnek veriniz.",h:"Kantinde hangi tür <em>atık kutuları</em> var?",a:"Örnek: <em>Plastik, Kâğıt, Cam</em> (ve Organik). Her fotoğraf bu sınıflardan birine etiketlenir."},
/* YZU1.3.1 · Girdileri doğrulama */
{o:2,d:1,s:"Yanlış klasördeki kedi",t:"Doğru Etiket",q:"Can, köpek fotoğraflarını “kopekler” klasörüne koyarken görseldeki gibi bir kedi fotoğrafını da yanlışlıkla bu klasöre atmış. Model bu klasörle eğitilirse ne olabilir?",h:"Model bu kediyi <em>ne</em> sanarak öğrenir?",a:"Model kediyi köpek sanarak <em>yanlış öğrenir</em>; tahminleri bozulabilir. Yanlış etiketli örnek düzeltilmelidir.",g:{tur:"klasor",genislik:300,paneller:[{baslik:"kopekler",sutun:3,ogeler:["kopek_01.jpg","kopek_02.jpg",{ad:"kedi_07.jpg",vurgu:1},"kopek_03.jpg"]}]}},
{o:2,d:2,s:"Aynı fotoğrafın kopyaları",t:"Tekrar Eden Veri",q:"Zeynep, “elma” sınıfına 30 örnek yüklemek istiyor. Elinde yalnızca 3 elma fotoğrafı olduğu için her birini 10 kez kopyalıyor. Bu yöntem doğru mudur? Nedenini yazınız.",h:"Model <em>yeni</em> bir şey öğrenir mi?",a:"<em>Doğru değildir.</em> Kopyalar modele yeni bilgi vermez; model yalnızca o 3 elmayı ezberler. <em>Farklı ve çeşitli</em> fotoğraflar toplanmalıdır."},
{o:2,d:2,s:"Arkadaşının fotoğrafı",t:"İzin ve Gizlilik",q:"Ali, yüz ifadelerini tanıyan bir model için sınıf arkadaşlarının fotoğraflarını onlara sormadan çekiyor ve internetteki bir siteye yüklüyor. Ali’nin bu davranışı neden yanlıştır?",h:"Yüz fotoğrafı <em>kişisel veridir</em>…",a:"Yüz fotoğrafları <em>kişisel veridir</em>; kişilerin <em>izni olmadan</em> kullanılamaz ve paylaşılamaz (KVKK)."},
{o:2,d:3,s:"Dengesiz veri",t:"Dengeli Veri",q:"Bir grup atık sınıflandırma modeli için görseldeki sayıda örnek topladı. Grup verileri doğrularken bir sorun fark ediyor. Bu verilerdeki sorun nedir? Nasıl düzeltilmelidir?",h:"Sınıflardaki sayıları <em>karşılaştır</em>…",a:"Veri <em>dengesizdir</em>: Cam sınıfında çok az örnek var. Cam için de <em>yaklaşık 40 çeşitli örnek</em> toplanmalıdır.",g:{tur:"grafik",baslik:"Sınıflardaki örnek sayısı",etiket:["Plastik","Kâğıt","Cam"],deger:[40,38,4],birim:"örnek",renk:"#7048e8"}},
{o:2,d:2,f:1,s:"İnternetten hazır veri",t:"Fikir Sorusu",q:"Bazı öğrenciler model için verileri kendilerinin toplaması gerektiğini, bazıları ise internetteki hazır veri setlerinin daha iyi olduğunu düşünüyor. Sizce bir yapay zekâ modeli için verileri kendimiz mi toplamalıyız, hazır veri setlerini mi kullanmalıyız? Nedenini yazınız.",h:"Kendi verimiz <em>problemimize uygun</em>… Hazır veri <em>hızlı</em>…",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"},
/* YZU1.3.1 · Girdileri kaydetme */
{o:3,d:1,s:"Karışık masaüstü",t:"Kaydetme",q:"Görselde bir grubun model için topladığı fotoğrafların masaüstünde nasıl durduğu gösterilmiştir. Hangi fotoğrafın hangi sınıfa ait olduğu anlaşılmıyor. Grup bu verileri nasıl düzenli kaydedebilir?",h:"<em>Klasör</em> ve dosya <em>adları</em>…",a:"Her sınıf için <em>ayrı klasör</em> açmalı (ör. “plastik”, “kâğıt”) ve dosyalara <em>anlaşılır adlar</em> vermelidir (ör. plastik_01.jpg).",g:{tur:"klasor",genislik:340,paneller:[{baslik:"Masaüstü",sutun:4,ogeler:["IMG_2031.jpg","resim(5).jpg","yeni.jpg","IMG_2032.jpg","foto.png","asd.jpg"]}]}},
{o:3,d:2,s:"Veri tablosu",t:"Veri Tablosu",q:"Grup, topladığı fotoğrafları görseldeki gibi bir tabloya kaydediyor. Tabloda her fotoğrafın sınıfı ve kaynağı yazılıyor. Verilerin kaynağını kaydetmek neden önemlidir?",h:"Bilgiyi daha sonra <em>kontrol</em> etmek gerekirse…",a:"Verinin <em>nereden alındığı</em> bilinir; güvenilirliği kontrol edilebilir, izin ve telif durumu takip edilir.",g:{tur:"tablo",veri:[["No","Dosya","Sınıf","Kaynak"],["1","plastik_01.jpg","Plastik","Kendi çekimimiz"],["2","kagit_01.jpg","Kâğıt","Kendi çekimimiz"],["3","cam_01.jpg","Cam","?"]],gen:[40,120,70,130]}},
{o:3,d:2,s:"Bozulan bilgisayar",t:"Yedekleme",q:"Selin’in grubu iki hafta boyunca 300 fotoğraf topladı ve hepsini yalnızca okul bilgisayarına kaydetti. Bilgisayar bozulunca bütün veriler kayboldu. Bu durumu önlemek için ne yapmalıydılar?",h:"Verinin <em>ikinci</em> bir kopyası…",a:"Verileri <em>yedeklemeliydiler</em>: harici diske, USB belleğe ya da buluta da kaydetmeliydiler."},
{o:3,d:3,s:"Anlaşılır dosya adı",t:"Dosya Adı",q:"Bir grup kuş seslerini kaydediyor. Dosyaların adı “kayit1”, “kayit2”, “yeni kayit” gibi. Kayıtlarda serçe, güvercin ve karga sesleri var. Dosyalar için nasıl bir adlandırma kuralı önerirsiniz? Örnek yazınız.",h:"Dosya adı <em>sınıfı</em> ve <em>sırayı</em> göstersin…",a:"Sınıf adı + sıra numarası: <em>serce_01.mp3, guvercin_01.mp3, karga_01.mp3</em>. Böylece hangi kaydın hangi sınıfa ait olduğu hemen anlaşılır."},
/* YZU1.3.2 · Gerçek hayattan problem belirleme */
{o:4,d:2,s:"Yanlış kutuya atılan çöpler",t:"Problem Belirleme",q:"Okul kantininde öğrenciler atıkları çoğu zaman yanlış geri dönüşüm kutusuna atıyor. Bir grup bu sorunu yapay zekâ ile çözmek istiyor. Bu problemi çözecek modelin amacını bir cümleyle yazınız.",h:"Model neyi <em>tanıyacak</em>, ne <em>söyleyecek</em>?",a:"Örnek: “Kameraya gösterilen atığın <em>plastik, kâğıt ya da cam</em> olduğunu tanıyıp <em>hangi kutuya atılacağını söylesin</em>.”"},
{o:4,d:3,s:"Kültürel miras",t:"Problem Belirleme",q:"Müze gezisinde öğrenciler kilim ve çinilerdeki motiflerin adlarını bilmediklerini fark ediyor. Öğretmen bu durumla ilgili bir yapay zekâ modeli geliştirmelerini öneriyor. Bu problem için nasıl bir model geliştirilebilir? Kısaca açıklayınız.",h:"Model motifin <em>fotoğrafına</em> bakıp ne yapar?",a:"Motif fotoğraflarına bakıp motifin adını (ör. <em>lale, rumi, bereket</em>) söyleyen bir <em>görüntü sınıflandırma modeli</em> geliştirilebilir."},
/* YZU1.3.2 · Model oluşturma */
{o:5,d:1,s:"Modeli Eğit düğmesi",t:"Eğitim",q:"Grup, plastik ve kâğıt sınıflarına görseldeki gibi 40’ar fotoğraf yükledi. Şimdi modelin bu örneklerden öğrenmesi için mor düğmeye basacak. Modelin örneklerden öğrenmesine ne ad verilir?",h:"Düğmenin üstünde yazıyor: “Modeli …”",a:"<em>Eğitim</em> (modeli eğitmek).",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Plastik",n:40},{ad:"Kâğıt",n:40}],sonuc:[]}},
{o:5,d:2,s:"Eğitimde kullanılmayan fotoğraf",t:"Test",q:"Model eğitildikten sonra grup, eğitimde hiç kullanılmamış yeni bir plastik şişe fotoğrafını modele gösteriyor. Model görseldeki sonucu veriyor. Grubun yaptığı bu işleme ne ad verilir ve sonuç ne anlama gelir?",h:"Modeli <em>yeni</em> bir örnekle denemek…",a:"<em>Test</em> etmektir. Model şişeyi <em>%91 güvenle plastik</em> olarak doğru tanımıştır.",g:{tur:"pencere",baslik:"Model Eğitme Aracı",renk:"#7048e8",govde:"model",siniflar:[{ad:"Plastik",n:40},{ad:"Kâğıt",n:40}],sonuc:[{ad:"Plastik",yuzde:91},{ad:"Kâğıt",yuzde:9}]}},
{o:5,d:2,s:"Hangi model türü?",t:"Model Türü",q:"Beden eğitimi öğretmeni, öğrencilerin esneme hareketlerini doğru yapıp yapmadığını gösteren bir uygulama istiyor. Model, kameradaki kişinin kollarının ve bacaklarının duruşuna bakacak. Bu problem için hangi tür model seçilmelidir?",h:"Görüntü, ses ya da <em>vücut duruşu</em>…",a:"<em>Poz (vücut hareketi) modeli</em>."},
{o:5,d:3,s:"Eğitim fotoğrafıyla test",t:"Test",q:"Kerem modelini test ederken eğitimde kullandığı fotoğrafların aynısını gösteriyor. Model hepsini doğru tanıyınca Kerem modelinin mükemmel olduğuna karar veriyor. Kerem’in test yöntemi neden yanlıştır?",h:"Model o fotoğrafları <em>zaten</em> gördü…",a:"Model bu fotoğrafları <em>eğitimde zaten gördü</em>; bu yüzden gerçekten öğrenip öğrenmediği anlaşılmaz. Test, <em>daha önce görülmemiş yeni örneklerle</em> yapılmalıdır."},
/* YZU1.3.2 · Modeli uygulama */
{o:6,d:2,s:"Doğru kutuyu söyleyen kukla",t:"Modeli Uygulama",q:"Grup eğittiği modeli görseldeki bloklarla bir uygulamaya dönüştürdü. Uygulama, kameraya gösterilen atığı modelle tanıyor ve kukla bir mesaj veriyor. Kameraya kâğıt bir kutu gösterilince kukla ne der?",h:"“Eğer tanınan sınıf = <em>Kâğıt</em> ise” bloğunun içine bak…",a:"Kukla <em>“Mavi kutuya at!”</em> der.",g:{tur:"pencere",baslik:"Atık Asistanı",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Görünüm","#9966ff"],["Makine Öğrenmesi","#0fbd8c"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"sürekli tekrarla",renk:"#ffbf00",girinti:0},{t:"eğer tanınan sınıf = Plastik ise",renk:"#ffbf00",girinti:1},{t:"Sarı kutuya at! de",renk:"#9966ff",girinti:2},{t:"eğer tanınan sınıf = Kâğıt ise",renk:"#ffbf00",girinti:1},{t:"Mavi kutuya at! de",renk:"#9966ff",girinti:2}]}},
{o:6,d:3,s:"Eşik değeri",t:"Eşik",q:"Görseldeki uygulamada kukla, cam atığı için yalnızca belirli bir koşulda mesaj veriyor. Model bir atığı %60 güvenle “Cam” olarak tanıdığında kukla mesaj vermiyor. Bunun nedeni nedir?",h:"İşaretli bloktaki <em>ikinci</em> koşula bak…",a:"Mesaj için güven oranının <em>%80’den büyük</em> olması gerekiyor (eşik değeri). %60 bu eşiğin altında kaldığı için kukla tepki vermez.",g:{tur:"pencere",baslik:"Atık Asistanı",renk:"#4c97ff",govde:"bloklar",kategoriler:[["Olaylar","#ffab19"],["Kontrol","#ffbf00"],["Görünüm","#9966ff"],["Makine Öğrenmesi","#0fbd8c"]],bloklar:[{t:"yeşil bayrağa tıklanınca",renk:"#ffab19",olay:1},{t:"sürekli tekrarla",renk:"#ffbf00",girinti:0},{t:"eğer (sınıf = Cam) ve (güven > %80) ise",renk:"#ffbf00",girinti:1,vurgu:1},{t:"Yeşil kutuya at! de",renk:"#9966ff",girinti:2}]}},
/* YZU1.3.2 · Süreç ve sonuçları değerlendirme */
{o:7,d:2,s:"Doğruluk oranı",t:"Doğruluk",q:"Grup modelini 10 plastik ve 10 kâğıt atıkla test etti. Sonuçlar görseldeki tabloya yazıldı. Modelin doğruluk oranı yüzde kaçtır?",h:"20 testten kaçı <em>doğru</em>?",a:"20 testten 18’i doğru: <em>%90</em>.",g:{tur:"tablo",veri:[["Test","Doğru","Yanlış"],["Plastik (10)","9","1"],["Kâğıt (10)","9","1"],["Toplam (20)","18","2"]],gen:[110,70,70]}},
{o:7,d:3,s:"Karıştırılan şişeler",t:"İyileştirme",q:"Görseldeki tabloda modelin test sonuçları verilmiştir. Model bazı cam atıkları yanlış tanıyor. Model hangi atıkları karıştırıyor ve nasıl iyileştirilebilir?",h:"<em>Cam şişeler</em> ne sanılmış?",a:"Model <em>cam şişeleri plastik</em> sanıyor. Cam şişeler için <em>daha çok ve çeşitli</em> örnek eklenip model <em>yeniden eğitilmelidir</em>.",g:{tur:"tablo",veri:[["Gösterilen","Modelin tahmini"],["Cam şişe","Plastik"],["Cam şişe","Plastik"],["Cam kavanoz","Cam"],["Plastik şişe","Plastik"]],gen:[130,130]}},
{o:7,d:2,f:1,s:"Model kararı",t:"Fikir Sorusu",q:"Bir okul, kantinde atıkları ayıran yapay zekâ modelini kullanmaya başlıyor. Bazı öğrenciler kararın tamamen modele bırakılmasını, bazıları ise bir görevlinin de kontrol etmesini istiyor. Sizce kararı tamamen yapay zekâya bırakmak doğru mu? Nedenini yazınız.",h:"Model <em>yanılabilir</em> mi?",p:"Öğrencinin kendi ifadeleri.",a:"<em>Öğrencinin kendi ifadeleri.</em>"}];
