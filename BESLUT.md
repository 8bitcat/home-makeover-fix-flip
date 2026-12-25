# Beslut – Home Makeover: Fix & Flip

Varje rad är ett rekommenderat val som jag tog utan att fråga (uppdraget 2026-12-24). Allt är byggt med Opus 5.6 i Drömgården-stilen.

## Spelet
- **Koden:** verktygen (bygge, App Store, server, köp, statistik) kommer från Salon Tycoon. Spelkoden är ny. Likheten mot andra 8bitcat-spel är högst 27 % (gränsen är 30 %).
- **Ett rum i taget:** sopa och plocka, laga, välj tapet och golv, inred. Alla fyra stegen görs med fingret i rummet.
- **Sju hus:** sjöboden, torpet, radhuset, stadsvåningen, villan, herrgården och fyren.
- **Sju stilar och 43 möbler.** Alla möbler finns i alla stilar.
- **Drömsaken:** varje köpare antyder en hemlig önskan. Den ger 12 % mer betalt.
- **Buden** växer från 82 till 100 % på 1 min–6 h. Man kan alltid sälja direkt. Ingen väntan går att betala bort.
- **Räcker inte mynten till möblerna** skrivs det på en nota som dras från försäljningen. Spelaren kan alltså aldrig fastna.
- **Dagens husfynd:** ett litet hus med egen historia och en minnessak, 14 stycken.
- **Mitt eget hus** från nivå 5: sju rum som bara är spelarens.
- **En missad dag** tar ingenting. Dagarna räknas bara uppåt.
- **Myntpåsen (10 kr)** är tillagd, så att det finns ett litet köp. Övriga priser är konceptets.
- **Startpaketet** visas från pass 3 efter första försäljningen, i 72 timmar på riktigt. Det kommer aldrig tillbaka.
- **Myntens pris i pengar** («60 000 = 99 kr») står i verktygsboden, stilarna och det egna huset.
- **Före och efter** i albumet har ett reglage att dra i. Reklamtexten lovar det.
- **Temamånader** (julhus, sommarstuga) från konceptet är inte med i 1.0. De passar som en uppdatering.
- **Namnet på telefonen** är «Home Makeover», eftersom hela namnet inte får plats under ikonen.
- **Undertitel:** «Fix, Decorate & Sell Homes» från konceptet. Svenska: «Rusta upp, inred och sälj hus».
- **Översättningarna** (13 språk) är inte lästa av någon med språket som modersmål.
- **Ljuden** väljs på mått (längd, nivå, tystnad) och är inte provlyssnade.

## Balansen
Mätt med balansagenten 2026-12-24 (`node agent.mjs homemakeover --fron 3 --samtidigt 2`, sedan `node krav.mjs homemakeover`):

```
I BALANS: Home Makeover: Fix & Flip – 17 av 20 mål klaras (mätt 2026-12-24 01:06 UTC)
– Inte aktuellt: Hoppa över väntan: Ingen väntan går att betala bort. Buden växer av sig själva och spelaren kan alltid sälja direkt
– Inte aktuellt: Första hoppet är gratis: Ingen väntan går att betala bort, så det finns inget hopp
– Inte aktuellt: Gratisspelaren tjänar in ungefär hälften av valutan: Spelet har ingen egen köpvaluta. Mynten är samma mynt som man tjänar på varje hus
```

Första belöningen 12 s, första uppgraderingen 4,6 min, nytt alla 14 dagar, allt upplåst dag 25, köparen högst 1,1 gånger fortare.

## Kontroll före inskick
Kört 2026-12-24 med `node tools/testa.cjs` (riktiga tryck, 390×844, 430×932 och 375×667, 59 punkters notch och 34 punkters hemlinje avdragna)
och med Safaris motor (`WEBKIT=1`).

| Regel | Resultat |
|---|---|
| 1c, K14, K15 guiden: riktiga knappar, nedtonat, fel tryck skakar, hoppa över, öppna igen, fortsätter efter omstart | ✓ 39 prov i tre storlekar |
| K1 minst 44 punkter, K2 inom säkra ytan, inget bakom något annat | ✓ mätt i alla menyer på 15 språk |
| K3 text under ikoner, K4 texten får plats | ✓ mätt på 15 språk, 0 fel |
| K5 inget skymmer, K6 långa listor tonas ut, K7 stäng | ✓ sett på bild |
| K8 paus | ✓ menyn stannar spelet och allt sparas direkt. Ingen klocka går i spelet |
| K9 en ruta i taget, högst en öppnas själv | ✓ |
| K10 nästa mål med siffror, K11 låst säger varför och pekar på lösningen, K12 nytt används direkt | ✓ |
| K13 första passet | ✓ skräpet ligger klart direkt, första mynten inom 12 s, inga kriser, «Spola fram» vid visningen |
| K16–K20 övergångar, mynt som flyger, firande, figurer som går, skak vid fel | ✓ filmat och granskat |
| K21 händelser i statistiken | ✓ kollat i proven |
| K22–K23 köp vid brist högst en gång per pass, aldrig i guiden, inga erbjudanden i pass 1, startpaket från pass 3 | ✓ |
| K24 alla köp och «Återställ köp» syns utan att rulla på 390×844 | ✓ mätt på 15 språk |
| K25 prickar, K26 egen notisfråga och betygsfråga vid glada tillfällen | ✓ |
| K27 rubrik på alla butiksbilder, den första visar före och efter | ✓ 90 bilder |
| Köp: varje vara provköpt, avbrutet köp, fel, återställning | ✓ 15 + 9 prov (`kop`, `appstore`) mot en låtsad App Store. Riktigt provköp görs i TestFlight |
| Likhet mot våra andra spel (4.3a), gränsen är 30 % | ✓ högst 27 % |
| Prisord i metadata, tredjepartsmaterial, extern hårdvara, ATT | ✓ inget |
| Servern: kompisar, gåvor, notiser, Apples nyckel | ✓ servertestet godkänt |

## Omritningen (24 dec 2026, Opus 5.6)
- Allt är omritat före 1.0: kartan, rummen, 43 möbler i sju stilar, figurerna, reparationerna, ikonerna, menyramarna, appikonen, startbilden och butiksbilderna. Tornsidan har 50 par.
- Köpskyddet (`kopskydd.js`) är med från början, och pluginet sparar sena köp tills spelet lyssnar.
- Likheten mot Salon, Pet Shop och Director Life blev 31–32 % med köpskyddet (gränsen är 30 %). Ljudsystemet och språkvalet skrevs därför om som egen kod. Nu högst 28 %.
- Ljuden i bygge 2 är gjorda med lokal AI och inte godkända av Carl. 1.0.1 ersätter dem med musik och 30 effekter gjorda i kod (`spel/js/ljud.js`) och släpps när 1.0 är godkänd.
- Prov efter omritningen: guide, hoppa över, köp, köpskydd, spela, menyer på 15 språk, Safaris motor, servern. 0 fel. Balansen: I BALANS, 17 av 20 mål, 3 är inte aktuella.

## Inskicket
- **24 dec 2026 05:50:** 1.0 (bygge 2) skickad till App Review med alla sex köpen, inskick 82f27bf3. WAITING_FOR_REVIEW, släpps direkt efter godkännande, 174 länder (inte Kina).
- **Apprapporten** beställs i tornet när Carl har tackat ja till TestFlight (läget var INVITED vid inskicket).
- **25 dec 2026:** 1.0 godkänd och ute (READY_FOR_SALE). Självuppdateringen 1.0.1 släppt samma kväll: ljud gjort i kod och två rättningar. Släppskriptets spärr frågar nu App Store utan cache.
- **25 dec 2026:** Apprapporten beställd i tornet.
- **25 dec 2026:** Apprapporten klar: https://kingensdator.taildec823.ts.net/rapport/home-makeover-fix-flip/ (28 förslag, 27 som självuppdatering). Ingen kod ändrad. Balans 17 av 20 mål, 0 missar, så inget till balans fixaren. Rapportverktygen: `kontrolltorn/app/rapporter/_verktyg/makeover/` (`sida.py` bygger sidan).
