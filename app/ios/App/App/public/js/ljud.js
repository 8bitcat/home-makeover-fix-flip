// Ljud och musik: filerna i audio/ (gjorda med vår lokala AI, se tools/ljud/) spelas med WebAudio.
// Saknas en fil spelas ett litet syntljud i stället, så spelet låter alltid något.
// Capacitors filserver svarar på ljudfiler utan HTTP-status (status 0), så r.ok räcker inte som kontroll (APPLE-FEL.md).
const K = 'homemakeover.ljud';
const INST = (() => { try { return { musik: true, effekter: true, ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch { return { musik: true, effekter: true }; } })();
const sparaInst = () => { try { localStorage.setItem(K, JSON.stringify(INST)); } catch { /* ok */ } };
let AC = null, MAN = null, musikGain = null, effektGain = null, spelar = null, onskad = null;
const BUF = new Map(), LADDAR = new Map();

async function hamta(url){
  const r = await fetch(url);
  if(!r.ok && r.status !== 0) throw new Error('ljud ' + r.status);
  const ab = await r.arrayBuffer(); if(!ab.byteLength) throw new Error('tom ljudfil');
  return await new Promise((ok, fel) => AC.decodeAudioData(ab, ok, fel));
}
function buffert(typ, namn){
  const k = typ + '/' + namn; if(BUF.has(k)) return BUF.get(k);
  if(!LADDAR.has(k) && MAN && MAN[typ]?.[namn]){
    LADDAR.set(k, hamta('audio/' + MAN[typ][namn]).then(b => { BUF.set(k, b); if(typ === 'music' && onskad === namn) musik(namn, true); }).catch(() => BUF.set(k, null)));
  }
  return null;
}
export function ljudStart(){
  if(AC) { if(AC.state === 'suspended') AC.resume().catch(() => {}); return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch { AC = false; return; }
  musikGain = AC.createGain(); musikGain.gain.value = INST.musik ? 0.42 : 0; musikGain.connect(AC.destination);
  effektGain = AC.createGain(); effektGain.gain.value = INST.effekter ? 0.8 : 0; effektGain.connect(AC.destination);
  fetch('audio/manifest.json').then(r => (r.ok || r.status === 0) ? r.json() : null).then(m => { MAN = m || {};
    for(const n of Object.keys(MAN.sfx || {})) buffert('sfx', n); if(onskad) musik(onskad, true); }).catch(() => { MAN = {}; });
}
// reservljud tills filen är inläst: [från Hz, till Hz, längd, vågform]
const SYNT = { sopa: [900, 500, .09, 'sine'], skrap: [260, 120, .12, 'square'], riv: [1800, 500, .18, 'sawtooth'], nat: [1400, 900, .1, 'sine'], hammare: [220, 110, .07, 'square'], spackel: [420, 300, .08, 'sawtooth'], glas: [2100, 2400, .12, 'triangle'], ror: [320, 480, .1, 'square'], vatten: [700, 1100, .3, 'sine'], el: [180, 1200, .12, 'square'],
  kakel: [700, 420, .06, 'square'], slip: [1200, 800, .07, 'sawtooth'], rulla: [340, 520, .22, 'sine'], stall: [240, 150, .1, 'square'], duns: [170, 90, .1, 'sine'], dorr: [500, 760, .2, 'triangle'], skylt: [260, 130, .12, 'square'], oppna: [520, 780, .07, 'triangle'], stang: [700, 420, .06, 'triangle'], klick: [600, 600, .03, 'square'],
  fel: [300, 180, .16, 'square'], pling: [1568, 1568, .3, 'triangle'], klart: [784, 1175, .25, 'triangle'], stjarna: [1047, 1568, .3, 'triangle'], mynt: [1200, 1800, .08, 'square'], kassa: [900, 1500, .14, 'square'], kop: [880, 1320, .12, 'triangle'], gava: [660, 1320, .25, 'triangle'], niva: [523, 1047, .5, 'triangle'], fanfar: [660, 1320, .5, 'triangle'] };
const SAMMA = { golv: 'stall', tapet: 'rulla' };
const LYFT = { vatten: 1.8, mynt: 1.4, kassa: 1.4 }; // tysta filer: hörs annars dåligt över musiken
let sistLjud = {};
export function ljud(namn){
  namn = SAMMA[namn] || namn;
  if(!AC || !INST.effekter) return;
  const nu = AC.currentTime; if(sistLjud[namn] && nu - sistLjud[namn] < 0.04) return; sistLjud[namn] = nu;
  const b = buffert('sfx', namn);
  if(b){ const s = AC.createBufferSource(); s.buffer = b; s.playbackRate.value = 0.94 + Math.random() * 0.12; if(LYFT[namn]){ const g = AC.createGain(); g.gain.value = LYFT[namn]; s.connect(g); g.connect(effektGain); } else s.connect(effektGain); s.start(); return; }
  const S = SYNT[namn]; if(!S) return;
  const o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(effektGain);
  o.type = S[3]; o.frequency.setValueAtTime(S[0], nu); o.frequency.exponentialRampToValueAtTime(S[1], nu + S[2]);
  g.gain.setValueAtTime(0.06, nu); g.gain.exponentialRampToValueAtTime(0.001, nu + S[2]); o.start(nu); o.stop(nu + S[2] + 0.02);
}
// byter musikslinga mjukt: staden på kartan, jobb i rummen
export function musik(namn, tvinga = false){
  if(onskad === namn && !tvinga && spelar) return; onskad = namn;
  if(!AC) return; const b = buffert('music', namn); if(!b) return;
  if(spelar?.namn === namn) return;
  const nu = AC.currentTime;
  if(spelar){ const g0 = spelar.g; g0.gain.setValueAtTime(g0.gain.value, nu); g0.gain.linearRampToValueAtTime(0, nu + 0.8); const s0 = spelar.s; setTimeout(() => { try { s0.stop(); } catch { /* ok */ } }, 900); }
  const s = AC.createBufferSource(), g = AC.createGain(); s.buffer = b; s.loop = true; s.connect(g); g.connect(musikGain);
  g.gain.setValueAtTime(0, nu); g.gain.linearRampToValueAtTime(1, nu + 1); s.start(); spelar = { namn, s, g };
}
export const installning = () => INST;
export function satt(typ, pa){
  INST[typ] = !!pa; sparaInst();
  if(typ === 'musik' && musikGain) musikGain.gain.value = pa ? 0.42 : 0;
  if(typ === 'effekter' && effektGain) effektGain.gain.value = pa ? 0.8 : 0;
}
// tyst när appen ligger i bakgrunden
document.addEventListener('visibilitychange', () => { if(!AC) return; if(document.hidden) AC.suspend().catch(() => {}); else AC.resume().catch(() => {}); });
