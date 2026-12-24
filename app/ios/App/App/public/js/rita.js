// Rummet: väggar, golv, tapeter, fönster, skräp, spindelnät och skador. Allt ritas i kod i Drömgårdens stil och sparas som färdiga bilder.
// Ett rum är 176×200 bildpunkter: väggen är de översta 92 raderna och golvet resten.
const { Pix, PAL, mix, hash, bayer } = window.ARK;
export const RB = 176, RH = 200, VH = 92;
const klara = new Map();
export const bild = (k, w, h, f, kontur) => { let c = klara.get(k); if(!c){ const P = Pix(w, h); f(P); if(kontur) P.kontur(); c = P.canvas(); klara.set(k, c); } return c; };
const VIT = PAL.vitt, TRA = PAL.tra;
// ---------- väggen ----------
const list = (P, F) => { P.rect(0, VH - 7, RB, 7, F[1]); P.rect(0, VH - 7, RB, 1, F[0]); P.rect(0, VH - 3, RB, 1, F[2]); P.rect(0, VH - 1, RB, 1, F[3] ?? F[2]); };
const GAMLA = [[0xd8c08c, 0xc4a870, 0xa88c58], [0xb8c09c, 0xa0ac84, 0x848f68], [0xd0a894, 0xb88c7a, 0x9a705f], [0xa8b4bc, 0x90a0a8, 0x74848e]];
const TAP = [
  (P, x, y) => { const k = x % 16; return k < 8 ? (k === 0 ? 0xfff4c0 : 0xfde8a0) : k === 8 ? 0xf0cc70 : 0xf8da84; },
  (P, x, y) => { const rx = Math.floor(x / 18), X = x % 18 - 9, Y = (y + (rx % 2) * 11) % 22 - 11; const d = Math.abs(X) + Math.abs(Y) * .55; if(X === 0 && Math.abs(Y) < 8) return 0x5a9450; if(d < 5 && Math.abs(Y) < 7) return X < 0 ? 0x9ccc7c : 0x7cb464; return 0xe4efc4; },
  (P, x, y) => { const rx = Math.floor(x / 22), X = Math.abs(x % 22 - 11), Y = Math.abs((y + (rx % 2) * 11) % 22 - 11); if(X + Y < 3 || (X === 0 && Y < 5) || (Y === 0 && X < 5)) return 0xfff0a0; if(hash(x, y, 5) > .994) return 0xc8dcff; return 0x86a4dc; },
  (P, x, y) => { const rx = Math.floor(x / 22), X = Math.abs(x % 22 - 11), Y = Math.abs((y + (rx % 2) * 14) % 28 - 14), d = X * 1.25 + Y; if(d > 10 && d < 12) return 0xe8b8d0; if(d < 3) return 0xf6d890; if(d > 5 && d < 7 && X > 1) return 0xd898b8; return 0xc07c9c; },
  (P, x, y) => { const Y = (y + Math.round(Math.sin(x / 22 * Math.PI * 2) * 3)) % 15; return Y === 0 ? 0xf4fcff : Y === 1 ? 0x8cd0e4 : Y < 6 ? 0xb4e2ee : Y === 6 ? 0x8cd0e4 : 0xcdeef4; },
  (P, x, y) => { const rx = Math.floor((x + y * .4) / 17), Y = (y + rx * 13) % 34, X = Math.floor((x + y * .4) % 17), c = [0xf09078, 0x6cbcb0, 0xf2c45c, 0xa088cc][(rx + Math.floor((y + rx * 13) / 34)) % 4]; if(Y > 5 && Y < 26 && X > 3 && X < 11) return (Y < 8 || Y > 23) && hash(x, y) > .5 ? 0xf8ecd8 : X === 4 ? mix(c, 0xffffff, .35) : X === 10 ? mix(c, 0x2a1c1e, .14) : c; return 0xf8ecd8; },
];
export const tapetSwatch = (i) => bild('ts' + i, 40, 30, (P) => { for(let y = 0; y < 30; y++) for(let x = 0; x < 40; x++) P.px(x, y, TAP[i](P, x + 2, y + 3)); });
export function vagg(k){ return bild('v' + k, RB, VH, (P) => {
  if(typeof k === 'number'){ for(let y = 0; y < VH; y++) for(let x = 0; x < RB; x++){ let c = TAP[k](P, x, y); if(y < 3) c = mix(c, 0x2a1c1e, .16); P.px(x, y, c); } list(P, [0xffffff, 0xf8f0e0, 0xdccdb4, 0xa8967c]); return; }
  const puts = k === 'puts', F = puts ? [0xeadcc0, 0xdccba8, 0xc4b08a] : GAMLA[+k[1]];
  for(let y = 0; y < VH; y++) for(let x = 0; x < RB; x++){ let c = F[1]; if(puts){ if(hash(x >> 2, y >> 1, 3) > .86) c = F[0]; if(hash(x >> 1, y, 9) > .97) c = F[2]; } else { const g = +k[1]; if(g === 0) c = x % 12 < 2 ? F[2] : F[1]; else if(g === 1){ const X = x % 14 - 7, Y = (y + (Math.floor(x / 14) % 2) * 7) % 14 - 7; c = X * X + Y * Y < 8 ? F[0] : F[1]; } else if(g === 2) c = (x + y) % 16 < 2 || (x - y + 1600) % 16 < 2 ? F[2] : F[1]; else c = y % 12 < 2 ? F[0] : F[1]; } if(y < 3) c = mix(c, 0x2a1c1e, .22); P.px(x, y, c); }
  if(!puts) for(const [x, y, a, b] of [[26, 20, 12, 7], [150, 40, 15, 10], [98, 74, 18, 7], [56, 58, 9, 5]]){ P.ellips(x, y, a, b, mix(F[2], 0x7a5a3a, .3), .45); P.ellips(x + 2, y + 1, a - 4, b - 3, mix(F[2], 0x7a5a3a, .3), .4); }
  list(P, puts ? [0xd8b888, 0xc09a68, 0x9c7648, 0x74522e] : [0xb89468, 0x9c7850, 0x7c5c3a, 0x5a4028]);
}); }
// ---------- golvet ----------
function plankor(P, w, h, F, o = {}){ const b = o.b || 9; for(let y = 0; y < h; y++){ const r = Math.floor(y / b), yy = y % b; for(let x = 0; x < w; x++){ const fog = (x + r * 37) % (o.l || 62), n = hash(r, Math.floor((x + r * 37) / (o.l || 62)), o.s || 1); let c = n > .66 ? F[0] : n > .33 ? F[1] : mix(F[1], F[2], .35); if(yy === b - 1) c = F[3]; else if(yy === 0) c = mix(c, 0xffffff, .16); else if(fog === 0) c = F[3]; else if(hash((x + r * 5) >> 3, y, 7) > .93) c = F[2]; P.px(x, y, c); } } }
const GOLVF = [
  (P, w, h) => plankor(P, w, h, [0xfbeac4, 0xf2dcae, 0xe0c48c, 0xc4a46c]),
  (P, w, h) => plankor(P, w, h, [0xdca468, 0xc98e52, 0xac7440, 0x86542e], { s: 4 }),
  (P, w, h) => { for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const a = (Math.floor(x / 14) + Math.floor(y / 11)) % 2, X = x % 14, Y = y % 11, F = a ? [0xfffaf0, 0xf0e6d4, 0xd4c6b0] : [0xe89c84, 0xd47c68, 0xb05c50]; P.px(x, y, X === 13 || Y === 10 ? 0xb8a488 : X === 0 || Y === 0 ? F[0] : X > 10 && Y > 7 ? F[2] : F[1]); } },
  (P, w, h) => { for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const r = Math.floor(x / 14), X = x % 14, up = r % 2, Y = y + (up ? X : 13 - X), n = hash(r, Math.floor(Y / 8), 2), F = [0xb87848, 0xa0643a, 0x86502e]; P.px(x, y, X === 13 ? 0x64381e : Y % 8 === 0 ? 0x6e4022 : Y % 8 === 1 ? 0xcc8c58 : F[Math.floor(n * 3)]); } },
];
export const golvSwatch = (i) => bild('gs' + i, 40, 30, (P) => GOLVF[i](P, 40, 30));
export function golv(k){ return bild('g' + k, RB, RH - VH, (P) => { const h = RH - VH; if(typeof k === 'number') GOLVF[k](P, RB, h); else { plankor(P, RB, h, [0xa89078, 0x967e68, 0x7e6856, 0x5c4a3e], { s: 8 }); for(const [x, y, a, b] of [[34, 30, 16, 6], [128, 60, 20, 8], [84, 90, 15, 5]]) P.ellips(x, y, a, b, 0x6c5848, .4); for(const [x, y] of [[20, 62], [146, 20], [70, 48], [110, 98]]){ P.linje(x, y, x + 9, y + 2, 0x4c3c32); P.linje(x + 9, y + 2, x + 15, y, 0x4c3c32); } }
  for(let x = 0; x < RB; x++) for(let y = 0; y < 5; y++) P.px(x, y, mix(P.get(x, y), 0x2a1c1e, y < 2 ? .3 : .14)); }); }
// ramen runt rummet: avsågade väggar uppifrån
export const RAM = 7;
export const ram = () => bild('ram', RB + RAM * 2, RH + RAM * 2, (P) => { const F = [0xfff4dc, 0xf0dcb8, 0xd0b48c, 0x9c7c58], w = RB + RAM * 2, h = RH + RAM * 2; P.rect(0, 0, w, h, F[1]); P.ram(0, 0, w, h, 0x5a3c30); P.rect(1, 1, w - 2, 1, F[0]); P.rect(1, 1, 1, h - 2, F[0]); P.rect(1, h - 2, w - 2, 1, F[3]); P.rect(w - 2, 1, 1, h - 2, F[3]); P.ram(RAM - 1, RAM - 1, RB + 2, RH + 2, 0x5a3c30); for(let i = 12; i < w - 8; i += 15){ P.rect(i, 3, 1, 2, F[2]); P.rect(i + 4, h - 5, 1, 2, F[2]); } for(let i = 14; i < h - 8; i += 13){ P.rect(3, i, 2, 1, F[2]); P.rect(w - 5, i + 4, 2, 1, F[2]); }
  P.rect(RAM + 74, h - RAM - 1, 30, RAM, TRA[1]); P.rect(RAM + 74, h - RAM - 1, 30, 1, TRA[0]); P.rect(RAM + 74, h - 2, 30, 1, TRA[3]); P.rect(RAM + 73, h - RAM - 1, 1, RAM, 0x5a3c30); P.rect(RAM + 104, h - RAM - 1, 1, RAM, 0x5a3c30); });
// ---------- fönstret, med havet utanför ----------
export const FON = { x: 92, y: 14, w: 34, h: 42 };
export const fonster = (hel, ny) => bild(`f${hel ? 1 : 0}${ny ? 1 : 0}`, 38, 46, (P) => { const F = ny ? [0xffffff, 0xf8f0e0, 0xd8c8ac, 0xa8947a] : [0xc8a880, 0xac8a64, 0x886a4a, 0x644c34]; P.rect(2, 1, 34, 42, F[1]); P.rect(5, 4, 28, 34, 0xa8e4f0); for(let y = 4; y < 38; y++) for(let x = 5; x < 33; x++) if(y > 25) P.px(x, y, y === 26 ? 0xe4f8ff : (x + y * 3) % 11 < 3 ? 0x8cd4ec : 0x5cb4dc); P.ellips(26, 11, 3, 3, 0xfff0a0); P.ellips(12, 13, 4, 2, 0xffffff); P.ellips(15, 12, 3, 2, 0xffffff); P.rect(15, 24, 4, 2, 0xc8503e); P.rect(16, 19, 1, 5, 0x7c4a2a); P.rect(17, 20, 3, 3, 0xffffff);
  if(!hel){ for(const l of [[8, 6, 17, 15], [17, 15, 12, 24], [17, 15, 30, 9], [17, 15, 28, 30], [17, 15, 20, 36]]) P.linje(...l, 0xf4fcff); for(let y = 0; y < 13; y++) for(let x = 0; x < 11 - Math.abs(y - 5); x++) P.px(17 + x, 13 + y, 0x3c3440); }
  P.rect(18, 4, 2, 34, F[1]); P.rect(18, 4, 1, 34, F[0]); P.rect(5, 20, 28, 2, F[1]); P.rect(5, 20, 28, 1, F[0]); P.ram(4, 3, 30, 36, F[2]); P.rect(2, 1, 34, 1, F[0]); P.rect(2, 1, 1, 42, F[0]); P.rect(35, 2, 1, 41, F[2]); P.rect(0, 40, 38, 4, F[1]); P.rect(0, 40, 38, 1, F[0]); P.rect(0, 43, 38, 1, F[3]); if(!hel) { P.linje(3, 34, 34, 12, 0xb8865a); P.linje(3, 35, 34, 13, 0xb8865a); P.linje(3, 36, 34, 14, 0x8a603c); } else if(ny){ for(const x of [2, 28]) for(let y = 2; y < 24; y++){ const b = 8 - Math.floor(y / 5); for(let i = 0; i < b; i++) P.px(x + (x > 9 ? 7 - i : i), y, i % 3 === 2 ? 0xe8c8c0 : 0xfff0e8); } } }, true);
// ---------- skräpet: åtta sorter ----------
const SK = [
  (P) => { P.rect(3, 6, 18, 12, 0xc99c62); P.rect(3, 6, 18, 1, 0xe8c48c); P.rect(19, 7, 2, 11, 0xa47844); P.rect(10, 6, 4, 12, 0xe8dcb8); for(let i = 0; i < 6; i++){ P.rect(1 + i, 5 - (i >> 1), 2, 3, 0xdcb47c); P.rect(18 - i + 3, 4 - (i >> 1), 2, 3, 0xb8905c); } P.rect(5, 13, 3, 3, 0xa03a32); },
  (P) => { P.ellips(11, 14, 9, 6, 0x5c6470); P.ellips(9, 12, 6, 4, 0x7c8692); P.ellips(13, 16, 6, 3, 0x444c58); P.rect(9, 4, 5, 5, 0x5c6470); P.rect(8, 7, 7, 1, 0xe8c050); P.rect(7, 3, 3, 3, 0x7c8692); P.rect(13, 3, 3, 3, 0x5c6470); },
  (P) => { P.rect(4, 7, 5, 11, 0x5a9a54); P.rect(4, 7, 1, 11, 0x8cc878); P.rect(5, 3, 3, 4, 0x4c8a46); P.rect(5, 11, 3, 4, 0xfff0d0); P.rect(11, 14, 10, 4, 0xb87c3c); P.rect(11, 14, 10, 1, 0xe0a860); P.rect(21, 15, 2, 2, 0x8c5a28); P.rect(14, 15, 3, 2, 0xfff0d0); },
  (P) => { P.rect(2, 8, 20, 9, 0xe8e0cc); P.rect(2, 8, 20, 1, 0xfffaf0); P.rect(4, 5, 16, 5, 0xf8f0dc); P.rect(4, 5, 16, 1, 0xffffff); for(const y of [7, 11, 13, 15]) P.rect(5, y, 10, 1, 0x9c9488); P.rect(16, 11, 4, 4, 0xa8a094); P.rect(2, 16, 20, 1, 0xb8ac94); },
  (P) => { P.linje(3, 17, 20, 7, 0x8c5c34); P.linje(3, 16, 20, 6, 0xc08850); P.linje(3, 15, 20, 5, 0xc08850); P.linje(5, 6, 19, 17, 0x744824); P.linje(5, 5, 19, 16, 0xa87040); P.linje(5, 4, 19, 15, 0xa87040); P.px(6, 6, 0xd0d0d0); P.px(18, 14, 0xd0d0d0); },
  (P) => { P.rect(5, 8, 13, 10, 0x5a90dc); P.rect(5, 8, 2, 10, 0x8cb8f4); P.rect(16, 8, 2, 10, 0x3d6cb8); P.rect(4, 6, 15, 3, 0xb0a898); P.rect(4, 6, 15, 1, 0xd8d0c0); P.rect(7, 9, 4, 6, 0xf6d050); P.rect(8, 15, 2, 2, 0xf6d050); P.linje(5, 6, 11, 2, 0x8a8278); P.linje(11, 2, 18, 6, 0x8a8278); },
  (P) => { P.ellips(11, 13, 8, 5, 0xa8503c); P.ellips(9, 11, 5, 3, 0xcc705c); P.rect(4, 14, 14, 3, 0x883c30); for(const [x, y] of [[6, 7], [10, 5], [15, 8]]) P.linje(x, y, x + 2, y + 4, 0xb8b0a0); P.rect(8, 11, 4, 1, 0xf0b8a0); },
  (P) => { P.rect(3, 8, 7, 9, 0xb89c78); P.rect(3, 8, 7, 1, 0xdcc4a0); P.rect(3, 15, 11, 3, 0x7c5a3c); P.ellips(13, 15, 2, 1, 0xb89c78); P.rect(9, 11, 4, 5, 0xb89c78); P.rect(4, 5, 6, 3, 0xe8604c); P.rect(4, 5, 6, 1, 0xff9a84); P.linje(9, 11, 13, 12, 0xfff0d0); },
];
export const skrap = (i) => bild('sk' + i, 24, 21, (P) => SK[i](P), true);
export const nat = (i) => bild('na' + i, 34, 30, (P) => { const X = (x) => i ? 33 - x : x, L = (a, b, c, d) => P.linje(X(a), b, X(c), d, 0xf8f4ec); L(0, 0, 30, 6); L(0, 0, 22, 18); L(0, 0, 8, 27); for(const t of [.35, .62, .9]){ L(31 * t, 6 * t, 22 * t, 17 * t); L(22 * t, 17 * t, 8 * t, 26 * t); L(31 * t, 6 * t, 33 * t, 0); L(8 * t, 26 * t, 0, 28 * t); } P.ellips(X(15), 13, 2, 2, 0x4a3c44); P.px(X(14), 12, 0xffffff); P.px(X(16), 12, 0xffffff); for(const d of [-4, 4]) for(const e of [-2, 1]) P.linje(X(15), 13 + e, X(15 + d), 13 + e * 2, 0x4a3c44); });
// en lös tapetremsa: b bred, h hög, med uppvikt flik nederst
export const remsa = (g, b, h) => bild(`rm${g}.${b}.${h}`, b + 6, h + 10, (P) => { const v = GAMLA[g]; for(let y = 0; y < h; y++) for(let x = 0; x < b; x++){ const kant = Math.round(hash(x >> 1, 3, g) * 3); if(y > h - kant) continue; let c = v[0]; if(g === 0) c = x % 12 < 2 ? v[2] : v[0]; else if(g === 2) c = (x + y) % 16 < 2 ? v[2] : v[0]; else if(g === 3) c = y % 12 < 2 ? 0xc8d4d8 : v[0]; else if((x % 14 - 7) ** 2 + (y % 14 - 7) ** 2 < 8) c = 0xd8dcc0; if(x === 0) c = mix(c, 0xffffff, .35); if(x === b - 1) c = v[2]; P.px(x + 2, y, c); } for(let i = 0; i < 12; i++) for(let j = 0; j < 7 - Math.abs(i - 6) * .7; j++) P.px(b - 8 + i, h - 9 + i * .7 + j, j === 0 ? 0xffffff : 0xf0e4cc); }, true);
// ---------- skadorna: läge i rummet (mitten av märket) och bild ----------
export const SKPOS = { golv: [116, 158], spricka: [34, 36], fonster: [109, 36], ror: [150, 62], el: [70, 60], kakel: [150, 24], tapetskarv: [70, 26], slipa: [52, 164] };
const SKAD = {
  golv: [46, 20, (P) => { P.rect(2, 7, 42, 9, 0x3a2822); P.rect(4, 9, 38, 5, 0x241816); for(let i = 0; i < 30; i++){ const y = 13 - Math.round(i * .36); P.rect(3 + i, y - 5, 1, 7, 0xa88060); P.px(3 + i, y - 6, 0xd0a880); P.px(3 + i, y + 2, 0x6c4c34); } P.rect(5, 9, 2, 1, 0xd0d0d0); P.linje(30, 2, 34, 0, 0xd0a880); }],
  spricka: [40, 46, (P) => { let x = 8, y = 2; for(const [a, b] of [[14, 10], [11, 17], [20, 25], [18, 32], [28, 43]]){ P.linje(x, y, a, b, 0x6c4c3c); P.linje(x + 1, y, a + 1, b, 0x4a3028); x = a; y = b; } P.linje(20, 25, 32, 21, 0x6c4c3c); P.linje(11, 17, 3, 22, 0x6c4c3c); P.linje(18, 32, 9, 38, 0x6c4c3c); }],
  ror: [40, 44, (P) => { const G = [0xd8ecec, 0xa0b4b8, 0x708488]; P.rect(8, 0, 7, 24, G[1]); P.rect(8, 0, 2, 24, G[0]); P.rect(13, 0, 2, 24, G[2]); P.rect(8, 20, 24, 7, G[1]); P.rect(8, 20, 24, 2, G[0]); P.rect(8, 25, 24, 2, G[2]); P.rect(6, 16, 11, 4, 0xc87c48); P.rect(6, 16, 11, 1, 0xf0a870); for(const [x, y] of [[18, 30], [23, 35], [16, 37]]){ P.rect(x, y, 2, 4, 0x6cc4e4); P.px(x, y, 0xe0f8ff); } P.ellips(20, 42, 9, 1, 0x6cc4e4); }],
  el: [34, 32, (P) => { P.rect(9, 8, 16, 14, 0xf0e4cc); P.rect(9, 8, 16, 1, 0xffffff); P.rect(11, 11, 12, 9, 0x4a3c40); for(const [a, b, c, d] of [[14, 16, 6, 27], [17, 16, 17, 30], [20, 16, 28, 26]]) P.linje(a, b, c, d, [0xe8604c, 0x5a90dc, 0xf6d050][(a - 14) / 3]); for(const [x, y] of [[4, 28], [18, 30], [29, 27]]){ P.px(x, y, 0xfff8c0); P.px(x + 1, y - 1, 0xffffff); P.px(x - 1, y - 1, 0xf6d050); } }],
  kakel: [38, 38, (P) => { for(let r = 0; r < 3; r++) for(let k = 0; k < 3; k++){ const x = 2 + k * 11, y = 2 + r * 11; if((r * 3 + k) % 4 === 1 || r + k === 4){ P.rect(x, y, 11, 11, 0xa89478); P.rect(x + 2, y + 3, 6, 1, 0x8a745a); P.rect(x + 1, y + 7, 7, 1, 0x8a745a); } else { P.rect(x, y, 10, 10, (r + k) % 2 ? 0x8cc4d4 : 0xf4f0e4); P.rect(x, y, 10, 1, 0xffffff); P.rect(x + 9, y, 1, 10, 0xb0a898); } } }],
  tapetskarv: [40, 46, (P) => { for(let y = 0; y < 42; y++) for(let x = 0; x < 34; x++){ const h = x > 16 ? 1 : 0, Y = (y + h * 7) % 14; let c = Y < 3 ? 0xc87c94 : 0xf0dcc8; if((x % 17 - 8) ** 2 + (Y - 8) ** 2 < 7) c = 0x8cb878; if(x === 16 || x === 17) c = 0x7a5a50; P.px(x + 3, y + 2, c); } }],
  slipa: [52, 24, (P) => { P.ellips(26, 12, 23, 10, 0xb89878); for(let i = 0; i < 46; i++){ const x = 5 + Math.floor(hash(i, 1) * 42), y = 4 + Math.floor(hash(i, 2) * 16); if(P.get(x, y) >= 0){ P.rect(x, y, 3, 1, i % 2 ? 0x7c5c44 : 0xdcc0a0); } } }],
};
export const skada = (t) => { const d = SKAD[t]; return d && bild('sd' + t, d[0], d[1], d[2], t !== 'spricka' && t !== 'slipa'); };
// ett litet märke där en lagad skada satt (målas över i nästa steg)
export const lagad = (t) => bild('lg' + (t === 'golv' || t === 'slipa' ? 'g' : 'v'), 44, 18, (P) => { if(t === 'golv' || t === 'slipa'){ P.rect(1, 5, 42, 8, 0xe0b078); P.rect(1, 5, 42, 1, 0xf8d4a0); P.rect(1, 12, 42, 1, 0xa47444); for(const x of [4, 38]) for(const y of [7, 10]) P.px(x, y, 0xffffff); } else { P.ellips(22, 9, 17, 6, 0xf4ead4); P.ellips(20, 8, 12, 4, 0xfff8ec); } });
// dammet: en ruta är 4×4 bildpunkter
export const DR = 4, DB = RB / DR, DH = RH / DR;
// lugna tussar på en slät hinna: ljusa ovansidor, en mörkare kant under, och hinnan släpper igenom rummet
const mjuk = (x, y, r, k) => { const X = Math.floor(x / r), Y = Math.floor(y / r), u = x / r - X, v = y / r - Y, a = hash(X, Y, k), b = hash(X + 1, Y, k), c = hash(X, Y + 1, k), d = hash(X + 1, Y + 1, k), p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return a + (b - a) * p + (c - a) * q + (a - b - c + d) * p * q; };
const tuss = (x, y) => mjuk(x, y * 1.6, 13, 21) * .7 + mjuk(x, y * 1.6, 5, 22) * .3;
export const dammPx = (x, y, v) => { const n = tuss(x, y), g = v >= 2 ? .5 : .6; if(n > g) return n > g + .1 ? 'rgba(222,208,182,.92)' : 'rgba(198,180,152,.9)'; if(tuss(x, y - 2) > g) return 'rgba(126,108,88,.75)'; return v >= 2 ? 'rgba(168,150,126,.66)' : 'rgba(176,158,132,.46)'; };
// ---------- hela rummet som en färdig bild (albumet, före och efter, prylen i kortet) ----------
export const PLATS = { stor: [51, 126], sida: [147, 126], vagg: [51, 0], fram: [96, 188] };
export function ritaRum(g, x, y, r, mobel, { fore = false } = {}){
  g.drawImage(ram(), x - RAM, y - RAM); const t = !fore && r.tapet != null ? r.tapet : fore ? 'g' + r.gt : 'puts', go = !fore && r.golv != null ? r.golv : 'gammal';
  g.drawImage(vagg(t), x, y); g.drawImage(golv(go), x, y + VH); g.drawImage(fonster(!fore, !fore), x + FON.x - 2, y + FON.y - 1);
  if(fore){ g.drawImage(nat(0), x, y); g.drawImage(nat(1), x + RB - 34, y); [[28, 130, 1], [66, 160, 0], [120, 140, 4], [146, 176, 6], [94, 184, 2], [40, 186, 3]].forEach(([a, b, i]) => g.drawImage(skrap(i), x + a - 12, y + b - 18)); g.drawImage(skada('spricka'), x + 18, y + 18); for(let j = 0; j < RH; j++) for(let i = 0; i < RB; i++){ g.fillStyle = dammPx(i, j, 1); g.fillRect(x + i, y + j, 1, 1); } return; }
  const m = r.mob, S = (p) => m[p] && stallBild(g, x, y, p, mobel(m[p][0], m[p][1]), m[p][0]), under = m.fram?.[0] === 'matta'; S('vagg'); if(under) S('fram'); S('stor'); S('sida'); if(!under) S('fram');
}
// var en möbel står: [x, y] för bildens övre vänstra hörn
export function plats(p, m, sak){ const [a, b] = PLATS[p]; if(p === 'vagg') return [a - (m.width >> 1), Math.max(4, 32 - (m.height >> 1))]; if(sak === 'matta') return [88 - (m.width >> 1), 146]; if(sak === 'tavla') return [a - (m.width >> 1), b - m.height]; return [Math.min(RB - m.width - 1, a - (m.width >> 1)), b - m.height]; }
export function skugga(g, x, y, m){ g.fillStyle = 'rgba(30,26,20,.24)'; const w = m.width - 8; g.fillRect(x + 4, y + m.height - 2, w, 2); g.fillRect(x + 7, y + m.height, w - 6, 1); }
export function stallBild(g, x, y, p, m, sak){ const [a, b] = plats(p, m, sak); if(p !== 'vagg' && sak !== 'matta') skugga(g, x + a, y + b, m); g.drawImage(m, x + a, y + b); }
// provark
export async function ark(q){ const { mobel } = await import('./mobler.js'), { RUMTYP } = await import('./data.js'); const c = document.createElement('canvas'); c.width = 960; c.height = 660; const g = c.getContext('2d'); g.fillStyle = '#e0c890'; g.fillRect(0, 0, 960, 660); const st = ['enkel', 'skandi', 'lantlig', 'retro', 'kust', 'botanisk', 'kunglig'], o = +(q.get('o') || 0);
  ritaRum(g, 10, 10, { gt: 1 }, mobel, { fore: true }); Object.entries(RUMTYP).forEach(([k, R], i) => { i++; const v = (a, n) => a[(o + n) % a.length]; ritaRum(g, 10 + (i % 5) * 190, 10 + Math.floor(i / 5) * 216, { tapet: (i + o) % 6, golv: (i + o) % 4, gt: 0, mob: { stor: [v(R.stor, 0), st[(i + o) % 7]], sida: [v(R.sida, 1), st[(i + o) % 7]], vagg: [v(R.vagg, 2), st[(i + o) % 7]], fram: [v(R.fram, 0), st[(i + o) % 7]] } }, mobel); });
  for(let i = 0; i < 8; i++) g.drawImage(skrap(i), 10 + i * 28, 440); let x = 240; for(const t of Object.keys(SKPOS)){ const s = skada(t); if(s){ g.drawImage(s, x, 440); x += s.width + 6; } } g.drawImage(remsa(0, 26, 60), 600, 440); g.drawImage(remsa(2, 26, 60), 640, 440); g.drawImage(fonster(false, false), 690, 440); g.drawImage(fonster(true, false), 740, 440); g.drawImage(nat(0), 800, 440); return c; }
