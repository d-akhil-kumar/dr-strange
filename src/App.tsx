import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import PortfolioLayout from './components/PortfolioLayout'
import Work from './pages/Work'
import Studio from './pages/Studio'
import Resume from './pages/Resume'
import About from './pages/About'
import CaseStudyPage from './pages/CaseStudyPage'
import StudioDetailPage from './pages/StudioDetailPage'
import NotFound from './pages/NotFound'
import Lightbox from './components/Lightbox'
import { caseStudies, studioPages } from './content/projects'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <Lightbox />
      <div key={location.pathname} className="route-transition">
        <Routes location={location}>
          <Route element={<PortfolioLayout />}>
            <Route index element={<Work />} />
            <Route path="studio" element={<Studio />} />
            <Route path="resume" element={<Resume />} />
            <Route path="about" element={<About />} />
          </Route>

          {Object.keys(caseStudies).map(slug => (
            <Route key={slug} path={slug} element={<CaseStudyPage slug={slug} />} />
          ))}
          {Object.keys(studioPages).map(slug => (
            <Route key={slug} path={slug} element={<StudioDetailPage slug={slug} />} />
          ))}

          {/* keep the original Figma Sites URLs working */}
          <Route path="artwork" element={<Navigate to="/studio" replace />} />
          <Route path="resume-2" element={<Navigate to="/resume" replace />} />
          <Route path="about-me" element={<Navigate to="/about" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  )
}
