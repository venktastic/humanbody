/**
 * Injury Anatomy Dashboard - UI Application
 */

const RAW_DATA = [
    {
        "id": "eyes",
        "part": "Eyes",
        "total": 3,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Foreign Body",
                "count": 3,
                "mechs": [
                    {
                        "mech": "Wind/Dust",
                        "count": 2
                    },
                    {
                        "mech": "Grinding",
                        "count": 1
                    }
                ]
            }
        ]
    },
    {
        "id": "face",
        "part": "Face",
        "total": 5,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Cut",
                "count": 5,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 5
                    }
                ]
            }
        ]
    },
    {
        "id": "ears",
        "part": "Ears",
        "total": 1,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Hearing Loss",
                "count": 1,
                "mechs": [
                    {
                        "mech": "Loud Noise",
                        "count": 1
                    }
                ]
            }
        ]
    },
    {
        "id": "chest",
        "part": "Chest",
        "total": 2,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Impact",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Hit by object",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "abdomen",
        "part": "Abdomen",
        "total": 2,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Contusion",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Impact by Object",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "arms",
        "part": "Arms",
        "total": 5,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Scrape",
                "count": 3,
                "mechs": [
                    {
                        "mech": "Rough Surface",
                        "count": 3
                    }
                ]
            },
            {
                "type": "Cut",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Sharp Edge",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "wrists_front",
        "part": "Wrists",
        "total": 4,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Sprain",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Twisting",
                        "count": 4
                    }
                ]
            }
        ]
    },
    {
        "id": "handsFingers_front",
        "part": "Hands and Fingers",
        "total": 12,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Cut/Laceration",
                "count": 6,
                "mechs": [
                    {
                        "mech": "Impact by Hand Tools",
                        "count": 5
                    },
                    {
                        "mech": "Sharp Object",
                        "count": 1
                    }
                ]
            },
            {
                "type": "Crush",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Caught In/Between",
                        "count": 3
                    },
                    {
                        "mech": "Dropped Object",
                        "count": 1
                    }
                ]
            },
            {
                "type": "Fracture",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "quads",
        "part": "Quads",
        "total": 6,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Bruising",
                "count": 6,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 6
                    }
                ]
            }
        ]
    },
    {
        "id": "knees",
        "part": "Knees",
        "total": 4,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Sprain",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Twisting",
                        "count": 4
                    }
                ]
            }
        ]
    },
    {
        "id": "lowerLegs",
        "part": "Lower Legs",
        "total": 5,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Cut/Laceration",
                "count": 5,
                "mechs": [
                    {
                        "mech": "Sharp Edge",
                        "count": 5
                    }
                ]
            }
        ]
    },
    {
        "id": "ankles",
        "part": "Ankles",
        "total": 3,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Sprain",
                "count": 3,
                "mechs": [
                    {
                        "mech": "Twisting",
                        "count": 3
                    }
                ]
            }
        ]
    },
    {
        "id": "feetToes_front",
        "part": "Feet and Toes",
        "total": 4,
        "views": [
            "anterior"
        ],
        "types": [
            {
                "type": "Puncture",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Stepped on Nail",
                        "count": 2
                    }
                ]
            },
            {
                "type": "Crush",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Dropped Object",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "scalp",
        "part": "Scalp",
        "total": 2,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Cut",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "brainSkull",
        "part": "Brain/Skull",
        "total": 4,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Concussion",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Slip/Trip/Fall",
                        "count": 2
                    },
                    {
                        "mech": "Falling Object",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "shoulders",
        "part": "Shoulders",
        "total": 6,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Sprain/Strain",
                "count": 6,
                "mechs": [
                    {
                        "mech": "Lifting Heavy Object",
                        "count": 6
                    }
                ]
            }
        ]
    },
    {
        "id": "upperBack",
        "part": "Upper Back",
        "total": 8,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Sprain/Strain",
                "count": 8,
                "mechs": [
                    {
                        "mech": "Lifting Heavy Object",
                        "count": 8
                    }
                ]
            }
        ]
    },
    {
        "id": "elbows",
        "part": "Elbows",
        "total": 3,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Bruising",
                "count": 3,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 3
                    }
                ]
            }
        ]
    },
    {
        "id": "lowerBack",
        "part": "Lower Back",
        "total": 10,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Sprain/Strain",
                "count": 7,
                "mechs": [
                    {
                        "mech": "Lifting Heavy Object",
                        "count": 4
                    },
                    {
                        "mech": "Awkward Posture",
                        "count": 3
                    }
                ]
            },
            {
                "type": "Contusion",
                "count": 3,
                "mechs": [
                    {
                        "mech": "Fall",
                        "count": 3
                    }
                ]
            }
        ]
    },
    {
        "id": "wrists_back",
        "part": "Wrists",
        "total": 2,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Sprain",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Twisting",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "hands_back",
        "part": "Hands",
        "total": 12,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Cut/Laceration",
                "count": 6,
                "mechs": [
                    {
                        "mech": "Impact by Hand Tools",
                        "count": 5
                    },
                    {
                        "mech": "Sharp Object",
                        "count": 1
                    }
                ]
            },
            {
                "type": "Crush",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Caught In/Between",
                        "count": 2
                    },
                    {
                        "mech": "Dropped Object",
                        "count": 2
                    }
                ]
            },
            {
                "type": "Fracture",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 2
                    }
                ]
            }
        ]
    },
    {
        "id": "thighs",
        "part": "Thighs",
        "total": 5,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Bruising",
                "count": 5,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 5
                    }
                ]
            }
        ]
    },
    {
        "id": "calves",
        "part": "Calves",
        "total": 4,
        "views": [
            "posterior"
        ],
        "types": [
            {
                "type": "Bruising",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Impact",
                        "count": 4
                    }
                ]
            }
        ]
    },
    {
        "id": "skin",
        "part": "Skin",
        "total": 6,
        "views": [
            "anterior",
            "posterior"
        ],
        "types": [
            {
                "type": "Rash/Burn",
                "count": 4,
                "mechs": [
                    {
                        "mech": "Chemical Exposure",
                        "count": 4
                    }
                ]
            },
            {
                "type": "Abrasion",
                "count": 2,
                "mechs": [
                    {
                        "mech": "Friction",
                        "count": 2
                    }
                ]
            }
        ]
    }
];

// Top Type and Top Mech for easy access
const injuriesData = RAW_DATA.map(part => {
    let topType = part.types[0];
    part.types.forEach(t => { if (t.count > topType.count) topType = t; });

    let topMech = topType.mechs[0];
    part.types.forEach(t => {
        t.mechs.forEach(m => {
            if (m.count > topMech.count) topMech = m;
        });
    });

    return {
        ...part,
        topTypeName: topType.type,
        topTypeCount: topType.count,
        topMechName: topMech.mech,
        topMechCount: topMech.count
    };
});

// ─────────────────────────────────────────
// Incident Form - Reference Catalogs
// ─────────────────────────────────────────
const BODY_PARTS_CATALOG = [
    { id: 'eyes', label: 'Eyes' },
    { id: 'face', label: 'Face' },
    { id: 'ears', label: 'Ears' },
    { id: 'scalp', label: 'Scalp' },
    { id: 'brainSkull', label: 'Brain/Skull' },
    { id: 'chest', label: 'Chest' },
    { id: 'abdomen', label: 'Abdomen' },
    { id: 'shoulders', label: 'Shoulders' },
    { id: 'upperBack', label: 'Upper Back' },
    { id: 'lowerBack', label: 'Lower Back' },
    { id: 'arms', label: 'Arms' },
    { id: 'elbows', label: 'Elbows' },
    { id: 'wrists_front', label: 'Wrists (Front)' },
    { id: 'wrists_back', label: 'Wrists (Back)' },
    { id: 'handsFingers_front', label: 'Hands & Fingers (Front)' },
    { id: 'hands_back', label: 'Hands (Back)' },
    { id: 'quads', label: 'Quads' },
    { id: 'thighs', label: 'Thighs' },
    { id: 'knees', label: 'Knees' },
    { id: 'lowerLegs', label: 'Lower Legs' },
    { id: 'calves', label: 'Calves' },
    { id: 'ankles', label: 'Ankles' },
    { id: 'feetToes_front', label: 'Feet & Toes' },
    { id: 'skin', label: 'Skin (General)' }
];

const INJURY_TYPES = [
    'Cut/Laceration',
    'Crush',
    'Fracture',
    'Sprain/Strain',
    'Bruising',
    'Contusion',
    'Puncture',
    'Foreign Body',
    'Hearing Loss',
    'Concussion',
    'Rash/Burn',
    'Abrasion',
    'Impact',
    'Scrape',
    'Sprain',
    'Other'
];

const MECHANISMS = [
    'Impact',
    'Impact by Hand Tools',
    'Sharp Edge',
    'Sharp Object',
    'Caught In/Between',
    'Dropped Object',
    'Falling Object',
    'Rough Surface',
    'Twisting',
    'Lifting Heavy Object',
    'Awkward Posture',
    'Slip/Trip/Fall',
    'Fall',
    'Hit by object',
    'Impact by Object',
    'Stepped on Nail',
    'Chemical Exposure',
    'Friction',
    'Wind/Dust',
    'Grinding',
    'Loud Noise',
    'Other'
];

const PROJECTS_LIST = ['Alpha', 'Beta', 'Gamma', 'Delta'];
const CONTRACTORS_LIST = ['Acme Corp', 'BuildRight', 'SafeWorks', 'CoreBuild'];

let state = {
    view: 'anterior',
    selectedPartId: null,
    expandedRows: new Set(),
    hoveredPartData: null,
    filters: {
        date: 'This Month',
        project: 'All Projects',
        contractor: 'All Contractors',
        severity: 'All'
    },
    notification: null,
    // Incident form state
    formOpen: false,
    formStep: 1, // 1=Details, 2=Classification, 3=Review
    formSuccess: false,
    expandedPersonIdx: 0,
    form: {
        date: new Date().toISOString().split('T')[0],
        project: '',
        contractor: '',
        severity: '',
        // persons: [ { name, employeeId, bodyParts: { partId: [{injuryType, mechanism}] } } ]
        persons: [
            { name: '', employeeId: '', bodyParts: {} }
        ],
        description: ''
    }
};

// SVG Shape Geometries (400x650 viewport)
const SVG_SHAPES = {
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
};

const VIEW_CONFIG = {
    anterior: ['skin', 'eyes', 'face', 'ears', 'chest', 'abdomen', 'arms', 'wrists_front', 'handsFingers_front', 'quads', 'knees', 'lowerLegs', 'ankles', 'feetToes_front'],
    posterior: ['skin', 'scalp', 'brainSkull', 'shoulders', 'upperBack', 'elbows', 'lowerBack', 'wrists_back', 'hands_back', 'thighs', 'calves']
};

function getHeatColor(count) {
    if (count === 0) return '#e2e8f0'; // slate-200
    if (count <= 5) return '#fef08a'; // yellow-200
    if (count <= 15) return '#fb923c'; // orange-400
    return '#ef4444'; // red-500
}

function getMicroBarColor(count) {
    if (count === 0) return '#cbd5e1';
    if (count <= 5) return '#eab308';
    if (count <= 15) return '#f97316';
    return '#dc2626';
}

function getMaxCount() {
    return Math.max(...injuriesData.map(p => p.total));
}

// -----------------------------------------------------
// Actions
// -----------------------------------------------------
function setFilter(key, value) {
    state.filters[key] = value;
    // Mock functionality: if it's 'Clear Filters', clear them
    render();
}

function clearFilters() {
    state.filters = { date: 'This Month', project: 'All Projects', contractor: 'All Contractors', severity: 'All' };
    state.selectedPartId = null;
    state.expandedRows.clear();
    render();
}

function toggleRowExp(rowId) {
    if (state.expandedRows.has(rowId)) {
        state.expandedRows.delete(rowId);
    } else {
        state.expandedRows.add(rowId);
    }
    render();
}

function selectBodyPart(partId) {
    // If clicking same part, deselect
    if (state.selectedPartId === partId) {
        state.selectedPartId = null;
        render();
        return;
    }

    // Check if view needs to switch
    const partData = injuriesData.find(p => p.id === partId);
    if (partData && !partData.views.includes(state.view)) {
        state.view = partData.views[0];
        state.notification = `${partData.part} is on ${state.view === 'anterior' ? 'Anterior' : 'Posterior'} view`;
        setTimeout(() => {
            state.notification = null;
            render();
        }, 3500);
    }

    state.selectedPartId = partId;
    // Auto-expand the Level 1 row so the user sees types
    state.expandedRows.add(`part-${partId}`);
    render();
}

// ─────────────────────────────────────────
// Incident Form Actions
// ─────────────────────────────────────────
function openIncidentForm() {
    state.formOpen = true;
    state.formStep = 1;
    state.formSuccess = false;
    state.expandedPersonIdx = 0;
    state.form = {
        date: new Date().toISOString().split('T')[0],
        project: '',
        contractor: '',
        severity: '',
        persons: [
            { name: '', employeeId: '', bodyParts: {} }
        ],
        description: ''
    };
    render();
    requestAnimationFrame(() => {
        document.querySelector('.slide-panel')?.classList.add('open');
        document.querySelector('.panel-overlay')?.classList.add('visible');
    });
}

function closeIncidentForm() {
    document.querySelector('.slide-panel')?.classList.remove('open');
    document.querySelector('.panel-overlay')?.classList.remove('visible');
    setTimeout(() => {
        state.formOpen = false;
        state.formSuccess = false;
        render();
    }, 350);
}

function formSetField(field, value) {
    state.form[field] = value;
    renderFormOnly();
}

function formSelectSeverity(sev) {
    state.form.severity = state.form.severity === sev ? '' : sev;
    renderFormOnly();
}

function formNextStep() {
    if (state.formStep < 3) {
        state.formStep++;
        renderFormOnly();
    }
}

function formPrevStep() {
    if (state.formStep > 1) {
        state.formStep--;
        renderFormOnly();
    }
}

// ── Person-level actions ──
function formAddPerson() {
    state.form.persons.push({ name: '', employeeId: '', bodyParts: {} });
    state.expandedPersonIdx = state.form.persons.length - 1;
    renderFormOnly();
}

function formRemovePerson(pIdx) {
    if (state.form.persons.length <= 1) return; // keep at least 1
    state.form.persons.splice(pIdx, 1);
    if (state.expandedPersonIdx >= state.form.persons.length) {
        state.expandedPersonIdx = state.form.persons.length - 1;
    }
    renderFormOnly();
}

function formTogglePerson(pIdx) {
    state.expandedPersonIdx = state.expandedPersonIdx === pIdx ? -1 : pIdx;
    renderFormOnly();
}

function formSetPersonField(pIdx, field, value) {
    state.form.persons[pIdx][field] = value;
    renderFormOnly();
}

// ── Body part actions (scoped to a person) ──
function formToggleBodyPart(pIdx, partId) {
    const bp = state.form.persons[pIdx].bodyParts;
    if (bp[partId]) {
        delete bp[partId];
    } else {
        bp[partId] = [{ injuryType: '', mechanism: '' }];
    }
    renderFormOnly();
}

function formRemoveBodyPart(pIdx, partId) {
    delete state.form.persons[pIdx].bodyParts[partId];
    renderFormOnly();
}

// ── Injury actions (scoped to a person + body part) ──
function formAddInjury(pIdx, partId) {
    const bp = state.form.persons[pIdx].bodyParts;
    if (bp[partId]) {
        bp[partId].push({ injuryType: '', mechanism: '' });
        renderFormOnly();
    }
}

function formRemoveInjury(pIdx, partId, iIdx) {
    const bp = state.form.persons[pIdx].bodyParts;
    if (bp[partId]) {
        bp[partId].splice(iIdx, 1);
        if (bp[partId].length === 0) delete bp[partId];
        renderFormOnly();
    }
}

function formSetInjuryField(pIdx, partId, iIdx, field, value) {
    const bp = state.form.persons[pIdx].bodyParts;
    if (bp[partId] && bp[partId][iIdx]) {
        bp[partId][iIdx][field] = value;
        renderFormOnly();
    }
}

// ── Validation ──
function getPersonInjuryCount(person) {
    let count = 0;
    Object.values(person.bodyParts).forEach(injuries => {
        count += injuries.filter(i => i.injuryType && i.mechanism).length;
    });
    return count;
}

function isPersonValid(person) {
    if (!person.name.trim()) return false;
    const partIds = Object.keys(person.bodyParts);
    if (partIds.length === 0) return false;
    return partIds.every(pid =>
        person.bodyParts[pid].length > 0 &&
        person.bodyParts[pid].some(inj => inj.injuryType && inj.mechanism)
    );
}

function isClassificationValid() {
    return state.form.persons.length > 0 && state.form.persons.every(isPersonValid);
}

// ── Submit ──
function applyInjuriesToDashboard(bodyPartsMap) {
    Object.keys(bodyPartsMap).forEach(partId => {
        const injuries = bodyPartsMap[partId].filter(inj => inj.injuryType && inj.mechanism);
        if (injuries.length === 0) return;

        let existingPart = RAW_DATA.find(p => p.id === partId);

        if (existingPart) {
            injuries.forEach(inj => {
                let existingType = existingPart.types.find(t => t.type === inj.injuryType);
                if (existingType) {
                    existingType.count += 1;
                    let existingMech = existingType.mechs.find(m => m.mech === inj.mechanism);
                    if (existingMech) {
                        existingMech.count += 1;
                    } else {
                        existingType.mechs.push({ mech: inj.mechanism, count: 1 });
                    }
                } else {
                    existingPart.types.push({
                        type: inj.injuryType,
                        count: 1,
                        mechs: [{ mech: inj.mechanism, count: 1 }]
                    });
                }
                existingPart.total += 1;
            });
        } else {
            const bpMeta = BODY_PARTS_CATALOG.find(bp => bp.id === partId);
            const typesMap = {};
            injuries.forEach(inj => {
                if (!typesMap[inj.injuryType]) {
                    typesMap[inj.injuryType] = { type: inj.injuryType, count: 0, mechs: {} };
                }
                typesMap[inj.injuryType].count += 1;
                if (!typesMap[inj.injuryType].mechs[inj.mechanism]) {
                    typesMap[inj.injuryType].mechs[inj.mechanism] = 0;
                }
                typesMap[inj.injuryType].mechs[inj.mechanism] += 1;
            });
            const types = Object.values(typesMap).map(t => ({
                type: t.type,
                count: t.count,
                mechs: Object.entries(t.mechs).map(([mech, count]) => ({ mech, count }))
            }));
            RAW_DATA.push({
                id: partId,
                part: bpMeta ? bpMeta.label : partId,
                total: injuries.length,
                views: VIEW_CONFIG.anterior.includes(partId) ? ['anterior'] :
                       VIEW_CONFIG.posterior.includes(partId) ? ['posterior'] : ['anterior'],
                types
            });
        }
    });
}

function formSubmit() {
    // Apply every person's injuries to the dashboard
    state.form.persons.forEach(person => {
        applyInjuriesToDashboard(person.bodyParts);
    });

    rebuildInjuriesData();

    state.formSuccess = true;
    renderFormOnly();

    setTimeout(() => {
        closeIncidentForm();
        setTimeout(() => render(), 400);
    }, 2500);
}

function rebuildInjuriesData() {
    injuriesData.length = 0;
    RAW_DATA.forEach(part => {
        let topType = part.types[0];
        part.types.forEach(t => { if (t.count > topType.count) topType = t; });

        let topMech = topType.mechs[0];
        part.types.forEach(t => {
            t.mechs.forEach(m => {
                if (m.count > topMech.count) topMech = m;
            });
        });

        injuriesData.push({
            ...part,
            topTypeName: topType.type,
            topTypeCount: topType.count,
            topMechName: topMech.mech,
            topMechCount: topMech.count
        });
    });
}

// Re-render only the form panel (avoids full dashboard re-render)
function renderFormOnly() {
    const panelBody = document.querySelector('.panel-body');
    const stepper = document.querySelector('.form-stepper');
    const footer = document.querySelector('.panel-footer');
    if (panelBody) panelBody.innerHTML = renderFormStepContent();
    if (stepper) stepper.innerHTML = renderStepperInner();
    if (footer) footer.innerHTML = renderFormFooterInner();
}

// -----------------------------------------------------
// Render Functions
// -----------------------------------------------------

function renderTopBar() {
    return `
    <div class="top-bar">
        <div style="font-weight:700; font-size:1.25rem; color: #0F172A; display:flex; align-items:center; gap:0.5rem">
           <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" style="color:#2563EB">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
           </svg>
           HSE Injury Anatomy
        </div>
        <div style="display:flex; gap: 1rem; flex-wrap: wrap; align-items: flex-end;">
            <div class="filter-group">
                <label>Date Range</label>
                <select class="filter-select" onchange="setFilter('date', this.value)">
                    <option ${state.filters.date === 'This Month' ? 'selected' : ''}>This Month</option>
                    <option ${state.filters.date === 'Last Month' ? 'selected' : ''}>Last Month</option>
                    <option ${state.filters.date === 'YTD' ? 'selected' : ''}>YTD</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Project</label>
                <select class="filter-select" onchange="setFilter('project', this.value)">
                    <option ${state.filters.project === 'All Projects' ? 'selected' : ''}>All Projects</option>
                    <option ${state.filters.project === 'Alpha' ? 'selected' : ''}>Alpha</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Contractor</label>
                <select class="filter-select" onchange="setFilter('contractor', this.value)">
                    <option ${state.filters.contractor === 'All Contractors' ? 'selected' : ''}>All Contractors</option>
                    <option ${state.filters.contractor === 'Acme Corp' ? 'selected' : ''}>Acme Corp</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Severity</label>
                <select class="filter-select" onchange="setFilter('severity', this.value)">
                    <option ${state.filters.severity === 'All' ? 'selected' : ''}>All</option>
                    <option ${state.filters.severity === 'LTI' ? 'selected' : ''}>LTI</option>
                    <option ${state.filters.severity === 'MTI' ? 'selected' : ''}>MTI</option>
                    <option ${state.filters.severity === 'FAC' ? 'selected' : ''}>FAC</option>
                </select>
            </div>
            <button class="btn btn-ghost" onclick="clearFilters()" style="height: 38px; color: #ef4444; margin-bottom: 2px;">
                Clear Filters
            </button>
            <button class="btn-report" onclick="openIncidentForm()">
                <span class="btn-icon">＋</span>
                Report Incident
            </button>
        </div>
    </div>
    `;
}

function renderActiveFilters() {
    let chips = [];
    if (state.selectedPartId) {
        let partName = injuriesData.find(p => p.id === state.selectedPartId)?.part;
        chips.push(`
            <div class="chip">
                <span>Body Part: <strong>${partName}</strong></span>
                <span class="chip-close" onclick="selectBodyPart('${state.selectedPartId}')">✖</span>
            </div>
        `);
    }
    if (state.filters.date !== 'This Month') chips.push(`<div class="chip">Date: ${state.filters.date}</div>`);
    if (state.filters.project !== 'All Projects') chips.push(`<div class="chip">Project: ${state.filters.project}</div>`);
    if (state.filters.contractor !== 'All Contractors') chips.push(`<div class="chip">Contractor: ${state.filters.contractor}</div>`);
    if (state.filters.severity !== 'All') chips.push(`<div class="chip">Severity: ${state.filters.severity}</div>`);

    if (chips.length === 0) return '';
    return `<div class="active-filters">${chips.join('')}</div>`;
}

function renderSVGContent() {
    const activePartsForView = VIEW_CONFIG[state.view];

    // Sort logic to make sure 'skin' is rendered first (bottom-most layer)
    // and 'internalOrgans'/'eyes' are rendered last so they are on top.
    const sortedParts = [...activePartsForView].sort((a, b) => {
        if (a === 'skin') return -1;
        if (b === 'skin') return 1;
        if (a === 'brainSkull' || a === 'eyes' || a === 'ears' || a === 'face') return 1;
        if (b === 'brainSkull' || b === 'eyes' || b === 'ears' || b === 'face') return -1;
        return 0;
    });

    let svgs = sortedParts.map(partId => {
        const itemData = injuriesData.find(p => p.id === partId) || { total: 0 };
        const color = getHeatColor(itemData.total);
        if (!SVG_SHAPES[partId]) return '';

        const isSelected = state.selectedPartId === partId;
        const classes = "body-part " + (isSelected ? "selected" : "");

        return `<g 
            data-part="${partId}"
            class="${classes}"
            fill="${color}"
            onclick="selectBodyPart('${partId}')">
            ${SVG_SHAPES[partId]}
        </g>`;
    }).join('\n');

    return `
        <svg class="body-map" viewBox="0 0 400 650" xmlns="http://www.w3.org/2000/svg">
            ${svgs}
        </svg>
    `;
}

function renderGridCardLeft() {
    return `
    <div class="card" style="display:flex; flex-direction:column;">
        <div class="card-header border-b">
            <div class="card-title">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="text-blue-500">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 13h2l2 3h4l2-3h6M3 17h18"></path>
                </svg>
                Injury Heatmap
            </div>
            <div class="tabs">
                <button class="tab ${state.view === 'anterior' ? 'active' : ''}" onclick="state.view='anterior'; render()">Anterior</button>
                <button class="tab ${state.view === 'posterior' ? 'active' : ''}" onclick="state.view='posterior'; render()">Posterior</button>
            </div>
        </div>
        <div class="card-body svg-container" style="flex:1; background-color: #f8fafc; border-bottom-left-radius: 16px; border-bottom-right-radius: 16px;">
            ${renderSVGContent()}
            <div class="heatmap-legend">
                <div class="heatmap-legend-title">Frequency</div>
                <div class="legend-swatches">
                    <div class="legend-swatch" style="background:#e2e8f0" title="0"></div>
                    <div class="legend-swatch" style="background:#fef08a" title="1-5"></div>
                    <div class="legend-swatch" style="background:#fb923c" title="6-15"></div>
                    <div class="legend-swatch" style="background:#ef4444" title="16+"></div>
                </div>
                <div class="legend-labels">
                    <span>Low</span>
                    <span>High</span>
                </div>
            </div>
        </div>
    </div>
    `;
}

function renderTableRows() {
    let html = '';
    const maxVal = getMaxCount();

    // Filter the table based on selected region
    let visibleData = injuriesData;
    if (state.selectedPartId) {
        visibleData = injuriesData.filter(d => d.id === state.selectedPartId);
    }

    if (visibleData.length === 0) {
        return `<tr><td colspan="6"><div class="empty-state">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <p>No injuries found for selected filters.</p>
        </div></td></tr>`;
    }

    // Sort by count descending
    visibleData = [...visibleData].sort((a, b) => b.total - a.total);

    visibleData.forEach(part => {
        let isPartExp = state.expandedRows.has(`part-${part.id}`);
        let partSelClass = state.selectedPartId === part.id ? 'row-selected' : '';
        let barWidth = ((part.total / maxVal) * 100).toFixed(0);
        let barColor = getMicroBarColor(part.total);

        let typePill = part.total > 0 ? `<span class="badge badge-gray">${part.topTypeName} (${part.topTypeCount})</span>` : '-';
        let mechPill = part.total > 0 ? `<span class="badge badge-indigo">${part.topMechName} (${part.topMechCount})</span>` : '-';

        // Level 1: Body Part
        html += `
            <tr class="hoverable level-1 ${partSelClass}" onclick="selectBodyPart('${part.id}')">
                <td>${part.part}</td>
                <td><strong>${part.total}</strong></td>
                <td>
                    <div class="micro-bar-container">
                        <div class="micro-bar"><div class="micro-bar-fill" style="width: ${barWidth}%; color: ${barColor}"></div></div>
                    </div>
                </td>
                <td>${typePill}</td>
                <td>${mechPill}</td>
                <td style="text-align:right" onclick="event.stopPropagation(); toggleRowExp('part-${part.id}')">
                    <svg class="chevron ${isPartExp ? 'expanded' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                </td>
            </tr>
        `;

        if (isPartExp && part.total > 0) {
            part.types.sort((a, b) => b.count - a.count).forEach(t => {
                let isTypeExp = state.expandedRows.has(`type-${part.id}-${t.type}`);
                let tMech = t.mechs[0]; // Top mech for this type
                t.mechs.forEach(m => { if (m.count > tMech.count) tMech = m; });
                let typeMechPill = `<span class="badge badge-outline">${tMech.mech} (${tMech.count})</span>`;

                // Level 2: Type
                html += `
                    <tr class="hoverable level-2" onclick="toggleRowExp('type-${part.id}-${t.type}')">
                        <td colspan="2">${t.type}</td>
                        <td><strong>${t.count}</strong></td>
                        <td></td>
                        <td>${typeMechPill}</td>
                        <td style="text-align:right">
                             <svg class="chevron ${isTypeExp ? 'expanded' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                            </svg>
                        </td>
                    </tr>
                `;

                if (isTypeExp) {
                    t.mechs.sort((a, b) => b.count - a.count).forEach(m => {
                        // Level 3: Mech
                        html += `
                            <tr class="level-3">
                                <td colspan="3">${m.mech}</td>
                                <td><strong>${m.count}</strong></td>
                                <td></td>
                                <td></td>
                            </tr>
                        `;
                    });
                }
            });
        }
    });
    return html;
}

function renderGridCardRight() {
    return `
    <div class="card" style="display:flex; flex-direction:column;">
        <div class="card-header border-b">
            <div class="card-title">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="text-indigo-500">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                </svg>
                Injury Breakdown
            </div>
            <button class="btn btn-outline" style="font-size:0.75rem; padding: 0.375rem 0.75rem;">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                </svg>
                Export
            </button>
        </div>
        <div class="card-body" style="padding:0; flex:1; overflow-y:auto; overflow-x:auto;">
            <table class="data-table">
                <thead>
                    <tr>
                        <th width="25%">Body Part / Detail</th>
                        <th width="10%">Count</th>
                        <th width="15%">Rel. Volume</th>
                        <th width="20%">Top Type</th>
                        <th width="25%">Top Mechanism</th>
                        <th width="5%"></th>
                    </tr>
                </thead>
                <tbody>
                    ${renderTableRows()}
                </tbody>
            </table>
        </div>
    </div>
    `;
}

// -----------------------------------------------------
// Core Render Loop
// -----------------------------------------------------
function render() {
    const appEl = document.getElementById('app');

    // Notification logic
    let notifHtml = '';
    if (state.notification) {
        notifHtml = `<div class="notification">${state.notification}</div>`;
    }

    // Insights
    let insightsHtml = `
        <div class="insights-strip">
            <h3><svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z"></path></svg> Key Insights</h3>
            <ul>
                <li>Hand/Fingers injuries are dominated by tool impacts (42%).</li>
                <li>Back strains are trending up vs last period (+18%).</li>
                <li>Slip/Trip/Fall is the leading mechanism across legs and feet.</li>
            </ul>
        </div>
    `;

    appEl.innerHTML = `
        ${renderTopBar()}
        ${renderActiveFilters()}
        <div class="container">
            ${insightsHtml}
            <div class="grid-2col">
                ${renderGridCardLeft()}
                ${renderGridCardRight()}
            </div>
        </div>
        
        <!-- Tooltip Element -->
        <div id="hover-tooltip" class="tooltip">
            <div class="tooltip-header"><span id="tt-name">-</span> <span id="tt-total" style="color:var(--gray-500)">0</span></div>
            <div class="tooltip-stat"><span>Top Type:</span> <span id="tt-type">-</span></div>
            <div class="tooltip-stat"><span>Top Mechanism:</span> <span id="tt-mech">-</span></div>
        </div>
        ${notifHtml}

        <!-- Incident Form Panel -->
        ${renderIncidentPanel()}
    `;

    bindSVGInteractions();

    // If form is open, trigger panel open after DOM update
    if (state.formOpen) {
        requestAnimationFrame(() => {
            document.querySelector('.slide-panel')?.classList.add('open');
            document.querySelector('.panel-overlay')?.classList.add('visible');
        });
    }
}

function bindSVGInteractions() {
    const parts = document.querySelectorAll('g.body-part');
    const tt = document.getElementById('hover-tooltip');

    parts.forEach(el => {
        el.addEventListener('mouseenter', (e) => {
            const partId = el.getAttribute('data-part');
            const data = injuriesData.find(p => p.id === partId);
            if (data) {
                document.getElementById('tt-name').innerText = data.part;
                document.getElementById('tt-total').innerText = `Total: ${data.total}`;

                if (data.total > 0) {
                    document.getElementById('tt-type').innerText = `${data.topTypeName} (${data.topTypeCount})`;
                    document.getElementById('tt-mech').innerText = `${data.topMechName} (${data.topMechCount})`;
                } else {
                    document.getElementById('tt-type').innerText = `None`;
                    document.getElementById('tt-mech').innerText = `None`;
                }

                tt.classList.add('visible');
            }
        });

        el.addEventListener('mouseleave', () => {
            tt.classList.remove('visible');
        });

        el.addEventListener('mousemove', (e) => {
            // Position near cursor
            let x = e.clientX + 15;
            let y = e.clientY + 15;
            // Prevent going off screen right
            if (x + 250 > window.innerWidth) x = e.clientX - 260;
            // Prevent going off screen bottom
            if (y + 100 > window.innerHeight) y = e.clientY - 120;

            tt.style.left = x + 'px';
            tt.style.top = y + 'px';
        });
    });
}

// ─────────────────────────────────────────
// Incident Form Rendering
// ─────────────────────────────────────────

function renderIncidentPanel() {
    if (!state.formOpen) return '';
    return `
        <div class="panel-overlay" onclick="closeIncidentForm()"></div>
        <div class="slide-panel">
            <!-- Header -->
            <div class="panel-header">
                <div class="panel-header-title">
                    <div class="panel-icon">
                        <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                    </div>
                    <h2>Report Incident<span>Record a new injury observation</span></h2>
                </div>
                <button class="panel-close" onclick="closeIncidentForm()">
                    <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>

            ${state.formSuccess ? '' : `
            <!-- Stepper -->
            <div class="form-stepper">
                ${renderStepperInner()}
            </div>`}

            <!-- Body -->
            <div class="panel-body">
                ${renderFormStepContent()}
            </div>

            ${state.formSuccess ? '' : `
            <!-- Footer -->
            <div class="panel-footer">
                ${renderFormFooterInner()}
            </div>`}
        </div>
    `;
}

function renderStepperInner() {
    const steps = ['Details', 'Classification', 'Review'];
    let html = '';
    steps.forEach((name, i) => {
        const num = i + 1;
        const cls = state.formStep === num ? 'active' : (state.formStep > num ? 'completed' : '');
        const checkIcon = state.formStep > num ? '✓' : num;
        html += `<div class="step-item ${cls}"><span class="step-number">${checkIcon}</span>${name}</div>`;
        if (i < steps.length - 1) {
            html += `<div class="step-divider ${state.formStep > num ? 'completed' : ''}"></div>`;
        }
    });
    return html;
}

function renderFormStepContent() {
    if (state.formSuccess) {
        return renderSuccessState();
    }
    switch (state.formStep) {
        case 1: return renderStep1();
        case 2: return renderStep2();
        case 3: return renderStep3();
        default: return '';
    }
}

function renderStep1() {
    const f = state.form;
    return `
    <div class="form-step active">
        <div class="form-group">
            <label class="form-label">Date of Incident <span class="required">*</span></label>
            <input type="date" class="form-input" value="${f.date}" onchange="formSetField('date', this.value)" />
        </div>

        <div class="form-row">
            <div class="form-group">
                <label class="form-label">Project <span class="required">*</span></label>
                <select class="form-select" onchange="formSetField('project', this.value)">
                    <option value="" ${!f.project ? 'selected' : ''}>Select project…</option>
                    ${PROJECTS_LIST.map(p => `<option value="${p}" ${f.project === p ? 'selected' : ''}>${p}</option>`).join('')}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Contractor <span class="required">*</span></label>
                <select class="form-select" onchange="formSetField('contractor', this.value)">
                    <option value="" ${!f.contractor ? 'selected' : ''}>Select contractor…</option>
                    ${CONTRACTORS_LIST.map(c => `<option value="${c}" ${f.contractor === c ? 'selected' : ''}>${c}</option>`).join('')}
                </select>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">Severity Classification <span class="required">*</span></label>
            <div class="severity-options">
                ${['LTI', 'MTI', 'FAC', 'Near Miss'].map(sev => {
                    const key = sev.replace(' ', '').toLowerCase();
                    const dotCls = sev === 'LTI' ? 'lti' : sev === 'MTI' ? 'mti' : sev === 'FAC' ? 'fac' : 'nm';
                    return `<div class="severity-option ${f.severity === sev ? 'selected' : ''}" onclick="formSelectSeverity('${sev}')">
                        <span class="sev-dot ${dotCls}"></span>${sev}
                    </div>`;
                }).join('')}
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">Brief Description <span class="label-hint">(optional)</span></label>
            <textarea class="form-textarea" placeholder="What happened? Any additional context…" oninput="formSetField('description', this.value)">${f.description}</textarea>
        </div>
    </div>
    `;
}

function renderStep2() {
    const f = state.form;
    const persons = f.persons;

    // Build person accordion cards
    let personsHtml = persons.map((person, pIdx) => {
        const isExpanded = state.expandedPersonIdx === pIdx;
        const injCount = getPersonInjuryCount(person);
        const avatarColor = `c${pIdx % 6}`;
        const initials = person.name.trim() ? person.name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().substring(0, 2) : `P${pIdx + 1}`;
        const displayName = person.name.trim() || `Person ${pIdx + 1}`;
        const bpCount = Object.keys(person.bodyParts).length;

        let bodyHtml = '';
        if (isExpanded) {
            // Name / ID fields
            bodyHtml += `
            <div class="person-name-row">
                <div class="form-group">
                    <label class="form-label">Full Name <span class="required">*</span></label>
                    <input type="text" class="form-input" placeholder="e.g. John Smith" value="${person.name}" oninput="formSetPersonField(${pIdx}, 'name', this.value)" />
                </div>
                <div class="form-group">
                    <label class="form-label">Employee / Badge ID <span class="label-hint">(optional)</span></label>
                    <input type="text" class="form-input" placeholder="e.g. EMP-1234" value="${person.employeeId}" oninput="formSetPersonField(${pIdx}, 'employeeId', this.value)" />
                </div>
            </div>`;

            // Body part chips
            const selectedIds = Object.keys(person.bodyParts);
            bodyHtml += `
            <div class="form-group">
                <label class="form-label">Body Parts Affected <span class="required">*</span></label>
                <div class="body-part-selector">
                    ${BODY_PARTS_CATALOG.map(bp => {
                        const isSel = !!person.bodyParts[bp.id];
                        const cnt = isSel ? person.bodyParts[bp.id].filter(i => i.injuryType && i.mechanism).length : 0;
                        return `<div class="bp-chip ${isSel ? 'selected' : ''}" onclick="formToggleBodyPart(${pIdx}, '${bp.id}')">
                            <span class="bp-dot"></span>${bp.label}${cnt > 0 ? `<span class="bp-count">${cnt}</span>` : ''}
                        </div>`;
                    }).join('')}
                </div>
            </div>`;

            // Per-body-part injury groups
            if (selectedIds.length > 0) {
                bodyHtml += `<div class="section-divider"><span>Injuries for ${displayName}</span></div>`;
                selectedIds.forEach(partId => {
                    const bpMeta = BODY_PARTS_CATALOG.find(bp => bp.id === partId);
                    const injuries = person.bodyParts[partId];
                    const label = bpMeta ? bpMeta.label : partId;
                    const filledCount = injuries.filter(inj => inj.injuryType && inj.mechanism).length;

                    let injuryRowsHtml = injuries.map((inj, iIdx) => `
                        <div class="injury-entry">
                            <span class="entry-num">${iIdx + 1}</span>
                            <div class="entry-fields">
                                <div class="entry-field">
                                    <label>Type</label>
                                    <select onchange="formSetInjuryField(${pIdx}, '${partId}', ${iIdx}, 'injuryType', this.value)">
                                        <option value="">Select…</option>
                                        ${INJURY_TYPES.map(t => `<option value="${t}" ${inj.injuryType === t ? 'selected' : ''}>${t}</option>`).join('')}
                                    </select>
                                </div>
                                <div class="entry-field">
                                    <label>Mechanism</label>
                                    <select onchange="formSetInjuryField(${pIdx}, '${partId}', ${iIdx}, 'mechanism', this.value)">
                                        <option value="">Select…</option>
                                        ${MECHANISMS.map(m => `<option value="${m}" ${inj.mechanism === m ? 'selected' : ''}>${m}</option>`).join('')}
                                    </select>
                                </div>
                            </div>
                            ${injuries.length > 1 ? `
                            <button class="injury-entry-remove" onclick="formRemoveInjury(${pIdx}, '${partId}', ${iIdx})" title="Remove">
                                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>` : ''}
                        </div>
                    `).join('');

                    bodyHtml += `
                    <div class="bp-group">
                        <div class="bp-group-header">
                            <div class="bp-group-header-left">
                                <span class="bp-group-title">${label}</span>
                                <span class="bp-group-count">${filledCount} ${filledCount === 1 ? 'injury' : 'injuries'}</span>
                            </div>
                            <button class="bp-group-remove" onclick="formRemoveBodyPart(${pIdx}, '${partId}')" title="Remove body part">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                            </button>
                        </div>
                        <div class="bp-group-body">
                            ${injuryRowsHtml}
                            <button class="btn-add-injury" onclick="formAddInjury(${pIdx}, '${partId}')">
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"></path></svg>
                                Add another injury
                            </button>
                        </div>
                    </div>`;
                });
            }
        }

        return `
        <div class="person-card ${isExpanded ? 'expanded' : ''}">
            <div class="person-card-header" onclick="formTogglePerson(${pIdx})">
                <div class="person-avatar ${avatarColor}">${initials}</div>
                <div class="person-header-info">
                    <div class="person-header-name">${displayName}</div>
                    <div class="person-header-meta">
                        ${person.employeeId ? `<span>ID: ${person.employeeId}</span>` : ''}
                        ${bpCount > 0 ? `<span>${bpCount} body ${bpCount === 1 ? 'part' : 'parts'}</span>` : ''}
                    </div>
                </div>
                <div class="person-header-right">
                    ${injCount > 0 ? `<span class="person-injury-count">${injCount} ${injCount === 1 ? 'injury' : 'injuries'}</span>` : ''}
                    ${persons.length > 1 ? `<button class="person-remove-btn" onclick="event.stopPropagation(); formRemovePerson(${pIdx})" title="Remove person">
                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>` : ''}
                    <svg class="person-chevron" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
                </div>
            </div>
            ${isExpanded ? `<div class="person-card-body">${bodyHtml}</div>` : ''}
        </div>`;
    }).join('');

    return `
    <div class="form-step active">
        <div style="margin-bottom: 0.25rem">
            <label class="form-label">Involved Persons <span class="required">*</span></label>
            <span class="label-hint" style="display:block; font-size: 0.75rem; color: var(--gray-400)">Add each injured person, then select their body parts and injuries</span>
        </div>

        ${personsHtml}

        <button class="btn-add-person" onclick="formAddPerson()">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4"></path></svg>
            Add another person
        </button>
    </div>
    `;
}

function renderStep3() {
    const f = state.form;

    // Count totals
    let totalPersons = f.persons.length;
    let totalInjuries = 0;
    f.persons.forEach(p => { totalInjuries += getPersonInjuryCount(p); });

    // Build per-person review blocks
    let personsReviewHtml = f.persons.map((person, pIdx) => {
        const avatarColor = `c${pIdx % 6}`;
        const initials = person.name.trim() ? person.name.trim().split(/\s+/).map(w => w[0]).join('').toUpperCase().substring(0, 2) : `P${pIdx + 1}`;
        const pInjCount = getPersonInjuryCount(person);

        let bpHtml = Object.keys(person.bodyParts).map(pid => {
            const bpMeta = BODY_PARTS_CATALOG.find(bp => bp.id === pid);
            const label = bpMeta ? bpMeta.label : pid;
            const injuries = person.bodyParts[pid].filter(i => i.injuryType && i.mechanism);
            if (injuries.length === 0) return '';

            const injListHtml = injuries.map(inj => `
                <div class="review-injury-row">
                    <span style="color: var(--gray-400)">•</span>
                    <span class="review-badge blue">${inj.injuryType}</span>
                    <span style="color: var(--gray-400)">→</span>
                    <span class="review-badge indigo">${inj.mechanism}</span>
                </div>
            `).join('');

            return `
            <div class="review-bp-group">
                <div class="review-bp-name">${label}</div>
                <div class="review-injuries-list">${injListHtml}</div>
            </div>`;
        }).join('');

        return `
        <div class="review-person-block">
            <div class="review-person-name">
                <span class="mini-avatar ${avatarColor}">${initials}</span>
                ${person.name || 'Unnamed'}
                ${person.employeeId ? `<span style="font-weight:400; color:var(--gray-400); font-size:0.75rem">ID: ${person.employeeId}</span>` : ''}
                <span class="person-injury-count">${pInjCount} ${pInjCount === 1 ? 'injury' : 'injuries'}</span>
            </div>
            ${bpHtml}
        </div>`;
    }).join('');

    return `
    <div class="form-step active">
        <div style="margin-bottom: 0.25rem">
            <h3 style="font-size: 1rem; font-weight: 700; color: var(--gray-900)">Review & Confirm</h3>
            <p style="font-size: 0.8rem; color: var(--gray-500)">Please verify all details before submitting.</p>
        </div>

        <div class="review-card">
            <div class="review-section">
                <div class="review-section-title">Date</div>
                <div class="review-section-value">${f.date || '—'}</div>
            </div>
            <div class="review-section">
                <div class="review-section-title">Project / Contractor</div>
                <div class="review-section-value">${f.project || '—'} · ${f.contractor || '—'}</div>
            </div>
            <div class="review-section">
                <div class="review-section-title">Severity</div>
                <div class="review-section-value">
                    <span class="review-badge blue">${f.severity || '—'}</span>
                </div>
            </div>
            <div class="review-section">
                <div class="review-section-title">Involved Persons <span style="font-weight:400; color:var(--gray-400)">(${totalPersons} ${totalPersons === 1 ? 'person' : 'persons'}, ${totalInjuries} total ${totalInjuries === 1 ? 'injury' : 'injuries'})</span></div>
                <div class="review-section-value" style="font-weight: 400">
                    ${personsReviewHtml}
                </div>
            </div>
            ${f.description ? `
            <div class="review-section">
                <div class="review-section-title">Description</div>
                <div class="review-section-value" style="font-weight: 400; font-size: 0.85rem; color: var(--gray-700)">${f.description}</div>
            </div>` : ''}
        </div>
    </div>
    `;
}

function renderSuccessState() {
    return `
    <div class="success-state">
        <div class="success-circle">
            <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="white" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"></path>
            </svg>
        </div>
        <h3>Incident Reported</h3>
        <p>The injury record has been added to the dashboard. The heatmap and breakdown table have been updated.</p>
    </div>
    `;
}

function renderFormFooterInner() {
    const f = state.form;
    const step = state.formStep;

    // Validation per step
    let canProceed = false;
    if (step === 1) {
        canProceed = f.date && f.project && f.contractor && f.severity;
    } else if (step === 2) {
        canProceed = isClassificationValid();
    } else if (step === 3) {
        canProceed = true;
    }

    let leftHtml = '';
    let rightHtml = '';

    if (step > 1) {
        leftHtml = `<button class="btn-back" onclick="formPrevStep()">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            Back
        </button>`;
    } else {
        leftHtml = `<button class="btn-back" onclick="closeIncidentForm()">Cancel</button>`;
    }

    if (step < 3) {
        rightHtml = `<button class="btn-next" onclick="formNextStep()" ${canProceed ? '' : 'disabled'}>
            Next
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
        </button>`;
    } else {
        rightHtml = `<button class="btn-submit" onclick="formSubmit()">
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            Submit Incident
        </button>`;
    }

    return `
        <div class="panel-footer-left">${leftHtml}</div>
        <div>${rightHtml}</div>
    `;
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    render();
});
