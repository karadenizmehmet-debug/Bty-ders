/* ============================================================
   BTY Ders · Ortak Soru-Cevap Motoru
   Her yazılı klasöründeki veri.js şu değişkenleri tanımlar:
     BILGI  : ders adı, sınav adı, emoji, PDF başlığı, dosya adı
     S      : konu özeti sayfaları
     W      : sözlük
     Q      : sorular  {o?, d, f?, s, t, q, h, a, p?}
     OC, OCN, SEN (isteğe bağlı): öğrenme çıktıları ve sınavdaki
              soru dağılımı (toplam soru sayısı SEN toplamıdır). Varsa Basit/Orta/Zor PDF'leri bu
              dağılıma birebir uyar; yoksa zorluk karışımı kullanılır.
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
(function(){
"use strict";
const B=typeof BILGI!=="undefined"?BILGI:{},HAS_OC=typeof OC!=="undefined"&&typeof SEN!=="undefined";
const KOK=document.currentScript.src.replace(/motor\/motor\.js.*$/,"");
const isF=x=>!!(x.f||x.p);

/* ---------- İSKELET ---------- */
document.title=`${B.ders} · ${B.sinav}`;
const SVG=(p,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const SNF=((B.ders||"").match(/\d+/)||[""])[0];document.body.classList.add("s"+SNF);
document.body.insertAdjacentHTML("afterbegin",`<div id="stage">
<div id="top"><button class="ib" id="hm" title="Geri dön" aria-label="Geri dön">${SVG('<path d="m15 5-7 7 7 7"/>',2.4)}</button><h1>${SNF?SNF+". Sınıf":B.ders}<span>${B.sinav}</span>${typeof SURUM!=="undefined"?`<small>${SURUM}</small>`:""}</h1>
<div class="sek"><button id="tl">Konu</button><button id="ti">İstasyon</button><button id="tq">Sorular</button><button id="tg">Sözlük</button></div>
<button class="ib" id="tp" title="PDF (öğretmen)">PDF</button><button class="ib" id="zm" title="Uzaklaştır" aria-label="Uzaklaştır">${SVG('<path d="M5 12h14"/>')}</button><button class="ib" id="zl" title="Yakınlaştırmayı sıfırla">100%</button><button class="ib" id="zp" title="Yakınlaştır" aria-label="Yakınlaştır">${SVG('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M10.5 7.8v5.4M7.8 10.5h5.4"/>')}</button><button class="ib" id="fs" title="Tam ekran" aria-label="Tam ekran">${SVG('<path d="M9 3H3v6M15 3h6v6M9 21H3v-6M15 21h6v-6"/>')}</button></div>
<div id="main"><div id="zin"></div></div>
<div id="nav"><button id="pv">Geri</button><div id="ilr"><div id="dots"></div><span id="say"></span></div><button id="nx">İleri</button></div>
<div id="cr">© Mehmet Karadeniz, 2026-2027</div>
<div id="toast" hidden></div>
<div id="so" hidden></div>
<div id="pw" hidden><div class="pwb"><div class="pwt">PDF bölümü için şifre gir</div>
<input id="pwi" type="password" inputmode="numeric" autocomplete="off" aria-label="Şifre">
<div id="pwe" class="pwe" hidden>Şifre yanlış, tekrar dene.</div>
<div class="pwr"><button class="go alt" id="pwno">Vazgeç</button><button class="go" id="pwok">Aç</button></div></div></div>
</div>`);

const WP=12,WN=Math.ceil(W.length/WP),LVN={1:"Basit",2:"Orta",3:"Zor"};
let sel=Q.map(()=>true);

/* ---------- DURUM ---------- */
const $=s=>document.querySelector(s),Z=$("#zin"),D=$("#dots");
let mode="home",ui=0,si=0,qi=0,gi=0,st=Q.map(()=>0);
let z=1,tx=0,ty=0,lk="";
/* Ekran dikeyse (telefon) 480 px genişlikte dikey düzen, yataysa 1280x720 tahta düzeni */
let PORT=false;
function fit(){if(/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||""))return;const sg=$("#stage"),de=document.documentElement,w=de.clientWidth||innerWidth,h=de.clientHeight||innerHeight,p=h>w;
 if(p!==PORT){PORT=p;document.body.classList.toggle("port",p);z=1;tx=ty=0;ap()}
 if(p){const k=w/480;sg.style.width="480px";sg.style.height=(h/k)+"px";sg.style.transform=`translate(-50%,-50%) scale(${k})`}
 else{const k=Math.min(w/1280,h/720);sg.style.width="1280px";sg.style.height="720px";sg.style.transform=`translate(-50%,-50%) scale(${k})`}}
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,4000)}
function dots(n,cur,cls,go){D.innerHTML="";$("#say").textContent=(cur+1)+" / "+n;for(let i=0;i<n;i++){const b=document.createElement("button");b.className="d "+(i==cur?"cur ":"")+cls(i);b.title=i+1;b.setAttribute("aria-label",(i+1)+". sayfa");b.onclick=()=>go(i);D.appendChild(b)}}
const ocTag=o=>HAS_OC&&o!=null?OC[o]:"";

/* Ana ekran: sırayla üç adım (konu, istasyon, sorular); sözlük ve kısa özet yan bağlantı */
function home(){
 let yl=0;try{const o=JSON.parse(localStorage.getItem("bty-ist:"+(B.dosya||"yazili")))||{};for(const k in o)yl+=o[k]||0}catch(e){}
 const cz=st.filter(x=>x==2).length,ad=(id,n,b,t,e)=>`<button class="ad${n==1?" ilk":""}" id="${id}"><i>${n}</i><span><b>${b}</b><small>${t}</small></span>${e?`<em>${e}</em>`:""}</button>`;
 Z.innerHTML=`<div class="ev"><div class="evn"><h2>${B.sinav}</h2><p>${B.baslik}</p><b aria-hidden="true">${SNF}</b></div><div class="yol">${
  B.sunu?ad("g0",1,"Konuyu öğren","Resimli slaytlarla adım adım anlatım"):ad("g1",1,"Konuyu öğren","Kısa kartlarla konu özeti")}${
  ad("g5",2,"İstasyonda pekiştir","Oyun gibi etkinliklerle yıldız topla",yl?yl+" yıldız":"")}${
  ad("g2",3,"Soruları çöz",Q.length+" soru, ipuçları ve cevaplarıyla",cz?cz+" / "+Q.length:"")}<div class="evl">${B.sunu?`<button class="lnk" id="g1">Kısa özet</button>`:""}<button class="lnk" id="g4">Sözlük</button></div></div></div>`;
 if(B.sunu)$("#g0").onclick=()=>{mode="sunu";ui=0;draw()};$("#g1").onclick=()=>{mode="learn";si=0;draw()};$("#g5").onclick=()=>{mode="ist";draw()};$("#g4").onclick=()=>{mode="gloss";gi=0;draw()};$("#g2").onclick=()=>{mode="menu";draw()};
 $("#pv").disabled=true;$("#nx").disabled=false;D.innerHTML=""}

function learn(){
const [h,intro,cs,o,lb]=S[si];const n=cs.length,c=n<=4?n:3,L=lb||B.karsilastirma||["",""],oc=ocTag(o);
Z.innerHTML=`<h2>${h}${oc?`<span class="oc">${oc}</span>`:""}${B.sunu?`<button class="tab don" id="sdon">Resimli anlatım</button>`:""}</h2><p class="intro">${intro}</p><div class="grid" style="--c:${c}">`+cs.map(k=>k[2]===null?
`<div class="card"><div class="em">${k[0]}</div><b>${k[1]}</b><div class="cmp"><div class="n"><small>${L[0]}</small>${k[4]}</div><div class="y"><small>${L[1]}</small>${k[5]}</div></div></div>`:
`<div class="card"><div class="em">${k[0]}</div><b>${k[1]}</b><p>${k[2]}</p><div class="ex">${k[3]}</div></div>`).join("")+`</div>`;
sigdir(Z.querySelectorAll(".card"));
if(B.sunu)$("#sdon").onclick=()=>{mode="sunu";draw()};
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=si==S.length-1?"Sözlüğe geç":"İleri";
dots(S.length,si,i=>i<si?"g":"",i=>{si=i;draw()});}
/* Taşan kartlarda yazıları kart içine sığana kadar biraz küçült (içerik değişmez) */
function sigdir(L,s){L.forEach(c=>{for(let k=0;k<8&&c.scrollHeight>c.clientHeight+1;k++){const E=c.querySelectorAll(s||"b,p,.ex,.em,.cmp div,small");
 (E.length?E:[c]).forEach(e=>{e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*.94)+"px"})}})}

function gloss(){
const part=W.slice(gi*WP,gi*WP+WP);
Z.innerHTML=`<h2>Sözlük</h2><div class="wg">`+part.map(w=>`<div class="wc"><b>${w[0]}</b><p>${w[1]}</p><span>${w[2]}</span></div>`).join("")+`</div>`;sigdir(Z.querySelectorAll(".wc"),"b,p,span");
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=gi==WN-1?"Sorulara geç":"İleri";
dots(WN,gi,i=>i<gi?"g":"",i=>{gi=i;draw()});}

function menu(){
const cols=Math.max(6,Math.ceil(Q.length/3));
Z.innerHTML=`<div class="mtop"><h2>Sorular</h2><div class="lgd"><span><i style="background:var(--hint)"></i>İpucuna bakıldı</span><span><i style="background:var(--ok)"></i>Cevap açıldı</span></div></div><div class="menu" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${Math.ceil(Q.length/cols)},1fr)">`+
Q.map((x,i)=>`<button class="mi ${st[i]==2?"a":st[i]==1?"h":""}" data-i="${i}"><span class="k">${i+1}</span><span class="s">${x.s}</span></button>`).join("")+`</div>`;
Z.querySelectorAll(".mi").forEach(b=>b.onclick=()=>{qi=+b.dataset.i;mode="quiz";draw()});
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent="1. soru";D.innerHTML="";}

function quiz(){
const x=Q[qi],s=st[qi],oc=ocTag(x.o);document.body.classList.toggle("bekle",s<2);
Z.innerHTML=`<div class="qhead"><span class="qn">Soru ${qi+1}</span><span class="tag">${oc?OCN[x.o]:x.t}</span><button class="tab" id="qtm">Tüm sorular</button></div>
${x.g&&window.GORSEL?`<div class="qtop"><div class="qq">${x.q}</div><div class="gv">${GORSEL(x.g)}</div></div>`:`<div class="qq ${x.q.length>250?"xlong":x.q.length>150?"long":""}">${x.q}</div>`}
<div class="pan">${s>=1?`<div class="box hb"><span class="lb">İpucu</span><div class="tx">${x.h}</div></div>`:`<button class="rv" id="bh">İpucunu göster</button>`}${s>=2?`<div class="box ab"><span class="lb">Cevap</span><div class="tx">${x.a}</div></div>`:s>=1?`<button class="rv" id="ba">Cevabı göster</button>`:""}</div>`;
$("#qtm").onclick=()=>{mode="menu";draw()};
sigdir(Z.querySelectorAll(".box"),".tx");sigdir(Z.querySelectorAll(".qq"),"x-yok");
const bh=$("#bh"),ba=$("#ba");const goz=()=>{const e=$(".pan").lastElementChild;if(PORT&&e.scrollIntoView)e.scrollIntoView({block:"nearest",behavior:"smooth"})};if(bh)bh.onclick=()=>{st[qi]=1;quiz();goz()};if(ba)ba.onclick=()=>{st[qi]=2;quiz();goz()};
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=qi==Q.length-1?"Bitir":"Sonraki";
dots(Q.length,qi,i=>st[i]==2?"a":st[i]==1?"h":"",i=>{qi=i;draw()});}

/* ---------- PDF ---------- */
let pdfCv=false,sonD=0;/* cevaplı mı; son kullanılan hazır seçim (1 basit, 2 orta, 3 zor, 0 elle) */
let pdfGv=true;/* true: görselli, false: görselsiz */
const hasG=Q.some(x=>x.g);
function pdfv(){
const n=sel.filter(Boolean).length,sec=(id,L)=>`<div class="sec">${L.map(([k,t,on])=>`<button id="${id+k}" aria-pressed="${!!on}">${t}</button>`).join("")}</div>`;
const dz=[1,2,3].filter(l=>l<3||Q.some(x=>x.d==3));
Z.innerHTML=`<div class="pdf"><div class="pdl"><div class="pdh"><h2>Sorular</h2><span class="cnt">${n} seçili</span><button class="tab" id="pa">Tümünü seç</button><button class="tab" id="pc">Temizle</button></div>
<div class="pl" style="grid-template-rows:repeat(${Math.max(11,Math.ceil(Q.length/2))},1fr)">`+Q.map((x,i)=>`<div class="pi ${sel[i]?"on":""}"><button class="cbt" data-i="${i}" role="checkbox" aria-checked="${sel[i]}" aria-label="${i+1}. soruyu seç"><span class="cb">${sel[i]?SVG('<path d="m5 13 4.5 4.5L19 7"/>',3.4):""}</span></button><button class="pg1" data-o="${i}" title="Soruyu göster"><b>${i+1}</b><span class="pt">${x.s}</span><span class="lv">${isF(x)?"Fikir":LVN[x.d]}</span></button></div>`).join("")+`</div></div>
<div class="pda"><div class="al"><span>Hazır seçim</span>${sec("hz",dz.map(l=>[l,LVN[l],sonD==l]))}<small>${HAS_OC?`Sınav dağılımına uygun ${SEN.reduce((a,b)=>a+b,0)} soru seçer.`:"Bu düzeyde 10 soru seçer."}</small></div>
<div class="al"><span>Cevaplar</span>${sec("cv",[[0,"Sadece sorular",!pdfCv],[1,"Cevaplı",pdfCv]])}</div>
${hasG?`<div class="al"><span>Görseller</span>${sec("gv",[[1,"Görselli",pdfGv],[0,"Görselsiz",!pdfGv]])}</div>`:""}
<input id="oka" aria-label="Kâğıtta yazacak okul adı" placeholder="Okul adı (kâğıtta yazar)" autocomplete="off">
<button class="go" id="p1" ${n?"":"disabled"}>PDF indir</button><button class="go alt sm" id="p3">Yazılı kâğıdı hazırla</button>
${PAKETTE?"":`<div class="pdk"><button class="lnk" id="yap">Yazılıları aç / kapat</button><button class="lnk" id="ph">HTML indir</button></div>`}</div></div>`;
Z.querySelectorAll(".cbt").forEach(b=>b.onclick=()=>{sel[+b.dataset.i]=!sel[+b.dataset.i];sonD=0;pdfv()});
Z.querySelectorAll(".pg1").forEach(b=>b.onclick=()=>soruAc(+b.dataset.o));
/* Okul adı yazılı kâğıdı formuyla ortaktır ("bty-yazili", yalnızca bu tarayıcıda) */
const ok=$("#oka");ok.value=okulAdi();ok.onkeydown=e=>{e.stopPropagation();if(e.key=="Enter")ok.blur()};
ok.oninput=()=>{let o={};try{o=JSON.parse(localStorage.getItem("bty-yazili"))||{}}catch(e){}o.okul=ok.value;try{localStorage.setItem("bty-yazili",JSON.stringify(o))}catch(e){}};
$("#pa").onclick=()=>{sel=sel.map(()=>true);sonD=0;pdfv()};$("#pc").onclick=()=>{sel=sel.map(()=>false);sonD=0;pdfv()};
if(hasG){$("#gv1").onclick=()=>{pdfGv=true;pdfv()};$("#gv0").onclick=()=>{pdfGv=false;pdfv()}}
$("#cv0").onclick=()=>{pdfCv=false;pdfv()};$("#cv1").onclick=()=>{pdfCv=true;pdfv()};
dz.forEach(l=>$("#hz"+l).onclick=()=>{pickLevel(l);sonD=l;pdfv()});
$("#p1").onclick=()=>askPw(()=>makePdf(pdfCv,sonD?LVN[sonD]:null));$("#p3").onclick=()=>askPw(yaziliForm);
if(!PAKETTE){$("#ph").onclick=()=>askPw(htmlIndir);$("#yap").onclick=()=>askPw(yaziliAyar)}
$("#pv").disabled=false;$("#nx").disabled=true;D.innerHTML="";}

/* PDF listesinde soruya dokununca açılan önizleme: soru, görsel, cevap; önceki/sonraki ve seçme düğmesi */
function soruKapat(){$("#so").hidden=true;$("#so").innerHTML=""}
function soruAc(i){const x=Q[i],w=$("#so"),oc=ocTag(x.o);w.hidden=false;
w.innerHTML=`<div class="sob"><div class="soh"><span class="qn">Soru ${i+1}</span><span class="tag">${isF(x)?"Fikir":LVN[x.d]}${oc?`, ${oc} ${OCN[x.o]}`:""}</span><button class="ib" id="sok" aria-label="Kapat">${SVG('<path d="M6 6l12 12M18 6 6 18"/>')}</button></div>
<div class="sog"><div class="sq">${x.q}</div>${x.g&&window.GORSEL?`<div class="gv">${GORSEL(x.g)}</div>`:""}<div class="sa"><b>Cevap</b>${x.p||x.a}</div></div>
<div class="sor"><button class="go alt sm" id="sog1" ${i?"":"disabled"}>Önceki</button><button class="go sm ${sel[i]?"":"alt"}" id="sos">${sel[i]?"Seçili":"Seç"}</button><button class="go alt sm" id="sos1" ${i<Q.length-1?"":"disabled"}>Sonraki</button></div></div>`;
$("#sok").onclick=soruKapat;w.onclick=e=>{if(e.target===w)soruKapat()};
$("#sog1").onclick=()=>soruAc(i-1);$("#sos1").onclick=()=>soruAc(i+1);
$("#sos").onclick=()=>{sel[i]=!sel[i];sonD=0;pdfv();soruAc(i)}}

const shuf=a=>{for(let j=a.length-1;j>0;j--){const r=Math.floor(Math.random()*(j+1));[a[j],a[r]]=[a[r],a[j]]}return a};
/* Düzeye göre sınav soruları (dağılım yoksa 10 soru).
   Dağılım (SEN) varsa: her kazanımdan tam SEN sayısı kadar soru, hiçbir kazanım atlanmaz; fikir sorusu
   varsa biri rastgele seçilip kendi kazanımının payından sayılır; kalanlar seçilen düzeye en yakın olanlardan.
   Dağılım yoksa: [basit, orta, zor] karışımı. */
const PREF={1:[1,2,3],2:[2,1,3],3:[3,2,1]},MIX={1:[7,3,0],2:[3,5,2],3:[1,4,5]};
function pickLevel(l){const pick=new Set();
 if(HAS_OC){const F=Q.map((x,i)=>isF(x)?i:-1).filter(i=>i>=0),fk=F.length?F[Math.floor(Math.random()*F.length)]:-1;
  if(fk>=0)pick.add(fk);
  SEN.forEach((need,o)=>{const left=need-(fk>=0&&Q[fk].o==o?1:0);
   const g=Q.map((x,i)=>({i,r:PREF[l].indexOf(x.d),k:Math.random()})).filter(e=>Q[e.i].o==o&&!isF(Q[e.i]));
   g.sort((a,b)=>a.r-b.r||a.k-b.k);g.slice(0,left).forEach(e=>pick.add(e.i))});
  sel=Q.map((_,i)=>pick.has(i));
  const c=SEN.map((_,o)=>Q.filter((x,i)=>sel[i]&&x.o==o).length);
  if(c.some((n,o)=>n!==SEN[o]))throw new Error("Sınav dağılımı sağlanamadı");
 }else{[1,2,3].forEach((d,k)=>shuf(Q.map((x,i)=>x.d==d?i:-1).filter(i=>i>=0)).slice(0,MIX[l][k]).forEach(i=>pick.add(i)));
  sel=Q.map((_,i)=>pick.has(i))}}

/* İndirme: claude.ai içinde açıldıysa onun indirme özelliği, değilse (GitHub Pages vb.) normal tarayıcı indirmesi */
const dlP=(window.claude&&window.claude.use)?window.claude.use("downloads").catch(()=>null):Promise.resolve(null);
async function saveFile(name,blob){const dl=await dlP;if(dl)return dl.save({filename:name,data:blob});
 const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}
function loadJs(src){return new Promise((ok,no)=>{if(document.querySelector(`script[src="${src}"]`))return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
const plain=h=>h.replace(/<br\s*\/?>/g,"\n").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&");
let busy=false,unlocked=false;
/* Şifre kodda açık yazılmaz, yalnızca özeti (hash) saklanır. Değiştirmek için: README.md */
const PWH="cf93af25";
const hash=s=>{let x=0x811c9dc5;for(const c of s){x^=c.codePointAt(0);x=Math.imul(x,0x01000193)>>>0}return x.toString(16)};
function askPw(ok){if(unlocked)return ok();const w=$("#pw"),i=$("#pwi"),er=$("#pwe");w.hidden=false;i.value="";er.hidden=true;setTimeout(()=>i.focus(),50);
 const done=()=>{w.hidden=true;$("#pwok").onclick=$("#pwno").onclick=i.onkeydown=null};
 const tryIt=()=>{if(hash("bty-ders:"+i.value.trim())===PWH){unlocked=true;done();ok()}else{er.hidden=false;i.value="";i.focus()}};
 $("#pwok").onclick=tryIt;$("#pwno").onclick=done;i.onkeydown=e=>{e.stopPropagation();if(e.key=="Enter")tryIt();if(e.key=="Escape")done()}}
/* PDF: dar kenar boşlukları. İlk düzeyden başlanır; 2 sayfayı geçerse görseller, yazı ve satır araları küçülür.
   yan:1 olan sıkı düzeylerde görsel her zaman sorunun sağına konur, cevap satırı da solda kalır */
const LV=[{fs:12.5,af:12,ln:3,lg:19,qg:14,gh:125},{fs:12,af:11.5,ln:3,lg:18,qg:12,gh:100},{fs:11.5,af:11,ln:2,lg:17,qg:11,gh:88},{fs:11,af:10.5,ln:2,lg:16,qg:9,gh:76},{fs:10.5,af:10,ln:1,lg:15,qg:8,gh:66},{fs:10,af:9.5,ln:1,lg:14,qg:7,gh:62,yan:1},{fs:9.5,af:9,ln:1,lg:13,qg:6,gh:52,yan:1},{fs:9,af:8.5,ln:1,lg:12,qg:5,gh:44,yan:1},{fs:8.5,af:8,ln:1,lg:11,qg:4,gh:36,yan:1},{fs:8,af:7.5,ln:1,lg:10,qg:3,gh:29,yan:1},{fs:7.5,af:7,ln:1,lg:9,qg:2.5,gh:24,yan:1}];
/* Kâğıt renkleri: yazılı kâğıdı fotokopide bozulmasın diye siyah-gri; hazırlık kâğıdında lacivert vurgu */
const PR={ink:"#1f2430",gri:"#6b7280",cizgi:"#c3c8d2",acik:"#f1f3f6",vurgu:"#3b2b8f",cevap:"#0f8a5f"};
const buyuk=t=>String(t||"").trim().toLocaleUpperCase("tr-TR");
const okulAdi=()=>{try{return((JSON.parse(localStorage.getItem("bty-yazili"))||{}).okul||"").trim()}catch(e){return""}};
const sinifAdi=()=>((B.ders||"").match(/\d+\. Sınıf/)||[""])[0];
/* Başlık: solda okul (küçük), kâğıdın adı (büyük), ders satırı; sağda gri küçük bilgiler */
function pdfBas(okul,ad,alt,sag,renk,PW){
 const sol=[];
 if(okul)sol.push({text:buyuk(okul),fontSize:9.5,bold:true,color:PR.gri,characterSpacing:.7,margin:[0,0,0,3]});
 sol.push({text:ad,fontSize:17,bold:true,color:renk});
 if(alt)sol.push({text:alt,fontSize:10,color:PR.gri,margin:[0,2,0,0]});
 return[{columns:[{width:"*",stack:sol},{width:"auto",stack:sag.filter(Boolean).map(t=>({text:t,fontSize:9,color:PR.gri,alignment:"right",margin:[0,0,0,2]}))}],columnGap:14},
  {canvas:[{type:"line",x1:0,y1:0,x2:PW,y2:0,lineWidth:.7,lineColor:PR.cizgi},{type:"line",x1:0,y1:0,x2:46,y2:0,lineWidth:2.4,lineColor:renk}],margin:[0,8,0,9]}]}
/* Öğrencinin dolduracağı yuvarlak köşeli kutular: [başlık, genişlik] */
function pdfKutu(K,h){
 return{columns:K.map(([t,w])=>({width:w,stack:[{canvas:[{type:"rect",x:0,y:0,w:w,h:h,r:6,lineWidth:.8,lineColor:PR.cizgi}]},{text:t,fontSize:7.5,color:PR.gri,margin:[8,4-h,0,h-13]}]})),columnGap:8,margin:[0,0,0,8]}}
/* Y: yazılı kâğıdı bilgileri (yaziliForm); yoksa yazılıya hazırlık kâğıdı */
function yaziliBas(Y,withA,PW,n){
 const o=pdfBas(Y.okul,Y.sinav.trim()+(withA?" · Cevap Anahtarı":""),[Y.ders,Y.sinif].map(t=>t.trim()).filter(Boolean).join("  ·  "),[Y.yil.trim()&&Y.yil.trim()+" Eğitim Öğretim Yılı",!withA&&Y.sure.trim()&&"Süre: "+Y.sure.trim()],PR.ink,PW);
 if(!withA)o.push(pdfKutu([["Adı Soyadı",351],["Sınıf / No",100],["Puan",72]],36));
 if(!withA&&Y.cizelge&&Y.puanVar){const c=(t,g,f)=>({text:String(t),fontSize:8.5,bold:!g,color:g?PR.gri:PR.ink,alignment:"center",fillColor:f?PR.acik:null});
  o.push({table:{widths:[54].concat(Array(n).fill("*")),body:[[c("Soru",1,1)].concat(Y.puan.map((_,i)=>c(i+1,0,1))),[c("Puan",1)].concat(Y.puan.map(p=>c(p,1))),[c("Aldığı",1)].concat(Y.puan.map(()=>c(" ")))]},
   layout:{hLineWidth:i=>i?.6:0,vLineWidth:(i,t)=>i>0&&i<t.table.widths.length?.6:0,hLineColor:()=>PR.cizgi,vLineColor:()=>PR.cizgi,paddingTop:()=>2.5,paddingBottom:()=>2.5,paddingLeft:()=>2,paddingRight:()=>2},margin:[0,0,0,10]})}
 return o}
function yaziliSon(Y){
 const og=Y.ogretmen.split(/[,;\n]/).map(t=>t.trim()).filter(Boolean),o=[];
 if(Y.not.trim())o.push({text:Y.not.trim(),fontSize:10,color:PR.gri,alignment:"center",margin:[0,14,0,0]});
 if(og.length)o.push({columns:(og.length<3?[{width:"*",text:""}]:[]).concat(og.map(t=>({width:og.length<3?170:"*",stack:[{text:t,bold:true,color:PR.ink},{text:Y.unvan.trim()||" ",color:PR.gri,fontSize:9}],alignment:"center",fontSize:10.5}))),margin:[0,8,0,0]});
 return o.length?[{stack:o,unbreakable:true}]:[]}
function hazirlikBas(withA,PW){
 const o=pdfBas(okulAdi(),(sinifAdi()+" Yazılıya Hazırlık Kâğıdı").trim(),(B.pdfBaslik||"").replace(/\s+\d+$/,""),[],PR.vurgu,PW);
 if(!withA)o.push(pdfKutu([["Adı Soyadı",431],["Sınıf / No",100]],30));
 return o}
function buildDoc(list,withA,L,pc,Y){const PW=539,body=[],renk=Y?PR.ink:PR.vurgu,nb=L.fs+7,ic=PW-nb-8;
 /* Her soru, cevabı (ya da cevap satırları) ile tek blok: sayfa sonunda bölünmez, gerekirse bütün olarak sonraki sayfaya geçer */
 list.forEach((x,i)=>{
  const pn=Y&&Y.puanVar?Y.puan[i]+" puan":"",
   qt={text:[plain(x.q)].concat(pn?[{text:"   "+pn.replace(" ","\u00a0"),bold:false,fontSize:L.fs-2.5,color:PR.gri}]:[]),fontSize:L.fs,bold:true,color:PR.ink,margin:[0,1.5,0,L.yan?2:4],lineHeight:1.15};
  const cv=w=>withA?[{text:[{text:"Cevap  ",bold:true,color:PR.cevap},(x.p||plain(x.a))],fontSize:L.af,color:PR.ink,lineHeight:1.15}]
   :Array.from({length:L.ln},()=>({canvas:[{type:"line",x1:0,y1:0,x2:w,y2:0,lineWidth:.6,lineColor:PR.cizgi}],margin:[0,L.lg,0,0]}));
  let blk;
  if(x.g&&window.GORSEL&&pdfGv){const sv=GORSEL(x.g),m=sv.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/),r=m?m[1]/m[2]:1;
   /* Geniş görsel sorunun altına, dar görsel sorunun sağına */
   if(!L.yan&&r>1.8)blk=[qt,{svg:sv,fit:[Math.min(ic-12,L.gh*.8*r),L.gh*.8],alignment:"center",margin:[0,0,0,6]},...cv(ic)];
   else{const gw=Math.min(L.yan?L.gh*3.6:210,(r<1&&!L.yan?L.gh*1.6:L.gh)*r),gh=gw/r,yan={width:gw,svg:sv,fit:[gw,gh]};
    blk=L.yan?[{columns:[{width:"*",stack:[qt,...cv(ic-gw-10)]},yan],columnGap:10}]:[{columns:[{width:"*",stack:[qt]},yan],columnGap:12,margin:[0,0,0,4]},...cv(ic)]}}
  else blk=[qt,...cv(ic)];
  const no={width:nb,stack:[{canvas:[{type:"rect",x:0,y:0,w:nb,h:nb,r:nb*.3,color:renk}]},{text:String(i+1),fontSize:L.fs-1.5,bold:true,color:"#fff",alignment:"center",margin:[0,-nb+(nb-(L.fs-1.5)*1.17)/2,0,0]}]};
  body.push({columns:[no,{width:"*",stack:blk}],columnGap:8,unbreakable:true,margin:[0,i?L.qg:0,0,0]});
 });
 return{pageSize:"A4",pageMargins:[28,26,28,28],info:{title:B.ders+" "+B.sinav+" "+(withA?"Soru ve Cevaplar":"Sorular"),author:"Mehmet Karadeniz, 2026-2027"},
  content:[...(Y?yaziliBas(Y,withA,PW,list.length):hazirlikBas(withA,PW)),...body,...(Y&&!withA?yaziliSon(Y):[])],
  footer:(c,t)=>{pc.n=t;return{text:c+" / "+t,alignment:"center",fontSize:8,color:PR.gri,margin:[0,9,0,0]}},
  defaultStyle:{font:"Roboto"}}}
/* ---------- YAZILI KÂĞIDI FORMU ----------
   Bilgiler yalnızca bu tarayıcıda saklanır ("bty-yazili"); siteye ya da başka bir yere gönderilmez. */
const YK_ILK={okul:"",ogretmen:"",unvan:"Bilişim Teknolojileri Öğretmeni",yil:"2026-2027",sure:"40 dk",not:"Başarılar dilerim.",cizelge:true,puanVar:true};
function yaziliForm(){
 if(document.getElementById("ykf"))return;
 let K={};try{K=JSON.parse(localStorage.getItem("bty-yazili"))||{}}catch(e){}
 const V=Object.assign({},YK_ILK,K,{ders:(B.baslik||"").replace(/^Yapay Zekâ$/,"Yapay Zekâ Uygulamaları"),sinif:sinifAdi(),sinav:(B.sinav||"")+" Sınavı"});
 const e=t=>String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
 const al=(k,ad,g,ip)=>`<label class="${g||""}"><span>${ad}</span><input data-k="${k}" value="${e(V[k])}" placeholder="${e(ip||"")}" autocomplete="off"></label>`;
 const m=document.createElement("div");m.id="ykf";
 m.innerHTML=`<div class="yk" role="dialog" aria-label="Yazılı kâğıdı hazırla"><div class="kb"><h3>Yazılı kâğıdı hazırla</h3><button class="kx" aria-label="Kapat">✕</button></div>
<div class="kg">${al("okul","Okul adı","g2","Okulunun tam adı")}${al("ogretmen","Öğretmen adı (birden çoksa virgülle ayır)","g2","Ad Soyad")}${al("unvan","Öğretmen unvanı","g2")}${al("yil","Eğitim öğretim yılı")}${al("sure","Süre")}${al("ders","Ders")}${al("sinif","Sınıf")}${al("sinav","Sınav adı","g2")}${al("not","Sayfa sonu yazısı","g2")}</div>
<div class="ks"><b class="kn"></b>${HAS_OC?`<span>Dağılıma göre seç:</span><button data-l="1">Basit</button><button data-l="2">Orta</button>${Q.some(x=>x.d==3)?'<button data-l="3">Zor</button>':""}`:""}</div>
<div class="ks"><label class="kc"><input type="checkbox" data-c="puanVar" ${V.puanVar?"checked":""}> Soru puanlarını yaz</label><label class="kc"><input type="checkbox" data-c="cizelge" ${V.cizelge?"checked":""}> Puan çizelgesi ekle</label>${hasG?`<label class="kc"><input type="checkbox" data-c="gorsel" ${pdfGv?"checked":""}> Görselli</label>`:""}</div>
<div class="kp"></div><p class="kt" role="status"></p>
<div class="ka"><button class="k1">Yazılı kâğıdını indir</button><button class="k2">Cevap anahtarını indir</button></div>
<p class="ki">Bilgiler yalnızca bu cihazda saklanır. Soruları değiştirmek için pencereyi kapatıp listeden seç.</p></div>`;
 document.body.appendChild(m);
 const q=s=>m.querySelector(s),kapat=()=>{removeEventListener("keydown",tus,true);yaz();if(document.activeElement)document.activeElement.blur();m.remove();fit();if(mode=="pdf")pdfv()};
 const tus=ev=>{if(ev.key=="Escape")kapat();ev.stopPropagation()};addEventListener("keydown",tus,true);
 q(".kx").onclick=kapat;
 let P=[];
 /* 100 puan sorulara eşit bölünür; artan puanlar ilk sorulara birer birer eklenir */
 const bol=()=>{const n=sel.filter(Boolean).length,t=n?Math.floor(100/n):0;P=Array.from({length:n},(_,i)=>t+(i<100-t*n?1:0));ciz()};
 const durum=()=>{const n=P.length,t=P.reduce((a,b)=>a+b,0);q(".kn").textContent=n+" soru seçili";const d=q(".kt");
  d.textContent=!n?"Önce soru seç.":V.puanVar&&t!==100?"⚠️ Puanların toplamı "+t+". 100 olmalı.":V.puanVar?"✅ Toplam 100 puan":"";
  q(".k1").disabled=q(".k2").disabled=!n};
 const ciz=()=>{const L=Q.map((x,i)=>i).filter(i=>sel[i]);q(".kp").hidden=!V.puanVar;
  q(".kp").innerHTML=L.map((i,k)=>`<label><span>${k+1}. ${e(Q[i].s)}</span><input type="number" inputmode="numeric" min="0" max="100" data-p="${k}" value="${P[k]}" aria-label="${k+1}. sorunun puanı"></label>`).join("");
  m.querySelectorAll("[data-p]").forEach(x=>x.oninput=()=>{P[+x.dataset.p]=Math.max(0,parseInt(x.value,10)||0);durum()});durum()};
 const yaz=()=>{const o={};Object.keys(YK_ILK).forEach(k=>o[k]=V[k]);try{localStorage.setItem("bty-yazili",JSON.stringify(o))}catch(x){}};
 m.querySelectorAll("[data-k]").forEach(x=>x.oninput=()=>{V[x.dataset.k]=x.value});
 m.querySelectorAll("[data-c]").forEach(x=>x.onchange=()=>{if(x.dataset.c=="gorsel")pdfGv=x.checked;else V[x.dataset.c]=x.checked;ciz()});
 m.querySelectorAll("[data-l]").forEach(x=>x.onclick=()=>{pickLevel(+x.dataset.l);sonD=+x.dataset.l;bol()});
 const ind=async a=>{yaz();const d=q(".kt");q(".k1").disabled=q(".k2").disabled=true;d.textContent="PDF hazırlanıyor…";
  await makePdf(a,null,Object.assign({},V,{puan:P.slice()}));durum();d.textContent=$("#toast").textContent};
 q(".k1").onclick=()=>ind(false);q(".k2").onclick=()=>ind(true);
 bol()}
/* Çevrimdışı paket: sitedeki tüm dersleri tek .html dosyasında indirir (giris/paket.js).
   İndirilen dosyanın içinde bu düğme gösterilmez; orada internet yoktur. */
const PAKETTE=(()=>{try{return !!(window.BTY_PAKET||parent.BTY_PAKET)}catch(e){return false}})();
/* Yazılıları aç / kapat penceresi (giris/ayar.js) */
async function yaziliAyar(){
 try{const t="?t="+Date.now();
  if(typeof DERSLER==="undefined")await loadJs(KOK+"katalog.js"+t);
  if(!window.BTY_AYAR)await loadJs(KOK+"giris/ayar.js"+t);
  BTY_AYAR.panel();
 }catch(e){toast("Ayar penceresi açılamadı. İnternet bağlantısını kontrol edip tekrar deneyin.")}}
async function htmlIndir(){
if(busy)return;busy=true;toast("HTML hazırlanıyor… (tüm dersler)");
try{
 if(typeof DERSLER==="undefined")await loadJs(KOK+"katalog.js?t="+Date.now());
 if(!window.BTY_PAKET_INDIR)await loadJs(KOK+"giris/paket.js?t="+Date.now());
 await window.BTY_PAKET_INDIR(KOK);
 toast("HTML indirildi ✅ İnternetsiz açmak için dosyaya çift tıklayın.");
}catch(e){toast("HTML hazırlanamadı. İnternet bağlantısını kontrol edip tekrar deneyin.")}
finally{busy=false}}
async function makePdf(withA,lvl,Y){
if(busy)return;busy=true;toast("PDF hazırlanıyor…");
try{
 if(!window.pdfMake||!pdfMake.vfs){const LB=document.querySelector('script[src*="motor/motor.js"]').src.replace(/motor\.js.*$/,"lib/");await loadJs(LB+"pdfmake.min.js");await loadJs(LB+"vfs_fonts.js")}
 const list=Q.filter((_,i)=>sel[i]);let blob,pc={n:0};
 const dene=async L=>{const c={n:0},b=await new Promise(r=>pdfMake.createPdf(buildDoc(list,withA,L,c,Y)).getBlob(r));return{c,b}};
 for(const L of LV){let d=await dene(L);blob=d.b;pc=d.c;if(pc.n>2)continue;
  /* Sığdı: sayfada boş yer kaldıysa görseller büyütülür */
  if(hasG&&pdfGv&&pc.n==2)for(const k of[1.6,1.4,1.2]){d=await dene(Object.assign({},L,{gh:L.gh*k}));if(d.c.n<=2){blob=d.b;break}}
  break}
 await saveFile(B.dosya+(Y?(withA?"_Cevap_Anahtari":"_Yazili_Kagidi"):(withA?"_Soru_Cevap":"_Sorular")+(lvl?"_"+lvl:""))+(hasG&&!pdfGv?"_Gorselsiz":"")+".pdf",blob);
 toast(pc.n>2?"PDF indirildi (çok soru seçildiği için "+pc.n+" sayfa).":lvl&&HAS_OC?"PDF indirildi ✅ Dağılım: "+SEN.map((n,o)=>OC[o].replace(/^[A-ZÇĞİÖŞÜ]+\.?/,"")+"→"+n).join(" · "):"PDF indirildi ✅");
}catch(e){toast(e&&e.code=="declined"?"İndirme iptal edildi.":e&&e.code=="rate_limited"?"Biraz bekleyip tekrar deneyin.":"PDF oluşturulamadı. İnternet bağlantısını kontrol edip tekrar deneyin.")}
finally{busy=false}}

/* Pekiştirme İstasyonu: motor/istasyon.js (çizici) ve yazılı klasöründeki istasyon.js (içerik) ilk açılışta yüklenir */
let istY=false;
function istv(){
 if(window.ISTASYON&&typeof IST!=="undefined"){document.body.classList.add("ist");ISTASYON.ciz(Z,{veri:IST,ad:B.dosya||"yazili",oc:HAS_OC?OC:[],ocn:typeof OCN!=="undefined"?OCN:[],geri:()=>{mode="home";draw()}});$("#pv").disabled=true;$("#nx").disabled=true;D.innerHTML="";return}
 Z.innerHTML='<div class="hero"><h2>İstasyonlar hazırlanıyor…</h2></div>';
 if(istY)return;istY=true;
 const ms=document.querySelector('script[src*="motor/motor.js"]'),q=ms?(ms.src.match(/\?.*$/)||[""])[0]:"";
 const yukle=(u,ok)=>{const sc=document.createElement("script");sc.src=u;sc.onload=()=>ok(true);sc.onerror=()=>ok(false);document.head.appendChild(sc)};
 const son=()=>{istY=false;if(window.ISTASYON&&typeof IST!=="undefined"){lk="";if(mode=="ist")draw()}else{toast("Bu yazılı için istasyon henüz hazır değil.");mode="home";draw()}};
 const veri=()=>typeof IST!=="undefined"?son():yukle(new URL("istasyon.js"+q,location.href).href,son);
 window.ISTASYON?veri():yukle(ms?ms.src.replace(/motor\.js.*$/,"istasyon.js")+q:"",ok=>ok?veri():son())}
/* Resimli konu anlatımı: motor/sunu.js (çizici) ve yazılı klasöründeki sunu.js (içerik) ilk açılışta yüklenir */
let sunuY=false;
function sunuv(){
 if(window.SUNU&&typeof SUNU_VERI!=="undefined"){const n=SUNU.sayi(SUNU_VERI);ui=Math.max(0,Math.min(n-1,ui));
  SUNU.ciz(Z,{veri:SUNU_VERI,i:ui,oc:OC,ocn:OCN,git:i=>{ui=i;draw()},kisa:()=>{mode="learn";si=0;draw()}});
  if(!PORT){const kt=$(".sny");if(kt)for(let k=0;k<8&&kt.scrollHeight>kt.clientHeight+1;k++)kt.querySelectorAll(".snt,.snb").forEach(e=>{e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*.95)+"px"})}
  $("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=ui==n-1?"Kısa özet":"İleri";
  dots(n,ui,i=>(SUNU.ilkMi(SUNU_VERI,i)?"k":"")+(i<ui?" g":""),i=>{ui=i;draw()});return}
 Z.innerHTML='<div class="hero"><h2>Konu anlatımı hazırlanıyor…</h2></div>';
 if(sunuY)return;sunuY=true;
 const ms=document.querySelector('script[src*="motor/motor.js"]'),q=ms?(ms.src.match(/\?.*$/)||[""])[0]:"";
 const yukle=(u,ok)=>{const sc=document.createElement("script");sc.src=u;sc.onload=sc.onerror=ok;document.head.appendChild(sc)};
 const son=()=>{sunuY=false;if(mode!="sunu")return;if(!window.SUNU||typeof SUNU_VERI==="undefined"){toast("Konu anlatımı açılamadı, kısa özet gösteriliyor.");mode="learn"}lk="";draw()};
 yukle(ms?ms.src.replace(/motor\.js.*$/,"sunu.js")+q:"",()=>yukle(new URL("sunu.js"+q,location.href).href,son))}
function draw(){const key=mode+ui+"."+si+qi+gi;if(key!=lk){lk=key;z=1;tx=ty=0;ap();$("#main").scrollTop=0}
const SK={sunu:"tl",learn:"tl",ist:"ti",menu:"tq",quiz:"tq",gloss:"tg",pdf:"tp"};["tl","ti","tq","tg","tp"].forEach(id=>{const on=SK[mode]==id,b=$("#"+id);b.classList.toggle("on",on);on?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current")});
document.body.classList.toggle("ist",mode=="ist");document.body.classList.toggle("bekle",mode=="quiz"&&st[qi]<2);document.body.classList.toggle("sade",["home","menu","ist","pdf"].indexOf(mode)>=0);
$("#nx").textContent="İleri";({home,sunu:sunuv,learn,gloss,menu,quiz,ist:istv,pdf:pdfv})[mode]()}

/* Geri: sorudan listeye, bölümden ana ekrana, ana ekrandan ders seçimine */
$("#hm").onclick=()=>{if(mode!="home"){mode=mode=="quiz"?"menu":"home";draw();return}try{if(window.parent!==window&&parent.BTY_EV)return parent.BTY_EV()}catch(e){}const m=location.pathname.match(/dersler\/([^/]+)\//);location.href=KOK+"index.html"+(m?"#"+m[1]:"")};
$("#tl").onclick=()=>{mode=B.sunu?"sunu":"learn";draw()};$("#tg").onclick=()=>{mode="gloss";draw()};$("#tq").onclick=()=>{mode="menu";draw()};$("#ti").onclick=()=>{mode="ist";draw()};$("#tp").onclick=()=>askPw(()=>{mode="pdf";draw()});
$("#pv").onclick=()=>{if(mode=="sunu"){if(ui>0)ui--;else mode="home"}else if(mode=="learn"){if(si>0)si--;else if(B.sunu){mode="sunu";ui=1e9}else mode="home"}else if(mode=="gloss"){if(gi>0)gi--;else{mode="learn";si=S.length-1}}else if(mode=="quiz"){if(qi>0)qi--;else mode="menu"}else if(mode=="menu"){mode="gloss";gi=WN-1}else if(mode=="pdf")mode="menu";draw()};
$("#nx").onclick=()=>{if(mode=="home"){mode=B.sunu?"sunu":"learn";ui=si=0}else if(mode=="sunu"){if($("#nx").textContent.indexOf("Kısa")==0){mode="learn";si=0}else ui++}else if(mode=="learn"){if(si<S.length-1)si++;else{mode="gloss";gi=0}}else if(mode=="gloss"){if(gi<WN-1)gi++;else mode="menu"}else if(mode=="menu"){mode="quiz";qi=0}else if(mode=="quiz"){if(qi<Q.length-1)qi++;else mode="menu"}else return;draw()};
addEventListener("keydown",e=>{if(!$("#pw").hidden||document.getElementById("ykf"))return;
 if(!$("#so").hidden){if(e.key=="Escape")soruKapat();else if(e.key=="ArrowRight")$("#sos1").click();else if(e.key=="ArrowLeft")$("#sog1").click();return}
 if(e.key=="ArrowRight"||e.key==" "||e.key=="PageDown"){e.preventDefault();/* Kumanda ve klavye: önce ipucu, sonra cevap, sonra sonraki soru */if(mode=="quiz"&&st[qi]<2){st[qi]++;quiz()}else $("#nx").click()}else if(e.key=="ArrowLeft"||e.key=="PageUp"){e.preventDefault();$("#pv").click()}});

/* ---------- YAKINLAŞTIRMA ---------- */
function ap(){Z.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;$("#zl").textContent=Math.round(z*100)+"%";document.body.classList.toggle("yakin",z>1)}
function K(){return $("#stage").getBoundingClientRect().width/(PORT?480:1280)}
function clamp(){const m=$("#main"),w=m.clientWidth,h=m.clientHeight;if(z<=1){z=1;tx=ty=0;return}tx=Math.min(0,Math.max(w*(1-z),tx));ty=Math.min(0,Math.max(h*(1-z),ty))}
function zoomAt(nz,px,py){nz=Math.max(1,Math.min(4,nz));tx=px-(px-tx)*nz/z;ty=py-(py-ty)*nz/z;z=nz;clamp();ap()}
function loc(x,y){const r=$("#main").getBoundingClientRect(),k=K();return[(x-r.left)/k,(y-r.top)/k]}
function ctr(f){const m=$("#main");zoomAt(z*f,m.clientWidth/2,m.clientHeight/2)}
$("#zp").onclick=()=>ctr(1.25);$("#zm").onclick=()=>ctr(1/1.25);$("#zl").onclick=()=>{z=1;tx=ty=0;ap()};
$("#fs").onclick=()=>{const d=document,e=d.documentElement;try{const on=d.fullscreenElement||d.webkitFullscreenElement;const p=on?(d.exitFullscreen||d.webkitExitFullscreen).call(d):(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(p&&p.catch)p.catch(()=>toast("Tam ekran bu pencerede engellendi. Tarayıcıda F11 tuşuna basın."))}catch(x){toast("Tam ekran için tarayıcıda F11 tuşuna basın.")}};
/* Dokunmatik: tek parmak = yakınken kaydır, iki parmak = yakınlaştır/uzaklaştır. */
const mn=$("#main");let G=null,moved=false;
function startG(pts){if(PORT){G=null;return}if(pts.length>=2){const m=[(pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2],[mx,my]=loc(...m);
  G={t:2,z0:z,d0:Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])||1,cx:(mx-tx)/z,cy:(my-ty)/z};moved=true}
 else if(pts.length==1)G={t:1,x0:pts[0][0],y0:pts[0][1],tx0:tx,ty0:ty};else G=null}
function moveG(pts){if(!G)return;
 if(G.t==2&&pts.length>=2){const d=Math.hypot(pts[0][0]-pts[1][0],pts[0][1]-pts[1][1])||1,[mx,my]=loc((pts[0][0]+pts[1][0])/2,(pts[0][1]+pts[1][1])/2);
  z=Math.max(1,Math.min(4,G.z0*d/G.d0));tx=mx-G.cx*z;ty=my-G.cy*z;clamp();ap()}
 else if(G.t==1&&pts.length==1&&z>1){const k=K(),dx=(pts[0][0]-G.x0)/k,dy=(pts[0][1]-G.y0)/k;
  if(moved||Math.abs(dx)+Math.abs(dy)>12){moved=true;tx=G.tx0+dx;ty=G.ty0+dy;clamp();ap()}}}
function endG(pts){startG(pts);if(!pts.length)setTimeout(()=>moved=false,0)}
const tp=e=>[...e.touches].map(t=>[t.clientX,t.clientY]);
mn.addEventListener("touchstart",e=>{if(!PORT&&e.touches.length>1)e.preventDefault();startG(tp(e))},{passive:false});
mn.addEventListener("touchmove",e=>{if(!PORT&&(e.touches.length>1||moved))e.preventDefault();moveG(tp(e))},{passive:false});
mn.addEventListener("touchend",e=>endG(tp(e)));mn.addEventListener("touchcancel",e=>endG(tp(e)));
let mp=null;
mn.addEventListener("pointerdown",e=>{if(e.pointerType=="touch"||e.button!=0)return;mp=e.pointerId;startG([[e.clientX,e.clientY]])});
addEventListener("pointermove",e=>{if(e.pointerId!==mp)return;moveG([[e.clientX,e.clientY]])});
addEventListener("pointerup",e=>{if(e.pointerId!==mp)return;mp=null;endG([])});
mn.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault()}},true);
mn.addEventListener("wheel",e=>{if(PORT)return;e.preventDefault();const[x,y]=loc(e.clientX,e.clientY);zoomAt(z*(e.deltaY<0?1.15:1/1.15),x,y)},{passive:false});
["gesturestart","gesturechange"].forEach(t=>document.addEventListener(t,e=>e.preventDefault()));
document.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
addEventListener("resize",fit);fit();
/* Soru görselleri ayrı dosyada (gorsel.js); motorla aynı sürümle yüklenir */
if(window.GORSEL||!Q.some(x=>x.g))draw();
else{const sc=document.createElement("script");sc.src=document.querySelector('script[src*="motor/motor.js"]').src.replace("motor.js","gorsel.js");sc.onload=sc.onerror=()=>{lk="";draw()};document.head.appendChild(sc);draw()}
/* Öğretmenin kapattığı yazılılar öğrencilere açılmaz. Ayar: giris/ayar.js (Firestore ayar/yazililar) */
(function(){if(PAKETTE)return;const mt=location.pathname.match(/dersler\/([^/]+)\/([^/]+)/);if(!mt)return;
 const k=mt[1]+":"+mt[2];try{if(sessionStorage.getItem("bty-ogretmen")==="1")return}catch(e){}
 const kapat=()=>{if(document.getElementById("kapali"))return;const d=document.createElement("div");d.id="kapali";
  d.innerHTML=`<div><div class="ki">${SVG('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')}</div><h2>Bu yazılı şu an kapalı</h2><p>Öğretmenin açtığında kullanabilirsin.</p><a href="../../../">Ana sayfaya dön</a></div>`;document.body.appendChild(d)};
 const ac=()=>{const d=document.getElementById("kapali");if(d)d.remove()};
 /* Kayıtlı ayar varsa o, yoksa surum.js içindeki ACIK_YAZILILAR listesi geçerlidir */
 const acikMi=m=>m&&typeof m[k]==="boolean"?m[k]:typeof ACIK_YAZILILAR==="undefined"||ACIK_YAZILILAR.indexOf(mt[2])>=0;
 let c0=null;try{c0=JSON.parse(localStorage.getItem("bty-aktif"))}catch(e){}if(!acikMi(c0))kapat();
 const c2=new AbortController();setTimeout(()=>c2.abort(),5000);
 fetch("https://firestore.googleapis.com/v1/projects/bty-ders2026/databases/(default)/documents/ayar/yazililar?t="+Date.now(),{signal:c2.signal,cache:"no-store"})
  .then(r=>r.status===404?{}:r.ok?r.json():Promise.reject()).then(j=>{const f=(((j.fields||{}).aktif||{}).mapValue||{}).fields||{},m={};
   for(const x in f)m[x]=!!f[x].booleanValue;try{localStorage.setItem("bty-aktif",JSON.stringify(m))}catch(e){}acikMi(m)?ac():kapat()}).catch(()=>{});
})();
})();
