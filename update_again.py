import json

new_raw_data = [
    {
        "id": "eyes", "part": "Eyes", "total": 3, "views": ["anterior"],
        "types": [ { "type": "Foreign Body", "count": 3, "mechs": [{ "mech": "Wind/Dust", "count": 2 }, { "mech": "Grinding", "count": 1 }] } ]
    },
    {
        "id": "face", "part": "Face", "total": 5, "views": ["anterior"],
        "types": [ { "type": "Cut", "count": 5, "mechs": [{ "mech": "Impact", "count": 5 }] } ]
    },
    {
        "id": "ears", "part": "Ears", "total": 1, "views": ["anterior"],
        "types": [ { "type": "Hearing Loss", "count": 1, "mechs": [{ "mech": "Loud Noise", "count": 1 }] } ]
    },
    {
        "id": "chest", "part": "Chest", "total": 2, "views": ["anterior"],
        "types": [ { "type": "Impact", "count": 2, "mechs": [{ "mech": "Hit by object", "count": 2 }] } ]
    },
    {
        "id": "abdomen", "part": "Abdomen", "total": 2, "views": ["anterior"],
        "types": [ { "type": "Contusion", "count": 2, "mechs": [{ "mech": "Impact by Object", "count": 2 }] } ]
    },
    {
        "id": "arms", "part": "Arms", "total": 5, "views": ["anterior"],
        "types": [ { "type": "Scrape", "count": 3, "mechs": [{ "mech": "Rough Surface", "count": 3 }] }, { "type": "Cut", "count": 2, "mechs": [{ "mech": "Sharp Edge", "count": 2 }] } ]
    },
    {
        "id": "wrists_front", "part": "Wrists", "total": 4, "views": ["anterior"],
        "types": [ { "type": "Sprain", "count": 4, "mechs": [{ "mech": "Twisting", "count": 4 }] } ]
    },
    {
        "id": "handsFingers_front", "part": "Hands and Fingers", "total": 12, "views": ["anterior"],
        "types": [ { "type": "Cut/Laceration", "count": 6, "mechs": [{ "mech": "Impact by Hand Tools", "count": 5 }, { "mech": "Sharp Object", "count": 1 }] }, { "type": "Crush", "count": 4, "mechs": [{ "mech": "Caught In/Between", "count": 3 }, { "mech": "Dropped Object", "count": 1 }] }, { "type": "Fracture", "count": 2, "mechs": [{ "mech": "Impact", "count": 2 }] } ]
    },
    {
        "id": "quads", "part": "Quads", "total": 6, "views": ["anterior"],
        "types": [ { "type": "Bruising", "count": 6, "mechs": [{ "mech": "Impact", "count": 6 }] } ]
    },
    {
        "id": "knees", "part": "Knees", "total": 4, "views": ["anterior"],
        "types": [ { "type": "Sprain", "count": 4, "mechs": [{ "mech": "Twisting", "count": 4 }] } ]
    },
    {
        "id": "lowerLegs", "part": "Lower Legs", "total": 5, "views": ["anterior"],
        "types": [ { "type": "Cut/Laceration", "count": 5, "mechs": [{ "mech": "Sharp Edge", "count": 5 }] } ]
    },
    {
        "id": "ankles", "part": "Ankles", "total": 3, "views": ["anterior"],
        "types": [ { "type": "Sprain", "count": 3, "mechs": [{ "mech": "Twisting", "count": 3 }] } ]
    },
    {
        "id": "feetToes_front", "part": "Feet and Toes", "total": 4, "views": ["anterior"],
        "types": [ { "type": "Puncture", "count": 2, "mechs": [{ "mech": "Stepped on Nail", "count": 2 }] }, { "type": "Crush", "count": 2, "mechs": [{ "mech": "Dropped Object", "count": 2 }] } ]
    },
    {
        "id": "scalp", "part": "Scalp", "total": 2, "views": ["posterior"],
        "types": [ { "type": "Cut", "count": 2, "mechs": [{ "mech": "Impact", "count": 2 }] } ]
    },
    {
        "id": "brainSkull", "part": "Brain/Skull", "total": 4, "views": ["posterior"],
        "types": [ { "type": "Concussion", "count": 4, "mechs": [{ "mech": "Slip/Trip/Fall", "count": 2 }, { "mech": "Falling Object", "count": 2 }] } ]
    },
    {
        "id": "shoulders", "part": "Shoulders", "total": 6, "views": ["posterior"],
        "types": [ { "type": "Sprain/Strain", "count": 6, "mechs": [{ "mech": "Lifting Heavy Object", "count": 6 }] } ]
    },
    {
        "id": "upperBack", "part": "Upper Back", "total": 8, "views": ["posterior"],
        "types": [ { "type": "Sprain/Strain", "count": 8, "mechs": [{ "mech": "Lifting Heavy Object", "count": 8 }] } ]
    },
    {
        "id": "elbows", "part": "Elbows", "total": 3, "views": ["posterior"],
        "types": [ { "type": "Bruising", "count": 3, "mechs": [{ "mech": "Impact", "count": 3 }] } ]
    },
    {
        "id": "lowerBack", "part": "Lower Back", "total": 10, "views": ["posterior"],
        "types": [ { "type": "Sprain/Strain", "count": 7, "mechs": [{ "mech": "Lifting Heavy Object", "count": 4 }, { "mech": "Awkward Posture", "count": 3 }] }, { "type": "Contusion", "count": 3, "mechs": [{ "mech": "Fall", "count": 3 }] } ]
    },
    {
        "id": "wrists_back", "part": "Wrists", "total": 2, "views": ["posterior"],
        "types": [ { "type": "Sprain", "count": 2, "mechs": [{ "mech": "Twisting", "count": 2 }] } ]
    },
    {
        "id": "hands_back", "part": "Hands", "total": 12, "views": ["posterior"],
        "types": [ { "type": "Cut/Laceration", "count": 6, "mechs": [{ "mech": "Impact by Hand Tools", "count": 5 }, { "mech": "Sharp Object", "count": 1 }] }, { "type": "Crush", "count": 4, "mechs": [{ "mech": "Caught In/Between", "count": 2 }, { "mech": "Dropped Object", "count": 2 }] }, { "type": "Fracture", "count": 2, "mechs": [{ "mech": "Impact", "count": 2 }] } ]
    },
    {
        "id": "thighs", "part": "Thighs", "total": 5, "views": ["posterior"],
        "types": [ { "type": "Bruising", "count": 5, "mechs": [{ "mech": "Impact", "count": 5 }] } ]
    },
    {
        "id": "calves", "part": "Calves", "total": 4, "views": ["posterior"],
        "types": [ { "type": "Bruising", "count": 4, "mechs": [{ "mech": "Impact", "count": 4 }] } ]
    },
    {
        "id": "skin", "part": "Skin", "total": 6, "views": ["anterior", "posterior"],
        "types": [ { "type": "Rash/Burn", "count": 4, "mechs": [{ "mech": "Chemical Exposure", "count": 4 }] }, { "type": "Abrasion", "count": 2, "mechs": [{ "mech": "Friction", "count": 2 }] } ]
    }
]

import re

with open('js/app.js', 'r') as f:
    content = f.read()

# I removed RAW_DATA in earlier step accidentally, insert it back at the top
content = '/**\n * Injury Anatomy Dashboard - UI Application\n */\n\nconst RAW_DATA = ' + json.dumps(new_raw_data, indent=4) + ';\n\n' + content.split('// Pre-calculate', 1)[1]
content = '// Pre-calculate' + content

with open('js/app.js', 'w') as f:
    f.write(content)

