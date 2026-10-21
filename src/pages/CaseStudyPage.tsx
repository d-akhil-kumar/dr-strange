import { useParams } from 'react-router-dom'
import Blocks from '../components/Blocks'
import PageNav from '../components/PageNav'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import { caseStudies } from '../content/projects'
import NotFound from './NotFound'
import './CaseStudyPage.css'

// "Next Case Study" takes the colour of the study it leads to (as on the Figma site)
const NEXT_COLOR: Record<string, string> = {
  'flow-deployment': '#ffaa00',
  'accessible-move': '#d26c6c',
  'move-in-place': '#15792e',
}

export default function CaseStudyPage({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug ?? ''
  const study = caseStudies[slug]
  useDocumentTitle(study?.name ?? 'Not found')
  useReveal(slug)

  if (!study) return <NotFound />
  const next = caseStudies[study.next]
  const nav = {
    back: '/',
    next: next ? `/${next.slug}` : undefined,
    nextLabel: 'Next Case Study',
    nextColor: NEXT_COLOR[study.next] ?? next?.accent ?? 'var(--next-link)',
    nextTitle: next?.name,
  }

  return (
    <div className="case">
      <PageNav {...nav} sticky />
      <main id="main" className="case__main container">
        <article>
          <Blocks blocks={study.blocks} />
        </article>
      </main>
      <PageNav {...nav} />
    </div>
  )
}
