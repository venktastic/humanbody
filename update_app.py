import json

# Front List
# Eyes, Face, Ears, Chest, Abdomen, Arms, Wrists, Hands and Fingers, Quads, Knees, Lower Legs, Ankles, Feet and Toes
# Back List
# Scalp, Brain/Skull, Shoulders, Upper Back, Elbows, Lower Back, Wrists, Hands, Thighs, Calves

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

# Replace RAW_DATA
pattern_raw = re.compile(r'const RAW_DATA = \[.*?\];', re.DOTALL)
content = pattern_raw.sub('const RAW_DATA = ' + json.dumps(new_raw_data, indent=4) + ';', content)

# Define SVG Shapes
new_svg_shapes = """const SVG_SHAPES = {
    skin: `
        <circle cx="200" cy="80" r="52" />
        <rect x="168" y="120" width="64" height="40" />
        <rect x="135" y="150" width="130" height="175" rx="20" />
        <rect x="85" y="160" width="48" height="180" rx="24" transform="rotate(15 109 160)" />
        <rect x="267" y="160" width="48" height="180" rx="24" transform="rotate(-15 291 160)" />
        <circle cx="67" cy="341" r="26" />
        <circle cx="333" cy="341" r="26" />
        <rect x="140" y="315" width="55" height="230" rx="20" />
        <rect x="205" y="315" width="55" height="230" rx="20" />
        <rect x="135" y="525" width="65" height="50" rx="15" />
        <rect x="200" y="525" width="65" height="50" rx="15" />
    `,
    eyes: `
        <circle cx="180" cy="72" r="5" />
        <circle cx="220" cy="72" r="5" />
    `,
    face: `
        <circle cx="200" cy="85" r="20" />
    `,
    ears: `
        <ellipse cx="150" cy="85" rx="7" ry="14" />
        <ellipse cx="250" cy="85" rx="7" ry="14" />
    `,
    chest: `
        <rect x="145" y="160" width="110" height="75" rx="15" />
    `,
    abdomen: `
        <rect x="145" y="235" width="110" height="75" rx="15" />
    `,
    arms: `
        <rect x="95" y="170" width="38" height="150" rx="19" transform="rotate(15 114 170)" />
        <rect x="267" y="170" width="38" height="150" rx="19" transform="rotate(-15 286 170)" />
    `,
    wrists_front: `
        <circle cx="75" cy="315" r="10" />
        <circle cx="325" cy="315" r="10" />
    `,
    handsFingers_front: `
        <circle cx="70" cy="340" r="16" />
        <circle cx="330" cy="340" r="16" />
    `,
    quads: `
        <rect x="150" y="320" width="45" height="100" rx="15" />
        <rect x="205" y="320" width="45" height="100" rx="15" />
    `,
    knees: `
        <circle cx="172.5" cy="425" r="15" />
        <circle cx="227.5" cy="425" r="15" />
    `,
    lowerLegs: `
        <rect x="150" y="445" width="45" height="75" rx="15" />
        <rect x="205" y="445" width="45" height="75" rx="15" />
    `,
    ankles: `
        <circle cx="172.5" cy="525" r="10" />
        <circle cx="227.5" cy="525" r="10" />
    `,
    feetToes_front: `
        <path d="M 145 530 L 195 530 C 195 565 185 570 145 570 C 130 570 130 540 145 530 Z" />
        <path d="M 205 530 L 255 530 C 270 540 270 570 255 570 C 215 570 205 565 205 530 Z" />
    `,
    scalp: `
        <path d="M 152 70 A 48 48 0 0 1 248 70 C 248 50 220 30 200 30 C 180 30 152 50 152 70 Z" />
    `,
    brainSkull: `
        <circle cx="200" cy="75" r="35" />
    `,
    shoulders: `
        <rect x="140" y="155" width="30" height="30" rx="10" />
        <rect x="230" y="155" width="30" height="30" rx="10" />
    `,
    upperBack: `
        <rect x="145" y="160" width="110" height="75" rx="15" />
    `,
    elbows: `
        <circle cx="85" cy="245" r="12" />
        <circle cx="315" cy="245" r="12" />
    `,
    lowerBack: `
        <rect x="145" y="235" width="110" height="75" rx="15" />
    `,
    wrists_back: `
        <circle cx="75" cy="315" r="10" />
        <circle cx="325" cy="315" r="10" />
    `,
    hands_back: `
        <circle cx="70" cy="340" r="16" />
        <circle cx="330" cy="340" r="16" />
    `,
    thighs: `
        <rect x="150" y="320" width="45" height="100" rx="15" />
        <rect x="205" y="320" width="45" height="100" rx="15" />
    `,
    calves: `
        <rect x="150" y="445" width="45" height="75" rx="15" />
        <rect x="205" y="445" width="45" height="75" rx="15" />
    `
};"""

pattern_svg = re.compile(r'const SVG_SHAPES = \{.*?\};', re.DOTALL)
content = pattern_svg.sub(new_svg_shapes, content)

# Replace VIEW_CONFIG
new_view_config = """const VIEW_CONFIG = {
    anterior: ['skin', 'eyes', 'face', 'ears', 'chest', 'abdomen', 'arms', 'wrists_front', 'handsFingers_front', 'quads', 'knees', 'lowerLegs', 'ankles', 'feetToes_front'],
    posterior: ['skin', 'scalp', 'brainSkull', 'shoulders', 'upperBack', 'elbows', 'lowerBack', 'wrists_back', 'hands_back', 'thighs', 'calves']
};"""

pattern_view = re.compile(r'const VIEW_CONFIG = \{.*?\};', re.DOTALL)
content = pattern_view.sub(new_view_config, content)

# Ensure hands_back and the new views don't clash with something
# There is a bug in my new_svg_shapes regex, the string literal has to be matching.

with open('js/app.js', 'w') as f:
    f.write(content)

