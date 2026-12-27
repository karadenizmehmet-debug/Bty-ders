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
var CSS=".snu{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}\n.snk{display:flex;gap:8px;align-items:center;flex:none;flex-wrap:wrap}\n.snk b{margin-right:7px}.snk button{border:0;background:var(--card);color:var(--mut);border-radius:12px;padding:9px 14px;font:600 15px system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;cursor:pointer;white-space:nowrap}\n.snk button.on{background:var(--card2);color:var(--tx)}\n.snk .kz{margin-left:auto;background:none;color:var(--ac2)}\n.snp{flex:1;min-height:0;position:relative;overflow:hidden;color:#22223b;border:3px solid #22223b;border-radius:22px;padding:18px 26px;display:flex;flex-direction:column;gap:12px;background:#fff9ea;background-image:radial-gradient(#22223b1a 1.6px,transparent 1.7px);background-size:22px 22px;animation:up .3s both}\n.snp:before,.snp:after{content:\"\";position:absolute;border-radius:50%}\n.snp:before{width:200px;height:200px;right:-70px;top:-70px;background:#ffe7a0}.snp:after{width:190px;height:190px;left:-90px;bottom:-100px;background:#c9f0e3}\n.snp>*{position:relative;z-index:1}\n.snp h2,.sne{font-family:\"Baloo 2\",\"Trebuchet MS\",\"Segoe UI\",sans-serif;font-weight:800}\n.sne{display:inline-block;font-size:14px;letter-spacing:1px;color:#fff;background:#d6336c;border:2.5px solid #22223b;border-radius:20px;padding:2px 12px 0;box-shadow:2px 2px 0 #22223b;transform:rotate(-2deg)}\n.sne.r1{background:#6c5ce7}.sne.r2{background:#0b7f74}\n.snp h2{font-size:38px;line-height:1.1;margin:6px 0 0}.snp h2 span{background:linear-gradient(transparent 58%,#ffe27a 58%);padding:0 6px}.snp h2 span.y2{background:linear-gradient(transparent 58%,#a6ead9 58%)}\n.sng{flex:1;min-height:0;display:grid;grid-template-columns:1.12fr 1fr;gap:24px}\n.sng.ters{grid-template-columns:1fr 1.12fr}.sng.ters .snr{order:2}\n.snr{border:3px solid #22223b;border-radius:18px;box-shadow:4px 4px 0 #22223b;padding:10px;min-height:0;display:flex;align-items:center;justify-content:center}\n.snr svg{width:100%;height:100%;display:block}\n.p1{background:#ffe3ec}.p2{background:#dcf5ee}.p3{background:#ebe7ff}.p4{background:#fff0d6}.p5{background:#e2eeff}\n.sny{display:flex;flex-direction:column;justify-content:center;gap:18px;min-height:0;padding-bottom:5px}\n.snt{background:#fff;border:3px solid #22223b;border-left:12px solid #ff5c8a;border-radius:16px;box-shadow:4px 4px 0 #22223b;padding:13px 17px;font-size:24px;line-height:1.42;font-weight:500}\n.snm{display:flex;align-items:center;gap:16px}.snm svg{flex:none;display:block}\n.snb{position:relative;flex:1;background:#fff;border:3px solid #22223b;border-radius:16px;box-shadow:3px 3px 0 #22223b;padding:10px 15px;font-size:20px;line-height:1.38;font-weight:600}\n.snb:before{content:\"\";position:absolute;left:-10px;top:50%;margin-top:-8px;width:13px;height:13px;background:#fff;border-left:3px solid #22223b;border-bottom:3px solid #22223b;transform:rotate(45deg)}\n.snb i{font-style:normal;font-weight:800;color:#b85c00}\n.snp.kap{align-items:center;justify-content:center;text-align:center;gap:20px}\n.kap h2{font-size:58px}.kap .snm{max-width:880px;text-align:left}.kap .snb{font-size:27px;font-weight:700;padding:16px 22px}\n.sna{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:980px}\n.sna button{color:#22223b;font:800 17px system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;border:2.5px solid #22223b;border-radius:20px;padding:5px 14px 5px 6px;box-shadow:2px 2px 0 #22223b;cursor:pointer;display:inline-flex;align-items:center;gap:7px}\n.sna b{display:inline-grid;place-items:center;width:25px;height:25px;border-radius:50%;background:#fff;border:2px solid #22223b;font-size:13px}\n.port .snu{flex:none}.port .snk{gap:6px}.port .snk{flex-wrap:nowrap}.port .snk button{font-size:15px;padding:0 13px;height:42px}.port .snk b{margin:0}.port .snk button:not(.on) span{display:none}.port .snk .on{min-width:0;overflow:hidden;text-overflow:ellipsis}.port .snk .on b{margin-right:7px}.port .snk .kz{padding:0 0 0 6px}\n.port .snp{flex:none;padding:14px 13px 18px;overflow:hidden}.port .snp h2{font-size:27px}.port .kap h2{font-size:34px}\n.port .sng,.port .sng.ters{grid-template-columns:1fr;gap:15px}.port .sng.ters .snr{order:0}.port .snr svg{height:auto}\n.port .snt{font-size:18.5px}.port .snb{font-size:16.5px}.port .kap .snb{font-size:19px}.port .snm{gap:14px}.port .snm svg{width:58px;height:58px}.port .sna button{font-size:14.5px}\n";
var PASTEL=["p1","p2","p3","p4","p5"];
/* Slaytların düz listesi: her konu bir merak sorusuyla açılır */
function liste(V){var l=[];V.forEach(function(k,ki){l.push({ki:ki,kapak:1});k.sunu.forEach(function(s,i){l.push({ki:ki,i:i,s:s})})});return l}
/* ctx: {veri, i: slayt sırası, oc, ocn, git(i), kisa()} */
function goster(Z,ctx){
 if(!document.getElementById("sunucss")){var st=document.createElement("style");st.id="sunucss";st.textContent=CSS;document.head.appendChild(st)}
 var V=ctx.veri,L=liste(V),x=L[ctx.i],K=V[x.ki],ic;
 var ilk=function(ki){for(var i=0;i<L.length;i++)if(L[i].ki===ki)return i;return 0};
 var ust='<div class="snk">'+V.map(function(k,ki){return '<button data-g="'+ilk(ki)+'" class="'+(ki===x.ki?"on":"")+'" title="'+k.ad+'"><b>'+(ki+1)+'</b><span>'+k.ad+'</span></button>'}).join("")+'<button class="kz">Kısa özet</button></div>';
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
