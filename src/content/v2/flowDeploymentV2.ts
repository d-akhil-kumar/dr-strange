import type { CaseStudy } from '../types'

const study: CaseStudy = {
  slug: 'flow-deployment',
  name: 'Nutanix Flow Deployment',
  accent: '#ffaa00',
  next: 'cluster-fault-tolerance',
  title: [
    { t: 'From ', b: 1 },
    { t: 'Powerful', b: 1, c: '#ffaa00' },
    { t: ' to ', b: 1 },
    { t: 'Practical', b: 1, c: '#ffaa00' },
    { t: ': Redesigning Nutanix Flow’s deployment and management experience ', b: 1 },
    { t: 'to unlock adoption', b: 1, c: '#ffaa00' },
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
            { t: 'From ', b: 1 },
            { t: 'Powerful', b: 1, c: '#ffaa00' },
            { t: ' to ', b: 1 },
            { t: 'Practical', b: 1, c: '#ffaa00' },
            { t: ': Redesigning Nutanix Flow’s Deployment & Management Experience ', b: 1 },
            { t: 'to Unlock Adoption', b: 1, c: '#ffaa00' },
          ],
        },
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Replacing all-or-nothing commitment anxiety with modular capabilities, transparent resource sizing, and multi-cluster resiliency, turning a capability stuck in permanent non-prod pilots into an enterprise-ready networking platform.',
            },
          ],
        },
      ],
    },
    {
      type: 'stack',
      gap: 28,
      blocks: [
        { type: 'image', src: '/assets/img/7f996f8eca.webp', alt: 'Nutanix Flow deployment and management UI showcase', w: 1036, h: 559 },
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
                    { t: 'Lead UX Designer (Strategy, Research Synthesis, AI Prototyping)\n' },
                    { t: '~5 months · Discovery → GA + 2-Quarter Review', c: '#586678' },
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
                    { t: 'Principal PM, Control Plane & Platform Eng Leads\n' },
                    { t: 'Illustration, Sales & Solutions Engineering', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 334,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: '2-Quarter Outcomes', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: '81% completion · +19% new deployments\n' },
                    { t: '38% fewer sizing tickets · 11% multi-cluster', c: '#586678' },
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
        { type: 'heading', level: 2, runs: [{ t: 'Executive Impact Snapshot (2 Quarters Post-GA)', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/7621d19dfd.webp', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '81% Wizard Completion Rate', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Removing hard friction gates and exposing live resource cost made deployment straightforward to finish.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/d3441e5cc5.webp', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '+19% New Flow Deployments', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Driven largely by admins enabling core networking capabilities first without committing compute to the full stack.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/656a615518.webp', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '38% Fewer Sizing Support Tickets', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Transparent per-cluster allocation and Day-2 delta readouts beat our support-reduction target.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'tile', src: '/assets/img/35e45ef3c1.webp', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '11% Multi-Cluster Deployments', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Lower than target, and our post-mortem uncovered a network prerequisite blocker that reshaped engineering’s roadmap.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '1. The Brief I Inherited (and Why I Questioned It)', b: 1 }] },
        {
          type: 'callout',
          icon: { src: '/assets/img/f647a88284.webp', size: 52 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'What is Nutanix Flow?', b: 1 }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'Nutanix’s software-defined networking (SDN) and microsegmentation platform. It lets enterprise IT teams secure east-west traffic and virtualize networks directly inside Prism Central, competing with VMware NSX and Tigera Calico.',
                },
              ],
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
                  t: '“Flow is one of the most technically capable networking and security solutions we ship, yet adoption is low. How might we make Flow the go-to enterprise networking solution for Nutanix customers?”',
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
              t: 'It arrived on design’s desk framed like a discoverability problem. My first job was testing whether this was a UI problem at all, or whether the UI was simply the moment where deeper ',
            },
            { t: 'cost, trust, and packaging failures', b: 1 },
            { t: ' finally surfaced.' },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '2. Discovery: Listening Across Three Lenses', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Qualitative Interviews', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: '6–8 customers per segment: both active Flow users and, more revealingly, admins who evaluated Flow and walked away.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Deployment Telemetry & Support', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Pinpointed exact drop-off steps inside the legacy wizard alongside sizing support tickets and renewal notes.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Competitive Teardown', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Side-by-side onboarding walkthroughs of VMware NSX and Calico Enterprise paired with Sales win/loss notes.' }] },
              ],
            },
          ],
        },
        {
          type: 'stickies',
          eyebrow: 'Four takeaways from the competitive landscape',
          tone: 'lavender',
          items: [
            {
              title: 'Unbundle by design',
              body: 'NSX and Calico let teams turn on security without reserving resources for the entire SDN stack, validating modular capabilities.',
            },
            {
              title: 'HA is a sales headline',
              body: 'NSX Manager’s multi-node clustering sits front and center as proof of enterprise readiness. Ours was invisible.',
            },
            {
              title: 'Named tiers drive sales',
              body: 'Both sell in named editions, an instinct we set aside for UX clarity that later resurfaced from Sales & SEs.',
            },
            {
              title: 'Live usage beats estimates',
              body: 'Calico Enterprise surfaces ongoing usage after deployment, inspiring our Day-2 dynamic visibility work.',
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'The Root Cause: Stuck in a Permanent Pilot', b: 1 }] },
        {
          type: 'list',
          ordered: true,
          items: [
            { runs: [{ t: 'Cost Mismatch: ', b: 1 }, { t: 'Flow reserved a fixed block of vCPU, memory, and storage upfront regardless of which features you turned on. (“We turned it on for microsegmentation and paid for the whole platform.”)' }] },
            { runs: [{ t: 'Trust Gap: ', b: 1 }, { t: 'A single Flow Controller meant a single point of failure with no backup/restore story, failing the enterprise-ready bar.' }] },
            { runs: [{ t: 'Irreversibility Anxiety: ', b: 1 }, { t: 'Customers didn’t fear commitment. They feared committing with no visible way to scale or change course later, so they left Flow parked on a non-prod cluster (“We’ll wait for it to evolve”).' }] },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/cfb3e51a98.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [{ t: 'Key Synthesis: Customers weren’t rejecting Flow. They were trapped in permanent pilots.', b: 1 }],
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
        { type: 'heading', level: 2, runs: [{ t: '3. Who We Designed For: Sam, the Infrastructure Generalist', b: 1 }] },
        { type: 'image', src: '/assets/img/53d7b119bb.webp', alt: 'Sam infrastructure generalist persona card', w: 1010, h: 568 },
        {
          type: 'callout',
          icon: { src: '/assets/img/00431b8ce7.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [
                {
                  t: '“I’m not against Flow. I’m against finding out six months from now that the choice I made on day one was wrong, and I can’t do anything about it.”',
                  i: 1,
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 4, runs: [{ t: 'Sam’s Four Jobs-to-Be-Done', b: 1 }] },
        {
          type: 'list',
          ordered: true,
          items: [
            { runs: [{ t: 'Turn on only what’s needed today without becoming a CCIE networking specialist.' }] },
            { runs: [{ t: 'Prove to Finance and Audit that compute footprint matches actual capability usage.' }] },
            { runs: [{ t: 'Get a credible resiliency story without re-architecting the data center.' }] },
            { runs: [{ t: 'Expand into additional capabilities later without redoing the entire deployment.' }] },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '4. Reframing the Goal & Prioritizing Two Disciplined Bets', b: 1 }] },
        {
          type: 'callout',
          icon: { src: '/assets/img/1d009e48a5.webp', size: 78 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'Refined HMW', b: 1 }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'How might we let customers adopt exactly as much of Flow as they need today, with a credible, low-risk path to grow into the rest, without an irreversible, all-or-nothing Day-1 decision?',
                  i: 1,
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Defining Success Upfront', b: 1 }] },
        { type: 'image', src: '/assets/img/e4094aa74b.webp', alt: 'Seven upfront success metrics across adoption, completion, sizing, and resiliency', w: 1036, h: 533 },
        { type: 'heading', level: 3, runs: [{ t: 'From a Long Backlog to Two Focused Bets', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'PM, Engineering Leads, and I ran the entire research backlog through an Impact × Confidence × Effort pass together rather than as a handoff. Three high-confidence bets emerged:',
            },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Bet 1 (Shipped) · Customizable Capabilities & Scale: ', b: 1 }, { t: 'Maps directly to Sam’s Jobs 1 & 2.' }] },
            { runs: [{ t: 'Bet 2 (Shipped) · Multi-Cluster Deployment for Resiliency: ', b: 1 }, { t: 'Maps directly to Sam’s Job 3.' }] },
            {
              runs: [
                { t: 'Bet 3 (Intentionally Deferred) · Controller Backup & Restore: ', b: 1 },
                { t: 'Every enterprise buyer asked for it, but it required its own surface and backend pipeline. Deferring it to the next release protected Bets 1 and 2 from shipping half-baked.' },
              ],
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/1e53c185f2.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [{ t: 'The hardest, and strongest, decision on this project wasn’t what to design. It was getting cross-functional alignment on what NOT to build yet.', i: 1 }],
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
        { type: 'heading', level: 2, runs: [{ t: '5. Ideation: Three Concepts We Explored and Killed', b: 1 }] },
        {
          type: 'list',
          ordered: true,
          items: [
            { runs: [{ t: 'Named T-Shirt Packages (Small / Large / XL / Custom) [Killed]: ', b: 1 }, { t: 'Goes stale every release and hides real cost levers behind arbitrary labels. For a generalist like Sam, picking “Large” is just a guess disguised as a decision.' }] },
            { runs: [{ t: 'Blank Custom Picker (No Default) [Killed]: ', b: 1 }, { t: 'A blank canvas is worse than an imperfect default, immediately re-introducing the decision paralysis our research uncovered.' }] },
            { runs: [{ t: 'Guided Questionnaire → Derived Config [Parked]: ', b: 1 }, { t: 'A slower path to the exact same destination as a well-researched default.' }] },
          ],
        },
        {
          type: 'carousel',
          layout: 'wide',
          hideCopy: true,
          title: 'Named Packages Exploration',
          slides: [
            {
              stepLabel: 'Pattern #1',
              badge: 'Pattern 01',
              badgeTone: 'info',
              title: 'Named Packages: Pattern #1',
              description: 'Card-based T-shirt sizing concept grouping capabilities into Small, Large, XL, and Custom presets.',
              src: '/assets/img/flow-flows/flow-pkg-01.png',
              alt: 'Named Packages exploration Pattern #1 showing T-shirt size cards for Flow Controller deployment',
              w: 2020,
              h: 1402,
            },
            {
              stepLabel: 'Pattern #2',
              badge: 'Pattern 02',
              badgeTone: 'info',
              title: 'Named Packages: Pattern #2',
              description: 'Alternative named-package layout pairing tier selection with inline capability summary.',
              src: '/assets/img/flow-flows/flow-pkg-02.png',
              alt: 'Named Packages exploration Pattern #2 showing alternative tier selection layout',
              w: 2020,
              h: 1402,
            },
          ],
        },
        {
          type: 'carousel',
          layout: 'wide',
          hideCopy: true,
          title: 'Custom Picker Exploration',
          slides: [
            {
              stepLabel: 'Pattern #1',
              badge: 'Pattern 01',
              badgeTone: 'info',
              title: 'Custom Picker: Pattern #1',
              description: 'Blank capability and scale selector starting without a pre-selected default baseline.',
              src: '/assets/img/flow-flows/flow-blank-01.png',
              alt: 'Blank Custom Picker exploration Pattern #1 without pre-selected defaults',
              w: 2020,
              h: 1402,
            },
            {
              stepLabel: 'Pattern #2',
              badge: 'Pattern 02',
              badgeTone: 'info',
              title: 'Custom Picker: Pattern #2',
              description: 'Alternative custom-only picker layout exposing manual scale inputs upfront.',
              src: '/assets/img/flow-flows/flow-blank-02.png',
              alt: 'Blank Custom Picker exploration Pattern #2 with manual scale controls',
              w: 2020,
              h: 1402,
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/cfb3e51a98.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Where We Landed (“Recommend, Don’t Gate”): ', b: 1 },
                { t: 'A Standard preset (pre-selected, fully editable) plus Custom powered by the exact same controls, with zero separate mode to learn.' },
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
        { type: 'heading', level: 2, runs: [{ t: '6. The Shipped Experience', b: 1 }] },
        { type: 'heading', level: 3, runs: [{ t: 'Part 1 · Capability & Scale Selection (Sam’s Core Screen)', b: 1 }] },
        {
          type: 'list',
          ordered: true,
          start: 1,
          items: [{ runs: [{ t: 'Smart Defaults With One-Click Reset: ', b: 1 }, { t: 'Standard capabilities arrive pre-selected with researched scale baselines and a single-click “Set to Standard” reset.' }] }],
        },
        { type: 'video', src: '/assets/video/2609fa2fe8.mp4', w: 1010, h: 631, frame: '#e9caff' },
        {
          type: 'list',
          ordered: true,
          start: 2,
          items: [{ runs: [{ t: 'Unified Customization (No Mode Switching): ', b: 1 }, { t: 'Tweaking any capability or scale seamlessly transitions from Standard to Custom using the exact same controls.' }] }],
        },
        { type: 'video', src: '/assets/video/f27e986381.mp4', w: 1010, h: 631, frame: '#a0d5b1' },
        {
          type: 'list',
          ordered: true,
          start: 3,
          items: [{ runs: [{ t: 'Visible Cost Before Commitment: ', b: 1 }, { t: 'A live Resources Allocated summary makes vCPU, memory, and storage cost explicit upfront. Post-testing, we loosened recalculation from a hard blocker into a gentle nudge.' }] }],
        },
        { type: 'video', src: '/assets/video/6401c3654c.mp4', w: 1010, h: 631, frame: '#b0e1ff' },
        {
          type: 'list',
          ordered: true,
          start: 4,
          items: [{ runs: [{ t: 'Progressive Disclosure for Specialist Depth: ', b: 1 }, { t: 'Policy models (App-Centric vs. Rule-Centric) and advanced settings appear only when Flow Network Security is toggled on, keeping Sam’s default canvas clean.' }] }],
        },
        { type: 'image', src: '/assets/img/e31ff9650d.webp', alt: 'Progressive disclosure for Flow Network Security policy models', w: 1010, h: 701 },

        { type: 'heading', level: 3, runs: [{ t: 'Part 2 · Multi-Cluster Resiliency Without Topology Traps', b: 1 }] },
        {
          type: 'list',
          ordered: true,
          items: [
            { runs: [{ t: 'Up to 3 Clusters, Nudged Not Forced: ', b: 1 }, { t: 'Subtle multi-cluster hints encourage resiliency without blocking single-cluster teams, paired with inline guardrails if someone selects an invalid 2-cluster quorum.' }] },
            { runs: [{ t: 'Topology-Adaptive Network Guidance: ', b: 1 }, { t: 'Single-cluster admins never see multi-cluster-only VLAN or IP prerequisites.' }] },
            { runs: [{ t: 'Honest Final Confirmation: ', b: 1 }, { t: 'Confirmation copy adapts by topology and spells out exactly which settings become fixed after deployment.' }] },
          ],
        },
        { type: 'video', src: '/assets/video/1d0f1a0e82.mp4', w: 1010, h: 630, frame: '#e9caff' },
        { type: 'image', src: '/assets/img/733b5a2483.webp', alt: 'Two-cluster quorum validation guardrail', w: 1010, h: 570 },
        { type: 'image', src: '/assets/img/a0df236422.webp', alt: 'Single-cluster network guidance', w: 1010, h: 701 },
        { type: 'image', src: '/assets/img/43a4cb0922.webp', alt: 'Multi-cluster network guidance', w: 1010, h: 701 },
        { type: 'video', src: '/assets/video/8553ff6ac0.mp4', w: 1010, h: 630, frame: '#b0e1ff' },

        { type: 'heading', level: 3, runs: [{ t: 'Part 3 · Designing for Day 2, Not Just Day 0', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Eliminating “permanent pilot” anxiety meant proving Day 1 wasn’t a trap. “Manage Capabilities & Scale” reuses the exact Day-0 controls to expand anytime, while live reconfigurations lock dependent controls calmly with a progress indicator and custom illustrations.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/d2b94dc112.webp', alt: 'Day-2 Flow deployment management overview', w: 1036, h: 1630 },
        { type: 'video', src: '/assets/video/231a0c468d.mp4', w: 1010, h: 630, frame: '#a0d5b1' },
        { type: 'image', src: '/assets/img/a9a2dd1978.webp', alt: 'Safe live-change locking with progress indicator and illustration', w: 1010, h: 1113 },

        { type: 'heading', level: 3, runs: [{ t: 'Part 4 · From Static Snapshot to Dynamic Resource Visibility', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Static allocation tells Sam whether Flow fits on Day 0, not whether it is still right-sized six months later when Finance audits compute spend. Inspired by Calico Enterprise, I designed an at-a-glance Resource Consumption view (actual vs. allocated vCPU/memory/storage per capability) inside the exact same real estate.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/24cb278214.webp', alt: 'Static resource allocation snapshot', w: 1010, h: 513, outline: 1 },
        { type: 'image', src: '/assets/img/fc1d7c605d.webp', alt: 'Dynamic actual vs allocated resource consumption view', w: 1036, h: 1098 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '7. Prototyping at the Speed of Research (AI-Native Workflow)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'A clickable Figma deck couldn’t test this workflow authentically: participants needed live wizard state, real resource math, topology-dependent validation, and conditional policy-model disclosure. Hand-coding that would have blown past our research window.',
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
                { type: 'tile', src: '/assets/img/6267f04672.svg', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Figma · Visual Specs', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Component exploration, spacing systems, and developer-ready redlines grounded in Prism Central patterns.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'tile', src: '/assets/img/6267f04672.svg', size: 168, icon: 128 },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'FigJam · Cross-Functional Alignment', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Live Impact × Confidence × Effort prioritization workshops with PM and Control Plane Engineering Leads.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                {
                  type: 'tile',
                  src: '/assets/img/823262a05e.svg',
                  icons: [
                    { src: '/assets/img/823262a05e.svg', alt: 'Cursor' },
                    { src: '/assets/img/baa79f95ab.svg', alt: 'Claude' },
                  ],
                  size: 168,
                  icon: 128,
                },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Cursor + Claude Opus + Design System Skill', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Authored a Markdown skill teaching the agent Nutanix’s @nutanix-ui/prism-reactjs library, yielding stateful, production-fidelity prototypes with same-day turnaround between usability sessions.',
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/cfb3e51a98.webp', size: 54 },
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Why This Changed Research Outcomes: ', b: 1 },
                {
                  t: 'Participants never had to mentally translate wireframes, so feedback went straight to mental models and copy. Friction surfaced in Monday’s session became an on-brand, re-testable screen by the very next session across Day-0, Day-2, and Backup & Restore.',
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
        { type: 'heading', level: 2, runs: [{ t: '8. Usability Study: Six Findings That Directly Reshaped Production', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'We ran moderated, task-based sessions weighted toward Sam’s generalist profile (if it worked cleanly for generalists, network specialists would breeze through it). Six concrete findings went straight into GA:',
            },
          ],
        },
        // Pair 1
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 01', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Participants got stuck on a disabled Next button without realizing they had to trigger resource recalculation first.' }] },
                    { type: 'image', src: '/assets/img/750b1ac417.webp', alt: 'Blocked Next button before recalculation', w: 449, h: 153 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 01', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Turned recalculation from a hard gate into a non-blocking nudge, then re-confirmed total cost cleanly on the summary step.' }] },
                    { type: 'image', src: '/assets/img/2e17156ebe.webp', alt: 'Non-blocking recalculation nudge', w: 449, h: 153 },
                  ],
                },
              ],
            },
          ],
        },
        // Pair 2
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 02', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Truncated “…and more” capability summaries read like passive decoration and hid critical scale caps.' }] },
                    { type: 'image', src: '/assets/img/8fd33c5478.webp', alt: 'Static truncated and more summary', w: 449, h: 139 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 02', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Replaced truncation with an underlined interactive hover/focus affordance revealing exact scale limits.' }] },
                    { type: 'image', src: '/assets/img/ee2466f5c3.webp', alt: 'Interactive limits hover tooltip', w: 449, h: 139 },
                  ],
                },
              ],
            },
          ],
        },
        // Pair 3
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 03', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Single-cluster admins got tripped up reading multi-cluster VLAN and IP prerequisites that didn’t apply to them.' }] },
                    { type: 'image', src: '/assets/img/fe3b983f66.webp', alt: 'Combined network prerequisites causing confusion', w: 470, h: 146 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 03', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Split network guidance strictly by chosen topology so single-cluster users never see multi-cluster rules.' }] },
                    { type: 'image', src: '/assets/img/da14626738.webp', alt: 'Topology-split network guidance', w: 428, h: 112 },
                  ],
                },
              ],
            },
          ],
        },
        // Pair 4
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 04', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Trust dipped right at the final confirmation modal when admins weren’t sure which settings became permanent.' }] },
                    { type: 'image', src: '/assets/img/f0f0201d0f.webp', alt: 'Generic confirmation dialog before revision', w: 449, h: 184 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 04', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Rewrote confirmation copy per topology to list an explicit immutability checklist of what becomes fixed vs. editable.' }] },
                    { type: 'image', src: '/assets/img/4f09665472.webp', alt: 'Explicit fixed-config confirmation checklist', w: 449, h: 328 },
                  ],
                },
              ],
            },
          ],
        },
        // Pair 5
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 05', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Three-cluster planners couldn’t tell whether 15 vCPU represented total cluster spend or per-cluster reservation.' }] },
                    { type: 'image', src: '/assets/img/13eb78b68c.webp', alt: 'Ambiguous cluster resource readout', w: 470, h: 209 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 05', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Added explicit “per cluster” qualifiers across Day-0 and Day-2 readouts and named every participating cluster.' }] },
                    { type: 'image', src: '/assets/img/61a86b51ec.webp', alt: 'Explicit per-cluster resource readout', w: 428, h: 190 },
                  ],
                },
              ],
            },
          ],
        },
        // Pair 6
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'FINDING 06', b: 1, c: '#ad2547' }] },
                    { type: 'text', runs: [{ t: 'Scaling up on Day 2 showed only the new total, forcing admins to do mental subtraction to find the net impact.' }] },
                    { type: 'image', src: '/assets/img/61a86b51ec.webp', alt: 'Day-2 scale modal showing totals only', w: 470, h: 209 },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CHANGE 06', b: 1, c: '#0e4e25' }] },
                    { type: 'text', runs: [{ t: 'Updated the modal to highlight exact resource deltas (+X vCPU / +Y GiB) right alongside the new total.' }] },
                    { type: 'image', src: '/assets/img/487e670d95.webp', alt: 'Day-2 modal highlighting exact resource deltas', w: 428, h: 183 },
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
        { type: 'heading', level: 2, runs: [{ t: '9. Looking Ahead: Sequencing the Roadmap Without Derailing V1', b: 1 }] },
        { type: 'heading', level: 3, runs: [{ t: 'Deferred Bet: Controller Backup & Restore (Next Release · In Exploration)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Field feedback immediately re-confirmed Backup & Restore as a top-three competitive blocker. Using the same code prototype foundation and principles (sensible defaults, ask only for needs, make recovery feel like a plan rather than a panic), UX exploration is already underway.',
            },
          ],
        },
        {
          type: 'carousel',
          layout: 'wide',
          hideCopy: true,
          title: 'Controller Backup & Restore',
          slides: [
            {
              stepLabel: 'Resiliency Entry',
              badge: 'Step 01',
              badgeTone: 'info',
              title: 'Flow Controller Resiliency',
              description: 'Day-2 Resiliency entry point prompting admins to configure backup clusters for disaster recovery.',
              src: '/assets/img/flow-flows/flow-backup-01.png',
              alt: 'Flow Controller Resiliency overview screen with entry point to configure backups',
              w: 2020,
              h: 2140,
            },
            {
              stepLabel: 'Target Clusters',
              badge: 'Step 02',
              badgeTone: 'info',
              title: 'Selecting Backup Target Clusters',
              description: 'Modal allowing admins to pick 1 to 3 eligible target clusters and set per-cluster Recovery Point Objectives.',
              src: '/assets/img/flow-flows/flow-backup-02.png',
              alt: 'Configure Flow Controller Backups modal showing multi-cluster selection and RPO settings',
              w: 2020,
              h: 2140,
            },
            {
              stepLabel: 'Active Monitoring',
              badge: 'Step 03',
              badgeTone: 'ok',
              title: 'Monitoring Once Configured',
              description: 'Configured resiliency dashboard surfacing active backup targets, sync health, and restore readiness.',
              src: '/assets/img/flow-flows/flow-backup-03.png',
              alt: 'Flow Controller Resiliency screen monitoring active backup targets once configured',
              w: 2020,
              h: 2140,
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Structural Pitch: Day 2 Outgrew Its Single-Column Page', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Every release bolted another row onto a single-column Day-2 page: health, clusters, capabilities, resource usage, and soon multi-target backups. Because everything carried equal visual weight, nothing stood out. I pitched a widget-based Prism Central dashboard plus a dedicated Resiliency tab grounded in six structural arguments:',
            },
          ],
        },
        { type: 'image', src: '/assets/img/5804b02aef.webp', alt: 'Legacy single-column Day-2 page hitting visual saturation', w: 1036, h: 719 },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 1', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Weighted Hierarchy', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Health and cluster placement sit top-of-fold where the first operational question gets asked.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 2', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Scannable Summary, Detail on Demand', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Capabilities show status at a glance and expand inline for policy models and limits.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 3', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Native Prism Central Grammar', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Standard PC tabs, card widgets, and table patterns eliminate learning curves.' }] },
              ],
            },
          ],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 4', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Actual Usage vs. Allocation', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Brings Calico-inspired consumption trends right into the summary for Finance and Audit reviews.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 5', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Actionable Issues in Context', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Compatibility alerts (Upgrade AOS, Not Supported) get their own widget next to the actions that fix them.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Pitch 6', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Room for Backup Growth', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Moving Backups to a Resiliency tab lets future cloud/S3 targets land as clean tables without bloating the summary.' }] },
              ],
            },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'The Trade-off & Alignment: ', b: 1 },
            {
              t: 'Product and Engineering aligned on the direction, but live consumption telemetry and backup backends weren’t ready yet. Rather than jeopardizing Bets 1 and 2 mid-release, we sequenced cleanly: ship tested single-column fixes in V1, then land the widget dashboard alongside Backup & Restore and Consumption Monitoring in V2.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/2e22b3033e.webp', alt: 'Proposed Prism Central widget dashboard', w: 1036, h: 719 },
        { type: 'image', src: '/assets/img/e925c57419.webp', alt: 'Dedicated Resiliency tab for multi-target backups', w: 1036, h: 719 },

        { type: 'heading', level: 3, runs: [{ t: 'Trade-offs at a Glance & Voice of the Field', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Every major scope call on this project balanced immediate customer trust against release velocity. Here is how each trade-off landed across V1 and V2:',
            },
          ],
        },
        { type: 'image', src: '/assets/img/a811f3170d.webp', alt: 'Trade-offs at a glance decision table', w: 1036, h: 404 },
        {
          type: 'callout',
          icon: { src: '/assets/img/eead08f97f.webp', size: 54 },
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'Voice of the Field (Sales & SE Feedback)', b: 1 }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'Sales surfaced a sharp commercial nuance: “Standard vs. Custom” works great in-product, but prospects want named tiers they can quote (“We need the Large plan”). My recommendation: keep the modular engine intact, A/B test named tiers as a thin presentation layer on top, and prioritize a pre-sales sizing calculator plus a low-stakes demo mode.',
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
        { type: 'heading', level: 2, runs: [{ t: '10. Post-Launch Scorecard: How We Did Against What We Set', b: 1 }] },
        {
          type: 'text',
          runs: [
            { t: 'Two quarters after GA, we graded ourselves honestly against all seven upfront metrics: ' },
            { t: '3 hit target, 2 moved in the right direction, 1 missed, and 1 is too early to call.', b: 1 },
          ],
        },
        { type: 'image', src: '/assets/img/f8d7c61987.webp', alt: 'Seven-metric post-GA scorecard', w: 1036, h: 542 },
        { type: 'heading', level: 3, runs: [{ t: 'What the Misses Taught Us (and Changed on the Roadmap)', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Learning 1', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Finishing Got Easy; Starting Is the Hurdle', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Completion jumped to 81%, yet new adoption landed at +19%. The wizard is no longer the bottleneck; deciding to open it is, elevating the pre-sales sizing calculator.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Learning 2', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Defaults Beat Options', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: '68% kept Standard, so footprint dropped 22% vs. our 30% target. Shipping a leaner default moves footprint more than adding controls.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'text', size: 'xs', runs: [{ t: 'Learning 3', b: 1, i: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Confidence Wasn’t the Blocker. Infra Was.', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Multi-cluster hit 11% because customers lacked 3 clusters on a shared VLAN with 9 free IPs. Escalated to Engineering as a network requirement problem.' }] },
              ],
            },
          ],
        },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Fewer Tickets, Smarter Roadmap Signal: ', b: 1 }, { t: 'Sizing tickets fell 38% (beating target). Tellingly, ~1 in 5 remaining tickets ask “How do I turn a capability off?”, handing us irrefutable evidence to make deselection with usage-aware guardrails item #1 for V2.' }] },
            { runs: [{ t: 'Day 2 Needs a 6-Month Window: ', b: 1 }, { t: '17% used Manage Capabilities & Scale within 90 days (mostly scaling up). We’ll evaluate full expansion velocity at the 6-month mark.' }] },
          ],
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '11. Reflection & Shoutouts', b: 1 }] },
        {
          type: 'callout',
          icon: { src: '/assets/img/88693ab3e1.webp', size: 62 },
          blocks: [
            {
              type: 'text',
              size: 'md',
              runs: [
                { t: 'Core Lesson: ', b: 1 },
                { t: 'Adoption problems are rarely solved by making a product easier to use. They’re solved by making a product safer to commit to.', i: 1 },
              ],
            },
          ],
        },
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 500,
              blocks: [
                {
                  type: 'callout',
                  icon: { src: '/assets/img/5da835a28d.webp', size: 54 },
                  blocks: [
                    { type: 'heading', level: 4, runs: [{ t: 'What I’d Do Differently', b: 1 }] },
                    {
                      type: 'text',
                      size: 'xs',
                      runs: [{ t: 'Pull Sales & Solutions Engineering research alongside customer interviews from Day 1 rather than post-launch. I’d rather engineer field alignment early than get lucky twice.' }],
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
                  icon: { src: '/assets/img/5260a2f393.webp', size: 54 },
                  blocks: [
                    { type: 'heading', level: 4, runs: [{ t: 'What I’m Most Proud Of', b: 1 }] },
                    {
                      type: 'text',
                      size: 'xs',
                      runs: [{ t: 'Holding the line on two disciplined bets made in the open, with every trade-off tied to an honest why and an honest when. Protecting focus under deadline pressure is harder than designing any single screen.' }],
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Shoutouts to the People in the Room', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'PMs: ', b: 1 }, { t: 'for the discipline to say no to good ideas so we could say yes to the right two.' }] },
            { runs: [{ t: 'Control Plane & Platform Eng Leads: ', b: 1 }, { t: 'for honest feasibility calls up front instead of mid-sprint surprises.' }] },
            { runs: [{ t: 'Illustration: ', b: 1 }, { t: 'for a visual system that makes a “please wait, this is working” moment feel calm and intentional.' }] },
            { runs: [{ t: 'Sales & Solutions Engineering: ', b: 1 }, { t: 'for field truth that didn’t always match support tickets.' }] },
            { runs: [{ t: 'The 6–8 customers per segment: ', b: 1 }, { t: 'who spent an hour thinking aloud through an unfinished prototype.' }] },
          ],
        },
        {
          type: 'stack',
          gap: 12,
          align: 'center',
          blocks: [
            { type: 'image', src: '/assets/img/c4e2a53782.webp', alt: '', w: 128, h: 128 },
            { type: 'heading', level: 3, align: 'center', runs: [{ t: 'Thank you for Reading', b: 1 }] },
          ],
        },
      ],
    },
  ],
}

export default study
