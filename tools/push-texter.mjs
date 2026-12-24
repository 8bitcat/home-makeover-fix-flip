// app/push-<språk>.json (15 språk) → server/src/texter.js.   node tools/push-texter.mjs
import fs from 'fs'; const S = 'en,sv,de,fr,es,it,pt,nl,da,nb,fi,pl,tr,id,ms'.split(','), ut = {};
for(const s of S){ const t = JSON.parse(fs.readFileSync(`app/push-${s}.json`, 'utf8')); if(!t.van.includes('{n}') || !t.van.includes('{k}') || !t.tack.includes('{n}') || !t.tillbaka || Math.max(t.van.length, t.tack.length, t.tillbaka.length) > 150) throw new Error('fel i push-' + s); ut[s] = t; }
fs.writeFileSync('server/src/texter.js', '// Skapad av tools/push-texter.mjs ur app/push-<språk>.json. Ändra där.\nexport default ' + JSON.stringify(ut, null, 1) + ';\n'); console.log('✓ 15 språk → server/src/texter.js');
