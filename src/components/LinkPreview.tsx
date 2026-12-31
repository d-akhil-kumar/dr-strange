import type { CSSProperties, ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { externalPreviews } from '../content/linkPreviews'
import { projects } from '../content/projects'
import Collage from './Collage'
import { CARD_ACCENT_MAP, CARD_BG_MAP } from './cardColors'
import './LinkPreview.css'

const WIDTH = 264
/** Tallest the card gets, used to decide whether it fits above the link. */
const HEIGHT = 292
const GAP = 10
const EDGE = 12

function Popover({
  anchor,
  className = '',
  style,
  children,
}: {
  anchor: DOMRect
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const below = anchor.top < HEIGHT + GAP + EDGE
  const centre = anchor.left + anchor.width / 2
  const left = Math.max(EDGE, Math.min(centre - WIDTH / 2, document.documentElement.clientWidth - WIDTH - EDGE))

  return createPortal(
    <div
      className={`link-preview${below ? ' link-preview--below' : ''} ${className}`}
      style={{
        ...style,
        width: WIDTH,
        left,
        top: below ? anchor.bottom + GAP : undefined,
        bottom: below ? undefined : window.innerHeight - anchor.top + GAP,
      }}
      aria-hidden="true"
    >
      {children}
    </div>,
    document.body,
  )
}

/** A thumbnail of where a link goes: a small home card for case studies, a page screenshot for external links. */
export default function LinkPreview({ href, anchor }: { href: string; anchor: DOMRect }) {
  const external = externalPreviews[href]
  if (external) {
    return (
      <Popover anchor={anchor} className="link-preview--external">
        <img className="link-preview__shot" src={external.image} alt="" width={645} height={405} />
        <span className="link-preview__tag">{external.source} ↗</span>
        <span className="link-preview__title">{external.title}</span>
      </Popover>
    )
  }

  const card = projects.find(p => `/${p.slug}` === href)
  if (!card) return null

  const style = {
    '--card-bg': CARD_BG_MAP[card.bg.toLowerCase()] ?? card.bg,
    '--card-accent': CARD_ACCENT_MAP[card.accent.toLowerCase()] ?? card.accent,
  } as CSSProperties

  return (
    <Popover anchor={anchor} style={style}>
      <span className="link-preview__tag">{card.tag}</span>
      <span className="link-preview__title">
        {card.title.map(r => r.t).join('').replace(/\s*\n\s*/g, ' ')}
      </span>
      <Collage className="link-preview__art" items={card.art} w={card.w} h={card.h - card.titleHeight} />
    </Popover>
  )
}
