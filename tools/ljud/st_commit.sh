#!/bin/bash
# Committar de färdiga ljuden (bara ljud-ej-godkant/) när st_valj.py är klar. Rör inget annat i arbetsträdet,
# eftersom en annan session skriver spelkoden i spel/js/ samtidigt. Säger till Carl i Tornet-appen.
set -u
REPO=$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)
cd "$REPO" || exit 1
klart() { echo "klart[$1]: $2"; }   # ingen notis till Carl (uppdrag 2026-12-21): bara logg
if ! [ -f ljud-ej-godkant/manifest.json ]; then
  echo "$(date '+%F %T') st_commit: ingen ljud-ej-godkant/manifest.json, inget committat"
  klart annat "Home Makeover ljudjobb slutade utan färdiga filer; se tools/ljud/ut/valj.log."
  exit 1
fi
KONTROLL=$(grep "^FEL:" tools/ljud/ut/valj.log 2>/dev/null | tail -1)
git add -- ljud-ej-godkant tools/ljud
if git diff --cached --quiet -- ljud-ej-godkant tools/ljud; then echo "$(date '+%F %T') st_commit: inget nytt i ljud-ej-godkant"; exit 0; fi
git commit -q -m "Egen AI-musik och ljudeffekter (ACE-Step + Stable Audio, lokalt)

Två låtar och 30 effekter är gjorda på det egna grafikkortet. Bästa tagningen
valdes på mått av tools/ljud/st_valj.py; manifest.json listar filerna. Kontroll: ${KONTROLL:-?}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- ljud-ej-godkant tools/ljud \
  && { echo "$(date '+%F %T') st_commit: $(git log -1 --oneline)"; klart ljud "Home Makeover: musiken och ljuden är klara och committade (ljud-ej-godkant, $(git log -1 --format=%h)). Kontroll: ${KONTROLL:-?}"; } \
  || { echo "$(date '+%F %T') st_commit: commit misslyckades"; klart annat "Home Makeover ljud är gjorda men commit misslyckades; se tools/ljud/ut/kedja.log."; }
