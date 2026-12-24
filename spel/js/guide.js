// Guiden: spelaren gör varje sak själv. Ett steg som pekar på något går vidare först när just det har hänt (grundregel 1c, K14, K15).
import { L } from './i18n.js';
import { $, el, img, kn } from './ui.js';
import { portratt } from './folk.js';
import { handBild } from './mini.js';
import { ljud } from './ljud.js';
import * as P from './plattform.js';
export class Guide {
  constructor(o){ Object.assign(this, o); this.G = o.G; this.S = o.G.S; this.i = 0; this.pa = false; this.senast = ''; const { G, S, scen } = this, d = (id) => () => $(`[data-id="${id}"]`), rum = () => S.hus && document.body.classList.contains('rum') ? G.rum() : null, sen = () => S.salda > 0 || S.salu.length > 0, r1 = () => sen() || (S.hus && S.hus.i > 0), fas = (n) => r1() || (S.hus && G.rum().fas >= n);
    // text, mal() = elementet eller punkten att trycka på, klar() = steget är gjort, fri = spelaren gör klart i egen takt
    this.steg = [
      { t: ['Hi! I am Berit, the mayor. Our houses need you. Tap the Boathouse!', 'Hej! Jag heter Berit och är borgmästare. Husen här behöver dig. Tryck på Sjöboden!'], mal: () => !this.ruta() && scen.lage === 'karta' && scen.punkt('hus', 'sjobod'), klar: () => S.hus || sen() || this.ruta() === 'hus' },
      { t: ['The first house is free. Start here!', 'Det första huset är gratis. Börja här!'], mal: d('kophus'), klar: () => S.hus || sen() },
      { t: ['What a mess! Tap the box to throw it away.', 'Vilken röra! Tryck på skräpet så slängs det.'], mal: () => { const r = rum(); if(!r || r.fas) return null; return scen.punkt('skrap', r.skrap.findIndex((s) => !s.t)); }, klar: () => fas(1) || (S.hus && G.rum().skrap.some((s) => s.t)) },
      { t: ['Now drag your finger over the whole room. Dust, junk and cobwebs all go.', 'Dra nu fingret över hela rummet. Damm, skräp och spindelnät ska bort.'], fri: true, dra: true, mal: () => rum() && scen.punkt('rum', [88, 100]), klar: () => fas(1) },
      { t: ['Something is broken. Tap it!', 'Något är trasigt. Tryck på det!'], mal: () => { const r = rum(); return r && r.fas === 1 && !this.ruta() ? scen.punkt('skada', r.skador.find((s) => !s.k)?.t || 'golv') : null; }, klar: () => fas(2) || this.ruta() === 'mini' },
      { tyst: true, klar: () => fas(2) },
      { t: ['Ingrid wants it bright. The sun shows which wallpaper does that.', 'Ingrid vill ha det ljust. Solen visar vilken tapet som passar.'], mal: d('tapet_0'), klar: () => fas(3) || (S.hus && G.rum().tapet != null) },
      { t: ['Pick the floor with the same sun.', 'Välj golvet med samma sol.'], mal: d('golv_0'), klar: () => fas(3) || (S.hus && G.rum().golv != null) },
      { t: ['Looks good! Tap Done.', 'Vad fint det blev! Tryck på Klart.'], mal: d('malklart'), klar: () => fas(3) },
      { t: ['Now the furniture. Icons in full color are on Ingrid\'s list. Choose one!', 'Nu möblerna. Ikoner i full färg står på Ingrids lista. Välj en!'], mal: () => rum()?.fas === 3 && $('.kort3'), klar: () => fas(4) || (S.hus && Object.keys(G.rum().mob).length > 0) },
      { t: ['Three more things and the room is ready.', 'Tre saker till så är rummet klart.'], mal: () => rum()?.fas === 3 && $('.kort3'), fri: true, klar: () => fas(4) || (S.hus && G.moblerat(G.rum())) },
      { t: ['Every place is filled. Tap Done!', 'Alla platser är fyllda. Tryck på Klart!'], mal: d('rumklart'), klar: () => fas(4) || r1() || !!$('[data-id="nastarum"]') },
      { t: ['Before and after! On to the next room.', 'Före och efter! Vidare till nästa rum.'], mal: d('nastarum'), klar: () => r1() },
      { tyst: true, klar: sen },                                   // rum två gör spelaren själv, med tips när något är nytt
      { t: ['Ingrid is bidding! Tap here to see it.', 'Ingrid lägger bud! Tryck här så ser du det.'], mal: d('salj_'), klar: () => S.salda > 0 || this.ruta() === 'bud' },
      { t: ['The bid keeps growing for a minute. Sell now and get your coins!', 'Budet växer i en minut till. Sälj nu så får du dina mynt!'], mal: () => $('[data-ruta="bud"] .li .kn'), klar: () => S.salda > 0 },
    ]; }
  ruta(){ return this.oppen()?.id || ''; }
  start(){ this.pa = true; this.i = Math.min(this.S.guide, this.steg.length); document.body.classList.add('guide'); this.senast = ''; }
  slut(hoppad){ this.pa = false; this.S.guide = 99; $('#guide').classList.remove('pa'); document.body.classList.remove('guide'); P.h(hoppad ? 'guide_hoppad' : 'intro_klar'); this.klar(hoppad); }
  nu(){ return this.pa ? this.steg[this.i] : null; }
  varv(){ if(!this.pa) return; let s = this.steg[this.i]; while(s && s.klar()){ this.i++; this.S.guide = this.i; P.h('guide_steg_' + this.i); this.senast = ''; s = this.steg[this.i]; } if(!s) return this.slut(false); const g = $('#guide'); if(s.tyst || this.upptagen()){ g.classList.remove('pa'); return; } let m = s.mal(); if(m && m.getBoundingClientRect){ const b = m.getBoundingClientRect(); m = b.width ? { x: b.left + b.width / 2, y: b.top + b.height / 2, w: b.width + 8, h: b.height + 8 } : null; } if(!m){ g.classList.remove('pa'); this.senast = ''; return; } g.classList.add('pa'); this.rita(s, m); }
  rita(s, m){ const W = innerWidth, H = innerHeight, x = Math.round(m.x - m.w / 2), y = Math.round(m.y - m.h / 2), k = `${this.i}.${x}.${y}.${m.w}.${m.h}.${W}`; if(k === this.senast) return; this.senast = k; const g = $('#guide'), sk = (a, b, w, h) => { const e = el('div', 'sk'); e.style.cssText = `left:${a}px;top:${b}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; e.onpointerdown = (q) => { q.preventDefault(); ljud('fel'); g.classList.remove('skak'); void g.offsetWidth; g.classList.add('skak'); }; return e; }; const bub = el('div', 'bubbla', el('div', 'huvud', img(portratt(15, true), 'p151')), el('p', '', L(s.t))), nere = m.y > H * .52 && !s.fri; const hopp = kn(L(['Skip', 'Hoppa över']), () => this.slut(true), { k: 'ljus hoppa', id: 'hoppa' }); bub.append(hopp); const st = parseFloat(getComputedStyle($('#topp')).paddingTop) || 8, sb = $('#bricka').offsetHeight || 0;
    if(s.fri){ if(s.dra) { bub.style.bottom = Math.max(sb, 90) + 14 + 'px'; } else bub.style.top = st + 118 + 'px'; } else if(nere) bub.style.bottom = Math.min(H - y + 74, H - st - 150) + 'px'; else bub.style.top = Math.min(y + m.h + 76, H - 210) + 'px';
    const hand = img(handBild(), 'hand'); hand.className = 'hand'; const ring = el('div', 'ring'); ring.style.cssText = `left:${x - 4}px;top:${y - 4}px;width:${m.w + 8}px;height:${m.h + 8}px`; g.replaceChildren(...(s.fri ? [] : [sk(0, 0, W, y), sk(0, y + m.h, W, H - y - m.h), sk(0, y, x, m.h), sk(x + m.w, y, W - x - m.w, m.h), ring]), hand, bub); this.hand?.cancel?.(); const hx = m.x - 8, hy = Math.min(m.y + (s.fri && !s.dra ? 0 : m.h * .1), H - 52); hand.style.left = hx + 'px'; hand.style.top = hy + 'px'; this.hand = hand.animate(s.dra ? [{ transform: 'translate(-110px,-60px)' }, { transform: 'translate(100px,-50px)' }, { transform: 'translate(100px,20px)' }, { transform: 'translate(-110px,30px)' }, { transform: 'translate(-110px,-60px)' }] : [{ transform: 'translateY(0)' }, { transform: 'translateY(10px)' }, { transform: 'translateY(0)' }], { duration: s.dra ? 3200 : 800, iterations: Infinity }); if(s.fri && !s.dra) hand.remove(); }
}
