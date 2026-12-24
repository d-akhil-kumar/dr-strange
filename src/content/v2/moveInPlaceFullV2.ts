import type { CaseStudy } from '../types'

const study: CaseStudy = {
  slug: 'move-in-place-2',
  name: 'Move-in-Place (Full Case Study)',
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
            { t: 'When Broadcom’s acquisition of VMware pushed thousands of enterprises to rethink their hypervisor, the technology to switch already existed. ' },
            { t: 'The confidence didn’t.', b: 1, c: '#15792e' },
            {
              t: ' I led the UX strategy and end-to-end design of a staged, observable, reversible workflow that let admins convert live production clusters from ESXi to AHV on the hardware they already owned.',
            },
          ],
        },
        {
          type: 'toggle',
          items: [
            { label: 'Quick Read', href: '/move-in-place-quick-version' },
            { label: 'Full Case Study', active: true },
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
                    { t: 'Lead UX Designer (Strategy, IA, Interaction, State Modeling)\n' },
                    { t: '~12 months · Discovery → Early Access → GA', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 320,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Collaborators', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: 'Principal PM, UX Researcher, Visual Design\n' },
                    { t: 'Engineering Director & Backend Lead', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 334,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Outcome Highlights', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: '250+ EA conversions · +17% Move installs\n' },
                    { t: '+12% secondary migrations · CEO .NEXT Keynote', c: '#586678' },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/5da835a28d.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'The Problem', b: 1 }] },
                {
                  type: 'list',
                  ordered: false,
                  items: [
                    { runs: [{ t: 'Switching hypervisors meant wiping live production servers.' }] },
                    { runs: [{ t: 'Admins faced either doubling hardware spend on "swing gear" or running risky CLI scripts with no undo.' }] },
                    { runs: [{ t: 'Because the legacy GUI felt like a black box, most teams chose to do nothing.' }] },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/5260a2f393.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'What I Did', b: 1 }] },
                {
                  type: 'list',
                  ordered: false,
                  items: [
                    { runs: [{ t: 'Reframed the brief from "make it simple" to "make it verifiable."' }] },
                    { runs: [{ t: 'Led the Move vs. Prism placement pitch and overhauled Move’s platform IA.' }] },
                    { runs: [{ t: 'Co-architected the backend state machine and designed staged execution, Mixed Mode compliance, and two-tier rollback.' }] },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/7621d19dfd.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'The Outcome', b: 1 }] },
                {
                  type: 'list',
                  ordered: false,
                  items: [
                    { runs: [{ t: '250+ live cluster conversions', b: 1 }, { t: ' completed in Early Access.' }] },
                    { runs: [{ t: '+17% Nutanix Move installs', b: 1 }, { t: ' and ' }, { t: '+12% growth', b: 1 }, { t: ' in secondary migrations.' }] },
                    { runs: [{ t: 'Helped close a major enterprise deal and earned a reveal in the CEO’s .NEXT keynote.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '1. Context: A Market Moment Turned a Settings Change Into a Board-Level Mandate', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Nutanix is hypervisor-agnostic. For years, a large share of Nutanix customers ran VMware ESXi on Nutanix hardware because it was familiar and deeply wired into their team’s operational muscle memory. Then Broadcom acquired VMware. Overnight, steep licensing changes and bundling forced CIOs and infrastructure VPs to ask every Nutanix account team the same urgent question:',
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/00431b8ce7.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [
                {
                  t: '“How do we move off ESXi and onto Nutanix AHV without buying new hardware, and without risking production?”',
                  i: 1,
                },
              ],
            },
          ],
        },
        {
          type: 'text',
          runs: [
            {
              t: 'Under the hood, switching hypervisors means uninstalling ESXi and installing AHV on every physical node of a running cluster while keeping hundreds of VMs, storage volumes, and network policies alive.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/4d4d35b47d.webp',
          alt: 'Same hardware, live VMs, ESXi to AHV hypervisor conversion diagram',
          w: 999,
          h: 395,
          whiteCanvas: 1,
        },
        {
          type: 'text',
          size: 'xs',
          align: 'center',
          runs: [{ t: 'Same hardware, same live VMs, new hypervisor underneath. Easy to draw on a whiteboard; nerve-wracking on a production cluster.', i: 1, c: '#586678' }],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 24,
          cols: [
            {
              width: 500,
              blocks: [
                { type: 'image', src: '/assets/img/0290388fb9.webp', alt: 'Option A swing gear duplicate hardware', w: 503, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Option A · The "Swing Gear" Tax', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Buy duplicate hardware, migrate VMs over, wipe the original cluster, and migrate back. Safe, but doubles CapEx for a one-time operation.' }],
                },
              ],
            },
            {
              width: 500,
              blocks: [
                { type: 'image', src: '/assets/img/f5bd8b25b4.webp', alt: 'Option B manual CLI surgery', w: 503, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Option B · Manual CLI Surgery', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Evacuate nodes, run scripts, re-image, and pray. Costs $0 in hardware, carries maximum risk, and offers zero "Undo" if a script stalls halfway through.' }],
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
            { t: '2. The Real Problem: The Technology Worked. ', b: 1 },
            { t: 'Trust Didn’t.', b: 1, c: '#15792e' },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'Here was the twist: Nutanix already had a one-click conversion tool inside Prism Element. ' },
            { t: 'Almost nobody trusted it enough to click it.', b: 1 },
            { t: ' Before committing production workloads, admins needed clear answers to four questions the legacy tool couldn’t answer:' },
          ],
        },
        {
          type: 'stickies',
          eyebrow: 'Four questions admins needed answered before clicking start',
          tone: 'mint',
          items: [
            {
              title: 'Is my cluster ready?',
              body: 'No upfront eligibility gate; incompatibilities surfaced mid-conversion.',
            },
            {
              title: 'What happens first?',
              body: 'No control over sequence; everything ran in one opaque pass.',
            },
            {
              title: 'What if a step fails?',
              body: 'A spinner for 4+ hours, ending in either success or a panic-driven support ticket.',
            },
            {
              title: 'Can I get back?',
              body: 'No rollback. Clicking start felt like jumping out of a plane without checking the parachute.',
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/9d8309ee1e.webp', size: 84 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'The Problem Statement', b: 1, c: '#15792e' }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'Infrastructure admins need to convert production clusters from ESXi to AHV without purchasing duplicate hardware. They will not commit to an irreversible operation on live workloads unless they can ',
                },
                { t: 'verify readiness, control the pace, watch the system work, and recover cleanly from partial failure.', b: 1 },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Success Metrics Aligned Upfront (UX + PM + Engineering Directors)', b: 1 }] },
        { type: 'image', src: '/assets/img/fcc474d928.webp', alt: 'Upfront success metrics matrix aligned across UX, PM, and Engineering', w: 1036, h: 329 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '3. My Role & How the Year Unfolded', b: 1 }] },
        {
          type: 'columns',
          gap: 24,
          cols: [
            {
              width: 500,
              blocks: [
                {
                  type: 'callout',
                  icon: { src: '/assets/img/1484466251.webp', size: 54 },
                  blocks: [
                    { type: 'heading', level: 4, runs: [{ t: 'What I Owned', b: 1 }] },
                    {
                      type: 'list',
                      ordered: false,
                      items: [
                        { runs: [{ t: 'UX strategy and the signed-off Trust Framework.' }] },
                        { runs: [{ t: 'Move vs. Prism placement pitch and Move’s platform IA overhaul.' }] },
                        { runs: [{ t: 'End-to-end conversion wizard, monitoring dashboard, and two-tier rollback flows.' }] },
                        { runs: [{ t: 'Co-designing the backend finite state machine with engineering.' }] },
                        { runs: [{ t: 'Interactive prototypes and test protocols across two usability rounds.' }] },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              width: 500,
              blocks: [
                {
                  type: 'callout',
                  icon: { src: '/assets/img/2c8444e9e9.webp', size: 54 },
                  blocks: [
                    { type: 'heading', level: 4, runs: [{ t: 'Who I Partnered With', b: 1 }] },
                    {
                      type: 'list',
                      ordered: false,
                      items: [
                        { runs: [{ t: 'UX Research: ', b: 1 }, { t: 'Community survey synthesis and 1:1 customer interviews.' }] },
                        { runs: [{ t: 'Principal PM: ', b: 1 }, { t: 'Scope alignment, EA customer recruitment, and success metrics.' }] },
                        { runs: [{ t: 'Engineering Director & Lead: ', b: 1 }, { t: 'State machine modeling and API shape.' }] },
                        { runs: [{ t: 'Visual Design: ', b: 1 }, { t: 'Educational empty-state and workflow illustrations.' }] },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 16,
          cols: [
            {
              width: 200,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Months 1–2', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Discover', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Community survey (38 responses), 6 customer 1:1 deep dives, 40+ field escalations & SE notes.' }] },
              ],
            },
            {
              width: 200,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Months 3–4', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Define', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Trust Framework sign-off, Move vs. Prism decision, and backend finite state machine mapping.' }] },
              ],
            },
            {
              width: 200,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Months 4–7', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Design & Test', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Two moderated usability rounds; killed Kanban staging; invented Mixed Mode compliance.' }] },
              ],
            },
            {
              width: 200,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Months 8–10', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Early Access', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: '250+ live cluster conversions; telemetry monitoring and rapid field feedback loops.' }] },
              ],
            },
            {
              width: 200,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Month ~12', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'GA Reveal', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Unveiled on stage as a flagship launch in the Nutanix CEO’s .NEXT keynote.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '4. Research: Decoding Admin Anxiety', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: '38', b: 1, i: 1, c: '#418155' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Admin Survey Responses', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'How customers previously converted, environment shapes, and what stopped them.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: '6', b: 1, i: 1, c: '#418155' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '1:1 Customer Deep Dives', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Enterprise infrastructure engineers & leads across finance, federal, and healthcare.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: '40+', b: 1, i: 1, c: '#418155' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Field Escalations & SE Notes', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Real pre-sales objections and manual conversion post-mortems from the field.' }] },
              ],
            },
          ],
        },
        {
          type: 'collage',
          bg: '#a0d5b1',
          w: 1036,
          h: 559,
          items: [{ src: '/assets/img/f211b290d5.webp', alt: 'Community survey synthesis', x: 13.32, y: 17.71, w: 73.36, h: 94.63 }],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Four Insights That Changed the Brief', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Insight 1', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '“Simple” UIs Look Suspicious', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Every respondent who had converted previously used CLI, even knowing a GUI existed. Design pivot: build a glass-box UI with script-level transparency.' }],
                },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Insight 2', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Scale Turns Mis-Clicks Into Outages', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Clusters ran up to 16 nodes and 800+ VMs. Single-click bulk action is reckless. Design pivot: intentional friction via a linear, step-validated wizard.' }],
                },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Insight 3', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Fear of the Point of No Return', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'The #1 reason deals stalled wasn’t effort, it was 2 AM recovery anxiety. Design pivot: elevate Rollback from v2 nice-to-have to P0 launch requirement.' }],
                },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Insight 4', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Predictability Beats Delight', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Across roles, the shared archetype was the Risk-Averse Skeptic running 10–15 clusters (~100 VMs each). They want verifiable predictability, not surprises.' }],
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/00431b8ce7.webp', size: 56 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [{ t: '“I don’t need it to be pretty. I need to know exactly what it’s going to do to my cluster before it does it.”', i: 1 }],
            },
            { type: 'text', size: 'xs', runs: [{ t: 'Senior Infrastructure Engineer, Financial Services Customer', i: 1, c: '#586678' }] },
          ],
        },
        { type: 'image', src: '/assets/img/53d7b119bb.webp', alt: 'Risk-Averse Skeptic administrator persona card', w: 1010, h: 568 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '5. Competitive Landscape & Cross-Domain Patterns', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'I audited competing VMware-exit tools alongside our legacy path against the four trust questions. Nobody had solved in-place, observable, reversible conversion.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/c31b177dac.webp', alt: 'Competitive teardown matrix across VMware exit tools', w: 1036, h: 610 },
        { type: 'heading', level: 3, runs: [{ t: 'Safety Patterns Borrowed Outside Virtualization', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pattern 1', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Terraform plan / apply', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Show the complete execution plan before touching a byte (Validate Order + downloadable stage report).' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pattern 2', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Canary Deployments', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Roll out to a low-risk wave, verify app health, then proceed (Staged Execution with Optional Pauses).' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pattern 3', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Aviation Checklists', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Explicit human sign-off for manually owned steps (Manual VM Prep verification).' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pattern 4', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'git revert', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Undo one misbehaving change without throwing away healthy work (Selective VM/Host Rollback).' }] },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Design Mandates: The Signed-Off Trust Framework', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 245,
              blocks: [
                { type: 'image', src: '/assets/img/177d4c1b3b.webp', alt: '', w: 168, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'In-Place Efficiency', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Convert on existing hardware with zero swing-gear CapEx.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'image', src: '/assets/img/9765a68204.webp', alt: '', w: 168, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Granular Control', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Replace all-or-nothing runs with blast-radius staged waves.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'image', src: '/assets/img/2140843a1c.webp', alt: '', w: 168, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'The Safety Net', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Make rollback a first-class, managed state rather than an afterthought.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'image', src: '/assets/img/1841c51550.webp', alt: '', w: 168, h: 168, noZoom: 1 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Glass-Box Automation', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Surface every backend step so automation feels as legible as a CLI.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '6. Strategic Decision: Where Should Conversion Live?', b: 1 }] },
        { type: 'image', src: '/assets/img/dfbce77ccb.webp', alt: 'Prism Central vs Nutanix Move architectural placement comparison', w: 1036, h: 300 },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Engineering’s Preference (Prism Central / Element): ', b: 1 }, { t: 'Since conversion runs on the cluster, building inside Prism was faster and cheaper.' }] },
            { runs: [{ t: 'The UX Risk: ', b: 1 }, { t: 'Prism is a daily operations console. Embedding a one-time conversion flow creates permanent navigation clutter for a transient job.' }] },
            { runs: [{ t: 'My Proposal (Nutanix Move): ', b: 1 }, { t: 'Backed by customer interviews, I pitched the Engineering Director on placing conversion in Nutanix Move, the tool admins already associated with exiting VMware.' }] },
            { runs: [{ t: 'The Trade-off & Outcome: ', b: 1 }, { t: 'Accepted higher API engineering scope to bridge Move and the cluster. Prism stayed clean, and conversion drove a ' }, { t: '+17% lift in Move installations.', b: 1 }] },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'The Ripple Effect: Evolving Move From a Tool Into a Platform', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Adding Cluster Conversion exposed a scaling problem: Move’s legacy flat navigation couldn’t absorb a new product line, and valuable capabilities like Files Migration were buried without context. I led a full IA overhaul, splitting workflows cleanly under Migration vs. Conversion and introducing a directory-style home screen that correlated with a ',
            },
            { t: '+12% lift in secondary migrations.', b: 1 },
          ],
        },
        { type: 'image', src: '/assets/img/b590b66e4b.webp', alt: 'Legacy flat navigation vs intent-based IA hierarchy', w: 1010, h: 518 },
        { type: 'image', src: '/assets/img/5bc843e892.webp', alt: 'New category-first directory home screen in Nutanix Move', w: 1010, h: 683 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '7. System Architecture: Mapping the "Zero-Trust" Journey', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Phase 1', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Validation (Certainty)', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Strict pre-conversion eligibility gates so incompatible clusters cannot proceed.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Phase 2', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Planning (Control)', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Visual stage builder to sequence Dev → Staging → Prod at the admin’s pace.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Phase 3', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Execution (Transparency)', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Per-node, per-step live heartbeat replacing vague global progress bars.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Phase 4', b: 1, i: 1, c: '#586678' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Fallback (Safety)', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Cluster-wide or surgical VM/host rollback treating failure as a managed state.' }] },
              ],
            },
          ],
        },
        {
          type: 'text',
          size: 'xs',
          runs: [
            { t: 'Try this: ', b: 1, c: '#15792e' },
            { t: 'Step through how VMs evacuate and nodes re-image in place without interrupting workloads or requiring swing gear.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=1-32&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A32&embed-host=share',
          title: 'How in-place cluster conversion works under the hood',
          w: 1036,
          h: 629,
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '8. Designing the Core Workflow', b: 1 }] },
        { type: 'heading', level: 3, runs: [{ t: '8.1 The Empty State as a Safety Primer', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Because in-place hypervisor conversion was brand-new to the industry, a blank dashboard would amplify hesitation. Partnering with Visual Design, I turned the zero-data state into a 3-step visual primer (Add → Order → Convert) that builds the mental model before the first click, then transitions seamlessly from Education to Action once a cluster is connected.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/7e1d2d5e0f.webp', alt: 'Educational empty state safety primer', w: 1036, h: 701 },
        { type: 'image', src: '/assets/img/6f2f71848a.webp', alt: 'Connected cluster state transitioning to action', w: 1036, h: 701 },

        { type: 'heading', level: 3, runs: [{ t: '8.2 Planning: Designing the Blast-Radius Control', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Once an admin selects a cluster and validates ISO compatibility (Steps 1–3), Step 4 shifts from configuration to risk strategy. Converting 100+ VMs in one pass is reckless; the Visual Staging Builder lets admins control exactly how much blast radius they accept per wave:',
            },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Sequential Safe Batches: ', b: 1 }, { t: 'Group VMs into ordered waves (Stage 1: Dev Test → Stage 2: Non-Critical → Stage 3: Production).' }] },
            { runs: [{ t: 'Pause Checkpoints Between Waves: ', b: 1 }, { t: 'Optional pauses halt conversion automatically until the admin verifies app health and authorizes the next wave, mirroring canary deploys.' }] },
            { runs: [{ t: 'Auto-Generated Default Order: ', b: 1 }, { t: 'The system analyzes hosts and dependencies to propose a safe starting order, shifting the admin’s job from building a plan from scratch (hard) to reviewing and adjusting one (easy).' }] },
          ],
        },
        {
          type: 'text',
          size: 'xs',
          runs: [
            { t: 'Try this (Stages & Pauses): ', b: 1, c: '#15792e' },
            { t: 'Walk through how the Visual Staging Builder organizes waves and inserts Pause checkpoints.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=17-47&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=17%3A47&embed-host=share',
          title: 'Visual Staging Builder: sequential stages and pauses',
          w: 1010,
          h: 750,
        },
        {
          type: 'text',
          size: 'xs',
          runs: [
            { t: 'Try this (Default Order & Custom Reset): ', b: 1, c: '#15792e' },
            { t: 'Review the system-generated default stage plan or clear it to build from a blank slate.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=26-108&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A108&embed-host=share',
          title: 'Visual Staging Builder: default order and review mode',
          w: 1010,
          h: 750,
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/f647a88284.webp', size: 56 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'Concept We Killed: Drag-and-Drop Kanban Board', b: 1 }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'My first concept used stages as drag-and-drop columns. It felt slick with 20 VMs and completely collapsed at 1,000: columns overflowed, drop targets shrank, and keyboard navigation broke. Switching to vertically stacked, collapsible stages with explicit "Move stage" controls scaled to enterprise loads and stayed fully keyboard-accessible.',
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 4, runs: [{ t: 'Solving for Scale: Metadata-Driven Bulk Selection', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Selecting specific VMs across 1,000+ rows is painful when scrolling is impossible and admins rarely memorize IP addresses. Because admins think in groups ("All Database Servers" or "Everything on Host A"), I exposed infrastructure-native filters (ESXi Groups, VM Tags, Host Affinity), turning a manual hunt into a 5-second bulk query.',
            },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=26-162&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A162&embed-host=share',
          title: 'Metadata-driven bulk filter system for 1,000+ VMs',
          w: 1010,
          h: 750,
        },
        { type: 'heading', level: 4, runs: [{ t: 'Micro-Interactions: Non-Destructive Restructuring', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Migration planning is rarely linear, and admins change their minds mid-setup. Dedicated stage-level controls let them reorder, merge, or shift waves cleanly without rebuilding earlier work.',
            },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=34-2134&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=34%3A2134&embed-host=share',
          title: 'Non-destructive stage micro-interactions and restructuring',
          w: 1010,
          h: 750,
        },

        { type: 'heading', level: 3, runs: [{ t: '8.3 Preparation: Designing for Compliance & Solving the Federal Deadlock', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Step 5 (VM Preparation) strips VMware tools and injects Nutanix Guest Tools (NGT) inside each VM so it can boot on AHV, which requires root or administrator credentials. Initially, we designed two mutually exclusive paths:',
            },
          ],
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            { runs: [{ t: 'Fully Automatic (“Give us credentials, we do the rest”): ', b: 1 }, { t: 'Fast and scalable across hundreds of VMs, but requires sharing root credentials with Move.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=34-2277&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=34%3A2277&embed-host=share',
          title: 'Fully Automatic VM preparation flow',
          w: 1010,
          h: 949,
        },
        {
          type: 'list',
          ordered: true,
          start: 2,
          items: [
            { runs: [{ t: 'Fully Manual (“Run our scripts yourself”): ', b: 1 }, { t: 'Zero credentials shared, but someone has to log into every VM and run preparation scripts by hand.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/32831903f5.webp', alt: 'Manual VM preparation script workflow', w: 1010, h: 1047 },
        {
          type: 'callout',
          icon: { src: '/assets/img/00431b8ce7.webp', size: 56 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [{ t: '“So I can’t use Automatic because of 40 High-Value Asset VMs, and I can’t use Manual because of the other 700. What am I supposed to do?”', i: 1 }],
            },
            { type: 'text', size: 'xs', runs: [{ t: 'Infrastructure Lead, U.S. Federal Agency (Usability Session)', i: 1, c: '#586678' }] },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'The Answer: Mixed Mode via Progressive Disclosure. ', b: 1 },
            {
              t: 'Rather than adding a confusing third "Mixed Mode" radio upfront for every customer, the flow starts in Automatic by default. Mixed Mode triggers only when an admin explicitly overrides the prep method on individual VM rows. This keeps setup clean for 80% of accounts while unlocking strict compliance workflows for the top 20%.',
            },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=38-2318&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=38%3A2318&embed-host=share',
          title: 'Mixed Mode per-VM override prototype',
          w: 1010,
          h: 949,
        },
        { type: 'heading', level: 4, runs: [{ t: '“Dead-End” Prevention: Designing Actionable Failures', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Early telemetry showed VM preparation was the #1 failure point (usually a bad password or firewall rule). Instead of throwing a generic "Failed" message and forcing admins to cancel the wizard, I designed an in-context diagnostic flow: hover an error to inspect the exact failure log (e.g., "Authentication Failed"), then use ',
            },
            { t: 'Edit & Retry', b: 1 },
            { t: ' right inside the step to update credentials and re-run without losing wizard progress.' },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=42-2374&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=42%3A2374&embed-host=share',
          title: 'Inline diagnostics and Edit & Retry recovery prototype',
          w: 1010,
          h: 949,
        },

        { type: 'heading', level: 3, runs: [{ t: '8.4 Execution: Translating Logic to Trust & One Dashboard for the Whole Lifecycle', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Node re-imaging takes 4+ hours, and silence during a production window causes panic. Before designing a single monitoring screen, I sat with Backend Engineering to map the complete Finite State Machine covering every pause, partial failure, retry, and rollback state. Finalizing allowed user actions per state directly informed the backend API contract.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/507be75019.webp', alt: 'Complete finite state machine co-designed with backend engineering', w: 1036, h: 1382 },
        { type: 'image', src: '/assets/img/7a17a04788.webp', alt: 'Refined plan creation and monitoring lifecycle flow', w: 1036, h: 322 },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Granular Per-Node Progress: ', b: 1 }, { t: 'Rejected a vague global percentage bar in favor of per-node, per-step visibility (Moving VMs → Imaging Node → Rebooting) so admins know the system is alive and exactly why a step is waiting.' }] },
            { runs: [{ t: 'Non-Blocking Monitoring: ', b: 1 }, { t: 'Decoupled progress tracking from the browser session so admins can manage other clusters and return to the Conversion Dashboard without interrupting the run.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=42-2454&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=42%3A2454&embed-host=share',
          title: 'State-to-action mapping and per-node progress prototype',
          w: 1010,
          h: 719,
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            { runs: [{ t: 'Draft State (Asynchronous Planning): ', b: 1 }, { t: 'Configure and validate conversion plans on Friday, then execute cleanly during Saturday’s maintenance window without live-setup stress.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=70-257&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=70%3A257&embed-host=share',
          title: 'Draft state asynchronous planning prototype',
          w: 1010,
          h: 719,
        },
        {
          type: 'list',
          ordered: true,
          start: 2,
          items: [
            { runs: [{ t: 'Active State (The Glass Box): ', b: 1 }, { t: 'Surfaces exact backend operations (e.g., "Imaging Node B") in a non-blocking dashboard admins can leave and revisit anytime.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=71-273&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=71%3A273&embed-host=share',
          title: 'Active state Glass-Box per-node monitoring prototype',
          w: 1010,
          h: 719,
        },
        {
          type: 'list',
          ordered: true,
          start: 3,
          items: [
            { runs: [{ t: 'Exception State (Actionable Failure): ', b: 1 }, { t: 'Partial failures surface contextual recovery actions (such as "Edit Plan & Retry") so admins fix roadblocks mid-flight instead of scrapping a multi-hour run.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=74-7878&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=74%3A7878&embed-host=share',
          title: 'Exception state mid-flight recovery prototype',
          w: 1010,
          h: 719,
        },

        { type: 'heading', level: 3, runs: [{ t: '8.5 Recovery: Designing an Undo Button for Data Centers', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Rollback wasn’t just an error handler; it was the psychological safety net that gave admins the courage to click Start. We engineered two levels of rollback:',
            },
          ],
        },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [
            { runs: [{ t: 'Full Cluster Rollback: ', b: 1 }, { t: 'Reverts the entire cluster cleanly to its pre-conversion ESXi state for critical failures or when a full reset is required.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=74-9680&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=74%3A9680&embed-host=share',
          title: 'Full Cluster Rollback interactive prototype',
          w: 1010,
          h: 719,
        },
        {
          type: 'list',
          ordered: true,
          start: 2,
          items: [
            { runs: [{ t: 'Selective VM / Host Rollback: ', b: 1 }, { t: 'Reverts only misbehaving VMs or hosts while leaving healthy converted components untouched.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/7b68140e87.webp', alt: 'Selective VM and host rollback workflow', w: 1010, h: 701 },

        { type: 'heading', level: 4, runs: [{ t: 'Key Decision: What Happens to a Rolled-Back VM?', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'The UX Dilemma: ', b: 1 }, { t: 'Once a VM is selectively rolled back, it sits in limbo. It still needs to convert eventually, so should we force the admin to re-assign it to a new stage immediately via a modal, or automate placement?' }] },
            { runs: [{ t: 'The Insight: ', b: 1 }, { t: 'A rollback means something just broke and the admin is in high-stress troubleshooting mode. Popping up a scheduling modal introduces unnecessary decision fatigue.' }] },
            { runs: [{ t: 'The Solution (Smart Defaults): ', b: 1 }, { t: 'The system automatically queues the rolled-back VM into the immediate next stage. Because the paused plan remains fully editable via "Edit Plan," admins remove cognitive tax during an incident while keeping complete control.' }] },
          ],
        },
        {
          type: 'embed',
          src: 'https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=78-6346&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=78%3A6346&embed-host=share',
          title: 'Smart default placement after selective VM rollback',
          w: 1010,
          h: 719,
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '9. Validation: Testing for Confidence, Not Just Usability', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Task completion wasn’t enough; our bar was “Would you run this on production?” We ran two rounds of moderated usability testing on high-fidelity prototypes, directly iterating on staging legibility, Mixed Mode discoverability, and error recovery between rounds.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/fcb2091b59.webp', alt: 'Two rounds of moderated usability testing summary', w: 1024, h: 392 },
        { type: 'heading', level: 3, runs: [{ t: 'What Changed Between Rounds', b: 1 }] },
        { type: 'image', src: '/assets/img/5c3da0be48.webp', alt: 'Concrete design iterations between Round 1 and Round 2', w: 1036, h: 464 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '10. Business Impact & Field Reality', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/7621d19dfd.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '250+ EA Cluster Conversions', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Real customers converted live production infrastructure in Early Access, validating the Trust Architecture under field pressure.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/d3441e5cc5.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '+17% Move Installations', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Placing conversion inside Move turned a tactical migration need into sustained platform acquisition.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/9898ef464a.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '+12% Secondary Migrations', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'The directory-style Home Screen organically lifted Files and Security Policy migrations.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/3e9d1aa7f4.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Enterprise Deal & .NEXT Keynote', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Blast-radius staging and rollback directly helped close a major enterprise deal and earned a flagship CEO .NEXT reveal.' }] },
              ],
            },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'Supporting Broader AHV Momentum: ', b: 1 },
            {
              t: 'Beyond direct product metrics, Move-in-Place became a cornerstone on-ramp supporting Nutanix’s broader AHV momentum as customers migrated millions of workloads off ESXi without swing-gear hardware costs.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/bdd668fb9a.webp', alt: 'Nutanix CEO unveiling Move-in-Place on stage at .NEXT keynote', w: 1010, h: 758 },
        {
          type: 'callout',
          icon: { src: '/assets/img/f647a88284.webp', size: 54 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'Field Reality & Trade-Offs Observed in Early Access', b: 1 }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'Across those first 250+ EA conversions, V1 clearly solved the fear of clicking Start, while surfacing a new second-order friction: admins still kept the browser tab open for hours watching healthy progress ticks, and most accepted the default node order without tweaking it. Those exact field observations directly shaped our V2 roadmap below.',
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
        { type: 'heading', level: 2, runs: [{ t: '11. Beyond V1: From Active Monitoring to Asynchronous Trust', b: 1 }] },
        {
          type: 'text',
          runs: [{ t: 'V1 removed the fear of starting. V2 removes the need to babysit:' }],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/eead08f97f.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Event-Driven Audit & Alerts', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Global task audit logs for compliance paired with real-time notifications only when human intervention is actually needed.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/fd1f01d89b.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Dynamic "Pause-Anywhere"', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Halt a running conversion mid-flight if an external network spike hits, without corrupting the finite state machine.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/1dfefd118c.webp', size: 112, icon: 88 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Telemetry-Driven Simplification', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Tracking manual node-reordering rates. If under 10% override defaults, we abstract node ordering into the backend and remove a wizard step.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '12. Closing Reflection', b: 1 }] },
        {
          type: 'callout',
          icon: { src: '/assets/img/88693ab3e1.webp', size: 74 },
          blocks: [
            {
              type: 'text',
              runs: [
                {
                  t: 'In consumer products, good UX often means removing friction. In enterprise infrastructure, the right kind of friction creates safety. The backend automation was impressive, yet intentional checkpoints, smart defaults, and radical transparency were what convinced admins to click Convert.',
                },
              ],
            },
            {
              type: 'text',
              size: 'md',
              runs: [{ t: 'My job wasn’t just to make the system usable. It was to make the user brave.', b: 1, c: '#15792e' }],
            },
          ],
        },
        {
          type: 'stack',
          gap: 12,
          align: 'center',
          blocks: [
            { type: 'image', src: '/assets/img/c4e2a53782.webp', alt: '', w: 128, h: 128, noZoom: 1 },
            { type: 'heading', level: 3, align: 'center', runs: [{ t: 'Thank you for Reading', b: 1 }] },
          ],
        },
      ],
    },
  ],
}

export default study
