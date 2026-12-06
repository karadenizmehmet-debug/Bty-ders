/* ============================================================
   Yazılıların açık / kapalı ayarı (öğretmen paneli)
   Ayar Firebase Firestore'da tek belgede tutulur: ayar/yazililar
   "aktif" alanı: { "ders:yazılı": true|false }. Listede olmayan yazılı açıktır.
   Firestore'a ulaşılamazsa son bilinen ayar, o da yoksa hepsi açık kullanılır.
   Çevrimdışı HTML paketinde ayar uygulanmaz (her şey açık).
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
window.BTY_AYAR=(function(){
 const URL="https://firestore.googleapis.com/v1/projects/bty-ders2026/databases/(default)/documents/ayar/yazililar";
 const LS="bty-aktif";
 const paket=()=>{try{return !!(window.BTY_PAKET||parent.BTY_PAKET)}catch(e){return false}};
 const oku=()=>{try{return JSON.parse(localStorage.getItem(LS))}catch(e){return null}};
 const yaz=m=>{try{localStorage.setItem(LS,JSON.stringify(m))}catch(e){}};
 async function al(){
  if(paket())return null;
  try{
   const c=new AbortController(),t=setTimeout(()=>c.abort(),5000);
   const r=await fetch(URL+"?t="+Date.now(),{signal:c.signal,cache:"no-store"});clearTimeout(t);
   if(r.status===404){yaz({});return {}}
   if(!r.ok)throw new Error(r.status);
   const j=await r.json(),f=(((j.fields||{}).aktif||{}).mapValue||{}).fields||{},m={};
   for(const k in f)m[k]=!!f[k].booleanValue;
   yaz(m);return m;
  }catch(e){return oku()}
 }
 async function kaydet(m){
  const fields={};for(const k in m)fields[k]={booleanValue:!!m[k]};
  const r=await fetch(URL+"?updateMask.fieldPaths=aktif&updateMask.fieldPaths=zaman",{method:"PATCH",headers:{"Content-Type":"application/json"},
   body:JSON.stringify({fields:{aktif:{mapValue:{fields}},zaman:{timestampValue:new Date().toISOString()}}})});
  if(!r.ok)throw new Error("HTTP "+r.status);
  yaz(m);
 }
 const anahtar=(ders,yazili)=>ders+":"+yazili;
 const acik=(m,ders,yazili)=>paket()||!m||m[anahtar(ders,yazili)]!==false;
 const ogretmen=()=>{try{return sessionStorage.getItem("bty-ogretmen")==="1"}catch(e){return false}};
 const ogretmenOl=()=>{try{sessionStorage.setItem("bty-ogretmen","1")}catch(e){}};
 return {al,kaydet,oku,acik,anahtar,ogretmen,ogretmenOl,paket};
})();
