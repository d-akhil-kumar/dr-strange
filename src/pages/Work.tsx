import ProjectCard from '../components/ProjectCard'
import { HomeIntro } from '../components/PortfolioLayout'
import { projects } from '../content/projects'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'

export default function Work() {
  useDocumentTitle()
  useReveal('work')
  return (
    <>
      <HomeIntro />
      <div className="work-grid container">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} card={p} index={i} />
        ))}
      </div>
    </>
  )
}
