// Texterna: L([engelska, svenska]). De 13 andra språken slår upp den engelska texten i i18n/<språk>.js, och saknas den visas engelskan.
// Språket bestäms en gång vid start: ?lang= (prov och skärmbilder), spelarens val, telefonens språk. Ett byte laddar om sidan.
const SPRAK = { en: 'English', sv: 'Svenska', de: 'Deutsch', fr: 'Français', es: 'Español', it: 'Italiano', pt: 'Português', nl: 'Nederlands', da: 'Dansk', nb: 'Norsk', fi: 'Suomi', pl: 'Polski', tr: 'Türkçe', id: 'Bahasa Indonesia', ms: 'Bahasa Melayu' };
const VAL = 'homemakeover.sprak', AVEN = { no: 'nb', nn: 'nb', in: 'id' }, finns = (k) => Object.hasOwn(SPRAK, k);
const sparat = () => { try { return localStorage.getItem(VAL); } catch { return null; } }, telefonens = () => (navigator.languages?.length ? navigator.languages : [navigator.language || 'en']).map((x) => x.toLowerCase().split('-')[0]).map((x) => AVEN[x] || x);
export const LANGS = Object.entries(SPRAK);
export const LANG = typeof window === 'undefined' ? 'en' : [new URLSearchParams(location.search).get('lang'), sparat(), ...telefonens()].find((k) => k && finns(k)) || 'en';
const ordbok = LANG === 'en' || LANG === 'sv' ? {} : await import(`./i18n/${LANG}.js`).then((m) => m.default, () => ({}));
export const langName = (k = LANG) => SPRAK[k] || SPRAK.en;
export function setLang(k){ if(k === LANG || !finns(k)) return; try { localStorage.setItem(VAL, k); } catch { /* fullt */ } const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u); }
const valj = ([en, sv]) => LANG === 'sv' ? sv : ordbok[en] ?? en;
// {0}, {1} byts mot värdena; mellanslag i tusental får inte brytas över två rader
export const L = (text, ...varden) => varden.reduce((s, v, i) => s.replaceAll(`{${i}}`, () => v), (Array.isArray(text) ? valj(text) : String(text ?? '')).replace(/(\d) (?=\d{3})/g, '$1\u00a0'));
