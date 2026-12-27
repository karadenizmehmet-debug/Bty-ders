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
 const CSS=`#ypn{position:fixed;inset:0;z-index:90;background:#000b;display:grid;place-items:center;padding:14px;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;touch-action:auto}
#ypn .yk{background:#1b1f3b;color:#f3f4ff;border:2px solid #ffffff26;border-radius:22px;padding:18px 20px;width:min(760px,100%);max-height:94vh;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch}
#ypn h3{font-size:22px;margin:0 0 4px}#ypn p{margin:0;font-size:15px;line-height:1.4;color:#c7c9e8}
#ypn .yu{margin:10px 0;padding:10px 12px;border-radius:12px;background:#ffd16622;border-left:5px solid #ffd166;color:#f3f4ff}#ypn .yu[hidden]{display:none}
#ypn .yd{margin-top:12px;padding:10px 12px;border-radius:14px;background:#ffffff0d}#ypn .yd>b{font-size:17px}
#ypn .yg{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:8px;margin-top:8px}
#ypn .ys{display:flex;align-items:center;gap:10px;min-height:46px;padding:6px 12px;border:2px solid #ffffff24;border-radius:12px;background:none;color:inherit;font:600 16px/1.2 inherit;font-family:inherit;text-align:left;cursor:pointer}
#ypn .ys span{flex:1}#ypn .ys em{font-style:normal;font-weight:800;font-size:14px;color:#ff8fa3}
#ypn .ys i{flex:none;width:46px;height:26px;border-radius:20px;background:#ffffff33;position:relative}#ypn .ys i:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .15s}
#ypn .ys[aria-checked="true"]{border-color:#2ee6a688}#ypn .ys[aria-checked="true"] i{background:#1fae7c}#ypn .ys[aria-checked="true"] i:after{left:23px}#ypn .ys[aria-checked="true"] em{color:#2ee6a6}
#ypn .yb{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;align-items:center}#ypn .yb button{border:0;border-radius:30px;padding:11px 18px;font:700 16px system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#f3f4ff;background:#ffffff1f;cursor:pointer}
#ypn .yb .yo{margin-left:auto;background:#2ee6a6;color:#0f1226}#ypn .yb button:disabled{opacity:.5}#ypn .yn{margin-top:10px;font-weight:700;color:#f3f4ff;min-height:21px}
:root[data-theme="light"] #ypn .yk{background:#fff;color:#171a3a;border-color:#14162e26}:root[data-theme="light"] #ypn p,:root[data-theme="light"] #ypn .yu,:root[data-theme="light"] #ypn .yn{color:#33385c}:root[data-theme="light"] #ypn .yd{background:#14162e0a}
:root[data-theme="light"] #ypn .ys{border-color:#14162e26}:root[data-theme="light"] #ypn .ys i{background:#14162e40}:root[data-theme="light"] #ypn .ys[aria-checked="true"] i{background:#0f8a5f}:root[data-theme="light"] #ypn .ys em{color:#b4233f}:root[data-theme="light"] #ypn .ys[aria-checked="true"] em{color:#0f8a5f}
:root[data-theme="light"] #ypn .yb button{color:#171a3a;background:#14162e14}:root[data-theme="light"] #ypn .yb .yo{color:#fff;background:#0f8a5f}`;
 const KUR="Kurulum eksik: Firebase'de bty-ders2026 projesinde Firestore veritabanı ve kuralları açılmadan bu pencereden kayıt yapılamaz. Sitenin içindeki liste geçerlidir.";
 async function panel(bitti){
  if(paket()||document.getElementById("ypn"))return;
  ogretmenOl();
  if(!document.getElementById("ypncss")){const s=document.createElement("style");s.id="ypncss";s.textContent=CSS;document.head.appendChild(s)}
  const m=document.createElement("div");m.id="ypn";
  m.innerHTML='<div class="yk" role="dialog" aria-label="Yazılıları aç / kapat"><h3>🔑 Yazılıları aç / kapat</h3><p>Kapalı yazılılar öğrencilere kilitli görünür ve açılmaz.</p><p class="yu" hidden></p><div class="yl"><p>Ayar okunuyor…</p></div><p class="yn" role="status"></p><div class="yb"><button data-h="1">Hepsini aç</button><button data-h="0">Hepsini kapat</button><button data-x>Çık</button><button class="yo" data-k disabled>Kaydet</button></div></div>';
  document.body.appendChild(m);
  const q=s=>m.querySelector(s),not=q(".yn"),kay=q("[data-k]"),tus=e=>{e.stopPropagation();if(e.key==="Escape")cik()};
  const cik=()=>{removeEventListener("keydown",tus,true);m.remove();if(bitti)bitti()};
  addEventListener("keydown",tus,true);q("[data-x]").onclick=cik;m.onclick=e=>{if(e.target===m)cik()};
  const mm=await al()||{},uy=q(".yu");
  if(durum!=="ok"){uy.hidden=false;uy.textContent="⚠️ "+(durum==="kurulum"?KUR:"Ayar sunucusuna ulaşılamadı. İnternet bağlantısını kontrol et; okul ağı da engelliyor olabilir.")}
  q(".yl").innerHTML=DERSLER.map(d=>'<div class="yd"><b>'+d.emoji+" "+d.ad+'</b><div class="yg">'+YAZILILAR.filter(y=>d.hazir[y.id]).map(y=>'<button class="ys" role="switch" data-a="'+anahtar(d.id,y.id)+'" aria-checked="'+acik(mm,d.id,y.id)+'"><span>'+y.ad+"</span><em></em><i></i></button>").join("")+"</div></div>").join("");
  const L=[...m.querySelectorAll(".ys")],koy=(b,v)=>{b.setAttribute("aria-checked",v);b.querySelector("em").textContent=v?"Açık":"Kapalı"},ac=b=>b.getAttribute("aria-checked")==="true";
  const degisti=()=>{kay.disabled=false;not.textContent="Değişiklik var. Uygulamak için Kaydet'e bas."};
  L.forEach(b=>{koy(b,ac(b));b.onclick=()=>{koy(b,!ac(b));degisti()}});
  m.querySelectorAll("[data-h]").forEach(h=>h.onclick=()=>{L.forEach(b=>koy(b,h.dataset.h==="1"));degisti()});
  kay.onclick=async()=>{const yeni={};L.forEach(b=>yeni[b.dataset.a]=ac(b));kay.disabled=true;not.textContent="Kaydediliyor…";
   try{await kaydet(yeni);uy.hidden=true;not.textContent="✅ Kaydedildi. Öğrenciler sayfayı yenileyince geçerli olur."}
   catch(e){kay.disabled=false;const h=/HTTP (403|404)/.test(e.message);not.textContent="❌ Kaydedilemedi. "+(h?KUR+" ("+e.message+")":"İnternet bağlantısını kontrol edip tekrar dene.")}};
 }
 return {al,kaydet,oku,acik,anahtar,ogretmen,ogretmenOl,paket,panel};
})();
