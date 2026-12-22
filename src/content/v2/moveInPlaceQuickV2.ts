import type { CaseStudy } from '../types'

const study: CaseStudy = {
  slug: 'move-in-place-quick-version',
  name: 'Move-in-Place (Quick Read)',
  accent: '#15792e',
  next: 'flow-deployment',
  title: [
    { t: 'Designing for ', b: 1 },
    { t: 'Zero-Touch Trust', b: 1, c: '#15792e' },
    { t: ': Converting Live Infrastructure ', b: 1 },
    { t: 'Without the Panic', b: 1, c: '#15792e' },
  ],
  blocks: [
    {
      type: 'stack',
      gap: 20,
      blocks: [
        {
          type: 'heading',
          level: 1,
          align: 'center',
          runs: [
            { t: 'Designing for ', b: 1 },
            { t: 'Zero-Touch Trust', b: 1, c: '#15792e' },
            { t: ': Converting Live Infrastructure ', b: 1 },
            { t: 'Without the Panic', b: 1, c: '#15792e' },
          ],
        },
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'After Broadcom acquired VMware, thousands of Nutanix customers wanted off ESXi, yet wouldn’t risk production to switch. I led the UX strategy and end-to-end design of ',
            },
            { t: 'Move-in-Place', b: 1 },
            { t: ': a ' },
            { t: 'staged, observable, reversible conversion', b: 1, c: '#15792e' },
            { t: ' workflow running on the hardware customers already owned.' },
          ],
        },
        {
          type: 'toggle',
          items: [
            { label: 'Quick Read', active: true },
            { label: 'Full Case Study', href: '/move-in-place-2' },
          ],
        },
      ],
    },
    {
      type: 'stack',
      gap: 28,
      blocks: [
        { type: 'image', src: '/assets/img/e693189418.webp', alt: 'Move-in-Place cluster conversion UI overview', w: 1036, h: 559 },
        {
          type: 'columns',
          variant: 'meta',
          gap: 36,
          cols: [
            {
              width: 310,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Role & Timeline', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: 'Lead UX Designer (Strategy, IA, Interaction, Systems)\n' },
                    { t: '~12 months · Discovery → Early Access → GA', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 320,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Partnered With', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: 'Principal PM, UX Research, Visual Design\n' },
                    { t: 'Engineering Director & Backend Lead', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 334,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Scope', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: 'Nutanix Move Platform IA Overhaul\n' },
                    { t: 'End-to-End In-Place Cluster Conversion', c: '#586678' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 28,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: 'Impact at a Glance', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 24,
          cols: [
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/7621d19dfd.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '250+ Live EA Conversions', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Validated our Trust Architecture on real production clusters during Early Access, overcoming the "point of no return" barrier.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/d3441e5cc5.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '+17% Move Installations', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Housing conversion inside Nutanix Move turned a one-time utility into a primary acquisition driver for the migration platform.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/9898ef464a.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '+12% Secondary Migrations', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Overhauling Move’s IA into a category-first directory organically lifted adoption of previously overlooked Files & Security migrations.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/3e9d1aa7f4.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Enterprise Deal & .NEXT Keynote', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Blast-radius staging and surgical rollback directly helped close a major enterprise deal and earned a flagship reveal in the CEO’s .NEXT keynote.',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        {
          type: 'heading',
          level: 2,
          runs: [
            { t: 'The Challenge: The technology worked. ', b: 1 },
            { t: 'Trust didn’t.', b: 1, c: '#15792e' },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'Nutanix already shipped a one-click ESXi-to-AHV converter inside Prism Element. ' },
            { t: 'Almost nobody used it.', b: 1 },
            { t: ' Instead, enterprise admins were trapped between two painful alternatives because the legacy GUI felt like a black box that couldn’t answer four existential questions:' },
          ],
        },
        {
          type: 'chips',
          items: [
            { runs: [{ t: 'Is my cluster actually eligible?', i: 1 }], bg: '#ffe3e3', color: '#d02550' },
            { runs: [{ t: 'What gets touched first?', i: 1 }], bg: '#ffe3e3', color: '#d02550' },
            { runs: [{ t: 'What if a step fails at 2 AM?', i: 1 }], bg: '#ffe3e3', color: '#d02550' },
            { runs: [{ t: 'Can I get back safely?', i: 1 }], bg: '#ffe3e3', color: '#d02550' },
          ],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 24,
          cols: [
            {
              width: 500,
              blocks: [
                { type: 'image', src: '/assets/img/0290388fb9.webp', alt: 'Swing gear duplicate hardware approach', w: 503, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Option 1 · Buy "Swing Gear" (Duplicate Hardware)', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Safe, but doubles capital cost for a one-time hypervisor swap. For most enterprise IT budgets, this is an immediate non-starter.',
                    },
                  ],
                },
              ],
            },
            {
              width: 500,
              blocks: [
                { type: 'image', src: '/assets/img/f5bd8b25b4.webp', alt: 'Manual CLI surgery approach', w: 503, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Option 2 · Manual CLI Surgery', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Free, but nerve-wracking. Admins evacuated and re-imaged nodes by hand with scripts, with zero guardrails and no reliable "Undo."',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/9d8309ee1e.webp', size: 72 },
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Core Reframe: ', b: 1, c: '#15792e' },
                {
                  t: 'This wasn’t an ease-of-use problem. It was a psychological safety problem. Admins didn’t want fewer clicks; they wanted proof, control, and an escape hatch.',
                },
              ],
            },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: 'Three Decisions That Made It Work', b: 1 }] },
        {
          type: 'heading',
          level: 3,
          runs: [
            { t: 'DECISION 01 · STRATEGY: ', b: 1, c: '#15792e' },
            { t: 'House Conversion in Nutanix Move, Not Prism Central', b: 1 },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            {
              runs: [
                { t: 'The Tension: ', b: 1 },
                { t: 'Engineering favored building conversion inside Prism Central/Element because it sat closer to the cluster and was cheaper to ship.' },
              ],
            },
            {
              runs: [
                { t: 'My Call: ', b: 1 },
                {
                  t: 'Made the evidence-backed case to the Engineering Director to house it inside Nutanix Move. Prism is a daily operations console; embedding a one-time conversion utility creates permanent UI debt, whereas admins already associated Move with exiting VMware.',
                },
              ],
            },
            {
              runs: [
                { t: 'The Trade-off: ', b: 1 },
                { t: 'Required new API bridges between Move and the cluster, plus a full IA overhaul evolving Move from a single-purpose tool into a multi-service platform.' },
              ],
            },
            {
              runs: [
                { t: 'The Payoff: ', b: 1 },
                { t: 'Prism stayed clean, Move installs grew ' },
                { t: '+17%', b: 1 },
                { t: ', and the category-first directory home screen lifted secondary migrations (Files & Security Policies) by ' },
                { t: '+12%', b: 1 },
                { t: '.' },
              ],
            },
          ],
        },
        { type: 'image', src: '/assets/img/b590b66e4b.webp', alt: 'Before and after Nutanix Move information architecture', w: 1010, h: 518 },
        { type: 'image', src: '/assets/img/5bc843e892.webp', alt: 'Category-first directory home screen in Nutanix Move', w: 1010, h: 683 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        {
          type: 'heading',
          level: 3,
          runs: [
            { t: 'DECISION 02 · TRUST ARCHITECTURE: ', b: 1, c: '#15792e' },
            { t: 'Convert in Stages, Always With an Undo Button', b: 1 },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            {
              runs: [
                { t: 'Blast-Radius Batching: ', b: 1 },
                { t: 'Replaced all-or-nothing conversion with a Visual Staging Builder supporting optional auto-pauses between waves (Dev → Staging → Production).' },
              ],
            },
            {
              runs: [
                { t: 'Review, Don’t Build From Scratch: ', b: 1 },
                { t: 'At 1,000-VM scale, the system analyzes dependencies and proposes a safe default order, turning high-stress creation into calm review.' },
              ],
            },
            {
              runs: [
                { t: 'P0 Two-Tier Rollback: ', b: 1 },
                { t: 'Co-designed the backend finite state machine so Full Cluster and Selective VM/Host Rollback launched in V1 (not V2), complete with smart defaults after partial failure.' },
              ],
            },
          ],
        },
        {
          type: 'text',
          size: 'xs',
          runs: [
            { t: 'Try this: ', b: 1, c: '#15792e' },
            { t: 'Step through the Visual Staging Builder to toggle a Pause checkpoint between waves, then inspect Full vs. Selective Rollback below.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=17-47&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=17%3A47&embed-host=share',
          title: 'Visual Staging Builder prototype',
          w: 1010,
          h: 750,
        },
        { type: 'image', src: '/assets/img/7b68140e87.webp', alt: 'Two-tier rollback options and post-failure smart default', w: 1010, h: 701 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        {
          type: 'heading',
          level: 3,
          runs: [
            { t: 'DECISION 03 · TESTING-DRIVEN CRAFT: ', b: 1, c: '#15792e' },
            { t: 'Solve Compliance vs. Scale Without Adding a Mode', b: 1 },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            {
              runs: [
                { t: 'What Broke in Testing: ', b: 1 },
                {
                  t: 'Federal and banking admins hit a deadlock during VM preparation (injecting Nutanix Guest Tools). Security policy banned sharing root credentials for High-Value Assets (blocking Automatic), while prepping 800+ VMs by hand was impossible (blocking Manual).',
                },
              ],
            },
            {
              runs: [
                { t: 'My Call (Mixed Mode via Progressive Disclosure): ', b: 1 },
                {
                  t: 'Everyone starts in Automatic. Only admins needing compliance isolation override specific VM rows to Manual, triggering hybrid orchestration invisibly without cluttering setup with a noisy third mode.',
                },
              ],
            },
            {
              runs: [
                { t: 'The Payoff: ', b: 1 },
                { t: 'Unlocked regulated federal and financial accounts while keeping the default path effortless for the other 80% of customers.' },
              ],
            },
          ],
        },
        {
          type: 'text',
          size: 'xs',
          runs: [
            { t: 'Try this: ', b: 1, c: '#15792e' },
            { t: 'Override individual high-security VM rows from Automatic to Manual inside the preparation table.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=38-2318&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=38%3A2318&embed-host=share',
          title: 'Mixed Mode per-VM override prototype',
          w: 1010,
          h: 949,
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 20,
      align: 'center',
      blocks: [
        { type: 'image', src: '/assets/img/c4e2a53782.webp', alt: '', w: 128, h: 128, noZoom: 1 },
        { type: 'heading', level: 3, align: 'center', runs: [{ t: 'Want the full story?', b: 1 }] },
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Explore the competitive teardown, the drag-and-drop Kanban concept we killed at 1,000-VM scale, the full backend finite state machine, and two rounds of usability testing.',
            },
          ],
        },
        {
          type: 'button',
          label: 'Read Full Case Study',
          href: '/move-in-place-2',
          variant: 'filled',
        },
      ],
    },
  ],
}

export default study
