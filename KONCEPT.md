# Home Makeover: Fix & Flip

*Husrenovering (köp, rensa, reparera, inred, sälj)* · koncept k-202612221157-2 från Studions konceptfabrik, släppt i produktion av Carl 2026-12-24 00:24:31

**Carls kommentar vid släppet:** Gör detta i pixel grafik dröm gården med opus 5.6

> Köp förfallna hus för en spottstyver, rensa, laga och inred dem rum för rum, och sälj dem till köpare med egna önskemål.

Du är en ung renoverare i en liten kuststad full av glömda hus: en sjöbod, ett torp, en stadsvåning och en gammal fyr. Varje hus har en historia och en köpare som väntar, som en barnfamilj som vill ha ett lekrum eller en konstnär som vill ha ljus. Pengarna från varje försäljning ger dig verktyg, verkstad och större hus.

## Namn och sökord
Undertitel: **Fix, Decorate & Sell Homes**. Hette tidigare House Flip: Cozy Renovation. «Home Makeover: Fix & Flip» innehåller sökordet «home makeover»: de tio första träffarna i App Store har 2,0 mn betyg tillsammans, och 5 av dem har över 100 000. Det ger 41 poäng, mot 39 för «Renovation Tycoon: Pixel Home».

Sökord: house flip, home makeover, renovation, home design, fix up, decorate house, house design

## Grafikstilen (jämförelse, 1–5)
- pixel: genre 4, målgrupp 3, sticker ut 5, bygga 5 = **17** – Rum i genomskärning med tydligt före och efter (damm, sprickor, varmt ljus) går bra att läsa i Drömgården-stilen. Kit.js ger oss möbler, tapeter och figurer snabbt och i samma stil, och ingen i topp 10 ser ut så.
- handmålad: genre 5, målgrupp 5, sticker ut 1, bygga 2 = **13** – Målgruppen för home makeover är van vid glansiga, målade eller renderade rum. Nästan hela topp 10 ser ut så, så vi skulle försvinna i mängden, och hundratals möbler är svåra att hålla i samma stil med bild-AI.
- low poly: genre 4, målgrupp 3, sticker ut 3, bygga 2 = **12** – Rum i 3D med vinklad kamera ger en House Flipper-känsla, men varje möbel och varje trasig del blir en egen Blender-modell. Det kostar mycket arbete i ett spel som lever på mängder av inredning.

## Så spelas det
- Välj ett hus på stadskartan och köp det billigt
- Rensa skräp, sopa damm och riv tapet med svep
- Laga trasiga golv, fönster och rör i korta minispel
- Välj färg, golv och möbler för varje rum
- Visa huset för köparen, som ger stjärnor efter sina önskemål
- Sälj huset och köp ett nytt verktyg eller ett större hus

## Kärnloop
- Rensa ett rum
- Laga det som är trasigt
- Inred efter köparens önskemål
- Sälj och uppgradera verktyg

## Huvudskärmen (skiss)
```
[Meny]  8 450 kr   [Butik]
Torpet  Rum 2/5  [###--]
+--------------------------+
|  ~~ tapet ~~   [fönster] |
|   x skräp   x            |
|      [soffa?]   (spricka)|
|  ___ golv trasigt ___    |
+--------------------------+
Köparen Ingrid vill ha:
 * ljust  * växter  * läshörna
[Sopa][Laga][Måla][Möbler]
[Karta]  [Verktyg]  [Sälj]
```

## Progression
Husen blir större och dyrare: sjöbod, torp, radhus, stadsvåning, villa, herrgård och fyr. Nya verktyg (slipmaskin, kakelsåg, tapetbord) låser upp nya reparationer, och nya stilar (skandinavisk, lantlig, retro) låser upp möbler. Kartan visar alltid nästa hus med pris och vad som saknas.

## Skäl att komma tillbaka
- Ett hus du listat till salu får bud medan du är borta, och det bästa budet väntar i morgon
- Dagens husfynd: ett nytt fallfärdigt hus på kartan varje dag
- Samlingar av möbelstilar ger en bonus när de är fullständiga

## Notiser
- Lokal: «Tre bud väntar på Torpet – det högsta är 12 400 kr»
- Lokal: «Dagens husfynd: en sjöbod vid hamnen»
- Server: «Din kompis har visat sitt nya hus – ge det en stjärna»

## Pengar och drivkrafter
**Kroken** (de första 30 sekunderna: vad får spelaren att börja och fastna): Ett dammigt rum fyllt av skräp syns direkt, och första svepet sopar bort ett moln av damm som avslöjar ett vackert trägolv. Inom 30 sekunder har spelaren rensat rummet och fått sina första mynt för en hittad tavla.

**Loopen** (kärnloopen och varför man spelar en runda till): Rensa, laga, inred, sälj, och se före- och efterbilden sida vid sida. Nästa rum i huset står alltid som «Rum 3/5», och köparens önskelista visar exakt vad som fattas för tre stjärnor.

**Återkomsten** (varför man kommer tillbaka i morgon): Bud på huset kommer in medan du är borta, ett nytt husfynd dyker upp på kartan varje dag och en möbelsamling är nästan komplett. Månadens tema (julhus, sommarstuga) ger egna möbler.

**Så tjänar vi pengar** (köpen, priserna och modellen): Startpaket 29 kr, Stilpaket 39 kr, Proffsverktyg 59 kr, Myntkista 99 kr och Allt 249 kr. Inga annonser och ingen spårning.

**Varför man köper** (vad som får spelaren att vilja köpa, och i vilket ögonblick köpet erbjuds): Köpet visas när köparen önskar en stil spelaren saknar, när nästa hus på kartan kostar lite mer än kassan och när ett stort hus har många sprickor. Startpaketet kommer en gång efter första försäljningen.

**Längre fram med köp** (hur köpen tar spelaren längre fram utan att det blir orättvist): Köpen ger möbler att välja bland och snabbare reparationer, men stjärnorna kommer från att uppfylla köparens önskemål, inte från att betala. Alla hus, verktyg och stilar går att nå gratis.

## Så får vi folk att betala
Spelet är gratis och tjänar pengar på möbelstilar, verktyg som gör jobbet snabbare och mynt. Spelaren vill betala för att inreda exakt som hen vill och för att komma till de stora husen fortare.

- Startpaket (29 kr): Guldsopkvast, 5 000 mynt och retrostilen – erbjuds: En gång efter första sålda huset, från pass 3, gäller i 72 h
- Stilpaket (39 kr): En hel möbelstil (till exempel Lantlig) med 30 möbler – erbjuds: När en köpare önskar en stil som spelaren saknar
- Proffsverktyg (59 kr): Alla reparationer går dubbelt så fort för alltid – erbjuds: I verktygsboden och efter tredje huset
- Myntkista (99 kr): 60 000 mynt (bäst värde) – erbjuds: I butiken och när nästa hus på kartan är för dyrt
- Allt (249 kr): Alla stilar, proffsverktyg och 100 000 mynt – erbjuds: Som jämförelse överst i butiken

Första erbjudandet: Startpaketet visas tidigast i pass 3, efter första sålda huset. Inga annonser och ingen spårning: alla hus och stilar går att nå med mynt från sålda hus, köpen ger bara fler val och fart.

## Balansplan
Alla siffror står i `spel/js/balans.js` och är framräknade så här. Spelaren i räkningen spelar tre pass om sju minuter varje dag och köper inget.

- **Tempot:** ett rum tar 1–3 min att göra klart. Ett hus har 2–4 rum, alltså 3–10 min. Ett sålt hus ger ungefär tre gånger det man lade ut.
- **Mynten:** 86 % kommer från sålda hus, 9 % från skräp och gömda saker, 5 % från uppdrag och gåvor.
- **Nivåerna** bygger på rykte, alltså stjärnor gånger rum. Ryktet går inte att köpa. Därför sätter det farten, även för den som betalar.

| Mål | Så är det räknat |
|---|---|
| Första belöningen | 12–14 s: första skräpet ger mynt |
| Första uppgraderingen | 4,6 min: kvasten för 70 mynt |
| Tid mellan köpen | nio av tio inom 72 s. Färg, möbler och hus räknas som köp |
| Något nytt | varje dag i 14 dagar, se listan i Funktionsplanen |
| Allt upplåst | dag 25–26 |
| Bortavaro | buden växer från 82 till 100 % av husets värde, 0,1 gånger det man tjänar genom att spela |
| Den som köper | högst 1,2 gånger fortare: dag 23 med Allt |
| Väntan | högsta budet tar 60 s, 10 min, 45 min, 2 h och 6 h. Under tiden: nästa hus, dagens husfynd, uppdrag, verktyg och hyllan |
| Hoppa över väntan | finns inte. Man kan alltid sälja direkt för ett lägre bud |
| Erbjudanden | högst ett per pass, räknat över alla sorter |

## Köpplan
| Köp | Ger | Svarar på | Visas när | Gratisvägen |
|---|---|---|---|---|
| Startpaket 29 kr | guldkvast, retrostilen, 5 000 mynt | man har sålt sitt första hus och vill ha mer fart | en gång, från pass 3, i 72 h | retro köps för 9 000 mynt, kvasten uppgraderas i verktygsboden |
| Stilpaket 39 kr | Nordisk, Lantlig och Kust | köparen önskar en stil man saknar | i stilens ruta | 900, 3 200 och 24 000 mynt |
| Proffsverktyg 59 kr | halverade reparationer | många skador i stora hus | i verktygsboden | hammaren uppgraderas i fem steg |
| Myntpåse 10 kr | 5 000 mynt | det fattas lite | när mynten inte räcker | några sålda hus |
| Myntkista 99 kr | 60 000 mynt | nästa hus eller stil är för dyr | när mynten inte räcker, och i butiken | sålda hus |
| Allt 249 kr | alla stilar, proffsverktyg, 100 000 mynt | man vill ha allt på en gång | överst i butiken | allt ovan |

Myntpåsen fanns inte i konceptet. Den är tillagd så att det finns ett litet köp när bara lite fattas.

## Funktionsplan
Dagen gäller för en vanlig spelare som inte köper något. Varje dag finns också ett nytt husfynd med en egen historia och en minnessak, i 14 dagar.

| Dag | Nytt |
|---|---|
| 1 | sjöboden, torpet, tre köpare, verktygsboden, nordisk stil, uppdrag |
| 2 | radhuset, skylten, det egna huset med första rummet |
| 3 | stadsvåningen, lantlig stil, ny köpare |
| 4 | retrostilen, ny köpare |
| 5 | andra egna rummet, ny köpare |
| 6 | ny köpare, nytt husfynd |
| 7 | villan, kuststilen, stora gåvan |
| 8 | tredje egna rummet, ny köpare |
| 9 | ny köpare, nytt husfynd |
| 10 | nivå 9, ny köpare |
| 11 | ny köpare, nytt husfynd |
| 12 | botanisk stil, ny köpare |
| 13 | fjärde egna rummet, ny köpare |
| 14 | herrgården, sista minnessaken och den fulla hyllan |

**Dag 21 och framåt:** kunglig stil, fyren, det egna husets sista tre rum, alla verktyg till steg fem, mästarstjärnor efter nivå 12, drömsaken hos varje köpare och gåvor till kompisar.

## Stil
Grafikstil: **pixel** – Pixel får högst summa (17 mot 13 och 12): den sticker ut helt mot topp 10, som domineras av glansiga renderade rum, och den är snabbast att bygga när spelet behöver hundratals möbler, tapeter och skadade varianter. Varm, mysig pixelgrafik passar fantasin om en kuststad och lockar även dem som tröttnat på match-3-renoveringarnas likriktade utseende. (pixelstilen: C:\Users\palss\.claude\rules\pixelstil.md)

Drömgården-stilen. Huset syns i genomskärning ett rum i taget, snett uppifrån. Före: grått-brunt damm, trasig tapet, spindelväv och sprickor. Efter: varmt trägolv, mönstrade tapeter, växter, lampor som lyser gult och mysiga möbler. Renoveraren har overall och keps, och köparna har egna kläder och en pratbubbla.

Palett: #2a1c1e, #8a6a4a, #fff8ec, #e8a04c, #6aa88a

## Ljud
Akustisk gitarr och ukulele från ACE-Step, lugnt och glatt. Kvasten sveper, tapeten rivs, hammaren knackar och penseln smackar. En kort fanfar spelas när huset säljs.

## Motor
Ny, men med kit.js från Drömgården och rensa- och reparationslogiken från Tidy Up och Fix It Shop.

## Konkurrensen i App Store (App Store-data)
- Property Brothers Home Design (Storm8 Studios LLC): 521753 betyg, 4.7★, Free
- Design Home™: House Makeover (Crowdstar LLC): 518402 betyg, 4.6★, Free
- My Home - Design Dreams (ZenLife Games Pte. Ltd.): 433582 betyg, 4.7★, Free
- Redecor - Home Design Game (Reworks Oy): 271942 betyg, 4.7★, Free
- House Flipper Home Design (PLAYWAY SPOLKA AKCYJNA): 190683 betyg, 4.7★, Free

## Risker
- Många möbler och rumstyper att rita, så stilpaketen måste börja små
- Minispelen för reparation får inte bli enformiga
- Liknar Tidy Up om försäljning och köparnas önskemål inte bärs fram tydligt

## Varför
Home design och house flip söks mycket och spelarna köper gärna stilar, och ett mysigt pixelspel i genren har nästan inga konkurrenter.

Konceptsidan med bilder: tornet → Studio → Öppna sidan
