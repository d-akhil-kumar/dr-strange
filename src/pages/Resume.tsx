import { BlockView } from '../components/Blocks'
import { HomeIntro } from '../components/PortfolioLayout'
import useDocumentTitle from '../components/useDocumentTitle'
import resume from '../content/resume'
import './Resume.css'

const CONTACT = {
  email: 'abhilashkumar24@gmail.com',
  phone: '+91 7837042682',
  linkedin: 'https://www.linkedin.com/in/abhilash-kumar-307292143/',
  instagram: 'https://www.instagram.com/cheese_is_the_answer/',
  behance: 'https://www.behance.net/abhilashku',
}

// the generated body starts with the title/contact header, which is rebuilt here with real links
const body = resume.type === 'stack' ? resume.blocks.slice(1) : [resume]

export default function Resume() {
  useDocumentTitle('Resume')
  return (
    <>
      <HomeIntro />
      <article className="resume-doc">
        <header className="resume-doc__head">
          <div className="resume-doc__title-row">
            <div>
              <span className="resume-doc__eyebrow">Curriculum Vitae</span>
              <h2 className="h h--2">UX Designer | Enterprise UX · Cloud · AI</h2>
            </div>
            <button type="button" className="resume-doc__print" onClick={() => window.print()}>
              Print / Save PDF ↗
            </button>
          </div>
          <ul className="resume-doc__contact">
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer">
                Instagram ↗
              </a>
            </li>
            <li>
              <a href={CONTACT.behance} target="_blank" rel="noreferrer">
                Behance ↗
              </a>
            </li>
          </ul>
        </header>
        <div className="resume-doc__body">
          {body.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </div>
      </article>
    </>
  )
}
