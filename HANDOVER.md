# Home Makeover: Fix & Flip – överlämning

Bundle `io.eightbitcat.homemakeover`, Apple ID 6851409504, repo `8bitcat/home-makeover-fix-flip` (publikt, Pages = startsida,
integritet, support och senare version.json). Server: egna servern sedan 24 dec (inte Cloudflare), https://makeover.8bitcat.io, driftsätts med `bash tools/server-deploy.sh`.
Koncept, balansplan, köpplan och funktionsplan: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
**25 dec 2026: 1.0 (bygge 2) är ute i App Store i 174 länder (inte Kina), och självuppdateringen 1.0.1 är släppt.**
- **1.0.1:** all musik och alla effekter gjorda i kod (0 ljudfiler i paketet) och rättningarna 5bca98c: huset låser sig inte om appen stängs under
  visningen, och guidens ruta täcker inte dammet. `version.json` på Pages svarar 1.0.1 och paketets kontrollsumma stämmer.
  Den som hämtar 1.0 hör AI-ljuden tills uppdateringen har laddats ner och spelet har startats om.
- **Prov före släppet:** guide, hoppa, kop och spela, 63 prov och 0 fel. I BALANS, 17 av 20 mål och 3 inte aktuella. Köpskyddet och mätningen är med.
- **Bygge 3** i TestFlight har samma rättningar. Carl står som INSTALLED.
- **Inte kontrollerat:** att uppdateringen byts in på en riktig iPhone, och ett riktigt köp.
- Hela spelet är omritat i Drömgården-stilen med Opus 5.6. Före och efter: https://kingensdator.taildec823.ts.net/rapport/home-makeover-fix-flip-omritning/

## NÄSTA STEG
**Apprapporten** är klar sedan 25 dec: https://kingensdator.taildec823.ts.net/rapport/home-makeover-fix-flip/. Vänta på vad Carl kryssar i (tornet skickar valet hit). Förslagen byggs sedan som 1.0.2: `node tools/slapp.mjs 1.0.2 "…"`.
- AI-ljuden ligger i `ljud-ej-godkant/`, som inte byggs med. `app/build.mjs` stoppar bygget om en ljudfil följer med. Fråga inte Carl om AI-ljudet.

## Så här gör man
- **Bygga:** `node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs ny --ko bygg …`, sedan `kor <jobb> -- wsl.exe -d Ubuntu -- bash
  /mnt/c/GamesProjects/home-makeover-fix-flip/ios-linux/bygg.sh makeover <version>` (med `MSYS_NO_PATHCONV=1`).
- **Prova:** `node tools/testa.cjs guide|hoppa|menyer|kop|spela [bredd höjd]`, med `SPRAK=sv,de` för språken och `WEBKIT=1` för Safaris motor.
  Servern: `node server/test.mjs`.
- **Balansen:** alla siffror står i `spel/js/balans.js`. Ändras något i `spel/js`: kopiera mappen till
  `C:\GamesProjects\balansagenten\kopior\homemakeover\js`, kör `node agent.mjs homemakeover --fron 3 --samtidigt 2` och
  `node krav.mjs homemakeover`. Den ska svara I BALANS före varje bygge.
- **Texter:** skrivs som `L(['English', 'Svenska'])`. Kör `node tools/texter.mjs`, fyll i de 13 filerna i `spel/js/i18n/` och kolla med
  `node tools/i18n-koll.mjs <språk>` (0 fel). Servernotiserna: `app/push-<språk>.json`, sedan `node tools/push-texter.mjs` och `bash tools/server-deploy.sh`.
- **Butiksbilder:** `node tools/storebilder.cjs alla` (eller `iap`), sedan `node asc/asc-app.mjs bilder --om`.
- **Likhetskoll före varje inskick:** `python D:/GamesProjects/mobilfabriken/ios-linux/likhetskoll.py spel <det andra spelets spel>`.

- **Före- och efterbilder:** `node tools/omritning.cjs efter [scen,scen]`, sedan `python tools/tornsida.py`. **Ljudet:** `node tools/ljudprov.cjs`.
- **Rita:** `yta.js` (`slipa`, `mjuk`, `plankor`) ger ljuskant, skugga och ådring. Prova delar med `node tools/ark.cjs "v=mobler" ut.png b h`.

## Fällor
- **Redigera `spel/`, aldrig `app/www/`**, som är byggets kopia.
- **`&` i appnamnet:** `forbered.sh` gör om det till `&amp;` för Info.plist. Under ikonen står bara «Home Makeover».
- **Pushen i `slapp.mjs`** kan ta över en minut. Kolla `git ls-remote origin` innan du kör något igen.
- **429 från Apple:** nyckeln delas av alla spel. Verktygen väntar och fortsätter själva, så döda dem inte.
- **Typsnittet Jersey10** saknar tecken som ± ★ ▼. Rita dem som ikoner.
- **Inte provat:** spelet på en riktig iPhone, ljuden med öronen och texterna av någon som har språken som modersmål.

## Öppna frågor
Inga till Carl.

## Bevis
Prov, balans, köp och inskick: `BESLUT.md`. Före och efter omritningen: tornsidan ovan. Läget hos Apple: `node asc/asc-app.mjs koll`.
