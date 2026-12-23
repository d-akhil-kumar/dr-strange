import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import './PortfolioLayout.css'

const tabs = [
  { to: '/', label: 'Work', end: true },
  { to: '/studio', label: 'Studio' },
  { to: '/resume', label: 'Resume' },
  { to: '/about', label: 'About Me' },
]

/** Sticky glassmorphic top bar + sliding tab pill + footer shared by top-level pages. */
export default function PortfolioLayout() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useLayoutEffect(() => {
    const updatePill = () => {
      const nav = navRef.current
      if (!nav) return
      const active = nav.querySelector<HTMLElement>('.tabs__link.is-active')
      if (!active) return
      setPill({ left: active.offsetLeft, width: active.offsetWidth, ready: true })
    }
    updatePill()
    window.addEventListener('resize', updatePill)
    return () => window.removeEventListener('resize', updatePill)
  }, [pathname])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="portfolio">
      <div className="portfolio__ambient" aria-hidden="true" />
      <header className={`portfolio__header-wrap${scrolled ? ' is-scrolled' : ''}`}>
        <div className="portfolio__header">
          <Link to="/" className="portfolio__name">
            <img
              className="portfolio__mark"
              src="/assets/img/629a99c292.webp"
              alt=""
              width={30}
              height={30}
              aria-hidden="true"
            />
            <span>ABHILASH</span>
          </Link>
          <div className="portfolio__controls">
            <nav ref={navRef} className="tabs" aria-label="Portfolio sections">
              {pill.ready && (
                <span
                  className="tabs__pill"
                  aria-hidden="true"
                  style={{ transform: `translateX(${pill.left}px)`, width: `${pill.width}px` }}
                />
              )}
              {tabs.map(t => (
                <NavLink
                  key={t.to}
                  to={t.to}
                  end={t.end}
                  className={({ isActive }) => `tabs__link${isActive ? ' is-active' : ''}`}
                >
                  {t.label}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main" className="portfolio__main">
        <Outlet />
      </main>

      <footer className="portfolio__footer">
        <div className="portfolio__footer-inner container">
          <div className="portfolio__footer-brand">
            <span className="portfolio__footer-name">Abhilash Kumar</span>
            <span className="portfolio__footer-role">Lead UX Designer · Enterprise Cloud, Networking &amp; AI</span>
          </div>
          <div className="portfolio__footer-links">
            <a href="mailto:abhilashkumar24@gmail.com">Email</a>
            <a href="https://www.linkedin.com/in/abhilash-kumar-307292143/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://www.behance.net/abhilashku" target="_blank" rel="noreferrer">
              Behance ↗
            </a>
            <a href="https://www.instagram.com/cheese_is_the_answer/" target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <button type="button" className="portfolio__top-btn" onClick={scrollToTop} aria-label="Back to top">
              Top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}

/** Headline + supporting line used at the top of Work, Studio and Resume. */
export function Intro({
  eyebrow,
  headline,
  children,
}: {
  eyebrow?: string
  headline: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="portfolio__intro narrow" aria-label="Introduction">
      {eyebrow && (
        <span className="portfolio__eyebrow">
          <span className="portfolio__dot" aria-hidden="true" />
          {eyebrow}
        </span>
      )}
      <h1 className="portfolio__headline">{headline}</h1>
      <p className="portfolio__current">{children}</p>
    </section>
  )
}

export function HomeIntro() {
  return (
    <Intro
      eyebrow="Lead UX Designer @ Nutanix"
      headline={
        <>
          Hi I’m Abhilash! I untangle <span className="portfolio__accent">enterprise complexity</span> to give admins
          their weekends back.
        </>
      }
    >
      Currently leading UX design for Nutanix Flow Networking, Storage, Prism Central, and Move @{' '}
      <a href="https://www.nutanix.com/" target="_blank" rel="noreferrer">
        Nutanix ↗
      </a>
    </Intro>
  )
}
