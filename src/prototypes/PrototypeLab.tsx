import { useMemo, useState } from 'react'
import {
  Check,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
} from 'lucide-react'
import { HunterIcon } from '../components/HunterIcon'
import './PrototypeLab.css'

type PrototypeView = 'archive' | 'monster' | 'planner'
type MonsterRank = 'All ranks' | 'High Rank' | 'Master Rank'

type PrototypeMonster = {
  name: string
  kind: string
  habitat: string
  element: string
  rank: Exclude<MonsterRank, 'All ranks'>
  expansion: 'Base Game' | 'Iceborne'
  image: string
  heroImage: string
  threat: number
  ecologyTitle: string
  summary: string
  weaknesses: { element: string; value: number }[]
  targets: { name: string; action: string }[]
  rewards: { name: string; chance: string }[]
  preparationItems: string[]
  loadout: {
    weapon: string
    weaponMeta: string
    armor: string
    armorMeta: string
    meal: string
    pouch: string
    camp: string
  }
}

const prototypeMonsters: PrototypeMonster[] = [
  {
    name: 'Rathalos',
    kind: 'Flying Wyvern',
    habitat: 'Ancient Forest',
    element: 'Fire',
    rank: 'High Rank',
    expansion: 'Base Game',
    image: '/assets/monsters/rathalos.webp',
    heroImage: '/assets/monsters/rathalos-featured.jpg',
    threat: 3,
    ecologyTitle: 'King of the Ancient Forest',
    summary:
      'A fierce flying wyvern that patrols the forest canopy. Its aerial pressure, fire attacks and poison talons reward hunters who prepare for control and mobility.',
    weaknesses: [
      { element: 'Fire', value: 0 },
      { element: 'Water', value: 1 },
      { element: 'Thunder', value: 2 },
      { element: 'Ice', value: 1 },
      { element: 'Dragon', value: 3 },
    ],
    targets: [
      { name: 'Head', action: 'Sever / Stun' },
      { name: 'Wings', action: 'Break' },
      { name: 'Tail', action: 'Sever' },
    ],
    rewards: [
      { name: 'Rathalos Scale+', chance: '35%' },
      { name: 'Rathalos Carapace', chance: '24%' },
      { name: 'Rathalos Plate', chance: '5%' },
    ],
    preparationItems: [
      'Equip fire resistance above 20',
      'Carry flash pods and flashbugs',
      'Restock antidotes before departure',
      'Eat for elemental resistance',
    ],
    loadout: {
      weapon: 'Dragonbone Stabber III',
      weaponMeta: 'Dragon 420',
      armor: 'Fire Resistance III',
      armorMeta: '20 RES',
      meal: 'Elemental Res (L)',
      pouch: 'Flash Pod x3',
      camp: 'Ancient Forest / Camp 17',
    },
  },
  {
    name: 'Nergigante',
    kind: 'Elder Dragon',
    habitat: "Elder's Recess",
    element: 'Raw',
    rank: 'High Rank',
    expansion: 'Base Game',
    image: '/assets/monsters/nergigante.webp',
    heroImage: '/assets/backgrounds/bg_3.jpg',
    threat: 4,
    ecologyTitle: 'The Extinction Dragon',
    summary:
      'An elder dragon driven by overwhelming aggression. Its regenerating spikes create a combat rhythm where focused damage prevents its most dangerous attacks.',
    weaknesses: [
      { element: 'Fire', value: 1 },
      { element: 'Water', value: 1 },
      { element: 'Thunder', value: 3 },
      { element: 'Ice', value: 1 },
      { element: 'Dragon', value: 2 },
    ],
    targets: [
      { name: 'Head', action: 'Stun' },
      { name: 'Horns', action: 'Break' },
      { name: 'Tail', action: 'Sever' },
    ],
    rewards: [
      { name: 'Nergigante Talon', chance: '34%' },
      { name: 'Regrowth Plate', chance: '21%' },
      { name: 'Nergigante Gem', chance: '2%' },
    ],
    preparationItems: [
      'Target white spikes before they harden',
      'Equip Health Boost III',
      'Carry max potions and a farcaster',
      'Eat for defense and stamina',
    ],
    loadout: {
      weapon: 'Kadachi Fang III',
      weaponMeta: 'Thunder 240',
      armor: 'Divine Blessing III',
      armorMeta: 'Survival',
      meal: 'Defense Up (L)',
      pouch: 'Max Potion x2',
      camp: "Elder's Recess / Camp 8",
    },
  },
  {
    name: 'Shrieking Legiana',
    kind: 'Flying Wyvern',
    habitat: 'Hoarfrost Reach',
    element: 'Ice',
    rank: 'Master Rank',
    expansion: 'Iceborne',
    image: '/assets/monsters/legiana.webp',
    heroImage: '/assets/backgrounds/bg_5.webp',
    threat: 4,
    ecologyTitle: 'The Iceborne Wyvern',
    summary:
      'A Legiana variant adapted to extreme cold. Layered frost attacks and prolonged flight make elemental preparation and reliable aerial control essential.',
    weaknesses: [
      { element: 'Fire', value: 3 },
      { element: 'Water', value: 1 },
      { element: 'Thunder', value: 2 },
      { element: 'Ice', value: 0 },
      { element: 'Dragon', value: 1 },
    ],
    targets: [
      { name: 'Head', action: 'Break' },
      { name: 'Wings', action: 'Break' },
      { name: 'Tail', action: 'Sever' },
    ],
    rewards: [
      { name: 'Shrieking Legiana Shard', chance: '36%' },
      { name: 'Legiana Hardclaw', chance: '25%' },
      { name: 'Cryo Sac', chance: '18%' },
    ],
    preparationItems: [
      'Equip ice resistance above 20',
      'Carry nullberries for iceblight',
      'Bring dung pods for interruptions',
      'Use a reliable fire weapon',
    ],
    loadout: {
      weapon: 'Rathalos Gleamsword',
      weaponMeta: 'Fire 330',
      armor: 'Ice Resistance III',
      armorMeta: '20 RES',
      meal: 'Elemental Res (L)',
      pouch: 'Nullberry x10',
      camp: 'Hoarfrost Reach / Camp 7',
    },
  },
  {
    name: 'Kirin',
    kind: 'Elder Dragon',
    habitat: 'Coral Highlands',
    element: 'Thunder',
    rank: 'High Rank',
    expansion: 'Base Game',
    image: '/assets/monsters/kirin.webp',
    heroImage: '/assets/backgrounds/bg_2.jpg',
    threat: 4,
    ecologyTitle: 'Phantom of the Highlands',
    summary:
      'A highly mobile elder dragon that channels lightning through its body and the terrain. Precise positioning matters more than sustained aggression.',
    weaknesses: [
      { element: 'Fire', value: 3 },
      { element: 'Water', value: 2 },
      { element: 'Thunder', value: 0 },
      { element: 'Ice', value: 2 },
      { element: 'Dragon', value: 1 },
    ],
    targets: [
      { name: 'Horn', action: 'Break' },
      { name: 'Head', action: 'Stun' },
      { name: 'Body', action: 'Tenderize' },
    ],
    rewards: [
      { name: 'Kirin Hide+', chance: '38%' },
      { name: 'Kirin Thunderhorn', chance: '24%' },
      { name: 'Kirin Azure Horn', chance: '8%' },
    ],
    preparationItems: [
      'Equip thunder resistance above 20',
      'Add paralysis resistance',
      'Carry the temporal mantle',
      'Use a high fire damage weapon',
    ],
    loadout: {
      weapon: 'Rathalos Gleamsword',
      weaponMeta: 'Fire 330',
      armor: 'Thunder Resistance III',
      armorMeta: '20 RES',
      meal: 'Elemental Res (L)',
      pouch: 'Nullberry x10',
      camp: 'Coral Highlands / Camp 12',
    },
  },
]

const views: { id: PrototypeView; label: string }[] = [
  { id: 'archive', label: 'Archive Search' },
  { id: 'monster', label: 'Monster Page' },
  { id: 'planner', label: 'Hunt Planner' },
]

export function PrototypeLab() {
  const [activeView, setActiveView] = useState<PrototypeView>('archive')
  const [selectedMonster, setSelectedMonster] = useState(prototypeMonsters[0])
  const [query, setQuery] = useState('')
  const [rank, setRank] = useState<MonsterRank>('All ranks')
  const [saved, setSaved] = useState(false)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [checkedItems, setCheckedItems] = useState<string[]>(
    prototypeMonsters[0].preparationItems.slice(0, 2),
  )

  const filteredMonsters = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return prototypeMonsters.filter((monster) => {
      const matchesQuery = [monster.name, monster.kind, monster.habitat, monster.element]
        .join(' ')
        .toLowerCase()
        .includes(normalizedQuery)
      const matchesRank = rank === 'All ranks' || monster.rank === rank

      return matchesQuery && matchesRank
    })
  }, [query, rank])

  const openMonster = (monster: PrototypeMonster) => {
    setSelectedMonster(monster)
    setCheckedItems(monster.preparationItems.slice(0, 2))
    setActiveView('monster')
  }

  const togglePreparationItem = (item: string) => {
    setCheckedItems((current) =>
      current.includes(item) ? current.filter((entry) => entry !== item) : [...current, item],
    )
  }

  return (
    <section className="prototype-lab" id="prototypes" aria-labelledby="prototype-title">
      <div className="prototype-shell">
        <header className="prototype-header">
          <div className="prototype-heading">
            <p>Research Commission / Hunt Tools</p>
            <h2 id="prototype-title">Hunter Preparation Desk</h2>
          </div>

          <nav className="prototype-tabs" aria-label="Hunter tool views">
            {views.map((view) => (
              <button
                type="button"
                className={activeView === view.id ? 'is-active' : ''}
                key={view.id}
                onClick={() => setActiveView(view.id)}
              >
                {view.label}
              </button>
            ))}
          </nav>
        </header>

        {activeView === 'archive' && (
          <div className="archive-prototype">
            <button
              type="button"
              className="filter-mobile-toggle"
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((current) => !current)}
            >
              <Filter size={17} aria-hidden="true" />
              Refine records
              <ChevronRight size={16} aria-hidden="true" />
            </button>

            <aside className={`archive-filters ${filtersOpen ? 'is-open' : ''}`} aria-label="Search filters">
              <div className="filter-title">
                <Filter size={17} aria-hidden="true" />
                <h3>Refine Records</h3>
              </div>

              <fieldset>
                <legend>Rank</legend>
                {(['All ranks', 'High Rank', 'Master Rank'] as const).map((option) => (
                  <label key={option}>
                    <input
                      type="radio"
                      name="prototype-rank"
                      checked={rank === option}
                      onChange={() => setRank(option)}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </fieldset>

              <div className="filter-group">
                <span>Content</span>
                <button type="button" className="filter-value">
                  Base Game + Iceborne
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className="filter-group">
                <span>Monster type</span>
                <button type="button" className="filter-value">
                  All large monsters
                  <ChevronRight size={15} />
                </button>
              </div>
            </aside>

            <div className="archive-results">
              <div className="prototype-search">
                <Search size={20} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by monster, habitat or element"
                  aria-label="Search hunter records"
                />
                <span>{filteredMonsters.length} records</span>
              </div>

              <div className="result-summary">
                <div>
                  <p>Large Monsters</p>
                  <h3>Research Index</h3>
                </div>
                <span>Sorted by relevance</span>
              </div>

              <div className="prototype-result-grid">
                {filteredMonsters.map((monster) => (
                  <button
                    type="button"
                    className="prototype-result-card"
                    key={monster.name}
                    onClick={() => openMonster(monster)}
                  >
                    <img src={monster.image} alt="" loading="lazy" decoding="async" />
                    <div>
                      <span className="result-expansion">{monster.expansion}</span>
                      <h4>{monster.name}</h4>
                      <p>{monster.kind}</p>
                      <dl>
                        <div>
                          <dt>Habitat</dt>
                          <dd>{monster.habitat}</dd>
                        </div>
                        <div>
                          <dt>Element</dt>
                          <dd>{monster.element}</dd>
                        </div>
                      </dl>
                    </div>
                    <span className="threat-level" aria-label={`Threat level ${monster.threat}`}>
                      {Array.from({ length: monster.threat }, (_, index) => (
                        <Sparkles size={12} key={index} aria-hidden="true" />
                      ))}
                    </span>
                  </button>
                ))}

                {filteredMonsters.length === 0 && (
                  <div className="prototype-empty">
                    <HunterIcon name="hunt" size={31} />
                    <h4>No matching field reports</h4>
                    <p>Adjust the search term or rank to return to the archive.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeView === 'monster' && (
          <article className="monster-prototype">
            <header className="monster-prototype-hero">
              <div
                className="monster-hero-image"
                aria-hidden="true"
                style={{ backgroundImage: `url(${selectedMonster.heroImage})` }}
              />
              <div className="monster-hero-overlay" />
              <div className="monster-hero-copy">
                <p>Hunter Database / {selectedMonster.kind}</p>
                <h3>{selectedMonster.name}</h3>
                <div className="monster-tags">
                  <span>{selectedMonster.rank}</span>
                  <span>{selectedMonster.habitat}</span>
                  <span>{selectedMonster.element}</span>
                </div>
              </div>
              <button
                type="button"
                className={saved ? 'save-hunt is-saved' : 'save-hunt'}
                onClick={() => setSaved((current) => !current)}
              >
                {saved ? <Check size={18} /> : <HunterIcon name="hunt" size={19} />}
                {saved ? 'Added to Hunt' : 'Add to Hunt'}
              </button>
            </header>

            <div className="monster-prototype-body">
              <section className="field-summary">
                <div>
                  <p>Ecology</p>
                  <h4>{selectedMonster.ecologyTitle}</h4>
                </div>
                <p>{selectedMonster.summary}</p>
              </section>

              <section className="weakness-panel" aria-labelledby="weakness-title">
                <div className="section-heading">
                  <div>
                    <p>Combat Research</p>
                    <h4 id="weakness-title">Elemental Weaknesses</h4>
                  </div>
                  <HunterIcon name="planner" size={25} />
                </div>
                <div className="prototype-weakness-grid">
                  {selectedMonster.weaknesses.map((weakness) => (
                    <div key={weakness.element}>
                      <span>{weakness.element}</span>
                      <div className={`weakness-meter level-${weakness.value}`}>
                        <i />
                        <i />
                        <i />
                      </div>
                      <strong>{weakness.value === 0 ? 'Immune' : `${weakness.value}/3`}</strong>
                    </div>
                  ))}
                </div>
              </section>

              <div className="monster-reference-grid">
                <section>
                  <div className="section-heading compact">
                    <div>
                      <p>Breakable Parts</p>
                      <h4>Target Priority</h4>
                    </div>
                    <HunterIcon name="hunt" size={22} />
                  </div>
                  <ul className="target-list">
                    {selectedMonster.targets.map((target) => (
                      <li key={target.name}><span>{target.name}</span><strong>{target.action}</strong></li>
                    ))}
                  </ul>
                </section>

                <section>
                  <div className="section-heading compact">
                    <div>
                      <p>Common Rewards</p>
                      <h4>Carves & Drops</h4>
                    </div>
                    <Sparkles size={21} />
                  </div>
                  <ul className="reward-list">
                    {selectedMonster.rewards.map((reward) => (
                      <li key={reward.name}><span>{reward.name}</span><strong>{reward.chance}</strong></li>
                    ))}
                  </ul>
                </section>
              </div>

              <button type="button" className="planner-link" onClick={() => setActiveView('planner')}>
                Prepare this hunt
                <ChevronRight size={18} />
              </button>
            </div>
          </article>
        )}

        {activeView === 'planner' && (
          <div className="planner-prototype">
            <header className="planner-header">
              <div>
                <p>Saved Hunt / {selectedMonster.rank}</p>
                <h3><span>{selectedMonster.name}</span><span>Preparation</span></h3>
              </div>
              <div
                className="completion-ring"
                aria-label={`${checkedItems.length} of ${selectedMonster.preparationItems.length} tasks complete`}
              >
                <strong>{checkedItems.length}/{selectedMonster.preparationItems.length}</strong>
                <span>Ready</span>
              </div>
            </header>

            <div className="planner-layout">
              <section className="preparation-list">
                <div className="section-heading">
                  <div>
                    <p>Departure Checklist</p>
                    <h4>Hunter Preparation</h4>
                  </div>
                  <Check size={23} />
                </div>

                {selectedMonster.preparationItems.map((item) => {
                  const isChecked = checkedItems.includes(item)

                  return (
                    <label className={isChecked ? 'prep-item is-checked' : 'prep-item'} key={item}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => togglePreparationItem(item)}
                      />
                      <span className="prep-check">{isChecked && <Check size={15} />}</span>
                      <span>{item}</span>
                    </label>
                  )
                })}
              </section>

              <aside className="loadout-summary">
                <div className="section-heading compact">
                  <div>
                    <p>Recommended Loadout</p>
                    <h4>Equipment Snapshot</h4>
                  </div>
                  <HunterIcon name="armor" size={23} />
                </div>

                <div className="loadout-entry">
                  <HunterIcon name="weapon" size={21} />
                  <div><span>Weapon</span><strong>{selectedMonster.loadout.weapon}</strong></div>
                  <small>{selectedMonster.loadout.weaponMeta}</small>
                </div>
                <div className="loadout-entry">
                  <HunterIcon name="armor" size={21} />
                  <div><span>Armor skill</span><strong>{selectedMonster.loadout.armor}</strong></div>
                  <small>{selectedMonster.loadout.armorMeta}</small>
                </div>
                <div className="loadout-entry">
                  <HunterIcon name="flame" size={21} />
                  <div><span>Meal</span><strong>{selectedMonster.loadout.meal}</strong></div>
                  <small>Canteen</small>
                </div>
                <div className="loadout-entry">
                  <HunterIcon name="item" size={21} />
                  <div><span>Item pouch</span><strong>{selectedMonster.loadout.pouch}</strong></div>
                  <small>Control</small>
                </div>

                <div className="departure-location">
                  <HunterIcon name="map" size={20} />
                  <div>
                    <span>Departure</span>
                    <strong>{selectedMonster.loadout.camp}</strong>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
