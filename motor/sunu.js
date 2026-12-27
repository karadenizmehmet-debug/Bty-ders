/* ============================================================
   BTY Ders · Resimli Konu Anlatımı (sunu)
   Çizimler, maskot (Bitbit) ve slayt düzeni BTY Atölyesi'nden alınmıştır.
   veri.js içinde BILGI.sunu:true olan yazılılarda "Konu" sekmesi bunu açar;
   içerik yazılı klasöründeki sunu.js dosyasındadır:
     SUNU_VERI = [{ad, ik:[parça], merak:"soru", sunu:[{o, b, g, m, o2}]}]
       o: öğrenme çıktısı sırası (OC), b: başlık, m: anlatım, o2: örnek
       g: çizim adı (SAHNELER) ya da hazır düzen {t:"dizi|izgara|karsi", ...}
   Yazı tipi Baloo 2: SIL Open Font License 1.1
   © Mehmet Karadeniz, 2026-2027
   ============================================================ */
(function(){
"use strict";
// BTY Atölyesi - çizimler (SVG). Hazırlayan: Mehmet Karadeniz, 2026-2027
var R = { mavi: '#2f80ed', acikMavi: '#d6e6fd', turuncu: '#f2994a', yesil: '#27ae60', acikYesil: '#d4f3e0', kirmizi: '#eb5757', sari: '#f2c94c', mor: '#9b51e0', gri: '#4f5d75', acikGri: '#e9edf3', koyu: '#2d3748', beyaz: '#ffffff', ten: '#f6c9a0', kahve: '#a0673b' };

function G(t, ic){ return '<g transform="' + t + '">' + ic + '</g>'; }
function YAZI(x, y, t, boy, renk, kalin, hiza){ return '<text x="' + x + '" y="' + y + '" font-family="Segoe UI,Arial,sans-serif" font-size="' + (boy || 12) + '" fill="' + (renk || R.koyu) + '"' + (kalin ? ' font-weight="bold"' : '') + ' text-anchor="' + (hiza || 'middle') + '">' + t + '</text>'; }
function KUTU(x, y, w, h, renk, r, cizgi){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + renk + '"' + (cizgi ? ' stroke="' + cizgi + '" stroke-width="2"' : '') + '/>'; }
function DAIRE(x, y, r, renk, cizgi){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + renk + '"' + (cizgi ? ' stroke="' + cizgi + '" stroke-width="2"' : '') + '/>'; }
function CIZGI(x1, y1, x2, y2, renk, k, kesik){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (renk || R.koyu) + '" stroke-width="' + (k || 2) + '" stroke-linecap="round"' + (kesik ? ' stroke-dasharray="5 4"' : '') + '/>'; }
function OK(x1, y1, x2, y2, renk){ var a = Math.atan2(y2 - y1, x2 - x1), u = 9;
  return CIZGI(x1, y1, x2, y2, renk || R.koyu, 3) + '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 - u * Math.cos(a - 0.5)) + ',' + (y2 - u * Math.sin(a - 0.5)) + ' ' + (x2 - u * Math.cos(a + 0.5)) + ',' + (y2 - u * Math.sin(a + 0.5)) + '" fill="' + (renk || R.koyu) + '"/>'; }
function SAHNE(ic, w, h){ w = w || 320; h = h || 200; return '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" class="cizim"><rect x="0" y="0" width="' + w + '" height="' + h + '" rx="14" fill="#f7f9fd"/>' + ic + '</svg>'; }
function MINI(ic){ return '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" class="mini"><rect x="0" y="0" width="64" height="64" rx="12" fill="#f7f9fd"/>' + ic + '</svg>'; }

/* ---- Küçük parçalar (yaklaşık 50x50 kutuya çizilir) ---- */
var P = {
  pc: function(renk){ return KUTU(3, 4, 44, 30, R.koyu, 4) + KUTU(6, 7, 38, 24, renk || R.acikMavi, 2) + KUTU(21, 34, 8, 7, R.gri, 0) + KUTU(13, 41, 24, 4, R.gri, 2); },
  sunucu: function(){ return KUTU(12, 0, 26, 48, R.gri, 4) + KUTU(16, 6, 18, 5, R.koyu, 1) + KUTU(16, 15, 18, 5, R.koyu, 1) + KUTU(16, 24, 18, 5, R.koyu, 1) + DAIRE(19, 38, 2.5, R.yesil) + DAIRE(26, 38, 2.5, R.sari); },
  modem: function(){ return CIZGI(12, 20, 6, 4, R.koyu, 3) + CIZGI(38, 20, 44, 4, R.koyu, 3) + KUTU(3, 20, 44, 18, R.koyu, 5) + DAIRE(12, 29, 2.5, R.yesil) + DAIRE(20, 29, 2.5, R.yesil) + DAIRE(28, 29, 2.5, R.sari) + DAIRE(36, 29, 2.5, R.mavi); },
  yazici: function(){ return KUTU(12, 2, 26, 14, R.beyaz, 2, R.koyu) + KUTU(3, 14, 44, 20, R.gri, 5) + KUTU(12, 28, 26, 18, R.beyaz, 2, R.koyu) + CIZGI(16, 34, 34, 34, R.acikGri, 2) + CIZGI(16, 39, 30, 39, R.acikGri, 2); },
  wifi: function(renk){ renk = renk || R.mavi; return '<path d="M5 18 Q25 0 45 18" stroke="' + renk + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 26 Q25 14 38 26" stroke="' + renk + '" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M19 33 Q25 28 31 33" stroke="' + renk + '" stroke-width="5" fill="none" stroke-linecap="round"/>' + DAIRE(25, 40, 4, renk); },
  kablo: function(){ return '<path d="M4 40 C18 40 14 12 30 12" stroke="' + R.mavi + '" stroke-width="5" fill="none"/>' + KUTU(28, 4, 18, 16, R.koyu, 3) + KUTU(32, 18, 3, 6, R.sari, 0) + KUTU(38, 18, 3, 6, R.sari, 0); },
  telefon: function(ekran){ return KUTU(12, 0, 26, 48, R.koyu, 6) + KUTU(15, 5, 20, 34, ekran || R.acikMavi, 2) + DAIRE(25, 43, 2.5, R.gri); },
  zarf: function(renk){ return KUTU(3, 10, 44, 30, renk || R.beyaz, 4, R.koyu) + '<polyline points="4,12 25,28 46,12" fill="none" stroke="' + R.koyu + '" stroke-width="2"/>'; },
  kamera: function(){ return KUTU(2, 12, 46, 30, R.gri, 6) + KUTU(14, 6, 16, 8, R.gri, 3) + DAIRE(25, 27, 11, R.koyu) + DAIRE(25, 27, 7, R.mavi) + DAIRE(40, 18, 2.5, R.sari); },
  kisi: function(renk){ return DAIRE(25, 14, 10, R.ten) + '<path d="M8 50 Q8 28 25 28 Q42 28 42 50 Z" fill="' + (renk || R.mavi) + '"/>' + DAIRE(21, 13, 1.5, R.koyu) + DAIRE(29, 13, 1.5, R.koyu) + '<path d="M20 18 Q25 22 30 18" stroke="' + R.koyu + '" stroke-width="1.5" fill="none"/>'; },
  uzgunKisi: function(renk){ return DAIRE(25, 14, 10, R.ten) + '<path d="M8 50 Q8 28 25 28 Q42 28 42 50 Z" fill="' + (renk || R.mavi) + '"/>' + DAIRE(21, 13, 1.5, R.koyu) + DAIRE(29, 13, 1.5, R.koyu) + '<path d="M20 20 Q25 16 30 20" stroke="' + R.koyu + '" stroke-width="1.5" fill="none"/>' + '<path d="M18 16 q-1 4 1 5" stroke="' + R.mavi + '" stroke-width="1.5" fill="none"/>'; },
  robot: function(renk){ return CIZGI(25, 2, 25, 9, R.gri, 2) + DAIRE(25, 3, 3, R.kirmizi) + KUTU(9, 9, 32, 22, renk || R.acikMavi, 6, R.gri) + DAIRE(18, 19, 4, R.koyu) + DAIRE(32, 19, 4, R.koyu) + KUTU(19, 25, 12, 2, R.gri, 1) + KUTU(13, 32, 24, 16, renk || R.acikMavi, 4, R.gri) + DAIRE(25, 40, 3, R.turuncu); },
  buyutec: function(){ return DAIRE(20, 20, 13, 'rgba(214,230,253,.6)', R.koyu) + CIZGI(30, 30, 44, 44, R.koyu, 6); },
  kilit: function(renk){ return '<path d="M15 22 V15 a10 10 0 0 1 20 0 V22" stroke="' + R.gri + '" stroke-width="5" fill="none"/>' + KUTU(9, 22, 32, 24, renk || R.sari, 5) + DAIRE(25, 32, 3.5, R.koyu) + KUTU(23.5, 33, 3, 7, R.koyu, 1); },
  saat: function(){ return DAIRE(25, 25, 20, R.beyaz, R.koyu) + CIZGI(25, 25, 25, 12, R.koyu, 3) + CIZGI(25, 25, 34, 29, R.koyu, 3) + DAIRE(25, 25, 2, R.koyu); },
  kalkan: function(renk){ return '<path d="M25 2 L44 9 V24 C44 36 35 44 25 48 C15 44 6 36 6 24 V9 Z" fill="' + (renk || R.yesil) + '"/>' + '<polyline points="15,25 22,32 35,18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'; },
  dunya: function(){ return DAIRE(25, 25, 22, R.mavi) + '<path d="M10 14 q8 -2 10 6 q2 8 -6 10 q-6 0 -6 -6z M28 8 q10 2 12 12 q-6 2 -8 -2 q-4 -2 -4 -10z M26 34 q8 -2 10 6 q-6 6 -12 4z" fill="' + R.yesil + '"/>'; },
  elma: function(renk){ return '<path d="M25 14 C12 6 2 16 6 30 C9 42 18 48 25 44 C32 48 41 42 44 30 C48 16 38 6 25 14 Z" fill="' + (renk || R.kirmizi) + '"/>' + CIZGI(25, 14, 27, 4, R.kahve, 3) + '<path d="M27 8 q8 -6 12 0 q-6 4 -12 0z" fill="' + R.yesil + '"/>'; },
  armut: function(){ return '<path d="M25 6 C19 6 19 16 16 22 C8 30 10 46 25 46 C40 46 42 30 34 22 C31 16 31 6 25 6 Z" fill="#b5d334"/>' + CIZGI(25, 6, 26, 0, R.kahve, 3); },
  kedi: function(){ return '<polygon points="8,16 14,2 20,12" fill="' + R.turuncu + '"/><polygon points="42,16 36,2 30,12" fill="' + R.turuncu + '"/>' + DAIRE(25, 26, 18, R.turuncu) + DAIRE(18, 23, 2.5, R.koyu) + DAIRE(32, 23, 2.5, R.koyu) + '<polygon points="22,29 28,29 25,32" fill="' + R.kirmizi + '"/>' + CIZGI(8, 30, 18, 31, R.koyu, 1) + CIZGI(42, 30, 32, 31, R.koyu, 1); },
  kopek: function(){ return '<ellipse cx="9" cy="20" rx="6" ry="12" fill="' + R.kahve + '"/><ellipse cx="41" cy="20" rx="6" ry="12" fill="' + R.kahve + '"/>' + DAIRE(25, 25, 17, '#d9a066') + DAIRE(19, 22, 2.5, R.koyu) + DAIRE(31, 22, 2.5, R.koyu) + '<ellipse cx="25" cy="31" rx="5" ry="3.5" fill="' + R.koyu + '"/>'; },
  dosya: function(etiket, renk){ return '<path d="M8 2 H32 L44 14 V48 H8 Z" fill="' + R.beyaz + '" stroke="' + R.koyu + '" stroke-width="2"/><path d="M32 2 V14 H44" fill="' + R.acikGri + '" stroke="' + R.koyu + '" stroke-width="2"/>' + KUTU(2, 28, 40, 14, renk || R.mavi, 3) + YAZI(22, 39, etiket, 10, '#fff', true); },
  sayfa: function(){ return '<path d="M8 2 H32 L44 14 V48 H8 Z" fill="' + R.beyaz + '" stroke="' + R.koyu + '" stroke-width="2"/>' + CIZGI(14, 18, 36, 18, R.gri, 2) + CIZGI(14, 25, 38, 25, R.acikGri, 2) + CIZGI(14, 31, 38, 31, R.acikGri, 2) + CIZGI(14, 37, 30, 37, R.acikGri, 2); },
  slayt: function(renk){ return KUTU(2, 8, 46, 32, R.beyaz, 3, R.koyu) + KUTU(8, 13, 34, 6, renk || R.mavi, 2) + CIZGI(9, 26, 26, 26, R.acikGri, 3) + CIZGI(9, 32, 22, 32, R.acikGri, 3) + DAIRE(36, 30, 5, R.sari); },
  forum: function(){ return KUTU(2, 4, 30, 18, R.acikMavi, 5) + KUTU(18, 22, 30, 18, R.acikYesil, 5) + CIZGI(7, 11, 26, 11, R.mavi, 2) + CIZGI(7, 16, 20, 16, R.mavi, 2) + CIZGI(23, 29, 42, 29, R.yesil, 2) + CIZGI(23, 34, 36, 34, R.yesil, 2); },
  video: function(){ return KUTU(2, 6, 46, 34, R.koyu, 5) + KUTU(5, 9, 19, 14, R.acikMavi, 2) + KUTU(26, 9, 19, 14, R.acikYesil, 2) + KUTU(5, 25, 19, 12, R.acikYesil, 2) + KUTU(26, 25, 19, 12, R.acikMavi, 2) + DAIRE(14, 15, 3, R.ten) + DAIRE(35, 15, 3, R.ten) + DAIRE(14, 30, 3, R.ten) + DAIRE(35, 30, 3, R.ten); },
  mektup: function(){ return KUTU(4, 4, 42, 30, R.beyaz, 3, R.koyu) + '<polyline points="5,6 25,20 45,6" fill="none" stroke="' + R.koyu + '" stroke-width="2"/>' + KUTU(34, 8, 8, 9, R.kirmizi, 1) + CIZGI(14, 42, 36, 42, R.kahve, 3); },
  virus: function(){ var s = ''; for (var i = 0; i < 8; i++){ var a = i * Math.PI / 4; s += CIZGI(25 + 14 * Math.cos(a), 25 + 14 * Math.sin(a), 25 + 22 * Math.cos(a), 25 + 22 * Math.sin(a), R.kirmizi, 3) + DAIRE(25 + 22 * Math.cos(a), 25 + 22 * Math.sin(a), 3, R.kirmizi); } return s + DAIRE(25, 25, 15, R.kirmizi) + DAIRE(20, 22, 2.5, '#fff') + DAIRE(30, 22, 2.5, '#fff') + '<path d="M19 31 q6 -5 12 0" stroke="#fff" stroke-width="2" fill="none"/>'; },
  solucan: function(){ return '<path d="M4 34 C10 20 18 20 22 32 C26 44 34 44 38 30" stroke="' + R.yesil + '" stroke-width="10" fill="none" stroke-linecap="round"/>' + DAIRE(40, 26, 8, R.yesil) + DAIRE(38, 24, 2, R.koyu) + DAIRE(43, 24, 2, R.koyu); },
  truva: function(){ return KUTU(8, 18, 30, 16, R.kahve, 6) + KUTU(30, 6, 12, 18, R.kahve, 4) + '<polygon points="38,6 42,0 44,8" fill="' + R.kahve + '"/>' + DAIRE(38, 12, 1.8, R.koyu) + KUTU(11, 32, 4, 10, R.kahve, 1) + KUTU(30, 32, 4, 10, R.kahve, 1) + KUTU(4, 42, 40, 5, R.gri, 2) + DAIRE(10, 47, 3, R.koyu) + DAIRE(38, 47, 3, R.koyu); },
  yildiz: function(renk){ return '<polygon points="25,3 31,18 47,19 35,29 39,45 25,36 11,45 15,29 3,19 19,18" fill="' + (renk || R.sari) + '"/>'; },
  tik: function(){ return DAIRE(25, 25, 20, R.yesil) + '<polyline points="15,26 22,33 36,18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>'; },
  carpi: function(){ return DAIRE(25, 25, 20, R.kirmizi) + CIZGI(17, 17, 33, 33, '#fff', 5) + CIZGI(33, 17, 17, 33, '#fff', 5); },
  kalem: function(){ return '<polygon points="8,42 12,30 38,4 46,12 20,38" fill="' + R.sari + '" stroke="' + R.koyu + '" stroke-width="1.5"/><polygon points="8,42 12,30 20,38" fill="' + R.ten + '"/>' + KUTU(36, 2, 8, 8, R.kirmizi, 1); },
  klavye: function(){ var s = KUTU(1, 14, 48, 24, R.gri, 4); for (var r = 0; r < 3; r++) for (var c = 0; c < 7; c++) s += KUTU(4 + c * 6.3, 17 + r * 6.5, 5, 5, R.acikGri, 1); return s; },
  maske: function(){ return '<path d="M4 18 Q25 8 46 18 Q44 32 34 30 Q25 26 16 30 Q6 32 4 18 Z" fill="' + R.koyu + '"/>' + '<ellipse cx="15" cy="21" rx="5" ry="3" fill="#fff"/><ellipse cx="35" cy="21" rx="5" ry="3" fill="#fff"/>'; },
  kanca: function(){ return CIZGI(25, 0, 25, 30, R.gri, 2) + '<path d="M25 30 v8 a8 8 0 0 1 -16 0" stroke="' + R.gri + '" stroke-width="3" fill="none"/>' + '<polygon points="9,38 5,32 13,33" fill="' + R.gri + '"/>'; },
  terazi: function(){ return CIZGI(25, 6, 25, 44, R.koyu, 3) + CIZGI(8, 12, 42, 12, R.koyu, 3) + KUTU(15, 44, 20, 4, R.koyu, 2) + '<path d="M2 28 L8 12 L14 28 Z" fill="none" stroke="' + R.koyu + '" stroke-width="1.5"/><path d="M36 28 L42 12 L48 28 Z" fill="none" stroke="' + R.koyu + '" stroke-width="1.5"/>' + '<path d="M1 28 h14 a7 4 0 0 1 -14 0z" fill="' + R.sari + '"/><path d="M35 28 h14 a7 4 0 0 1 -14 0z" fill="' + R.sari + '"/>'; },
  kitap: function(){ return KUTU(6, 6, 38, 38, R.mavi, 3) + KUTU(10, 10, 30, 30, R.acikMavi, 2) + CIZGI(14, 18, 36, 18, R.mavi, 2) + CIZGI(14, 24, 32, 24, R.mavi, 2); },
  nota: function(){ return '<ellipse cx="14" cy="38" rx="8" ry="6" fill="' + R.mor + '"/><ellipse cx="38" cy="34" rx="8" ry="6" fill="' + R.mor + '"/>' + CIZGI(21, 38, 21, 8, R.mor, 3) + CIZGI(45, 34, 45, 4, R.mor, 3) + '<polygon points="21,8 45,4 45,10 21,14" fill="' + R.mor + '"/>'; },
  film: function(){ var s = KUTU(4, 8, 42, 34, R.koyu, 3); for (var i = 0; i < 5; i++){ s += KUTU(7 + i * 8, 10, 4, 4, '#fff', 1) + KUTU(7 + i * 8, 36, 4, 4, '#fff', 1); } return s + KUTU(9, 17, 32, 16, R.acikMavi, 2) + '<polygon points="22,20 22,30 31,25" fill="' + R.kirmizi + '"/>'; },
  sepet: function(){ return '<path d="M2 8 H10 L16 34 H40 L46 14 H12" stroke="' + R.koyu + '" stroke-width="3" fill="none"/>' + DAIRE(19, 42, 4, R.koyu) + DAIRE(37, 42, 4, R.koyu); },
  kutuAcik: function(){ return '<polygon points="6,20 25,28 44,20 44,42 25,50 6,42" fill="' + R.turuncu + '"/><polygon points="6,20 25,28 25,50 6,42" fill="#d9822b"/><polygon points="6,20 0,10 19,18 25,28" fill="#f7b77a"/><polygon points="44,20 50,10 31,18 25,28" fill="#f7b77a"/>' + YAZI(25, 14, '&lt;/&gt;', 12, R.mavi, true); },
  cc: function(){ return DAIRE(25, 25, 21, R.beyaz, R.koyu) + YAZI(25, 32, 'cc', 20, R.koyu, true); },
  bulut: function(renk){ return '<path d="M10 36 a9 9 0 0 1 2 -18 a12 12 0 0 1 23 -3 a10 10 0 0 1 6 21 Z" fill="' + (renk || R.acikGri) + '"/>'; },
  simsek: function(){ return '<polygon points="28,0 10,28 24,28 18,50 40,18 26,18 32,0" fill="' + R.sari + '" stroke="' + R.koyu + '" stroke-width="1"/>'; },
  goz: function(kapali){ return '<path d="M2 25 Q25 2 48 25 Q25 48 2 25 Z" fill="#fff" stroke="' + R.koyu + '" stroke-width="2"/>' + DAIRE(25, 25, 8, R.mavi) + DAIRE(25, 25, 4, R.koyu) + (kapali ? CIZGI(6, 44, 44, 6, R.kirmizi, 4) : ''); },
  yapboz: function(){ return '<path d="M6 6 H20 a5 5 0 0 1 10 0 H44 V20 a5 5 0 0 0 0 10 V44 H30 a5 5 0 0 0 -10 0 H6 V30 a5 5 0 0 1 0 -10 Z" fill="' + R.yesil + '"/>'; },
  kapi: function(){ return KUTU(10, 2, 30, 46, R.kahve, 3) + KUTU(14, 6, 22, 38, '#c8874f', 2) + DAIRE(32, 26, 2.5, R.sari); },
  roket: function(){ return '<path d="M25 2 C34 10 36 24 33 36 H17 C14 24 16 10 25 2 Z" fill="' + R.acikGri + '" stroke="' + R.koyu + '" stroke-width="1.5"/>' + DAIRE(25, 18, 5, R.mavi) + '<polygon points="17,28 8,40 17,38" fill="' + R.kirmizi + '"/><polygon points="33,28 42,40 33,38" fill="' + R.kirmizi + '"/><polygon points="20,36 25,48 30,36" fill="' + R.turuncu + '"/>'; },
  hediye: function(){ return KUTU(6, 18, 38, 28, R.kirmizi, 3) + KUTU(3, 12, 44, 9, '#c94444', 2) + KUTU(22, 12, 6, 34, R.sari, 0) + '<path d="M25 12 C16 2 8 8 14 12 Z M25 12 C34 2 42 8 36 12 Z" fill="' + R.sari + '"/>'; },
  sinirsiz: function(){ return '<path d="M25 25 C18 12 4 14 4 25 C4 36 18 38 25 25 C32 12 46 14 46 25 C46 36 32 38 25 25 Z" stroke="' + R.yesil + '" stroke-width="5" fill="none"/>'; }
};
function PARCA(ad, x, y, s, a, b){ return G('translate(' + x + ',' + y + ') scale(' + (s || 1) + ')', P[ad](a, b)); }

/* ---- Büyük sahneler (sunu görselleri) ---- */
var SAHNELER = {
  resimCizimFoto: function(){
    var resim = KUTU(0, 0, 80, 66, R.beyaz, 4, R.kahve) + KUTU(5, 5, 70, 56, '#cfe8ff', 2) + DAIRE(60, 18, 8, R.sari) + '<polygon points="5,61 30,30 55,61" fill="' + R.yesil + '"/><polygon points="35,61 55,38 75,61" fill="#1e8449"/>' + '<path d="M10 52 q6 -4 12 0" stroke="#fff" stroke-width="3" fill="none"/>';
    var cizim = KUTU(0, 0, 80, 66, R.beyaz, 4, R.koyu) + '<polygon points="20,34 40,16 60,34" fill="none" stroke="' + R.koyu + '" stroke-width="2.5"/>' + KUTU(24, 34, 32, 22, 'none', 0, R.koyu) + KUTU(35, 42, 10, 14, 'none', 0, R.koyu);
    var foto = KUTU(0, 0, 80, 66, '#fff', 2) + KUTU(5, 5, 70, 48, '#7fb3ff', 0) + DAIRE(28, 25, 8, R.ten) + '<path d="M14 53 Q14 36 28 36 Q42 36 42 53 Z" fill="' + R.kirmizi + '"/>' + DAIRE(55, 28, 7, R.ten) + '<path d="M44 53 Q44 38 55 38 Q66 38 66 53 Z" fill="' + R.yesil + '"/>';
    return G('translate(18,40)', resim) + G('translate(120,40)', cizim) + G('translate(222,40)', foto) +
      YAZI(58, 130, 'Resim', 15, R.koyu, true) + YAZI(58, 148, 'fırça, boya', 12, R.gri) +
      YAZI(160, 130, 'Çizim', 15, R.koyu, true) + YAZI(160, 148, 'çizgilerle', 12, R.gri) +
      YAZI(262, 130, 'Fotoğraf', 15, R.koyu, true) + YAZI(262, 148, 'kamerayla', 12, R.gri) +
      PARCA('kalem', 140, 150, 0.7) + PARCA('kamera', 243, 150, 0.8);
  },
  piksel: function(){
    var kalp = [ '0110110', '1111111', '1111111', '0111110', '0011100', '0001000' ], s = '';
    for (var r = 0; r < kalp.length; r++) for (var c = 0; c < 7; c++) s += '<rect x="' + (190 + c * 16) + '" y="' + (40 + r * 16) + '" width="15" height="15" fill="' + (kalp[r][c] === '1' ? R.kirmizi : '#fff') + '" stroke="#ccd3e0" stroke-width="1"/>';
    var kucuk = '<path d="M60 70 C60 56 80 54 80 68 C80 54 100 56 100 70 C100 84 80 96 80 100 C80 96 60 84 60 70 Z" fill="' + R.kirmizi + '"/>';
    return kucuk + PARCA('buyutec', 105, 60, 0.9) + OK(150, 85, 180, 85, R.gri) + s +
      YAZI(80, 135, 'Uzaktan bakınca', 13, R.gri) + YAZI(240, 160, 'Yakından: küçük kareler', 12, R.gri) + YAZI(240, 180, 'Her kare bir piksel', 14, R.koyu, true);
  },
  cozunurluk: function(){
    var az = [ '00111100', '01000010', '10100101', '10000001', '10100101', '10011001', '01000010', '00111100' ], s = '';
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) if (az[r][c] === '1') s += '<rect x="' + (40 + c * 13) + '" y="' + (35 + r * 13) + '" width="13" height="13" fill="' + R.turuncu + '"/>';
    var cok = DAIRE(240, 87, 50, R.sari, R.turuncu) + DAIRE(222, 74, 6, R.koyu) + DAIRE(258, 74, 6, R.koyu) + '<path d="M215 100 Q240 122 265 100" stroke="' + R.koyu + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    return s + cok + YAZI(92, 165, 'Az piksel', 15, R.koyu, true) + YAZI(92, 183, 'bulanık, kare kare', 12, R.gri) + YAZI(240, 165, 'Çok piksel', 15, R.koyu, true) + YAZI(240, 183, 'net, pürüzsüz', 12, R.gri);
  },
  bitmapVektor: function(){
    var s = '', d = [ '0011100', '0111110', '1111111', '1111111', '1111111', '0111110', '0011100' ];
    for (var r = 0; r < 7; r++) for (var c = 0; c < 7; c++) if (d[r][c] === '1') s += '<rect x="' + (40 + c * 14) + '" y="' + (40 + r * 14) + '" width="14" height="14" fill="' + R.mavi + '"/>';
    return s + DAIRE(240, 89, 49, R.mor) + PARCA('buyutec', 10, 20, 0.8) + PARCA('buyutec', 280, 20, 0.8) +
      YAZI(89, 165, 'Bitmap', 16, R.koyu, true) + YAZI(89, 183, 'büyütünce bozulur', 12, R.gri) +
      YAZI(240, 165, 'Vektörel', 16, R.koyu, true) + YAZI(240, 183, 'büyütünce bozulmaz', 12, R.gri);
  },
  dosyalar: function(){
    return PARCA('dosya', 20, 50, 1.2, '.jpeg', R.mavi) + PARCA('dosya', 95, 50, 1.2, '.png', R.yesil) + PARCA('dosya', 170, 50, 1.2, '.bmp', R.turuncu) + PARCA('dosya', 245, 50, 1.2, '.gif', R.mor) +
      YAZI(50, 135, 'fotoğraf', 11, R.koyu, true) + YAZI(125, 135, 'şeffaf zemin', 11, R.koyu, true) + YAZI(200, 135, 'büyük dosya', 11, R.koyu, true) + YAZI(275, 135, 'hareketli', 11, R.koyu, true) +
      YAZI(160, 175, 'Uzantı, dosyanın türünü söyler', 14, R.gri);
  },
  araclar: function(){
    var kirp = '<path d="M14 4 V36 H46" stroke="' + R.koyu + '" stroke-width="5" fill="none"/><path d="M4 14 H36 V46" stroke="' + R.mavi + '" stroke-width="5" fill="none"/>';
    var dondur = '<path d="M40 25 a15 15 0 1 1 -6 -12" stroke="' + R.koyu + '" stroke-width="5" fill="none"/><polygon points="36,4 44,16 30,16" fill="' + R.koyu + '"/>';
    var parlak = DAIRE(25, 25, 10, R.sari); for (var i = 0; i < 8; i++){ var a = i * Math.PI / 4; parlak += CIZGI(25 + 14 * Math.cos(a), 25 + 14 * Math.sin(a), 25 + 21 * Math.cos(a), 25 + 21 * Math.sin(a), R.turuncu, 3); }
    var metin = KUTU(4, 6, 42, 38, R.acikMavi, 4) + YAZI(25, 36, 'T', 30, R.mavi, true);
    return G('translate(25,45)', kirp) + G('translate(100,45)', dondur) + G('translate(175,45)', parlak) + G('translate(250,45)', metin) +
      YAZI(50, 120, 'Kırpma', 13, R.koyu, true) + YAZI(125, 120, 'Döndürme', 13, R.koyu, true) + YAZI(200, 120, 'Parlaklık', 13, R.koyu, true) + YAZI(275, 120, 'Metin', 13, R.koyu, true) +
      YAZI(160, 160, 'Kontrast: açık-koyu farkı · Doygunluk: renk canlılığı', 13, R.gri);
  },
  afis: function(){
    var afis = KUTU(0, 0, 110, 150, '#fff3d6', 6, R.turuncu) + YAZI(55, 26, 'EKRANI', 15, R.kirmizi, true) + YAZI(55, 44, 'KAPAT!', 15, R.kirmizi, true) + PARCA('telefon', 20, 52, 0.7) + PARCA('kisi', 55, 54, 0.8, R.yesil) + YAZI(55, 130, 'Dışarıda oyna', 12, R.koyu);
    var adim = function(y, n, t){ return DAIRE(160, y, 11, R.mavi) + YAZI(160, y + 5, n, 13, '#fff', true) + YAZI(178, y + 5, t, 13, R.koyu, false, 'start'); };
    return G('translate(20,25)', afis) + adim(45, '1', 'Problem: çok ekran') + adim(80, '2', 'Mesaj: ekranı kapat') + adim(115, '3', 'Başlık, resim, yazı') + adim(150, '4', 'Çiz, kontrol et, kaydet') + YAZI(230, 188, 'ad_tarih_konu.png', 12, R.gri);
  },
  telif: function(){
    return KUTU(30, 30, 110, 90, '#fff', 4, R.koyu) + KUTU(36, 36, 98, 64, '#cfe8ff', 2) + '<polygon points="36,100 70,60 104,100" fill="' + R.yesil + '"/>' + DAIRE(115, 52, 9, R.sari) + YAZI(85, 114, 'Ayşe çekti', 11, R.gri) +
      DAIRE(215, 60, 28, R.mavi) + YAZI(215, 72, '©', 36, '#fff', true) + KUTU(160, 110, 130, 50, R.acikYesil, 8) + YAZI(225, 132, 'İzin al', 14, R.koyu, true) + YAZI(225, 150, 'Kaynağını yaz', 14, R.koyu, true);
  },
  belge: function(){
    return G('translate(70,20) scale(2.2)', P.pc(R.beyaz)) + KUTU(92, 32, 76, 46, '#fff', 2) + CIZGI(100, 42, 150, 42, R.mavi, 3) + CIZGI(100, 52, 160, 52, R.acikGri, 3) + CIZGI(100, 60, 155, 60, R.acikGri, 3) + CIZGI(100, 68, 140, 68, R.acikGri, 3) +
      YAZI(250, 60, 'Mektup', 14, R.koyu, true) + YAZI(250, 85, 'Dilekçe', 14, R.koyu, true) + YAZI(250, 110, 'Ödev', 14, R.koyu, true) + YAZI(250, 135, 'Davetiye', 14, R.koyu, true) + YAZI(130, 160, 'Writer · Word · Google Dokümanlar', 13, R.gri);
  },
  kalemKlavye: function(){
    return PARCA('sayfa', 30, 40, 1.4) + PARCA('kalem', 75, 30, 1) + '<path d="M44 92 q10 -6 20 0" stroke="' + R.gri + '" stroke-width="3" fill="none"/>' + YAZI(75, 140, 'Silince iz kalır', 13, R.gri) + YAZI(75, 160, 'Kopya için yeniden yaz', 13, R.gri) +
      PARCA('klavye', 190, 70, 1.2) + PARCA('sayfa', 250, 30, 1.2) + YAZI(240, 140, 'Tek tuşla düzelt', 13, R.yesil, true) + YAZI(240, 160, 'Kaydet, paylaş', 13, R.yesil, true);
  },
  bicim: function(){
    return YAZI(60, 95, 'A', 30, R.koyu, true) + YAZI(100, 95, 'A', 56, R.koyu, true) + YAZI(80, 130, 'Punto (büyüklük)', 13, R.gri) +
      KUTU(165, 55, 36, 36, R.acikMavi, 6) + YAZI(183, 82, 'K', 24, R.koyu, true) + KUTU(207, 55, 36, 36, R.acikMavi, 6) + '<text x="225" y="82" font-family="Georgia,serif" font-size="24" font-style="italic" text-anchor="middle" fill="' + R.koyu + '">T</text>' + KUTU(249, 55, 36, 36, R.acikMavi, 6) + YAZI(267, 82, 'A', 24, R.koyu) + CIZGI(258, 86, 276, 86, R.koyu, 2) +
      YAZI(225, 130, 'Kalın · İtalik · Altı çizili', 13, R.gri) + YAZI(160, 172, 'Yazı tipi: harfin şekli', 13, R.koyu, true);
  },
  hizalama: function(){
    var h = function(x, tur, ad){ var s = KUTU(x, 40, 62, 62, '#fff', 6, R.acikGri), L = [ 44, 30, 44, 24 ];
      for (var i = 0; i < 4; i++){ var w = tur === 'iki' ? 44 : L[i], bx = tur === 'sol' || tur === 'iki' ? x + 9 : tur === 'sag' ? x + 53 - w : x + 31 - w / 2; s += KUTU(bx, 50 + i * 12, w, 5, R.mavi, 2); }
      return s + YAZI(x + 31, 125, ad, 12, R.koyu, true); };
    return h(14, 'sol', 'Sola') + h(90, 'orta', 'Ortaya') + h(166, 'sag', 'Sağa') + h(242, 'iki', 'İki yana') + YAZI(160, 170, 'Başlık genelde ortaya hizalanır', 13, R.gri);
  },
  sayfaDuzeni: function(){
    var sayfa = KUTU(0, 0, 120, 160, '#fff', 4, R.koyu) + KUTU(8, 6, 104, 14, R.acikMavi, 2) + YAZI(60, 17, 'Üstbilgi', 10, R.mavi, true) +
      DAIRE(16, 34, 2.5, R.koyu) + CIZGI(24, 34, 90, 34, R.acikGri, 3) + DAIRE(16, 44, 2.5, R.koyu) + CIZGI(24, 44, 80, 44, R.acikGri, 3) +
      KUTU(12, 58, 96, 54, 'none', 0, R.gri) + CIZGI(12, 76, 108, 76, R.gri, 1) + CIZGI(12, 94, 108, 94, R.gri, 1) + CIZGI(44, 58, 44, 112, R.gri, 1) + CIZGI(76, 58, 76, 112, R.gri, 1) +
      KUTU(8, 136, 104, 14, R.acikMavi, 2) + YAZI(40, 147, 'Altbilgi', 10, R.mavi, true) + YAZI(100, 147, '3', 10, R.koyu, true);
    var e = function(y, t){ return YAZI(170, y, t, 13, R.koyu, false, 'start'); };
    return G('translate(25,20)', sayfa) + OK(150, 33, 165, 33, R.gri) + e(37, 'Üstbilgi') + e(67, '• Madde işaretleri') + e(102, 'Tablo') + e(162, 'Altbilgi, sayfa no');
  },
  belgeDosyalar: function(){
    return PARCA('dosya', 20, 45, 1.2, '.docx', R.mavi) + PARCA('dosya', 95, 45, 1.2, '.odt', R.yesil) + PARCA('dosya', 170, 45, 1.2, '.pdf', R.kirmizi) + PARCA('dosya', 245, 45, 1.2, '.txt', R.gri) +
      YAZI(50, 130, 'Word', 12, R.koyu, true) + YAZI(125, 130, 'Writer', 12, R.koyu, true) + YAZI(200, 130, 'aynı görünür', 11, R.koyu, true) + YAZI(275, 130, 'düz yazı', 12, R.koyu, true) +
      YAZI(87, 160, 'düzenlenebilir', 11, R.gri) + YAZI(200, 160, 'yazdırılır', 11, R.gri) + YAZI(275, 160, 'resim yok', 11, R.gri);
  },
  yzKontrol: function(){
    return PARCA('robot', 40, 40, 1.6) + OK(125, 80, 160, 80, R.gri) + PARCA('sayfa', 165, 40, 1.4) + PARCA('buyutec', 205, 70, 1.1) +
      YAZI(160, 160, 'Yapay zekâ yazdı, sen kontrol et,', 13, R.koyu, true) + YAZI(160, 180, 'düzelt ve kaynağını belirt', 13, R.koyu, true);
  },
  sunumSahne: function(){
    var s = KUTU(70, 20, 180, 100, '#fff', 4, R.koyu) + KUTU(80, 30, 160, 20, R.mavi, 3) + YAZI(160, 45, 'Su Döngüsü', 13, '#fff', true) + PARCA('bulut', 95, 55, 1) + PARCA('dunya', 180, 58, 1) + CIZGI(160, 120, 160, 132, R.koyu, 3);
    for (var i = 0; i < 6; i++) s += DAIRE(60 + i * 40, 160, 12, R.ten) + '<path d="M' + (46 + i * 40) + ' 195 Q' + (46 + i * 40) + ' 172 ' + (60 + i * 40) + ' 172 Q' + (74 + i * 40) + ' 172 ' + (74 + i * 40) + ' 195 Z" fill="' + [R.mavi, R.yesil, R.turuncu, R.mor, R.kirmizi, R.mavi][i] + '"/>';
    return s;
  },
  slaytlar: function(){
    var t = function(x, renk, ad){ return KUTU(x, 40, 84, 60, '#fff', 4, R.koyu) + KUTU(x + 6, 46, 72, 12, renk, 2) + CIZGI(x + 8, 70, x + 50, 70, R.acikGri, 4) + CIZGI(x + 8, 80, x + 40, 80, R.acikGri, 4) + DAIRE(x + 66, 80, 8, R.sari) + YAZI(x + 42, 125, ad, 13, R.koyu, true); };
    return t(14, R.mavi, 'Slayt') + KUTU(118, 40, 84, 60, '#fff', 4, R.koyu) + KUTU(124, 46, 72, 12, R.acikGri, 2) + KUTU(124, 62, 34, 32, R.acikGri, 2) + KUTU(162, 62, 34, 32, R.acikGri, 2) + YAZI(160, 125, 'Düzen', 13, R.koyu, true) + t(222, R.mor, 'Tema') +
      YAZI(56, 145, 'bir sayfa', 11, R.gri) + YAZI(160, 145, 'kutuların yeri', 11, R.gri) + YAZI(264, 145, 'renk ve yazı tipi', 11, R.gri);
  },
  gecis: function(){
    return PARCA('slayt', 30, 50, 1.8) + PARCA('slayt', 200, 50, 1.8, R.yesil) + OK(125, 95, 195, 95, R.turuncu) + YAZI(160, 85, 'geçiş', 14, R.turuncu, true) +
      YAZI(160, 175, 'Bir slayttan diğerine geçerken görülen efekt', 13, R.koyu, true);
  },
  animasyon: function(){
    return KUTU(70, 25, 180, 120, '#fff', 6, R.koyu) + KUTU(80, 35, 160, 20, R.mavi, 3) + PARCA('yildiz', 180, 75, 1.1) + CIZGI(110, 100, 170, 100, R.sari, 4, true) + CIZGI(120, 112, 165, 112, R.sari, 3, true) + CIZGI(115, 88, 168, 88, R.sari, 3, true) +
      YAZI(160, 175, 'Slaytın içindeki yıldız uçarak geliyor: animasyon', 13, R.koyu, true);
  },
  etkiliSunum: function(){
    var kotu = KUTU(0, 0, 120, 90, '#ffff66', 4, R.koyu); for (var i = 0; i < 8; i++) kotu += CIZGI(8, 12 + i * 9, 112 - (i % 3) * 10, 12 + i * 9, '#ffffff', 3);
    var iyi = KUTU(0, 0, 120, 90, '#fff', 4, R.koyu) + KUTU(8, 8, 104, 16, R.mavi, 3) + YAZI(60, 20, 'Geri Dönüşüm', 11, '#fff', true) + DAIRE(14, 40, 3, R.koyu) + CIZGI(22, 40, 70, 40, R.gri, 4) + DAIRE(14, 56, 3, R.koyu) + CIZGI(22, 56, 64, 56, R.gri, 4) + PARCA('kutuAcik', 76, 34, 0.75);
    return G('translate(25,35)', kotu) + PARCA('carpi', 70, 135, 0.8) + G('translate(175,35)', iyi) + PARCA('tik', 220, 135, 0.8) + YAZI(85, 30, 'çok yazı, okunmuyor', 11, R.kirmizi, true) + YAZI(235, 30, 'kısa, büyük, görselli', 11, R.yesil, true);
  },
  sunumDosyalar: function(){
    return PARCA('dosya', 45, 45, 1.3, '.pptx', R.turuncu) + PARCA('dosya', 135, 45, 1.3, '.odp', R.yesil) + PARCA('dosya', 225, 45, 1.3, '.pdf', R.kirmizi) +
      YAZI(78, 135, 'PowerPoint', 13, R.koyu, true) + YAZI(168, 135, 'Impress', 13, R.koyu, true) + YAZI(258, 135, 'her yerde açılır', 13, R.koyu, true) + YAZI(258, 155, 'animasyon çalışmaz', 11, R.gri);
  },
  deepfake: function(){
    return PARCA('video', 40, 40, 2.2) + KUTU(178, 40, 110, 76, R.acikYesil, 8) + YAZI(233, 65, 'Gerçek mi?', 14, R.koyu, true) + YAZI(233, 85, 'Kaynağa bak', 12, R.koyu) + YAZI(233, 103, 'Hemen inanma', 12, R.koyu) +
      DAIRE(150, 40, 16, R.kirmizi) + YAZI(150, 47, '?', 20, '#fff', true) + YAZI(160, 175, 'Deepfake: yapay zekâ ile yapılmış sahte video', 12, R.gri);
  },
  ag: function(){
    return PARCA('yazici', 135, 10, 1) + CIZGI(160, 60, 160, 90, R.mavi, 3) + CIZGI(55, 90, 265, 90, R.mavi, 3) + CIZGI(55, 90, 55, 110, R.mavi, 3) + CIZGI(160, 90, 160, 110, R.mavi, 3) + CIZGI(265, 90, 265, 110, R.mavi, 3) +
      PARCA('pc', 30, 110, 1) + PARCA('pc', 135, 110, 1) + PARCA('pc', 240, 110, 1) + YAZI(160, 185, 'Bilgisayarlar aynı yazıcıyı kullanır', 13, R.koyu, true);
  },
  sunucu: function(){
    return PARCA('sunucu', 135, 15, 1.1) + OK(150, 75, 70, 115, R.yesil) + OK(160, 75, 160, 115, R.yesil) + OK(170, 75, 250, 115, R.yesil) +
      PARCA('pc', 40, 120, 0.9) + PARCA('pc', 138, 120, 0.9) + PARCA('pc', 236, 120, 0.9) + YAZI(190, 30, 'Sunucu', 13, R.koyu, true, 'start') + YAZI(190, 47, 'hizmet verir', 12, R.gri, false, 'start') + YAZI(160, 190, 'İstemci: hizmet ister', 13, R.koyu, true);
  },
  agBilesen: function(){
    return PARCA('modem', 20, 40, 1.2) + PARCA('kablo', 100, 40, 1.2) + KUTU(182, 48, 52, 40, R.yesil, 4) + KUTU(196, 58, 24, 18, R.koyu, 2) + PARCA('wifi', 255, 40, 1.2) +
      YAZI(50, 120, 'Modem', 11, R.koyu, true) + YAZI(130, 120, 'Ağ kablosu', 11, R.koyu, true) + YAZI(208, 120, 'Ethernet kartı', 11, R.koyu, true) + YAZI(285, 120, 'Wi-fi', 11, R.koyu, true) +
      YAZI(50, 140, 'internete bağlar', 10, R.gri) + YAZI(130, 140, 'veriyi taşır', 10, R.gri) + YAZI(208, 140, 'kabloyla bağlar', 10, R.gri) + YAZI(285, 140, 'kablosuz', 10, R.gri);
  },
  internet: function(){
    return PARCA('dunya', 115, 30, 1.8) + PARCA('pc', 20, 20, 0.8) + PARCA('pc', 260, 20, 0.8) + PARCA('telefon', 30, 120, 0.8) + PARCA('pc', 260, 120, 0.8) +
      CIZGI(65, 45, 125, 70, R.mavi, 2, true) + CIZGI(255, 45, 195, 70, R.mavi, 2, true) + CIZGI(60, 140, 125, 115, R.mavi, 2, true) + CIZGI(255, 140, 195, 115, R.mavi, 2, true) +
      YAZI(160, 190, 'İnternet: dünyadaki ağları bağlayan en büyük ağ', 13, R.koyu, true);
  },
  tarayici: function(){
    return KUTU(30, 25, 260, 130, '#fff', 8, R.koyu) + KUTU(30, 25, 260, 22, R.acikGri, 8) + DAIRE(44, 36, 4, R.kirmizi) + DAIRE(56, 36, 4, R.sari) + DAIRE(68, 36, 4, R.yesil) + KUTU(80, 30, 200, 12, '#fff', 6) +
      YAZI(160, 85, 'Arama', 22, R.mavi, true) + KUTU(70, 98, 180, 26, '#fff', 13, R.mavi) + YAZI(85, 116, 'kedi bakımı', 13, R.gri, false, 'start') + PARCA('buyutec', 222, 100, 0.45) +
      YAZI(160, 180, 'Tarayıcı sayfayı açar, arama motoru bilgiyi bulur', 12, R.koyu, true);
  },
  anahtarKelime: function(){
    return KUTU(20, 40, 280, 30, '#fff', 15, R.kirmizi) + YAZI(34, 60, 'kedimin tüyleri neden çok dökülüyor acaba', 12, R.gri, false, 'start') + PARCA('carpi', 270, 75, 0.5) +
      KUTU(20, 110, 280, 30, '#fff', 15, R.yesil) + YAZI(34, 130, 'kedi tüy dökülmesi', 13, R.koyu, true, 'start') + PARCA('tik', 270, 145, 0.5) + YAZI(160, 185, 'Kısa ve anlamlı anahtar kelimeler kullan', 13, R.koyu, true);
  },
  operator: function(){
    var s = function(y, t, a){ return KUTU(15, y, 170, 26, '#fff', 13, R.mavi) + YAZI(27, y + 17, t, 12, R.koyu, true, 'start') + YAZI(195, y + 17, a, 12, R.gri, false, 'start'); };
    return s(12, '"Kurtuluş Savaşı"', 'tam ifade') + s(48, 'jaguar -araba', 'arabayı çıkar') + s(84, 'site:meb.gov.tr', 'tek sitede') + s(120, 'gezegen filetype:pdf', 'sadece pdf') + s(156, 'intitle:robot', 'başlıkta');
  },
  dogruluk: function(){
    var m = function(y, t){ return PARCA('tik', 160, y - 13, 0.38) + YAZI(184, y, t, 12, R.koyu, false, 'start'); };
    return PARCA('sayfa', 30, 35, 2) + PARCA('buyutec', 75, 70, 1.3) + m(45, 'Yazarı kim?') + m(80, 'Tarihi ne?') + m(115, 'Reklam mı, bilgi mi?') + m(150, 'Başka kaynak ne diyor?');
  },
  iletisimModel: function(){
    return PARCA('kisi', 10, 45, 1.1, R.mavi) + PARCA('zarf', 95, 50, 0.9) + PARCA('telefon', 150, 45, 1) + PARCA('kisi', 245, 45, 1.1, R.yesil) +
      OK(70, 75, 92, 75, R.koyu) + OK(140, 75, 160, 75, R.koyu) + OK(195, 75, 240, 75, R.koyu) +
      '<path d="M270 115 Q160 175 40 115" stroke="' + R.turuncu + '" stroke-width="3" fill="none" stroke-dasharray="6 4"/>' + '<polygon points="40,115 52,114 46,124" fill="' + R.turuncu + '"/>' +
      PARCA('simsek', 200, 5, 0.6) + YAZI(38, 125, 'Gönderen', 11, R.koyu, true) + YAZI(118, 105, 'Mesaj', 11, R.koyu, true) + YAZI(175, 112, 'Kanal', 11, R.koyu, true) + YAZI(273, 125, 'Alıcı', 11, R.koyu, true) +
      YAZI(240, 22, 'Gürültü', 11, R.kirmizi, true, 'start') + YAZI(160, 168, 'Geri bildirim', 12, R.turuncu, true);
  },
  zaman: function(){
    return PARCA('saat', 40, 30, 0.8) + PARCA('telefon', 95, 25, 0.9) + PARCA('video', 40, 85, 1.2) + YAZI(80, 165, 'Eş zamanlı', 15, R.koyu, true) + YAZI(80, 183, 'cevap hemen gelir', 11, R.gri) +
      CIZGI(160, 20, 160, 185, R.acikGri, 2) + PARCA('saat', 190, 30, 0.6) + PARCA('saat', 230, 55, 0.6) + PARCA('zarf', 265, 25, 0.8) + PARCA('forum', 205, 95, 1.2) + YAZI(240, 165, 'Farklı zamanlı', 15, R.koyu, true) + YAZI(240, 183, 'uygun olunca okunur', 11, R.gri);
  },
  eposta: function(){
    var a = function(y, ad, deger){ return YAZI(48, y + 14, ad, 11, R.gri, true, 'start') + KUTU(110, y, 170, 20, '#fff', 4, R.acikGri) + YAZI(116, y + 14, deger, 11, R.koyu, false, 'start'); };
    return KUTU(35, 15, 255, 170, R.acikGri, 10) + a(25, 'Kime', 'ogretmen@okul.com') + a(52, 'Bilgi (CC)', 'mudur@okul.com') + a(79, 'Gizli (BCC)', 'veli@posta.com') + a(106, 'Konu', 'Proje ödevim') + YAZI(48, 152, 'Ek:', 11, R.gri, true, 'start') + PARCA('dosya', 110, 132, 0.6, '.pdf', R.kirmizi) + YAZI(260, 175, 'Gönder', 12, R.mavi, true);
  },
  etik: function(){
    return PARCA('terazi', 120, 20, 1.6) + PARCA('tik', 40, 60, 0.9) + PARCA('carpi', 240, 60, 0.9) + YAZI(62, 125, 'doğru davranış', 12, R.yesil, true) + YAZI(262, 125, 'etik ihlal', 12, R.kirmizi, true) +
      YAZI(160, 175, 'İnternette de kurallara uyarız', 13, R.koyu, true);
  },
  suc: function(){
    return PARCA('pc', 20, 40, 1.4) + PARCA('maske', 31, 47, 0.95) + PARCA('kanca', 120, 30, 1.2) + PARCA('zarf', 112, 80, 0.8) + PARCA('kisi', 210, 40, 1.1, R.gri) + PARCA('maske', 216, 44, 0.75) +
      YAZI(55, 130, 'Kimlik hırsızlığı', 11, R.koyu, true) + YAZI(150, 140, 'Dolandırıcılık', 11, R.koyu, true) + YAZI(240, 130, 'Korsanlık', 11, R.koyu, true) + YAZI(160, 175, 'Bilişim suçları yasayla cezalandırılır', 13, R.kirmizi, true);
  },
  zorbalik: function(){
    var a = function(y, n, t){ return DAIRE(170, y, 10, R.mavi) + YAZI(170, y + 4, n, 11, '#fff', true) + YAZI(186, y + 4, t, 12, R.koyu, false, 'start'); };
    return PARCA('uzgunKisi', 25, 55, 1.6, R.mor) + KUTU(95, 30, 55, 22, R.kotuz || '#fde8e8', 8) + YAZI(122, 45, ':(', 12, R.kirmizi, true) + KUTU(100, 60, 50, 22, '#fde8e8', 8) + YAZI(125, 75, '!!!', 12, R.kirmizi, true) +
      a(40, '1', 'Cevap verme') + a(75, '2', 'Ekran görüntüsü al') + a(110, '3', 'Kişiyi engelle') + a(145, '4', 'Bir büyüğüne söyle');
  },
  telifEser: function(){
    return PARCA('kitap', 25, 45, 1.2) + PARCA('nota', 100, 45, 1.2) + PARCA('film', 175, 45, 1.2) + PARCA('pc', 250, 45, 1.1) + YAZI(55, 125, 'kitap', 12, R.koyu, true) + YAZI(130, 125, 'müzik', 12, R.koyu, true) + YAZI(205, 125, 'film', 12, R.koyu, true) + YAZI(278, 125, 'program', 12, R.koyu, true) +
      DAIRE(160, 165, 18, R.mavi) + YAZI(160, 174, '©', 24, '#fff', true);
  },
  semboller: function(){
    return DAIRE(60, 80, 38, R.mavi) + YAZI(60, 96, '©', 46, '#fff', true) + DAIRE(160, 80, 38, R.turuncu) + YAZI(160, 92, '™', 34, '#fff', true) + DAIRE(260, 80, 38, R.yesil) + YAZI(260, 96, '®', 46, '#fff', true) +
      YAZI(60, 145, 'Telif hakkı', 13, R.koyu, true) + YAZI(160, 145, 'Ticari marka', 13, R.koyu, true) + YAZI(260, 145, 'Tescilli marka', 13, R.koyu, true);
  },
  zararli: function(){
    return PARCA('virus', 25, 40, 1.4) + PARCA('solucan', 130, 40, 1.4) + PARCA('truva', 235, 40, 1.4) +
      YAZI(60, 130, 'Virüs', 14, R.koyu, true) + YAZI(165, 130, 'Solucan', 14, R.koyu, true) + YAZI(270, 130, 'Truva atı', 14, R.koyu, true) +
      YAZI(60, 150, 'dosyaya bulaşır', 11, R.gri) + YAZI(165, 150, 'kendi çoğalır', 11, R.gri) + YAZI(270, 150, 'masum görünür', 11, R.gri);
  },
  parola: function(){
    var bar = function(y, w, renk, t, ad){ return KUTU(120, y, 150, 14, R.acikGri, 7) + KUTU(120, y, w, 14, renk, 7) + YAZI(115, y + 12, t, 12, R.koyu, true, 'end') + YAZI(278, y + 12, ad, 11, renk, true, 'start'); };
    return PARCA('kilit', 8, 48, 1.1) + bar(45, 30, R.kirmizi, '123456', 'zayıf') + bar(85, 55, R.turuncu, 'ali2014', 'kolay') + bar(125, 150, R.yesil, 'Kar3n!M@vi7', 'güçlü') +
      YAZI(180, 180, 'En az 8 karakter: büyük, küçük, rakam, işaret', 12, R.koyu, true);
  },
  ikiFaktor: function(){
    return KUTU(15, 30, 140, 30, '#fff', 15, R.koyu) + PARCA('kilit', 22, 33, 0.45, R.yesil) + YAZI(48, 50, 'https://', 13, R.yesil, true, 'start') + YAZI(85, 85, 'Kilit: bağlantı şifreli', 12, R.koyu, true) +
      PARCA('telefon', 200, 25, 1.6) + KUTU(214, 50, 52, 22, '#fff', 4) + YAZI(240, 66, '482 913', 11, R.koyu, true) + YAZI(245, 120, '2. adım: telefona', 11, R.koyu, true) + YAZI(245, 135, 'gelen kod', 11, R.koyu, true) +
      YAZI(160, 180, 'Herkese açık wi-fi\'de şifre girme', 13, R.kirmizi, true);
  },
  bilgiGuvenligi: function(){
    return PARCA('goz', 30, 45, 1.3, true) + PARCA('yapboz', 135, 45, 1.3) + PARCA('kapi', 240, 45, 1.3) +
      YAZI(62, 130, 'Gizlilik', 14, R.koyu, true) + YAZI(167, 130, 'Bütünlük', 14, R.koyu, true) + YAZI(272, 130, 'Erişilebilirlik', 14, R.koyu, true) +
      YAZI(62, 150, 'sadece yetkili görür', 10, R.gri) + YAZI(167, 150, 'izinsiz değişmez', 10, R.gri) + YAZI(272, 150, 'gerektiğinde ulaşılır', 10, R.gri);
  },
  lisans1: function(){
    return PARCA('hediye', 20, 40, 1.1) + PARCA('saat', 95, 40, 1.1) + PARCA('kilit', 170, 40, 1.1, R.acikGri) + PARCA('sepet', 245, 40, 1.1) +
      YAZI(48, 120, 'Ücretsiz', 12, R.koyu, true) + YAZI(123, 120, 'Deneme', 12, R.koyu, true) + YAZI(198, 120, 'Tanıtım', 12, R.koyu, true) + YAZI(273, 120, 'Satın alınan', 12, R.koyu, true) +
      YAZI(48, 140, 'para yok', 10, R.gri) + YAZI(123, 140, 'süre sınırlı', 10, R.gri) + YAZI(198, 140, 'özellik kısıtlı', 10, R.gri) + YAZI(273, 140, 'ücret ödenir', 10, R.gri);
  },
  lisans2: function(){
    return PARCA('kutuAcik', 35, 40, 1.3) + PARCA('cc', 135, 40, 1.3) + PARCA('sinirsiz', 235, 40, 1.3) +
      YAZI(66, 125, 'Açık kaynak', 12, R.koyu, true) + YAZI(168, 125, 'Creative Commons', 11, R.koyu, true) + YAZI(270, 125, 'Kamu malı', 12, R.koyu, true) +
      YAZI(68, 145, 'kodu herkese açık', 10, R.gri) + YAZI(168, 145, 'adını yazarak kullan', 10, R.gri) + YAZI(268, 145, 'serbestçe kullan', 10, R.gri) + YAZI(68, 165, 'Pardus, LibreOffice', 10, R.mavi, true);
  },
  girdi: function(){
    return PARCA('robot', 200, 40, 1.8) + KUTU(20, 30, 60, 26, '#fff', 6, R.acikGri) + YAZI(50, 48, 'metin', 12, R.koyu, true) + KUTU(20, 70, 60, 26, '#fff', 6, R.acikGri) + YAZI(50, 88, '123', 13, R.koyu, true) +
      PARCA('kedi', 95, 28, 0.6) + PARCA('nota', 95, 75, 0.6) + PARCA('video', 40, 112, 0.7) + OK(140, 85, 190, 85, R.turuncu) + YAZI(160, 185, 'Yapay zekâya verilen bilgi: girdi (veri)', 13, R.koyu, true);
  },
  kotuVeri: function(){
    return PARCA('kedi', 30, 40, 1.3) + KUTU(25, 112, 75, 22, R.kirmizi, 6) + YAZI(62, 127, 'köpek', 12, '#fff', true) + OK(115, 85, 165, 85, R.gri) + PARCA('robot', 175, 40, 1.5) + DAIRE(275, 45, 16, R.turuncu) + YAZI(275, 52, '?', 20, '#fff', true) +
      YAZI(160, 175, 'Yanlış etiket: yapay zekâ yanlış öğrenir', 13, R.kirmizi, true);
  },
  iyiVeri: function(){
    return PARCA('elma', 20, 35, 1) + PARCA('elma', 75, 30, 0.8, R.yesil) + PARCA('elma', 120, 40, 1.1, R.sari) + PARCA('armut', 190, 35, 1) + PARCA('armut', 245, 40, 0.8) +
      KUTU(25, 100, 140, 22, R.acikYesil, 6) + YAZI(95, 115, 'etiket: elma', 12, R.yesil, true) + KUTU(185, 100, 110, 22, R.acikYesil, 6) + YAZI(240, 115, 'etiket: armut', 12, R.yesil, true) +
      YAZI(160, 160, 'Doğru etiket · Farklı renk, boy, açı', 13, R.koyu, true) + YAZI(160, 180, 'Net, güncel, gereksiz bilgi yok', 12, R.gri);
  },
  veriAdim: function(){
    return PARCA('buyutec', 15, 50, 1) + OK(70, 75, 90, 75, R.gri) + PARCA('kamera', 95, 50, 1) + OK(150, 75, 170, 75, R.gri) + PARCA('tik', 175, 50, 1) + OK(230, 75, 250, 75, R.gri) + PARCA('dosya', 255, 50, 1, 'tablo', R.yesil) +
      YAZI(40, 125, '1. Araç seç', 11, R.koyu, true) + YAZI(120, 125, '2. Bul', 11, R.koyu, true) + YAZI(200, 125, '3. Doğrula', 11, R.koyu, true) + YAZI(280, 125, '4. Kaydet', 11, R.koyu, true);
  },
  veriEtik: function(){
    return PARCA('kamera', 40, 50, 1.3) + PARCA('kisi', 120, 45, 1.2, R.turuncu) + PARCA('kilit', 210, 50, 1.3) + YAZI(160, 150, 'Başkasının fotoğrafını, sesini izinsiz kullanma', 13, R.koyu, true) + YAZI(160, 172, 'Hazır verinin lisansına bak', 12, R.gri);
  }
};
function SAHNE_CIZ(ad){ return SAHNELER[ad] ? SAHNE(SAHNELER[ad]()) : ''; }
function MINI_CIZ(ad, a, b){ return P[ad] ? MINI(G('translate(7,7)', P[ad](a, b))) : ''; }

// BTY Atölyesi - ek çizimler (1. dönemin tamamı ve 7. sınıf). Hazırlayan: Mehmet Karadeniz, 2026-2027

/* ---- Yeni küçük parçalar (yaklaşık 50x50) ---- */
P.tablet = function(ekran){ return KUTU(4, 2, 42, 46, R.koyu, 6) + KUTU(8, 6, 34, 36, ekran || R.acikMavi, 2) + DAIRE(25, 45, 1.8, R.gri); };
P.akilliSaat = function(){ return KUTU(17, 0, 16, 10, R.gri, 2) + KUTU(17, 40, 16, 10, R.gri, 2) + KUTU(10, 8, 30, 34, R.koyu, 8) + KUTU(13, 11, 24, 28, '#1b2a41', 5) + '<path d="M16 26 h5 l3 -6 l4 12 l3 -6 h4" stroke="' + R.yesil + '" stroke-width="2.2" fill="none"/>'; };
P.vr = function(){ return CIZGI(4, 22, 2, 14, R.gri, 3) + CIZGI(46, 22, 48, 14, R.gri, 3) + KUTU(3, 16, 44, 22, R.mor, 8) + KUTU(7, 20, 15, 13, '#1b2a41', 5) + KUTU(28, 20, 15, 13, '#1b2a41', 5) + DAIRE(14, 26, 2.5, R.acikMavi) + DAIRE(35, 26, 2.5, R.acikMavi); };
P.yazici3d = function(){ return KUTU(4, 2, 42, 46, 'none', 3, R.koyu) + KUTU(4, 2, 42, 7, R.gri, 2) + KUTU(20, 9, 10, 8, R.turuncu, 1) + '<polygon points="23,17 27,17 25,21" fill="' + R.koyu + '"/>' + '<polygon points="15,40 25,26 35,40" fill="' + R.mavi + '"/>' + KUTU(9, 40, 32, 5, R.koyu, 1); };
P.ampul = function(){ return DAIRE(25, 19, 15, R.sari) + KUTU(18, 32, 14, 8, R.gri, 2) + KUTU(20, 40, 10, 5, R.koyu, 2) + '<path d="M20 22 l3 -5 l2 5 l2 -5 l3 5" stroke="#d68910" stroke-width="2" fill="none"/>'; };
P.ev = function(renk){ return '<polygon points="25,4 46,22 4,22" fill="' + R.kirmizi + '"/>' + KUTU(9, 22, 32, 24, renk || R.sari, 2) + KUTU(20, 31, 10, 15, R.kahve, 1) + KUTU(12, 26, 6, 6, R.acikMavi, 1) + KUTU(32, 26, 6, 6, R.acikMavi, 1); };
P.araba = function(renk){ return '<path d="M4 34 V26 L12 16 H36 L44 26 V34 Z" fill="' + (renk || R.mavi) + '"/>' + KUTU(14, 19, 9, 7, R.acikMavi, 1) + KUTU(26, 19, 9, 7, R.acikMavi, 1) + DAIRE(14, 36, 6, R.koyu) + DAIRE(36, 36, 6, R.koyu) + DAIRE(14, 36, 2.5, R.acikGri) + DAIRE(36, 36, 2.5, R.acikGri); };
P.kulaklik = function(){ return '<path d="M8 32 V24 a17 17 0 0 1 34 0 V32" stroke="' + R.koyu + '" stroke-width="4" fill="none"/>' + KUTU(3, 26, 11, 18, R.kirmizi, 4) + KUTU(36, 26, 11, 18, R.kirmizi, 4); };
P.mikrofon = function(){ return KUTU(17, 2, 16, 28, R.gri, 8) + CIZGI(20, 10, 30, 10, R.acikGri, 1.5) + CIZGI(20, 15, 30, 15, R.acikGri, 1.5) + CIZGI(20, 20, 30, 20, R.acikGri, 1.5) + '<path d="M11 22 a14 14 0 0 0 28 0" stroke="' + R.koyu + '" stroke-width="3" fill="none"/>' + CIZGI(25, 36, 25, 44, R.koyu, 3) + CIZGI(16, 46, 34, 46, R.koyu, 3); };
P.hoparlor = function(){ return '<polygon points="4,18 14,18 26,8 26,42 14,32 4,32" fill="' + R.koyu + '"/><path d="M32 17 q6 8 0 16" stroke="' + R.mavi + '" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M38 11 q11 14 0 28" stroke="' + R.mavi + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>'; };
P.usb = function(){ return KUTU(14, 18, 22, 30, R.mavi, 4) + KUTU(18, 4, 14, 16, R.acikGri, 1, R.gri) + KUTU(21, 8, 3, 4, R.gri, 0) + KUTU(26, 8, 3, 4, R.gri, 0) + DAIRE(25, 36, 3, R.acikMavi); };
P.disk = function(){ return KUTU(6, 2, 38, 46, R.gri, 4) + DAIRE(25, 21, 13, R.acikGri) + DAIRE(25, 21, 3, R.koyu) + CIZGI(36, 38, 27, 23, R.koyu, 3) + DAIRE(36, 39, 3, R.kirmizi); };
P.ssd = function(){ return KUTU(3, 10, 44, 30, R.koyu, 4) + KUTU(8, 15, 34, 11, R.acikMavi, 2) + '<polygon points="27,15 21,22 25,22 23,27 30,19 26,19" fill="' + R.sari + '"/>' + KUTU(8, 30, 34, 5, R.gri, 1); };
P.ram = function(){ var s = KUTU(1, 14, 48, 18, R.yesil, 2); for (var i = 0; i < 4; i++) s += KUTU(4 + i * 11.5, 17, 9, 9, R.koyu, 1); for (var j = 0; j < 12; j++) s += KUTU(3 + j * 3.8, 32, 2.2, 5, R.sari, 0); return s; };
P.islemci = function(){ var s = ''; for (var i = 0; i < 5; i++){ s += KUTU(11 + i * 6.5, 2, 2.5, 8, R.gri, 0) + KUTU(11 + i * 6.5, 40, 2.5, 8, R.gri, 0) + KUTU(2, 11 + i * 6.5, 8, 2.5, R.gri, 0) + KUTU(40, 11 + i * 6.5, 8, 2.5, R.gri, 0); } return s + KUTU(9, 9, 32, 32, R.koyu, 4) + KUTU(15, 15, 20, 20, R.gri, 2) + YAZI(25, 29, 'CPU', 9, '#fff', true); };
P.monitor = function(renk){ return KUTU(2, 4, 46, 32, R.koyu, 4) + KUTU(5, 7, 40, 26, renk || R.acikMavi, 2) + KUTU(21, 36, 8, 6, R.gri, 0) + KUTU(13, 42, 24, 4, R.gri, 2); };
P.fare = function(){ return '<path d="M25 4 C37 4 40 14 40 26 C40 40 33 47 25 47 C17 47 10 40 10 26 C10 14 13 4 25 4 Z" fill="' + R.acikGri + '" stroke="' + R.koyu + '" stroke-width="2"/>' + CIZGI(10, 22, 40, 22, R.koyu, 2) + CIZGI(25, 4, 25, 22, R.koyu, 2) + KUTU(23, 9, 4, 8, R.gri, 2); };
P.klasor = function(renk){ renk = renk || R.sari; return '<path d="M3 12 H19 L23 17 H47 V42 H3 Z" fill="#d4a72c"/>' + KUTU(3, 19, 44, 23, renk, 2); };
P.cop = function(){ return KUTU(9, 8, 32, 5, R.gri, 2) + KUTU(19, 3, 12, 6, 'none', 2, R.gri) + '<path d="M12 14 H38 L35 47 H15 Z" fill="' + R.acikGri + '" stroke="' + R.gri + '" stroke-width="2"/>' + CIZGI(20, 19, 21, 42, R.gri, 2) + CIZGI(25, 19, 25, 42, R.gri, 2) + CIZGI(30, 19, 29, 42, R.gri, 2); };
P.tablo = function(){ var s = KUTU(2, 4, 46, 42, R.beyaz, 3, R.koyu) + KUTU(2, 4, 46, 9, R.yesil, 2); for (var i = 1; i < 4; i++) s += CIZGI(2 + i * 11.5, 13, 2 + i * 11.5, 46, R.acikGri, 1.5); for (var j = 1; j < 4; j++) s += CIZGI(2, 13 + j * 8.3, 48, 13 + j * 8.3, R.acikGri, 1.5); return s + KUTU(13.5, 21.3, 11.5, 8.3, 'rgba(39,174,96,.35)', 0); };
P.grafik = function(){ return CIZGI(5, 4, 5, 45, R.koyu, 2.5) + CIZGI(5, 45, 47, 45, R.koyu, 2.5) + KUTU(10, 28, 8, 16, R.mavi, 1) + KUTU(21, 16, 8, 28, R.turuncu, 1) + KUTU(32, 8, 8, 36, R.yesil, 1); };
P.dalga = function(renk){ var s = '', h = [6, 14, 22, 10, 30, 18, 8, 26, 14, 6]; for (var i = 0; i < h.length; i++) s += KUTU(3 + i * 4.6, 25 - h[i] / 2, 3, h[i], renk || R.mor, 1.5); return s; };
P.klaket = function(){ return KUTU(4, 20, 42, 26, R.koyu, 3) + '<polygon points="4,20 44,10 46,17 6,27" fill="' + R.koyu + '"/>' + '<polygon points="10,18.5 16,17 20,23 14,24.5" fill="#fff"/><polygon points="22,15.5 28,14 32,20 26,21.5" fill="#fff"/><polygon points="34,12.5 40,11 44,17 38,18.5" fill="#fff"/>' + CIZGI(9, 32, 40, 32, R.gri, 2) + CIZGI(9, 39, 30, 39, R.gri, 2); };
P.beyin = function(){ return '<path d="M25 6 C14 2 4 10 6 20 C1 24 2 34 9 36 C9 44 19 47 25 42 C31 47 41 44 41 36 C48 34 49 24 44 20 C46 10 36 2 25 6 Z" fill="#f7a8c4" stroke="#c0567f" stroke-width="2"/>' + CIZGI(25, 6, 25, 42, '#c0567f', 2) + '<path d="M12 18 q6 2 6 8 M38 18 q-6 2 -6 8 M12 32 q5 -3 9 0 M38 32 q-5 -3 -9 0" stroke="#c0567f" stroke-width="2" fill="none"/>'; };
P.sohbet = function(){ return '<path d="M4 6 H46 V34 H20 L10 44 V34 H4 Z" fill="' + R.acikMavi + '" stroke="' + R.mavi + '" stroke-width="2"/>' + DAIRE(15, 20, 3, R.mavi) + DAIRE(25, 20, 3, R.mavi) + DAIRE(35, 20, 3, R.mavi); };
P.etiket = function(yazi, renk){ return '<path d="M4 14 H34 L46 25 L34 36 H4 Z" fill="' + (renk || R.turuncu) + '"/>' + DAIRE(36, 25, 2.5, '#fff') + YAZI(18, 29, yazi || '', 10, '#fff', true); };
P.kalp = function(renk){ return '<path d="M25 44 C10 34 3 26 3 17 C3 9 9 4 15 4 C20 4 23 7 25 10 C27 7 30 4 35 4 C41 4 47 9 47 17 C47 26 40 34 25 44 Z" fill="' + (renk || R.kirmizi) + '"/>'; };
P.uyku = function(){ return '<path d="M30 8 A18 18 0 1 0 44 34 A14 14 0 0 1 30 8 Z" fill="' + R.sari + '"/>' + YAZI(12, 16, 'z', 12, R.mor, true) + YAZI(20, 10, 'z', 9, R.mor, true); };
P.drone = function(){ return CIZGI(10, 14, 22, 24, R.koyu, 3) + CIZGI(40, 14, 28, 24, R.koyu, 3) + CIZGI(10, 38, 22, 28, R.koyu, 3) + CIZGI(40, 38, 28, 28, R.koyu, 3) + '<ellipse cx="10" cy="12" rx="9" ry="3" fill="' + R.gri + '"/><ellipse cx="40" cy="12" rx="9" ry="3" fill="' + R.gri + '"/><ellipse cx="10" cy="40" rx="9" ry="3" fill="' + R.gri + '"/><ellipse cx="40" cy="40" rx="9" ry="3" fill="' + R.gri + '"/>' + KUTU(18, 20, 14, 12, R.kirmizi, 4) + DAIRE(25, 26, 2.5, R.koyu); };
P.oyun = function(){ return '<path d="M10 14 H40 C47 14 49 22 48 30 C47 40 41 42 37 36 L33 31 H17 L13 36 C9 42 3 40 2 30 C1 22 3 14 10 14 Z" fill="' + R.gri + '"/>' + KUTU(9, 21, 10, 3.5, R.koyu, 1) + KUTU(12.3, 17.7, 3.5, 10, R.koyu, 1) + DAIRE(35, 20, 2.5, R.kirmizi) + DAIRE(40, 25, 2.5, R.yesil) + DAIRE(30, 25, 2.5, R.mavi) + DAIRE(35, 30, 2.5, R.sari); };
P.tahta = function(){ return KUTU(1, 6, 48, 32, R.koyu, 3) + KUTU(4, 9, 42, 26, '#e8f6ef', 2) + '<path d="M9 28 l7 -8 l6 5 l9 -11" stroke="' + R.yesil + '" stroke-width="2.5" fill="none"/>' + CIZGI(25, 38, 25, 46, R.gri, 3) + CIZGI(15, 46, 35, 46, R.gri, 3); };
P.kart = function(){ return '<path d="M10 4 H34 L42 12 V46 H10 Z" fill="' + R.koyu + '"/>' + KUTU(14, 8, 3, 8, R.sari, 0) + KUTU(19, 8, 3, 8, R.sari, 0) + KUTU(24, 8, 3, 8, R.sari, 0) + KUTU(29, 8, 3, 8, R.sari, 0) + KUTU(14, 24, 24, 16, R.mavi, 2) + YAZI(26, 35, 'SD', 9, '#fff', true); };
P.ayakIzi = function(){ return '<ellipse cx="17" cy="30" rx="7" ry="11" fill="' + R.mor + '"/>' + DAIRE(11, 16, 2.6, R.mor) + DAIRE(16, 14, 2.6, R.mor) + DAIRE(21, 15, 2.6, R.mor) + '<ellipse cx="35" cy="22" rx="7" ry="11" fill="' + R.mor + '" opacity=".55"/>' + DAIRE(29, 8, 2.6, R.mor) + DAIRE(34, 6, 2.6, R.mor) + DAIRE(39, 7, 2.6, R.mor); };
P.anakart = function(){ return KUTU(2, 2, 46, 46, R.yesil, 3) + KUTU(8, 8, 14, 14, R.koyu, 2) + KUTU(28, 6, 4, 24, R.sari, 1) + KUTU(35, 6, 4, 24, R.sari, 1) + KUTU(8, 30, 30, 5, R.koyu, 1) + KUTU(8, 39, 22, 5, R.koyu, 1) + DAIRE(40, 40, 4, R.gri); };
P.ekranKarti = function(){ return KUTU(2, 10, 46, 24, R.koyu, 3) + DAIRE(16, 22, 9, R.gri) + DAIRE(16, 22, 3, R.koyu) + DAIRE(36, 22, 9, R.gri) + DAIRE(36, 22, 3, R.koyu) + KUTU(6, 34, 30, 5, R.sari, 0); };
P.tarayiciPc = function(){ return KUTU(2, 6, 46, 38, R.beyaz, 4, R.koyu) + KUTU(2, 6, 46, 9, R.acikGri, 3) + DAIRE(7, 10.5, 1.8, R.kirmizi) + DAIRE(12, 10.5, 1.8, R.sari) + DAIRE(17, 10.5, 1.8, R.yesil) + KUTU(8, 20, 34, 6, R.acikMavi, 3) + CIZGI(8, 32, 38, 32, R.acikGri, 2) + CIZGI(8, 37, 30, 37, R.acikGri, 2); };
P.blok = function(renk, yazi){ return '<path d="M2 12 H12 L15 16 H21 L24 12 H48 V34 H24 L21 38 H15 L12 34 H2 Z" fill="' + (renk || R.turuncu) + '"/>' + YAZI(25, 28, yazi || '', 9, '#fff', true); };

/* ---- Hazır düzenler: veride çizim adı yerine nesne verilirse kullanılır ----
   { t:'dizi', o:[[parça, başlık, alt, ek1, ek2], ...], ok:true }  yan yana 2-4 öğe (ok: aralarına ok)
   { t:'izgara', o:[...] }  3x2 küçük öğeler
   { t:'karsi', sol:[parça, başlık, alt, iyi], sag:[...] }  iki taraflı karşılaştırma */
function GENEL_SAHNE(d){
  var s = '', i, n, x, o;
  if (d.t === 'dizi'){
    n = d.o.length; var adim = 320 / n, boy = n > 3 ? 1.05 : 1.3, ust = n > 3 ? 42 : 30;
    for (i = 0; i < n; i++){
      o = d.o[i]; x = adim * i + adim / 2;
      s += PARCA(o[0], x - 25 * boy, ust, boy, o[3], o[4]);
      s += YAZI(x, ust + 50 * boy + 26, o[1], n > 3 ? 13 : 15, R.koyu, true);
      if (o[2]) s += YAZI(x, ust + 50 * boy + 44, o[2], n > 3 ? 10.5 : 12, R.gri);
      if (d.ok && i < n - 1) s += OK(x + 25 * boy + 4, ust + 25 * boy, x + adim - 25 * boy - 4, ust + 25 * boy, R.gri);
    }
    return s;
  }
  if (d.t === 'izgara'){
    n = d.o.length;
    for (i = 0; i < n; i++){
      o = d.o[i]; x = 55 + (i % 3) * 105; var y = 14 + Math.floor(i / 3) * 92;
      s += KUTU(x - 48, y - 4, 96, 86, '#ffffff', 10, '#dfe5ef');
      s += PARCA(o[0], x - 20, y + 2, 0.8, o[3], o[4]) + YAZI(x, y + 60, o[1], 12, R.koyu, true);
      if (o[2]) s += YAZI(x, y + 75, o[2], 10, R.gri);
    }
    return s;
  }
  if (d.t === 'karsi'){
    [d.sol, d.sag].forEach(function(o, j){
      x = j ? 165 : 10; var iyi = o[3];
      s += KUTU(x, 12, 145, 176, iyi ? '#e3f6ea' : '#fde8e8', 12, iyi ? R.yesil : R.kirmizi);
      s += PARCA(o[0], x + 72 - 32, 34, 1.3, o[4], o[5]);
      s += YAZI(x + 72, 128, o[1], 14, R.koyu, true);
      if (o[2]) s += YAZI(x + 72, 148, o[2], 11, R.gri);
      if (o[6]) s += YAZI(x + 72, 164, o[6], 11, R.gri);
      s += PARCA(iyi ? 'tik' : 'carpi', x + 112, 16, 0.55);
    });
    return s;
  }
  return '';
}

/* ---- Yeni büyük sahneler ---- */
var SAHNELER2 = {
  kural202020: function(){
    return PARCA('saat', 30, 40, 1.2) + PARCA('goz', 135, 40, 1.2) + PARCA('ev', 240, 40, 1.2) +
      OK(98, 70, 128, 70, R.gri) + OK(203, 70, 233, 70, R.gri) +
      YAZI(60, 130, '20 dakikada', 15, R.koyu, true) + YAZI(60, 148, 'bir mola', 12, R.gri) +
      YAZI(165, 130, '20 saniye', 15, R.koyu, true) + YAZI(165, 148, 'boyunca', 12, R.gri) +
      YAZI(270, 130, '6 metre', 15, R.koyu, true) + YAZI(270, 148, 'uzağa bak', 12, R.gri) +
      YAZI(160, 182, '20 - 20 - 20 kuralı', 15, R.mavi, true);
  },
  girisIslemCikis: function(){
    return PARCA('klavye', 20, 50, 1.2) + PARCA('islemci', 130, 50, 1.2) + PARCA('monitor', 236, 50, 1.2) +
      OK(88, 80, 124, 80, R.gri) + OK(198, 80, 230, 80, R.gri) +
      YAZI(50, 140, 'Giriş', 16, R.mavi, true) + YAZI(50, 158, 'veriyi alır', 12, R.gri) +
      YAZI(160, 140, 'İşlem', 16, R.turuncu, true) + YAZI(160, 158, 'veriyi işler', 12, R.gri) +
      YAZI(266, 140, 'Çıkış', 16, R.yesil, true) + YAZI(266, 158, 'sonucu gösterir', 12, R.gri);
  },
  veriMerdiveni: function(){
    var ad = ['bit', 'B', 'KB', 'MB', 'GB', 'TB'], renk = [R.acikGri, R.acikMavi, R.acikYesil, '#fde3c8', '#efdcfb', '#fde8e8'], s = '';
    for (var i = 0; i < 6; i++){ var h = 22 + i * 24; s += KUTU(14 + i * 50, 182 - h, 46, h, renk[i], 4, R.koyu) + YAZI(37 + i * 50, 176 - h + 22, ad[i], 15, R.koyu, true); }
    return s + YAZI(70, 30, '8 bit = 1 bayt', 13, R.koyu, true) + YAZI(70, 48, 'sonra her basamak', 11, R.gri) + YAZI(70, 62, '1024 katı', 11, R.gri);
  },
  icDisDonanim: function(){
    return KUTU(10, 12, 145, 176, '#e2eeff', 12) + KUTU(165, 12, 145, 176, '#fff0d6', 12) +
      YAZI(82, 34, 'İç donanım', 15, R.koyu, true) + YAZI(237, 34, 'Dış donanım', 15, R.koyu, true) +
      PARCA('islemci', 24, 48, 0.8) + PARCA('ram', 88, 48, 0.8) + PARCA('anakart', 24, 112, 0.8) + PARCA('ekranKarti', 88, 112, 0.8) +
      YAZI(44, 102, 'İşlemci', 10, R.gri) + YAZI(108, 102, 'RAM', 10, R.gri) + YAZI(44, 166, 'Anakart', 10, R.gri) + YAZI(108, 166, 'Ekran kartı', 10, R.gri) +
      PARCA('klavye', 180, 48, 0.8) + PARCA('fare', 244, 48, 0.8) + PARCA('monitor', 180, 112, 0.8) + PARCA('yazici', 244, 112, 0.8) +
      YAZI(200, 102, 'Klavye', 10, R.gri) + YAZI(264, 102, 'Fare', 10, R.gri) + YAZI(200, 166, 'Ekran', 10, R.gri) + YAZI(264, 166, 'Yazıcı', 10, R.gri);
  },
  klasorAgaci: function(){
    return PARCA('klasor', 20, 18, 0.9) + YAZI(70, 42, 'Belgelerim', 13, R.koyu, true, 'start') +
      CIZGI(42, 62, 42, 168, R.gri, 2) + CIZGI(42, 80, 70, 80, R.gri, 2) + CIZGI(42, 128, 70, 128, R.gri, 2) +
      PARCA('klasor', 72, 60, 0.75, R.mavi) + YAZI(114, 82, 'BTY', 12, R.koyu, true, 'start') +
      PARCA('klasor', 72, 108, 0.75, R.yesil) + YAZI(114, 130, 'Fotoğraflar', 12, R.koyu, true, 'start') +
      CIZGI(92, 96, 92, 100, R.gri, 2) + CIZGI(200, 82, 222, 82, R.gri, 2) +
      PARCA('dosya', 225, 58, 0.7, '.docx', R.mavi) + YAZI(268, 82, 'ödev', 11, R.gri, false, 'start') +
      CIZGI(200, 130, 222, 130, R.gri, 2) + PARCA('dosya', 225, 106, 0.7, '.jpg', R.turuncu) + YAZI(268, 130, 'gezi', 11, R.gri, false, 'start') +
      YAZI(160, 186, 'Klasörler iç içe olabilir, dosyalar klasörlerde durur', 11, R.gri);
  },
  kesKopyala: function(){
    return PARCA('klasor', 30, 40, 1.2, R.mavi) + PARCA('klasor', 230, 40, 1.2, R.yesil) + PARCA('dosya', 140, 30, 0.8, '.jpg', R.turuncu) +
      OK(95, 70, 130, 60, R.gri) + OK(185, 60, 222, 70, R.gri) +
      KUTU(18, 124, 86, 28, R.acikMavi, 8) + YAZI(61, 143, 'Ctrl + C', 13, R.koyu, true) +
      KUTU(117, 124, 86, 28, '#fde3c8', 8) + YAZI(160, 143, 'Ctrl + X', 13, R.koyu, true) +
      KUTU(216, 124, 86, 28, R.acikYesil, 8) + YAZI(259, 143, 'Ctrl + V', 13, R.koyu, true) +
      YAZI(61, 172, 'kopyala', 12, R.gri) + YAZI(160, 172, 'kes', 12, R.gri) + YAZI(259, 172, 'yapıştır', 12, R.gri);
  },
  agTurleri: function(){
    return DAIRE(60, 80, 46, '#e2eeff') + DAIRE(160, 80, 46, '#e3f6ea') + DAIRE(262, 80, 46, '#fff0d6') +
      PARCA('ev', 45, 52, 0.6) + PARCA('pc', 37, 84, 0.45) + PARCA('pc', 62, 84, 0.45) +
      PARCA('ev', 128, 50, 0.45) + PARCA('ev', 160, 50, 0.45) + PARCA('ev', 144, 84, 0.45) +
      PARCA('dunya', 240, 56, 0.9) +
      YAZI(60, 150, 'LAN', 16, R.mavi, true) + YAZI(60, 168, 'yerel: okul, ev', 11, R.gri) +
      YAZI(160, 150, 'MAN', 16, R.yesil, true) + YAZI(160, 168, 'şehir çapında', 11, R.gri) +
      YAZI(262, 150, 'WAN', 16, R.turuncu, true) + YAZI(262, 168, 'geniş: ülkeler', 11, R.gri);
  },
  aramaMotoru: function(){
    return KUTU(20, 26, 280, 40, R.beyaz, 20, R.mavi) + PARCA('buyutec', 30, 32, 0.55) + YAZI(66, 52, 'kuş göçü nedir', 14, R.koyu, false, 'start') +
      KUTU(20, 84, 280, 30, '#eef5ff', 8) + YAZI(30, 104, 'kuslar.gov.tr - Kuşlar neden göç eder?', 11, R.mavi, true, 'start') +
      KUTU(20, 120, 280, 30, '#eef5ff', 8) + YAZI(30, 140, 'ansiklopedi.edu.tr - Göç yolları', 11, R.mavi, true, 'start') +
      KUTU(20, 156, 280, 30, '#fff4e5', 8) + YAZI(30, 176, 'reklam - Kuş yemi kampanyası', 11, R.turuncu, true, 'start');
  },
  tabloHucre: function(){
    var s = KUTU(16, 14, 288, 24, R.beyaz, 4, R.gri) + YAZI(26, 31, 'fx', 12, R.gri, true, 'start') + YAZI(56, 31, '=B2+C2', 13, R.koyu, true, 'start');
    var sut = ['', 'A', 'B', 'C', 'D'], ic = [['1', 'Ad', 'Kitap', 'Dergi', 'Toplam'], ['2', 'Ali', '4', '3', '7'], ['3', 'Ece', '5', '2', '7'], ['4', 'Can', '2', '6', '8']];
    for (var c = 0; c < 5; c++){ s += KUTU(16 + c * 58, 46, 58, 22, R.acikGri, 0, '#c9d2e0') + YAZI(45 + c * 58, 62, sut[c], 12, R.gri, true); }
    for (var r = 0; r < 4; r++) for (c = 0; c < 5; c++){
      var vurgu = (r === 1 && c === 4);
      s += KUTU(16 + c * 58, 68 + r * 26, 58, 26, c === 0 ? R.acikGri : (vurgu ? '#d4f3e0' : R.beyaz), 0, vurgu ? R.yesil : '#c9d2e0');
      s += YAZI(45 + c * 58, 86 + r * 26, ic[r][c], 12, c === 0 ? R.gri : R.koyu, r === 0);
    }
    return s + YAZI(160, 192, 'Seçili hücre: D2 (D sütunu, 2. satır)', 11, R.gri);
  },
  grafikTurleri: function(){
    var bar = CIZGI(20, 120, 90, 120, R.koyu, 2) + KUTU(26, 90, 14, 30, R.mavi, 1) + KUTU(46, 70, 14, 50, R.turuncu, 1) + KUTU(66, 50, 14, 70, R.yesil, 1);
    var pasta = DAIRE(160, 85, 36, R.mavi) + '<path d="M160 85 L160 49 A36 36 0 0 1 194 96 Z" fill="' + R.turuncu + '"/><path d="M160 85 L194 96 A36 36 0 0 1 140 115 Z" fill="' + R.yesil + '"/>';
    var cizgi = CIZGI(230, 120, 300, 120, R.koyu, 2) + CIZGI(230, 50, 230, 120, R.koyu, 2) + '<polyline points="236,108 252,92 268,98 284,70 298,58" fill="none" stroke="' + R.kirmizi + '" stroke-width="3"/>';
    return bar + pasta + cizgi + YAZI(55, 145, 'Sütun', 15, R.koyu, true) + YAZI(55, 163, 'karşılaştırma', 11, R.gri) +
      YAZI(160, 145, 'Pasta', 15, R.koyu, true) + YAZI(160, 163, 'bütünün parçaları', 11, R.gri) +
      YAZI(265, 145, 'Çizgi', 15, R.koyu, true) + YAZI(265, 163, 'zamanla değişim', 11, R.gri);
  },
  sesDalgasi: function(){
    var s = KUTU(14, 30, 292, 90, '#f3ecfd', 10), h = [10, 24, 40, 18, 56, 34, 70, 44, 22, 60, 30, 12, 48, 26, 64, 38, 16, 52, 28, 8, 36, 58, 20, 42, 14, 30, 50, 24];
    for (var i = 0; i < h.length; i++) s += KUTU(24 + i * 10, 75 - h[i] / 2, 6, h[i], (i >= 9 && i <= 14) ? R.kirmizi : R.mor, 2);
    return s + CIZGI(112, 26, 112, 124, R.kirmizi, 2, true) + CIZGI(172, 26, 172, 124, R.kirmizi, 2, true) +
      YAZI(142, 142, 'seçili parça', 12, R.kirmizi, true) + PARCA('mikrofon', 20, 140, 0.55) + YAZI(56, 172, 'kaydet', 12, R.gri, false, 'start') +
      YAZI(180, 172, 'kes, kırp, efekt ekle', 12, R.gri, false, 'start');
  },
  zamanCizelgesi: function(){
    var s = KUTU(10, 20, 300, 160, '#1f2937', 10) + YAZI(24, 44, 'Zaman çizelgesi', 12, '#fff', true, 'start');
    var renk = ['#2f80ed', '#27ae60', '#f2994a'];
    for (var i = 0; i < 6; i++) s += YAZI(70 + i * 40, 62, '0:' + (i * 10 < 10 ? '0' : '') + i * 10, 9, '#9aa5b8');
    s += YAZI(24, 92, 'Video', 11, '#cfd6e4', false, 'start') + KUTU(70, 76, 80, 26, renk[0], 4) + KUTU(152, 76, 66, 26, renk[0], 4) + KUTU(220, 76, 78, 26, renk[0], 4) +
      '<polygon points="146,80 156,89 146,98" fill="#fff"/>' +
      YAZI(24, 126, 'Yazı', 11, '#cfd6e4', false, 'start') + KUTU(100, 112, 70, 22, R.sari, 4) + YAZI(135, 127, 'Başlık', 10, R.koyu, true) +
      YAZI(24, 160, 'Müzik', 11, '#cfd6e4', false, 'start') + KUTU(70, 146, 228, 22, renk[1], 4);
    for (var j = 0; j < 22; j++) s += KUTU(76 + j * 10, 152 + (j % 3), 4, 10 - (j % 3) * 2, '#bdf0d1', 1);
    return s + CIZGI(190, 50, 190, 174, R.kirmizi, 2);
  },
  yzOgrenme: function(){
    return PARCA('elma', 16, 30, 0.6) + PARCA('elma', 46, 30, 0.6, R.yesil) + PARCA('armut', 16, 70, 0.6) + PARCA('armut', 46, 70, 0.6) +
      YAZI(46, 126, 'Örnekler', 13, R.koyu, true) + YAZI(46, 142, '(veri)', 11, R.gri) +
      OK(88, 66, 118, 66, R.gri) + PARCA('beyin', 125, 36, 1.1) + YAZI(152, 126, 'Öğrenir', 13, R.koyu, true) + YAZI(152, 142, '(model)', 11, R.gri) +
      OK(190, 66, 220, 66, R.gri) + PARCA('elma', 228, 28, 0.7) + KUTU(222, 72, 84, 26, R.acikYesil, 8) + YAZI(264, 90, 'Elma %92', 13, R.yesil, true) +
      YAZI(264, 126, 'Tahmin eder', 13, R.koyu, true) + YAZI(264, 142, '(yeni örnek)', 11, R.gri);
  },
  modelAdim: function(){
    var ad = ['Veri topla', 'Etiketle', 'Eğit', 'Test et'], ik = ['kamera', 'etiket', 'beyin', 'tik'], s = '';
    for (var i = 0; i < 4; i++){ var x = 40 + i * 80; s += DAIRE(x, 70, 30, ['#e2eeff', '#fff0d6', '#fde3ef', '#e3f6ea'][i]) + PARCA(ik[i], x - 18, 52, 0.72) + YAZI(x, 124, ad[i], 13, R.koyu, true) + YAZI(x, 142, (i + 1) + '. adım', 11, R.gri); if (i < 3) s += OK(x + 32, 70, x + 48, 70, R.gri); }
    return s + '<path d="M280 160 Q160 196 40 160" stroke="' + R.turuncu + '" stroke-width="2.5" fill="none" stroke-dasharray="6 4"/>' + YAZI(160, 192, 'Sonuç kötüyse veriyi iyileştir, yeniden eğit', 11, R.turuncu, true);
  },
  guvenPuani: function(){
    var s = PARCA('kedi', 20, 50, 1.3) + YAZI(52, 140, 'Yeni fotoğraf', 12, R.gri);
    var ad = ['Kedi', 'Köpek', 'Tavşan'], p = [86, 10, 4], renk = [R.yesil, R.turuncu, R.mavi];
    for (var i = 0; i < 3; i++){ var y = 44 + i * 40; s += YAZI(150, y + 16, ad[i], 13, R.koyu, true, 'end') + KUTU(160, y, 120, 22, R.acikGri, 6) + KUTU(160, y, 120 * p[i] / 100, 22, renk[i], 6) + YAZI(296, y + 16, '%' + p[i], 12, R.koyu, true, 'middle'); }
    return s + YAZI(210, 180, 'Güven puanı: model ne kadar emin?', 12, R.gri);
  },
  blokOrtam: function(){
    return KUTU(14, 14, 292, 172, '#f4f6fb', 12, '#dfe5ef') +
      '<path d="M30 34 H170 V58 H30 Z" fill="#f2c94c"/>' + YAZI(40, 51, 'bayrağa tıklanınca', 12, R.koyu, true, 'start') +
      '<path d="M30 62 H260 V88 H30 Z" fill="#9b51e0"/>' + YAZI(40, 80, 'kamerayı aç, görüntüyü tanı', 12, '#fff', true, 'start') +
      '<path d="M30 92 H250 V118 H30 Z" fill="#f2994a"/>' + YAZI(40, 110, 'eğer etiket = elma ise', 12, '#fff', true, 'start') +
      '<path d="M48 122 H220 V146 H48 Z" fill="#2f80ed"/>' + YAZI(58, 139, '"Bu bir elma!" de', 12, '#fff', true, 'start') +
      '<path d="M30 150 H120 V164 H30 Z" fill="#f2994a"/>' + PARCA('robot', 250, 120, 0.9);
  },
  istem: function(){
    return KUTU(16, 18, 220, 58, R.acikMavi, 14) + YAZI(28, 40, 'Rol: Sen bir fen öğretmenisin.', 11, R.koyu, true, 'start') + YAZI(28, 56, 'Görev: Fotosentezi 5 maddede anlat.', 11, R.koyu, false, 'start') + YAZI(28, 70, 'Kitle: 7. sınıf, kısa cümleler.', 11, R.koyu, false, 'start') +
      PARCA('kisi', 250, 18, 0.9) +
      KUTU(84, 96, 220, 70, R.acikYesil, 14) + YAZI(96, 118, '1. Bitkiler güneş ışığını kullanır.', 11, R.koyu, false, 'start') + YAZI(96, 134, '2. Su ve karbondioksit alır.', 11, R.koyu, false, 'start') + YAZI(96, 150, '3. Besin ve oksijen üretir...', 11, R.koyu, false, 'start') +
      PARCA('robot', 18, 108, 0.9) + YAZI(160, 188, 'Ayrıntılı istem, daha iyi cevap', 12, R.mavi, true);
  },
  onyargi: function(){
    var s = KUTU(14, 20, 140, 140, '#fde8e8', 12, R.kirmizi) + KUTU(166, 20, 140, 140, '#e3f6ea', 12, R.yesil);
    for (var i = 0; i < 6; i++) s += PARCA('kisi', 22 + (i % 3) * 42, 32 + Math.floor(i / 3) * 52, 0.7, R.mavi);
    var renk = [R.mavi, R.turuncu, R.yesil, R.mor, R.kirmizi, R.kahve];
    for (i = 0; i < 6; i++) s += PARCA('kisi', 174 + (i % 3) * 42, 32 + Math.floor(i / 3) * 52, 0.7, renk[i]);
    return s + YAZI(84, 184, 'Tek tip veri: önyargı', 12, R.kirmizi, true) + YAZI(236, 184, 'Çeşitli veri: adil', 12, R.yesil, true);
  },
  dijitalAyakIzi: function(){
    var s = '';
    for (var i = 0; i < 5; i++) s += PARCA('ayakIzi', 18 + i * 58, 120 - i * 18, 0.7);
    return s + PARCA('sohbet', 30, 30, 0.6) + PARCA('kamera', 120, 20, 0.6) + PARCA('kalp', 210, 14, 0.55, R.pembe || '#ff5c8a') +
      YAZI(160, 186, 'Paylaştığın her şey internette iz bırakır', 12, R.koyu, true);
  },
  yzTarihi: function(){
    var s = CIZGI(20, 100, 300, 100, R.gri, 3), y = ['1950', '1997', '2011', 'Bugün'], a = ['Turing testi', 'Satranç ustası', 'Sesli asistan', 'Sohbet robotu'], ik = ['kisi', 'saat', 'hoparlor', 'sohbet'];
    for (var i = 0; i < 4; i++){ var x = 50 + i * 74; s += DAIRE(x, 100, 7, R.mavi) + PARCA(ik[i], x - 18, 38, 0.72) + YAZI(x, 128, y[i], 14, R.koyu, true) + YAZI(x, 146, a[i], 11, R.gri); }
    return s;
  }
};
for (var _ad in SAHNELER2) SAHNELER[_ad] = SAHNELER2[_ad];
var _eskiSahne = SAHNE_CIZ;
SAHNE_CIZ = function(ad){ if (ad && typeof ad === 'object') return SAHNE(GENEL_SAHNE(ad)); return _eskiSahne(ad); };

/* Maskot: Bitbit */
function maskot(boyut, yuz){
  var agiz = yuz === 'uzgun' ? '<path d="M26 37 Q32 33 38 37" stroke="#22223b" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : yuz === 'cok' ? '<path d="M25 33 Q32 41 39 33 Z" fill="#22223b"/><path d="M28 36.5 Q32 39 36 36.5" stroke="#ff5c8a" stroke-width="2" fill="none"/>' : '<path d="M26 34 Q32 39 38 34" stroke="#22223b" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
  var s = '<svg class="maskot" viewBox="0 0 64 64" width="' + boyut + '" height="' + boyut + '">' +
    '<line x1="32" y1="5" x2="32" y2="13" stroke="#22223b" stroke-width="3"/><circle cx="32" cy="5" r="4" fill="#ff5c8a" stroke="#22223b" stroke-width="2.5"/>' +
    '<rect x="3" y="24" width="8" height="15" rx="3" fill="#ffd23f" stroke="#22223b" stroke-width="2.5"/><rect x="53" y="24" width="8" height="15" rx="3" fill="#ffd23f" stroke="#22223b" stroke-width="2.5"/>' +
    '<rect x="22" y="47" width="20" height="13" rx="4" fill="#ffd23f" stroke="#22223b" stroke-width="3"/><circle cx="32" cy="53.5" r="2.4" fill="#ff5c8a"/>' +
    '<rect x="9" y="12" width="46" height="37" rx="14" fill="#4fd1c5" stroke="#22223b" stroke-width="3"/>' +
    '<rect x="15" y="18" width="34" height="25" rx="9" fill="#effffc" stroke="#22223b" stroke-width="2.5"/>' +
    '<circle cx="25" cy="28" r="3.4" fill="#22223b"/><circle cx="39" cy="28" r="3.4" fill="#22223b"/><circle cx="26.2" cy="26.8" r="1.1" fill="#fff"/><circle cx="40.2" cy="26.8" r="1.1" fill="#fff"/>' +
    '<circle cx="20" cy="34" r="2.6" fill="#ff9fb8"/><circle cx="44" cy="34" r="2.6" fill="#ff9fb8"/>' + agiz + '</svg>';
  return s;
}
/* ---------- SLAYTLAR ---------- */
var CSS="@font-face{font-family:'Baloo 2';font-style:normal;font-weight:800;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}\n@font-face{font-family:'Baloo 2';font-style:normal;font-weight:800;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}\n.snu{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}\n.snk{display:flex;gap:8px;align-items:center;flex:none;flex-wrap:wrap}\n.snk button{border:2px solid #ffffff24;background:#ffffff10;color:var(--tx);border-radius:20px;padding:6px 14px;font:700 15px system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;cursor:pointer;white-space:nowrap}\n.snk button.on{background:#ffd23f;color:#22223b;border-color:#ffd23f}\n.snk .kz{margin-left:auto;border-color:var(--ac2);color:var(--ac2)}\n:root[data-theme=\"light\"] .snk button{border-color:#14162e2a;background:#14162e0a}:root[data-theme=\"light\"] .snk button.on{background:#ffd23f}\n.snp{flex:1;min-height:0;position:relative;overflow:hidden;color:#22223b;border:3px solid #22223b;border-radius:22px;padding:18px 26px;display:flex;flex-direction:column;gap:12px;background:#fff9ea;background-image:radial-gradient(#22223b1a 1.6px,transparent 1.7px);background-size:22px 22px;animation:up .3s both}\n.snp:before,.snp:after{content:\"\";position:absolute;border-radius:50%}\n.snp:before{width:200px;height:200px;right:-70px;top:-70px;background:#ffe7a0}.snp:after{width:190px;height:190px;left:-90px;bottom:-100px;background:#c9f0e3}\n.snp>*{position:relative;z-index:1}\n.snp h2,.sne{font-family:\"Baloo 2\",\"Trebuchet MS\",\"Segoe UI\",sans-serif;font-weight:800}\n.sne{display:inline-block;font-size:14px;letter-spacing:1px;color:#fff;background:#d6336c;border:2.5px solid #22223b;border-radius:20px;padding:2px 12px 0;box-shadow:2px 2px 0 #22223b;transform:rotate(-2deg)}\n.sne.r1{background:#6c5ce7}.sne.r2{background:#0b7f74}\n.snp h2{font-size:38px;line-height:1.1;margin:6px 0 0}.snp h2 span{background:linear-gradient(transparent 58%,#ffe27a 58%);padding:0 6px}.snp h2 span.y2{background:linear-gradient(transparent 58%,#a6ead9 58%)}\n.sng{flex:1;min-height:0;display:grid;grid-template-columns:1.12fr 1fr;gap:24px}\n.sng.ters{grid-template-columns:1fr 1.12fr}.sng.ters .snr{order:2}\n.snr{border:3px solid #22223b;border-radius:18px;box-shadow:4px 4px 0 #22223b;padding:10px;min-height:0;display:flex;align-items:center;justify-content:center}\n.snr svg{width:100%;height:100%;display:block}\n.p1{background:#ffe3ec}.p2{background:#dcf5ee}.p3{background:#ebe7ff}.p4{background:#fff0d6}.p5{background:#e2eeff}\n.sny{display:flex;flex-direction:column;justify-content:center;gap:18px;min-height:0;padding-bottom:5px}\n.snt{background:#fff;border:3px solid #22223b;border-left:12px solid #ff5c8a;border-radius:16px;box-shadow:4px 4px 0 #22223b;padding:13px 17px;font-size:24px;line-height:1.42;font-weight:500}\n.snm{display:flex;align-items:center;gap:16px}.snm svg{flex:none;display:block}\n.snb{position:relative;flex:1;background:#fff;border:3px solid #22223b;border-radius:16px;box-shadow:3px 3px 0 #22223b;padding:10px 15px;font-size:20px;line-height:1.38;font-weight:600}\n.snb:before{content:\"\";position:absolute;left:-10px;top:50%;margin-top:-8px;width:13px;height:13px;background:#fff;border-left:3px solid #22223b;border-bottom:3px solid #22223b;transform:rotate(45deg)}\n.snb i{font-style:normal;font-weight:800;color:#b85c00}\n.snp.kap{align-items:center;justify-content:center;text-align:center;gap:20px}\n.kap h2{font-size:58px}.kap .snm{max-width:880px;text-align:left}.kap .snb{font-size:27px;font-weight:700;padding:16px 22px}\n.sna{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:980px}\n.sna button{color:#22223b;font:800 17px system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;border:2.5px solid #22223b;border-radius:20px;padding:5px 14px 5px 6px;box-shadow:2px 2px 0 #22223b;cursor:pointer;display:inline-flex;align-items:center;gap:7px}\n.sna b{display:inline-grid;place-items:center;width:25px;height:25px;border-radius:50%;background:#fff;border:2px solid #22223b;font-size:13px}\n.port .snu{flex:none}.port .snk{gap:6px}.port .snk button{font-size:13px;padding:7px 11px}.port .snk .kz{margin-left:0}\n.port .snp{flex:none;padding:14px 13px 18px;overflow:hidden}.port .snp h2{font-size:27px}.port .kap h2{font-size:34px}\n.port .sng,.port .sng.ters{grid-template-columns:1fr;gap:15px}.port .sng.ters .snr{order:0}.port .snr svg{height:auto}\n.port .snt{font-size:18.5px}.port .snb{font-size:16.5px}.port .kap .snb{font-size:19px}.port .snm{gap:14px}.port .snm svg{width:58px;height:58px}.port .sna button{font-size:14.5px}\n";
var PASTEL=["p1","p2","p3","p4","p5"];
/* Slaytların düz listesi: her konu bir merak sorusuyla açılır */
function liste(V){var l=[];V.forEach(function(k,ki){l.push({ki:ki,kapak:1});k.sunu.forEach(function(s,i){l.push({ki:ki,i:i,s:s})})});return l}
/* ctx: {veri, i: slayt sırası, oc, ocn, git(i), kisa()} */
function goster(Z,ctx){
 if(!document.getElementById("sunucss")){var st=document.createElement("style");st.id="sunucss";st.textContent=CSS;document.head.appendChild(st)}
 var V=ctx.veri,L=liste(V),x=L[ctx.i],K=V[x.ki],ic;
 var ilk=function(ki){for(var i=0;i<L.length;i++)if(L[i].ki===ki)return i;return 0};
 var ust='<div class="snk">'+V.map(function(k,ki){return '<button data-g="'+ilk(ki)+'" class="'+(ki===x.ki?"on":"")+'">'+(ki+1)+'. '+k.ad+'</button>'}).join("")+'<button class="kz">⚡ Kısa Özet</button></div>';
 if(x.kapak){
  ic='<div class="snp kap"><div><span class="sne">KONU '+(x.ki+1)+'</span><h2><span class="y2">'+K.ad+'</span></h2></div>'+
   '<div class="snm">'+maskot(120,"cok")+'<div class="snb"><i>Merak et:</i> '+K.merak+'</div></div>'+
   '<div class="sna">'+K.sunu.map(function(s,i){return '<button class="'+PASTEL[i%5]+'" data-g="'+(ctx.i+1+i)+'"><b>'+(i+1)+'</b>'+s.b+'</button>'}).join("")+'</div></div>';
 }else{
  var s=x.s,n=x.i;
  ic='<div class="snp"><div><span class="sne r'+(n%3)+'">'+ctx.oc[s.o]+' · '+ctx.ocn[s.o]+'</span><h2><span class="'+(n%2?"y2":"")+'">'+s.b+'</span></h2></div>'+
   '<div class="sng'+(n%2?" ters":"")+'"><div class="snr '+PASTEL[(n+4)%5]+'">'+SAHNE_CIZ(s.g)+'</div>'+
   '<div class="sny"><div class="snt">'+s.m+'</div><div class="snm">'+maskot(84)+'<div class="snb"><i>Örnek:</i> '+s.o2+'</div></div></div></div></div>';
 }
 Z.innerHTML='<div class="snu">'+ust+ic+'</div>';
 [].forEach.call(Z.querySelectorAll("[data-g]"),function(b){b.onclick=function(){ctx.git(+b.getAttribute("data-g"))}});
 Z.querySelector(".kz").onclick=ctx.kisa;
}
window.SUNU={ciz:goster,sayi:function(V){return liste(V).length},ilkMi:function(V,i){return !!liste(V)[i].kapak}};
})();
