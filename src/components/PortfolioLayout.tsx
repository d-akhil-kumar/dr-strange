import { NavLink, Outlet, Link } from 'react-router-dom'
import './PortfolioLayout.css'

const tabs = [
  { to: '/', label: 'Work', end: true },
  { to: '/studio', label: 'Studio' },
  { to: '/resume', label: 'Resume' },
  { to: '/about', label: 'About Me' },
]

/** Name and tab bar shared by the four top-level pages. */
export default function PortfolioLayout() {
  return (
    <div className="portfolio">
      <header className="portfolio__header">
        <Link to="/" className="portfolio__name">
          ABHILASH
        </Link>
        <nav className="tabs" aria-label="Portfolio sections">
          {tabs.map(t => (
            <NavLink key={t.to} to={t.to} end={t.end} className={({ isActive }) => `tabs__link${isActive ? ' is-active' : ''}`}>
              {t.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" className="portfolio__main">
        <Outlet />
      </main>
    </div>
  )
}

/** Headline + supporting line used at the top of Work, Studio and Resume. */
export function Intro({ headline, children }: { headline: string; children: React.ReactNode }) {
  return (
    <section className="portfolio__intro narrow" aria-label="Introduction">
      <h1 className="portfolio__headline">{headline}</h1>
      <p className="portfolio__current">{children}</p>
    </section>
  )
}

export function HomeIntro() {
  return (
    <Intro headline="Hi I’m Abhilash! I untangle enterprise complexity to give admins their weekends back.">
      Currently leading UX design for Nutanix Flow Networking, Storage, Prism Central,{' '}
      <br />
      and Move @{' '}
      <a href="https://www.nutanix.com/" target="_blank" rel="noreferrer">
        Nutanix
      </a>
    </Intro>
  )
}
