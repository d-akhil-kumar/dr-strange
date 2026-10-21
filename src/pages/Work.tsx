import ProjectCard from '../components/ProjectCard'
import { HomeIntro } from '../components/PortfolioLayout'
import { projects } from '../content/projects'
import useDocumentTitle from '../components/useDocumentTitle'

export default function Work() {
  useDocumentTitle()
  return (
    <>
      <HomeIntro />
      <div className="work-grid container">
        {projects.map(p => (
          <ProjectCard key={p.slug} card={p} />
        ))}
      </div>
    </>
  )
}
