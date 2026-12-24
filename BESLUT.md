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
@@TABELL@@
