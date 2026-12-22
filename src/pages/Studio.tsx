import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Intro } from '../components/PortfolioLayout'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import { studioCards } from '../content/studio'
import './Studio.css'

export default function Studio() {
  useDocumentTitle('Studio')
  useReveal('studio')
  return (
    <>
      <Intro
        eyebrow="Visual Systems & Craft"
        headline={
          <>
            I turn ideas into <span className="portfolio__accent">visual systems</span> through illustration, identity,
            iconography, and information design.
          </>
        }
      >
        A collection of professional, academic, and self-initiated work exploring how visual language can make ideas
        clearer, more memorable, and more human.
      </Intro>
      <div className="studio-grid container">
        {studioCards.map((c, i) => (
          <Link
            key={c.slug}
            to={`/${c.slug}`}
            className="studio-card"
            style={{ '--reveal-delay': `${i * 80}ms` } as CSSProperties}
            data-reveal=""
          >
            <div className="studio-card__stage">
              <div className="studio-card__thumb studio-card__thumb--main">
                <img src={c.previews[0].src} alt={c.previews[0].alt} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
              </div>
              <div className="studio-card__thumb">
                <img src={c.previews[1].src} alt={c.previews[1].alt} loading="lazy" decoding="async" />
              </div>
              <div className="studio-card__thumb">
                <img src={c.previews[2].src} alt={c.previews[2].alt} loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="studio-card__body">
              <div className="studio-card__top-meta">
                <span className="studio-card__cat">{c.category}</span>
                <span className="studio-card__count">{c.meta}</span>
              </div>
              <h2 className="studio-card__title">{c.title}</h2>
              <p className="studio-card__desc">{c.description}</p>
              <span className="studio-card__link">
                <span>Explore collection</span>
                <span className="studio-card__arrow" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
