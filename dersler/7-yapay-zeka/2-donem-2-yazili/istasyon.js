/* ============================================================
   7. Sınıf Yapay Zekâ · 2. Dönem 2. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: konu grubu sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={
vaka:[
{o:0,b:"Sessiz Model",v:"Arda, köpek havlamalarını tanıyan bir model için veri toplayacak. Telefonun kamerasıyla köpeklerin fotoğraflarını çekiyor. Model havlama seslerini hiç tanıyamıyor.",i:["Model sesleri tanıyacaktı.","Toplanan veriler ise fotoğraftı.","Ses modeli için mikrofonla ses kaydı gerekir."],q:"Hata nedir?",c:["Veri türüne uygun araç seçilmedi; mikrofon kullanılmalıydı.","Köpekler çok küçüktü.","Fotoğraflar renkliydi."],d:0,a:"Girdi türüne göre uygun araç seçilir: görüntü için kamera, ses için mikrofon."},
{o:1,b:"Yalnızca Gündüz",v:"Bir grup, okul kapısındaki kameradan bisikletleri tanıyan bir model geliştirdi. Model gündüz çok iyi çalışıyor ama akşam karanlığında bisikletleri tanıyamıyor.",i:["Bütün fotoğraflar gündüz çekilmişti.","Model görmediği koşullarda zorlanır.","Veri çeşitli olmalıdır."],q:"Grup ne yapmalıdır?",c:["Akşam ve loş ışıkta da fotoğraflar toplayıp modeli yeniden eğitmeli.","Kamerayı kapatmalı.","Yalnızca gündüz fotoğraflarını çoğaltmalı."],d:0,a:"Veri toplarken farklı ışık ve ortam koşulları planlanmalıdır."},
{o:2,b:"Yanlış Etiketler",v:"Elif’in modeli limonları sürekli “portakal” olarak tanıyor. Elif veri klasörlerine bakınca “portakal” klasöründe birçok limon fotoğrafı olduğunu görüyor.",i:["Model, etiketlere göre öğrenir.","Limonlar portakal olarak etiketlenmiş.","Veriler eğitimden önce doğrulanmalıydı."],q:"Sorunun nedeni nedir?",c:["Veriler doğrulanmadan yanlış etiketlerle eğitildi.","Limonlar çok sarıydı.","Model çok hızlı eğitildi."],d:0,a:"Yanlış etiketli veri yanlış öğrenmeye yol açar; veriler kullanılmadan önce kontrol edilir."},
{o:3,b:"Hangi Fotoğraf Hangisi?",v:"Grup üyeleri topladıkları 200 fotoğrafı tek bir klasöre “foto1, foto2…” adlarıyla kaydetti. Model eğitilirken hangi fotoğrafın hangi sınıfa ait olduğunu kimse hatırlamıyor.",i:["Fotoğraflar sınıflara göre ayrılmamış.","Dosya adları bilgi vermiyor.","Klasörleme ve anlaşılır adlandırma gerekirdi."],q:"Grup baştan ne yapmalıydı?",c:["Her sınıf için ayrı klasör açıp dosyalara sınıf adını vermeliydi.","Fotoğrafları silmeliydi.","Hepsine aynı adı vermeliydi."],d:0,a:"Veriler düzenli kaydedilirse kolayca bulunur ve doğru kullanılır."},
{o:5,b:"Ezberleyen Model",v:"Defne’nin modeli eğitim fotoğraflarının hepsini doğru tanıyor. Sınıf arkadaşı kendi çektiği yeni bir fotoğrafı gösterince model yanılıyor.",i:["Model eğitim fotoğraflarını zaten görmüştü.","Gerçek başarı yeni örneklerle anlaşılır.","Model daha çeşitli örneklerle eğitilmeli."],q:"Bu durumdan ne öğrenilir?",c:["Model yeni örneklerle test edilmeli ve gerekirse daha çeşitli veriyle eğitilmeli.","Model hiç test edilmemeli.","Yeni fotoğraf çeken arkadaş hatalıdır."],d:0,a:"Test, eğitimde kullanılmayan örneklerle yapılır."},
{o:7,b:"Hep Aynı Kişi",v:"Bir grubun “gülümseyen yüz” modeli yalnızca grup üyelerinin yüzleriyle eğitildi. Başka sınıftan öğrenciler denediğinde model çoğu zaman yanılıyor.",i:["Veri yalnızca birkaç kişiden toplanmış.","Model farklı kişileri görmemiş.","Değerlendirme sonucu iyileştirme yapılmalı."],q:"Model nasıl iyileştirilir?",c:["İzin alınarak farklı kişilerden örnekler eklenip yeniden eğitilir.","Yalnızca grup üyeleri kullanır.","Model silinir, bir daha denenmez."],d:0,a:"Değerlendirme sonuçlarına göre model daha çeşitli veriyle iyileştirilir; kişisel verilerde izin alınır."}
],

dy:[
{o:0,i:"Ses tanıyan bir model için girdiler mikrofonla toplanır.",d:true,a:"Ses verisi mikrofonla kaydedilir."},
{o:0,i:"Sıcaklık değerleri gibi sayısal veriler sensörlerle toplanabilir.",d:true,a:"Sensörler ölçüm yapar."},
{o:1,i:"Model için toplanan örneklerin hepsi aynı açıdan ve aynı ortamda çekilmelidir.",d:false,a:"Çeşitli örnekler toplanmalıdır."},
{o:1,i:"Veri toplamadan önce modelin sınıfları belirlenir.",d:true,a:"Böylece her örnek doğru etiketlenir."},
{o:2,i:"Yanlış etiketli veriler modelin yanlış öğrenmesine yol açar.",d:true,a:"Veriler eğitimden önce doğrulanır."},
{o:2,i:"Arkadaşlarımızın fotoğraflarını izin almadan modelde kullanabiliriz.",d:false,a:"Yüz fotoğrafı kişisel veridir; izin gerekir."},
{o:3,i:"Verileri yalnızca tek bir bilgisayarda saklamak en güvenli yoldur.",d:false,a:"Veriler yedeklenmelidir."},
{o:3,i:"Dosya adlarının sınıf adını göstermesi veriyi düzenli tutar.",d:true,a:"Örnek: plastik_01.jpg."},
{o:4,i:"Yapay zekâ modeli gerçek hayattaki bir problemi çözmek için geliştirilir.",d:true,a:"Önce problem belirlenir."},
{o:5,i:"Model, eğitimde kullandığı fotoğraflarla test edilmelidir.",d:false,a:"Test yeni örneklerle yapılır."},
{o:5,i:"Güven oranı, modelin tahmininden ne kadar emin olduğunu gösterir.",d:true,a:"Örnek: Plastik %91."},
{o:6,i:"Modelin sonucu blok tabanlı ortamda koşul bloklarıyla kullanılabilir.",d:true,a:"Eğer sınıf = Plastik ise …"},
{o:7,i:"20 testten 15’i doğruysa doğruluk %75’tir.",d:true,a:"15 ÷ 20 = %75."}
],

test:[
{o:0,s:"Kuş seslerini tanıyan bir model yapılacak.",q:"Girdiler hangi araçla toplanmalıdır?",c:["Mikrofon","Termometre","Klavye","Yazıcı"],d:0,a:"Ses verisi mikrofonla toplanır."},
{o:1,s:"Çini motifleri hakkında bilgi aranıyor.",q:"Hangisi en güvenilir kaynaktır?",c:["Müzenin resmî sitesi","Adı bilinmeyen bir forum","Rastgele bir sosyal medya hesabı","Reklam sitesi"],d:0,a:"Resmî ve doğrulanabilir kaynaklar güvenilirdir."},
{o:2,s:"Elma sınıfında 40, armut sınıfında 5 örnek var.",q:"Bu verideki sorun nedir?",c:["Veri dengesiz","Veri çok renkli","Veri çok yeni","Sorun yok"],d:0,a:"Sınıflardaki örnek sayıları birbirine yakın olmalıdır."},
{o:3,s:"Grup, topladığı verileri kaybetmemek istiyor.",q:"Ne yapmalıdır?",c:["Verileri yedeklemeli","Verileri tek yerde tutmalı","Dosya adlarını silmeli","Verileri karıştırmalı"],d:0,a:"Yedekleme veri kaybını önler."},
{o:4,s:"Bir grup kantindeki atık sorununu çözmek istiyor.",q:"İlk adım hangisidir?",c:["Problemi ve modelin amacını yazmak","Modeli test etmek","Doğruluğu hesaplamak","Uygulamayı sunmak"],d:0,a:"Süreç problemin belirlenmesiyle başlar."},
{o:5,s:"Öğrencilerin el hareketlerini tanıyan bir model yapılacak.",q:"Hangi model türü uygundur?",c:["Poz ya da görüntü modeli","Ses modeli","Sıcaklık modeli","Metin modeli"],d:0,a:"Hareketler kameradan görüntüyle tanınır."},
{o:5,s:"Modelin sınıfları ve örnekleri hazır.",q:"Sıradaki adım hangisidir?",c:["Modeli eğitmek","Sınıfları silmek","Sunum yapmak","Veri toplamayı bırakmak"],d:0,a:"Sınıflar ve örnekler hazır olunca model eğitilir."},
{o:6,s:"Kukla yalnızca model çok emin olduğunda tepki versin isteniyor.",q:"Hangi koşul eklenir?",c:["Güven oranı > %80","Puan = 0","Süre > 10","Kostüm = 2"],d:0,a:"Eşik değeri ile yalnızca yüksek güvende tepki verilir."},
{o:7,s:"Model 10 testten 7’sini doğru tanıdı.",q:"Doğruluk oranı kaçtır?",c:["%70","%7","%30","%17"],d:0,a:"7 ÷ 10 = %70."}
],

klasik:[
{o:0,q:"Görüntü, ses ve sayısal veri için birer veri toplama aracı yaz.",ornek:"Görüntü: kamera. Ses: mikrofon. Sayısal veri: sensör (termometre) ya da anket formu.",k:["Görüntü için araç yazdım","Ses için araç yazdım","Sayısal veri için araç yazdım"]},
{o:1,q:"Bir model için veri toplarken nelere dikkat etmelisin? Üç madde yaz.",ornek:"Güvenilir kaynak kullanırım, her sınıf için yeterli sayıda örnek toplarım, farklı açı ve ortamlardan çeşitli örnekler toplarım.",k:["Kaynakla ilgili madde yazdım","Sayıyla ilgili madde yazdım","Çeşitlilikle ilgili madde yazdım"]},
{o:2,q:"Toplanan verileri doğrularken kontrol edeceğin üç şeyi yaz.",ornek:"Etiketler doğru mu, tekrar eden ya da bulanık örnek var mı, sınıflar dengeli mi, kişisel veriler için izin alındı mı?",k:["Etiket kontrolünü yazdım","Hatalı/tekrar eden ya da denge kontrolünü yazdım","İzin ya da kaynak kontrolünü yazdım"]},
{o:3,q:"Verileri düzenli kaydetmek için izleyeceğin üç yolu yaz.",ornek:"Her sınıf için klasör açarım, dosyalara sınıf adı ve numara veririm, kaynakları tabloya yazarım, verileri yedeklerim.",k:["Klasörlemeyi yazdım","Dosya adlandırmayı yazdım","Tablo ya da yedeklemeyi yazdım"]},
{o:4,q:"Okulunda yapay zekâ ile çözülebilecek bir problem yaz. Modelin amacını bir cümleyle belirt.",ornek:"Problem: Atıklar yanlış kutulara atılıyor. Amaç: Model atığın türünü tanıyıp hangi kutuya atılacağını söylesin.",k:["Gerçek bir problem yazdım","Modelin amacını yazdım","Problem yapay zekâya uygun"]},
{o:5,q:"Blok tabanlı ortamda bir yapay zekâ modeli oluşturma adımlarını sırayla yaz.",ornek:"Model türünü seçerim, sınıfları eklerim, örnekleri yüklerim, modeli eğitirim, yeni örneklerle test ederim.",k:["Sınıf ve örnek adımlarını yazdım","Eğitme adımını yazdım","Test adımını yazdım"]},
{o:7,q:"Geliştirdiğin modeli değerlendirmek için kullanabileceğin üç ölçüt yaz.",ornek:"Doğruluk oranı yüksek mi, hangi sınıfları karıştırıyor, kimseye haksızlık yapıyor mu, gizlilik korundu mu, grup iyi çalıştı mı?",k:["Doğrulukla ilgili ölçüt yazdım","Hata ya da iyileştirmeyle ilgili ölçüt yazdım","Etik ya da süreçle ilgili ölçüt yazdım"]}
],

esles:[
{b:"Set 1 · Veri toplama",c:[["Kamera","Görüntü verisi toplar"],["Mikrofon","Ses verisi toplar"],["Sensör","Sıcaklık, nem gibi değerleri ölçer"],["Etiket","Örneğin hangi sınıfa ait olduğunu gösterir"],["Çeşitlilik","Farklı açı ve ortamlardan örnekler"]]},
{b:"Set 2 · Doğrulama ve kaydetme",c:[["Doğru etiket","Her örnek doğru sınıfta"],["Dengeli veri","Sınıflarda yakın sayıda örnek"],["KVKK","Kişisel verileri koruyan kanun"],["Klasörleme","Her sınıf için ayrı klasör"],["Yedekleme","Verinin ikinci bir kopyası"]]},
{b:"Set 3 · Model geliştirme",c:[["Problem tanımlama","Modelin amacını yazmak"],["Eğitim","Modelin örneklerden öğrenmesi"],["Test","Yeni örneklerle denemek"],["Eşik değeri","Tepki için gereken en düşük güven"],["Doğruluk","Doğru tanınan testlerin oranı"]]}
],

bosluk:[
{b:"Girdiler",h:["mikrofon","kamera","etiket","dengeli","yedekleme","eğitim"],s:[{m:"Ses verisi ___ ile toplanır.",d:"mikrofon"},{m:"Görüntü verisi ___ ile toplanır.",d:"kamera"},{m:"Bir örneğin hangi sınıfa ait olduğunu ___ gösterir.",d:"etiket"},{m:"Sınıflarında yakın sayıda örnek bulunan veriye ___ veri denir.",d:"dengeli"},{m:"Verinin ikinci bir yere kopyalanmasına ___ denir.",d:"yedekleme"}]},
{b:"Model",h:["problem","eğitim","test","güven oranı","doğruluk","mikrofon"],s:[{m:"Model geliştirme süreci ___ belirlemeyle başlar.",d:"problem"},{m:"Modelin örneklerden öğrenmesine ___ denir.",d:"eğitim"},{m:"Modelin yeni örneklerle denenmesine ___ denir.",d:"test"},{m:"Modelin tahminden ne kadar emin olduğunu ___ gösterir.",d:"güven oranı"},{m:"Doğru tanınan testlerin oranına ___ denir.",d:"doğruluk"}]}
],

sira:[
{b:"Girdileri hazırlama",y:"Model için girdileri hazırlayacaksın. Adımları sırala.",s:["Sınıfları belirle","Uygun aracı seç","Güvenilir kaynaklardan örnek topla","Verileri doğrula","Verileri düzenli kaydet ve yedekle"]},
{b:"Model oluşturma",y:"Atık ayıran bir model oluşturacaksın. Adımları sırala.",s:["Problemi ve amacı yaz","Sınıfları ekle","Örnekleri yükle","Modeli eğit","Yeni örneklerle test et"]},
{b:"Uygulama ve değerlendirme",y:"Eğittiğin modeli kullanacaksın. Doğru sırayı seç.",s:["Modeli blok tabanlı ortama bağla","Koşul bloklarıyla tepkileri yaz","Uygulamayı çalıştır","Doğruluğu hesapla","Karıştırılan sınıflar için iyileştir"]}
]
};
