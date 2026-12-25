// Firman: husen man köper, rummen man rustar upp, köparna, buden, verktygen och ryktet. Ingen grafik och inget DOM här,
// så att balansagenten kan spela spelet i Node. Tiden kommer från Date.now() och slumpen från Math.random().
import * as B from './balans.js';
import { RUMTYP, KOPARE, SAKER, DROMMAR, FYNDEN, TAPETER, GOLV, HUSRUM, SKADETYP, ONSKEID, ARSTID, ARSSAK, MANADER, VECKOTEMA } from './data.js';
export const PLATSER = ['stor', 'sida', 'vagg', 'fram'];
let r = Math.random; const slump = (a) => a[Math.floor(r() * a.length)], blanda = (a) => { a = [...a]; for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// samma frö ger samma hus för alla spelare
const fro = (t) => { let a = 2166136261; for(const c of t) a = Math.imul(a ^ c.charCodeAt(0), 16777619); return () => { a = a + 0x6d2b79f5 | 0; let q = Math.imul(a ^ a >>> 15, 1 | a); q = q + Math.imul(q ^ q >>> 7, 61 | q) ^ q; return ((q ^ q >>> 14) >>> 0) / 4294967296; }; };
// var huset står på kartan
export const tomt = (h) => h.manad ? 'manad' : h.fynd != null ? 'fynd' : h.typ, vanligt = (h) => h.fynd == null && !h.manad;
export const nyttSpel = () => ({ v: 1, mynt: 0, tot: 0, rykte: 0, salda: 0, hus: null, salu: [], verktyg: { kvast: 0, sack: 0, skrapa: 0, hammare: 0, skylt: 0 }, stilar: ['enkel'], skatter: [], kopare: [], album: [],
  oppna: ['sjobod'], fixat: [], agt: {}, tx: [], dag: '', dagar: 0, svit: 0, frys: 1, gava: { n: 0, dag: '' }, fynd: null, hem: [], manader: {}, best: null, veckan: null, uppdrag: { dag: '', l: [] }, pass: 0, sist: 0, erb: 0, guide: 0, nr: 1, tips: {} });

export class Firma {
  constructor(sparat, { nu } = {}){ const n = nyttSpel(); this.S = sparat && sparat.v ? { ...n, ...sparat, verktyg: { ...n.verktyg, ...sparat.verktyg } } : n; this.nu = nu || (() => Date.now()); this.lyss = {}; if(this.S.agt.allt) for(const s in B.STILAR) if(!this.S.stilar.includes(s)) this.S.stilar.push(s); }
  pa(h, f){ (this.lyss[h] ||= []).push(f); } sand(h, ...a){ for(const f of this.lyss[h] || []) f(...a); }
  // ---------- pengar, rykte och nivå ----------
  fa(n, varfor = 'spel'){ n = Math.round(n); if(n <= 0) return 0; this.S.mynt += n; this.S.tot += n; this.sand('mynt', n, varfor); return n; }
  dra(n){ if(this.S.mynt < n) return false; this.S.mynt -= n; return true; }
  niva(p = this.S.rykte){ let n = 1; while(n < B.NIVAKRAV.length && p >= B.NIVAKRAV[n]) n++; return n; }
  nivaDel(){ const n = this.niva(), a = B.NIVAKRAV[n - 1], b = B.NIVAKRAV[n]; return b == null ? { n, har: 1, av: 1, max: true } : { n, har: this.S.rykte - a, av: b - a }; }
  faRykte(p){ const f = this.niva(); this.S.rykte += p; const e = this.niva(); for(let i = f + 1; i <= e; i++) this.sand('niva', i); }
  basta(){ return B.HUSID.filter((k) => this.S.oppna.includes(k)).pop(); }
  belopp(andel){ return Math.max(20, Math.round(B.HUS[this.basta()].varde * andel / 5) * 5); }
  // ---------- husen på kartan ----------
  husLage(k){ const H = B.HUS[k]; if(this.niva() < H.niva) return 'niva'; if(this.S.hus) return 'upptagen'; return this.S.mynt >= this.pris(k) ? 'ok' : 'mynt'; }
  // utan hus, bud och pengar bjuder banken på sjöboden, så att ingen fastnar
  pris(k){ if(!this.S.salda) return 0; const p = B.HUS[k].pris; return k === 'sjobod' && !this.S.salu.length && this.S.mynt < p ? this.S.mynt : p; }
  // huset som är bäst att ta härnäst: ett nytt om det går, annars det dyraste man har råd med
  forslag(){ const l = B.HUSID.filter((k) => this.niva() >= B.HUS[k].niva && this.S.mynt >= this.pris(k)); return l.filter((k) => !this.S.oppna.includes(k)).pop() || l.pop() || null; }
  mobelKostnad(k){ const H = B.HUS[k]; return Math.round(H.mobel * H.rum * 5.4); }
  ledigKopare(fynd){ const kanda = KOPARE.map((_, i) => i).slice(0, Math.min(KOPARE.length, 2 + this.S.dagar)), upptagna = this.S.salu.map((h) => h.kopare); const nya = kanda.filter((i) => !this.S.kopare.includes(i) && !upptagna.includes(i)); if(nya.length && !fynd) return nya[0]; const l = kanda.filter((i) => !upptagna.includes(i) && i !== this.S.sistKopare); return slump(l.length ? l : kanda); }
  kopHus(k){ const l = this.husLage(k); if(l !== 'ok') return l; const p = this.pris(k); this.dra(p); this.S.hus = this.nyttHus(k, p); this.taMedBest(); if(!this.S.oppna.includes(k)){ this.S.oppna.push(k); this.sand('nytthus', k); } this.sand('kopt', k, p); return 'ok'; }
  nyttHus(k, pris, fynd = null){
    const H = B.HUS[k], ko = this.ledigKopare(fynd), ut = { id: this.S.nr++, typ: k, pris, lagt: 0, skuld: 0, kopare: ko, i: 0, fynd, stil: KOPARE[ko].stil, rum: [], t: this.nu() };
    const typer = fynd != null ? [FYNDEN[fynd].rum] : HUSRUM[k].map((alt) => Array.isArray(alt) ? slump(alt) : alt);
    ut.rum = typer.map((t, i) => this.nyttRum(t, k, fynd, i)); this.onskelista(ut); return ut; }
  nyttRum(typ, k, fynd, i){
    const n = B.HUSID.indexOf(k), R = RUMTYP[typ], forsta = !this.S.salda && fynd == null, sk = [], antal = forsta && !i ? 4 : B.SMUTS.skrap[n]; let forsok = 0;
    while(sk.length < antal && forsok++ < 400){ const x = 16 + Math.floor(r() * 144), y = 116 + Math.floor(r() * 74); if(sk.every((s) => Math.hypot(s.x - x, (s.y - y) * 1.3) > 23 - forsok / 30)) sk.push({ x, y, s: Math.floor(r() * 8), t: 0 }); }
    const [a, b] = B.SMUTS.skador[n], kan = SKADETYP.filter((s) => this.niva() >= s.niva), typer = [], antalSk = forsta ? 1 : a + Math.floor(r() * (b - a + 1));
    if(forsta) typer.push(i ? 'spricka' : 'golv'); else { const nyast = kan[kan.length - 1].id; let l = blanda(kan.map((s) => s.id)); if(r() < .4){ l = l.filter((x) => x !== nyast); l.unshift(nyast); } for(const t of l) if(typer.length < antalSk && !(t === 'fonster' && !R.fonster)) typer.push(t); }
    return { typ, fas: 0, skrap: sk, gomd: Math.floor(r() * sk.length), lager: forsta ? 1 : B.SMUTS.lager[n], remsor: Array.from({ length: forsta && !i ? 0 : B.SMUTS.remsor[n] }, () => 0), nat: [0, 0], damm: 0, skador: typer.map((t) => ({ t, k: 0 })), tapet: null, golv: null, gt: Math.floor(r() * 4), mob: {}, alt: Object.fromEntries(PLATSER.map((p) => [p, blanda(R[p]).slice(0, 3)])) }; }
  // köparens tre önskemål. Listan provas alltid, så att alla tre går att uppfylla i just det här huset
  onskelista(h){
    const K = KOPARE[h.kopare], finns = {}; for(const t of ONSKEID){ finns[t] = 0; for(const x of h.rum){ for(const p of PLATSER) if(x.alt[p].some((s) => SAKER[s].t.includes(t))) finns[t]++; if(TAPETER.some((a) => a.t === t)) finns[t]++; if(GOLV.some((a) => a.t === t)) finns[t]++; } }
    let l = K.vill.filter((t) => finns[t] > 0); for(const t of blanda(ONSKEID)) if(l.length < 3 && !l.includes(t) && finns[t] > 1) l.push(t); l = l.slice(0, 3).map((t) => ({ t, n: Math.max(1, Math.min(h.rum.length + 1, Math.round(finns[t] * .7))) }));
    for(let v = 0; v < 30 && !this.gar(h, l); v++) { const s = l.reduce((a, b) => b.n > a.n ? b : a); if(s.n > 1) s.n--; else break; }
    h.vill = l; const iRum = (l) => l.flatMap((x) => PLATSER.flatMap((p) => x.alt[p])).filter((s) => DROMMAR[s]), sista = this.S.salda ? [] : iRum(h.rum.slice(-1)), kan = sista.length ? sista : iRum(h.rum);   // i första huset finns drömsaken i sista rummet, där guiden visar den
     h.drom = kan.length ? slump(kan) : null; }
  gar(h, l){ for(let f = 0; f < 40; f++){ const kvar = Object.fromEntries(l.map((o) => [o.t, o.n])); const val = blanda(h.rum.flatMap((x) => [...PLATSER.map((p) => x.alt[p].map((s) => SAKER[s].t)), TAPETER.map((a) => [a.t]), GOLV.map((a) => [a.t])]));
    for(const alt of val){ let b = null, bp = 0; for(const t of alt){ const p = t.reduce((a, q) => a + (kvar[q] > 0 ? 1 + kvar[q] * .1 : 0), 0); if(p > bp){ bp = p; b = t; } } if(b) for(const q of b) if(kvar[q] > 0) kvar[q]--; } if(l.every((o) => kvar[o.t] <= 0)) return true; } return false; }
  // ---------- månadens hus: samma rum, köpare och möbler för alla ----------
  manad(){ const d = new Date(this.nu()), m = d.getMonth(); return { id: `${d.getFullYear()}-${String(m + 1).padStart(2, '0')}`, m, ars: ARSTID[m] }; }
  manadLage(){ const S = this.S; if(S.salda < B.MANAD.efter || this.niva() < B.MANAD.niva) return 'dold'; if(S.manader[this.manad().id]) return 'tagen'; if(S.hus) return 'upptagen'; return S.mynt >= this.manadPris() ? 'ok' : 'mynt'; }
  manadPris(){ return Math.round(B.HUS[this.basta()].varde * B.MANAD.prisAndel); }
  kopManad(){ const l = this.manadLage(); if(l !== 'ok') return l; const { id, m, ars } = this.manad(), k = this.basta(), p = this.manadPris(); this.dra(p); const h = this.nyttHus(k, p); h.manad = id; r = fro('hus' + id);
    try { h.kopare = Math.floor(r() * KOPARE.length); h.stil = KOPARE[h.kopare].stil; const typer = blanda(['vard', 'sov', 'kok', 'atel', 'barn']).slice(0, B.MANAD.rum); h.rum = typer.map((t, i) => { const x = this.nyttRum(t, k, null, i), v = fro(id + i); r = v; x.alt = Object.fromEntries(PLATSER.map((q) => [q, blanda(RUMTYP[t][q]).slice(0, 3)])); for(const [q, sak] of Object.entries(ARSSAK[ars])) if(i ? q !== 'stor' : q !== 'vagg') x.alt[q] = [sak, ...x.alt[q].slice(0, 2)]; return x; }); this.onskelista(h); } finally { r = Math.random; }
    this.S.hus = h; this.sand('manadkopt', id); return 'ok'; }
  // årstidens saker får man också till sitt eget hus när månadens hus är klart
  hemAlt(x, p){ const egna = [...new Set(Object.keys(this.S.manader).map((id) => ARSSAK[ARSTID[+id.slice(5) - 1]][p]).filter(Boolean))]; return [...egna, ...RUMTYP[x.typ][p]]; }
  // ---------- dagens beställning ----------
  nyBest(){ const S = this.S, l = ['farg', 'onske', 'budget'], st = S.stilar.filter((s) => s !== 'enkel'); if(st.length) l.push('stil'); const t = slump(l); return { t, v: t === 'farg' ? Math.floor(r() * TAPETER.length) : t === 'stil' ? slump(st) : t === 'onske' ? slump(ONSKEID) : 0, tagen: 0, hus: 0 }; }
  taBest(){ const b = this.S.best; if(!b || b.tagen) return false; b.tagen = 1; this.sand('besttagen', b.t); return true; }
  taMedBest(){ const b = this.S.best, h = this.S.hus; if(!b || !b.tagen || b.hus) return; b.hus = h.id; h.best = { t: b.t, v: b.v, n: 1 };
    if(b.t === 'farg') h.best.n = h.rum.length; else if(b.t === 'stil') h.best.n = h.rum.length * 4; else if(b.t === 'budget') h.best.n = Math.ceil(h.rum.reduce((a, x) => a + 2 * this.fargPris() + PLATSER.reduce((c, p) => c + Math.min(...x.alt[p].map((s) => this.sakPris(s, 'enkel'))), 0), 0) * B.BEST.luft / 10) * 10;
    else { // tre saker med samma ikon: finns de inte i huset byts ett av de tre valen ut
      const har = (x, p) => x.alt[p].some((s) => SAKER[s].t.includes(b.v)), pl = h.rum.flatMap((x) => PLATSER.map((p) => [x, p])); let n = pl.filter(([x, p]) => har(x, p)).length; for(const [x, p] of pl){ if(n >= 3) break; const ny = !har(x, p) && RUMTYP[x.typ][p].find((s) => SAKER[s].t.includes(b.v)); if(ny){ x.alt[p][2] = ny; n++; } } h.best.n = Math.max(1, Math.min(3, n)); this.onskelista(h); } }
  bestLage(h = this.S.hus){ const b = h?.best; if(!b) return null; const mob = h.rum.flatMap((x) => Object.values(x.mob)); let har = 0; if(b.t === 'farg') har = h.rum.filter((x) => x.tapet === b.v).length; else if(b.t === 'stil') har = mob.filter((m) => m[1] === b.v).length; else if(b.t === 'onske') har = Math.min(b.n, mob.filter((m) => SAKER[m[0]].t.includes(b.v)).length); else return { ...b, har: h.lagt, ok: h.lagt <= b.n && h.rum.every((x) => this.moblerat(x)), over: h.lagt > b.n }; return { ...b, har, ok: har >= b.n }; }
  // ---------- trädgården: frivillig, före visningen ----------
  kanTradgard(h = this.S.hus){ return !!h && !h.tradgard && this.S.salda > 0 && this.niva() >= B.TRADGARD.niva && h.i === h.rum.length - 1; }
  tradgardKlar(){ if(!this.kanTradgard()) return false; this.S.hus.tradgard = 1; this.sand('tradgard'); return true; }
  // hur många av varje önskemål huset har nu
  uppfyllt(h = this.S.hus){ const har = {}; const plus = (t) => { har[t] = (har[t] || 0) + 1; }; for(const x of h.rum){ for(const p of PLATSER) if(x.mob[p]) SAKER[x.mob[p][0]].t.forEach(plus); if(x.tapet != null) plus(TAPETER[x.tapet].t); if(x.golv != null) plus(GOLV[x.golv].t); } return h.vill.map((o) => ({ ...o, har: Math.min(o.n, har[o.t] || 0) })); }
  rum(){ const h = this.S.hus; return h && h.rum[h.i]; }
  // ---------- steg 0: rensa ----------
  taSkrap(i){ const x = this.rum(), s = x.skrap[i]; if(!s || s.t) return null; s.t = 1; const V = B.HUS[this.S.hus.typ].varde, g = i === x.gomd; const n = this.fa(g ? (this.S.salda || this.S.hus.i ? Math.max(6, V * B.GOMDANDEL) : B.FORSTA_TAVLA) : Math.max(1, V * B.SKRAPANDEL), 'skrap'); this.rakna('skrap'); this.koll(); return { n, gomd: g, s }; }
  sopat(andel){ const x = this.rum(); x.damm = Math.max(x.damm, Math.min(1, andel)); this.koll(); }
  rivRemsa(i){ const x = this.rum(); if(x.remsor[i]) return false; x.remsor[i] = 1; this.rakna('riv'); this.koll(); return true; }
  tagNat(i){ const x = this.rum(); if(x.nat[i]) return false; x.nat[i] = 1; this.koll(); return true; }
  rensat(x = this.rum()){ return x.damm >= 1 && x.skrap.every((s) => s.t) && x.remsor.every(Boolean) && x.nat.every(Boolean); }
  renDel(x = this.rum()){ const d = [...x.skrap.map((s) => s.t), ...x.remsor, ...x.nat, x.damm, x.damm, x.damm]; return d.reduce((a, b) => a + b, 0) / d.length; }
  koll(){ const x = this.rum(); if(x.fas === 0 && this.rensat(x)){ x.fas = 1; this.sand('fas', 1); if(!x.skador.length) this.fas2(); } }
  // ---------- steg 1: laga ----------
  lagat(i){ const x = this.rum(), s = x.skador[i]; if(!s || s.k) return false; s.k = 1; this.S.lagade = (this.S.lagade || 0) + 1; this.rakna('laga'); if(x.skador.every((q) => q.k)) this.fas2(); return true; }
  fas2(){ this.rum().fas = 2; this.sand('fas', 2); }
  // ---------- steg 2: måla ----------
  fargPris(){ return this.gratis() ? 0 : Math.max(2, Math.round(B.HUS[this.S.hus.typ].mobel * B.FARGPRIS)); }
  gratis(){ return !this.S.salda && this.S.hus.i === 0; }
  betala(n){ const h = this.S.hus; if(this.S.mynt >= n) this.S.mynt -= n; else { const b = n - this.S.mynt; this.S.mynt = 0; h.skuld += b; this.sand('notan', b); } h.lagt += n; }
  mala(vad, i){ const x = this.rum(); if(x[vad] === i) return false; if(x[vad] == null) this.betala(this.fargPris()); x[vad] = i; this.sand('malat', vad, i); return true; }
  malat(){ const x = this.rum(); if(x.fas !== 2 || x.tapet == null || x.golv == null) return false; x.fas = 3; this.sand('fas', 3); return true; }
  // ---------- steg 3: möblera ----------
  sakPris(sak, stil){ return this.gratis() ? 0 : Math.max(3, Math.round(B.HUS[this.S.hus.typ].mobel * SAKER[sak].p * B.STILPRIS[stil])); }
  stall(plats, sak, stil){ const x = this.rum(); if(x.fas < 3 || !x.alt[plats].includes(sak) || !this.S.stilar.includes(stil)) return false; const f = x.mob[plats]; if(f && f[0] === sak && f[1] === stil) return false;
    if(f){ this.S.hus.lagt -= f[2]; this.S.mynt += f[2]; } const p = this.sakPris(sak, stil); this.betala(p); x.mob[plats] = [sak, stil, p]; if(sak === this.S.hus.drom) this.sand('dromsak', sak); this.sand('stallt', plats, sak, stil); return true; }
  moblerat(x = this.rum()){ return PLATSER.every((p) => x.mob[p]); }
  rumKlart(){ const h = this.S.hus, x = this.rum(); if(x.fas !== 3 || !this.moblerat(x)) return null; x.fas = 4; this.rakna('rum'); if(h.i < h.rum.length - 1){ h.i++; this.sand('rumklart', h.i); return 'rum'; } this.sand('husklart'); return 'hus'; }
  // ---------- visningen och buden ----------
  betyg(h = this.S.hus){ const u = this.uppfyllt(h), stj = Math.max(1, u.filter((o) => o.har >= o.n).length), alla = h.rum.flatMap((x) => PLATSER.map((p) => x.mob[p])).filter(Boolean); const drom = !!h.drom && alla.some((m) => m[0] === h.drom), stil = alla.length > 0 && alla.filter((m) => m[1] === h.stil).length >= alla.length * B.STILANDEL;
    const V = B.HUS[h.typ].varde * (h.fynd != null ? B.FYND.vardeAndel : h.manad ? B.MANAD.vardeAndel : 1), best = !!this.bestLage(h)?.ok, bonus = 1 + (drom ? B.DROM : 0) + (stil ? B.STILBONUS : 0) + (best ? B.BEST.bonus : 0) + (h.tradgard ? B.TRADGARD.bonus : 0); const hyra = 1 + this.S.verktyg.skylt * B.SKYLT + this.skattBonus(); return { u, stj, drom, stil, best, rykte: stj * h.rum.length + (drom ? B.DROMRYKTE : 0) + (h.fynd != null ? B.FYNDRYKTE : h.manad ? B.MANAD.rykte : 0), summa: Math.round(V * B.STJARNA[stj] * bonus * hyra + h.lagt * .5) }; }
  skattBonus(){ const n = this.S.skatter.length; return n * B.SKATT + Math.floor(n / B.FYND.antal) * B.ALLASKATTER; }
  tillSalu(){ const h = this.S.hus; if(!h || h.rum.some((x) => x.fas < 4)) return null; const b = this.betyg(h); h.stj = b.stj; h.summa = b.summa; h.har = b; h.t = this.nu(); h.vanta = !vanligt(h) ? 0 : B.HUS[h.typ].vanta; const ny = !this.S.kopare.includes(h.kopare); if(ny) this.S.kopare.push(h.kopare);
    this.faRykte(b.rykte); if(h.manad) this.S.manader[h.manad] = 1; this.rakna('stj', b.stj); if(vanligt(h) && !this.S.fixat.includes(h.typ)) this.S.fixat.push(h.typ); this.S.salu.push(h); this.S.hus = null; if(ny) this.sand('nykopare', h.kopare); if(h.fynd != null && !this.S.skatter.includes(h.fynd)){ this.S.skatter.push(h.fynd); this.sand('skatt', h.fynd); } this.sand('tillsalu', h); return h; }
  budSteg(h, t = this.nu()){ return h.vanta <= 0 ? B.BUD.length - 1 : Math.max(0, Math.min(B.BUD.length - 1, Math.floor((t - h.t) / 1000 / h.vanta * (B.BUD.length - 1) + 1e-6))); }
  bud(h, t){ return Math.round(h.summa * B.BUD[this.budSteg(h, t)]); }
  budKlart(h){ return h.t + h.vanta * 1000; }
  salj(id){ const i = this.S.salu.findIndex((h) => h.id === id); if(i < 0) return null; const h = this.S.salu[i], brutto = this.bud(h), netto = Math.max(1, brutto - h.skuld); this.S.salu.splice(i, 1); this.S.salda++; this.S.sistKopare = h.kopare; this.fa(netto, 'salj'); const post = { id: h.id, manad: h.manad, typ: h.typ, kopare: h.kopare, stj: h.stj, pris: brutto, fynd: h.fynd, rum: h.rum.map((x) => ({ typ: x.typ, gt: x.gt, tapet: x.tapet, golv: x.golv, mob: x.mob })) }; if(h.manad) this.S.manader[h.manad] = post; else this.S.album.unshift(post); this.S.album.length = Math.min(this.S.album.length, 30); this.rakna('salj'); this.sand('salt', h, netto); return { brutto, netto, skuld: h.skuld }; }
  kanLista(){ return this.S.salu.length < B.MAXSALU; }
  // ---------- verktyg, stilar ----------
  verktygPris(k){ return B.VERKTYG[k].pris[this.S.verktyg[k]] ?? null; }
  uppgradera(k){ const p = this.verktygPris(k); if(p == null) return 'max'; if(this.niva() < B.VERKTYG[k].niva) return 'niva'; if(!this.dra(p)) return 'mynt'; this.S.verktyg[k]++; this.sand('verktyg', k, this.S.verktyg[k]); return 'ok'; }
  kopStil(s){ const [p, n] = B.STILAR[s]; if(this.S.stilar.includes(s)) return 'har'; if(this.niva() < n) return 'niva'; if(!this.dra(p)) return 'mynt'; this.S.stilar.push(s); this.sand('stil', s); return 'ok'; }
  kvastRadie(){ return (13 + this.S.verktyg.kvast * 3.2) * (this.S.agt.guldkvast ? 1 + B.KOP.guldkvast : 1); }
  sackRadie(){ return this.S.verktyg.sack * 11; }
  skrapNar(){ return Math.floor(this.S.verktyg.skrapa / 2) * 12; }
  remsorPer(){ return 1 + Math.ceil(this.S.verktyg.skrapa / 2); }
  // hur mycket kortare reparationerna är: 0 = full längd, 1 = halva
  latt(){ return Math.min(1, this.S.verktyg.hammare * .1 + (this.S.agt.proffs ? .5 : 0)); }
  // ---------- dagen: gåva, uppdrag, husfynd ----------
  nyDag(dag, igar){ const S = this.S; if(S.dag === dag) return false; S.svit++; S.dag = dag; S.dagar++;
    const n = (S.dagar - 1) % FYNDEN.length, kvar = FYNDEN.map((_, i) => i).filter((i) => !S.skatter.includes(i)); if(S.fynd == null || S.skatter.includes(S.fynd) || S.fyndTaget) S.fynd = kvar.length ? kvar[0] : n; S.fyndTaget = 0; S.best = this.niva() >= B.BEST.niva ? this.nyBest() : null;
    S.uppdrag = { dag, l: blanda(['skrap', 'laga', 'riv', 'rum', 'stj', 'salj']).slice(0, 3).map((k, i) => ({ k, n: 0, mal: { skrap: 20, laga: 4, riv: 8, rum: 4, stj: 5, salj: 2 }[k], b: i, tagen: 0 })) }; this.sand('nydag', S.dagar); return true; }
  rakna(k, n = 1){ for(const u of this.S.uppdrag.l) if(u.k === k && u.n < u.mal){ u.n = Math.min(u.mal, u.n + n); if(u.n >= u.mal) this.sand('uppdragklart', u); } }
  taUppdrag(i){ const u = this.S.uppdrag.l[i]; if(!u || u.tagen || u.n < u.mal) return 0; u.tagen = 1; return this.fa(this.belopp(B.UPPDRAG[u.b]), 'uppdrag'); }
  gavaKlar(){ return this.S.dag && this.S.gava.dag !== this.S.dag; }
  gavaSumma(i){ return Math.round(this.belopp(B.GAVA[i]) * (1 + Math.min(B.SVITMAX, Math.max(0, this.S.svit - 1) * B.SVITSTEG))); }
  taGava(){ if(!this.gavaKlar()) return 0; const i = this.S.gava.n % 7, n = this.gavaSumma(i); this.S.gava = { n: this.S.gava.n + 1, dag: this.S.dag }; return this.fa(n, 'gava'); }
  fyndHus(){ const k = this.basta(); return { k, pris: Math.round(B.HUS[k].varde * B.FYND.prisAndel) }; }
  fyndLage(){ const S = this.S; if(!S.salda || S.fynd == null) return 'dold'; if(S.fyndTaget) return 'tagen'; if(S.hus) return 'upptagen'; return S.mynt >= this.fyndHus().pris ? 'ok' : 'mynt'; }
  kopFynd(){ if(this.fyndLage() !== 'ok') return this.fyndLage(); const { k, pris } = this.fyndHus(); this.dra(pris); this.S.fyndTaget = 1; this.S.hus = this.nyttHus(k, pris, this.S.fynd); this.sand('fyndkopt', this.S.fynd, pris); return 'ok'; }
  // ---------- mitt eget hus: inga köpare och inget på notan, bara det man själv vill ha ----------
  hemNasta(){ const i = this.S.hem.length; return i < B.HEM.rum.length ? { typ: B.HEM.rum[i], pris: B.HEM.pris[i] } : null; }
  kopHem(){ const n = this.hemNasta(); if(!n) return 'max'; if(this.niva() < B.HEM.niva) return 'niva'; if(!this.dra(n.pris)) return 'mynt'; const R = RUMTYP[n.typ]; this.S.hem.push({ typ: n.typ, fas: 4, skrap: [], remsor: [], nat: [1, 1], damm: 1, skador: [], gt: 0, tapet: 0, golv: 1, mob: {}, alt: Object.fromEntries(PLATSER.map((p) => [p, R[p]])) }); this.sand('hemrum', this.S.hem.length); return 'ok'; }
  // ---------- veckans rum ----------
  // ISO-veckan i spelarens egen tid, och hur många veckor som har gått (väljer temat)
  vecka(){ const d = new Date(this.nu()), m = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); m.setUTCDate(m.getUTCDate() + 3 - (m.getUTCDay() + 6) % 7); const a = m.getUTCFullYear(), v = 1 + Math.floor((m - Date.UTC(a, 0, 1)) / 6048e5); return { id: `${a}-W${String(v).padStart(2, '0')}`, tema: VECKOTEMA[Math.floor(m / 6048e5) % VECKOTEMA.length] }; }
  hemR(i){ return i === 'v' ? this.S.veckan?.rum : this.S.hem[i]; }
  veckoRum(){ const { id, tema } = this.vecka(); if(this.S.veckan?.id !== id){ const Q = RUMTYP[tema.typ]; this.S.veckan = { id, klar: 0, inne: 0, fatt: 0, stj: 0, rum: { typ: tema.typ, fas: 4, skrap: [], remsor: [], nat: [1, 1], damm: 1, skador: [], gt: 0, tapet: 0, golv: 1, mob: {}, alt: Object.fromEntries(PLATSER.map((p) => [p, Q[p]])) } }; } return this.S.veckan; }
  veckaKvar(){ return this.niva() >= B.VECKA.niva && !(this.S.veckan?.id === this.vecka().id && this.S.veckan.klar); }
  // rummet visas upp: gåvan kommer bara första gången varje vecka
  veckaVisa(){ const v = this.S.veckan; if(!v || Object.keys(v.rum.mob).length < 4) return null; v.inne = 0; if(v.klar) return 0; v.klar = 1; return this.fa(this.belopp(B.VECKA.gava), 'vecka'); }
  veckaStj(n){ const v = this.S.veckan; if(!v) return 0; v.stj = n; const ny = Math.min(B.VECKA.max, n) - v.fatt; if(ny <= 0) return 0; v.fatt += ny; return this.fa(this.belopp(B.VECKA.stjarna) * ny, 'vecka'); }
  hemPris(sak, stil, i){ if(i === 'v') return 0; return Math.round(B.HUS[this.basta()].mobel * SAKER[sak].p * B.STILPRIS[stil]); }
  hemStall(i, plats, sak, stil){ const x = this.hemR(i), f = x.mob[plats]; if(f && f[0] === sak && f[1] === stil) return 'har'; const p = this.hemPris(sak, stil, i); if(p && !this.dra(p)) return 'mynt'; x.mob[plats] = [sak, stil, p]; return 'ok'; }
  hemMala(i, vad, n){ this.hemR(i)[vad] = n; return 'ok'; }
  mastare(){ return Math.max(0, Math.floor((this.S.rykte - B.MASTARFRAN) / B.MASTARE)); }
  // ---------- nästa mål: det som står på startskärmen och efter varje försäljning (K10) ----------
  nasta(){ const S = this.S, n = this.niva(); const hus = B.HUSID.find((k) => !S.oppna.includes(k)); if(hus){ const H = B.HUS[hus]; return n < H.niva ? { typ: 'niva', hus, har: S.rykte, av: B.NIVAKRAV[H.niva - 1] } : { typ: 'hus', hus, har: Math.min(S.mynt, H.pris), av: H.pris }; }
    const stil = Object.keys(B.STILAR).find((s) => !S.stilar.includes(s)); if(stil) return { typ: 'stil', stil, har: Math.min(S.mynt, B.STILAR[stil][0]), av: B.STILAR[stil][0] }; const v = Object.keys(B.VERKTYG).find((k) => this.verktygPris(k) != null); if(v) return { typ: 'verktyg', v, har: Math.min(S.mynt, this.verktygPris(v)), av: this.verktygPris(v) }; if(S.skatter.length < FYNDEN.length) return { typ: 'skatter', har: S.skatter.length, av: S.skatter.length < B.FYND.antal ? B.FYND.antal : FYNDEN.length }; const m = this.hemNasta(); if(m) return { typ: 'hem', har: Math.min(S.mynt, m.pris), av: m.pris }; return { typ: 'mastare', har: (S.rykte - B.MASTARFRAN) % B.MASTARE, av: B.MASTARE }; }
  alltUpplast(){ const S = this.S; return S.oppna.length === B.HUSID.length && S.stilar.length === Object.keys(B.STILAR).length && Object.keys(B.VERKTYG).every((k) => this.verktygPris(k) == null); }
  // ---------- köpen ----------
  ge(k){ const S = this.S, K = B.KOP; if(k === 'kista' || k === 'pase'){ this.fa(K[k], 'kop'); this.sand('koptvara', k); return true; } if(S.agt[k]) return false; S.agt[k] = 1; const stil = (...l) => { for(const s of l) if(!S.stilar.includes(s)) S.stilar.push(s); };
    if(k === 'startpaket'){ S.agt.guldkvast = 1; stil('retro'); this.fa(K.startpaket, 'kop'); } else if(k === 'stilpaket') stil('skandi', 'lantlig', 'kust'); else if(k.startsWith('stil') && B.ARSSLAPP[k.slice(4)]) stil(k.slice(4)); else if(k === 'allt'){ S.agt.proffs = S.agt.stilpaket = 1; stil(...Object.keys(B.STILAR)); this.fa(K.allt, 'kop'); } this.sand('koptvara', k); return true; }
  // köpt en gång till på en ny telefon: möbler och verktyg kommer tillbaka, men mynten delas bara ut en gång per köp
}
