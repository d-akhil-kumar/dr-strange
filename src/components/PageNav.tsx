import { Link } from 'react-router-dom'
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
  next?: string
  nextLabel: string
  nextColor: string
  nextTitle?: string
  /** sticky header variant vs. the end-of-page variant */
  sticky?: boolean
}

/** "Go Back" / "Next …" pair used at the top (sticky) and bottom of detail pages. */
export default function PageNav({ back, next, nextLabel, nextColor, nextTitle, sticky }: Props) {
  return (
    <nav className={`page-nav${sticky ? ' page-nav--sticky' : ''}`} aria-label={sticky ? 'Page navigation' : 'More work'}>
      <div className="page-nav__inner">
        <Link to={back} className="page-nav__link">
          <Chevron dir="left" />
          Go Back
        </Link>
        {next && (
          <Link to={next} className="page-nav__link" style={{ color: nextColor }} title={nextTitle}>
            {nextLabel}
            <Chevron dir="right" />
          </Link>
        )}
      </div>
    </nav>
  )
}
