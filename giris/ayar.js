/* ============================================================
   Yazılıların açık / kapalı ayarı (öğretmen paneli)
   Ayar Firebase Firestore'da tek belgede tutulur: ayar/yazililar
   "aktif" alanı: { "ders:yazılı": true|false }. Kayıtta olmayan yazılı için
   surum.js içindeki ACIK_YAZILILAR listesi geçerlidir. Firestore'a ulaşılamazsa son bilinen ayar kullanılır.
   Çevrimdışı HTML paketinde ayar uygulanmaz (her şey açık).
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
window.BTY_AYAR=(function(){
 const URL="https://firestore.googleapis.com/v1/projects/bty-ders2026/databases/(default)/documents/ayar/yazililar";
 const LS="bty-aktif";
 const paket=()=>{try{return !!(window.BTY_PAKET||parent.BTY_PAKET)}catch(e){return false}};
 const oku=()=>{try{return JSON.parse(localStorage.getItem(LS))}catch(e){return null}};
 const yaz=m=>{try{localStorage.setItem(LS,JSON.stringify(m))}catch(e){}};
 /* Son okumanın sonucu: "ok" bağlandı, "kurulum" veritabanı/kurallar eksik, "yok" ulaşılamadı */
 let durum="";
 async function al(){
  if(paket())return null;
  try{
   const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);
   const r=await fetch(URL+"?t="+Date.now(),{signal:c.signal,cache:"no-store"});clearTimeout(t);
   if(r.status===404){
    /* Belge yoksa ayar henüz kaydedilmemiştir; veritabanı hiç yoksa kurulum eksiktir */
    durum=/database .*does not exist/i.test(await r.text())?"kurulum":"ok";yaz({});return {}}
   if(!r.ok){durum="kurulum";throw new Error(r.status)}
   const j=await r.json(),f=(((j.fields||{}).aktif||{}).mapValue||{}).fields||{},m={};
   for(const k in f)m[k]=!!f[k].booleanValue;
   durum="ok";yaz(m);return m;
  }catch(e){if(durum!=="kurulum")durum="yok";return oku()}
 }
 async function kaydet(m){
  const fields={};for(const k in m)fields[k]={booleanValue:!!m[k]};
  const r=await fetch(URL+"?updateMask.fieldPaths=aktif&updateMask.fieldPaths=zaman",{method:"PATCH",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({fields:{aktif:{mapValue:{fields}},zaman:{timestampValue:new Date().toISOString()}}})});
  if(!r.ok)throw new Error("HTTP "+r.status);
  yaz(m);
 }
 const anahtar=(ders,yazili)=>ders+":"+yazili;
 const acik=(m,ders,yazili)=>{if(paket())return true;const v=m&&m[anahtar(ders,yazili)];
  return typeof v==="boolean"?v:typeof ACIK_YAZILILAR==="undefined"||ACIK_YAZILILAR.indexOf(yazili)>=0};
 const ogretmen=()=>{try{return sessionStorage.getItem("bty-ogretmen")==="1"}catch(e){return false}};
 const ogretmenOl=()=>{try{sessionStorage.setItem("bty-ogretmen","1")}catch(e){}};
 /* ---------- Yazılıları aç / kapat penceresi ----------
    Giriş sayfasındaki 🔑 düğmesi ve ders sayfalarındaki PDF bölümü bunu açar (ikisi de şifrelidir). */
 const CSS=`#ypn{position:fixed;inset:0;z-index:90;background:var(--orta);display:grid;place-items:center;padding:14px;font-family:var(--yz);touch-action:auto}
#ypn .yk{background:var(--card);color:var(--tx);border-radius:20px;padding:22px 24px;width:min(760px,100%);max-height:94vh;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#ypn h3{font-size:21px;font-weight:600;margin:0 0 4px}#ypn p{margin:0;font-size:15.5px;line-height:1.45;color:var(--mut)}
#ypn .yu{margin:12px 0 0;padding:12px 14px;border-radius:12px;background:var(--card2);color:var(--tx)}#ypn .yu[hidden]{display:none}
#ypn .yd{margin-top:18px}#ypn .yd>b{font-size:17px;font-weight:600}
#ypn .yg{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:8px}
#ypn .ys{display:flex;align-items:center;gap:10px;min-height:50px;padding:6px 14px;border:0;border-radius:12px;background:var(--card2);color:inherit;font:500 16px/1.2 var(--yz);text-align:left;cursor:pointer}
#ypn .ys span{flex:1}#ypn .ys em{font-style:normal;font-size:14.5px;color:var(--mut)}
#ypn .ys i{flex:none;width:46px;height:26px;border-radius:20px;background:var(--mut);opacity:.6;position:relative}#ypn .ys i:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--card);transition:left .15s}
#ypn .ys[aria-checked="true"] i{background:var(--ok);opacity:1}#ypn .ys[aria-checked="true"] i:after{left:23px}#ypn .ys[aria-checked="true"] em{color:var(--ok)}
#ypn .yb{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;align-items:center}#ypn .yb button{border:0;border-radius:12px;padding:12px 18px;font:600 16px var(--yz);color:var(--tx);background:var(--card2);cursor:pointer}
#ypn .yb .yo{margin-left:auto;background:var(--ac);color:var(--onac)}#ypn .yb button:disabled{opacity:.45}#ypn .yn{margin-top:12px;font-weight:600;color:var(--tx);min-height:21px}`;
 const KUR="Kurulum eksik: Firebase'de bty-ders2026 projesinde Firestore veritabanı ve kuralları açılmadan bu pencereden kayıt yapılamaz. Sitenin içindeki liste geçerlidir.";
 async function panel(bitti){
  if(paket()||document.getElementById("ypn"))return;
  ogretmenOl();
  if(!document.getElementById("ypncss")){const s=document.createElement("style");s.id="ypncss";s.textContent=CSS;document.head.appendChild(s)}
  const m=document.createElement("div");m.id="ypn";
  m.innerHTML='<div class="yk" role="dialog" aria-label="Yazılıları aç / kapat"><h3>Yazılıları aç / kapat</h3><p>Kapalı yazılılar öğrencilere kilitli görünür ve açılmaz.</p><p class="yu" hidden></p><div class="yl"><p>Ayar okunuyor…</p></div><p class="yn" role="status"></p><div class="yb"><button data-h="1">Hepsini aç</button><button data-h="0">Hepsini kapat</button><button data-x>Çık</button><button class="yo" data-k disabled>Kaydet</button></div></div>';
  document.body.appendChild(m);
  const q=s=>m.querySelector(s),not=q(".yn"),kay=q("[data-k]"),tus=e=>{e.stopPropagation();if(e.key==="Escape")cik()};
  const cik=()=>{removeEventListener("keydown",tus,true);m.remove();if(bitti)bitti()};
  addEventListener("keydown",tus,true);q("[data-x]").onclick=cik;m.onclick=e=>{if(e.target===m)cik()};
  const mm=await al()||{},uy=q(".yu");
  if(durum!=="ok"){uy.hidden=false;uy.textContent=(durum==="kurulum"?KUR:"Ayar sunucusuna ulaşılamadı. İnternet bağlantısını kontrol et; okul ağı da engelliyor olabilir.")}
  q(".yl").innerHTML=DERSLER.map(d=>'<div class="yd"><b>'+d.ad+'</b><div class="yg">'+YAZILILAR.filter(y=>d.hazir[y.id]).map(y=>'<button class="ys" role="switch" data-a="'+anahtar(d.id,y.id)+'" aria-checked="'+acik(mm,d.id,y.id)+'"><span>'+y.ad+"</span><em></em><i></i></button>").join("")+"</div></div>").join("");
  const L=[...m.querySelectorAll(".ys")],koy=(b,v)=>{b.setAttribute("aria-checked",v);b.querySelector("em").textContent=v?"Açık":"Kapalı"},ac=b=>b.getAttribute("aria-checked")==="true";
  const degisti=()=>{kay.disabled=false;not.textContent="Değişiklik var. Uygulamak için Kaydet'e bas."};
  L.forEach(b=>{koy(b,ac(b));b.onclick=()=>{koy(b,!ac(b));degisti()}});
  m.querySelectorAll("[data-h]").forEach(h=>h.onclick=()=>{L.forEach(b=>koy(b,h.dataset.h==="1"));degisti()});
  kay.onclick=async()=>{const yeni={};L.forEach(b=>yeni[b.dataset.a]=ac(b));kay.disabled=true;not.textContent="Kaydediliyor…";
   try{await kaydet(yeni);uy.hidden=true;not.textContent="Kaydedildi. Öğrenciler sayfayı yenileyince geçerli olur."}
   catch(e){kay.disabled=false;const h=/HTTP (403|404)/.test(e.message);not.textContent="Kaydedilemedi. "+(h?KUR+" ("+e.message+")":"İnternet bağlantısını kontrol edip tekrar dene.")}};
 }
 return {al,kaydet,oku,acik,anahtar,ogretmen,ogretmenOl,paket,panel};
})();
