export type ContentMode = 'All' | 'Base Game' | 'Iceborne'

export type Monster = {
  id: string
  name: string
  kind: string
  element: string
  habitat: string
  rank: 'High Rank' | 'Master Rank'
  expansion: Exclude<ContentMode, 'All'>
  icon: string
  image: string
  scene: string
  scenePosition: string
  renderScale: number
  imageSource: string
  rarity: number
  threat: number
  weaknesses: Record<string, number>
  drops: string[]
  quests: string[]
  notes: string[]
  description: string
}

type MonsterSeed = readonly [
  name: string,
  kind: string,
  habitat: string,
  element: string,
  recommendedElement: string,
  threat: number,
]

const baseGameRoster: MonsterSeed[] = [
  ['Great Jagras', 'Fanged Wyvern', 'Ancient Forest', 'Raw', 'Fire', 1],
  ['Kulu-Ya-Ku', 'Bird Wyvern', 'Ancient Forest / Wildspire Waste', 'Raw', 'Water', 1],
  ['Pukei-Pukei', 'Bird Wyvern', 'Ancient Forest / Wildspire Waste', 'Poison', 'Thunder', 1],
  ['Barroth', 'Brute Wyvern', 'Wildspire Waste', 'Water', 'Fire', 1],
  ['Jyuratodus', 'Piscine Wyvern', 'Wildspire Waste', 'Water', 'Thunder', 1],
  ['Tobi-Kadachi', 'Fanged Wyvern', 'Ancient Forest', 'Thunder', 'Water', 2],
  ['Anjanath', 'Brute Wyvern', 'Ancient Forest / Wildspire Waste', 'Fire', 'Water', 2],
  ['Rathian', 'Flying Wyvern', 'Ancient Forest / Wildspire Waste', 'Fire / Poison', 'Dragon', 2],
  ['Tzitzi-Ya-Ku', 'Bird Wyvern', 'Coral Highlands', 'Stun', 'Thunder', 1],
  ['Paolumu', 'Flying Wyvern', 'Coral Highlands', 'Wind', 'Fire', 2],
  ['Great Girros', 'Fanged Wyvern', 'Rotten Vale', 'Paralysis', 'Water', 2],
  ['Radobaan', 'Brute Wyvern', 'Rotten Vale', 'Sleep', 'Dragon', 2],
  ['Legiana', 'Flying Wyvern', 'Coral Highlands', 'Ice', 'Fire', 2],
  ['Odogaron', 'Fanged Wyvern', 'Coral Highlands / Rotten Vale', 'Bleed', 'Ice', 2],
  ['Rathalos', 'Flying Wyvern', 'Ancient Forest', 'Fire / Poison', 'Dragon', 3],
  ['Diablos', 'Flying Wyvern', 'Wildspire Waste', 'Raw', 'Ice', 3],
  ['Kirin', 'Elder Dragon', 'Coral Highlands', 'Thunder', 'Fire', 4],
  ['Zorah Magdaros', 'Elder Dragon', 'Great Ravine', 'Fire', 'Water', 4],
  ["Dodogama", 'Fanged Wyvern', "Elder's Recess", 'Blast', 'Thunder', 2],
  ['Pink Rathian', 'Flying Wyvern', 'Coral Highlands / Wildspire Waste', 'Fire / Poison', 'Dragon', 3],
  ['Bazelgeuse', 'Flying Wyvern', 'Multiple locales', 'Fire / Blast', 'Thunder', 4],
  ['Deviljho', 'Brute Wyvern', 'Multiple locales', 'Dragon', 'Thunder', 4],
  ['Azure Rathalos', 'Flying Wyvern', "Elder's Recess", 'Fire / Poison', 'Dragon', 3],
  ['Black Diablos', 'Flying Wyvern', 'Wildspire Waste', 'Raw', 'Ice', 3],
  ['Lavasioth', 'Piscine Wyvern', "Elder's Recess", 'Fire', 'Water', 3],
  ['Uragaan', 'Brute Wyvern', "Elder's Recess", 'Fire / Sleep', 'Water', 3],
  ['Nergigante', 'Elder Dragon', "Elder's Recess", 'Raw', 'Thunder', 4],
  ['Kushala Daora', 'Elder Dragon', 'Ancient Forest / Elder\'s Recess', 'Ice / Wind', 'Thunder', 4],
  ['Teostra', 'Elder Dragon', 'Wildspire Waste / Elder\'s Recess', 'Fire / Blast', 'Water', 4],
  ['Vaal Hazak', 'Elder Dragon', 'Rotten Vale', 'Effluvium', 'Fire', 4],
  ["Xeno'jiiva", 'Elder Dragon', 'Confluence of Fates', 'Dragon', 'Poison', 5],
  ['Kulve Taroth', 'Elder Dragon', 'Caverns of El Dorado', 'Fire / Thunder', 'Thunder', 5],
  ['Lunastra', 'Elder Dragon', 'Wildspire Waste / Elder\'s Recess', 'Fire', 'Ice', 5],
  ['Behemoth', 'Elder Dragon', "Elder's Recess", 'Thunder / Dragon', 'Dragon', 5],
  ['Leshen', 'Relict', 'Ancient Forest', 'Raw', 'Fire', 4],
  ['Ancient Leshen', 'Relict', 'Ancient Forest', 'Raw', 'Fire', 5],
]

const iceborneRoster: MonsterSeed[] = [
  ['Beotodus', 'Piscine Wyvern', 'Hoarfrost Reach', 'Ice', 'Fire', 2],
  ['Banbaro', 'Brute Wyvern', 'Multiple locales', 'Ice', 'Dragon', 2],
  ['Viper Tobi-Kadachi', 'Fanged Wyvern', 'Hoarfrost Reach', 'Poison / Paralysis', 'Thunder', 3],
  ['Nightshade Paolumu', 'Flying Wyvern', 'Wildspire Waste', 'Sleep', 'Water', 3],
  ['Coral Pukei-Pukei', 'Bird Wyvern', 'Coral Highlands', 'Water', 'Ice', 3],
  ['Barioth', 'Flying Wyvern', 'Hoarfrost Reach', 'Ice', 'Fire', 3],
  ['Nargacuga', 'Flying Wyvern', 'Ancient Forest / Coral Highlands', 'Bleed', 'Thunder', 3],
  ['Glavenus', 'Brute Wyvern', 'Ancient Forest / Wildspire Waste', 'Fire', 'Water', 3],
  ['Tigrex', 'Flying Wyvern', 'Hoarfrost Reach / Rotten Vale', 'Raw', 'Thunder', 3],
  ['Brachydios', 'Brute Wyvern', "Elder's Recess", 'Blast', 'Ice', 4],
  ['Shrieking Legiana', 'Flying Wyvern', 'Hoarfrost Reach', 'Ice', 'Fire', 4],
  ['Fulgur Anjanath', 'Brute Wyvern', 'Multiple locales', 'Thunder', 'Ice', 4],
  ['Acidic Glavenus', 'Brute Wyvern', 'Rotten Vale', 'Defense Down', 'Fire', 4],
  ['Ebony Odogaron', 'Fanged Wyvern', 'Multiple locales', 'Dragon', 'Water', 4],
  ['Velkhana', 'Elder Dragon', 'Hoarfrost Reach', 'Ice', 'Fire', 5],
  ['Seething Bazelgeuse', 'Flying Wyvern', "Elder's Recess", 'Fire / Blast', 'Ice', 5],
  ['Blackveil Vaal Hazak', 'Elder Dragon', 'Ancient Forest', 'Effluvium', 'Fire', 5],
  ['Namielle', 'Elder Dragon', 'Coral Highlands', 'Water / Thunder', 'Fire', 5],
  ['Savage Deviljho', 'Brute Wyvern', 'Multiple locales', 'Dragon', 'Thunder', 5],
  ['Ruiner Nergigante', 'Elder Dragon', 'Guiding Lands', 'Bleed', 'Dragon', 5],
  ['Shara Ishvalda', 'Elder Dragon', 'Origin Isle', 'Wind / Vibration', 'Ice', 5],
  ['Zinogre', 'Fanged Wyvern', 'Guiding Lands', 'Thunder', 'Ice', 4],
  ['Yian Garuga', 'Bird Wyvern', 'Guiding Lands', 'Fire / Poison', 'Water', 4],
  ['Scarred Yian Garuga', 'Bird Wyvern', 'Guiding Lands', 'Fire / Poison', 'Water', 5],
  ['Brute Tigrex', 'Flying Wyvern', 'Guiding Lands', 'Raw', 'Water', 5],
  ['Gold Rathian', 'Flying Wyvern', 'Guiding Lands', 'Fire / Poison', 'Thunder', 5],
  ['Silver Rathalos', 'Flying Wyvern', 'Guiding Lands', 'Fire / Poison', 'Water', 5],
  ['Rajang', 'Fanged Beast', 'Multiple locales', 'Thunder', 'Ice', 5],
  ['Stygian Zinogre', 'Fanged Wyvern', 'Guiding Lands', 'Dragon', 'Thunder', 5],
  ["Safi'jiiva", 'Elder Dragon', 'Secluded Valley', 'Dragon', 'Dragon', 5],
  ['Furious Rajang', 'Fanged Beast', 'Hoarfrost Reach', 'Thunder', 'Ice', 5],
  ['Raging Brachydios', 'Brute Wyvern', 'Guiding Lands', 'Blast', 'Ice', 5],
  ['Alatreon', 'Elder Dragon', 'Secluded Valley', 'Multiple elements', 'Element shifts', 5],
  ['Frostfang Barioth', 'Flying Wyvern', 'Hoarfrost Reach', 'Ice', 'Fire', 5],
  ['Fatalis', 'Elder Dragon', 'Castle Schrade', 'Fire / Dragon', 'Dragon', 5],
]

const slugify = (name: string) =>
  name
    .toLowerCase()
    .replaceAll("'", '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const portraitRenderIds = new Set([
  'ancient-leshen',
  'coral-pukei-pukei',
  'furious-rajang',
  'kirin',
  'kulu-ya-ku',
  'lavasioth',
  'leshen',
  'paolumu',
  'uragaan',
  'velkhana',
])

const monumentalRenderIds = new Set([
  'alatreon',
  'behemoth',
  'fatalis',
  'kulve-taroth',
  'safijiiva',
  'shara-ishvalda',
  'xenojiiva',
  'zorah-magdaros',
])

const getMonsterScene = (habitat: string) => {
  if (habitat.includes('Hoarfrost')) {
    return { scene: '/assets/backgrounds/bg_5.webp', scenePosition: '52% center' }
  }

  if (habitat.includes('Ancient Forest')) {
    return { scene: '/assets/backgrounds/bg_4.webp', scenePosition: '54% center' }
  }

  if (
    habitat.includes("Elder's Recess") ||
    habitat.includes('Wildspire') ||
    habitat.includes('Guiding Lands') ||
    habitat.includes('Origin Isle') ||
    habitat.includes('Castle Schrade')
  ) {
    return { scene: '/assets/backgrounds/bg_3.jpg', scenePosition: '48% center' }
  }

  if (
    habitat.includes('Coral Highlands') ||
    habitat.includes('Rotten Vale') ||
    habitat.includes('Confluence') ||
    habitat.includes('Secluded Valley') ||
    habitat.includes('El Dorado')
  ) {
    return { scene: '/assets/backgrounds/bg_2.jpg', scenePosition: '48% center' }
  }

  return { scene: '/assets/backgrounds/bg_1.jpg', scenePosition: '50% center' }
}

const featuredProfiles: Record<string, Partial<Monster>> = {
  rathalos: {
    rarity: 6,
    weaknesses: { Fire: 0, Water: 1, Thunder: 2, Ice: 1, Dragon: 3 },
    drops: ['Rathalos Scale+', 'Rathalos Plate', 'Inferno Sac'],
    quests: ['A Fiery Throne Atop the Forest', 'Redefining the Power Couple'],
    notes: ['Flash pods punish flight windows.', 'Break wings to reduce aerial pressure.'],
  },
  nergigante: {
    rarity: 7,
    weaknesses: { Fire: 1, Water: 1, Thunder: 3, Ice: 1, Dragon: 2 },
    drops: ['Nergigante Talon', 'Nergigante Regrowth Plate', 'Nergigante Gem'],
    quests: ['A Wound and a Thirst', 'The Heralds of Destruction Cry'],
    notes: ['Attack white spikes before they harden.', 'Dive bomb follows black spike growth.'],
  },
  legiana: {
    rarity: 5,
    weaknesses: { Fire: 3, Water: 1, Thunder: 2, Ice: 0, Dragon: 1 },
    drops: ['Legiana Scale+', 'Legiana Claw+', 'Frost Sac'],
    quests: ['Legiana: Embodiment of Elegance', 'White Monster for a White Coat'],
    notes: ['Nullberries counter iceblight.', 'Aim for wings during hover attacks.'],
  },
  'shrieking-legiana': {
    rarity: 9,
    weaknesses: { Fire: 3, Water: 1, Thunder: 2, Ice: 0, Dragon: 1 },
    drops: ['Shrieking Legiana Shard', 'Legiana Hardclaw', 'Cryo Sac'],
    quests: ['When the Mist Taketh You', 'The Iceborne Wyvern'],
    notes: ['Bring ice resistance for aerial pressure.', 'Fire weapons are reliable in Master Rank.'],
  },
  diablos: {
    rarity: 6,
    weaknesses: { Fire: 0, Water: 2, Thunder: 1, Ice: 3, Dragon: 2 },
    drops: ['Diablos Ridge+', 'Diablos Fang', 'Blos Medulla'],
    quests: ['Horned Tyrant Below the Sands', 'Well, That Diablos!'],
    notes: ['Sonic bombs interrupt burrow attacks.', 'Guard or evade through charge chains.'],
  },
  kirin: {
    rarity: 7,
    weaknesses: { Fire: 3, Water: 2, Thunder: 0, Ice: 2, Dragon: 1 },
    drops: ['Kirin Hide+', 'Kirin Thunderhorn', 'Kirin Azure Horn'],
    quests: ['Gone in a Flash', 'Thunderous Rumble in the Highlands'],
    notes: ['Mind the glowing lightning lanes.', 'Fire weapons are reliable for horn breaks.'],
  },
}

const createMonster = (seed: MonsterSeed, expansion: Monster['expansion']): Monster => {
  const [name, kind, habitat, element, recommendedElement, threat] = seed
  const id = slugify(name)
  const rank = expansion === 'Iceborne' ? 'Master Rank' : 'High Rank'
  const imageExtension = id === 'stygian-zinogre' ? 'png' : 'webp'
  const { scene, scenePosition } = getMonsterScene(habitat)
  const renderScale = portraitRenderIds.has(id) ? 1.1 : monumentalRenderIds.has(id) ? 0.94 : 1.02
  const base: Monster = {
    id,
    name,
    kind,
    element,
    habitat,
    rank,
    expansion,
    icon: `/assets/monsters/renders/${id}.${imageExtension}`,
    image: `/assets/monsters/renders/${id}.${imageExtension}`,
    scene,
    scenePosition,
    renderScale,
    imageSource: 'Monster Hunter Wiki community render',
    rarity: expansion === 'Iceborne' ? Math.min(12, threat + 7) : Math.min(8, threat + 3),
    threat,
    weaknesses: { [recommendedElement]: 3 },
    drops: [`${name} materials`, `${rank} investigation rewards`],
    quests: [`${habitat} expeditions`, `${rank} investigations`],
    notes: [
      `Recommended elemental matchup: ${recommendedElement}.`,
      `Prepare for ${element.toLowerCase()} pressure and study openings before committing to long attacks.`,
    ],
    description: `${name} is a ${kind.toLowerCase()} documented in ${habitat}. This field entry brings its core matchup, rank and preparation notes into one quick reference.`,
  }

  return { ...base, ...featuredProfiles[id] }
}

export const monsters: Monster[] = [
  ...baseGameRoster.map((seed) => createMonster(seed, 'Base Game')),
  ...iceborneRoster.map((seed) => createMonster(seed, 'Iceborne')),
]

export const monsterKinds = ['All', ...new Set(monsters.map((monster) => monster.kind))]
