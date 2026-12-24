// Ytan på allt som står fritt: ljuskant uppe till vänster, sval skugga nere till höger och ådring i trä. Läggs på före konturen,
// så att varje möbel, ikon, hus och figur får samma ljus. Bara hela toner, inga övergångar.
const { mix, hash } = window.ARK;
export const LJUS = 0xfff8dc, SKUGGA = 0x3a1e3c;
export function slipa(P, { tra = null, styrka = 1 } = {}){ const { w, h, d } = P, s = d.slice(), at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? -1 : s[y * w + x];
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){ const c = s[y * w + x]; if(c < 0) continue; let m = c; const u = at(x, y - 1) < 0, n = at(x, y + 1) < 0, v = at(x - 1, y) < 0, e = at(x + 1, y) < 0;
    if(tra){ const i = tra.indexOf(c); if(i === 0 || i === 1){ if(hash(x >> 3, y, 31) > .8) m = mix(c, tra[i + 1], .42); else if(hash((x + 3) >> 2, y, 17) < .09) m = mix(c, i ? tra[0] : LJUS, .4); } }
    if(u && !n) m = mix(m, LJUS, .36 * styrka); else if(n && !u) m = mix(m, SKUGGA, .3 * styrka); else if(!u && !n && at(x, y + 2) < 0) m = mix(m, SKUGGA, .13 * styrka);
    if(v && !e) m = mix(m, LJUS, .2 * styrka); else if(e && !v) m = mix(m, SKUGGA, .22 * styrka); else if(!v && !e && at(x + 2, y) < 0) m = mix(m, SKUGGA, .1 * styrka);
    d[y * w + x] = m; } }
// mjukt brus, för gräs, puts och damm
export const mjuk = (x, y, r, k) => { const X = Math.floor(x / r), Y = Math.floor(y / r), u = x / r - X, v = y / r - Y, a = hash(X, Y, k), b = hash(X + 1, Y, k), c = hash(X, Y + 1, k), d = hash(X + 1, Y + 1, k), p = u * u * (3 - 2 * u), q = v * v * (3 - 2 * v); return a + (b - a) * p + (c - a) * q + (a - b - c + d) * p * q; };
// en färgramp som stått i sol och regn i trettio år
export const blek = (F) => F.map((c) => mix(mix(c, 0x9a8e80, .5), 0x4a3c44, .14));
// trä i plankor: egen ton per planka, långa ådror, kvistar, spik och ljus överkant. F = [ljus, bas, skugga, fog]
export function plankor(P, x0, y0, w, h, F, { b = 9, l = 62, s = 1, spik = true } = {}){ for(let y = 0; y < h; y++){ const r = Math.floor(y / b), yy = y % b; for(let x = 0; x < w; x++){ const q = x + r * 37, n = Math.floor(q / l), fog = q % l, t = hash(r, n, s); let c = t > .72 ? F[0] : t > .4 ? mix(F[0], F[1], .6) : t > .16 ? F[1] : mix(F[1], F[2], .45);
  const vag = Math.round(Math.sin((q + r * 9) / 13 + n) * 1.2), kx = 14 + Math.floor(hash(r, n, s + 5) * (l - 28)), ky = b >> 1, dk = hash(r, n, s + 6) > .6 && b > 6 ? Math.hypot((fog - kx) / 1.7, yy - ky) : 9;
  if(yy === b - 1 || fog === 0) c = F[3]; else { if((yy + vag + b) % 4 === 2 && hash(q >> 4, r * 7 + yy, s + 2) > .5) c = mix(c, F[2], .5); if(dk < 1.1) c = F[3]; else if(dk < 2.3) c = mix(c, F[2], .8); if(yy === 0) c = mix(c, LJUS, .3); else if(yy === b - 2) c = mix(c, F[2], .4); if(fog === 1) c = mix(c, LJUS, .2); if(spik && (fog === 3 || fog === l - 3) && (yy === 2 || yy === b - 3)) c = mix(F[3], 0x2a1c1e, .25); } P.px(x0 + x, y0 + y, c); } } }
