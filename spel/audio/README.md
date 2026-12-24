# Ljud i Home Makeover: Fix & Flip

Effekterna och musiken är gjorda med vår lokala AI på grafikkortet: **Stable Audio Open 1.0** för effekterna och **ACE-Step v1 3.5B** för musiken. Inget är köpt, stock eller från molnet.

Varje effekt genererades i tre varianter och varje låt i två. Den bästa valdes på mått (ingen tystnad, rätt längd, inga klipp, sömmen i slingan). Effekterna är trimmade, jämnade till ungefär samma ljudstyrka och kodade som mono AAC 96 kbit/s; musiken är stereo AAC 128 kbit/s, klippt där ackorden och takten liknar början och korsövertonad, så att den går att loopa. Inga toppar över -1 dBFS.

`manifest.json` listar filerna (relativa sökvägar).

## Musik (music/)

| Fil | Längd | Prompt |
|---|---|---|
| music/stad.m4a | 83.2 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art house renovation game in a small seaside town, high quality, calm sunny acoustic folk, 96 bpm, fingerpicked acoustic guitar, soft ukulele strumming, warm upright bass, light glockenspiel melody with an accordion answer, gentle brushes, seaside morning, happy and relaxed, seamless loop, G major |
| music/jobb.m4a | 69.2 s (slinga) | instrumental, original melody, no vocals, video game soundtrack for a cozy pixel art house renovation game in a small seaside town, high quality, cheerful bouncy folk pop, 116 bpm, ukulele strumming, acoustic guitar, hand claps, soft kick, whistling-like recorder melody, pizzicato strings, light and busy but cozy, seamless loop, C major |

## Effekter (sfx/)

| Fil | Längd | Prompt |
|---|---|---|
| sfx/sopa.m4a | 0.59 s | A straw broom sweeping dust off a wooden floor, one single quick brushing stroke, close up foley, isolated |
| sfx/skrap.m4a | 0.22 s | A crumpled cardboard box and paper tossed into a bin bag, one short light rustling thump, close up foley, isolated |
| sfx/riv.m4a | 0.53 s | Old wallpaper ripped off a wall in one long tear, crisp paper ripping, close up foley, isolated |
| sfx/nat.m4a | 0.14 s | A very soft airy swish of a feather duster through a cobweb, short, light, close up foley, isolated |
| sfx/hammare.m4a | 0.12 s | A hammer hitting a nail into a wooden plank, one single solid knock, close up foley, isolated |
| sfx/spackel.m4a | 0.24 s | A putty knife spreading plaster on a wall, one short wet scraping stroke, close up foley, isolated |
| sfx/glas.m4a | 0.55 s | A piece of glass set gently into a window frame, one clean light glass clink, close up foley, isolated |
| sfx/ror.m4a | 0.21 s | A metal pipe being turned with a wrench, one short squeaky metallic turn and click, close up foley, isolated |
| sfx/vatten.m4a | 1.50 s | Water starting to run through a pipe and trickle happily, short, close up foley, isolated |
| sfx/el.m4a | 0.08 s | A light switch flipped on with a small friendly electric buzz, short, close up foley, isolated |
| sfx/kakel.m4a | 0.21 s | A ceramic tile pressed onto a wall, one short stony tap, close up foley, isolated |
| sfx/slip.m4a | 0.47 s | Sandpaper rubbing on wood, one single short smooth stroke, close up foley, isolated |
| sfx/rulla.m4a | 1.20 s | A wet paint roller rolling up a wall, one smooth sticky stroke, close up foley, isolated |
| sfx/stall.m4a | 0.50 s | A wooden chair set down on a wooden floor, a soft wooden double knock, cheerful, close up foley, isolated |
| sfx/duns.m4a | 0.10 s | A soft plush cushion thump on a rug, one short low cozy thud, close up foley, isolated |
| sfx/dorr.m4a | 0.71 s | An old wooden house door opening with a light latch click and a tiny shop bell, close up foley, isolated |
| sfx/skylt.m4a | 0.24 s | A wooden sign post hammered into grass, two quick knocks and a small wobble, close up foley, isolated |
| sfx/oppna.m4a | 0.27 s | A sheet of thick paper flipped on a clipboard, one short crisp page turn, close up foley, isolated |
| sfx/stang.m4a | 0.10 s | A clipboard metal clip snapping shut softly, one short click, close up foley, isolated |
| sfx/klick.m4a | 0.06 s | A single soft short tap on a small wooden button, crisp tiny click, close up, isolated |
| sfx/fel.m4a | 0.70 s | A tiny sad oh no blip, two short soft descending marimba notes, cute and harmless, cozy video game, isolated |
| sfx/pling.m4a | 0.72 s | A single bright clear glockenspiel note with a short gentle ring, cute mobile game, isolated |
| sfx/klart.m4a | 1.20 s | Short happy task complete chime, three quick rising ukulele notes, cheerful cozy video game, isolated |
| sfx/stjarna.m4a | 0.49 s | One golden star awarded: a bright magical chime with a small sparkle, cozy video game, isolated |
| sfx/mynt.m4a | 0.60 s | A single gold coin picked up with a bright metallic clink and short jingle, close up foley |
| sfx/kassa.m4a | 1.30 s | A bag of coins poured on a wooden counter with a bright bell ding, happy, close up foley |
| sfx/kop.m4a | 0.90 s | Short happy purchase chime, two bright rising vibraphone notes with a light coin sparkle, cheerful, video game, isolated |
| sfx/gava.m4a | 0.99 s | A small gift box being opened: paper rustle and a bright glockenspiel sparkle rising, video game, isolated |
| sfx/niva.m4a | 2.40 s | Short proud level up jingle, ukulele strum and glockenspiel rising to a major chord, video game, isolated |
| sfx/fanfar.m4a | 2.05 s | Short cheerful fanfare, bright acoustic guitar, ukulele, hand claps and soft brass in a quick rising happy folk melody ending on a major chord, video game |

Skripten ligger i `tools/ljud/` (se `tools/ljud/README.md`).
