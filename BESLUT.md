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

## 1.0.2: rapportvalet, del 1 (25 dec 2026)
Alla 28 förslag är valda. Ordning: 1.0.2 = UX, spelmoment, animationer, p1, p2, p4 · 1.0.3 = s1–s4 · 1.0.4 = s5, s6, p5 · p3 i App Store Connect.
- **u1** Hyllan har tre rutor per rad och hela namn på två rader. Alla 14 syns utan att rulla på 390×844.
- **u2** Raden i verktygsboden blir grön med «Klart!» i stället för ett besked ovanpå den.
- **u3** En mätare på kartan: stjärnan med nivån sitter ihop med nästa mål. Stapeln är gul när målet är mynt.
- **u4** Klart sitter uppe till höger i panelen.
- **u5** Önskemålen och möblerna har namn. Rummet glider upp när saken längst fram väljs, så att panelen inte skymmer den.
- **u6** Verktygen säger vad de gör. Skrapans nivå 2 och 4 gjorde ingenting förut, nu når skrapan längre. Priserna är oförändrade.
- **u7** «Återställ köp» i menyn återställer direkt och svarar.
- **u8** Rubriken är alltid «Sålt!» och minnessaken har en egen rad.
- **m1** «Byt något i rummet» bredvid Nästa rum, med vad som saknas på listan.
- **m2** Guiden visar den hemliga drömmen i första husets sista rum.
- **m3** Tipsen står i panelen under rummet.
- **a1** Huset byggs om på kartan: tak, fönster, färg och skylt. Snabbare andra gången samma hus säljs.
- **a2** Köparen går fram till varje sak på visningen.
- **a3** Folket går till olika platser och håller avstånd.
- **a4, a5, a6** Ny stil faller ner, nivårutan har stjärna och ljus, köpt hus visar nyckeln.
- **p1** En stil går att prova i ett helt rum före köpet. Provet är gratis.
- **p2** Proffsverktyg erbjuds en enda gång, efter minst 10 reparationer och från pass 3. Högst ett erbjudande per pass gäller alla erbjudanden.
- **p4** Nya händelser: `erbjudande_nej`, `rum_klart`, `forsta_lagning`, `stjarnor_1–3`, `drom_hittad`, `stil_provad`.
- **Balansen**, `krav.mjs homemakeover` 25 dec: «I BALANS: Home Makeover: Fix & Flip – 17 av 20 mål klaras», 3 är inte aktuella, 0 missar.
- **Prov:** guide, hoppa, omstart, köp, köpskydd, spela, det nya och menyer på 15 språk i tre telefoner. 0 fel.

## 1.0.3 – Månadens hus, beställningar, andra hyllan och trädgården (25 dec 2026)
- **s1** Månadens hus: ett eget hus per månad med två rum, samma för alla. Årstidens tre möbler går att använda där och sedan i det egna huset. Huset ligger kvar i albumet. Från nivå 2, när två hus är sålda. Nytt hus första dagen i månaden.
- **s2** Dagens beställning: ett villkor på nästa hus (tapet, stil, önskemål eller liten budget). Ger 20 % mer betalt. Missar man den händer ingenting. Från nivå 3.
- **s3** 14 nya minnessaker på hylla 2, som börjar när hylla 1 är full. En full hylla ger 6 %.
- **s4** Trädgården: tre korta moment före visningen (gräs, staket, blommor). Frivilligt, ger 6 % mer betalt. Från nivå 3.
- **Balansen**, `krav.mjs homemakeover` 25 dec 20:51 UTC: «I BALANS: Home Makeover: Fix & Flip – 17 av 20 mål klaras», 3 är inte aktuella, 0 missar.
- **Prov:** det nya provet `manad` på 15 språk, menyer på 15 språk och hela sviten. 639 texter på 15 språk.

## 1.0.4 – Ön, veckans rum och årstidsstilarna (25 dec 2026)
- **s5** Bron går till en ö med fyra nya hus: husbåten, växthuset, kvarnen och observatoriet, nivå 13–16 (75 000, 110 000, 160 000 och 235 000 mynt). Spelet har nu 16 nivåer. Mästarstjärnorna räknas som förut för den som redan har dem.
- **s6** Veckans rum: ett nytt tema varje måndag, samma för alla. Man inreder rummet, får 15 % i gåva och ser kompisarnas rum. Kompisarna ger stjärnor. Finns från nivå 3. Servern sparar bara vilka möbler som valts, ingen text och ingen bild.
- **p5** Vinterstilen: 90 000 mynt på nivå 10, eller som köp för $1.99 (mitt val: samma nivå som de andra småköpen). Köpet visas först när App Store svarar med ett pris, alltså när Apple har godkänt det. Våren, sommaren och hösten är ritade och släpps 1 mars, 1 juni och 1 september 2027. «Hela verkstaden» ger alla stilar, även till den som redan har köpt den.
- **Rättat:** i «Mitt eget hus» gick det inte att trycka på en annan plats i rummet. Felet fanns sedan 1.0.
- **Balansen**, `krav.mjs homemakeover` 25 dec 21:37 UTC: «I BALANS: Home Makeover: Fix & Flip – 18 av 21 mål klaras», 3 är inte aktuella, 0 missar. Mätperioden är ändrad från 30 till 60 dagar, eftersom allt nu är upplåst dag 51 (förut dag 27).
- **Prov:** det nya provet `vecka` på 15 språk, menyer på 15 språk och hela sviten. 681 texter på 15 språk. Köpprovet 6 av 6.
- **p3** PPO-test av första bilden: före och efter (dagens) mot kartan först, samma sex bilder i annan ordning på 15 språk. Hälften av besökarna ser varianten. Skickat till Apple 25 dec 22:51, inskick b1433dfc. Startas med `node asc/asc-ppo.mjs starta` när det är godkänt.
- **Inskick:** 1.0.4 (bygge 4) skickad till App Review 25 dec 22:54 med köpet Vinterstilen, inskick 20df5dde. Släpps direkt efter godkännande. Bygge 4 finns i TestFlight (IN_BETA_TESTING, Carl INSTALLED). Inskickskollen: 0 fel. Likhetskollen: högst 23 % (gränsen är 30 %).
