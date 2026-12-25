# Home Makeover: Fix & Flip – överlämning

Bundle `io.eightbitcat.homemakeover`, Apple ID 6851409504, repo `8bitcat/home-makeover-fix-flip` (publikt, Pages = startsida,
integritet, support och senare version.json). Server: egna servern sedan 24 dec (inte Cloudflare), https://makeover.8bitcat.io, driftsätts med `bash tools/server-deploy.sh`.
Koncept, balansplan, köpplan och funktionsplan: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
**Kontrollerat 25 dec 2026: 1.0 (bygge 2) är WAITING_FOR_REVIEW hos Apple, inskick 82f27bf3. Den släpps direkt efter godkännande.**
- **Väntar på:** bara Apple. Inget jobb, ingen vakt och ingen loop körs i sessionen.
- **Bygge 3** (24 dec, samma version 1.0) är IN_BETA_TESTING och Carl står som INSTALLED. Det är byggt efter rättningen 5bca98c: huset låser sig
  inte om appen stängs under visningen, och guidens ruta täcker inte dammet. Bygge 3 är bara för TestFlight. Koppla inte om bygget i granskningen.
- **Balansen:** I BALANS, 17 av 20 mål och 3 inte aktuella (mätt 24 dec, samma kod som i `spel/js` nu).
- **Git:** main ligger före origin (5bca98c, 8e48feb och överlämningen är inte pushade). `slapp.mjs` pushar dem.
  Fem ändrade filer i `app/ios/App/App/public/` är inte committade. Spelfilerna där är lika med `spel/`, de kommer från bygge 3, och `slapp.mjs` tar med dem.
- Hela spelet är omritat i Drömgården-stilen med Opus 5.6. Före och efter: https://kingensdator.taildec823.ts.net/rapport/home-makeover-fix-flip-omritning/
- Bygge 1 (05:16) saknar köpskyddet och det egna ljudsystemet. Använd det inte.
- Butiksbilderna, köpens granskningsbild och appikonen byttes till den nya grafiken 24 dec. Spelet har inget Game Center.
- Självuppdateringen är förberedd (`node tools/slapp.mjs 1.0.1 "…"`), men får köras först när 1.0 är ute. `version.json` skapas av första släppet.
- Ett riktigt köp i TestFlight är inte gjort. Köpen är provade mot en låtsad App Store (köpkollen 6 av 6).

## NÄSTA STEG
**A. Beställ apprapporten.** Den skulle beställas när Carl hade tackat ja till TestFlight, och det har han nu gjort. I tornets rapportmapp finns
bara omritningssidan. Kolla först att ingen rapport redan är beställd (`POST /api/rapport`, se appstore.md). Den hindrar inte släppet.

**B. Släpp 1.0.1 direkt när 1.0 är godkänd.** Den innehåller nytt ljud och rättningen 5bca98c.
Bygge 2 hos Apple innehåller 32 AI-ljud (musik och effekter) som Carl inte har lyssnat på. Inskicket rörs inte. 1.0.1 har allt ljud gjort i kod.
1. När 1.0 är READY_FOR_SALE (läget: `node asc/asc-app.mjs koll`): `node tools/slapp.mjs 1.0.1 "Ny musik och nya ljud"`.
   Skriptet säger STOPP så länge spelet inte finns i App Store. Det kan dröja en stund efter godkännandet, så försök då igen.
2. Kolla att det står «0 ljudfiler» i utskriften och att https://8bitcat.github.io/home-makeover-fix-flip/version.json svarar med 1.0.1.
- Koden är klar på main, och paketet är provbyggt: 48 filer, 0 ljudfiler.
- AI-filerna är sparade i `ljud-ej-godkant/`, som inte byggs med. `app/build.mjs` stoppar bygget om en ljudfil följer med, så nästa appversion är också utan dem.
- Fråga inte Carl om AI-ljudet, frågan är lagd åt sidan.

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

## Öppna frågor
Inga till Carl.

## Bevis
Prov, balans, köp och inskick: `BESLUT.md`. Före och efter omritningen: tornsidan ovan. Läget hos Apple: `node asc/asc-app.mjs koll`.
