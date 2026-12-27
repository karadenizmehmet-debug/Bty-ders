/* Giriş sayfası · ders ve yazılı seçimi. © Mehmet Karadeniz, 2026-2027 */
/* Çizgi simgeler: eski bilgisayarlarda emoji renksiz göründüğü için simge kullanılır */
const GIK={anahtar:"M12.500 11.500L20 4M16.500 7.500l2.500 2.500M13 15.500a4.500 4.500 0 1 1-9 0 4.500 4.500 0 0 1 9 0z",paylas:"M12 15V3.500M8 7l4-3.500L16 7M7.500 11H5v9.500h14V11h-2.500",gunes:"M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400",ay:"M20.500 13.500A8.500 8.500 0 1 1 10.500 3.500a7 7 0 0 0 10 10z",ekran:"M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5",ileri:"M9 5l7 7-7 7",kilit:"M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3",tamam:"M5 12.500l4.500 4.500L19 7.500"};
const gik=k=>`<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${GIK[k]}"/></svg>`;
window.gikAl=gik;
document.body.insertAdjacentHTML("afterbegin",`<header><h1>BTY Yazılıya Hazırlık</h1><span class="ver" id="ver"></span><button class="btn" id="ogr" title="Öğretmen paneli" aria-label="Öğretmen paneli">${gik("anahtar")}</button><button class="btn" id="paylas"></button><button class="btn" id="tema"></button><button class="btn" id="fs" title="Tam ekran" aria-label="Tam ekran">${gik("ekran")}</button></header>
<main id="ana"></main>
<footer>© Mehmet Karadeniz, 2026-2027</footer>`);
(function(){
try{btyTemaDugme(document.getElementById("tema"));btyPaylasDugme(document.getElementById("paylas"))}catch(e){}
try{document.getElementById("ver").textContent=SURUM}catch(e){}
const ana=document.getElementById("ana");
let M=window.BTY_AYAR?BTY_AYAR.oku():null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
/* Her sınıfın kartında önce açık yazılılar (düğme), altında kapalı olanlar (kilitli; öğretmen girişiyle açılır) */
function kart(d){
 const AY=window.BTY_AYAR,og=AY&&AY.ogretmen(),L=YAZILILAR.map(y=>({y,h:d.hazir[y.id],ac:!AY||AY.acik(M,d.id,y.id)}));
 const adr=y=>`dersler/${esc(d.id)}/${esc(y.id)}/`,A=L.filter(x=>x.h&&x.ac),K=L.filter(x=>!(x.h&&x.ac));
 return `<section class="ders" id="d-${esc(d.id)}" data-sinif="${parseInt(d.ad,10)||5}"><h3>${esc(d.ad)}</h3><p>${esc(d.alt)}</p>`+
  (A.length?A.map(x=>`<a class="yz ac" href="${adr(x.y)}"><span>${esc(x.y.ad)}</span>${gik("ileri")}</a>`).join(""):`<div class="bos">Şu an açık yazılı yok.</div>`)+
  K.map(x=>x.h&&og?`<a class="yz off" href="${adr(x.y)}" title="Öğrencilere kapalı, sen açabilirsin"><span>${esc(x.y.ad)}</span>${gik("kilit")}</a>`
   :`<div class="yz off" aria-disabled="true"><span>${esc(x.y.ad)}${x.h?"":" (yakında)"}</span>${gik("kilit")}</div>`).join("")+`</section>`}
function goster(){ana.innerHTML=`<h2>Hangi yazılıya hazırlanıyorsun?</h2><div class="grid">`+DERSLER.map(kart).join("")+`</div>`}
goster();
/* Ders sayfasından dönünce telefonda o sınıfın kartı görünür */
try{const k=document.getElementById("d-"+decodeURIComponent(location.hash.slice(1)));if(k&&innerWidth<700)k.scrollIntoView({block:"center"})}catch(e){}
/* Açık/kapalı ayarı: önce son bilinen ayarla çiz, sunucudan gelince yeniden çiz */
if(window.BTY_AYAR){BTY_AYAR.al().then(m=>{M=m;goster()})}
/* ---------- Öğretmen paneli ---------- */
const OPWH="eb74fd21"; /* şifrenin özeti; şifre kodda açık yazılmaz */
const ohash=s=>{let x=0x811c9dc5;for(const c of s){x^=c.codePointAt(0);x=Math.imul(x,0x01000193)>>>0}return x.toString(16)};
const ogr=document.getElementById("ogr");
if(!window.BTY_AYAR||BTY_AYAR.paket())ogr.hidden=true;
function modal(html){const m=document.createElement("div");m.id="omod";m.innerHTML=`<div class="okut">${html}</div>`;document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.remove()};return m}
function sifre(){
 const m=modal(`<h3>Öğretmen girişi</h3><input id="osf" type="password" inputmode="numeric" autocomplete="off" placeholder="Şifre"><p class="oer" id="oer" hidden>Şifre yanlış.</p><div class="oal"><button class="btn" id="oip">Vazgeç</button><button class="btn ok" id="ogi">Giriş</button></div>`);
 const i=m.querySelector("#osf");i.focus();
 const dene=()=>{if(ohash("bty-ogretmen:"+i.value.trim())===OPWH){m.remove();panel()}else{m.querySelector("#oer").hidden=false;i.value="";i.focus()}};
 m.querySelector("#ogi").onclick=dene;i.onkeydown=e=>{if(e.key==="Enter")dene()};m.querySelector("#oip").onclick=()=>m.remove()}
const panel=()=>BTY_AYAR.panel(()=>{M=BTY_AYAR.oku();goster()});
ogr.onclick=()=>BTY_AYAR.ogretmen()?panel():sifre();
document.getElementById("fs").onclick=()=>{const d=document,e=d.documentElement;try{const on=d.fullscreenElement||d.webkitFullscreenElement;const p=on?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>{})}catch(x){}};
})();
