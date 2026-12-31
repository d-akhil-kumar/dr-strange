import type { CaseStudy, CollageItem, Run, StudioPage } from './types'
import illustrations from './illustrations'
import dataViz from './dataViz'
import branding from './branding'
import moveInPlaceQuick from './v2/moveInPlaceQuickV2'
import moveInPlaceFull from './v2/moveInPlaceFullV2'
import flowDeployment from './v2/flowDeploymentV2'
import clusterFaultTolerance from './v2/clusterFaultToleranceV2'
import accessibleMove from './v2/accessibleMoveV2'
import pcScaleOut from './v2/pcScaleOutV2'
import pcBackup from './v2/pcBackupV2'

export const caseStudies: Record<string, CaseStudy> = {
  [moveInPlaceQuick.slug]: moveInPlaceQuick,
  [moveInPlaceFull.slug]: moveInPlaceFull,
  'move-in-place': moveInPlaceFull,
  [flowDeployment.slug]: flowDeployment,
  [clusterFaultTolerance.slug]: clusterFaultTolerance,
  [accessibleMove.slug]: accessibleMove,
  [pcScaleOut.slug]: pcScaleOut,
  [pcBackup.slug]: pcBackup,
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
    wide: true,
    tag: 'SDN & Resiliency · Nutanix Flow',
    metric: '+19% Deployments · 81% Completion',
    accent: '#8a5a00',
    bg: '#ffde85',
    pad: 30,
    ...wideCard,
    title: [
      { t: 'From ' },
      { t: 'Powerful', c: '#b27600' },
      { t: ' to ' },
      { t: 'Practical', c: '#b27600' },
      { t: ': Redesigning Nutanix Flow\u2019s deployment and management experience\n' },
      { t: 'to unlock adoption', c: '#b27600' },
    ],
    art: place(wideCard, [
      { src: '/assets/img/f85a057bc1.webp', alt: 'Multi-cluster configuration', box: [220, 146, 634, 396], radius: 6, shadow: `4px 6px 20px ${SOFT}` },
      { src: '/assets/img/02ff7ab41a.webp', alt: 'Capabilities and scale selection', box: [42, 192, 232, 483], radius: 6, shadow: `6px 8px 24px ${POP}` },
      { src: '/assets/img/8900110742.webp', alt: 'Resource consumption summary', box: [564, 336, 428, 183], radius: 6, shadow: `-4px 8px 24px ${POP}` },
    ]),
  },
  {
    slug: pcScaleOut.slug,
    tag: 'Resiliency, Part 1 · Stay Up',
    metric: 'From One Cluster to Three',
    accent: '#5b34b5',
    bg: '#dccbff',
    pad: 20,
    ...halfCard,
    title: [
      { t: 'When the Console Is the\n' },
      { t: 'Single Point of Failure', c: '#5b34b5' },
    ],
    art: place(halfCard, [
      { src: '/assets/img/pc-scale-out/card-settings.webp', alt: 'Prism Central Management settings', box: [24, 122, 330, 260], radius: 6, shadow: `4px 6px 20px ${SOFT}` },
      { src: '/assets/img/pc-scale-out/card-flow.webp', alt: 'Guided scale-out workflow with a live topology diagram', box: [96, 212, 440, 275], radius: 6, shadow: `-4px 8px 24px ${POP}` },
    ]),
  },
  {
    slug: pcBackup.slug,
    tag: 'Resiliency, Part 2 · Come Back',
    metric: '2,000+ Customers Protected',
    accent: '#0f766e',
    bg: '#a9e4de',
    pad: 20,
    ...halfCard,
    title: [
      { t: 'When Staying Up Isn’t Enough:\n' },
      { t: 'Giving Prism Central a Way Back', c: '#0f766e' },
    ],
    art: place(halfCard, [
      { src: '/assets/img/pc-backup/card-summary.webp', alt: 'Prism Central Backups summary with both backup types configured', box: [24, 122, 560, 225], radius: 6, shadow: `4px 6px 20px ${SOFT}` },
      { src: '/assets/img/pc-backup/card-restore.webp', alt: 'Choosing a restore point by date and time', box: [212, 226, 282, 273], radius: 6, shadow: `-4px 8px 24px ${POP}` },
    ]),
  },
  {
    slug: clusterFaultTolerance.slug,
    tag: 'Cluster Resiliency · Prism Central',
    metric: 'Hybrid 1N/2D · Validated With 8 Admins',
    accent: '#1856ad',
    bg: '#b8d8ff',
    pad: 20,
    ...halfCard,
    title: [
      { t: 'Designing a ' },
      { t: 'Widget That Looks Simple', c: '#1856ad' },
      { t: '\nYet ' },
      { t: 'Speaks Volumes', c: '#1856ad' },
    ],
    art: place(halfCard, [
      {
        src: '/assets/img/cluster-health/card-cft-details.webp',
        alt: 'Cluster Fault Tolerance component details modal',
        box: [164, 114, 334, 231],
        radius: 6,
        shadow: `4px 6px 20px ${SOFT}`,
      },
      {
        src: '/assets/img/cluster-health/card-ok-1n2d.webp',
        alt: 'Cluster Fault Tolerance OK state widget with upfront Configured FT: 1N/2D',
        box: [24, 238, 244, 234],
        radius: 8,
        shadow: `4px 8px 22px ${POP}`,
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
