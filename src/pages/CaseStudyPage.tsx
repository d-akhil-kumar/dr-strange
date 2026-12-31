import { useEffect, useState, type CSSProperties } from 'react'
import { useParams } from 'react-router-dom'
import Blocks from '../components/Blocks'
import PageNav from '../components/PageNav'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import { caseStudies } from '../content/projects'
import NotFound from './NotFound'
import './CaseStudyPage.css'

const NEXT_COLOR: Record<string, string> = {
  'flow-deployment': '#c78200',
  'cluster-fault-tolerance': '#1856ad',
  'accessible-move': '#d23b56',
  'prism-central-scale-out': '#7c56d9',
  'prism-central-backup-restore': '#0f766e',
  'move-in-place': '#15792e',
  'move-in-place-quick-version': '#15792e',
  'move-in-place-2': '#15792e',
}

interface TocItem {
  id: string
  label: string
}

export default function CaseStudyPage({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug ?? ''
  const study = caseStudies[slug]

  useDocumentTitle(study?.name ?? 'Not found')
  useReveal(slug)

  const [toc, setToc] = useState<TocItem[]>([])
  const [activeId, setActiveId] = useState<string>('')
  const [tocOpen, setTocOpen] = useState(false)
  const [showFloating, setShowFloating] = useState(false)

  useEffect(() => {
    setTocOpen(false)
    const headings = Array.from(document.querySelectorAll<HTMLElement>('.case__main article h2'))
    const items: TocItem[] = headings.map((h, i) => {
      const id = `section-${i + 1}`
      h.id = id
      return { id, label: h.textContent?.trim() ?? `Section ${i + 1}` }
    })
    setToc(items)
    setActiveId(items[0]?.id ?? '')
    if (!headings.length || !('IntersectionObserver' in window)) return

    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setActiveId(e.target.id)
          }
        }
      },
      { rootMargin: '-18% 0px -68% 0px', threshold: 0 },
    )
    headings.forEach(h => io.observe(h))
    return () => io.disconnect()
  }, [slug])

  useEffect(() => {
    const onScroll = () => setShowFloating(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!study) return <NotFound />

  const nextSlug = study.next === 'move-in-place' ? 'move-in-place-quick-version' : study.next
  const next = caseStudies[nextSlug]
  const nav = {
    back: '/',
    backLabel: 'Work',
    currentTitle: study.name,
    accent: study.accent,
    next: next ? `/${next.slug}` : undefined,
    nextLabel: 'Next Case Study',
    nextColor: NEXT_COLOR[nextSlug] ?? next?.accent ?? 'var(--next-link)',
    nextTitle: next?.name,
  }

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setTocOpen(false)
    }
  }

  return (
    <div className="case" style={{ '--case-accent': study.accent } as CSSProperties}>
      <div className="case__aura" aria-hidden="true" />
      <PageNav {...nav} sticky />
      <main id="main" className="case__main container">
        <article key={slug}>
          <Blocks blocks={study.blocks} />
        </article>
      </main>
      <PageNav {...nav} />

      {toc.length > 2 && (
        <div className={`case-fab${showFloating ? ' is-visible' : ''}`}>
          {tocOpen && (
            <nav className="case-toc" aria-label="Case study sections">
              <div className="case-toc__head">
                <span>Jump to section</span>
                <button type="button" onClick={() => setTocOpen(false)} aria-label="Close sections">
                  ×
                </button>
              </div>
              <ol className="case-toc__list">
                {toc.map((item, i) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={`case-toc__item${activeId === item.id ? ' is-active' : ''}`}
                      onClick={() => jumpTo(item.id)}
                    >
                      <span className="case-toc__num">{String(i + 1).padStart(2, '0')}</span>
                      <span className="case-toc__label">{item.label}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <div className="case-fab__row">
            <button
              type="button"
              className={`case-fab__btn${tocOpen ? ' is-open' : ''}`}
              onClick={() => setTocOpen(o => !o)}
              aria-expanded={tocOpen}
            >
              <span className="case-fab__icon" aria-hidden="true">☰</span>
              <span>Contents</span>
            </button>
            <button
              type="button"
              className="case-fab__btn case-fab__btn--icon"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              title="Back to top"
            >
              ↑
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
