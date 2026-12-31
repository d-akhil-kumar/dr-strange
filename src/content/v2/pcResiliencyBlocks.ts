import type { Block, CarouselSlide, Run } from '../types'

/** Shared by the two Prism Central resiliency case studies: Part 1 (scale-out) and Part 2 (backup and restore). */
export const SCALE_OUT_PATH = '/prism-central-scale-out'
export const BACKUP_PATH = '/prism-central-backup-restore'
export const PM_BLOG = 'https://www.nutanix.com/tech-center/blog/prism-central-resilience'

export const COVERAGE: Block = {
  type: 'image',
  src: '/assets/img/pc-backup/coverage.svg',
  alt: 'Coverage by failure. Single-cluster scale-out covers losing a node. Multi-cluster scale-out, in backend testing, covers a node or a cluster. Continuous backup covers a cluster. Point-in-time backup covers a cluster, a site, and the data itself.',
  w: 1036,
  h: 581,
}

/** Switch between the two parts, shown at the top of both pages. */
export const seriesToggle = (part: 1 | 2): Block => ({
  type: 'toggle',
  items: [
    part === 1 ? { label: 'Part 1 · Scale-Out', active: true } : { label: 'Part 1 · Scale-Out', href: SCALE_OUT_PATH },
    part === 2 ? { label: 'Part 2 · Backup & Restore', active: true } : { label: 'Part 2 · Backup & Restore', href: BACKUP_PATH },
  ],
})

export function resiliencyBlocks(accent: string, img: string) {
  const b = (t: string): Run => ({ t, b: 1 })
  const h2 = (t: string): Block => ({ type: 'heading', level: 2, runs: [b(t)] })
  const h3 = (t: string): Block => ({ type: 'heading', level: 3, runs: [b(t)] })
  const p = (...runs: (string | Run)[]): Block => ({
    type: 'text',
    runs: runs.map(r => (typeof r === 'string' ? { t: r } : r)),
  })
  const link = (t: string, a: string): Run => ({ t, a, u: 1 })
  const bullets = (...items: [string, string][]): Block => ({
    type: 'list',
    ordered: false,
    items: items.map(([lead, rest]) => ({ runs: [b(`${lead} `), { t: rest }] })),
  })
  const table = (caption: string, head: string[], rows: (string | Run[])[][]): Block => ({
    type: 'table',
    caption,
    head,
    rows: rows.map(row => row.map(cell => (typeof cell === 'string' ? [{ t: cell }] : cell))),
  })
  const section = (...blocks: Block[]): Block => ({ type: 'stack', gap: 24, blocks })
  const card = (title: string, body: string, width: number, stat?: string): { width: number; blocks: Block[] } => ({
    width,
    blocks: [
      ...(stat ? [{ type: 'heading', level: 3, align: 'center', runs: [{ t: stat, c: accent }] } as Block] : []),
      { type: 'heading', level: 5, align: 'center', runs: [b(title)] },
      { type: 'text', align: 'center', runs: [{ t: body }] },
    ],
  })
  const meta = (title: string, lead: string, rest: string, width: number): { width: number; blocks: Block[] } => ({
    width,
    blocks: [
      { type: 'heading', level: 4, runs: [b(title)] },
      { type: 'text', runs: [{ t: `${lead}\n` }, { t: rest, c: '#586678' }] },
    ],
  })
  const slide = (
    file: string,
    stepLabel: string,
    description: string,
    h = 1180,
    badgeTone: CarouselSlide['badgeTone'] = 'info',
  ): CarouselSlide => ({
    src: `${img}/${file}`,
    alt: description,
    w: 1800,
    h,
    badge: stepLabel,
    badgeTone,
    stepLabel,
    title: stepLabel,
    description,
  })
  const carousel = (title: string, slides: CarouselSlide[]): Block => ({
    type: 'carousel',
    layout: 'wide',
    hideCopy: true,
    title,
    slides,
  })

  const quote = (text: string, source: string, href: string): { width: number; blocks: Block[] } => ({
    width: 508,
    blocks: [
      {
        type: 'callout',
        blocks: [
          { type: 'text', size: 'md', runs: [{ t: text, i: 1 }] },
          { type: 'text', runs: [link(source, href)] },
        ],
      },
    ],
  })

  return { b, h2, h3, p, link, bullets, table, section, card, meta, slide, carousel, quote }
}
