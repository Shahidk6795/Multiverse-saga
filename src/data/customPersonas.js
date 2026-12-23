export const API_URL = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json';

export const STAT_KEYS = ['intelligence', 'strength', 'speed', 'durability', 'power', 'combat'];

export const UNIVERSE_LABELS = {
  marvel: 'Marvel',
  dc: 'DC',
  boys: 'The Boys',
  other: 'Invincible & Indie',
};

// The API stores a variant title in `publisher` for these records, so they are assigned by id.
const MARVEL_IDS = new Set([
  24, 26, 30, 34, 40, 48, 130, 135, 157, 213, 247, 313, 356, 361, 379, 416, 442, 477, 517,
  577, 581, 590, 654, 659, 672, 687, 689, 690, 693, 697, 707, 726,
]);
const DC_IDS = new Set([
  63, 68, 71, 265, 266, 267, 334, 340, 454, 491, 505, 546, 549, 561, 562, 563, 613, 644,
]);

const profile = (primary, secondary, watermark, threat, orbitals, quote, summary, extra = {}) => ({
  primary, secondary, watermark, threat, orbitals, quote, summary, ...extra,
});

// Keyed by API id, because names such as "Batman" and "Flash" repeat in the data.
export const SPOTLIGHT_OVERRIDES = {
  346: profile('#e62429', '#f5b301', 'STARK', 'Omega Asset',
    ['Arc Reactor', 'Mark LXXXV', 'F.R.I.D.A.Y.', 'Repulsors'], 'I am Iron Man.',
    "Genius, billionaire, and the only guy in the room who built his own heart. I don't wait for permission to save the world. I send the invoice afterwards.",
    { signature: 'Nanotech Armor' }),
  620: profile('#d8232a', '#1f4fd8', 'SPIDEY', 'Friendly Neighborhood',
    ['Web Shooters', 'Spider-Sense', 'Wall Crawl', 'Queens'], 'With great power comes great responsibility.',
    "Okay, so, radioactive spider, long story. I fight guys dressed as animals and still make it to class. Mostly. Please don't tell Aunt May about the ceiling thing.",
    { signature: 'Spider-Sense' }),
  70: profile('#f2c200', '#27324a', 'GOTHAM', 'Contingency Master',
    ['Batarang', 'Detective', 'Batmobile', 'No Guns'], "I'm Batman.",
    'I have no powers. I have preparation. I have studied every weakness in this city, including those of my friends. Especially those of my friends.',
    { signature: 'Tactical Preparation' }),
  644: profile('#1763d6', '#d81f26', 'KRYPTON', 'Planetary Guardian',
    ['Heat Vision', 'Flight', 'Frost Breath', 'Daily Planet'], 'Up, up and away!',
    "I was raised in Kansas to help whoever's in front of me. The flying is useful. But the part that matters is stopping to ask if you're all right.",
    { signature: 'Solar-Powered Physiology', displayName: 'Superman' }),
  213: profile('#c4101c', '#5a5a66', 'CHIMICHANGA', 'Fourth Wall Breach',
    ['Katanas', 'Healing Factor', 'Tacos', 'Maximum Effort'], 'Maximum effort!',
    "Hi! Yes, you, holding the mouse. I regenerate, I overshare, and somebody built me a whole website. I'd cry, but the mask hides it and the budget can't animate it.",
    { signature: 'Regenerative Chaos' }),
  717: profile('#f2b705', '#1d3f8f', 'WEAPON X', 'Berserker Class',
    ['Adamantium', 'Healing Factor', 'Tracker', 'Snikt'], "I'm the best there is at what I do.",
    "Been shot, burned, frozen and rebuilt. Still here, bub. I don't do speeches. You leave the kid alone, or you find out what six claws sound like.",
    { signature: 'Adamantium Claws' }),
  659: profile('#2b7fff', '#c9a227', 'ASGARD', 'Cosmic Deity',
    ['Mjolnir', 'Storm', 'Bifrost', 'Worthy'], 'Bring me Thanos!',
    'I am Thor, son of Odin, and I have faced giants, serpents and family dinners. Stand behind me, friend. The sky and I have an understanding.',
    { signature: 'God of Thunder', displayName: 'Thor' }),
  332: profile('#38a832', '#6d2e8f', 'SMASH', 'Catastrophic',
    ['Gamma', 'Thunderclap', 'Rage', 'Leap'], 'Hulk smash!',
    'Puny website want Hulk explain Hulk. Banner talk too much. Hulk strongest one there is. Make Hulk angry, Hulk get stronger. Simple.',
    { signature: 'Gamma Strength' }),
  106: profile('#8b4cf6', '#4b5570', 'WAKANDA', 'Sovereign Protector',
    ['Vibranium', 'Kinetic Suit', 'Heart-Shaped Herb', 'King'], 'Wakanda forever!',
    'A king does not have the luxury of acting only for himself. I wear the mantle for my people, and I carry those who wore it before me.',
    { signature: 'Vibranium Habit' }),
  226: profile('#ff7a18', '#0f8b8d', 'SANCTUM', 'Mystic Supreme',
    ['Eye of Agamotto', 'Cloak', 'Portals', 'Mirror Realm'], 'By the Hoary Hosts of Hoggoth!',
    'I was a surgeon with perfect hands and an unbearable ego. I lost the hands. I kept enough of the ego to argue with interdimensional tyrants.',
    { signature: 'Sorcery' }),
  720: profile('#d7263d', '#d4a017', 'AMAZON', 'Divine Champion',
    ['Lasso of Truth', 'Bracelets', 'Themyscira', 'Tiara'], 'Great Hera!',
    'I was trained to win wars and chose to end them. Take my hand if you want peace. If you want to harm the defenceless, you will meet my shield first.',
    { signature: 'Lasso of Truth' }),
  265: profile('#e10600', '#ffd100', 'SPEED', 'Temporal Hazard',
    ['Speed Force', 'Phasing', 'Central City', 'Forensics'], 'Run, Barry, run.',
    "I'm a forensic scientist who's always late, which is embarrassing for the fastest man alive. Give me one second. Honestly, that's plenty.",
    { signature: 'Speed Force', displayName: 'The Flash' }),
  370: profile('#7b2fbf', '#3ddc57', 'HAHAHA', 'Arkham Priority',
    ['Chaos', 'Joker Venom', 'Wild Card', 'Arkham'], 'Why so serious?',
    "Oh, you wanted a biography? I've got several, and they're all true on alternate Tuesdays. Come closer. The flower on my lapel is perfectly harmless.",
    { signature: 'Unpredictability' }),
  612: profile('#b30012', '#2fbf4a', 'HELLSPAWN', 'Infernal',
    ['Necroplasm', 'Living Cape', 'Chains', 'Alleys'], "I'm nobody's soldier.",
    'I made a deal to see my wife again. Hell kept the fine print. Now I wear its uniform in the alleys and spend its power against it.',
    { signature: 'Necroplasm' }),
  322: profile('#c8321e', '#c98a2b', 'B.P.R.D.', 'Paranormal Class',
    ['Right Hand of Doom', 'Samaritan', 'B.P.R.D.', 'Horns Filed'], 'Aw, crap.',
    "Born to bring about the end of the world. Didn't care for the job. I punch monsters for the Bureau, feed the cats, and file down the horns. Mostly on schedule.",
    { signature: 'Right Hand of Doom' }),
};

const extraHero = (slug, universe, name, fullName, aliases, affiliation, stats, custom) => ({
  id: `extra-${slug}`,
  name,
  fullName,
  aliases,
  affiliation,
  universe,
  image: null,
  thumb: null,
  stats: Object.fromEntries(STAT_KEYS.map((key, i) => [key, stats[i]])),
  ...custom,
});

export const EXTRA_ROSTER = [
  extraHero('homelander', 'boys', 'Homelander', 'John', ['The Homelander'], 'The Seven, Vought International', [70, 95, 88, 96, 92, 62],
    profile('#c8102e', '#1d4ed8', 'VOUGHT', 'Extinction Risk', ['Laser Eyes', 'Flight', 'Milk', 'The Seven'], 'I can do whatever I want.',
      "I'm your hero. I love this country and this country loves me. You do love me, don't you? Smile when you answer. I can hear your heart.", { signature: 'Laser Vision' })),
  extraHero('butcher', 'boys', 'Billy Butcher', 'William Butcher', ['Butcher'], 'The Boys', [82, 40, 30, 55, 45, 88],
    profile('#a61b1b', '#4a5568', 'BUTCHER', 'Supe Hunter', ['Crowbar', 'Temp V', 'Terror', 'Grudge'], 'Diabolical.',
      "Right, listen. Every one of them caped tossers is a loaded gun with a PR team. I've got a crowbar, a bad attitude and nothing I mind losing. Oi, try me.", { signature: 'Ruthless Planning' })),
  extraHero('soldier-boy', 'boys', 'Soldier Boy', 'Ben', ['Original Supe'], 'Payback, Vought International', [55, 90, 60, 94, 85, 86],
    profile('#3f6b3a', '#b8892b', 'PAYBACK', 'Radioactive', ['Shield', 'Energy Blast', 'War Hero', 'Cold Case'], 'Back in my day, heroes hit back.',
      "I sold war bonds, made movies and punched whatever Vought pointed me at. Then I wake up and everyone's got feelings and tiny telephones. Unbelievable.", { signature: 'Chest Energy Blast' })),
  extraHero('starlight', 'boys', 'Starlight', 'Annie January', ['Annie'], 'The Boys, formerly The Seven', [75, 60, 45, 70, 80, 55],
    profile('#f5b700', '#5b8def', 'STARLIGHT', 'Luminous', ['Light Blast', 'Grid Draw', 'Truth', 'Iowa'], 'I am done playing along.',
      "I grew up believing the costume meant something. Turns out it mostly meant merchandise. So I'm making it mean something myself, with the lights all the way up.", { signature: 'Electrical Light Burst' })),
  extraHero('a-train', 'boys', 'A-Train', 'Reggie Franklin', ['Fastest Man Alive'], 'The Seven, Vought International', [50, 55, 98, 55, 60, 45],
    profile('#1e6fff', '#c7d2fe', 'A-TRAIN', 'High Velocity', ['Compound V', 'Sprint', 'Sponsors', 'Heart Strain'], "Can't stop, won't stop.",
      "Fastest man alive, got the shoe deal to prove it. You slow down in this business, somebody replaces you. So I don't slow down, even when my chest says to.", { signature: 'Super Speed' })),
  extraHero('omni-man', 'other', 'Omni-Man', 'Nolan Grayson', ['Nolan'], 'Viltrum Empire, formerly Guardians of the Globe', [85, 98, 90, 97, 95, 94],
    profile('#d11f2f', '#9ca3af', 'VILTRUM', 'Conquest Class', ['Flight', 'Smart Atoms', 'Empire', 'Mustache'], 'Think, Mark!',
      'I have lived for thousands of years. Your cities are young and your lives are brief. I told myself this planet was an assignment. It became harder than that.', { signature: 'Viltrumite Physiology' })),
  extraHero('invincible', 'other', 'Invincible', 'Mark Grayson', ['Mark'], 'Guardians of the Globe', [68, 90, 85, 92, 86, 70],
    profile('#f4c20d', '#1f8fff', 'INVINCIBLE', 'Rising Titan', ['Flight', 'Smart Atoms', 'Seance Dog', 'Half-Viltrumite'], "You, Dad. I'd still have you.",
      "So I finally got powers, and it turns out they come with homework, a breakup risk and a whole alien empire. I get knocked down a lot. I keep getting up.", { signature: 'Never Staying Down' })),
];

const PALETTES = {
  marvel: [['#c81e28', '#2456c8'], ['#d9480f', '#7c1d2e'], ['#b91c4b', '#3b2f8f'], ['#e03131', '#8a6d1d']],
  dc: [['#1d5fd1', '#d4a514'], ['#0e7490', '#312e81'], ['#2563eb', '#475569'], ['#4338ca', '#0f766e']],
  other: [['#0f9d6e', '#6d28d9'], ['#c2740c', '#1f6f78'], ['#9d4edd', '#2d6a4f'], ['#d1495b', '#30638e']],
};

const THREATS = ['Street Level', 'Enhanced', 'Elevated', 'Severe', 'Omega'];

const clean = (value) => (!value || value === '-' || value === 'null' ? '' : String(value));

const universeOf = (raw) => {
  const publisher = raw.biography.publisher || '';
  if (publisher.includes('Marvel') || MARVEL_IDS.has(raw.id)) return 'marvel';
  if (publisher.includes('DC') || DC_IDS.has(raw.id)) return 'dc';
  return 'other';
};

const dossier = (universe, name, alignment, occupation, base, best) => {
  const stance = alignment === 'good' ? 'cooperative' : alignment === 'bad' ? 'hostile' : 'unaligned';
  const job = occupation ? `Known occupation: ${occupation.split(/[;,]/)[0].trim()}.` : 'Occupation unrecorded.';
  const site = base ? `Last listed base: ${base.split(/[;,]/)[0].trim()}.` : 'No fixed base on record.';
  if (universe === 'marvel') return `S.H.I.E.L.D. FILE // Subject ${name} is assessed as ${stance}. ${job} ${site} Field agents should note a marked strength in ${best}.`;
  if (universe === 'dc') return `BATCOMPUTER DOSSIER // ${name}. Disposition: ${stance}. ${job} ${site} Primary advantage: ${best}. Contingency plan on file.`;
  return `ARCHIVE RECORD // ${name} is catalogued as ${stance}. ${job} ${site} Curators rank ${best} as the standout attribute.`;
};

export const normalizeHero = (raw) => {
  const universe = universeOf(raw);
  const stats = Object.fromEntries(STAT_KEYS.map((key) => [key, Number(raw.powerstats?.[key]) || 0]));
  const best = STAT_KEYS.reduce((a, b) => (stats[b] > stats[a] ? b : a));
  const average = STAT_KEYS.reduce((sum, key) => sum + stats[key], 0) / STAT_KEYS.length;
  const [primary, secondary] = PALETTES[universe][raw.id % PALETTES[universe].length];
  const occupation = clean(raw.work?.occupation);
  const base = clean(raw.work?.base);
  const override = SPOTLIGHT_OVERRIDES[raw.id];

  return {
    id: raw.id,
    name: override?.displayName || raw.name,
    fullName: clean(raw.biography.fullName) || 'Identity classified',
    aliases: (raw.biography.aliases || []).map(clean).filter(Boolean),
    affiliation: clean(raw.connections?.groupAffiliation) || 'Independent',
    universe,
    image: raw.images?.lg || null,
    thumb: raw.images?.sm || null,
    stats,
    primary,
    secondary,
    watermark: raw.name.split(/[\s-]/)[0].toUpperCase().slice(0, 10),
    threat: THREATS[Math.min(4, Math.floor(average / 20))],
    signature: `Peak ${best}`,
    orbitals: [UNIVERSE_LABELS[universe], clean(raw.appearance?.race) || 'Unclassified', `Peak ${best}`, clean(raw.biography.alignment) || 'unknown'],
    quote: 'No statement on record.',
    summary: dossier(universe, raw.name, raw.biography.alignment, occupation, base, best),
    ...override,
  };
};

const FEATURED_ORDER = [346, 620, 70, 644, 213, 717, 659, 332, 106, 226, 720, 265, 370, 612, 322];

export const buildRoster = (apiList) => {
  const heroes = apiList.map(normalizeHero);
  const byId = new Map(heroes.map((hero) => [hero.id, hero]));
  const featured = FEATURED_ORDER.map((id) => byId.get(id)).filter(Boolean);
  const rest = heroes.filter((hero) => !FEATURED_ORDER.includes(hero.id));
  return [...featured, ...EXTRA_ROSTER, ...rest];
};
