/** A styled span of text inside a paragraph, heading or list item. */
export interface Run {
  t: string
  /** bold */
  b?: 1
  /** italic */
  i?: 1
  /** underline */
  u?: 1
  /** text colour (omitted = default ink) */
  c?: string
  /** link target */
  a?: string
}

export interface ListBlock {
  type: 'list'
  ordered: boolean
  start?: number
  items: ListItem[]
}

export interface ListItem {
  runs: Run[]
  /** number of blank lines rendered after the item */
  gap?: number
  children?: ListBlock[]
}

export interface CollageItem {
  src: string
  alt?: string
  /** position and size as a percentage of the collage frame */
  x: number
  y: number
  w: number
  h: number
  radius?: number
  shadow?: string
  /** show only a window of the image: inner image box as % of the item */
  crop?: { x: number; y: number; w: number; h: number }
}

export interface StickyNote {
  title?: string
  body?: string
  bullets?: string[]
}

export interface CarouselSlide {
  src: string
  alt: string
  w: number
  h: number
  badge: string
  badgeTone: 'ok' | 'warning' | 'critical' | 'info'
  stepLabel: string
  title: string
  description: string
}

export type Block =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5; runs: Run[]; align?: 'center' }
  | { type: 'text'; runs: Run[]; align?: 'center'; gap?: number; size?: 'xs' | 'md' | 'lg'; weight?: 300 | 500 }
  | { type: 'spacer' }
  | ListBlock
  | {
      type: 'image'
      src: string
      alt?: string
      w: number
      h: number
      /** image position inside a smaller window, as % of the window */
      crop?: { x: number; y: number; w: number; h: number }
      /** hairline border around the image */
      outline?: 1
      /** white padded surface (20px) even in dark mode for transparent dark-ink diagrams */
      whiteCanvas?: 1
      /** disable zoom hover box/chrome for inline card illustrations */
      noZoom?: 1
      /** whole image is a link */
      href?: string
    }
  /** autoplaying, muted screen recording; `frame` draws a thick coloured border */
  | { type: 'video'; src: string; w: number; h: number; frame?: string }
  /** bordered note with an optional illustration on the left */
  | {
      type: 'callout'
      blocks: Block[]
      icon?: { src: string; size: number }
      gap?: number
      iconGap?: number
      bg?: string
      border?: string
      /** icon sits above the text instead of beside it */
      stacked?: 1
    }
  | { type: 'button'; label: string; href: string; variant: 'filled' | 'outline' }
  /** segmented switch between versions of a case study */
  | { type: 'toggle'; items: { label: string; href?: string; active?: true }[] }
  | { type: 'chips'; items: { runs: Run[]; bg: string; color?: string }[] }
  | { type: 'link'; href?: string; blocks: Block[] }
  | { type: 'embed'; src: string; title: string; w: number; h: number }
  | { type: 'divider' }
  /** comparison table; the first cell of each row is its header. Rows stack into cards on phones */
  | { type: 'table'; caption: string; head: string[]; rows: Run[][][] }
  | { type: 'collage'; bg: string; w: number; h: number; items: CollageItem[] }
  | { type: 'tile'; src: string; size: number; icon: number; icons?: { src: string; alt?: string }[] }
  | { type: 'columns'; cols: { width: number; blocks: Block[] }[]; gap: number; variant?: 'cards' | 'meta' | 'split' }
  | { type: 'stack'; gap: number; blocks: Block[]; align?: 'center' }
  | { type: 'stickies'; eyebrow: string; tone?: 'lavender' | 'yellow' | 'mint'; items: StickyNote[] }
  | { type: 'carousel'; eyebrow?: string; title?: string; layout?: 'side' | 'wide'; hideCopy?: boolean; slides: CarouselSlide[] }

export interface CaseStudy {
  slug: string
  /** short label used in navigation and document title */
  name: string
  title: Run[]
  accent: string
  blocks: Block[]
  next: string
}

/** A Studio sub-page: a gallery of artwork, rendered with the same block set. */
export interface StudioPage {
  slug: string
  name: string
  next: string
  blocks: Block[]
}
