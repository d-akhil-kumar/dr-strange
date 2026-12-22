import type { CaseStudy, CollageItem, Run, StudioPage } from './types'
import illustrations from './illustrations'
import dataViz from './dataViz'
import branding from './branding'
import moveInPlaceQuick from './v2/moveInPlaceQuickV2'
import moveInPlaceFull from './v2/moveInPlaceFullV2'
import flowDeployment from './v2/flowDeploymentV2'
import accessibleMove from './v2/accessibleMoveV2'

export const caseStudies: Record<string, CaseStudy> = {
  [moveInPlaceQuick.slug]: moveInPlaceQuick,
  [moveInPlaceFull.slug]: moveInPlaceFull,
  'move-in-place': moveInPlaceFull,
  [flowDeployment.slug]: flowDeployment,
  [accessibleMove.slug]: accessibleMove,
}

export const studioPages: Record<string, StudioPage> = Object.fromEntries(
  [illustrations, dataViz, branding].map(p => [p.slug, p]),
)

/** A card on the Work grid. Collage coordinates are % of the artwork area below the title. */
export interface ProjectCard {
  slug: string
  title: Run[]
  tag: string
  metric: string
  accent: string
  bg: string
  /** card size in design pixels (1036 × 559 for the wide card, 518 × 500 for halves) */
  w: number
  h: number
  /** height reserved for the title at desktop size, in design pixels */
  titleHeight: number
  /** title padding in design pixels */
  pad: number
  art: CollageItem[]
  wide?: boolean
}

const pct = (v: number, of: number) => Math.round((v / of) * 10000) / 100

/** Converts absolute design coordinates (relative to the card) into collage percentages. */
function place(
  card: { w: number; h: number; titleHeight: number },
  items: (Omit<CollageItem, 'x' | 'y' | 'w' | 'h'> & { box: [number, number, number, number] })[],
): CollageItem[] {
  const artH = card.h - card.titleHeight
  return items.map(({ box: [x, y, w, h], ...rest }) => ({
    ...rest,
    x: pct(x, card.w),
    y: pct(y - card.titleHeight, artH),
    w: pct(w, card.w),
    h: pct(h, artH),
  }))
}

const SOFT = 'rgba(0, 0, 0, 0.1)'
const POP = 'rgba(0, 0, 0, 0.25)'

const wideCard = { w: 1036, h: 559, titleHeight: 109 }
const halfCard = { w: 518, h: 500, titleHeight: 90 }

export const projects: ProjectCard[] = [
  {
    slug: moveInPlaceQuick.slug,
    wide: true,
    tag: 'Cluster Conversion · Nutanix Move',
    metric: '250+ EA Conversions · +17% Move Installs',
    accent: '#0e4e25',
    bg: '#a0d5b1',
    pad: 30,
    ...wideCard,
    title: [
      { t: 'Designing for ' },
      { t: 'Zero-Touch Trust', c: '#0e4e25' },
      { t: ': Converting Live Infrastructure\n' },
      { t: 'Without the Panic', c: '#0e4e25' },
    ],
    art: place(wideCard, [
      { src: '/assets/img/c4a24dcf05.webp', alt: 'Cluster conversion home screen', box: [291, 256, 541, 338] },
      { src: '/assets/img/bcdd16c03b.webp', alt: 'Stage table with selected VMs', box: [49, 129, 327, 174], shadow: `4px 4px 4px ${SOFT}` },
      { src: '/assets/img/bfc953ffc7.webp', alt: "“What's this?” explainer dialog", box: [762, 146, 224, 279], shadow: `-4px 4px 10px ${SOFT}` },
      { src: '/assets/img/070332f2ad.webp', alt: 'Move stage popover', box: [176, 399, 130, 165] },
    ]),
  },
  {
    slug: flowDeployment.slug,
    tag: 'SDN & Resiliency · Nutanix Flow',
    metric: '+19% Deployments · 81% Completion',
    accent: '#8a5a00',
    bg: '#ffde85',
    pad: 20,
    ...halfCard,
    title: [
      { t: 'From ' },
      { t: 'Powerful', c: '#b27600' },
      { t: ' to ' },
      { t: 'Practical', c: '#b27600' },
      { t: ': Redesigning Nutanix Flow\u2019s deployment and management experience\n' },
      { t: 'to unlock adoption', c: '#b27600' },
    ],
    art: place(halfCard, [
      { src: '/assets/img/02ff7ab41a.webp', alt: 'Capabilities and scale selection', box: [20, 91, 241, 503], shadow: `4px 4px 20px ${POP}` },
      { src: '/assets/img/8900110742.webp', alt: 'Resource consumption summary', box: [181, 157, 315, 135] },
      {
        src: '/assets/img/f85a057bc1.webp',
        alt: 'Multi-cluster configuration',
        box: [181, 322, 262, 152],
        radius: 4,
        shadow: `4px 4px 20px ${POP}`,
        crop: { x: -66.03, y: -32.24, w: 231.68, h: 249.34 },
      },
    ]),
  },
  {
    slug: accessibleMove.slug,
    tag: 'Inclusive Systems · WCAG 2.1 AA',
    metric: '100% Admin Preference · Scaled to Files',
    accent: '#bb213b',
    bg: '#faabab',
    pad: 20,
    ...halfCard,
    title: [
      { t: 'Safeguarding ' },
      { t: 'High-Stakes Migrations', c: '#bb213b' },
      { t: '\nThrough ' },
      { t: 'Inclusive Design', c: '#bb213b' },
    ],
    art: place(halfCard, [
      { src: '/assets/img/c335368e50.webp', alt: 'Migration plans table', box: [-624, 148, 1041, 650] },
      { src: '/assets/img/7930f05093.webp', alt: 'Plan status legend', box: [179, 103, 120, 320], radius: 4, shadow: `3px 4px 20px ${POP}` },
      { src: '/assets/img/35481d956e.webp', alt: 'VM status legend', box: [338, 164, 155, 320], radius: 4, shadow: `4px 4px 20px ${POP}` },
    ]),
  },
]
