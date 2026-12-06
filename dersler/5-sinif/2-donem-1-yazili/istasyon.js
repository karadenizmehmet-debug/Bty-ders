/* ============================================================
   BTY 5. Sınıf · 2. Dönem 1. Yazılı · Pekiştirme İstasyonu içeriği
   Çizici: /motor/istasyon.js · Konu: veri.js'teki konu özeti
   o: konu grubu sırası (veri.js'teki OC dizisi)
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
const IST={
vaka:[
{o:0,b:"Kendi Kendine Değişen Öneriler",v:"Defne bir hafta boyunca müzik uygulamasında hep sakin piyano müzikleri dinledi. Uygulamanın ana sayfası artık hep piyano müzikleri öneriyor. Defne bunun nasıl olduğunu merak ediyor.",i:["Uygulama, Defne’nin ne dinlediğini kaydediyor.","Bu kayıtlar yapay zekâ için veridir.","Yapay zekâ verilerden öğrenip tahmin yapar."],q:"Öneriler neden değişti?",c:["Yapay zekâ Defne’nin dinlediklerinden öğrenip benzerlerini önerdi.","Uygulama rastgele müzik seçiyor.","Telefonun ses ayarı değişti."],d:0,a:"Öneri sistemleri yapay zekâ kullanır; kullanıcının verilerinden öğrenip tahmin yapar."},
{o:2,b:"Yarışmayı Kazanan Resim",v:"Okulun resim yarışmasını Mert kazanıyor. Daha sonra Mert’in resmi kendisinin çizmediği, yapay zekâ aracıyla ürettiği ve bunu kimseye söylemediği anlaşılıyor.",i:["Yarışma öğrencilerin kendi çizdiği resimler içindi.","Mert yapay zekâdan yardım aldığını gizledi.","Başkasının yaptığını kendi emeğimiz gibi göstermek doğru değildir."],q:"Mert hangi kurala uymadı?",c:["Dürüstlük ve şeffaflık: yapay zekâ kullandığını belirtmedi.","Hiçbir kurala uymadı demek doğru değil, her şey normal.","Resmi çok renkli yaptı."],d:0,a:"Yapay zekâ ile üretilen içerik belirtilmeli; kimse başkasının emeğini kendine mal etmemelidir."},
{o:3,b:"Yanmayan Çay",v:"Emre, çay demleme algoritmasını yazıp kardeşine veriyor: “1. Demliğe çay koy. 2. Demliği ocağa koy. 3. Ocağı yak.” Kardeşi algoritmayı uyguluyor ama çay hiç demlenmiyor.",i:["Algoritmadaki adımları tek tek düşün.","Demlik ocağa konmadan önce içine bir şey daha konmalı.","Su eklenmezse çay demlenmez; bir adım eksik."],q:"Algoritmadaki hata nedir?",c:["“Demliğe su koy” adımı eksik.","Ocağı yakmak gereksiz.","Adımlar çok fazla."],d:0,a:"Algoritmada eksik ya da yanlış sıradaki adımlar hatalı sonuca yol açar."},
{o:5,b:"Hep Aynı Sonuç",v:"Selin, bir sayının tek mi çift mi olduğunu bulan bir algoritma yazdı. Algoritmayı yalnızca 4 sayısıyla deneyip “çift” sonucunu görünce doğru çalıştığına karar verdi. Arkadaşı 7 yazınca algoritma yine “çift” dedi.",i:["Selin algoritmayı yalnızca bir sayıyla denedi.","Tek sayılarla hiç test etmedi.","Algoritma farklı girdilerle test edilmelidir."],q:"Selin ne yapmalıydı?",c:["Algoritmayı tek ve çift farklı sayılarla test etmeliydi.","Hiç test etmemeliydi.","Yalnızca 4 sayısını kullanmaya devam etmeliydi."],d:0,a:"Test ederken farklı girdiler denenir; böylece hatalar ortaya çıkar."}
],

dy:[
{o:0,i:"Yapay zekâ uygulamaları veri (girdi) alır, işler ve bir sonuç (çıktı) üretir.",d:true,a:"Girdi – işlem – çıktı çalışma sisteminin bileşenleridir."},
{o:0,i:"Yapay zekâ her zaman kesin ve doğru sonuç verir.",d:false,a:"Yapay zekâ tahmin yapar; yanılabilir."},
{o:1,i:"Yüz tanıma, görüntü işlemenin bir uygulamasıdır.",d:true,a:"Görüntü işleme fotoğraf ve videolardaki yüzleri tanır."},
{o:1,i:"Çeviri uygulamaları doğal dil işlemeyi kullanır.",d:true,a:"Doğal dil işleme insan dilini anlar ve üretir."},
{o:2,i:"Sohbet robotlarına adresimizi yazmamızda sakınca yoktur.",d:false,a:"Adres kişisel veridir; paylaşılmaz."},
{o:2,i:"Yapay zekâ ile üretilen bir resmi paylaşırken bunu belirtmek şeffaflığa uygundur.",d:true,a:"YZ ile üretilen içerik belirtilmelidir."},
{o:3,i:"Algoritma, bir problemi çözmek için sırayla izlenen adımlardır.",d:true,a:"Kek tarifi bir algoritma örneğidir."},
{o:3,i:"Algoritmada adımların sırası önemli değildir.",d:false,a:"Adımların sırası değişirse sonuç bozulabilir."},
{o:4,i:"Akış şemasında karar adımı eşkenar dörtgen ile gösterilir.",d:true,a:"Karar adımında soru sorulur, cevaba göre yol ayrılır."},
{o:5,i:"Bir algoritmayı tek bir girdiyle denemek yeterlidir.",d:false,a:"Farklı girdilerle test edilmelidir."}
],

test:[
{o:0,s:"Harita uygulaması trafiğe bakıp daha kısa sürecek bir yol öneriyor.",q:"Bu uygulama hangi alanda kullanılmaktadır?",c:["Ulaşım","Sağlık","Tarım","Müzik"],d:0,a:"Yol önerisi ulaşım alanındadır."},
{o:0,s:"Telefon, sahibinin yüzünü görünce kilidini açıyor.",q:"Bu uygulamanın çıktısı nedir?",c:["Kilidin açılması","Kameradaki görüntü","Telefonun şarjı","Ekranın parlaklığı"],d:0,a:"Girdi yüz görüntüsü, çıktı kilidin açılmasıdır."},
{o:1,s:"Mesaj uygulaması, söylediklerimizi yazıya çeviriyor.",q:"Bu hangi alt boyuttur?",c:["Ses tanıma","Robotik","Görüntü işleme","Tablolama"],d:0,a:"Konuşmayı yazıya çevirmek ses tanımadır."},
{o:1,s:"Bir model, kedi ve köpek resimleriyle eğitildi.",q:"Modelin bir tavşanı doğru tanıması için ne yapılmalıdır?",c:["Tavşan sınıfı ve örnekleri eklenip model yeniden eğitilmeli","Kedi resimleri silinmeli","Model hiç değiştirilmemeli","Ekran büyütülmeli"],d:0,a:"Model görmediği şeyi tanıyamaz."},
{o:2,s:"Türkiye’de kişisel verilerimizi koruyan bir kanun vardır.",q:"Bu kanunun kısa adı nedir?",c:["KVKK","BTY","USB","PDF"],d:0,a:"KVKK: Kişisel Verilerin Korunması Kanunu."},
{o:3,s:"Bir program, girilen iki sayının büyüğünü ekrana yazıyor.",q:"Bu programın girdisi nedir?",c:["Girilen iki sayı","Ekrana yazılan sayı","Klavyenin rengi","Programın adı"],d:0,a:"Girdi programa verilen bilgilerdir."},
{o:4,s:"Akış şemasında “Sayıları topla” adımı yazılacak.",q:"Bu adım hangi şekille gösterilir?",c:["Dikdörtgen","Oval","Eşkenar dörtgen","Daire"],d:0,a:"İşlem adımları dikdörtgenle gösterilir."},
{o:5,s:"Arkadaşın algoritmanı deneyip “3. adım eksik” diyor.",q:"Bu söylenene ne ad verilir?",c:["Geri bildirim","Döngü","Değişken","Sahne"],d:0,a:"Başkalarının görüşü geri bildirimdir."}
],

klasik:[
{o:0,q:"Günlük hayatta kullandığın bir yapay zekâ uygulamasını yaz. Girdisini ve çıktısını belirt.",ornek:"Çeviri uygulaması: Girdi söylediğim Türkçe cümle, çıktı İngilizce çeviri.",k:["Bir uygulama yazdım","Girdiyi yazdım","Çıktıyı yazdım"]},
{o:1,q:"Yapay zekânın iki alt boyutunu yaz ve her birine bir örnek ver.",ornek:"Görüntü işleme: yüz tanıma. Doğal dil işleme: çeviri uygulaması.",k:["İki alt boyut yazdım","Her birine örnek verdim","Örnekler doğru"]},
{o:2,q:"Yapay zekâ kullanırken kişisel verilerini korumak için alacağın üç önlemi yaz.",ornek:"Adımı ve adresimi yazmam, uygulamalara gereksiz izin vermem, güçlü şifre kullanırım.",k:["Kişisel bilgiyle ilgili önlem yazdım","İzinlerle ilgili önlem yazdım","Üç önlem yazdım"]},
{o:3,q:"Sabah okula hazırlanma problemi için en az dört adımlı bir algoritma yaz.",ornek:"1. Uyan. 2. Yüzünü yıka. 3. Kahvaltı yap. 4. Çantanı al. 5. Okula git.",k:["Adımları sırayla yazdım","En az dört adım var","Sıralama mantıklı"]},
{o:5,q:"Bir algoritmayı test etmek neden önemlidir? Hata bulduğunda ne yaparsın?",ornek:"Test ederek algoritmanın doğru çalışıp çalışmadığını anlarım. Hata bulursam hatalı adımı düzeltir, yeniden test ederim.",k:["Testin önemini yazdım","Hata ayıklamayı yazdım","Yeniden test etmeyi yazdım"]}
],

esles:[
{b:"Set 1 · Yapay zekâ",c:[["Görüntü işleme","Yüz tanıma, plaka okuma"],["Doğal dil işleme","Çeviri, sesli asistan"],["Makine öğrenmesi","Örneklerden öğrenip tahmin yapma"],["Girdi","Uygulamaya verilen veri"],["Çıktı","Ortaya çıkan sonuç"]]},
{b:"Set 2 · Algoritma",c:[["Algoritma","Problemi çözmek için sıralı adımlar"],["Oval","Başla ve bitir"],["Eşkenar dörtgen","Karar (soru)"],["Dikdörtgen","İşlem"],["Hata ayıklama","Hatayı bulup düzeltme"]]}
],

bosluk:[
{b:"Yapay zekâ",h:["girdi","çıktı","görüntü işleme","kişisel veri","deepfake","algoritma"],s:[{m:"Yapay zekâya verilen veriye ___ denir.",d:"girdi"},{m:"Yüz tanıma uygulamasında kilidin açılması bir ___ örneğidir.",d:"çıktı"},{m:"Yüz tanıma, ___ alt boyutunun uygulamasıdır.",d:"görüntü işleme"},{m:"Ad, adres ve fotoğraf gibi bizi tanıtan bilgilere ___ denir.",d:"kişisel veri"},{m:"Yapay zekâ ile hazırlanan sahte videolara ___ denir.",d:"deepfake"}]},
{b:"Algoritma",h:["algoritma","girdi","çıktı","eşkenar dörtgen","test","oval"],s:[{m:"Problemi çözmek için sırayla izlenen adımlara ___ denir.",d:"algoritma"},{m:"Programa verilen bilgilere ___ denir.",d:"girdi"},{m:"Akış şemasında karar adımı ___ ile gösterilir.",d:"eşkenar dörtgen"},{m:"Akış şemasında başla ve bitir ___ şekille gösterilir.",d:"oval"},{m:"Algoritmayı farklı girdilerle denemeye ___ etme denir.",d:"test"}]}
],

sira:[
{b:"Meyve modeli eğitme",y:"Elma ve muzu ayıran bir model yapacaksın. Adımları sırala.",s:["Sınıfları belirle: Elma, Muz","Her sınıfa örnek resimler ekle","Modeli eğit","Yeni bir resimle test et","Sonucu değerlendir"]},
{b:"Problem çözme",y:"Bir problemi çözerken izlenecek adımları sırala.",s:["Problemi anla","Girdi ve çıktıyı belirle","Algoritmayı yaz","Algoritmayı test et","Hataları düzelt"]}
]
};
