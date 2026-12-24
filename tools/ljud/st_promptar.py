"""Home Makeover: Fix & Flip: promptarna till effekterna (Stable Audio Open). Används av gen_st_sfx.py och st_valj.py."""
NEG_SFX = "low quality, music, melody, speech, voice, talking, singing, distorted, muffled, noise hiss, reverb tail"
NEG_MUS = "low quality, speech, voice, talking, singing, vocals, choir, distorted, muffled, out of tune"
NEG_FOLEY = "low quality, music, melody, speech, voice, talking, singing, distorted, muffled"
# vrålet och «ooh» ÄR röster: inget speech/voice i negativlistan
NEG_DJUR = "low quality, music, melody, singing, words, distorted, muffled, noise hiss, scary, horror"
NEG_ROST = "low quality, music, melody, singing, distorted, muffled, noise hiss, scream, crying, crowd"
NEG_MAGI = "low quality, speech, voice, talking, singing, vocals, distorted, muffled, scary, horror, dark"

# namn: (prompt, sekunder att generera, negativ)
LJUD = {
    "sopa": ("A straw broom sweeping dust off a wooden floor, one single quick brushing stroke, close up foley, isolated", 1, NEG_FOLEY),
    "skrap": ("A crumpled cardboard box and paper tossed into a bin bag, one short light rustling thump, close up foley, isolated", 1, NEG_FOLEY),
    "riv": ("Old wallpaper ripped off a wall in one long tear, crisp paper ripping, close up foley, isolated", 2, NEG_FOLEY),
    "nat": ("A very soft airy swish of a feather duster through a cobweb, short, light, close up foley, isolated", 1, NEG_FOLEY),
    "hammare": ("A hammer hitting a nail into a wooden plank, one single solid knock, close up foley, isolated", 1, NEG_FOLEY),
    "spackel": ("A putty knife spreading plaster on a wall, one short wet scraping stroke, close up foley, isolated", 1, NEG_FOLEY),
    "glas": ("A piece of glass set gently into a window frame, one clean light glass clink, close up foley, isolated", 1, NEG_FOLEY),
    "ror": ("A metal pipe being turned with a wrench, one short squeaky metallic turn and click, close up foley, isolated", 1, NEG_FOLEY),
    "vatten": ("Water starting to run through a pipe and trickle happily, short, close up foley, isolated", 2, NEG_FOLEY),
    "el": ("A light switch flipped on with a small friendly electric buzz, short, close up foley, isolated", 1, NEG_FOLEY),
    "kakel": ("A ceramic tile pressed onto a wall, one short stony tap, close up foley, isolated", 1, NEG_FOLEY),
    "slip": ("Sandpaper rubbing on wood, one single short smooth stroke, close up foley, isolated", 1, NEG_FOLEY),
    "rulla": ("A wet paint roller rolling up a wall, one smooth sticky stroke, close up foley, isolated", 2, NEG_FOLEY),
    "stall": ("A wooden chair set down on a wooden floor, a soft wooden double knock, cheerful, close up foley, isolated", 1, NEG_FOLEY),
    "duns": ("A soft plush cushion thump on a rug, one short low cozy thud, close up foley, isolated", 1, NEG_FOLEY),
    "dorr": ("An old wooden house door opening with a light latch click and a tiny shop bell, close up foley, isolated", 2, NEG_FOLEY),
    "skylt": ("A wooden sign post hammered into grass, two quick knocks and a small wobble, close up foley, isolated", 2, NEG_FOLEY),
    "oppna": ("A sheet of thick paper flipped on a clipboard, one short crisp page turn, close up foley, isolated", 1, NEG_FOLEY),
    "stang": ("A clipboard metal clip snapping shut softly, one short click, close up foley, isolated", 1, NEG_FOLEY),
    "klick": ("A single soft short tap on a small wooden button, crisp tiny click, close up, isolated", 1, NEG_SFX),
    "fel": ("A tiny sad oh no blip, two short soft descending marimba notes, cute and harmless, cozy video game, isolated", 1, NEG_MUS),
    "pling": ("A single bright clear glockenspiel note with a short gentle ring, cute mobile game, isolated", 2, NEG_MUS),
    "klart": ("Short happy task complete chime, three quick rising ukulele notes, cheerful cozy video game, isolated", 2, NEG_MUS),
    "stjarna": ("One golden star awarded: a bright magical chime with a small sparkle, cozy video game, isolated", 2, NEG_MAGI),
    "mynt": ("A single gold coin picked up with a bright metallic clink and short jingle, close up foley", 1, NEG_FOLEY),
    "kassa": ("A bag of coins poured on a wooden counter with a bright bell ding, happy, close up foley", 2, NEG_FOLEY),
    "kop": ("Short happy purchase chime, two bright rising vibraphone notes with a light coin sparkle, cheerful, video game, isolated", 2, NEG_MUS),
    "gava": ("A small gift box being opened: paper rustle and a bright glockenspiel sparkle rising, video game, isolated", 2, NEG_MAGI),
    "niva": ("Short proud level up jingle, ukulele strum and glockenspiel rising to a major chord, video game, isolated", 3, NEG_MUS),
    "fanfar": ("Short cheerful fanfare, bright acoustic guitar, ukulele, hand claps and soft brass in a quick rising happy folk melody ending on a major chord, video game", 3, NEG_MUS),
}
