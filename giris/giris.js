/* Giriş sayfası · ders ve yazılı seçimi. © Mehmet Karadeniz, 2026-2027 */
document.body.insertAdjacentHTML("afterbegin",`<header><h1>BTY Yazılıya Hazırlık</h1><span class="ver" id="ver"></span><button class="ib" id="ogr" title="Öğretmen paneli" aria-label="Öğretmen paneli"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4.5"/><path d="M11.3 11.7 20 3M16 7l3 3"/></svg></button><button class="ib" id="tsr" title="Tasarım seç" aria-label="Tasarım seç"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.6-2.2-.6-1.7.4-2.8 2-2.8H18a3 3 0 0 0 3-3c0-5.5-4-10-9-10Z"/><path d="M7.5 12h.01M9.5 7.8h.01M14.5 7.8h.01" stroke-width="2.8"/></svg></button><button class="ib" id="paylas"></button><button class="ib" id="tema"></button><button class="ib" id="fs" title="Tam ekran" aria-label="Tam ekran"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6"/></svg></button></header>
<main id="ana"></main>
<footer>© Mehmet Karadeniz, 2026-2027</footer>`);
(function(){
/* surum.js düğmelere simge olarak yazı koyar; burada yerine çizim gösterilir */
const simge=(id,html)=>{const b=document.getElementById(id),koy=()=>{if(!b.querySelector("svg"))b.innerHTML=html};koy();new MutationObserver(koy).observe(b,{childList:true})};
try{btyTemaDugme(document.getElementById("tema"));btyPaylasDugme(document.getElementById("paylas"))}catch(e){}
simge("tema",`<svg class="gn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg><svg class="ay" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`);
const PAY=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 6.5 12 3l4 3.5"/><path d="M8 10H6a1.6 1.6 0 0 0-1.6 1.6v7.8A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.6-1.6v-7.8A1.6 1.6 0 0 0 18 10h-2"/></svg>`,TAMAM=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 13 4.5 4.5L19 7"/></svg>`,pb=document.getElementById("paylas");
new MutationObserver(()=>{if(!pb.querySelector("svg"))pb.innerHTML=pb.textContent==="✔"?TAMAM:PAY}).observe(pb,{childList:true});pb.innerHTML=PAY;
try{document.getElementById("ver").textContent=SURUM}catch(e){}
const ana=document.getElementById("ana"),SAG=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`,KIL=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;
let M=window.BTY_AYAR?BTY_AYAR.oku():null;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
/* Tek ekran: her sınıfın altında açık yazılıları düğme olarak, kapalıları tek satır yazı olarak dizer.
   Öğretmen girişi yapıldıysa kapalı yazılılar da düğme olur. */
function ciz(){
 const AY=window.BTY_AYAR,og=AY&&AY.ogretmen();
 ana.innerHTML=`<h2>Hangi sınıftasın?</h2><div class="grid">`+DERSLER.map(d=>{
  const H=YAZILILAR.filter(y=>d.hazir[y.id]),ac=H.filter(y=>!AY||AY.acik(M,d.id,y.id)),kp=H.filter(y=>ac.indexOf(y)<0),yol=y=>`dersler/${esc(d.id)}/${esc(y.id)}/`,n=parseInt(d.ad,10)||"";
  return `<section class="ders s${n}" id="d-${esc(d.id)}"><div class="no" aria-hidden="true"><b>${n}</b></div><div class="bil"><h3>${esc(d.ad)}</h3><p>${esc(d.alt)}</p><div class="yzl">`+
   ac.map(y=>`<a class="yaz" href="${yol(y)}">${esc(y.ad)}${SAG}</a>`).join("")+
   (og?kp.map(y=>`<a class="yaz og" href="${yol(y)}" title="Öğrencilere kapalı">${esc(y.ad)}${KIL}</a>`).join(""):"")+
   `</div>${!og&&kp.length?`<p class="kpl">${ac.length?`${kp.length} yazılı şu an kapalı`:"Şu an açık yazılı yok. Öğretmenin açınca burada görünür."}</p>`:""}</div></section>`}).join("")+`</div>`}
function goster(){ciz();const e=document.getElementById("d-"+decodeURIComponent(location.hash.slice(1)));if(e)e.scrollIntoView({block:"nearest"})}
addEventListener("hashchange",goster);goster();
/* Açık/kapalı ayarı: önce son bilinen ayarla çiz, sunucudan gelince yeniden çiz */
if(window.BTY_AYAR){BTY_AYAR.al().then(m=>{M=m;ciz()})}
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
const panel=()=>BTY_AYAR.panel(()=>{M=BTY_AYAR.oku();ciz()});
ogr.onclick=()=>BTY_AYAR.ogretmen()?panel():sifre();
/* ---------- Tasarım seçimi ---------- */
document.getElementById("tsr").onclick=()=>{
 const m=modal(`<h3>Tasarım seç</h3><div class="tsl" role="radiogroup" aria-label="Tasarım">${TASARIMLAR.map(t=>`<button class="ts" role="radio" data-t="${t.id}"><span class="tso t-${t.id}" aria-hidden="true" style="background:${t.r[0]};color:${t.r[4]}"><b>5</b><i style="background:${t.r[1]}"></i><i style="background:${t.r[3]}"></i><i style="background:${t.r[2]}"></i></span><span>${t.ad}</span></button>`).join("")}</div><div class="oal"><button class="btn ok" id="tsk">Tamam</button></div>`);
 const L=[...m.querySelectorAll(".ts")],isa=()=>L.forEach(b=>b.setAttribute("aria-checked",b.dataset.t===btyTasarim()));
 isa();L.forEach(b=>b.onclick=()=>{btyTasarimSec(b.dataset.t);isa()});m.querySelector("#tsk").onclick=()=>m.remove()};
document.getElementById("fs").onclick=()=>{const d=document,e=d.documentElement;try{const on=d.fullscreenElement||d.webkitFullscreenElement;const p=on?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>{})}catch(x){}};
})();
