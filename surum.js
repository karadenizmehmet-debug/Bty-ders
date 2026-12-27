/* Sürüm etiketi: düzeltmede +0.0.1, yeni içerikte +0.1 artırılır (giriş sayfasında ve uygulamaların altında görünür). */
const SURUM="v1.31";
/* Öğrencilere açık yazılılar (bütün sınıflar). Listede olmayan yazılı kilitli görünür.
   "Yazılıları aç / kapat" penceresinden Firestore'a ayar kaydedilirse o ayar bu listenin önüne geçer. */
const ACIK_YAZILILAR=["1-donem-2-yazili"];
/* Tasarım temaları (motor/temalar.css). Bu cihazda seçim yapılmamışsa VARSAYILAN_TASARIM kullanılır.
   Seçim "bty-tasarim" anahtarında tutulur ve giriş sayfasındaki palet düğmesinden yapılır. */
const TASARIMLAR=[
 {id:"klasik",ad:"Klasik",r:["#171b2f","#22273f","#ffd23f","#3568d4","#f4f5fb"]},
 {id:"defter",ad:"Kareli defter",r:["#fbfdff","#ffffff","#ffe66b","#1c3fa8","#18285c"]},
 {id:"metro",ad:"Metro hattı",r:["#ffffff","#f0f3f6","#0b57c2","#0a7a55","#14202e"]},
 {id:"afis",ad:"Renkli afiş",r:["#ffc21a","#ff7d5c","#101010","#8fb8ff","#101010"]},
 {id:"sakin",ad:"Sakin liste",r:["#ffffff","#f5f6f8","#3a4bd8","#dfe1e7","#1b1c22"]},
 {id:"bitbit",ad:"Bitbit ile oyun",r:["#c3e8f8","#8fd6a4","#ffd23f","#ff9fb8","#22223b"]}
];
const VARSAYILAN_TASARIM="klasik";
/* Koyu/açık mod: "bty-tema" anahtarı. Seçilmemişse klasik tasarım koyu, diğerleri açık başlar. © Mehmet Karadeniz, 2026-2027 */
(function(){var K="bty-tema",T="bty-tasarim",R=document.documentElement;
/* temalar.css bu dosyanın yanından, aynı sürümle yüklenir. İnternetsiz pakette stil zaten sayfanın içindedir. */
var S=document.currentScript&&document.currentScript.src;
if(S){var l=document.createElement("link");l.rel="stylesheet";l.href=S.replace(/surum\.js.*$/,"motor/temalar.css?v="+SURUM);document.head.appendChild(l)}
function al(k){try{return localStorage.getItem(k)}catch(e){return null}}
function tasarim(){var t=al(T);return TASARIMLAR.some(function(x){return x.id===t})?t:VARSAYILAN_TASARIM}
function uygula(t){if(t==="light")R.setAttribute("data-theme","light");else R.removeAttribute("data-theme")}
function kur(){var t=tasarim();R.setAttribute("data-tema",t);uygula(al(K)||(t==="klasik"?"dark":"light"))}
kur();
window.btyTasarim=tasarim;
window.btyTasarimSec=function(id){try{localStorage.setItem(T,id);localStorage.removeItem(K)}catch(e){}R.setAttribute("data-tema",id);uygula(id==="klasik"?"dark":"light");if(window.btyTemaCiz)btyTemaCiz()};
window.btyTemaDugme=function(b){if(!b)return;
 function ciz(){var a=R.getAttribute("data-theme")==="light",m=a?"Koyu moda geç":"Açık moda geç";b.textContent=a?"🌙":"☀️";b.title=m;b.setAttribute("aria-label",m)}
 window.btyTemaCiz=ciz;
 b.onclick=function(){var yeni=R.getAttribute("data-theme")==="light"?"dark":"light";uygula(yeni);try{localStorage.setItem(K,yeni)}catch(e){}ciz()};ciz()}
/* Adres paylaş düğmesi: önce sistem paylaşımı, olmazsa adresi panoya kopyalar. */
window.btyPaylasDugme=function(b){if(!b)return;var P="📤";
 function kopya(u){try{var t=document.createElement("textarea");t.value=u;t.style.cssText="position:fixed;opacity:0;top:0;left:0";document.body.appendChild(t);t.select();var ok=document.execCommand("copy");document.body.removeChild(t);return ok}catch(e){return false}}
 function tamam(){b.textContent="✔";b.title="Adres kopyalandı";setTimeout(function(){b.textContent=P;b.title="Adresi paylaş"},1800)}
 b.textContent=P;b.title="Adresi paylaş";b.setAttribute("aria-label","Adresi paylaş");
 b.onclick=function(){var u=location.href.split(/[?#]/)[0];
  if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});return}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(tamam,function(){if(kopya(u))tamam()});else if(kopya(u))tamam()}};
})();
