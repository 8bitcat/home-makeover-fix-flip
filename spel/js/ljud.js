// Verkstadsljudet. Varje ljud har en rad i LJUDBOK: hur starkt det spelas, hur mycket tonen får variera, hur tätt det får
// upprepas och om musiken ska sänkas under tiden. Slagen med hammaren och kvasten låter därför aldrig exakt likadant.
// Filerna ligger i audio/ (gjorda med vår lokala AI, tools/ljud/). Innan en fil är inläst spelas en kort ton i stället.
const LAGE = 'homemakeover.ljud', STYRKA = { musik: .42, effekter: .8 };
//         styrka, variation, tätast (s), sänk musiken (s), reservton [Hz, Hz, s]
const LJUDBOK = {
  sopa: [1, .1, .05, 0, [900, 500, .09]],       skrap: [1, .12, .05, 0, [260, 120, .12]],     riv: [1, .08, .06, 0, [1800, 500, .18]],
  nat: [1, .08, .05, 0, [1400, 900, .1]],       hammare: [1, .09, .05, 0, [220, 110, .07]],   spackel: [1, .1, .05, 0, [420, 300, .08]],
  glas: [1, .05, .05, 0, [2100, 2400, .12]],    ror: [1, .07, .05, 0, [320, 480, .1]],        vatten: [1.8, .04, .2, 0, [700, 1100, .3]],
  el: [1, .06, .05, 0, [180, 1200, .12]],       kakel: [1, .09, .05, 0, [700, 420, .06]],     slip: [1, .1, .05, 0, [1200, 800, .07]],
  rulla: [1, .06, .08, 0, [340, 520, .22]],     stall: [1, .06, .05, 0, [240, 150, .1]],      duns: [1, .1, .05, 0, [170, 90, .1]],
  dorr: [1, .03, .1, 0, [500, 760, .2]],        skylt: [1, .04, .1, 0, [260, 130, .12]],      oppna: [1, .03, .05, 0, [520, 780, .07]],
  stang: [1, .03, .05, 0, [700, 420, .06]],     klick: [1, .03, .04, 0, [600, 600, .03]],     fel: [1, .02, .1, 0, [300, 180, .16]],
  pling: [1, .03, .05, 0, [1568, 1568, .3]],    klart: [1, 0, .2, .9, [784, 1175, .25]],      stjarna: [1, 0, .05, .5, [1047, 1568, .3]],
  mynt: [1.4, .08, .04, 0, [1200, 1800, .08]],  kassa: [1.4, .02, .1, .8, [900, 1500, .14]],  kop: [1, 0, .1, .8, [880, 1320, .12]],
  gava: [1, 0, .1, .9, [660, 1320, .25]],       niva: [1, 0, .5, 2.2, [523, 1047, .5]],       fanfar: [1, 0, .5, 2, [660, 1320, .5]] };
const ALIAS = { golv: 'stall', tapet: 'rulla' };

class Verkstadsljud {
  val = { musik: true, effekter: true }; filer = new Map(); senast = {}; skiva = null; vill = null; ctx = null;
  constructor(){ try { Object.assign(this.val, JSON.parse(localStorage.getItem(LAGE))); } catch { /* första starten */ } }
  // webbläsaren släpper bara fram ljud efter ett tryck, så allt väcks vid spelarens första
  vack(){
    if(this.ctx) return void (this.ctx.state === 'suspended' && this.ctx.resume().catch(() => {}));
    const Ctx = window.AudioContext || window.webkitAudioContext; if(!Ctx || this.ctx === false) return;
    try { this.ctx = new Ctx(); } catch { this.ctx = false; return; }
    const kanal = (till, v) => { const g = this.ctx.createGain(); g.gain.value = v; g.connect(till); return g; };
    this.ut = { effekter: kanal(this.ctx.destination, 0), musik: kanal(this.ctx.destination, 0) }; this.sank = kanal(this.ut.musik, 1);
    for(const t in this.ut) this.reglage(t); this.lasIn();
  }
  reglage(typ){ if(this.ut) this.ut[typ].gain.value = this.val[typ] ? STYRKA[typ] : 0; }
  async lasIn(){
    const bytes = async (u) => { const svar = await fetch('audio/' + u), d = await svar.arrayBuffer(); // Capacitor svarar med status 0 på ljudfiler (APPLE-FEL.md)
      if((svar.status && !svar.ok) || !d.byteLength) throw new Error(u + ' ' + svar.status); return d; };
    let lista; try { lista = JSON.parse(new TextDecoder().decode(await bytes('manifest.json'))); } catch { return; }
    // låten som ska spelas nu först, sedan effekterna och sist den andra låten
    const lat = Object.entries(lista.music || {}).sort(([a]) => a === this.vill ? -1 : 1), ko = [...lat.slice(0, 1), ...Object.entries(lista.sfx || {}), ...lat.slice(1)];
    const hamta = async () => { for(let post; (post = ko.shift());){ try { const d = await bytes(post[1]); this.filer.set(post[0], await new Promise((ja, nej) => this.ctx.decodeAudioData(d, ja, nej))); if(post[0] === this.vill) this.skivbyte(); } catch { /* reservtonen spelas */ } } };
    await Promise.all([hamta(), hamta(), hamta(), hamta()]);
  }
  spela(namn){
    const id = ALIAS[namn] || namn, rad = LJUDBOK[id]; if(!rad || !this.ctx || !this.val.effekter) return;
    const [styrka, variation, tatast, dampa, ton] = rad, t = this.ctx.currentTime; if(t - (this.senast[id] ?? -9) < tatast) return; this.senast[id] = t;
    const fil = this.filer.get(id), vol = this.ctx.createGain(); vol.connect(this.ut.effekter); let kalla;
    if(fil){ kalla = this.ctx.createBufferSource(); kalla.buffer = fil; kalla.playbackRate.value = 1 + (Math.random() * 2 - 1) * variation; vol.gain.value = styrka; }
    else { kalla = this.ctx.createOscillator(); kalla.type = 'triangle'; kalla.frequency.setValueAtTime(ton[0], t); kalla.frequency.exponentialRampToValueAtTime(ton[1], t + ton[2]); vol.gain.setValueAtTime(.08, t); vol.gain.exponentialRampToValueAtTime(.001, t + ton[2]); }
    kalla.connect(vol); kalla.onended = () => vol.disconnect(); kalla.start(t); if(!fil) kalla.stop(t + ton[2] + .02);
    if(dampa){ const s = this.sank.gain; s.cancelScheduledValues(t); s.setTargetAtTime(.35, t, .04); s.setTargetAtTime(1, t + dampa, .3); }
  }
  // tonar ut låten som spelas och tonar in den nya: staden på kartan, jobbet i rummen
  skivbyte(){
    const fil = this.filer.get(this.vill), t = this.ctx?.currentTime; if(!fil || this.skiva?.namn === this.vill) return;
    if(this.skiva){ const { vol, kalla } = this.skiva; vol.gain.setTargetAtTime(0, t, .25); kalla.stop(t + 1.5); }
    const vol = this.ctx.createGain(), kalla = this.ctx.createBufferSource(); vol.gain.value = 0; vol.gain.setTargetAtTime(1, t, .35); vol.connect(this.sank);
    kalla.buffer = fil; kalla.loop = true; kalla.connect(vol); kalla.start(t); this.skiva = { namn: this.vill, vol, kalla };
  }
}
const V = new Verkstadsljud();
export const ljudStart = () => V.vack(), ljud = (namn) => V.spela(namn), installning = () => V.val;
export const musik = (namn) => { V.vill = namn; V.skivbyte(); };
export const satt = (typ, pa) => { V.val[typ] = !!pa; V.reglage(typ); try { localStorage.setItem(LAGE, JSON.stringify(V.val)); } catch { /* fullt */ } };
document.addEventListener('visibilitychange', () => { if(V.ctx) (document.hidden ? V.ctx.suspend() : V.ctx.resume()).catch(() => {}); }); // tyst i bakgrunden
