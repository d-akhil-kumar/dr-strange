import type { CSSProperties, ReactNode } from 'react'
import useDocumentTitle from '../components/useDocumentTitle'
import useReveal from '../components/useReveal'
import './About.css'

interface Milestone {
  /** position along the line, 0–100 */
  at: number
  side: 'above' | 'below'
  when: string
  where: string
  lead: ReactNode
  /** replaces the default "<b>when</b>, where" line */
  label?: ReactNode
  /** horizontal offset of the label relative to its dot, on wide screens */
  shift?: string
}

const life: Milestone[] = [
  { at: 0, side: 'below', when: '2015', where: 'Graduated', lead: <>with <b>bachelors</b> in <b>Computer Science Engineering</b></> },
  { at: 50.5, side: 'above', when: '2015-19', where: 'Hitachi Data System.', lead: <>Worked as a <b>Backend developer</b></> },
  { at: 100, side: 'below', when: '2021 - Present', where: 'Nutanix', lead: <>Working as a <b>UX Designer</b></> },
]

const design: Milestone[] = [
  { at: 0, side: 'below', when: '2019', where: 'NID, BLR', lead: <>Decided to pursue <b>Information Design</b></> },
  { at: 36.8, side: 'above', when: '2021', where: 'Nutanix', lead: <>Joined as a <b>UX Design Intern</b></> },
  { at: 65, side: 'below', when: '2022', where: 'Nutanix', lead: <>Joined as a <b>full time UX Designer-2</b></> },
  { at: 88.5, side: 'above', when: '2024', where: 'Nutanix', lead: <>Promoted to <b>UX Designer-3</b></> },
  {
    at: 100,
    side: 'below',
    when: 'Sept 2026 and Present',
    where: 'Nutanix',
    label: (
      <>
        <b>Sept 2026 and Present,</b>
        <br />
        Nutanix
      </>
    ),
    shift: '-13%',
    lead: (
      <>
        <b>Promoted</b> <span className="timeline__plain">to</span>
        <br />
        <b>UX Designer-4</b>
      </>
    ),
  },
]

const worked: { team: string; items: string[] }[] = [
  {
    team: '@ Nutanix Flow',
    items: ['Nutanix Flow Virtual Networking', 'Nutanix AI Infrastructure Enablement', 'Nutanix Flow Resiliency', 'Nutanix Flow Adoption'],
  },
  {
    team: '@ Nutanix AOS Storage',
    items: ['Storage Management Dashboard', 'Cluster Resiliency configuration and monitoring', 'Volume Groups and Storage Policies'],
  },
  {
    team: '@ Nutanix Move',
    items: [
      'Nutanix Files Migration (internship project)',
      'NSX to Nutanix FNS Security policy Migration',
      'Move-in-Place Cluster Conversion',
      'Nutanix Move Accessibility',
    ],
  },
  { team: '@ Prism Central', items: ['Backup and Restore', 'Prism Central DR', 'SMSP Application DR', 'Scale-out'] },
]

const skills = ['UX Design', 'UX Research', 'Visual Design', 'Interaction Design', 'Strategy', 'Leadership', 'AI Literate / AI Awareness']

const process = [
  { title: 'Discovery', body: 'I start with researching the what and asking lots of whys, at product, customer, strategic and experience levels' },
  { title: 'Success Metrics', body: 'I break down problem statements into conceivable milestones and define success metrics' },
  { title: 'Collaborations', body: 'I collaborate with cross functional stakeholders to define journey maps, user stories, personas and get them validated' },
  { title: 'Design Explorations', body: 'Exploring design solutions, presenting to all stakeholders, iterating, taking feedback and improving' },
  { title: 'Dev Handoff', body: 'Collaborating closely with devs to ensure development quality both visually and experientially' },
  { title: 'Future Enhancements', body: 'Obsessing over product usage in real world. Monitoring telemetry and discover new ideas for future roadmap' },
]

function Timeline({ items, label }: { items: Milestone[]; label: string }) {
  return (
    <ol className="timeline" aria-label={label}>
      {items.map(m => (
        <li
          key={m.when + m.where}
          className={`timeline__item timeline__item--${m.side}${m.at === 0 ? ' is-first' : ''}${m.at === 100 ? ' is-last' : ''}`}
          style={{ '--at': `${m.at}%`, ...(m.shift ? { '--shift': m.shift } : {}) } as CSSProperties}
        >
          <span className="timeline__dot" aria-hidden="true" />
          <span className="timeline__label">
            <span className="timeline__when">
              {m.label ?? (
                <>
                  <b>{m.when}</b>, {m.where}
                </>
              )}
            </span>
            <span className="timeline__lead">{m.lead}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function SectionHead({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <h2 className="about__head">
      <img className="about__memoji" src={icon} alt="" width={58} height={58} loading="lazy" />
      <span>{children}</span>
    </h2>
  )
}

export default function About() {
  useDocumentTitle('About Me')
  useReveal('about')
  return (
    <div className="about-page container">
      <section className="about__hello">
        <img
          className="about__hero-memoji"
          src="/assets/img/7cb140b633.webp"
          alt="Abhilash's memoji waving hello"
          width={116}
          height={116}
        />
        <h1 className="h h--1">Hi I’m Abhilash!</h1>
        <Timeline items={life} label="Career so far" />
        <p className="about__summary">
          Overall I have a professional experience of <b>~7 years</b>, and design experience of <b>~5 years</b>.
        </p>
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/07a79fefe1.webp">My Design journey so far...</SectionHead>
        <Timeline items={design} label="Design journey" />
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/dfca3311e9.webp">Over at Nutanix, I have worked in...</SectionHead>
        <div className="about__teams">
          {worked.map(w => (
            <div key={w.team} className="about__team">
              <h3>{w.team}</h3>
              <ul>
                {w.items.map(i => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/3a4d3f37aa.webp">Apart from this...</SectionHead>
        <div className="about__card-narrow">
          <h3>@ Nutanix I have...</h3>
          <ul className="about__bullets">
            <li>
              <b>Mentored</b> Interns and Junior designers
            </li>
            <li>
              Conducted <b>Nutanix 101 Sessions</b> for new hires
            </li>
            <li>
              Created my own version of{' '}
              <span className="about__tip" tabIndex={0} aria-describedby="nutanix-bible-tip">
                <b className="about__tip-trigger">Nutanix Bible</b>
                <span id="nutanix-bible-tip" role="tooltip" className="about__popover">
                  <span className="about__popover-eyebrow">What is the Nutanix Bible?</span>
                  <span className="about__popover-text">
                    The definitive technical reference to Nutanix’s cloud architecture (AOS, AHV, Prism &amp; Flow). I
                    distilled it into a crisp, visual guide so UX peers could ramp up fast on complex infrastructure.
                  </span>
                </span>
              </span>
            </li>
            <li>
              Participated in <b>hiring</b> and <b>led design sprints</b>
            </li>
            <li>
              Collaborated with other designers to make an animated{' '}
              <a
                href="https://www.youtube.com/watch?v=GonTMHsqplQ&t=14s"
                target="_blank"
                rel="noreferrer"
                className="about__video-link"
              >
                <span>Nutanix Experience Vision Video</span>
                <span className="about__video-icon" aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/3e84a20e95.webp">Skills Showcased</SectionHead>
        <ul className="about__skills">
          {skills.map(s => (
            <li key={s} className="about__skill-pill">
              <span className="about__dot" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/f8c3609d61.webp">Career highlights along the way...</SectionHead>
        <div className="about__card-wide">
          <ul className="about__bullets">
            <li>
              <b>Won</b> Nutanix Hackathon <b>thrice</b> (<i>once as an intern, first intern to do so</i>)
            </li>
            <li>
              Recognised for <b>technical</b> and <b>design expertise</b> to <b>lead projects</b> end to end
            </li>
            <li>
              Over <b>50 plus excellence awards</b> across leadership, ownership, customer delight
            </li>
          </ul>
        </div>
      </section>

      <hr className="divider" />

      <section className="about__section" data-reveal="">
        <SectionHead icon="/assets/img/629a99c292.webp">Process I follow</SectionHead>
        <ol className="about__process">
          {process.map((p, idx) => (
            <li key={p.title} className="about__process-card">
              <span className="about__process-num">{String(idx + 1).padStart(2, '0')}</span>
              <b>{p.title}</b>
              <span>{p.body}</span>
            </li>
          ))}
        </ol>
        <p className="about__closing">...Above all, being flexible and adapting along the way</p>
      </section>
    </div>
  )
}
