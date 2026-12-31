# Abhilash — UX Design Portfolio

A React + TypeScript (Vite) rebuild of the Figma Sites portfolio, responsive from 320px phones to wide desktops.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Work: intro and case-study cards |
| `/studio` | Studio: illustration, identity and information-design work |
| `/resume` | Resume (with PDF download) |
| `/about` | About Me: timelines, teams, skills, process |
| `/move-in-place-quick-version` | Case study (Quick Read): Designing for Zero-Touch Trust |
| `/move-in-place-2` | Case study (Full): Designing for Zero-Touch Trust |
| `/move-in-place` | Earlier full version of the same case study |
| `/flow-deployment` | Case study: From Powerful to Practical (Nutanix Flow) |
| `/accessible-move` | Case study: Safeguarding High-Stakes Migrations |
| `/prism-central-scale-out` | Case study (Resiliency, Part 1): Making Prism Central Enterprise-Ready |
| `/prism-central-backup-restore` | Case study (Resiliency, Part 2): Giving Prism Central a Way Back |
| `/illustrations`, `/data-viz`, `/branding` | Studio galleries |
| `/artwork`, `/resume-2`, `/about-me` | Redirects from the old Figma Sites URLs |
| anything else | 404 |

## Where things live

- `src/content/*.ts`: all case-study copy and media, as typed content blocks (`types.ts`).
  Edit text, swap images, or reorder sections here. No component changes needed.
- `src/content/projects.ts`: the cards on the Work grid and the registry of case studies and Studio galleries.
- `src/content/studio.ts`: the cards on the Studio page.
- `src/components/Blocks.tsx`: renders every block type (headings, rich text, lists, images, videos, Figma prototype embeds, icon tiles, call-outs, chips, buttons, collages, columns). Case-study images open full-size when tapped.
- `src/pages/`: route components. About and Resume content lives in `About.tsx` and `src/content/resume.ts`.
- `public/assets/`: images (converted to WebP) and screen recordings (re-encoded H.264 MP4) taken from the Figma site.

Interactive prototypes are embedded live from Figma (`embed.figma.com`), so they need the Figma file to stay shared.

## Deploying

The build is a static single-page app. `public/_redirects` (Netlify) and `vercel.json` (Vercel) already rewrite every route to `index.html` so deep links work. Other hosts need the same SPA fallback.
