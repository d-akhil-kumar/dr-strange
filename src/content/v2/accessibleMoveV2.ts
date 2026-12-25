import type { CaseStudy } from '../types'

const study: CaseStudy = {
  slug: 'accessible-move',
  name: 'Accessible Nutanix Move',
  accent: '#f54765',
  next: 'move-in-place-quick-version',
  title: [
    { t: 'Safeguarding ', b: 1 },
    { t: 'High-Stakes Migrations', b: 1, c: '#f54765' },
    { t: ' Through ', b: 1 },
    { t: 'Inclusive Design', b: 1, c: '#f54765' },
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
            { t: 'Safeguarding ', b: 1 },
            { t: 'High-Stakes Migrations', b: 1, c: '#f54765' },
            { t: ' Through ', b: 1 },
            { t: 'Inclusive Design', b: 1, c: '#f54765' },
          ],
        },
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Overhauling Nutanix Move’s core migration table to eliminate WCAG 2.1 AA blockers and cognitive overload, turning a tangled status grid into a triage-first, keyboard-navigable pattern later adopted across Nutanix Files Migration.',
            },
          ],
        },
      ],
    },
    {
      type: 'stack',
      gap: 28,
      blocks: [
        { type: 'image', src: '/assets/img/200515ebb5.webp', alt: 'Accessible Nutanix Move migration table redesign overview', w: 1036, h: 559 },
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
                    { t: 'Lead UX Designer (Audit, IA, Inclusive Systems, Testing)\n' },
                    { t: '~4 months · Full A11Y Audit → Shipped → Files Scale-Out', c: '#586678' },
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
                    { t: 'Principal PM, Dedicated A11Y Inspector\n' },
                    { t: 'Frontend Engineering Lead, Visual Design', c: '#586678' },
                  ],
                },
              ],
            },
            {
              width: 334,
              blocks: [
                { type: 'heading', level: 4, runs: [{ t: 'Key Outcomes', b: 1 }] },
                {
                  type: 'text',
                  runs: [
                    { t: '11/11 admin preference · WCAG 2.1 AA compliant\n' },
                    { t: 'Scaled to Nutanix Files Migration', c: '#586678' },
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
        { type: 'heading', level: 2, runs: [{ t: 'Executive Impact Snapshot', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: '11 / 11', b: 1, c: '#f54765' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Admin Preference in A/B Testing', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: '100% of enterprise admins preferred the redesign under simulated migration failures, citing decoupled Plan vs. VM status as the biggest win.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: 'WCAG 2.1', b: 1, c: '#f54765' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'AA Compliance Achieved', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Eliminated keyboard traps, color-only status dots, and broken table semantics, unblocking enterprise and federal VPAT compliance.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: '9 / 11', b: 1, c: '#f54765' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Immediate Failure Triage', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Nine of eleven participants spotted critical VM failures immediately without prompting once actionable alerts were separated from passive noise.' }] },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 2, align: 'center', runs: [{ t: 'Platform', b: 1, c: '#f54765' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Scaled to Files Migration', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Leadership adopted the exact same dual-encoded, decoupled status architecture as the standard pattern for Nutanix Files Migration.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '1. The Stakes: Monitoring 100 Live VMs Under Cutover Pressure', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Nutanix Move orchestrates the migration of up to 100 Virtual Machines per plan across live enterprise data centers, often during tight weekend maintenance windows where downtime costs thousands per minute. The migration plans table is the primary control surface admins stare at for hours while tracking four live, concurrent streams:',
            },
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            { runs: [{ t: 'Plan Metadata: ', b: 1 }, { t: 'Source/target environments, ownership, and overall plan state.' }] },
            { runs: [{ t: 'Granular VM States: ', b: 1 }, { t: 'Individual VMs sitting in In Progress, Ready to Cutover, Warning, Failed, or Completed.' }] },
            { runs: [{ t: 'Data Transfer Velocity: ', b: 1 }, { t: 'Volume migrated versus total workload size.' }] },
            { runs: [{ t: 'Timelines: ', b: 1 }, { t: 'Elapsed duration and estimated cutover readiness.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/b86560b63a.gif', alt: 'Legacy migration plans table live monitoring behavior', w: 1010, h: 629 },
        { type: 'image', src: '/assets/img/75fb3977d3.webp', alt: 'Annotated legacy data streams in migration table', w: 1010, h: 701 },
        {
          type: 'text',
          runs: [
            { t: 'The Problem: ', b: 1 },
            {
              t: 'The legacy table didn’t help admins triage. Instead, it forced them to cross-reference nested, color-only, non-semantic cells under time pressure. A missed failure badge or accidental row click meant blown maintenance windows and enterprise compliance liability.',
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
        { type: 'heading', level: 2, runs: [{ t: '2. My Role & Ownership', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 245,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Audit & Discovery', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Partnered with Nutanix’s A11Y Inspector to catalog every WCAG 2.1 AA failure alongside customer usability observations.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Information Architecture', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Deconstructed every column and status state to move the table from a passive data dump to a triage-first grid.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Inclusive Visual System', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Co-designed a dual-encoded (shape + color) status icon language with Visual Design, then scaled it to Files Migration.' }] },
              ],
            },
            {
              width: 245,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Validation & Eng Handoff', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Ran comparative A/B tests with 11 enterprise admins and partnered with frontend engineering on tab order, ARIA, and responsive specs.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '3. Research & Audit: Four Systemic Failure Points', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Triangulating customer sessions with a full WCAG 2.1 AA audit proved that accessibility failures and operational usability failures shared the exact same root cause:',
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Failure 1 · The “Everything Column” (Signal Buried in Noise)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'A single Status column tried to render overall plan health, up to six individual VM states, hover text, and clickable links simultaneously. Urgent alerts (Failed) carried the exact same visual weight as routine noise (In Progress).',
            },
          ],
        },
        { type: 'image', src: '/assets/img/8cb6cbab2c.webp', alt: 'Legacy overloaded status column burying urgent VM failures', w: 1010, h: 648 },

        { type: 'heading', level: 3, runs: [{ t: 'Failure 2 · Fractured Navigation & Hidden Hierarchies', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'One table row hid two completely different destinations: clicking the Plan Name opened plan metadata, while clicking inside the Status cell opened VM-level details. Admins wasted critical minutes hunting for where to click.',
            },
          ],
        },
        {
          type: 'carousel',
          layout: 'wide',
          hideCopy: true,
          title: 'Legacy Table Navigation Friction',
          slides: [
            {
              stepLabel: 'Plan Name Click',
              badge: 'Friction 01',
              badgeTone: 'warning',
              title: 'Clicking Plan Name for Metadata',
              description: 'Clicking the migration plan name opened only static source, target, and network mapping metadata.',
              src: '/assets/img/accessible-move-flows/acc-legacy-01.png',
              alt: 'Legacy Move dashboard showing clicking a plan name opens only plan metadata',
              w: 2072,
              h: 1402,
            },
            {
              stepLabel: 'Status Cell Click',
              badge: 'Friction 02',
              badgeTone: 'warning',
              title: 'Clicking Status for Progress Details',
              description: 'Admins had to click separately inside the Status cell to uncover actual VM migration progress and errors.',
              src: '/assets/img/accessible-move-flows/acc-legacy-02.png',
              alt: 'Legacy Move dashboard showing clicking inside the Status cell to view VM progress details',
              w: 2072,
              h: 1402,
            },
          ],
        },

        { type: 'heading', level: 3, runs: [{ t: 'Failure 3 · Critical WCAG 2.1 AA & Compliance Violations', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Keyboard Traps: ', b: 1 }, { t: 'Packing Source and Target controls into a single compound table cell broke sequential keyboard navigation.' }] },
            { runs: [{ t: 'Color-Only Status Encoding: ', b: 1 }, { t: 'Critical migration states relied exclusively on colored dots, failing WCAG 1.4.1 (Use of Color) and excluding color-blind admins.' }] },
            { runs: [{ t: 'Broken Screen-Reader Semantics: ', b: 1 }, { t: 'Deeply nested, non-semantic markup prevented assistive technologies from associating statuses with their parent plans.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/72aac392e1.webp', alt: 'Keyboard navigation trap inside compound source and target cell', w: 1010, h: 570 },
        { type: 'image', src: '/assets/img/780e97563e.webp', alt: 'Color-blindness simulation exposing indistinguishable status dots', w: 1010, h: 570 },

        { type: 'heading', level: 3, runs: [{ t: 'Failure 4 · Mental Math on Mixed Units', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Data migrated rendered as raw text mixing GiB and TiB side by side (e.g., 412 GiB / 1.4 TiB), forcing admins to estimate completion percentages in their heads across dozens of rows.',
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
        { type: 'heading', level: 2, runs: [{ t: '4. Constraints & Deliberate Trade-Offs', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: '1366×800px Baseline + WCAG 1.4.10 Reflow', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Telemetry showed 100% of active Move admins ran ≥1366×800px. We optimized the zero-scroll grid for 1366px while honoring WCAG 1.4.10 Reflow via strict min-widths and a sticky Plan Name anchor on zoomed viewports.',
                    },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Live-Streaming Stability Without A11Y Spam', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Used fixed-width progress bars and tabular numerals to stop visual jitter, while avoiding aggressive assertive live-region announcements on every progress tick so screen-reader users aren’t flooded.',
                    },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Strategic Column Deprioritization', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Plans cap at 100 VMs and enterprise teams routinely max them out, so the static “100” VM Count column delivered near-zero signal. Reclaiming it gave high-value status data room to breathe.',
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
        { type: 'heading', level: 2, runs: [{ t: '5. Solution Development: Breaking the Table Before Fixing It', b: 1 }] },
        { type: 'heading', level: 3, runs: [{ t: 'Phase 1 · Stress-Testing a “Flat” Hypothesis (and Watching It Fail)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'My first instinct was radical transparency: split Source and Target into dedicated columns and expose all six VM statuses upfront so nothing was hidden. Under realistic enterprise data loads, it failed instructively: columns collided, text truncated into gibberish, and hit targets collapsed.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/dbba3eed3e.webp', alt: 'Failed flat table iteration under dense enterprise data', w: 1010, h: 570 },
        {
          type: 'callout',
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Key Lesson: ', b: 1, c: '#f54765' },
                { t: 'Surfacing everything equally is the same as surfacing nothing. We had to solve data hierarchy before UI layout.' },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Phase 2 · Systematic Data Triage', b: 1 }] },
        {
          type: 'text',
          runs: [
            { t: 'I audited every column and classified all six VM statuses into two behavioral buckets:' },
          ],
        },
        { type: 'image', src: '/assets/img/fcf27cbffb.webp', alt: 'Column triage pass 1', w: 950, h: 407 },
        { type: 'image', src: '/assets/img/381f1323f7.webp', alt: 'Column triage pass 2', w: 950, h: 404 },
        { type: 'image', src: '/assets/img/61516401eb.webp', alt: 'Column triage pass 3', w: 950, h: 404 },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Bucket 1 (Action-Required, Always Visible): ', b: 1 }, { t: 'Failed, Warning, and Ready to Cutover. States demanding immediate human intervention earned primary real estate.' }] },
            { runs: [{ t: 'Bucket 2 (Informational, Progressive Disclosure): ', b: 1 }, { t: 'In Progress, Cutover in Progress, and Completed. Healthy background states live inside an accessible hover-and-focus disclosure popover so errors jump off the screen.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/fc25cdc68b.webp', alt: 'Action-required statuses prioritized upfront', w: 950, h: 404 },
        { type: 'image', src: '/assets/img/0aff23fde1.webp', alt: 'Informational statuses grouped into on-demand disclosure', w: 613, h: 404 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '6. The Shipped Architecture: Four Pillars of Inclusive Clarity', b: 1 }] },

        { type: 'heading', level: 3, runs: [{ t: '1. Semantic Separation & Scannable Progress', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Decoupled Plan Status vs. VM Status: ', b: 1 }, { t: 'Split into two distinct columns so admins never parse macro plan health and micro VM alerts inside the same cell.' }] },
            { runs: [{ t: 'Visual Progress Bars Over Raw Math: ', b: 1 }, { t: 'Replaced mixed GiB/TiB strings with proportional progress bars for instant velocity scanning, exposing standardized figures on hover or keyboard focus.' }] },
            { runs: [{ t: 'Dedicated Source & Target Columns: ', b: 1 }, { t: 'Separated environments cleanly with secondary metadata tucked into on-demand panels.' }] },
          ],
        },
        {
          type: 'carousel',
          layout: 'wide',
          hideCopy: true,
          title: 'Plan Status vs. VM Status Architecture',
          slides: [
            {
              stepLabel: 'Refined Version',
              badge: 'After',
              badgeTone: 'ok',
              title: 'Decoupled Plan Status & VM Status',
              description: 'Two distinct columns separate macro plan lifecycle states from actionable shape-and-color VM alert counts.',
              src: '/assets/img/accessible-move-flows/acc-decoupled-01.png',
              alt: 'Refined Move dashboard separating Plan Status and VM Status into two accessible columns',
              w: 2072,
              h: 1118,
            },
            {
              stepLabel: 'Before (Legacy)',
              badge: 'Before',
              badgeTone: 'warning',
              title: 'Legacy Single Status Column',
              description: 'Before the redesign, macro plan status and color-only VM alert dots were collapsed into one ambiguous column.',
              src: '/assets/img/accessible-move-flows/acc-decoupled-02.png',
              alt: 'Legacy Move dashboard showing a single overloaded Status column with color-only dots',
              w: 2072,
              h: 1118,
            },
          ],
        },
        { type: 'video', src: '/assets/video/3aa3f67078.mp4', w: 1010, h: 545 },
        { type: 'video', src: '/assets/video/3e5eae503e.mp4', w: 1010, h: 569 },

        { type: 'heading', level: 3, runs: [{ t: '2. Action-Driven Progressive Disclosure & Mistake Prevention', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Signal Over Noise: ', b: 1 }, { t: 'The VM Status column surfaces only actionable counts (Failed, Warning, Ready to Cutover) upfront; passive states sit inside an accessible hover-and-focus breakdown.' }] },
            { runs: [{ t: 'Protected High-Stakes Actions: ', b: 1 }, { t: 'Destructive and lifecycle controls (Start, Pause, Delete) moved out of crowded inline cells into a dedicated, keyboard-accessible Actions menu to prevent accidental mis-clicks during cutovers.' }] },
          ],
        },
        { type: 'video', src: '/assets/video/08dbe3521a.mp4', w: 950, h: 535 },
        { type: 'image', src: '/assets/img/405875e513.webp', alt: 'Dedicated keyboard-accessible Actions menu', w: 950, h: 536 },

        { type: 'heading', level: 3, runs: [{ t: '3. Inclusive by Construction (WCAG 2.1 AA)', b: 1 }] },
        {
          type: 'list',
          ordered: false,
          items: [
            { runs: [{ t: 'Dual-Encoded Shape + Color Status System: ', b: 1 }, { t: 'Partnered with Visual Design to pair every status with a distinct geometric silhouette (≥3:1 non-text contrast, ≥4.5:1 text contrast), eliminating color-only dependency.' }] },
            { runs: [{ t: 'Keyboard, Focus & Screen-Reader Architecture: ', b: 1 }, { t: 'Engineered sequential tab order with zero traps, semantic table headers (scope="col" and descriptive aria-labels), and WCAG 1.4.13-compliant focusable disclosure popovers (Tab / Enter / Esc) so hover details remain fully reachable by keyboard and assistive technology.' }] },
          ],
        },
        { type: 'image', src: '/assets/img/8fe658c107.webp', alt: 'Dual-encoded geometric shape and color status legend', w: 950, h: 536 },

        { type: 'heading', level: 3, runs: [{ t: '4. Responsive, Future-Proof Grid Specs', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Documented strict minimum column widths for the 1366px baseline and anchored Plan Name as a sticky left column during horizontal scroll, preserving spatial context on smaller screens and 400% zoom without collapsing table structure.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/a025ada904.webp', alt: '1366px baseline grid specification', w: 950, h: 536 },
        { type: 'image', src: '/assets/img/cd1d49d6ec.webp', alt: 'Sticky Plan Name column during horizontal reflow', w: 950, h: 536 },
        { type: 'image', src: '/assets/img/f32f27effa.webp', alt: 'Column minimum-width handoff specification', w: 950, h: 340 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '7. Scaling the Impact: Becoming the Pattern for Files Migration', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'The decoupled status model didn’t stop at VM migrations. After seeing the clarity gains, leadership standardized Nutanix Files Migration on the exact same architecture, separating Plan Status from Share Status and co-designing bespoke, shape-based icons for file-server states so admins switching workloads never re-learn the interface.',
            },
          ],
        },
        { type: 'image', src: '/assets/img/3ef624c1b7.webp', alt: 'Files Migration scaling with extended dual-encoded icon system', w: 1010, h: 570 },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '8. Validation: Comparative A/B Testing Under Simulated Failures', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'To verify safety and triage speed (not just visual preference), I ran comparative A/B usability sessions with 11 enterprise IT administrators, injecting simulated VM failures mid-migration to observe clarity under realistic pressure.',
            },
          ],
        },
        {
          type: 'columns',
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#e0ffea',
                  border: '#0e4e25',
                  blocks: [
                    { type: 'text', runs: [{ t: 'WHAT WORKED', b: 1, c: '#0e4e25' }] },
                    {
                      type: 'list',
                      ordered: false,
                      items: [
                        { runs: [{ t: '11 / 11 preferred the redesign, citing decoupled Plan vs. VM status as the biggest reduction in mental load.' }] },
                        { runs: [{ t: '9 / 11 immediately grasped the actionable status hierarchy without explanation and spotted induced failures faster than on the legacy table.' }] },
                        { runs: [{ t: 'Zero critical WCAG 2.1 AA blockers remained in follow-up verification with the A11Y Inspector.' }] },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'callout',
                  bg: '#ffe9e9',
                  border: '#ad2547',
                  blocks: [
                    { type: 'text', runs: [{ t: 'CONSTRUCTIVE FRICTION OBSERVED', b: 1, c: '#ad2547' }] },
                    {
                      type: 'list',
                      ordered: false,
                      items: [
                        { runs: [{ t: '2 / 11 admins needed a brief orientation to locate actions inside the new Actions menu. After one pass, speed matched the cohort, confirming the safety trade-off against accidental clicks.' }] },
                        { runs: [{ t: '2 / 11 admins missed seeing raw GiB/TiB text inline rather than behind hover/focus, highlighting the classic tension between legacy habits and progressive disclosure.' }] },
                      ],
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
        { type: 'heading', level: 2, runs: [{ t: '9. Key Takeaways', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Accessibility Is an IA Multiplier', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Fixing color-only badges and keyboard traps didn’t constrain the design. It forced a cleaner semantic hierarchy that made every administrator faster.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Hiding Data Takes Design Courage', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Stakeholders equate visible density with power. Proving via failed iterations and A/B tests that less upfront noise speeds incident response was the turning point.' }] },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Patterns Beat One-Off Fixes', b: 1 }] },
                { type: 'text', align: 'center', runs: [{ t: 'Documenting column specs, dual-encoded iconography, and Plan-vs.-Entity separation turned a 4-month compliance overhaul into a reusable platform foundation.' }] },
              ],
            },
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
