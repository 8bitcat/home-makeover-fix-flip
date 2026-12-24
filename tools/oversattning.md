# Översätta Home Makeover: Fix & Flip

Mysigt renoveringsspel i pixelgrafik i en liten kuststad: köp ett slitet hus, sopa, laga, måla, möblera för en köpare med önskemål, sälj. Tonen är varm, enkel, lite humoristisk, du-tilltal (informellt). Skriv som en infödd spelutvecklare, inte ord för ord.
Källor: `tools/texter.json` (engelska → svenska, båda är original), `app/appstore-en.md`, `asc/asc-iap.mjs` (PRODUKTER), `app/bildtexter-en.json`, `app/push-en.json`.

Per språk skrivs fem filer (spelspråk → App Store-språk: de→de-DE fr→fr-FR es→es-ES it→it pt→pt-BR nl→nl-NL da→da nb→no fi→fi pl→pl tr→tr id→id ms→ms):
1. `spel/js/i18n/<spelspråk>.js`: `export default { "English": "…" };` alla nycklar ur texter.json, exakt samma `{0}` `{1}`.
2. `app/appstore-<App Store-språk>.md`: samma rubriker och kodblock som appstore-en.md, men utan **Notes**. Name = `Home Makeover: Fix & Flip` oöversatt. Subtitle ≤ 30, Promotional ≤ 170, Keywords ≤ 100 tecken (egna sökord på språket, komma utan mellanslag, inga ord ur namn/undertitel). Ordet gratis bara i Description. URL:er och Copyright oförändrade. Inga emojier.
3. `app/iap-<App Store-språk>.json`: `{ "pase": [namn ≤ 30, beskrivning ≤ 45], "startpaket": …, "stilpaket": …, "proffs": …, "kista": …, "allt": … }`. Samma namn som i spelet.
4. `app/bildtexter-<spelspråk>.json`: 6 rubriker i samma ordning, högst 34 tecken var.
5. `app/push-<spelspråk>.json`: `van`, `tack`, `tillbaka` med `{n}` (kompisens namn) och `{k}` (antal sålda hus, kan vara 1 eller många: skriv «Sålda hus: {k}»).

Ordlista: find/husfynd = dagens hus som är ett fynd. keepsake/minnessak = samlarsak på hyllan. "on the tab"/notan = kostnaden dras vid försäljningen. reputation/rykte = poängen som ger nivåer. wish/önskemål. secret dream = köparens hemliga möbel: raderna «My books are still in boxes…» osv. är LEDTRÅDAR om en viss möbel och får inte nämna möbeln vid namn. Style names (Simple, Nordic, Country, Retro, Coastal, Botanical, Royal) är namn på möbelstilar. "Skip ahead" = spola fram visningen. "The big thing/By the wall/On the wall/In front" = platser i rummet. "Free" på en möbel = kostar 0 mynt. "retired librarian" osv. är köparnas yrken: se KOPARE i `spel/js/data.js` för namn och yrke: Ingrid, Mira, Nadia, Violet, Rosa, Berit är kvinnor, Tomas, Olsen, Felix, Hugo, Arvid, Kenji, Omar är män, Sami och Lo skrivs neutralt om det går.
{0} i «Buy the {0}», «To the {0}», «Fix up the {0}», «Continue: {0}» är ett husnamn (Boathouse, Cottage …): böj inte, skriv «Köp: {0}» om grammatiken annars blir fel. {0} framför ett substantiv kan vara 1 eller många: välj en form som funkar för båda.
Knappar och flikar (korta engelska texter) ska vara korta: högst ca 40 % längre. Tools, Styles, Album, Today, Friends (bältet längst ner): högst 9 tecken. Done, Sell, Skip, Menu, Shop, Buy, Add: högst 9 tecken.
Bara tecken som finns i `tools/tecken.json`. Kör `node tools/i18n-koll.mjs <språk>`: 0 fel krävs, breda rader kortas om det går.
Kontrollera också längderna i appstore-, iap- och bildtextfilerna med ett litet skript. Rör inga andra filer och committa inte.
