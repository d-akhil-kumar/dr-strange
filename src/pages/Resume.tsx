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
          <h2 className="h h--3">UX Designer | Enterprise UX : Cloud : AI</h2>
          <ul className="resume-doc__contact">
            <li>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
            </li>
            <li>
              <a href={CONTACT.linkedin} target="_blank" rel="noreferrer" className="u">
                Linkedin
              </a>
            </li>
            <li>
              <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="u">
                Instagram
              </a>
            </li>
          </ul>
        </header>
        {body.map((b, i) => (
          <BlockView key={i} block={b} />
        ))}
      </article>
    </>
  )
}
