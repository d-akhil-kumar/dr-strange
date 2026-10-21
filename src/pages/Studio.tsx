import { Link } from 'react-router-dom'
import Collage from '../components/Collage'
import { Intro } from '../components/PortfolioLayout'
import useDocumentTitle from '../components/useDocumentTitle'
import { studioCards } from '../content/studio'
import './Studio.css'

export default function Studio() {
  useDocumentTitle('Studio')
  return (
    <>
      <Intro headline="I turn ideas into visual systems through illustration, identity, iconography, and information design.">
        A collection of professional, academic, and self-initiated work exploring how visual language can make ideas
        clearer, more memorable, and more human.
      </Intro>
      <div className="studio-grid container">
        {studioCards.map(c => (
          <Link
            key={c.slug}
            to={`/${c.slug}`}
            className={`studio-card${c.w < 500 ? ' studio-card--small' : ''}`}
          >
            <Collage className="studio-card__art" items={c.art} w={c.w} h={c.h} />
            <span className="studio-card__text">
              <span className="studio-card__title">{c.title}</span>
              <span className="studio-card__meta">{c.meta}</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  )
}
