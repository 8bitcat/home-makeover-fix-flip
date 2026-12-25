// ALLA siffror i spelet: priser, inkomster, tider, nivåkrav, belöningar och erbjudanden. Ändras här och ingen annanstans.
// Mäts med balansagenten (C:\GamesProjects\balansagenten, spel homemakeover). Varje ändring kräver en ny mätning.
export const SMUTS = {                      // hur mycket det finns att göra i ett rum, per hustyp (0–10)
  skrap: [5, 6, 7, 8, 9, 10, 11, 11, 11, 12, 12],           // saker att plocka
  lager: [1, 1, 1, 2, 2, 2, 3, 3, 3, 3, 3],             // hur många gånger dammet måste sopas
  remsor: [2, 3, 3, 4, 4, 5, 5, 5, 5, 5, 5],            // tapetremsor att riva
  skador: [[1, 1], [1, 2], [2, 2], [2, 2], [2, 3], [2, 3], [3, 3], [3, 3], [3, 3], [3, 3], [3, 3]],   // reparationer per rum, minst och mest
};
//            pris att köpa   värde vid full pott   möbelpris   byggnadens nivå   väntan på högsta budet (s)
export const HUS = {
  sjobod:   { rum: 2, pris: 120,    varde: 520,     mobel: 14,   niva: 1,  vanta: 60 },
  torp:     { rum: 2, pris: 360,    varde: 1250,    mobel: 30,   niva: 2,  vanta: 600 },
  radhus:   { rum: 3, pris: 1100,   varde: 3500,    mobel: 58,   niva: 4,  vanta: 2700 },
  vaning:   { rum: 3, pris: 2600,   varde: 7200,    mobel: 110,  niva: 6,  vanta: 7200 },
  villa:    { rum: 4, pris: 6000,   varde: 16500,   mobel: 200,  niva: 8,  vanta: 21600 },
  herrgard: { rum: 4, pris: 13000,  varde: 32000,   mobel: 380,  niva: 10, vanta: 21600 },
  fyr:      { rum: 4, pris: 48000,  varde: 92000,   mobel: 900,  niva: 12, vanta: 21600 },
  // ön på andra sidan bron
  husbat:   { rum: 4, pris: 75000,  varde: 138000,  mobel: 1250, niva: 13, vanta: 21600 },
  vaxthus:  { rum: 4, pris: 110000, varde: 196000,  mobel: 1700, niva: 14, vanta: 21600 },
  kvarn:    { rum: 4, pris: 160000, varde: 278000,  mobel: 2350, niva: 15, vanta: 21600 },
  observ:   { rum: 4, pris: 235000, varde: 396000,  mobel: 3200, niva: 16, vanta: 21600 },
};
export const HUSID = Object.keys(HUS);
// rykte som krävs för varje nivå (1–16). Rykte = stjärnor × rum, +2 för drömsaken, +3 för dagens husfynd
export const NIVAKRAV = [0, 6, 20, 46, 88, 148, 228, 335, 490, 700, 970, 1320, 1560, 1840, 2160, 2520];
export const DROMRYKTE = 2, FYNDRYKTE = 3;
// försäljningen: andel av värdet per stjärna, bonusar, och buden som växer tills köparen bjuder högst
export const STJARNA = [0, .55, .78, 1], DROM = .12, STILBONUS = .1, STILANDEL = .5;
export const BUD = [.82, .88, .94, 1], MAXSALU = 3;
// möblernas pris: grundpris × sakens faktor × stilens faktor. Färg och golv kostar en del av möbelpriset
export const FARGPRIS = .6, STILPRIS = { enkel: 1, skandi: 1.15, lantlig: 1.15, retro: 1.2, kust: 1.2, botanisk: 1.25, kunglig: 1.4, vinter: 1.3, var: 1.3, sommar: 1.3, host: 1.3 };
export const STILAR = { enkel: [0, 1], skandi: [900, 3], lantlig: [3200, 5], retro: [9000, 6], kust: [24000, 8], botanisk: [60000, 9], kunglig: [180000, 11], vinter: [90000, 10], var: [90000, 10], sommar: [90000, 10], host: [90000, 10] };   // [pris, nivå]
// årstidsstilarna kommer en i taget och ligger sedan kvar för alltid
export const ARSSLAPP = { vinter: '2026-12-01', var: '2027-03-01', sommar: '2027-06-01', host: '2027-09-01' };
for(const s in ARSSLAPP) if(Date.now() < Date.parse(ARSSLAPP[s])) delete STILAR[s];
// verktygen: fem steg. pris[steg] = priset för nästa steg. verkan står i hus.js
export const VERKTYG = {
  kvast:   { niva: 1, pris: [70, 450, 3200, 21000, 95000] },     // bredare borste
  sack:    { niva: 1, pris: [130, 800, 4800, 28000, 115000] },    // tar grannskräpet också
  skrapa:  { niva: 2, pris: [240, 1300, 7000, 36000, 135000] },   // river fler remsor på en gång
  hammare: { niva: 3, pris: [420, 2000, 9500, 45000, 160000] },   // kortare reparationer
  skylt:   { niva: 4, pris: [800, 3000, 13000, 56000, 190000] },   // +3 % på varje försäljning
};
export const SKYLT = .03, SKATT = .01, ALLASKATTER = .06;         // skylten, varje minnessak, varje full hylla
// mynt i rummen: varje skräp ger lite, och en gömd sak per rum ger mer (andel av husets värde)
export const SKRAPANDEL = .0022, GOMDANDEL = .02, FORSTA_TAVLA = 25;
// dagens husfynd (från dag 1, efter första sålda huset): litet hus med en egen historia och en minnessak
export const FYND = { rum: 1, prisAndel: .12, vardeAndel: .55, antal: 14 };
// månadens hus: samma hus för alla, ett per månad, två rum. Dagens beställning: ett villkor på nästa hus. Trädgården: frivillig
export const MANAD = { niva: 2, efter: 2, rum: 2, prisAndel: .2, vardeAndel: .85, rykte: 5 }, BEST = { niva: 3, bonus: .2, luft: 1.15 }, TRADGARD = { niva: 3, bonus: .06 };
// uppdrag och gåva: andel av värdet på det dyraste huset man har öppnat
export const UPPDRAG = [.05, .05, .07], GAVA = [.05, .06, .07, .08, .16, .1, .3], SVITMAX = .5, SVITSTEG = .05;
// mitt eget hus: rum att köpa och inreda precis som man vill. Efter MASTARFRAN (nivå 12) ger var 120:e ryktespoäng en mästarstjärna
export const HEM = { niva: 5, rum: ['vard', 'kok', 'sov', 'bad', 'atel', 'barn', 'lykt'], pris: [2500, 9000, 30000, 90000, 250000, 600000, 1200000] }, MASTARE = 120, MASTARFRAN = 1320;
export const KOMPISGAVA = .04;
// veckans rum: gratis att inreda. Första gången man visar upp det får man en gåva, och sedan lite för varje stjärna från andra
export const VECKA = { niva: 3, gava: .15, stjarna: .01, max: 30 };
// köpen i App Store
export const KOP = { startpaket: 5000, kista: 60000, pase: 5000, allt: 100000, guldkvast: .5, proffs: 2, startPass: 3, startTimmar: 72 };
export const PASSPAUS = 1800;                                     // så lång paus räknas som ett nytt pass (s)
// ungefärliga handtider, bara för mätningen och texten «ungefär 3 min kvar». Provspelade i Playwright (BESLUT.md)
export const TID = { skrap: 1.0, damm: 9, remsa: 1.5, skada: 9, farg: 7, mobel: 4.5, byte: 6, visning: 14, karta: 12, tradgard: 24 };
