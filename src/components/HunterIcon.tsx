import type { ReactNode, SVGProps } from 'react'

export type HunterIconName =
  | 'armor'
  | 'database'
  | 'flame'
  | 'guide'
  | 'hunt'
  | 'item'
  | 'map'
  | 'monster'
  | 'planner'
  | 'quest'
  | 'weapon'
  | 'world'

type HunterIconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  name: HunterIconName
  size?: number
}

const iconPaths: Record<HunterIconName, ReactNode> = {
  world: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <path d="m12 2.25 1.4 4.34L12 9l-1.4-2.41L12 2.25Z" />
      <path d="m12 21.75-1.4-4.34L12 15l1.4 2.41L12 21.75Z" />
      <path d="m2.25 12 4.34-1.4L9 12l-2.41 1.4L2.25 12Z" />
      <path d="m21.75 12-4.34 1.4L15 12l2.41-1.4L21.75 12Z" />
      <circle cx="12" cy="12" r="1.45" className="hunter-icon__gem" />
    </>
  ),
  database: (
    <>
      <path d="M5 3.5h11.5L19 6v14.5H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z" />
      <path d="M5 3.5v17M16.5 3.5V6H19M8 8h6M8 11h7M8 14h5" />
      <path d="m15.5 17 1.15-1.15L17.8 17l-1.15 1.15L15.5 17Z" className="hunter-icon__gem" />
    </>
  ),
  monster: (
    <>
      <path d="M3 8.5 6.5 4l1 3.1A11.2 11.2 0 0 1 12 6.2a11.2 11.2 0 0 1 4.5.9l1-3.1L21 8.5l-2.15.55c.1.48.15.97.15 1.45 0 4.1-3.15 7.5-7 7.5s-7-3.4-7-7.5c0-.48.05-.97.15-1.45L3 8.5Z" />
      <path d="M7.25 11.5 10 10l2 2 2-2 2.75 1.5M8.5 15l1.25 4 2.25-1 2.25 1 1.25-4" />
      <path d="M11.25 14h1.5" className="hunter-icon__gem" />
    </>
  ),
  weapon: (
    <>
      <path d="m5 20 2.15-4.2L17.7 3.3l3-.8-.8 3L7.4 16.05 5 20Z" />
      <path d="m17.25 6.2 1.55 1.55M6.75 6.2 18.9 18.35M4 17l3 3M3.1 3.1 5.8 4l12 12.1" />
      <path d="m4.3 4.3 1.9 1.9" className="hunter-icon__gem" />
    </>
  ),
  armor: (
    <>
      <path d="m4 4 5 2 3-2 3 2 5-2-2 5v7l-6 5-6-5V9L4 4Z" />
      <path d="M6 9h4l2 2 2-2h4M9 6l1 5-1 5 3 2 3-2-1-5 1-5" />
      <path d="m12 11 1.25 1.75L12 14.5l-1.25-1.75L12 11Z" className="hunter-icon__gem" />
    </>
  ),
  item: (
    <>
      <path d="M9 3h6M10 3v4l-3.5 4.25V18A2.5 2.5 0 0 0 9 20.5h6a2.5 2.5 0 0 0 2.5-2.5v-6.75L14 7V3" />
      <path d="M7 13h10M9.2 16.5h5.6" />
      <path d="m12 9.5 1.2 1.2-1.2 1.2-1.2-1.2L12 9.5Z" className="hunter-icon__gem" />
    </>
  ),
  quest: (
    <>
      <path d="M6 5.5h11a2 2 0 0 1 2 2v11H8a2 2 0 0 1-2-2v-11Z" />
      <path d="M6 5.5A2.5 2.5 0 0 0 3.5 8H8a2 2 0 0 0-2-2.5Zm13 13a2.5 2.5 0 0 1 2.5-2.5H17a2 2 0 0 0 2 2.5ZM10 9h5M10 12h6M10 15h4" />
      <path d="m16.8 7.7.8.8-.8.8-.8-.8.8-.8Z" className="hunter-icon__gem" />
    </>
  ),
  map: (
    <>
      <path d="m3.5 6 5-2.5 7 2.5 5-2.5V18l-5 2.5-7-2.5-5 2.5V6Z" />
      <path d="M8.5 3.5V18M15.5 6v14.5M6 14l3-3 2.5 2 5-4" />
      <path d="m17.5 8 1.1 1.1-1.1 1.1-1.1-1.1L17.5 8Z" className="hunter-icon__gem" />
    </>
  ),
  guide: (
    <>
      <path d="M3 5.5c3-.75 6-.45 9 1.25v13c-3-1.7-6-2-9-1.25v-13Zm18 0c-3-.75-6-.45-9 1.25v13c3-1.7 6-2 9-1.25v-13Z" />
      <path d="M6 9h3.5M6 12h3.5M14.5 9H18M14.5 12H18" />
      <path d="m12 4 1.15 1.15L12 6.3l-1.15-1.15L12 4Z" className="hunter-icon__gem" />
    </>
  ),
  planner: (
    <>
      <circle cx="12" cy="12" r="7.5" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6" />
      <path d="m12 10.4 1.6 1.6-1.6 1.6-1.6-1.6 1.6-1.6Z" className="hunter-icon__gem" />
    </>
  ),
  hunt: (
    <>
      <path d="M4 4.5 8.25 7 12 5l3.75 2L20 4.5l-1.5 5.25.5 4.75-3.5 4L12 22l-3.5-3.5-3.5-4 .5-4.75L4 4.5Z" />
      <path d="m8 11 2.2-1.2L12 12l1.8-2.2L16 11M9 15.5l3 2.25 3-2.25" />
      <path d="m12 12 1.15 1.15L12 14.3l-1.15-1.15L12 12Z" className="hunter-icon__gem" />
    </>
  ),
  flame: (
    <>
      <path d="M13.5 2.5c.3 3.8-2.5 5-2.5 7.5 0 1.1.7 1.9 1.7 2.6-.15-2 1.05-3.4 2.7-4.6 2.2 2.2 3.6 4.4 3.6 7a7 7 0 0 1-14 0c0-3.5 2-6.8 5.5-9-.35 2.3.3 3.75 1.1 4.65.55-2.65 2.15-4.9 1.9-8.15Z" />
      <path d="M12 13.25c1.5 1.15 2.25 2.2 2.25 3.4A2.3 2.3 0 0 1 12 19a2.3 2.3 0 0 1-2.25-2.35c0-1.2.75-2.25 2.25-3.4Z" className="hunter-icon__gem" />
    </>
  ),
}

export function HunterIcon({ name, size = 20, className = '', ...props }: HunterIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={`hunter-icon ${className}`.trim()}
      fill="none"
      focusable="false"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.45"
      viewBox="0 0 24 24"
      width={size}
      {...props}
    >
      {iconPaths[name]}
    </svg>
  )
}
