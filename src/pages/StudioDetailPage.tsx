import type { CSSProperties } from 'react'
import { useParams } from 'react-router-dom'
import PageNav from '../components/PageNav'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import { studioGalleries } from '../content/studio'
import NotFound from './NotFound'
import './StudioDetailPage.css'

export default function StudioDetailPage({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug ?? ''
  const gallery = studioGalleries[slug]
  useDocumentTitle(gallery?.name ?? 'Not found')
  useReveal(slug)

  if (!gallery) return <NotFound />
  const next = studioGalleries[gallery.next]
  const nav = {
    back: '/studio',
    backLabel: 'Studio',
    currentTitle: gallery.name,
    accent: '#15792e',
    next: next ? `/${next.slug}` : undefined,
    nextLabel: 'Next Studio Work',
    nextColor: '#15792e',
    nextTitle: next?.name,
  }

  return (
    <div className="studio-detail">
      <div className="studio-detail__aura" aria-hidden="true" />
      <PageNav {...nav} sticky />

      <main id="main" className="studio-detail__main container">
        <header className="studio-detail__hero">
          <span className="studio-detail__eyebrow">{gallery.eyebrow}</span>
          <h1 className="h h--1">{gallery.name}</h1>
          <p className="studio-detail__desc">{gallery.description}</p>
          <a
            href={gallery.externalLink.href}
            target="_blank"
            rel="noreferrer"
            className="studio-detail__ext"
          >
            {gallery.externalLink.label}
          </a>
        </header>

        {gallery.mode === 'projects' && gallery.projects && (
          <section className="studio-projects" aria-label={gallery.name}>
            {gallery.projects.map((p, idx) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="studio-project-card"
                style={{ '--reveal-delay': `${idx * 70}ms` } as CSSProperties}
                data-reveal=""
              >
                <div className="studio-project-card__media">
                  <img src={p.src} alt={p.alt} loading={idx < 2 ? 'eager' : 'lazy'} decoding="async" />
                </div>
                <div className="studio-project-card__body">
                  <span className="studio-project-card__platform">{p.platform}</span>
                  <h2 className="studio-project-card__title">{p.title}</h2>
                  <p className="studio-project-card__sub">{p.subtitle}</p>
                  <span className="studio-project-card__cta">
                    <span>Open project</span>
                    <span className="studio-project-card__arrow" aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            ))}
          </section>
        )}

        {gallery.mode === 'art' && gallery.artworks && (
          <section className="studio-art-grid" aria-label={gallery.name}>
            {gallery.artworks.map((art, idx) => (
              <figure
                key={art.src}
                className={`studio-art-tile studio-art-tile--s${art.span}`}
                style={
                  {
                    '--reveal-delay': `${(idx % 3) * 60}ms`,
                  } as CSSProperties
                }
                data-reveal=""
              >
                <div
                  className="studio-art-tile__frame"
                  style={art.aspect ? { aspectRatio: art.aspect } : undefined}
                >
                  <img
                    className="zoomable"
                    src={art.src}
                    alt={art.alt}
                    loading={idx < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  <span className="studio-art-tile__hint" aria-hidden="true">
                    Expand
                  </span>
                </div>
              </figure>
            ))}
          </section>
        )}
      </main>

      <PageNav {...nav} />
    </div>
  )
}
