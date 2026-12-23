/** Uniform Studio collection cards shown on `/studio`. */
export interface StudioCard {
  slug: string
  category: string
  title: string
  description: string
  meta: string
  /** Three curated preview artworks rendered in the exact same 1+2 bento stage */
  previews: [
    { src: string; alt: string },
    { src: string; alt: string },
    { src: string; alt: string },
  ]
}

export const studioCards: StudioCard[] = [
  {
    slug: 'data-viz',
    category: 'Data & Cartography',
    title: 'Information Design & Data Narratives',
    description: 'Visual essays, interactive charts, and schematic cartography turning dense datasets into stories.',
    meta: '4 Projects',
    previews: [
      { src: '/assets/img/822b3e5622.webp', alt: 'Newspapers are still thriving in India' },
      { src: '/assets/img/d08ac0a90c.webp', alt: 'Schematic Map of Chandigarh' },
      { src: '/assets/img/91923b95d4.webp', alt: 'What Am I Reading — Nightingale' },
    ],
  },
  {
    slug: 'branding',
    category: 'Identity & Systems',
    title: 'Branding & Iconography',
    description: 'Brand identities, bespoke icon languages, and modular logotypes crafted with geometric clarity.',
    meta: '4 Projects',
    previews: [
      { src: '/assets/img/7102735cf7.webp', alt: 'Dashavatar Iconography' },
      { src: '/assets/img/9bbb67b602.webp', alt: 'BrewToast Brand Identity' },
      { src: '/assets/img/f32558510c.webp', alt: 'bnomAd UI/UX and Branding' },
    ],
  },
  {
    slug: 'illustrations',
    category: 'Visual Storytelling',
    title: 'Illustrations',
    description: 'Character studies, editorial scenes, and narrative artwork exploring colour, rhythm, and form.',
    meta: '13 Artworks · Ongoing',
    previews: [
      { src: '/assets/img/02fd2f3b0d.webp', alt: 'Illustrated procession with an elephant' },
      { src: '/assets/img/01fea91f03.webp', alt: 'Character illustration' },
      { src: '/assets/img/6366762db3.webp', alt: 'Superhero team illustration' },
    ],
  },
]

export interface StudioProjectItem {
  title: string
  subtitle: string
  platform: string
  src: string
  alt: string
  href: string
}

export interface StudioArtItem {
  src: string
  alt: string
  /** Grid span on a 12-column desktop gallery */
  span: 12 | 8 | 6 | 4
  /** Optional aspect ratio override for clean row alignment */
  aspect?: string
}

export interface StudioGalleryConfig {
  slug: string
  eyebrow: string
  name: string
  description: string
  externalLink: { label: string; href: string }
  next: string
  mode: 'projects' | 'art'
  projects?: StudioProjectItem[]
  artworks?: StudioArtItem[]
}

export const studioGalleries: Record<string, StudioGalleryConfig> = {
  'data-viz': {
    slug: 'data-viz',
    eyebrow: 'Studio · Information Design',
    name: 'Information Design & Data Narratives',
    description:
      'Visual essays, interactive data stories, and schematic cartography exploring how structure and visual encoding turn raw information into understanding.',
    externalLink: { label: 'Read full process on Behance ↗', href: 'https://www.behance.net/abhilashku' },
    next: 'branding',
    mode: 'projects',
    projects: [
      {
        title: 'Newspapers Are Still Thriving in India',
        subtitle: 'Interactive visual narrative unpacking print readership growth, regional reach, and media habits.',
        platform: 'Adobe XD Interactive',
        src: '/assets/img/7feaa4508b.webp',
        alt: 'Newspapers are still thriving in India interactive data narrative',
        href: 'https://xd.adobe.com/view/f6c42984-2ebe-4103-b01a-eed788be181a-a397/screen/1e91865f-7aed-426a-a7e8-807d18e569b1?fullscreen',
      },
      {
        title: 'Schematic Map of Chandigarh',
        subtitle: 'A cartography study abstracting Le Corbusier’s iconic sector grid into a crisp transit-style schematic.',
        platform: 'Behance · Cartography',
        src: '/assets/img/d08ac0a90c.webp',
        alt: 'Schematic Map of Chandigarh cartography project',
        href: 'https://www.behance.net/gallery/124354731/Schematic-Map-of-Chandigarh-A-Cartography-Assignment',
      },
      {
        title: 'Interactive Data Exploration',
        subtitle: 'Exploratory prototype mapping multi-dimensional data relationships through visual hierarchy.',
        platform: 'Adobe XD Prototype',
        src: '/assets/img/c6bbca8bfb.webp',
        alt: 'Interactive data exploration prototype',
        href: 'https://xd.adobe.com/embed/1c3654f2-7df3-4335-89c3-2fe3acfa919c-4965/',
      },
      {
        title: 'What Am I Reading?',
        subtitle: 'Published personal data essay in Nightingale (Data Visualization Society) tracking reading patterns.',
        platform: 'Nightingale · Medium',
        src: '/assets/img/91923b95d4.webp',
        alt: 'What Am I Reading published in Nightingale',
        href: 'https://medium.com/nightingale/what-am-i-reading-1ccb4a08c74b',
      },
    ],
  },
  branding: {
    slug: 'branding',
    eyebrow: 'Studio · Identity & Systems',
    name: 'Branding & Iconography',
    description:
      'Visual identities, custom icon families, and geometric logotypes built to stay legible and memorable across print and digital surfaces.',
    externalLink: { label: 'Read full process on Behance ↗', href: 'https://www.behance.net/abhilashku' },
    next: 'illustrations',
    mode: 'projects',
    projects: [
      {
        title: 'BrewToast — Brand Identity Design',
        subtitle: 'Warm, tactile brand identity, packaging direction, and visual grammar for an artisanal café concept.',
        platform: 'Behance · Brand Identity',
        src: '/assets/img/9bbb67b602.webp',
        alt: 'BrewToast Brand Identity Design',
        href: 'https://www.behance.net/gallery/182753691/BrewToast-Brand-Identity-Design',
      },
      {
        title: 'bnomAd — UI/UX & Branding',
        subtitle: 'End-to-end brand identity and product experience designed for modern travellers and digital nomads.',
        platform: 'Behance · Product & Brand',
        src: '/assets/img/f32558510c.webp',
        alt: 'bnomAd UI/UX and Branding project',
        href: 'https://www.behance.net/gallery/110553613/bnomAd-UIUX-and-Branding-project',
      },
      {
        title: 'Dashavatar Iconography',
        subtitle: 'A cohesive geometric icon system reinterpreting the ten classical avatars with unified grid proportions.',
        platform: 'Behance · Icon System',
        src: '/assets/img/7102735cf7.webp',
        alt: 'Dashavatar Iconography set',
        href: 'https://www.behance.net/gallery/102330795/Dashavatar-Iconography',
      },
      {
        title: 'Logos & Marks Archive',
        subtitle: 'Selected logotypes, monograms, and symbolic marks crafted across personal and client briefs.',
        platform: 'Behance · Logofolio',
        src: '/assets/img/9f6479a05a.webp',
        alt: 'Collection of logos and marks',
        href: 'https://www.behance.net/gallery/102371915/Logos-Marks',
      },
    ],
  },
  illustrations: {
    slug: 'illustrations',
    eyebrow: 'Studio · Visual Storytelling',
    name: 'Illustrations',
    description:
      'A curated collection of recent illustrations in no particular order. Click any piece to inspect it full-size.',
    externalLink: { label: 'More artwork on Instagram ↗', href: 'https://www.instagram.com/cheese_is_the_answer/' },
    next: 'data-viz',
    mode: 'art',
    artworks: [
      { src: '/assets/img/b463742921.webp', alt: 'Panoramic illustration strip', span: 12 },
      { src: '/assets/img/02fd2f3b0d.webp', alt: 'Illustrated procession with an elephant', span: 8, aspect: '16 / 9' },
      { src: '/assets/img/858650e597.webp', alt: 'Square character artwork', span: 4, aspect: '8 / 9' },
      { src: '/assets/img/daceb0060c.webp', alt: 'Wide editorial illustration', span: 12 },
      { src: '/assets/img/d502ff9386.webp', alt: 'Illustrated scene', span: 4, aspect: '4 / 5' },
      { src: '/assets/img/4455bdab63.webp', alt: 'Narrative wide scene illustration', span: 8, aspect: '8 / 5' },
      { src: '/assets/img/e5a855c4be.webp', alt: 'Vertical poster illustration', span: 6, aspect: '4 / 5' },
      { src: '/assets/img/407d1f3749.webp', alt: 'Editorial illustration study', span: 6, aspect: '4 / 5' },
      { src: '/assets/img/41cb5c560c.webp', alt: 'Illustrated composition', span: 4, aspect: '1 / 1' },
      { src: '/assets/img/eb3378d32f.webp', alt: 'Square narrative illustration', span: 4, aspect: '1 / 1' },
      { src: '/assets/img/01fea91f03.webp', alt: 'Character portrait illustration', span: 4, aspect: '1 / 1' },
      { src: '/assets/img/fcccd13c64.webp', alt: 'Illustrated vignette I', span: 6, aspect: '1 / 1' },
      { src: '/assets/img/f41e78298c.webp', alt: 'Illustrated vignette II', span: 6, aspect: '1 / 1' },
      { src: '/assets/img/05baf72d6e.webp', alt: 'Illustrated vignette III', span: 6, aspect: '1 / 1' },
      { src: '/assets/img/6366762db3.webp', alt: 'Superhero team illustration', span: 6, aspect: '1 / 1' },
    ],
  },
}
