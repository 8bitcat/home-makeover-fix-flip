// Menyernas byggstenar: knappar, skrivplattan (alla rutor), kön, beskeden och belöningarna som flyger till sin räknare.
import { L, LANG } from './i18n.js';
import { ikon, url } from './ikon.js';
import { ljud } from './ljud.js';
export const $ = (s, r = document) => r.querySelector(s);
export function el(t, k, ...b){ const e = document.createElement(t); if(k) e.className = k; for(const x of b.flat(9)) if(x != null && x !== false && x !== '') e.append(x); return e; }
export function img(c, k, z = 2){ const i = new Image(); i.src = url(c, k); i.width = c.width * z; i.height = c.height * z; i.alt = ''; i.draggable = false; return i; }
export const ik = (k) => img(ikon(k), 'ik' + k);
const TUSEN = { en: ',', ms: ',', de: '.', es: '.', it: '.', pt: '.', nl: '.', da: '.', tr: '.', id: '.' }[LANG] || '\u00a0', KOMMA = LANG === 'en' || LANG === 'ms' ? '.' : ',';
export const F = (n) => { n = Math.floor(n || 0); if(n < 1e5) return String(n).replace(/\B(?=(\d{3})+$)/g, TUSEN); for(const [g, s] of [[1e9, 'B'], [1e6, 'M'], [1e3, 'k']]) if(n >= g){ const v = n / g; return (v < 100 ? String(Math.floor(v * 10) / 10).replace('.', KOMMA) : Math.floor(v)) + s; } };
export const tid = (s) => { s = Math.max(0, Math.ceil(s)); return s < 60 ? s + '\u00a0s' : s < 3600 ? Math.ceil(s / 60) + '\u00a0min' : Math.floor(s / 3600) + '\u00a0h' + (s % 3600 >= 60 ? '\u00a0' + Math.floor(s % 3600 / 60) + '\u00a0min' : ''); };
// ord som ska få plats på en rad (eller i sin ruta): texten krymper två punkter i taget
export const passa = (l) => requestAnimationFrame(() => { for(const e of l) for(let z = 18; z >= 12 && e.scrollWidth > e.clientWidth + 1; z -= 2) e.style.fontSize = z + 'px'; });
export const stapel = (a, b, k = '') => { const i = el('i'), s = el('span', 'stapel ' + k, i); i.style.width = Math.max(0, Math.min(100, a / b * 100)) + '%'; return s; };
export const pris = (n) => el('span', 'pr', ik('mynt'), F(n));
export function kn(text, f, o = {}){ const b = el('button', 'kn ' + (o.k || ''), o.ik && ik(o.ik), el('span', '', text)); b.type = 'button'; if(o.id) b.dataset.id = o.id; b.addEventListener('click', (e) => { e.stopPropagation(); ljud(o.ljud || 'klick'); f(b, e); }); return b; }
export const ikn = (k, namn, f, o = {}) => kn(namn, f, { ...o, ik: k, k: 'ikn ' + (o.k || 'tra') });
// ---------- rutorna: en i taget, resten väntar i kön (K9) ----------
let nu = null, spr = () => false; const KO = [], efter = [];
export const oppen = () => nu; export const sparr = (f) => { spr = f; }; export const narStangd = (f) => efter.push(f);
export function ko(f, forst){ if(forst) KO.unshift(f); else KO.push(f); setTimeout(nasta, 60); }
export function nasta(){ if(nu || spr() || !KO.length) return; const f = KO.shift(); if(f() === false) setTimeout(nasta, 400); } export const koTom = () => !KO.length;
export function stang(snabbt){ if(!nu) return; const x = nu; nu = null; if(snabbt) x.s.remove(); else { x.s.classList.add('ut'); ljud('stang'); setTimeout(() => x.s.remove(), 170); } x.o.stangd?.(); if(!snabbt) for(const f of efter) f(x.id); setTimeout(nasta, 260); }
// ruta(id, titel, fyll, { ikon, kryss, fot, stangd, k }) · fyll() ger innehållet och körs om av rita()
export function ruta(id, titel, fyll, o = {}){ stang(true); const kropp = el('div', 'kropp'), hu = titel && el('div', 'hu', o.ikon && ik(o.ikon), el('h2', '', titel)), fot = el('div', 'fot'), mer = el('div', 'merner'), r = el('section', 'ruta ' + (o.k || ''), hu, kropp, o.fot && fot, mer), s = el('div', 'sloja', r); r.dataset.ruta = id; if(o.kryss !== false) r.append(kn('', () => stang(), { ik: 'kryss', k: 'rod stang', id: 'stang' })); $('.stang', r)?.setAttribute('aria-label', L(['Close', 'Stäng'])); s.addEventListener('click', (e) => { if(e.target === s && o.kryss !== false) stang(); });
  const kolla = () => { const m = kropp.scrollHeight > kropp.scrollTop + kropp.clientHeight + 12; r.classList.toggle('harmer', m); mer.classList.toggle('pa', m); }; kropp.addEventListener('scroll', kolla, { passive: true }); const x = nu = { id, s, r, kropp, o, rita(){ const y = kropp.scrollTop; kropp.replaceChildren(...[fyll(x)].flat(9).filter(Boolean)); if(o.fot) fot.replaceChildren(...[o.fot(x)].flat(9).filter(Boolean)); kropp.scrollTop = y; kolla(); requestAnimationFrame(kolla); } }; $('#ytor').append(s); tystna(); x.rita(); ljud('oppna'); return x; }
export const rita = () => nu?.rita();
// ---------- beskeden ----------
let bt = 0, bko = []; export function besked(text, k = 'info'){ if(document.body.classList.contains('guide') && k === 'ok') return; if(bko.length > 1) return; bko.push([text, k]); if(bko.length === 1) visaBesked(); }
function visaBesked(){ const b = bko[0]; if(!b) return; const e = $('#besked'); e.replaceChildren(ik(b[1]), el('span', '', b[0])); e.classList.add('pa'); clearTimeout(bt); bt = setTimeout(() => { e.classList.remove('pa'); setTimeout(() => { bko.shift(); visaBesked(); }, 180); }, 1500 + b[0].length * 28); }
export const tystna = () => { bko = []; $('#besked').classList.remove('pa'); };
// ---------- belöningar flyger i en båge till räknaren och räknaren studsar ----------
export function flyg(k, x, y, n, mal, klar){ const m = $(mal); if(!m) return klar?.(); const b = m.getBoundingClientRect(), mx = b.left + 22, my = b.top + b.height / 2; for(let i = 0; i < n; i++){ const e = ik(k), dx = (Math.random() - .5) * 60, dy = -30 - Math.random() * 50, t0 = performance.now() + i * 55, T = 520 + Math.random() * 120; $('#flygyta').append(e); e.style.opacity = 0; const steg = (t) => { const u = (t - t0) / T; if(u < 0) return requestAnimationFrame(steg); if(u >= 1){ e.remove(); studs(mal); if(i % 2 === 0) ljud('mynt'); if(i === n - 1) klar?.(); return; } e.style.opacity = 1; const v = u * u * (3 - 2 * u), q = Math.sin(u * Math.PI); e.style.transform = `translate(${Math.round((x + (mx - x) * v + dx * q - 18) / 2) * 2}px,${Math.round((y + (my - y) * v + dy * q - 18) / 2) * 2}px)`; requestAnimationFrame(steg); }; requestAnimationFrame(steg); } }
export function studs(s){ const e = typeof s === 'string' ? $(s) : s; if(!e) return; e.classList.remove('studs', 'stu'); void e.offsetWidth; e.classList.add('stu'); }
export function tal(text, x, y){ const e = el('div', 'tal', text); e.style.left = Math.max(8, Math.min(innerWidth - 80, x - 20)) + 'px'; e.style.top = y + 'px'; $('#flygyta').append(e); setTimeout(() => e.remove(), 900); }
export function konfetti(n = 40, y0 = innerHeight * .3){ const F = ['#f6d050', '#e8604c', '#78b848', '#5a90dc', '#f08cac', '#fff8ec']; for(let i = 0; i < n; i++){ const e = el('div', 'konf'); e.style.background = F[i % 6]; $('#flygyta').append(e); let x = innerWidth / 2, y = y0, vx = (Math.random() - .5) * 700, vy = -200 - Math.random() * 420, l = 1.5, s = performance.now(); const f = (t) => { const d = Math.min(.05, (t - s) / 1000); s = t; l -= d; vy += 900 * d; vx *= .985; x += vx * d; y += vy * d; if(l <= 0 || y > innerHeight) return e.remove(); e.style.transform = `translate(${Math.round(x / 2) * 2}px,${Math.round(y / 2) * 2}px)`; requestAnimationFrame(f); }; requestAnimationFrame(f); } }
