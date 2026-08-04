import { useEffect, useMemo, useState, type CSSProperties, type FormEvent } from 'react'
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Search,
} from 'lucide-react'
import './App.css'
import { HunterIcon, type HunterIconName } from './components/HunterIcon'
import { monsterKinds, monsters, type ContentMode, type Monster } from './data/monsters'
import { PrototypeLab } from './prototypes/PrototypeLab'

type Slide = {
  title: string
  image: string
  position: string
  filter: string
  tint: string
  accent: string
  muted: string
  summary: string
}

type Weapon = {
  name: string
  type: string
  rarity: number
  expansion: 'Base Game' | 'Iceborne'
  path: string[]
}

const getMonsterVisualStyle = (monster: Monster) =>
  ({
    '--monster-scene-image': `url("${monster.scene}")`,
    '--monster-scene-position': monster.scenePosition,
    '--monster-render-scale': monster.renderScale,
    '--monster-render-scale-hover': monster.renderScale + 0.045,
  }) as CSSProperties

const slides: Slide[] = [
  {
    title: 'Iceborne',
    image: '/assets/backgrounds/bg_1.jpg',
    position: '58% center',
    filter: 'saturate(1.08) brightness(1)',
    tint: '#101a2a',
    accent: '#d9efff',
    muted: '#7793b6',
    summary: 'Track monsters through frozen caverns, sharpen your build and prepare for the hunt.',
  },
  {
    title: 'New World',
    image: '/assets/backgrounds/bg_2.jpg',
    position: '44% center',
    filter: 'saturate(1.18) brightness(0.86) contrast(1.08)',
    tint: '#111927',
    accent: '#b8d9f6',
    muted: '#6f86a4',
    summary: 'A living ecosystem where every quest connects creatures, crafting and exploration.',
  },
  {
    title: 'Elder Crossing',
    image: '/assets/backgrounds/bg_3.jpg',
    position: '52% center',
    filter: 'saturate(1.02) brightness(0.9) contrast(1.06)',
    tint: '#1a1420',
    accent: '#f0d5c7',
    muted: '#9f8292',
    summary: 'Catalog elder dragon traces, rare materials and encounters across dangerous regions.',
  },
  {
    title: 'Hunter Archive',
    image: '/assets/backgrounds/bg_4.webp',
    position: '50% center',
    filter: 'saturate(1.12) brightness(0.82) contrast(1.12)',
    tint: '#161b16',
    accent: '#d7e8c2',
    muted: '#7f967d',
    summary: 'Prepare equipment, compare routes and keep every discovery tied to the right hunt.',
  },
]

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Database', href: '#general' },
  { label: 'Monsters', href: '#monsters' },
  { label: 'Equipment', href: '#reference' },
  { label: 'Guides', href: '#reference' },
  { label: 'Hunt Planner', href: '#prototypes' },
  { label: 'Sources', href: '#sources' },
]

const persistentNavItems = [
  { label: 'Overview', href: '#home', section: 'home' },
  { label: 'Database', href: '#general', section: 'general' },
  { label: 'Monsters', href: '#monsters', section: 'monsters' },
  { label: 'Equipment', href: '#reference', section: 'reference' },
  { label: 'Planner', href: '#prototypes', section: 'prototypes' },
]

const sideMenu: Array<{ label: string; icon: HunterIconName; href: string }> = [
  { label: 'World', icon: 'world', href: '#reference' },
  { label: 'Database', icon: 'database', href: '#general' },
  { label: 'Monsters', icon: 'monster', href: '#monsters' },
  { label: 'Equipment', icon: 'weapon', href: '#reference' },
  { label: 'Guides', icon: 'guide', href: '#reference' },
  { label: 'Planner', icon: 'planner', href: '#prototypes' },
]

const wikiContents = [
  { label: 'Overview', href: '#home' },
  { label: 'Search & Categories', href: '#general' },
  { label: 'Large Monsters', href: '#monsters' },
  { label: 'Equipment & Guides', href: '#reference' },
  { label: 'Hunt Planner', href: '#prototypes' },
]

const categories: Array<[string, string, HunterIconName]> = [
  ['Monsters', 'Large monsters, elder dragons, rewards and weaknesses.', 'monster'],
  ['Weapons', 'Trees, attack values, affinity, sharpness and crafting routes.', 'weapon'],
  ['Armor', 'Sets, pieces, skills, slots, resistances and bonuses.', 'armor'],
  ['Items', 'Consumables, materials, ores, bones and gathering sources.', 'item'],
  ['Quests', 'Assigned, optional, event, arena and special assignments.', 'quest'],
  ['Maps', 'Biomes, camps, gathering points and monster territories.', 'map'],
  ['Guides', 'Progression routes, farming plans and build recommendations.', 'guide'],
]

const referenceCollections: Record<
  string,
  { eyebrow: string; summary: string; entries: Array<[string, string]> }
> = {
  Armor: {
    eyebrow: 'Equipment workshop',
    summary: 'Use rank, skills, slots and resistances together. Defense alone is rarely the best reason to choose a set.',
    entries: [
      ['Low Rank', 'Prioritize useful skills and cheap upgrades while the story replaces gear quickly.'],
      ['High Rank', 'Build around set bonuses, decoration slots and the damage type of the next target.'],
      ['Master Rank', 'Upgrade defense aggressively and use mixed sets to reach key skill breakpoints.'],
      ['Layered Armor', 'Keep appearance independent from combat stats once layered sets become available.'],
    ],
  },
  Items: {
    eyebrow: 'Field pouch',
    summary: 'A reliable loadout handles healing, status recovery, control tools and the monster-specific counter.',
    entries: [
      ['Recovery', 'Potions, Max Potions, Astera Jerky and status-clearing items cover different emergencies.'],
      ['Control', 'Traps, tranq bombs, flash pods and sonic bombs only work in the right matchup and state.'],
      ['Buffs', 'Demondrug, Armorskin, seeds and powders can support both solo and multiplayer hunts.'],
      ['Crafting', 'Use the radial menu with crafting ingredients to restock high-value items during a quest.'],
    ],
  },
  Quests: {
    eyebrow: 'Quest board',
    summary: 'Quest type changes rewards, unlocks and time pressure; investigations are usually the efficient farming route.',
    entries: [
      ['Assigned', 'Main progression quests unlock new ranks, locales, systems and story encounters.'],
      ['Optional', 'Complete requests and special objectives to unlock tools, canteen ingredients and upgrades.'],
      ['Investigations', 'Use reward boxes and target conditions to farm specific monster materials efficiently.'],
      ['Event & Special', 'Check availability and requirements before building a route around limited quests.'],
    ],
  },
  Maps: {
    eyebrow: 'New World atlas',
    summary: 'Camps, elevation, environmental hazards and monster routes matter as much as raw travel distance.',
    entries: [
      ['Ancient Forest', 'Dense vertical routes, vines, ledges and multiple Rathalos-family territories.'],
      ['Wildspire Waste', 'Open desert and marsh zones with strong opportunities for mounts and environmental control.'],
      ['Coral Highlands', 'Vertical coral shelves, air currents and narrow passages reward camp preparation.'],
      ['Rotten Vale', 'Effluvium and layered caverns demand resistance, recovery and route familiarity.'],
      ["Elder's Recess", 'Crystal terrain, lava zones and late-game monsters concentrate high-rank farming routes.'],
      ['Hoarfrost Reach', 'Cold management, deep snow and multi-level routes define Iceborne exploration.'],
      ['Guiding Lands', 'Biome levels control monster availability and endgame augmentation materials.'],
    ],
  },
  Guides: {
    eyebrow: 'Hunter training',
    summary: 'Short operational guides should reduce preparation mistakes instead of prescribing a single meta build.',
    entries: [
      ['Before the hunt', 'Check element, status, key breakable parts, food, mantles and capture supplies.'],
      ['During the hunt', 'Read enraged states, tenderize priority zones and use environmental openings intentionally.'],
      ['Farming route', 'Choose investigations, target specific breaks and return only when the expected reward is worth it.'],
      ['Multiplayer', 'Bring team-safe positioning, shared powders and a plan for carts rather than only more damage.'],
    ],
  },
}

const weapons: Weapon[] = [
  {
    name: 'Iron Katana',
    type: 'Long Sword',
    rarity: 1,
    expansion: 'Base Game',
    path: ['Iron Katana', 'Iron Grace', 'Iron Gospel'],
  },
  {
    name: 'Rathalos Glinsword',
    type: 'Great Sword',
    rarity: 6,
    expansion: 'Base Game',
    path: ['Buster Sword', 'Rathalos Blade', 'Rathalos Glinsword'],
  },
  {
    name: 'Nergal Reaver',
    type: 'Long Sword',
    rarity: 8,
    expansion: 'Base Game',
    path: ['Bone Shotel', 'Nergal Reaver', 'Extermination Edge'],
  },
  {
    name: 'Guild Palace Saber',
    type: 'Sword and Shield',
    rarity: 10,
    expansion: 'Iceborne',
    path: ['Guild Palace Saber', 'Royal Nova Sword', 'Royal Star Sword'],
  },
]

const databaseThemes: Record<
  ContentMode,
  {
    slug: string
    badge: string
    eyebrow: string
    accent: string
    secondary: string
    bg: string
    image: string
    featuredMonsterName: string
    featuredImage: string
    featuredSummary: string
  }
> = {
  All: {
    slug: 'all',
    badge: 'Complete Archive',
    eyebrow: 'Research Commission Complete Index',
    accent: '#d8bd7a',
    secondary: '#99c8e8',
    bg: '#101521',
    image: '/assets/backgrounds/bg_4.webp',
    featuredMonsterName: 'Nergigante',
    featuredImage: '/assets/backgrounds/bg_3.jpg',
    featuredSummary:
      'A complete archive mode gathering base game and expansion records into one research desk.',
  },
  'Base Game': {
    slug: 'base-game',
    badge: 'Base Game Records',
    eyebrow: 'New World Field Reports',
    accent: '#d7e8c2',
    secondary: '#b8833f',
    bg: '#111b16',
    image: '/assets/backgrounds/bg_2.jpg',
    featuredMonsterName: 'Rathalos',
    featuredImage: '/assets/monsters/rathalos-featured.jpg',
    featuredSummary:
      'Base game records focus on the New World ecosystem, early expeditions and original monster routes.',
  },
  Iceborne: {
    slug: 'iceborne',
    badge: 'Iceborne Expansion',
    eyebrow: 'Hoarfrost Reach Research',
    accent: '#d9efff',
    secondary: '#8bb4ff',
    bg: '#0e1828',
    image: '/assets/backgrounds/bg_1.jpg',
    featuredMonsterName: 'Shrieking Legiana',
    featuredImage: '/assets/backgrounds/bg_5.webp',
    featuredSummary:
      'Iceborne mode shifts the archive toward Master Rank hunts, frozen biomes and expansion gear.',
  },
}

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [loadingPhase, setLoadingPhase] = useState<'active' | 'leaving' | 'hidden'>('active')
  const [query, setQuery] = useState('')
  const [filterKind, setFilterKind] = useState('All')
  const [filterExpansion, setFilterExpansion] = useState<ContentMode>('All')
  const [selectedMonster, setSelectedMonster] = useState<Monster | null>(null)
  const [databasePanel, setDatabasePanel] = useState<'monsters' | 'weapons' | null>(null)
  const [selectedWeaponName, setSelectedWeaponName] = useState(weapons[0].name)
  const [activeReferenceCategory, setActiveReferenceCategory] = useState('Armor')
  const [visibleMonsterCount, setVisibleMonsterCount] = useState(12)
  const [activeSection, setActiveSection] = useState('home')
  const [isPersistentNavVisible, setIsPersistentNavVisible] = useState(false)
  const [huntList, setHuntList] = useState<string[]>(() => {
    try {
      return JSON.parse(window.localStorage.getItem('mhw-hunt-list') ?? '[]') as string[]
    } catch {
      return []
    }
  })
  const currentSlide = slides[activeSlide]
  const featuredMonster = monsters[0]
  const databaseTheme = databaseThemes[filterExpansion]
  const databaseFeaturedMonster =
    monsters.find((monster) => monster.name === databaseTheme.featuredMonsterName) ?? featuredMonster
  const filteredWeapons = weapons.filter(
    (weapon) => filterExpansion === 'All' || weapon.expansion === filterExpansion,
  )
  const selectedWeapon =
    filteredWeapons.find((weapon) => weapon.name === selectedWeaponName) ?? filteredWeapons[0] ?? weapons[0]

  useEffect(() => {
    const loadingLeaveTimer = window.setTimeout(() => setLoadingPhase('leaving'), 1050)
    const loadingHideTimer = window.setTimeout(() => setLoadingPhase('hidden'), 1520)
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 6500)

    return () => {
      window.clearTimeout(loadingLeaveTimer)
      window.clearTimeout(loadingHideTimer)
      window.clearInterval(timer)
    }
  }, [])

  useEffect(() => {
    if (loadingPhase !== 'hidden') return

    const revealSelector = [
      '.hero-editorial > *',
      '.hero-nav',
      '.sidebar > *',
      '.feature-slider',
      '.intro-copy > *',
      '.home-detail-card',
      '.game-info-card',
      '.wiki-header > *',
      '.database-toolbar',
      '.category-card',
      '.reference-panel > header',
      '.reference-grid article',
      '.featured-monster > div > *',
      '.catalog-heading > *',
      '.monster-catalog-card',
      '.prototype-heading > *',
      '.prototype-tabs',
      '.filter-mobile-toggle',
      '.archive-filters',
      '.prototype-search',
      '.result-summary > *',
      '.prototype-result-card',
      '.monster-hero-copy',
      '.save-hunt',
      '.field-summary',
      '.weakness-panel',
      '.monster-reference-grid > section',
      '.planner-header > *',
      '.preparation-list',
      '.loadout-summary',
      '.footer-inner > *',
      '.modal-heading > *',
      '.filter-panel',
      '.result-card',
      '.weapon-choice-list',
      '.weapon-detail-card',
      '.monster-profile > *',
      '.weakness-grid > *',
      '.monster-info-grid > *',
    ].join(',')

    const cardSelector = [
      '.home-detail-card',
      '.game-info-card',
      '.database-toolbar',
      '.category-card',
      '.reference-grid article',
      '.monster-catalog-card',
      '.archive-filters',
      '.prototype-search',
      '.prototype-result-card',
      '.field-summary',
      '.weakness-panel',
      '.monster-reference-grid > section',
      '.preparation-list',
      '.loadout-summary',
      '.filter-panel',
      '.result-card',
      '.weapon-choice-list',
      '.weapon-detail-card',
      '.monster-profile > *',
      '.weakness-grid > *',
      '.monster-info-grid > *',
    ].join(',')

    const revealCleanupTimers = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          const element = entry.target as HTMLElement
          element.classList.add('is-revealed')
          observer.unobserve(element)

          const cleanupTimer = window.setTimeout(() => {
            element.classList.remove('reveal-item', 'reveal-card', 'is-revealed')
            element.style.removeProperty('--reveal-delay')
            revealCleanupTimers.delete(cleanupTimer)
          }, 1000)

          revealCleanupTimers.add(cleanupTimer)
        })
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.08 },
    )

    const registerRevealElements = (root: ParentNode) => {
      const elements = Array.from(root.querySelectorAll<HTMLElement>(revealSelector))

      elements.forEach((element) => {
        if (element.classList.contains('reveal-item')) return

        const siblingIndex = element.parentElement
          ? Array.from(element.parentElement.children).indexOf(element)
          : 0

        element.classList.add('reveal-item')
        element.classList.toggle('reveal-card', element.matches(cardSelector))
        element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex * 55, 220)}ms`)
        observer.observe(element)
      })
    }

    registerRevealElements(document)

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return

          if (node.matches(revealSelector) && !node.classList.contains('reveal-item')) {
            node.classList.add('reveal-item')
            node.classList.toggle('reveal-card', node.matches(cardSelector))
            node.style.setProperty('--reveal-delay', '0ms')
            observer.observe(node)
          }

          registerRevealElements(node)
        })
      })
    })

    mutationObserver.observe(document.querySelector('.site') ?? document.body, {
      childList: true,
      subtree: true,
    })

    return () => {
      revealCleanupTimers.forEach((timer) => window.clearTimeout(timer))
      mutationObserver.disconnect()
      observer.disconnect()
    }
  }, [loadingPhase])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMonster(null)
        setDatabasePanel(null)
      }
    }

    window.addEventListener('keydown', closeOnEscape)

    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  useEffect(() => {
    const hasOpenModal = Boolean(selectedMonster || databasePanel)
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = hasOpenModal ? 'hidden' : previousOverflow

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [selectedMonster, databasePanel])

  useEffect(() => {
    if (!selectedMonster && !databasePanel) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    const closeButton = document.querySelector<HTMLButtonElement>('.monster-modal .modal-close')
    closeButton?.focus()

    return () => previouslyFocused?.focus()
  }, [selectedMonster, databasePanel])

  useEffect(() => {
    window.localStorage.setItem('mhw-hunt-list', JSON.stringify(huntList))
  }, [huntList])

  useEffect(() => {
    const sectionIds = ['home', 'general', 'reference', 'monsters', 'prototypes', 'sources']

    const syncNavigation = () => {
      setIsPersistentNavVisible(window.scrollY > window.innerHeight * 0.72)

      let nextSection = 'home'
      for (const sectionId of sectionIds) {
        const section = document.getElementById(sectionId)
        if (section && section.getBoundingClientRect().top <= 132) {
          nextSection = sectionId
        }
      }

      setActiveSection(nextSection)
    }

    syncNavigation()
    window.addEventListener('scroll', syncNavigation, { passive: true })
    window.addEventListener('resize', syncNavigation)

    return () => {
      window.removeEventListener('scroll', syncNavigation)
      window.removeEventListener('resize', syncNavigation)
    }
  }, [])

  const homeStyle = useMemo(
    () =>
      ({
        '--home-bg': currentSlide.tint,
        '--home-accent': currentSlide.accent,
        '--home-muted': currentSlide.muted,
        '--home-image': `url(${currentSlide.image})`,
        '--home-position': currentSlide.position,
        '--home-filter': currentSlide.filter,
      }) as CSSProperties,
    [currentSlide],
  )

  const databaseStyle = useMemo(
    () =>
      ({
        ...homeStyle,
        '--home-bg': databaseTheme.bg,
        '--home-accent': databaseTheme.accent,
        '--home-muted': databaseTheme.secondary,
        '--database-bg': databaseTheme.bg,
        '--database-accent': databaseTheme.accent,
        '--database-secondary': databaseTheme.secondary,
        '--database-image': `url(${databaseTheme.image})`,
        '--featured-monster-image': `url(${databaseTheme.featuredImage})`,
      }) as CSSProperties,
    [databaseTheme, homeStyle],
  )

  const goToSlide = (direction: 1 | -1) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  const handleSidebarSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    window.location.hash = 'general'
  }

  const setContentMode = (mode: ContentMode) => {
    setFilterExpansion(mode)
    setVisibleMonsterCount(12)

    const firstWeaponInMode = weapons.find((weapon) => mode === 'All' || weapon.expansion === mode)

    if (firstWeaponInMode) {
      setSelectedWeaponName(firstWeaponInMode.name)
    }
  }

  const updateQuery = (value: string) => {
    setQuery(value)
    setVisibleMonsterCount(12)
  }

  const updateFilterKind = (value: string) => {
    setFilterKind(value)
    setVisibleMonsterCount(12)
  }

  const toggleHunt = (monsterId: string) => {
    setHuntList((current) =>
      current.includes(monsterId)
        ? current.filter((savedId) => savedId !== monsterId)
        : [...current, monsterId],
    )
  }

  const filteredMonsters = monsters.filter((monster) => {
    const matchesQuery = [monster.name, monster.kind, monster.habitat, monster.element]
      .join(' ')
      .toLowerCase()
      .includes(query.toLowerCase())
    const matchesKind = filterKind === 'All' || monster.kind === filterKind
    const matchesExpansion = filterExpansion === 'All' || monster.expansion === filterExpansion

    return matchesQuery && matchesKind && matchesExpansion
  })
  const activeReference = referenceCollections[activeReferenceCategory]

  return (
    <main
      className={`site ${selectedMonster || databasePanel ? 'has-modal' : ''}`}
      aria-busy={loadingPhase !== 'hidden'}
    >
      {loadingPhase !== 'hidden' && (
        <div
          className={`loading-screen is-${loadingPhase}`}
          role="status"
          aria-live="polite"
          aria-label="Loading the Hunter Archive"
        >
          <div className="loading-grid" aria-hidden="true" />
          <div className="loading-frame">
            <span className="loading-kicker">Research Commission · Fifth Fleet</span>
            <div className="loading-emblem" aria-hidden="true">
              <img src="/assets/brand/mhw_world_logo.png" alt="" />
            </div>
            <div className="loading-status">
              <HunterIcon name="database" size={18} />
              <span>Preparing Hunter Notes</span>
            </div>
            <div className="loading-progress" aria-hidden="true"><i /></div>
            <small>Synchronizing the New World field archive</small>
          </div>
        </div>
      )}

      <header className={`persistent-nav ${isPersistentNavVisible ? 'is-visible' : ''}`}>
        <a className="persistent-brand" href="#hero" aria-label="Return to the Monster Hunter World hero">
          <img src="/assets/brand/mhw_world_logo.png" alt="" />
        </a>

        <nav className="persistent-nav-links" aria-label="Section navigation">
          {persistentNavItems.map((item) => {
            const isActive = activeSection === item.section

            return (
              <a
                href={item.href}
                className={isActive ? 'is-active' : ''}
                aria-current={isActive ? 'location' : undefined}
                key={item.section}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <a className="persistent-hunts" href="#prototypes" aria-label={`${huntList.length} saved hunts`}>
          <HunterIcon name="hunt" size={17} />
          <span>{huntList.length}</span>
        </a>
      </header>

      <section className="hero-screen" id="hero" aria-label="Monster Hunter World hero">
        <div className="hero-slides">
          {slides.map((slide, index) => (
            <div
              className={`hero-slide ${index === activeSlide ? 'is-active' : ''}`}
              key={slide.title}
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: slide.position,
                filter: slide.filter,
              }}
            />
          ))}
        </div>

        <div className="hero-vignette" />

        <header className="hero-topbar">
          <a href="#hero" className="hero-brand" aria-label="Monster Hunter World archive home">
            <img src="/assets/brand/mhw_world_logo.png" alt="Monster Hunter World" />
          </a>
          <span>Unofficial field archive</span>
        </header>

        <div className="hero-editorial">
          <p>Research Commission · Fifth Fleet</p>
          <h1>{currentSlide.title}</h1>
          <p>{currentSlide.summary}</p>
          <a href="#general">
            Explore the archive
            <ChevronRight size={18} aria-hidden="true" />
          </a>
        </div>

        <nav className="hero-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>

      </section>

      <section className="home-screen" id="home" style={homeStyle}>
        <div className="home-blur" />
        <div className="home-overlay" />

        <a className="back-to-hero" href="#hero" aria-label="Return to hero section">
          <ChevronUp size={18} />
          <span>Hero</span>
        </a>

        <aside className="sidebar" aria-label="Wiki sections">
          <img className="sidebar-logo" src="/assets/brand/mhw_world_logo.png" alt="Monster Hunter World" />

          <form className="sidebar-search" role="search" onSubmit={handleSidebarSearch}>
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              placeholder="Search the wiki"
              aria-label="Search the wiki"
              value={query}
              onChange={(event) => updateQuery(event.target.value)}
            />
          </form>

          <nav className="sidebar-contents" aria-label="Wiki contents">
            <p>Contents</p>
            {wikiContents.map((item) => (
              <a href={item.href} key={item.label}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="sidebar-menu">
            {sideMenu.map((item) => {
              return (
                <a href={item.href} className="side-button" key={item.label}>
                  <span className="side-icon"><HunterIcon name={item.icon} size={17} /></span>
                  <span>{item.label}</span>
                  <ChevronDown size={16} />
                </a>
              )
            })}
          </div>
        </aside>

        <div className="home-panel">
          <div className="home-main-layout">
            <div className="home-left-stack">
            <div className="feature-slider">
              <button type="button" className="slide-arrow left" onClick={() => goToSlide(-1)}>
                <ChevronLeft size={34} />
              </button>

              <div className="feature-slide-stage">
                {slides.map((slide, index) => (
                  <img
                    className={index === activeSlide ? 'is-active' : ''}
                    src={slide.image}
                    alt={index === activeSlide ? `${slide.title} featured scene` : ''}
                    key={slide.title}
                    style={{
                      objectPosition: slide.position,
                      filter: slide.filter,
                    }}
                  />
                ))}
              </div>

              <img className="slide-game-logo" src="/assets/brand/mhw_world_logo.png" alt="Monster Hunter World" />

              <button type="button" className="slide-arrow right" onClick={() => goToSlide(1)}>
                <ChevronRight size={34} />
              </button>

              <div className="slide-dots" aria-label="Slide indicators">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    className={index === activeSlide ? 'is-active' : ''}
                    aria-label={`Show ${slide.title}`}
                    key={slide.title}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </div>
            </div>

            <div className="home-content">
              <article className="intro-copy">
                <div className="copy-title">
                  <h1>Monster Hunter</h1>
                </div>
                <p>
                  Explore the New World through a wiki structure built for fast research. Monster
                  pages, equipment trees, materials, quests and region data will connect naturally so
                  each hunt leads to the next useful answer.
                </p>
              </article>

              <div className="home-detail-grid">
              <article className="home-detail-card">
                <h2>MH World Lore</h2>
                <p>
                  The Research Commission crosses the sea to study elder dragon migration and the
                  unstable ecosystems surrounding it. This archive will organize that world through
                  locations, factions, creatures and discoveries.
                </p>
              </article>

              <article className="home-detail-card">
                <h2>Team Up & Hunt</h2>
                <p>
                  Build routes, compare gear and prepare multiplayer hunts with information that is
                  readable, searchable and ready for Firebase data.
                </p>
              </article>

              <article className="features-copy home-detail-card">
                <div className="copy-title small">
                  <h2>Features</h2>
                </div>
                <p>{currentSlide.summary}</p>
                <p>
                  The visual system on this screen follows the active hero slide: the blurred
                  background, dark color base and accent details update together when the presentation
                  changes.
                </p>
                <p>
                  Next we can connect these menu sections to real wiki routes and start shaping the
                  Firebase collections for monsters, weapons, armor, materials and quests.
                </p>
              </article>
              </div>
            </div>
            </div>

            <aside className="game-info-column">
              <article className="game-info-card" aria-label="Monster Hunter World game information">
                <h2>Monster Hunter World</h2>
                <div className="game-cover">
                  <img src={currentSlide.image} alt={`${currentSlide.title} cover scene`} />
                </div>

                <dl className="game-specs">
                  <div>
                    <dt>Developer</dt>
                    <dd>CAPCOM Co., Ltd.</dd>
                  </div>
                  <div>
                    <dt>Publisher</dt>
                    <dd>CAPCOM Co., Ltd.</dd>
                  </div>
                  <div>
                    <dt>Genre</dt>
                    <dd>Action RPG</dd>
                  </div>
                  <div>
                    <dt>Release Date</dt>
                    <dd>
                      Jan 26, 2018 (PS4/Xbox One)
                      <br />
                      Aug 8, 2018 (Steam PC)
                    </dd>
                  </div>
                  <div>
                    <dt>Platforms</dt>
                    <dd>PS4, Xbox One, PC</dd>
                  </div>
                  <div>
                    <dt>Price</dt>
                    <dd>Varies by region and sale</dd>
                  </div>
                  <div>
                    <dt>DLC</dt>
                    <dd>
                      Iceborne
                      <br />
                      Sep 6, 2019 (PS4/Xbox One)
                      <br />
                      Jan 9, 2020 (PC)
                    </dd>
                  </div>
                  <div className="requirements-row">
                    <dt>Minimum Requirements</dt>
                    <dd>
                      Requires a 64-bit processor and operating system
                      <br />
                      <strong>OS:</strong> WINDOWS 10 (64-bit required)
                      <br />
                      <strong>Processor:</strong> Intel Core i5 4460 or Core i3 9100F / AMD FX-6300
                      <br />
                      <strong>Memory:</strong> 8 GB RAM
                      <br />
                      <strong>Graphics:</strong> NVIDIA GeForce GTX 760 or AMD Radeon R7 260x
                      <br />
                      <strong>DirectX:</strong> Version 11
                      <br />
                      <strong>Network:</strong> Broadband Internet connection
                      <br />
                      <strong>Storage:</strong> 52 GB available space
                    </dd>
                  </div>
                  <div>
                    <dt>Sources</dt>
                    <dd>Steam Store / Capcom Press Releases</dd>
                  </div>
                </dl>
              </article>
            </aside>
          </div>
        </div>
      </section>

      <section
        className="wiki-workspace"
        id="general"
        data-mode={databaseTheme.slug}
        style={databaseStyle}
      >
        <div className="wiki-inner">
          <header className="wiki-header">
            <div>
              <p>{databaseTheme.eyebrow}</p>
              <h2>Hunter Database</h2>
            </div>
          </header>

          <div className="database-toolbar">
            <div className="search-panel">
              <Search size={20} />
              <input
                type="search"
                placeholder="Search monsters, weapons, armor, materials or quests"
                value={query}
                onChange={(event) => updateQuery(event.target.value)}
              />
            </div>

            <div className="database-controls">
              <span className="mode-badge">{databaseTheme.badge}</span>
              <div className="mode-toggle" aria-label="Content mode">
                {(['All', 'Base Game', 'Iceborne'] as const).map((mode) => (
                  <button
                    type="button"
                    className={filterExpansion === mode ? 'is-active' : ''}
                    key={mode}
                    onClick={() => setContentMode(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="category-grid" aria-label="Wiki categories">
            {categories.map(([title, description, icon]) => {
              const panel: 'monsters' | 'weapons' | null =
                title === 'Monsters' ? 'monsters' : title === 'Weapons' ? 'weapons' : null

              return (
                <button
                  type="button"
                  className={`category-card ${
                    (panel && databasePanel === panel) || (!panel && activeReferenceCategory === title)
                      ? 'is-active'
                      : ''
                  }`}
                  key={title}
                  onClick={() => {
                    if (!panel) {
                      setActiveReferenceCategory(title)
                      window.requestAnimationFrame(() =>
                        document.getElementById('reference')?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
                      )
                      return
                    }

                    if (panel === 'weapons') {
                      setSelectedWeaponName(filteredWeapons[0]?.name ?? weapons[0].name)
                    }

                    setDatabasePanel(panel)
                  }}
                >
                  <span><HunterIcon name={icon} size={22} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </button>
              )
            })}
          </div>

          <section className="reference-panel" id="reference" aria-labelledby="reference-title">
            <header>
              <p className="breadcrumb">Hunter Database &gt; {activeReferenceCategory}</p>
              <span>{activeReference.eyebrow}</span>
              <h2 id="reference-title">{activeReferenceCategory}</h2>
              <p>{activeReference.summary}</p>
            </header>

            <div className="reference-grid">
              {activeReference.entries.map(([title, description], index) => (
                <article key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <button
            type="button"
            className="featured-monster"
            style={
              {
                '--featured-monster-image': `url(${databaseTheme.featuredImage})`,
              } as CSSProperties
            }
            onClick={() => setSelectedMonster(databaseFeaturedMonster)}
          >
            <div>
              <p className="breadcrumb">
                Home &gt; Monsters &gt; {databaseFeaturedMonster.kind} &gt; {databaseFeaturedMonster.name}
              </p>
              <h2>Featured Monster</h2>
              <h3>{databaseFeaturedMonster.name}</h3>
              <p>{databaseTheme.featuredSummary}</p>
              <span className="featured-action">Open Monster Page</span>
            </div>
          </button>

          <section className="monster-catalog" id="monsters" aria-labelledby="monster-catalog-title">
            <div className="catalog-heading">
              <div>
                <p className="breadcrumb">Hunter Database &gt; Large Monsters</p>
                <h2 id="monster-catalog-title">Monster Field Guide</h2>
                <p>
                  {filteredMonsters.length} of {monsters.length} records · {huntList.length} saved for a hunt
                </p>
              </div>

              <label className="catalog-filter">
                Classification
                <select value={filterKind} onChange={(event) => updateFilterKind(event.target.value)}>
                  {monsterKinds.map((kind) => (
                    <option key={kind}>{kind}</option>
                  ))}
                </select>
              </label>
            </div>

            {filteredMonsters.length > 0 ? (
              <div className="monster-catalog-grid">
                {filteredMonsters.slice(0, visibleMonsterCount).map((monster) => {
                  const isSaved = huntList.includes(monster.id)

                  return (
                    <article className="monster-catalog-card" key={monster.id}>
                      <button
                        type="button"
                        className="monster-card-main"
                        onClick={() => setSelectedMonster(monster)}
                        aria-label={`Open ${monster.name} field guide`}
                      >
                        <span className="monster-card-art" style={getMonsterVisualStyle(monster)}>
                          <img src={monster.image} alt={monster.name} loading="lazy" />
                          <span>{monster.expansion}</span>
                        </span>
                        <span className="monster-card-copy">
                          <small>{monster.kind}</small>
                          <strong>{monster.name}</strong>
                          <span>{monster.habitat}</span>
                          <span className="monster-matchup">Best matchup · {Object.keys(monster.weaknesses)[0]}</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        className={`hunt-toggle ${isSaved ? 'is-saved' : ''}`}
                        onClick={() => toggleHunt(monster.id)}
                        aria-pressed={isSaved}
                        aria-label={`${isSaved ? 'Remove' : 'Add'} ${monster.name} ${isSaved ? 'from' : 'to'} hunt list`}
                      >
                        {isSaved ? <Check size={17} /> : <HunterIcon name="hunt" size={18} />}
                        {isSaved ? 'Hunt saved' : 'Plan hunt'}
                      </button>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="catalog-empty" role="status">
                <strong>No field reports found.</strong>
                <span>Try another name, habitat, classification or content mode.</span>
                <button
                  type="button"
                  onClick={() => {
                    updateQuery('')
                    updateFilterKind('All')
                    setContentMode('All')
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}

            {visibleMonsterCount < filteredMonsters.length && (
              <button
                type="button"
                className="load-more-monsters"
                onClick={() => setVisibleMonsterCount((current) => current + 12)}
              >
                Load 12 more records
              </button>
            )}
          </section>

        </div>
      </section>

      <PrototypeLab />

      <footer className="site-footer" id="sources" style={homeStyle}>
        <div className="footer-inner">
          <div className="footer-brand">
            <img src="/assets/brand/mhw_world_logo.png" alt="Monster Hunter World" />
            <p>Unofficial fan wiki built for structured research, fast lookup and hunt preparation.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <a href="#hero">Hero</a>
            <a href="#home">Home</a>
            <a href="#general">Database</a>
            <a href="#monsters">Monsters</a>
            <a href="#reference">Equipment</a>
            <a href="#prototypes">Hunt Planner</a>
          </nav>

          <div className="footer-meta">
            <span>Research Commission Archive</span>
            <span>
              Data references: <a href="https://mhw-db.com" target="_blank" rel="noreferrer">MHW DB</a> · Renders:{' '}
              <a href="https://monsterhunter.fandom.com/wiki/Category:MHWI_Monster_Renders" target="_blank" rel="noreferrer">
                Monster Hunter Wiki community
              </a>
            </span>
            <span>Monster Hunter and all related assets belong to Capcom. This project is not affiliated with Capcom.</span>
          </div>
        </div>
      </footer>

      {databasePanel && (
        <div
          className="monster-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="database-modal-title"
          style={databaseStyle}
        >
          <button
            type="button"
            className="modal-backdrop"
            aria-label="Close database panel"
            onClick={() => setDatabasePanel(null)}
          />

          <section className="database-modal modal-panel">
            <button
              type="button"
              className="modal-close"
              aria-label="Close database panel"
              onClick={() => setDatabasePanel(null)}
            >
              Close
            </button>

            {databasePanel === 'monsters' && (
              <>
                <div className="modal-heading">
                  <p className="breadcrumb">Hunter Database &gt; Monsters</p>
                  <h2 id="database-modal-title">Select a Monster</h2>
                </div>

                <div className="database-layout modal-database-layout">
                  <aside className="filter-panel">
                    <h3>Monster Filters</h3>
                    <label>
                      Type
                      <select value={filterKind} onChange={(event) => updateFilterKind(event.target.value)}>
                        {monsterKinds.map((kind) => (
                          <option key={kind}>{kind}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      Game
                      <select
                        value={filterExpansion}
                        onChange={(event) =>
                          setContentMode(event.target.value as ContentMode)
                        }
                      >
                        <option>All</option>
                        <option>Base Game</option>
                        <option>Iceborne</option>
                      </select>
                    </label>
                    <details open>
                      <summary>Monsters</summary>
                      <a href="#general">Large Monsters</a>
                      <a href="#general">Small Monsters</a>
                      <a href="#general">Elder Dragons</a>
                    </details>
                  </aside>

                  <div className="monster-results">
                    {filteredMonsters.map((monster) => (
                      <button
                        type="button"
                        className="result-card"
                        style={getMonsterVisualStyle(monster)}
                        key={monster.name}
                        onClick={() => {
                          setDatabasePanel(null)
                          setSelectedMonster(monster)
                        }}
                      >
                        <img src={monster.image} alt="" loading="lazy" decoding="async" />
                        <div>
                          <p className="breadcrumb">Home &gt; Monsters &gt; {monster.kind}</p>
                          <h3>{monster.name}</h3>
                          <span className={`rarity rarity-${monster.rarity}`}>Rarity {monster.rarity}</span>
                          <p>
                            {monster.kind} / {monster.habitat} / {monster.element}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {databasePanel === 'weapons' && (
              <>
                <div className="modal-heading">
                  <p className="breadcrumb">Hunter Database &gt; Weapons</p>
                  <h2 id="database-modal-title">Select a Weapon</h2>
                </div>

                <div className="weapon-selector-layout">
                  <div className="weapon-choice-list" aria-label="Weapon list">
                    {filteredWeapons.map((weapon) => (
                      <button
                        type="button"
                        className={selectedWeapon.name === weapon.name ? 'is-active' : ''}
                        key={weapon.name}
                        onClick={() => setSelectedWeaponName(weapon.name)}
                      >
                        <span className={`rarity rarity-${weapon.rarity}`}>Rarity {weapon.rarity}</span>
                        <strong>{weapon.name}</strong>
                        <small>{weapon.type}</small>
                      </button>
                    ))}
                    {filteredWeapons.length === 0 && (
                      <p className="empty-state">No weapons registered for this content mode yet.</p>
                    )}
                  </div>

                  <article className="weapon-detail-card">
                    <p className="breadcrumb">Weapon Tree &gt; {selectedWeapon.type}</p>
                    <h3>{selectedWeapon.name}</h3>
                    <span className={`rarity rarity-${selectedWeapon.rarity}`}>
                      Rarity {selectedWeapon.rarity}
                    </span>
                    <p>
                      Select a weapon to inspect its progression route. This panel will later connect
                      to damage values, affinity, sharpness and required materials from Firebase.
                    </p>
                    <div className="tree-path">
                      {selectedWeapon.path.map((step) => (
                        <strong key={step}>{step}</strong>
                      ))}
                    </div>
                  </article>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {selectedMonster && (
        <div
          className="monster-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="monster-title"
          style={databaseStyle}
        >
          <button
            type="button"
            className="modal-backdrop"
            aria-label="Close monster page"
            onClick={() => setSelectedMonster(null)}
          />

          <section className="monster-page modal-panel">
            <button
              type="button"
              className="modal-close"
              aria-label="Close monster page"
              onClick={() => setSelectedMonster(null)}
            >
              Close
            </button>

            <div className="monster-profile">
              <div className="monster-art-card" style={getMonsterVisualStyle(selectedMonster)}>
                <img src={selectedMonster.image} alt={`${selectedMonster.name} render`} />
                <span className="monster-scene-label">
                  <HunterIcon name="map" size={15} />
                  {selectedMonster.habitat.split(' / ')[0]}
                </span>
              </div>
              <div>
                <p className="breadcrumb">Home &gt; Monsters &gt; {selectedMonster.kind}</p>
                <h2 id="monster-title">{selectedMonster.name}</h2>
                <p>{selectedMonster.description}</p>
                <div className="monster-profile-actions">
                  <span>{selectedMonster.rank}</span>
                  <span>Threat {'★'.repeat(selectedMonster.threat)}</span>
                  <button
                    type="button"
                    className={huntList.includes(selectedMonster.id) ? 'is-saved' : ''}
                    onClick={() => toggleHunt(selectedMonster.id)}
                  >
                    {huntList.includes(selectedMonster.id) ? <Check size={17} /> : <HunterIcon name="hunt" size={18} />}
                    {huntList.includes(selectedMonster.id) ? 'Hunt saved' : 'Add to hunt list'}
                  </button>
                </div>
              </div>
            </div>

            <div className="weakness-grid">
              {Object.entries(selectedMonster.weaknesses).map(([element, value]) => (
                <div key={element}>
                  <span>{element}</span>
                  <strong>{'*'.repeat(value) || '-'}</strong>
                </div>
              ))}
            </div>

            <div className="monster-info-grid">
              <article>
                <h3>Drops</h3>
                {selectedMonster.drops.map((drop) => (
                  <p key={drop}>{drop}</p>
                ))}
              </article>
              <article>
                <h3>Quests</h3>
                {selectedMonster.quests.map((quest) => (
                  <p key={quest}>{quest}</p>
                ))}
              </article>
              <article className="hunter-notes">
                <h3>Hunter Notes</h3>
                {selectedMonster.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </article>
            </div>
          </section>
        </div>
      )}
    </main>
  )
}

export default App
