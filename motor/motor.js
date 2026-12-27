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
/* Sınıf rengi (motor.css) ve çizgi simgeler: eski bilgisayarlarda emoji renksiz göründüğü için menülerde simge kullanılır */
document.documentElement.setAttribute("data-sinif",((B.ders||"").match(/\d+/)||["5"])[0]);
const IK={geri:"M15 5l-7 7 7 7",ileri:"M9 5l7 7-7 7",konu:"M12 6.5C10 5 7 4.5 3.5 4.5v13.5c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500c-3.500 0-6.500.5-8.500 2zM12 6.500V20",sozluk:"M5 4.500h12.500a1.500 1.500 0 0 1 1.500 1.500v14H6.500A1.500 1.500 0 0 1 5 18.500zM5 18.500A1.500 1.500 0 0 1 6.500 17H19M9 12.500l2.500-5.500 2.500 5.500M9.900 10.500h3.200",soru:"M4 5h16v11.500h-8.500L7 20.500v-4H4zM9.900 9a2.100 2.100 0 1 1 2.900 2c-.5.2-.8.6-.8 1.100M12 14v.1",ist:"M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z",pdf:"M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4.500 19.500h15",ekran:"M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5",arti:"M12 6v12M6 12h12",eksi:"M6 12h12",liste:"M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500v.1M4.500 12v.1M4.500 17.500v.1",kilit:"M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"};
const ik=(k,c)=>`<svg class="ik ${c||""}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[k]}"/></svg>`;
const DERSAD=/Yapay Zek/.test(B.ders)?"Yapay Zekâ Uygulamaları":B.baslik,SNF=(B.ders.match(/\d+\. Sınıf/)||[""])[0];
document.body.insertAdjacentHTML("afterbegin",`<div id="stage">
<div id="top"><button class="ara" id="hm" title="Geri" aria-label="Geri">${ik("geri")}</button><h1>${SNF}<span>${B.sinav}${typeof SURUM!=="undefined"?" "+SURUM:""}</span></h1>
<div id="sek" role="navigation" aria-label="Bölümler"><button id="tl">${ik("konu")}<span>Konu</span></button><button id="tg">${ik("sozluk")}<span>Sözlük</span></button><button id="tq">${ik("soru")}<span>Sorular</span></button><button id="ti">${ik("ist")}<span>İstasyon</span></button><button id="tp">${ik("pdf")}<span>PDF</span></button></div>
<div id="arac"><button class="ara" id="zm" title="Uzaklaştır" aria-label="Uzaklaştır">${ik("eksi")}</button><button class="ara" id="zl" title="Yakınlaştırmayı sıfırla">100%</button><button class="ara" id="zp" title="Yakınlaştır" aria-label="Yakınlaştır">${ik("arti")}</button><button class="ara" id="fs" title="Tam ekran" aria-label="Tam ekran">${ik("ekran")}</button></div></div>
<div id="main"><div id="zin"></div></div>
<div id="nav"><button id="pv">Geri</button><div id="dots"></div><button id="nx">İleri</button></div>
<div id="cr">© Mehmet Karadeniz, 2026-2027</div>
<div id="toast" hidden></div>
<div id="so" hidden></div>
<div id="pw" hidden><div class="pwb"><div class="pwt">PDF bölümü için şifre girin</div>
<input id="pwi" type="password" inputmode="numeric" autocomplete="off" aria-label="Şifre">
<div id="pwe" class="pwe" hidden>Şifre yanlış, tekrar deneyin.</div>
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
 if(p!==PORT){PORT=p;document.body.classList.toggle("port",p);if(p)sg.appendChild($("#sek"));else $("#top").insertBefore($("#sek"),$("#arac"));z=1;tx=ty=0;ap()}
 if(p){const k=w/480;sg.style.width="480px";sg.style.height=(h/k)+"px";sg.style.transform=`translate(-50%,-50%) scale(${k})`}
 else{const k=Math.min(w/1280,h/720);sg.style.width="1280px";sg.style.height="720px";sg.style.transform=`translate(-50%,-50%) scale(${k})`}}
function toast(m){const t=$("#toast");t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,4000)}
function dots(n,cur,cls,go){D.innerHTML="";for(let i=0;i<n;i++){const b=document.createElement("button");b.className="d "+(i==cur?"cur ":"")+cls(i);b.title=i+1;b.setAttribute("aria-label",(i+1)+". sayfa");b.onclick=()=>go(i);D.appendChild(b)}const y=document.createElement("span");y.className="sy";y.textContent=(cur+1)+" / "+n;D.appendChild(y)}
const ocTag=o=>HAS_OC&&o!=null?OC[o]:"";

function home(){
const cz=st.filter(x=>x==2).length,adim=(id,i,ad,alt,c)=>`<button class="ad ${c||""}" id="${id}">${ik(i)}<span><b>${ad}</b><span>${alt}</span></span>${ik("ileri","ok")}</button>`;
Z.innerHTML=`<div class="evl"><div><p class="es">${SNF}, ${DERSAD}</p><h2>${B.sinav}</h2><p class="ea">Önce konuyu öğren, sonra soruları çöz. Takıldığın soruda ipucuna bak.</p></div>
<div class="adim"><div class="adr">${B.sunu?adim("g0","konu","Konu anlatımı","Resimli slaytlarla öğren","bir")+`<button class="kisa" id="g1">Kısa özet</button>`:adim("g1","konu","Konu özeti",S.length+" sayfada bütün konular","bir")}</div>
${adim("g4","sozluk","Sözlük",W.length+" kelime, kısa açıklama ve örnek")}${adim("g2","soru","Sorular",cz?cz+" / "+Q.length+" sorunun cevabına baktın":Q.length+" soru, ipucu ve cevaplarıyla")}${adim("g5","ist","Pekiştirme istasyonu","Etkinlikleri yap, yıldız topla")}</div></div>`;
if(B.sunu)$("#g0").onclick=()=>{mode="sunu";ui=0;draw()};$("#g1").onclick=()=>{mode="learn";si=0;draw()};$("#g5").onclick=()=>{mode="ist";draw()};$("#g4").onclick=()=>{mode="gloss";gi=0;draw()};$("#g2").onclick=()=>{mode="menu";draw()};
D.innerHTML="";}

function learn(){
const [h,intro,cs,o,lb]=S[si];const n=cs.length,c=n<=4?n:3,L=lb||B.karsilastirma||["",""],oc=ocTag(o);
Z.innerHTML=`<h2>${h}${oc?`<span class="oc">${oc}</span>`:""}${B.sunu?`<button class="tab don" id="sdon">Resimli anlatım</button>`:""}</h2><p class="intro">${intro}</p><div class="grid" style="--c:${c}">`+cs.map(k=>k[2]===null?
`<div class="card"><div class="em">${k[0]}</div><b>${k[1]}</b><div class="cmp"><div class="n"><small>${L[0]}</small>${k[4]}</div><div class="y"><small>${L[1]}</small>${k[5]}</div></div></div>`:
`<div class="card"><div class="em">${k[0]}</div><b>${k[1]}</b><p>${k[2]}</p><div class="ex">${k[3]}</div></div>`).join("")+`</div>`;
sigdir(Z.querySelectorAll(".card"));
if(B.sunu)$("#sdon").onclick=()=>{mode="sunu";draw()};
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=si==S.length-1?"Sözlüğe geç":"İleri";
dots(S.length,si,()=>"",i=>{si=i;draw()});}
/* Taşan kartlarda yazıları kart içine sığana kadar biraz küçült (içerik değişmez) */
function sigdir(L,s){L.forEach(c=>{for(let k=0;k<8&&c.scrollHeight>c.clientHeight+1;k++){const E=c.querySelectorAll(s||"b,p,.ex,.em,.cmp div,small");
 (E.length?E:[c]).forEach(e=>{e.style.fontSize=(parseFloat(getComputedStyle(e).fontSize)*.94)+"px"})}})}

function gloss(){
const part=W.slice(gi*WP,gi*WP+WP);
Z.innerHTML=`<h2>Sözlük <span class="pg">${gi+1} / ${WN}</span></h2><div class="wg">`+part.map(w=>`<div class="wc"><b>${w[0]}</b><p>${w[1]}</p><span>${w[2]}</span></div>`).join("")+`</div>`;sigdir(Z.querySelectorAll(".wc"),"b,p,span");
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=gi==WN-1?"Sorulara geç":"İleri";
dots(WN,gi,()=>"",i=>{gi=i;draw()});}

function menu(){
const cols=Math.max(6,Math.min(8,Math.ceil(Q.length/3)));
Z.innerHTML=`<div class="mtop"><h2>Sorular</h2><div class="lgd"><span><i class="h"></i>İpucuna baktın</span><span><i class="a"></i>Cevaba baktın</span></div></div><div class="menu" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${Math.ceil(Q.length/cols)},1fr)">`+
Q.map((x,i)=>`<button class="mi ${st[i]==2?"a":st[i]==1?"h":""}" data-i="${i}"><span class="k">${i+1}</span><span class="s">${x.s}</span></button>`).join("")+`</div>`;
Z.querySelectorAll(".mi").forEach(b=>b.onclick=()=>{qi=+b.dataset.i;mode="quiz";draw()});
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent="1. sorudan başla";D.innerHTML="";}

function quiz(){
const x=Q[qi],s=st[qi],oc=ocTag(x.o);
Z.innerHTML=`<div class="qhead"><span class="qn">Soru ${qi+1} / ${Q.length}</span>${oc?"":`<span class="tag">${x.t}</span>`}${oc?`<span class="tag o">${OCN[x.o]}</span>`:""}<button class="tab" id="tum">${ik("liste")}Tüm sorular</button></div>
${x.g&&window.GORSEL?`<div class="qtop"><div class="qq">${x.q}</div><div class="gv">${GORSEL(x.g)}</div></div>`:`<div class="qq ${x.q.length>250?"xlong":x.q.length>150?"long":""}">${x.q}</div>`}
<div class="pan">
<div class="box hb ${s>=1?"open":""}"><span class="lb">İpucu</span>${s>=1?`<div class="tx">${x.h}</div>`:`<button class="rv h" id="bh">İpucunu göster</button>`}</div>
<div class="box ab ${s>=2?"open":""}"><span class="lb">Cevap</span>${s>=2?`<div class="tx">${x.a}</div>`:s>=1?`<button class="rv a" id="ba">Cevabı göster</button>`:`<div class="wait">Önce ipucuna bak, biraz düşün</div>`}</div>
</div>`;
sigdir(Z.querySelectorAll(".box"),".tx");sigdir(Z.querySelectorAll(".qq"),"x-yok");
$("#tum").onclick=()=>{mode="menu";draw()};const bh=$("#bh"),ba=$("#ba");if(bh)bh.onclick=()=>{st[qi]=1;quiz()};if(ba)ba.onclick=()=>{st[qi]=2;quiz()};
$("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=s==0?"İpucunu göster":s==1?"Cevabı göster":qi==Q.length-1?"Soru listesi":"Sonraki soru";
dots(Q.length,qi,i=>st[i]==2?"a":st[i]==1?"h":"",i=>{qi=i;draw()});}

/* ---------- PDF ---------- */
let pdfGv=true;/* true: görselli, false: görselsiz */
const hasG=Q.some(x=>x.g);
function pdfv(){
const n=sel.filter(Boolean).length;
const lbl=HAS_OC?`Sınav dağılımına göre hazır ${SEN.reduce((a,b)=>a+b,0)} soru`:"Hazır 10 soru",dg=HAS_OC?SEN.map((k,o)=>OC[o].slice(4)+": "+k+" soru").join(", "):"";
Z.innerHTML=`<div class="mtop"><h2>PDF hazırla <span class="pg">${n} soru seçili</span></h2><button class="tab" id="pa">Tümünü seç</button><button class="tab" id="pc">Temizle</button></div>
<div class="pdf"><div class="pl" style="grid-template-rows:repeat(${Math.max(8,Math.ceil(Q.length/2))},minmax(0,1fr))">`+Q.map((x,i)=>`<div class="pi ${sel[i]?"on":""}"><button class="cbt" data-i="${i}" role="checkbox" aria-checked="${sel[i]}" aria-label="${i+1}. soruyu seç"><span class="cb">${sel[i]?"✓":""}</span></button><button class="pg1" data-o="${i}" title="Soruyu göster"><b>${i+1}.</b><span class="pt">${x.s}</span><span class="lv">${isF(x)?"Fikir":LVN[x.d]}</span></button></div>`).join("")+`</div>
<div class="py"><input id="oka" aria-label="Kâğıtta yazacak okul adı" placeholder="Okul adı (kâğıtta yazar)" autocomplete="off">
${hasG?`<div class="seg"><button class="${pdfGv?"on":""}" id="gv1" aria-pressed="${pdfGv}">Görselli</button><button class="${pdfGv?"":"on"}" id="gv0" aria-pressed="${!pdfGv}">Görselsiz</button></div>`:""}
<span class="pbl">Seçtiğin sorular</span><button class="go sm" id="p1" ${n?"":"disabled"}>Sorular ve cevaplar</button><button class="go alt sm" id="p2" ${n?"":"disabled"}>Sadece sorular</button><button class="go alt sm" id="p3">Yazılı kâğıdı hazırla</button>
<span class="pbl" title="${dg}">${lbl}</span><div class="pb2"${Q.some(x=>x.d==3)?' style="grid-template-columns:1fr 1fr 1fr"':""}><button class="go alt sm" data-l="1">Basit</button><button class="go alt sm" data-l="2">Orta</button>${Q.some(x=>x.d==3)?`<button class="go alt sm" data-l="3">Zor</button>`:""}</div>
${PAKETTE?"":`<div class="alk"><button id="ph">HTML indir</button><button id="yap">Yazılıları aç / kapat</button></div>`}</div></div>`;
Z.querySelectorAll(".cbt").forEach(b=>b.onclick=()=>{sel[+b.dataset.i]=!sel[+b.dataset.i];pdfv()});
Z.querySelectorAll(".pg1").forEach(b=>b.onclick=()=>soruAc(+b.dataset.o));
/* Okul adı yazılı kâğıdı formuyla ortaktır ("bty-yazili", yalnızca bu tarayıcıda) */
const ok=$("#oka");ok.value=okulAdi();ok.onkeydown=e=>{e.stopPropagation();if(e.key=="Enter")ok.blur()};
ok.oninput=()=>{let o={};try{o=JSON.parse(localStorage.getItem("bty-yazili"))||{}}catch(e){}o.okul=ok.value;try{localStorage.setItem("bty-yazili",JSON.stringify(o))}catch(e){}};
$("#pa").onclick=()=>{sel=sel.map(()=>true);pdfv()};$("#pc").onclick=()=>{sel=sel.map(()=>false);pdfv()};
if(hasG){$("#gv1").onclick=()=>{pdfGv=true;pdfv()};$("#gv0").onclick=()=>{pdfGv=false;pdfv()}}
$("#p1").onclick=()=>askPw(()=>makePdf(true));$("#p2").onclick=()=>askPw(()=>makePdf(false));$("#p3").onclick=()=>askPw(yaziliForm);
Z.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>askPw(()=>{pickLevel(+b.dataset.l);pdfv();makePdf(false,LVN[+b.dataset.l])}));
if(!PAKETTE){$("#ph").onclick=()=>askPw(htmlIndir);$("#yap").onclick=()=>askPw(yaziliAyar)}
$("#pv").disabled=false;$("#nx").disabled=true;D.innerHTML="";}

/* PDF listesinde soruya dokununca açılan önizleme: soru, görsel, cevap; önceki/sonraki ve seçme düğmesi */
function soruKapat(){$("#so").hidden=true;$("#so").innerHTML=""}
function soruAc(i){const x=Q[i],w=$("#so"),oc=ocTag(x.o);w.hidden=false;
w.innerHTML=`<div class="sob"><div class="soh"><span class="qn">Soru ${i+1} / ${Q.length}</span><span class="lv">${isF(x)?"Fikir":LVN[x.d]}</span>${oc?`<span class="tag o">${oc} · ${OCN[x.o]}</span>`:""}<button class="tab" id="sok" aria-label="Kapat">✕</button></div>
<div class="sog"><div class="sq">${x.q}</div>${x.g&&window.GORSEL?`<div class="gv">${GORSEL(x.g)}</div>`:""}<div class="sa"><b>Cevap</b>${x.p||x.a}</div></div>
<div class="sor"><button class="go alt sm" id="sog1" ${i?"":"disabled"}>Önceki</button><button class="go sm ${sel[i]?"":"alt"}" id="sos">${sel[i]?"✓ Seçili":"Seç"}</button><button class="go alt sm" id="sos1" ${i<Q.length-1?"":"disabled"}>Sonraki</button></div></div>`;
$("#sok").onclick=soruKapat;w.onclick=e=>{if(e.target===w)soruKapat()};
$("#sog1").onclick=()=>soruAc(i-1);$("#sos1").onclick=()=>soruAc(i+1);
$("#sos").onclick=()=>{sel[i]=!sel[i];pdfv();soruAc(i)}}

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
  d.textContent=!n?"Önce soru seç.":V.puanVar&&t!==100?"Puanların toplamı "+t+". 100 olmalı.":V.puanVar?"Toplam 100 puan":"";
  q(".k1").disabled=q(".k2").disabled=!n};
 const ciz=()=>{const L=Q.map((x,i)=>i).filter(i=>sel[i]);q(".kp").hidden=!V.puanVar;
  q(".kp").innerHTML=L.map((i,k)=>`<label><span>${k+1}. ${e(Q[i].s)}</span><input type="number" inputmode="numeric" min="0" max="100" data-p="${k}" value="${P[k]}" aria-label="${k+1}. sorunun puanı"></label>`).join("");
  m.querySelectorAll("[data-p]").forEach(x=>x.oninput=()=>{P[+x.dataset.p]=Math.max(0,parseInt(x.value,10)||0);durum()});durum()};
 const yaz=()=>{const o={};Object.keys(YK_ILK).forEach(k=>o[k]=V[k]);try{localStorage.setItem("bty-yazili",JSON.stringify(o))}catch(x){}};
 m.querySelectorAll("[data-k]").forEach(x=>x.oninput=()=>{V[x.dataset.k]=x.value});
 m.querySelectorAll("[data-c]").forEach(x=>x.onchange=()=>{if(x.dataset.c=="gorsel")pdfGv=x.checked;else V[x.dataset.c]=x.checked;ciz()});
 m.querySelectorAll("[data-l]").forEach(x=>x.onclick=()=>{pickLevel(+x.dataset.l);bol()});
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
 toast("HTML indirildi İnternetsiz açmak için dosyaya çift tıklayın.");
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
 await saveFile(B.dosya+(Y?(withA?"_Cevap_Anahtari":"_Yazili_Kagidi"):withA?"_Soru_Cevap":"_Sorular"+(lvl?"_"+lvl:""))+(hasG&&!pdfGv?"_Gorselsiz":"")+".pdf",blob);
 toast(pc.n>2?"PDF indirildi (çok soru seçildiği için "+pc.n+" sayfa).":lvl&&HAS_OC?"PDF indirildi Dağılım: "+SEN.map((n,o)=>OC[o].slice(4)+"→"+n).join(" · "):"PDF indirildi");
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
  $("#pv").disabled=false;$("#nx").disabled=false;$("#nx").textContent=ui==n-1?"Kısa özete geç":"İleri";
  dots(n,ui,i=>SUNU.ilkMi(SUNU_VERI,i)?"h":"",i=>{ui=i;draw()});return}
 Z.innerHTML='<div class="hero"><h2>Konu anlatımı hazırlanıyor…</h2></div>';
 if(sunuY)return;sunuY=true;
 const ms=document.querySelector('script[src*="motor/motor.js"]'),q=ms?(ms.src.match(/\?.*$/)||[""])[0]:"";
 const yukle=(u,ok)=>{const sc=document.createElement("script");sc.src=u;sc.onload=sc.onerror=ok;document.head.appendChild(sc)};
 const son=()=>{sunuY=false;if(mode!="sunu")return;if(!window.SUNU||typeof SUNU_VERI==="undefined"){toast("Konu anlatımı açılamadı, kısa özet gösteriliyor.");mode="learn"}lk="";draw()};
 yukle(ms?ms.src.replace(/motor\.js.*$/,"sunu.js")+q:"",()=>yukle(new URL("sunu.js"+q,location.href).href,son))}
function draw(){const key=mode+ui+"."+si+qi+gi;if(key!=lk){lk=key;z=1;tx=ty=0;ap();$("#main").scrollTop=0}
["tl","tg","tq","ti","tp"].forEach((id,i)=>$("#"+id).classList.toggle("on",mode==["learn","gloss","quiz","ist","pdf"][i]||(!i&&mode=="sunu")||(i==2&&mode=="menu")));document.body.classList.toggle("ist",mode=="ist");document.body.classList.toggle("ev",mode=="home");document.body.classList.toggle("pdfm",mode=="pdf");$("#hm").title=mode=="home"?"Derslere dön":"Başlangıca dön";$("#hm").setAttribute("aria-label",$("#hm").title);
$("#nx").textContent="İleri";({home,sunu:sunuv,learn,gloss,menu,quiz,ist:istv,pdf:pdfv})[mode]()}

$("#hm").onclick=()=>{if(mode!="home"){mode="home";return draw()}try{if(window.parent!==window&&parent.BTY_EV)return parent.BTY_EV()}catch(e){}const m=location.pathname.match(/dersler\/([^/]+)\//);location.href=KOK+"index.html"+(m?"#"+m[1]:"")};
$("#tl").onclick=()=>{mode=B.sunu?"sunu":"learn";draw()};$("#tg").onclick=()=>{mode="gloss";draw()};$("#tq").onclick=()=>{mode="menu";draw()};$("#ti").onclick=()=>{mode="ist";draw()};$("#tp").onclick=()=>askPw(()=>{mode="pdf";draw()});
$("#pv").onclick=()=>{if(mode=="sunu"){if(ui>0)ui--;else mode="home"}else if(mode=="learn"){if(si>0)si--;else if(B.sunu){mode="sunu";ui=1e9}else mode="home"}else if(mode=="gloss"){if(gi>0)gi--;else{mode="learn";si=S.length-1}}else if(mode=="quiz"){if(qi>0)qi--;else mode="menu"}else if(mode=="menu"){mode="gloss";gi=WN-1}else if(mode=="pdf")mode="menu";draw()};
$("#nx").onclick=()=>{if(mode=="home"){mode=B.sunu?"sunu":"learn";ui=si=0}else if(mode=="sunu"){if($("#nx").textContent.indexOf("Kısa")==0){mode="learn";si=0}else ui++}else if(mode=="learn"){if(si<S.length-1)si++;else{mode="gloss";gi=0}}else if(mode=="gloss"){if(gi<WN-1)gi++;else mode="menu"}else if(mode=="menu"){mode="quiz";qi=0}else if(mode=="quiz"){
 if(st[qi]<2){st[qi]++}else if(qi<Q.length-1)qi++;else mode="menu"}else return;draw()};
addEventListener("keydown",e=>{if(!$("#pw").hidden||document.getElementById("ykf"))return;
 if(!$("#so").hidden){if(e.key=="Escape")soruKapat();else if(e.key=="ArrowRight")$("#sos1").click();else if(e.key=="ArrowLeft")$("#sog1").click();return}
 if(e.key=="ArrowRight"||e.key==" "||e.key=="PageDown"){e.preventDefault();$("#nx").click()}else if(e.key=="ArrowLeft"||e.key=="PageUp"){e.preventDefault();$("#pv").click()}});

/* ---------- YAKINLAŞTIRMA ---------- */
function ap(){Z.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;$("#zl").textContent=Math.round(z*100)+"%"}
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
  d.innerHTML=`<div>${ik("kilit")}<h2>Bu yazılı şu an kapalı</h2><p>Öğretmenin açtığında kullanabilirsin.</p><a href="../../../">Ana sayfaya dön</a></div>`;document.body.appendChild(d)};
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
