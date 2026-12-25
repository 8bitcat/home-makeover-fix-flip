try { await import('file:///C:/GamesProjects/_lock/asc-vakt.mjs'); } catch { /* gemensam spärr för Apples timkvot, se APPSTORE-AUTOMATION.md */ }
// PPO-test (Product Page Optimization) av första App Store-bilden via App Store Connect API.
//   node asc/asc-ppo.mjs koll      testerna, varianterna och bilderna
//   node asc/asc-ppo.mjs skapa     testet + varianten «kartan först» + bilderna på alla språk (kan köras om)
//   node asc/asc-ppo.mjs skicka    till Apples granskning (fristående från appversionen)
//   node asc/asc-ppo.mjs starta    när testet är godkänt
import fs from 'fs'; import crypto from 'crypto'; import path from 'path'; import { fileURLToPath } from 'url';
const ROT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ISS = '08e19ca3-bbeb-4a09-8096-06f1e3eb6e4b', KID = '94H7H2CY53', APP = '6851409504';   // Home Makeover: Fix & Flip
const NAMN = 'First image: map or before-after', VARIANT = 'Map first', ORDNING = [6, 1, 2, 3, 4, 5], ANDEL = 50;
const SPRAK = { 'en-US': 'en', sv: 'sv', 'de-DE': 'de', 'fr-FR': 'fr', 'es-ES': 'es', it: 'it', 'pt-BR': 'pt', 'nl-NL': 'nl', da: 'da', no: 'nb', fi: 'fi', pl: 'pl', tr: 'tr', id: 'id', ms: 'ms' };
const key = fs.readFileSync(`C:/Users/palss/Downloads/AuthKey_${KID}.p8`, 'utf8');
const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
function jwt() { const n = Math.floor(Date.now() / 1000), h = b64({ alg: 'ES256', kid: KID, typ: 'JWT' }), p = b64({ iss: ISS, iat: n - 60, exp: n + 1100, aud: 'appstoreconnect-v1' }); return `${h}.${p}.${crypto.sign('sha256', Buffer.from(`${h}.${p}`), { key, dsaEncoding: 'ieee-p1363' }).toString('base64url')}`; }
async function call(method, p, body) {
  for (let n = 0; ; n++) {
    const r = await fetch(p.startsWith('http') ? p : 'https://api.appstoreconnect.apple.com' + p, { method, headers: { Authorization: `Bearer ${jwt()}`, 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined });
    const t = await r.text();
    if (r.status === 429 && n < 8) { console.log('(429, väntar)'); await new Promise((res) => setTimeout(res, 60000 + 30000 * n)); continue; }
    if (!r.ok) throw new Error(`${method} ${p} → ${r.status}: ${t.slice(0, 900)}`);
    return t ? JSON.parse(t) : null;
  }
}
async function alla(p) { const ut = []; for (let n = p; n;) { const j = await call('GET', n); ut.push(...(j.data || [])); n = j.links?.next; } return ut; }
const rel = (type, id) => ({ data: { type, id } }), ny = (type, attributes, relationships) => ({ data: { type, attributes, relationships } });
const testen = () => alla(`/v1/apps/${APP}/appStoreVersionExperimentsV2?limit=50`);
const mitt = async () => (await testen()).find((x) => x.attributes.name === NAMN && !['STOPPED', 'COMPLETED'].includes(x.attributes.state));
const varianter = (t) => alla(`/v2/appStoreVersionExperiments/${t.id}/appStoreVersionExperimentTreatments`);
const lokaler = (v) => alla(`/v1/appStoreVersionExperimentTreatments/${v.id}/appStoreVersionExperimentTreatmentLocalizations?limit=50`);
const seten = (l) => alla(`/v1/appStoreVersionExperimentTreatmentLocalizations/${l.id}/appScreenshotSets`);
const cmd = process.argv[2] || 'koll';

if (cmd === 'skapa') {
  const t = await mitt() || (await call('POST', '/v2/appStoreVersionExperiments', ny('appStoreVersionExperiments', { name: NAMN, platform: 'IOS', trafficProportion: ANDEL }, { app: rel('apps', APP) }))).data;
  console.log('✓ testet', t.id, t.attributes.state);
  const v = (await varianter(t)).find((x) => x.attributes.name === VARIANT) || (await call('POST', '/v1/appStoreVersionExperimentTreatments', ny('appStoreVersionExperimentTreatments', { name: VARIANT }, { appStoreVersionExperimentV2: rel('appStoreVersionExperiments', t.id) }))).data;
  console.log('✓ varianten', v.id);
  const har = await lokaler(v);
  for (const [loc, mapp] of Object.entries(SPRAK)) {
    const l = har.find((x) => x.attributes.locale === loc) || (await call('POST', '/v1/appStoreVersionExperimentTreatmentLocalizations', ny('appStoreVersionExperimentTreatmentLocalizations', { locale: loc }, { appStoreVersionExperimentTreatment: rel('appStoreVersionExperimentTreatments', v.id) }))).data;
    const set = (await seten(l)).find((s) => s.attributes.screenshotDisplayType === 'APP_IPHONE_67') || (await call('POST', '/v1/appScreenshotSets', ny('appScreenshotSets', { screenshotDisplayType: 'APP_IPHONE_67' }, { appStoreVersionExperimentTreatmentLocalization: rel('appStoreVersionExperimentTreatmentLocalizations', l.id) }))).data;
    const uppe = await alla(`/v1/appScreenshotSets/${set.id}/appScreenshots`), bufs = ORDNING.map((n) => fs.readFileSync(path.join(ROT, 'app/store/skarmbilder', mapp, `iphone69-${n}.png`))), md5 = bufs.map((b) => crypto.createHash('md5').update(b).digest('hex'));
    if (uppe.length === 6 && uppe.every((u, i) => u.attributes.sourceFileChecksum === md5[i])) { console.log(`= ${loc}: bilderna är redan uppe`); continue; }
    for (const u of uppe) await call('DELETE', `/v1/appScreenshots/${u.id}`);
    for (const [i, buf] of bufs.entries()) {
      const r = (await call('POST', '/v1/appScreenshots', ny('appScreenshots', { fileName: `karta-${i + 1}.png`, fileSize: buf.length }, { appScreenshotSet: rel('appScreenshotSets', set.id) }))).data;
      for (const op of r.attributes.uploadOperations) { const u = await fetch(op.url, { method: op.method, headers: Object.fromEntries(op.requestHeaders.map((h) => [h.name, h.value])), body: buf.subarray(op.offset, op.offset + op.length) }); if (!u.ok) throw new Error(`uppladdningen: ${u.status}`); }
      await call('PATCH', `/v1/appScreenshots/${r.id}`, { data: { type: 'appScreenshots', id: r.id, attributes: { uploaded: true, sourceFileChecksum: md5[i] } } });
    }
    console.log(`✓ ${loc}: 6 bilder, kartan först`);
  }
}
if (cmd === 'skicka') {
  const t = await mitt(); if (!t) throw new Error('kör skapa först');
  const utkast = (await alla(`/v1/reviewSubmissions?filter[app]=${APP}&filter[platform]=IOS&limit=50`)).filter((r) => r.attributes.state === 'READY_FOR_REVIEW');
  let rs = null; for (const u of utkast) if (!(await alla(`/v1/reviewSubmissions/${u.id}/items`)).length) rs = u;   // bara ett tomt utkast återanvänds
  rs ||= (await call('POST', '/v1/reviewSubmissions', ny('reviewSubmissions', { platform: 'IOS' }, { app: rel('apps', APP) }))).data;
  await call('POST', '/v1/reviewSubmissionItems', ny('reviewSubmissionItems', undefined, { reviewSubmission: rel('reviewSubmissions', rs.id), appStoreVersionExperimentV2: rel('appStoreVersionExperiments', t.id) }));
  await call('PATCH', `/v1/reviewSubmissions/${rs.id}`, { data: { type: 'reviewSubmissions', id: rs.id, attributes: { submitted: true } } });
  console.log('✓ testet skickat till granskning, inskick', rs.id);
}
if (cmd === 'starta') { const t = await mitt(); await call('PATCH', `/v2/appStoreVersionExperiments/${t.id}`, { data: { type: 'appStoreVersionExperiments', id: t.id, attributes: { started: true } } }); console.log('✓ startat'); }
for (const t of await testen()) {
  console.log(t.id, JSON.stringify(t.attributes));
  if (cmd === 'koll') for (const v of await varianter(t)) for (const l of await lokaler(v)) for (const s of await seten(l)) console.log(' ', v.attributes.name, l.attributes.locale, s.attributes.screenshotDisplayType, (await alla(`/v1/appScreenshotSets/${s.id}/appScreenshots`)).map((x) => x.attributes.assetDeliveryState?.state).join(' '));
}
