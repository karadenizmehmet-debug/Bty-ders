/* Giriş sayfası · ders ve yazılı seçimi. © Mehmet Karadeniz, 2026-2027 */
document.body.insertAdjacentHTML("afterbegin",`<header><h1>BTY Yazılıya Hazırlık</h1><span class="ver" id="ver"></span><button class="btn" id="geri" hidden aria-label="Dersler"><i aria-hidden="true">◀</i><span>Dersler</span></button><button class="btn" id="ogr" title="Öğretmen paneli" aria-label="Öğretmen paneli">🔑</button><button class="btn" id="paylas"></button><button class="btn" id="tema"></button><button class="btn" id="fs" title="Tam ekran" aria-label="Tam ekran">⛶</button></header>
<main id="ana"></main>
<footer>© Mehmet Karadeniz, 2026-2027</footer>`);
(function(){
try{btyTemaDugme(document.getElementById("tema"));btyPaylasDugme(document.getElementById("paylas"))}catch(e){}
try{document.getElementById("ver").textContent=SURUM}catch(e){}
const ana=document.getElementById("ana"),geri=document.getElementById("geri");
let M=window.BTY_AYAR?BTY_AYAR.oku():null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
function dersler(){
 geri.hidden=true;document.title="BTY Yazılıya Hazırlık";
 ana.innerHTML=`<h2>Hangi ders?</h2><p class="sub">Dersini seç, sonra hazırlanacağın yazılıyı seç.</p><div class="grid">`+
 DERSLER.map(d=>`<a class="card" href="#${esc(d.id)}"><div class="em">${d.emoji}</div><b>${esc(d.ad)}</b><span>${esc(d.alt)}</span><div class="st">Konu özeti, örnek sorular</div></a>`).join("")+`</div>`}
function yazililar(d){
 geri.hidden=false;document.title=d.ad+" · "+d.alt;
 const AY=window.BTY_AYAR,og=AY&&AY.ogretmen();
 ana.innerHTML=`<h2>${d.emoji} ${esc(d.ad)} · ${esc(d.alt)}</h2><p class="sub">Hangi yazılıya hazırlanıyorsun?</p><div class="grid yz">`+
 YAZILILAR.map(y=>{const ac=!AY||AY.acik(M,d.id,y.id);return !d.hazir[y.id]
  ?`<div class="card off" aria-disabled="true"><div class="em">⏳</div><b>${esc(y.ad)}</b><span>Henüz hazır değil</span><div class="st">Yakında</div></div>`
  :ac||og?`<a class="card" href="dersler/${esc(d.id)}/${esc(y.id)}/"><div class="em">${ac?"📝":"🔒"}</div><b>${esc(y.ad)}</b><span>${ac?"Konu özeti, sözlük ve sorular":"Öğrencilere kapalı · öğretmen görünümü"}</span><div class="st">▶ Başla</div></a>`
  :`<div class="card off" aria-disabled="true"><div class="em">🔒</div><b>${esc(y.ad)}</b><span>Şu an kapalı</span><div class="st">Öğretmen açınca kullanılabilir</div></div>`}).join("")+`</div>`}
function goster(){const id=decodeURIComponent(location.hash.slice(1)),d=DERSLER.find(x=>x.id===id);d?yazililar(d):dersler();scrollTo(0,0)}
geri.onclick=()=>{location.hash=""};
addEventListener("hashchange",goster);goster();
/* Açık/kapalı ayarı: önce son bilinen ayarla çiz, sunucudan gelince yeniden çiz */
if(window.BTY_AYAR){BTY_AYAR.al().then(m=>{M=m;goster()})}
/* ---------- Öğretmen paneli ---------- */
const OPWH="eb74fd21"; /* şifrenin özeti; şifre kodda açık yazılmaz */
const ohash=s=>{let x=0x811c9dc5;for(const c of s){x^=c.codePointAt(0);x=Math.imul(x,0x01000193)>>>0}return x.toString(16)};
const ogr=document.getElementById("ogr");
if(!window.BTY_AYAR||BTY_AYAR.paket())ogr.hidden=true;
function modal(html){const m=document.createElement("div");m.id="omod";m.innerHTML=`<div class="okut">${html}</div>`;document.body.appendChild(m);m.onclick=e=>{if(e.target===m)m.remove()};return m}
function sifre(){
 const m=modal(`<h3>🔑 Öğretmen girişi</h3><input id="osf" type="password" inputmode="numeric" autocomplete="off" placeholder="Şifre"><p class="oer" id="oer" hidden>Şifre yanlış.</p><div class="oal"><button class="btn" id="oip">Vazgeç</button><button class="btn ok" id="ogi">Giriş</button></div>`);
 const i=m.querySelector("#osf");i.focus();
 const dene=()=>{if(ohash("bty-ogretmen:"+i.value.trim())===OPWH){BTY_AYAR.ogretmenOl();m.remove();panel()}else{m.querySelector("#oer").hidden=false;i.value="";i.focus()}};
 m.querySelector("#ogi").onclick=dene;i.onkeydown=e=>{if(e.key==="Enter")dene()};m.querySelector("#oip").onclick=()=>m.remove()}
async function panel(){
 const m=modal(`<h3>🔑 Yazılıları aç / kapat</h3><p class="oac">Kapalı yazılılar öğrencilere soluk görünür ve açılmaz.</p><div id="oli">Ayar okunuyor…</div>
 <div class="oal"><button class="btn" id="oha">Hepsini aç</button><button class="btn" id="ohk">Hepsini kapat</button><span style="flex:1"></span><button class="btn" id="oip">Kapat</button><button class="btn ok" id="oka">Kaydet</button></div><p class="oac" id="odu"></p>`);
 const mm=await BTY_AYAR.al()||{},li=m.querySelector("#oli"),du=m.querySelector("#odu");
 li.innerHTML=DERSLER.map(d=>`<div class="ode"><b>${d.emoji} ${esc(d.ad)}</b>`+YAZILILAR.filter(y=>d.hazir[y.id]).map(y=>{const k=BTY_AYAR.anahtar(d.id,y.id);
  return `<label class="osw"><input type="checkbox" data-k="${esc(k)}" ${mm[k]===false?"":"checked"}><span>${esc(y.ad)}</span></label>`}).join("")+`</div>`).join("");
 const kutular=()=>[...li.querySelectorAll("input[data-k]")];
 m.querySelector("#oha").onclick=()=>kutular().forEach(c=>c.checked=true);
 m.querySelector("#ohk").onclick=()=>kutular().forEach(c=>c.checked=false);
 m.querySelector("#oip").onclick=()=>{m.remove();goster()};
 m.querySelector("#oka").onclick=async()=>{const yeni={};kutular().forEach(c=>yeni[c.dataset.k]=c.checked);du.textContent="Kaydediliyor…";
  try{await BTY_AYAR.kaydet(yeni);M=yeni;du.textContent="✅ Kaydedildi. Öğrenciler sayfayı yenileyince yeni ayarı görür.";goster()}
  catch(e){du.textContent="❌ Kaydedilemedi ("+e.message+"). Firebase'de Firestore açılmamış ya da kuralları eklenmemiş olabilir."}};
}
ogr.onclick=()=>BTY_AYAR.ogretmen()?panel():sifre();
document.getElementById("fs").onclick=()=>{const d=document,e=d.documentElement;try{const on=d.fullscreenElement||d.webkitFullscreenElement;const p=on?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>{})}catch(x){}};
})();
