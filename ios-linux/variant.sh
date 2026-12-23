# Varianten för bygget i WSL (kopierat från heroes-tycoon/ios-linux 2026-12-20, som kom från mobilfabriken).
# Home Makeover: Fix & Flip har bara en variant.
#   . ios-linux/variant.sh [makeover]     sätter VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
# APPNAMN = SwiftPM-produkten (körbara filen, modulen, ~/xt/<APPNAMN>, ~/xt/ut-<APPNAMN>/<APPNAMN>.ipa).
# APPID = appens Apple ID i App Store Connect.
VARIANT=${1:-makeover}
case "$VARIANT" in
  makeover) APPNAMN=HomeMakeover; BUNDLE=io.eightbitcat.homemakeover; APPID=6851409504; NAMN="Home Makeover: Fix & Flip"; SCHEMA=homemakeover ;;
  *) echo "okänd variant «$VARIANT» (makeover)" >&2; return 1 2>/dev/null || exit 1 ;;
esac
export VARIANT APPNAMN BUNDLE APPID NAMN SCHEMA
