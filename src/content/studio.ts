import type { CollageItem } from './types'

/** Cards on the Studio page. Geometry is in design pixels relative to each card's artwork frame. */
export interface StudioCard {
  slug: string
  title: string
  meta: string
  w: number
  h: number
  art: CollageItem[]
}

type Piece = Omit<CollageItem, 'x' | 'y' | 'w' | 'h'> & { box: [number, number, number, number] }

const pct = (v: number, of: number) => Math.round((v / of) * 10000) / 100
const place = (w: number, h: number, pieces: Piece[]): CollageItem[] =>
  pieces.map(({ box: [x, y, bw, bh], ...rest }) => ({ ...rest, x: pct(x, w), y: pct(y, h), w: pct(bw, w), h: pct(bh, h) }))

const THUMB = 'rgba(0, 0, 0, 0.02) 1px 0px 1px, rgba(0, 0, 0, 0.02) 3px 0px 3px, rgba(0, 0, 0, 0.02) 9px 0px 9px'
const LIFT = '0 12px 40px rgba(0, 0, 0, 0.12)'
const RING = '0 0 0 1px #d5dae0'

export const studioCards: StudioCard[] = [
  {
    slug: 'data-viz',
    title: 'Information Design/Data Narratives',
    meta: '4 Projects',
    w: 555,
    h: 390,
    art: place(555, 390, [
      { src: '/assets/img/e9754bb66f.webp', alt: '', box: [0, 0, 104, 77], shadow: THUMB, crop: { x: 0, y: -338.96, w: 100, h: 481.82 } },
      { src: '/assets/img/97fa96b71b.webp', alt: '', box: [104, 0, 77, 77], shadow: THUMB },
      { src: '/assets/img/822b3e5622.webp', alt: 'Newspapers are still thriving in India and here is why', box: [0, 77, 555, 313], shadow: LIFT },
    ]),
  },
  {
    slug: 'branding',
    title: 'Branding and Iconography',
    meta: '3 Projects',
    w: 555,
    h: 390,
    art: place(555, 390, [
      { src: '/assets/img/9bbb67b602.webp', alt: '', box: [0, 0, 173, 173] },
      { src: '/assets/img/f32558510c.webp', alt: '', box: [173, 0, 222, 174] },
      { src: '/assets/img/7102735cf7.webp', alt: 'Dashavatar iconography', box: [0, 78, 555, 312], shadow: LIFT },
    ]),
  },
  {
    slug: 'illustrations',
    title: 'Illustrations',
    meta: 'Ever Ongoing',
    w: 395,
    h: 400,
    art: place(395, 400, [
      { src: '/assets/img/02fd2f3b0d.webp', alt: 'Illustrated procession with an elephant', box: [0, 0, 395, 203], shadow: RING, crop: { x: 0, y: 0, w: 100, h: 102.46 } },
      { src: '/assets/img/01fea91f03.webp', alt: 'Character illustration', box: [0, 202, 198, 198], shadow: RING },
      { src: '/assets/img/6366762db3.webp', alt: 'Superhero team illustration', box: [197, 202, 198, 198], shadow: RING },
    ]),
  },
]
