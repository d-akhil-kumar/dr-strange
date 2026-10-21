import { useParams } from 'react-router-dom'
import Blocks from '../components/Blocks'
import PageNav from '../components/PageNav'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import { studioPages } from '../content/projects'
import NotFound from './NotFound'
import './StudioDetailPage.css'

export default function StudioDetailPage({ slug: fixed }: { slug?: string }) {
  const params = useParams()
  const slug = fixed ?? params.slug ?? ''
  const page = studioPages[slug]
  useDocumentTitle(page?.name ?? 'Not found')
  useReveal(slug)

  if (!page) return <NotFound />
  const next = studioPages[page.next]
  const nav = {
    back: '/studio',
    next: next ? `/${next.slug}` : undefined,
    nextLabel: 'Next Studio Work',
    nextColor: '#15792e',
    nextTitle: next?.name,
  }

  return (
    <div className="studio-detail">
      <PageNav {...nav} sticky />
      <main id="main" className="studio-detail__main">
        <h1 className="visually-hidden">{page.name}</h1>
        <Blocks blocks={page.blocks} />
      </main>
      <PageNav {...nav} />
    </div>
  )
}
