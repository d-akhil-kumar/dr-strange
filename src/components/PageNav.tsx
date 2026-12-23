import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import './PageNav.css'

const Chevron = ({ dir }: { dir: 'left' | 'right' }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
    <path
      d={dir === 'left' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

interface Props {
  back: string
  backLabel?: string
  currentTitle?: string
  accent?: string
  next?: string
  nextLabel: string
  nextColor: string
  nextTitle?: string
  /** sticky header variant vs. the end-of-page banner variant */
  sticky?: boolean
}

/**
 * Sticky glassmorphic detail-page header with scroll reading-progress bar,
 * and an elevated "Next" card variant at the bottom of the page.
 */
export default function PageNav({
  back,
  backLabel = 'All Work',
  currentTitle,
  accent,
  next,
  nextLabel,
  nextColor,
  nextTitle,
  sticky,
}: Props) {
  const [progress, setProgress] = useState(0)
  const [showTitle, setShowTitle] = useState(false)

  useEffect(() => {
    if (!sticky) return
    let raf = 0
    const update = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
      setProgress(ratio)
      setShowTitle(scrollTop > 180)
      raf = 0
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [sticky])

  if (!sticky) {
    return (
      <nav className="page-nav page-nav--bottom" aria-label="More work">
        <div className="page-nav__bottom-inner container">
          <Link to={back} className="page-nav__back-pill">
            <Chevron dir="left" />
            <span>Back to {backLabel}</span>
          </Link>
          {next && (
            <Link
              to={next}
              className="page-nav__next-card"
              style={{ '--next-accent': nextColor } as React.CSSProperties}
            >
              <span className="page-nav__next-eyebrow">{nextLabel}</span>
              <span className="page-nav__next-row">
                <span className="page-nav__next-title">{nextTitle ?? nextLabel}</span>
                <span className="page-nav__next-arrow" aria-hidden="true">
                  →
                </span>
              </span>
            </Link>
          )}
        </div>
      </nav>
    )
  }

  return (
    <nav className={`page-nav page-nav--sticky${showTitle ? ' is-scrolled' : ''}`} aria-label="Page navigation">
      <div className="page-nav__inner">
        <Link to={back} className="page-nav__link page-nav__link--back">
          <Chevron dir="left" />
          <span>Go Back</span>
        </Link>

        {currentTitle && (
          <span className={`page-nav__current${showTitle ? ' is-visible' : ''}`} aria-hidden={!showTitle}>
            {currentTitle}
          </span>
        )}

        <div className="page-nav__right">
          {next && (
            <Link
              to={next}
              className="page-nav__link page-nav__link--next"
              style={{ '--next-color': nextColor } as React.CSSProperties}
              title={nextTitle}
            >
              <span>{nextLabel}</span>
              <Chevron dir="right" />
            </Link>
          )}
          <ThemeToggle compact />
        </div>
      </div>
      <div className="page-nav__progress-track" aria-hidden="true">
        <div
          className="page-nav__progress-bar"
          style={{
            transform: `scaleX(${progress})`,
            background: accent ?? nextColor,
          }}
        />
      </div>
    </nav>
  )
}
