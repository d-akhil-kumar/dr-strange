import type { CSSProperties, MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import type { ProjectCard as Card } from '../content/projects'
import Collage from './Collage'
import RichText from './RichText'
import './ProjectCard.css'

const CARD_BG_MAP: Record<string, string> = {
  '#a0d5b1': 'var(--card-green-bg)',
  '#ffde85': 'var(--card-yellow-bg)',
  '#b8d8ff': 'var(--card-blue-bg)',
  '#faabab': 'var(--card-pink-bg)',
}
const CARD_ACCENT_MAP: Record<string, string> = {
  '#0e4e25': 'var(--card-green-accent)',
  '#8a5a00': 'var(--card-yellow-accent)',
  '#1856ad': 'var(--card-blue-accent)',
  '#bb213b': 'var(--card-pink-accent)',
}

export default function ProjectCard({ card, index = 0 }: { card: Card; index?: number }) {
  const handleMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`)
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  const style = {
    '--card-bg': CARD_BG_MAP[card.bg.toLowerCase()] ?? card.bg,
    '--card-accent': CARD_ACCENT_MAP[card.accent.toLowerCase()] ?? card.accent,
    '--pad': `${card.pad}px`,
    '--title-h': `${card.titleHeight}px`,
    '--reveal-delay': `${index * 90}ms`,
  } as CSSProperties

  return (
    <Link
      to={`/${card.slug}`}
      className={`project-card${card.wide ? ' project-card--wide' : ''}`}
      style={style}
      onMouseMove={handleMove}
      data-reveal=""
    >
      <span className="project-card__spotlight" aria-hidden="true" />
      <div className="project-card__head">
        <div className="project-card__meta">
          <span className="project-card__tag">{card.tag}</span>
          <span className="project-card__metric">{card.metric}</span>
        </div>
        <h2 className="project-card__title">
          <RichText runs={card.title} />
        </h2>
      </div>
      <Collage className="project-card__art" items={card.art} w={card.w} h={card.h - card.titleHeight} />
      <span className="project-card__cta" aria-hidden="true">
        Read case study <span className="project-card__arrow">→</span>
      </span>
      <span className="visually-hidden">Read case study</span>
    </Link>
  )
}
