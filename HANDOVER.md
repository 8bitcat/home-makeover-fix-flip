# Home Makeover: Fix & Flip – överlämning

Bundle `io.eightbitcat.homemakeover`, Apple ID 6851409504, repo `8bitcat/home-makeover-fix-flip` (publikt, Pages = startsida,
integritet, support och senare version.json). Server: egna servern sedan 24 dec (inte Cloudflare), https://makeover.8bitcat.io, driftsätts med `bash tools/server-deploy.sh`.
Koncept, balansplan, köpplan och funktionsplan: `KONCEPT.md`. Alla val och K1–K27-kontrollen: `BESLUT.md`.

## Läget nu
**25 dec 2026: 1.0 (bygge 2) är ute i App Store i 174 länder (inte Kina), och självuppdateringen 1.0.4 är släppt.**
- **Alla 28 förslag i apprapporten** är valda och byggda: 1.0.2 (UX, spelmoment, animationer, p1, p2, p4), 1.0.3 (s1–s4) och 1.0.4 (s5, s6, p5).
  En rad per förslag står i `BESLUT.md`.
- **App Store-version 1.0.4** skickas in med ett nytt bygge, eftersom köpet Vinterstilen (`stilvinter`, $1.99) måste granskas av Apple.
  Tills köpet är godkänt visas det inte i spelet. Stilen går att köpa för mynt under tiden.
- **PPO-testet** («First image: map or before-after») visar kartan först för hälften av besökarna. Läget: `node asc/asc-ppo.mjs koll`.
- **Inte kontrollerat:** att uppdateringen byts in på en riktig iPhone, och ett riktigt köp.

## NÄSTA STEG
1. **Släpp ingen självuppdatering medan 1.0.4 ligger hos App Review.** Kolla med `node asc/asc-app.mjs inskick`.
2. **När PPO-testet är godkänt:** `node asc/asc-ppo.mjs starta`. Det körs högst 90 dagar. Byt inte skärmbilderna under tiden.
3. **Årstidsstilarnas köp:** skapa `stilvar`, `stilsommar` och `stilhost` i `asc/asc-iap.mjs` (kopiera `stilvinter`), och skicka in dem i god tid
   före 1 mars, 1 juni och 1 september 2027. Stilarna öppnas i spelet av sig själva (`ARSSLAPP` i `balans.js`).

## Så här gör man
- **Bygga:** `node D:/GamesProjects/kontrolltorn/app/jobb/jobb.mjs ny --ko bygg …`, sedan `kor <jobb> -- wsl.exe -d Ubuntu -- bash
  /mnt/c/GamesProjects/home-makeover-fix-flip/ios-linux/bygg.sh makeover <version>` (med `MSYS_NO_PATHCONV=1`).
- **Prova:** `node tools/testa.cjs omstart,guide,hoppa,menyer,appstore,kop,nytt,manad,vecka,spela [bredd höjd]` (kommatecken mellan delarna), med `SPRAK=sv,de` för språken och `WEBKIT=1` för Safaris motor.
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
