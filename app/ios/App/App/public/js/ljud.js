// Verkstadsljudet: allt görs i kod med WebAudio, inga ljudfiler. (AI-ljuden ligger i ljud-ej-godkant/ tills Carl har lyssnat på dem.)
// Tre instrument: ton() svänger, rasp() är filtrerat brus (kvast, sandpapper, vatten) och knack() är ett slag mot trä, metall eller glas.
const LAGE = 'homemakeover.ljud', STYRKA = { musik: .7, effekter: 1.1 }, ALIAS = { golv: 'stall', tapet: 'rulla' };
const hz = (n) => 440 * 2 ** ((n - 69) / 12);
// hur tätt ett ljud får upprepas, och hur länge musiken sänks under de stora stunderna (s)
const TATT = { sopa: .09, slip: .08, vatten: .2, dorr: .1, skylt: .1, fel: .1, klart: .2, niva: .5, fanfar: .5 }, DAMPA = { klart: .9, stjarna: .5, kassa: .6, kop: .8, gava: .9, niva: 1.6, fanfar: 2 };
const TRA = [1, 2.7, 5.2], METALL = [1, 2.32, 4.25, 6.63], GLAS = [1, 2.76, 5.4];

const EFFEKT = {
  sopa(v, t){ v.rasp(t, .16, .3, 2400, 4200, 1.2); v.rasp(t + .02, .1, .12, 900, 700, 2); },
  skrap(v, t){ v.knack(t, 190, TRA, .12, .3); v.rasp(t, .09, .3, 1500, 700, 1.5); },
  riv(v, t){ for(let i = 0; i < 6; i++) v.rasp(t + i * .035, .05, .22 + i * .03, 1800 + i * 420, 2600 + i * 380, 1.1); },
  nat(v, t){ v.rasp(t, .22, .1, 5200, 3000, 1); v.ton(t, 1300, 700, .1, .05); },
  hammare(v, t){ v.knack(t, 240, TRA, .1, .5); v.knack(t, 1650, METALL, .16, .08); v.rasp(t, .03, .4, 2600, 1200, .8); },
  spackel(v, t){ v.rasp(t, .2, .28, 800, 1500, 2.4); v.ton(t + .02, 230, 170, .09, .08); },
  glas(v, t){ v.knack(t, 1480, GLAS, .5, .2); v.knack(t + .06, 1976, GLAS, .4, .12); },
  ror(v, t){ v.rasp(t, .05, .25, 1900, 1400, 4); v.knack(t + .04, 520, METALL, .22, .2); },
  vatten(v, t){ v.rasp(t, .9, .22, 1100, 1900, .8, .12); for(let i = 0; i < 7; i++) v.ton(t + i * .11 + v.slump(.05), 420 + v.slump(300), 900 + v.slump(500), .07, .09); },
  el(v, t){ v.rasp(t, .03, .4, 4200, 3000, 1); v.ton(t + .05, 440, 880, .1, .13, 'triangle'); v.ton(t + .14, 1320, 1320, .22, .1); },
  kakel(v, t){ v.knack(t, 900, GLAS, .1, .25); v.knack(t, 300, TRA, .07, .3); },
  slip(v, t){ v.rasp(t, .14, .26, 3200, 4600, 1.6, .05); },
  rulla(v, t){ v.rasp(t, .34, .2, 700, 1300, 1.4, .1); v.rasp(t + .04, .28, .07, 3600, 2800, 2, .1); },
  stall(v, t){ v.knack(t, 150, TRA, .16, .5); v.knack(t + .07, 185, TRA, .1, .22); },
  duns(v, t){ v.ton(t, 150, 58, .18, .5); v.rasp(t, .06, .25, 500, 200, .8); },
  dorr(v, t){ v.knack(t, 1050, METALL, .06, .12); v.ton(t + .06, 210, 330, .3, .05, 'sawtooth'); v.knack(t + .36, 130, TRA, .2, .4); },
  skylt(v, t){ for(const d of [0, .13]){ v.knack(t + d, 260, TRA, .1, .42); v.rasp(t + d, .03, .25, 2200, 1200, 1); } },
  oppna(v, t){ v.rasp(t, .1, .09, 1400, 2800, 1); v.ton(t, 520, 780, .09, .14, 'triangle'); },
  stang(v, t){ v.rasp(t, .08, .08, 2600, 1200, 1); v.ton(t, 700, 430, .08, .13, 'triangle'); },
  klick(v, t){ v.knack(t, 640, TRA, .05, .22); },
  fel(v, t){ v.ton(t, 220, 200, .12, .2, 'triangle'); v.ton(t + .13, 175, 150, .2, .22, 'triangle'); },
  pling(v, t){ v.klocka(t, 88, .5, .2); },
  klart(v, t){ [79, 83, 86, 91].forEach((n, i) => v.klocka(t + i * .08, n, .7, .17)); },
  stjarna(v, t){ [84, 91, 96].forEach((n, i) => v.klocka(t + i * .06, n, .5, .15)); },
  mynt(v, t){ const n = 83 + Math.floor(Math.random() * 3) * 2; v.klocka(t, n, .1, .17); v.klocka(t + .06, n + 5, .3, .19); },
  kassa(v, t){ v.knack(t, 420, METALL, .06, .25); v.rasp(t + .05, .09, .16, 1800, 2600, 2); for(let i = 0; i < 4; i++) v.klocka(t + .14 + i * .05, 88 + (i % 2) * 5, .35, .13); },
  kop(v, t){ [72, 76, 79, 84].forEach((n, i) => v.klocka(t + i * .07, n, .5, .18)); },
  gava(v, t){ v.rasp(t, .2, .14, 2600, 4800, 1); [76, 81, 84, 88].forEach((n, i) => v.klocka(t + .12 + i * .09, n, .6, .16)); },
  niva(v, t){ [67, 72, 76, 79].forEach((n, i) => v.blas(t + i * .13, n, .16, .12)); for(const n of [72, 76, 79, 84]) v.blas(t + .56, n, 1, .08); v.klocka(t + .56, 96, 1.2, .1); },
  fanfar(v, t){ for(const [d, n, l] of [[0, 67, .12], [.15, 67, .08], [.25, 67, .08], [.36, 72, .3], [.7, 71, .14], [.86, 74, .14]]) v.blas(t + d, n, l, .14); for(const n of [67, 72, 76, 79]) v.blas(t + 1.04, n, 1, .08); v.rasp(t + 1.04, .8, .1, 6500, 4500, .5); },
};

// Låtarna: ackord per takt (grundton, dur/moll) och melodi i halvtoner från tonarten, null är paus. Var fjärde vers spelas i tunnare sättning.
const LATAR = {
  // staden: långsam vals på speldosa
  stad: { ton: 65, slag: .36, takt: 3, ackord: [[0, 1], [-3, 0], [5, 1], [7, 1], [0, 1], [-3, 0], [5, 1], [7, 1], [5, 1], [5, 1], [0, 1], [-3, 0], [2, 0], [7, 1], [0, 1], [0, 1]],
    sang: [[7, null, 4], [0, 2, 4], [5, null, 9], [7, null, null], [7, null, 12], [11, 9, 4], [5, 7, 9], [7, null, null], [9, null, 12], [14, 12, 9], [7, null, 4], [0, null, null], [2, 5, 9], [11, 9, 5], [4, 2, 0], [0, null, null]] },
  // jobbet: gungande snickarlåt, två åttondelar per slag
  jobb: { ton: 60, slag: .27, takt: 8, gung: .07, ackord: [[0, 1], [0, 1], [5, 1], [0, 1], [-3, 0], [2, 0], [7, 1], [7, 1], [5, 1], [5, 1], [0, 1], [-3, 0], [2, 0], [7, 1], [0, 1], [7, 1]],
    sang: [[0, null, 4, 7, null, 9, 7, null], [4, null, 2, 0, null, null, null, null], [5, null, 9, 12, null, 9, 5, null], [7, null, 4, null, null, null, null, null], [9, null, 9, 7, null, 4, 0, null], [2, null, 5, 9, null, 5, 2, null], [7, 9, 11, 14, null, 11, 7, null], [null, null, null, null, 7, null, 9, 11],
      [12, null, 9, 5, null, 9, 12, null], [14, null, 12, 9, null, null, null, null], [7, null, 12, 7, null, 4, 7, null], [9, null, 4, 0, null, null, null, null], [2, 4, 5, null, 9, null, 5, null], [11, null, 7, null, 5, null, 2, null], [0, null, 4, 7, 12, null, null, null], [null, null, null, null, null, null, null, null]] },
};

export class Verkstadsljud {
  val = { musik: true, effekter: true }; senast = {}; vill = null; skiva = null; ctx = null; utg = null;
  constructor(){ try { Object.assign(this.val, JSON.parse(localStorage.getItem(LAGE))); } catch { /* första starten */ } }
  slump(x){ return Math.random() * x; }
  // webbläsaren släpper bara fram ljud efter ett tryck, så allt väcks vid spelarens första. ctx skickas bara in av ljudprovet
  vack(ctx){
    if(this.ctx) return void (this.ctx.state === 'suspended' && this.ctx.resume().catch(() => {}));
    const Ctx = window.AudioContext || window.webkitAudioContext; if(this.ctx === false || !(ctx || Ctx)) return;
    try { this.ctx = ctx || new Ctx(); } catch { this.ctx = false; return; }
    const kanal = (till, v) => { const g = this.ctx.createGain(); g.gain.value = v; g.connect(till); return g; };
    this.ut = { effekter: kanal(this.ctx.destination, 0), musik: kanal(this.ctx.destination, 0) }; this.sank = kanal(this.ut.musik, 1); this.utg = this.ut.effekter;
    this.brus = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate); const d = this.brus.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    for(const t in this.ut) this.reglage(t); if(!ctx) setInterval(() => this.spelaVidare(.4), 120); this.skivbyte();
  }
  reglage(typ){ if(this.ut) this.ut[typ].gain.value = this.val[typ] ? STYRKA[typ] : 0; }
  hylsa(t, l, styrka, in_ = .004, till = this.utg){ const g = this.ctx.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(styrka, t + in_); g.gain.exponentialRampToValueAtTime(.0001, t + Math.max(l, in_ + .01)); g.connect(till); return g; }
  kor(kalla, g, t, l){ kalla.onended = () => g.disconnect(); kalla.start(t); kalla.stop(t + l + .03); }
  ton(t, fran, till, l, styrka, form = 'sine', in_ = .004){ const o = this.ctx.createOscillator(), g = this.hylsa(t, l, styrka, in_); o.type = form; o.frequency.setValueAtTime(fran, t); if(till !== fran) o.frequency.exponentialRampToValueAtTime(till, t + l); o.connect(g); this.kor(o, g, t, l); }
  rasp(t, l, styrka, fran, till, q = 1, in_ = .008){ const s = this.ctx.createBufferSource(), f = this.ctx.createBiquadFilter(), g = this.hylsa(t, l, styrka * 1.6, in_); s.buffer = this.brus; s.loop = true; s.loopStart = this.slump(.4); f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(fran * (.94 + this.slump(.12)), t); f.frequency.exponentialRampToValueAtTime(till, t + l); s.connect(f).connect(g); this.kor(s, g, t, l); }
  knack(t, f, deltoner, l, styrka){ const k = .95 + this.slump(.1); deltoner.forEach((d, i) => this.ton(t, f * d * k, f * d * k * .97, l / (1 + i * .6), styrka / (1 + i * 1.4), 'sine', .002)); }
  klocka(t, n, l, styrka){ this.ton(t, hz(n), hz(n), l, styrka, 'sine', .003); this.ton(t, hz(n) * 3.01, hz(n) * 3.01, l * .35, styrka * .3, 'sine', .002); }
  blas(t, n, l, styrka){ this.ton(t, hz(n), hz(n), l, styrka, 'triangle', .03); this.ton(t, hz(n) * 2, hz(n) * 2, l * .8, styrka * .35, 'triangle', .04); }
  strang(t, n, l, styrka){ this.ton(t, hz(n), hz(n), l, styrka, 'triangle', .005); }
  spela(namn){
    const id = ALIAS[namn] || namn; if(!EFFEKT[id] || !this.ctx || !this.val.effekter) return;
    const t = this.ctx.currentTime + .004; if(t - (this.senast[id] ?? -9) < (TATT[id] || .05)) return; this.senast[id] = t; EFFEKT[id](this, t);
    if(DAMPA[id]){ const s = this.sank.gain; s.cancelScheduledValues(t); s.setTargetAtTime(.35, t, .04); s.setTargetAtTime(1, t + DAMPA[id], .3); }
  }
  // tonar ut låten som spelas och tonar in den nya: staden på kartan, jobbet i rummen
  skivbyte(){
    if(!this.ctx || !LATAR[this.vill] || this.skiva?.namn === this.vill) return; const t = this.ctx.currentTime, g = this.ctx.createGain();
    if(this.skiva){ const f = this.skiva.vol; f.gain.setTargetAtTime(0, t, .25); setTimeout(() => f.disconnect(), 2500); }
    g.gain.value = 0; g.gain.setTargetAtTime(1, t, .35); g.connect(this.sank); this.skiva = { namn: this.vill, vol: g, nasta: t + .15, steg: 0 }; this.spelaVidare(.4);
  }
  // lägger ut noterna en liten bit i förväg
  spelaVidare(fram){
    const s = this.skiva; if(!s || !(this.ctx.state === 'running' || this.ctx.startRendering)) return; const nu = this.ctx.currentTime, lat = LATAR[s.namn]; if(s.nasta < nu - .3 || !this.val.musik) s.nasta = Math.max(s.nasta, nu + .05);
    if(!this.val.musik) return; this.utg = s.vol;
    try { while(s.nasta < nu + fram){ this.not(lat, s.namn, s.steg++, s.nasta); s.nasta += lat.slag; } } finally { this.utg = this.ut.effekter; }
  }
  not(L, namn, steg, t0){
    const i = steg % L.takt, takt = Math.floor(steg / L.takt), [g, dur] = L.ackord[takt % 16], vers = Math.floor(takt / 16) % 4, tunn = vers === 3, treklang = [g, g + (dur ? 4 : 3), g + 7], n = L.sang[takt % 16][i], t = t0 + (i % 2 && L.gung || 0);
    if(namn === 'stad'){
      if(!i) this.strang(t, L.ton - 24 + g, 1, .32); else if(!tunn) for(const a of treklang) this.strang(t, L.ton - 12 + a, .34, .055);
      if(n != null) this.klocka(t, L.ton + 12 + n, 1.1, tunn ? .13 : .19); if(vers === 1 && n != null && !i) this.klocka(t + L.slag / 2, L.ton + 24 + n, .6, .05);
    } else {
      if(i % 4 === 0) this.strang(t, L.ton - 24 + g + (i ? 7 : 0), .42, .34); if(i % 4 === 2) for(const a of treklang) this.strang(t, L.ton + a, .13, .075);
      if(!tunn){ if(i % 4 === 2) this.knack(t, 330, TRA, .05, .12); if(i % 2) this.rasp(t, .05, .035, 6500, 5500, .8); }
      if(n != null) this.strang(t, L.ton + 12 + n, .3, .17); if(vers === 2 && n != null && i % 4 === 0) this.klocka(t, L.ton + 24 + n, .4, .05);
    }
  }
}
const V = new Verkstadsljud();
export const ljudStart = () => V.vack(), ljud = (namn) => V.spela(namn), installning = () => V.val, LJUDNAMN = Object.keys(EFFEKT);
export const musik = (namn) => { V.vill = namn; V.skivbyte(); };
export const satt = (typ, pa) => { V.val[typ] = !!pa; V.reglage(typ); try { localStorage.setItem(LAGE, JSON.stringify(V.val)); } catch { /* fullt */ } };
document.addEventListener('visibilitychange', () => { if(V.ctx) (document.hidden ? V.ctx.suspend() : V.ctx.resume()).catch(() => {}); }); // tyst i bakgrunden
