import type { CSSProperties } from 'react'
import type { StickyNote } from '../content/types'
import './StickyBoard.css'

export default function StickyBoard({
  eyebrow,
  tone = 'lavender',
  items,
}: {
  eyebrow: string
  tone?: 'lavender' | 'yellow' | 'mint'
  items: StickyNote[]
}) {
  const cols = Math.min(items.length, 6)
  return (
    <section
      className={`sticky-board sticky-board--${tone}`}
      style={{ '--sticky-cols': cols } as CSSProperties}
      aria-label={eyebrow}
    >
      <p className="sticky-board__eyebrow">{eyebrow}</p>
      <div className="sticky-board__grid">
        {items.map((note, idx) => (
          <article key={idx} className={`sticky-note sticky-note--${(idx % 6) + 1}`}>
            {note.title && <h4 className="sticky-note__title">{note.title}</h4>}
            {note.body && <p className="sticky-note__body">{note.body}</p>}
            {note.bullets && note.bullets.length > 0 && (
              <ul className="sticky-note__list">
                {note.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
