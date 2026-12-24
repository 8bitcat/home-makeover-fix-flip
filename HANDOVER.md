# Home Makeover: Fix & Flip – överlämning

Bundle `io.eightbitcat.homemakeover`, Apple ID 6851409504, repo `8bitcat/home-makeover-fix-flip` (publikt, Pages = startsida,
integritet, support och senare version.json). Server: Cloudflare Worker `makeover` på https://makeover.8bitcat.io.
Koncept, balansplan, köpplan och funktionsplan: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
**24 dec 2026: 1.0 bygge 2 är VALID i TestFlight och väntar på App Review, inskick 82f27bf3 (släpps direkt efter godkännande).**
- Hela spelet är omritat i Drömgården-stilen med Opus 5.6. Före och efter: https://kingensdator.taildec823.ts.net/rapport/home-makeover-fix-flip-omritning/
- Bygge 1 (05:16) saknar köpskyddet och det egna ljudsystemet. Använd det inte.
- Butiksbilderna, köpens granskningsbild och appikonen byttes till den nya grafiken 24 dec. Spelet har inget Game Center.
- Självuppdateringen är förberedd (`node tools/slapp.mjs 1.0.1 "…"`), men får köras först när 1.0 är ute. `version.json` skapas av första släppet.
- Ett riktigt köp i TestFlight är inte gjort. Köpen är provade mot en låtsad App Store (köpkollen 6 av 6).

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
- **429 från Apple:** nyckeln delas av alla spel. Verktygen väntar och fortsätter själva, så döda dem inte.
- **Typsnittet Jersey10** saknar tecken som ± ★ ▼. Rita dem som ikoner.
- **Inte provat:** spelet på en riktig iPhone, ljuden med öronen och texterna av någon som har språken som modersmål.
