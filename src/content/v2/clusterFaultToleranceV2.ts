import type { CaseStudy } from '../types'

const study: CaseStudy = {
  slug: 'cluster-fault-tolerance',
  name: 'Cluster Fault Tolerance Widget',
  accent: '#1856ad',
  next: 'accessible-move',
  title: [
    { t: 'Designing a ', b: 1 },
    { t: 'Widget That Looks Simple', b: 1, c: '#1856ad' },
    { t: ' Yet ', b: 1 },
    { t: 'Speaks Volumes', b: 1, c: '#1856ad' },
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
            { t: 'Designing a ', b: 1 },
            { t: 'Widget That Looks Simple', b: 1, c: '#1856ad' },
            { t: ' Yet ', b: 1 },
            { t: 'Speaks Volumes', b: 1, c: '#1856ad' },
          ],
        },
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Bringing Nutanix’s multi-layered cluster resiliency across Nodes, Blocks, Racks, internal metadata services, and hybrid 1N/2D fault tolerance into a single Prism Central widget that stays quiet when healthy and guides triage the moment hardware fails.',
            },
          ],
        },
      ],
    },
    {
      type: 'stack',
      gap: 28,
      blocks: [
        {
          type: 'image',
          src: '/assets/img/cluster-health/hero.webp?v=2',
          alt: 'Cluster Fault Tolerance widget laid out cleanly across OK, Warning, and Critical states',
          w: 1036,
          h: 391,
        },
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
                    { t: 'Lead UX Designer (IA, State Modeling, Research & Systems)\n' },
                    { t: '3 months (Core V1 Widget) + 2023 Hybrid 1N/2D Evolution', c: '#586678' },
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
                    { t: 'Bibhash Seth (Principal PM), UX Research\n' },
                    { t: 'Nutanix Technology Champions (NTCs), Storage Engineering', c: '#586678' },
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
                    { t: 'Shipped in Prism Central · Scaled to Hybrid 1N/2D\n' },
                    { t: 'Validated with 8 customers · Influenced FT-1N/1D & 2N/2D naming', c: '#586678' },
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
        { type: 'heading', level: 2, runs: [{ t: 'Impact at a Glance', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 3, align: 'center', runs: [{ t: '1 Widget', b: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Single Resiliency View', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Combined 5 coupled storage variables (domain, FT level, data copies, free space, metadata services) into one scannable dashboard card.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 3, align: 'center', runs: [{ t: '1N / 2D', b: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Scaled to Hybrid Resiliency', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Extended a single-domain card to handle asymmetric Node-or-Disk failures while clearly pinning alerts to the component that actually failed.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 3, align: 'center', runs: [{ t: '8 / 8', b: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Customer Usability Sessions', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: '1:1 sessions confirmed state clarity and caught an "AND vs. OR" misread from 2 of 8 admins before general availability.',
                    },
                  ],
                },
              ],
            },
            {
              width: 244,
              blocks: [
                { type: 'heading', level: 3, align: 'center', runs: [{ t: 'Platform', b: 1, c: '#1856ad' }] },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Shaped Product Naming', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Putting the configured policy right in the widget header influenced Nutanix’s later shift from FT-1/FT-2 to explicit FT-1N/1D and FT-2N/2D labels.',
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
        { type: 'heading', level: 2, runs: [{ t: '1. Context: Making Distributed Resiliency Scannable', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Inside Nutanix’s hyper-converged infrastructure (HCI) platform, powered by ',
            },
            { t: 'AOS', b: 1 },
            { t: ' (storage) and ' },
            { t: 'AHV', b: 1 },
            {
              t: ' (hypervisor) and managed through ',
            },
            { t: 'Prism Central', b: 1 },
            {
              t: ', the cluster keeps every production VM running. When everything is healthy, IT administrators want zero noise. The moment hardware fails, they need three answers immediately: ',
            },
            { t: 'Are we still protected? Is the cluster healing itself? Where do I look next?', b: 1, c: '#1856ad' },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Why Resiliency Is Harder Than Green vs. Red', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'A Nutanix cluster isn’t a single server. It is a pool of physical ',
            },
            { t: 'Nodes', b: 1 },
            { t: ' (compute, RAM, disks, NICs) housed inside modular ' },
            { t: 'Blocks', b: 1 },
            { t: ' (typically 4 nodes per chassis), installed inside data-center ' },
            { t: 'Racks', b: 1 },
            {
              t: '. Fault tolerance combines ',
            },
            { t: 'how many simultaneous failures', b: 1 },
            { t: ' a cluster can survive (' },
            { t: 'FT1: 1N/1D', b: 1 },
            { t: ' with 2 data copies, or ' },
            { t: 'FT2: 2N/2D', b: 1 },
            { t: ' with 3 data copies) with ' },
            { t: 'which physical boundary', b: 1 },
            { t: ' separates those copies (' },
            { t: 'Rack → Block → Node', b: 1, c: '#1856ad' },
            { t: ').' },
          ],
        },
        {
          type: 'columns',
          variant: 'cards',
          gap: 20,
          cols: [
            {
              width: 1036,
              blocks: [
                {
                  type: 'image',
                  src: '/assets/img/cluster-health/domain-hierarchy-horizontal.webp',
                  alt: 'Horizontal failure domain hierarchy: Node 1 inside Block 1 inside Rack',
                  w: 1036,
                  h: 215,
                  whiteCanvas: 1,
                },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Physical Failure Domains', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'Resiliency follows a clear hierarchy: Node → Block → Rack. Higher domains survive larger physical outages.' }],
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
              width: 1036,
              blocks: [
                {
                  type: 'columns',
                  gap: 24,
                  cols: [
                    {
                      width: 500,
                      blocks: [
                        {
                          type: 'image',
                          src: '/assets/img/cluster-health/ft1-blocks.webp',
                          alt: 'Data copies replicated across separate blocks under Block domain',
                          w: 460,
                          h: 156,
                          whiteCanvas: 1,
                        },
                        { type: 'text', size: 'xs', align: 'center', runs: [{ t: 'FT-1 · Block Domain (2 Copies)', b: 1, c: '#586678' }] },
                      ],
                    },
                    {
                      width: 500,
                      blocks: [
                        {
                          type: 'image',
                          src: '/assets/img/cluster-health/ft2-nodes.webp',
                          alt: 'FT2 keeping three data copies across distinct nodes',
                          w: 460,
                          h: 103,
                          whiteCanvas: 1,
                        },
                        { type: 'text', size: 'xs', align: 'center', runs: [{ t: 'FT-2 · Node Domain (3 Copies)', b: 1, c: '#586678' }] },
                      ],
                    },
                  ],
                },
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Replication Across Domains', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [{ t: 'FT1 keeps 2 copies; FT2 keeps 3 copies. Raising the domain spreads those copies across separate blocks or racks instead of just separate nodes.' }],
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'What Happens Mid-Outage (Including Silent Domain Degradation)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Even when self-healing rebuilds a lost data copy, resiliency may not return to what the admin originally configured. If a cluster configured for ',
            },
            { t: 'Block', b: 1 },
            {
              t: ' resiliency lacks a spare block and rebuilds the copy onto another node in the same surviving block, both data copies exist again, yet the ',
            },
            { t: 'failure domain has quietly dropped from Block to Node', b: 1, c: '#1856ad' },
            { t: '.' },
          ],
        },
        {
          type: 'carousel',
          title: 'Mid-Outage Walkthrough',
          layout: 'wide',
          eyebrow: 'Step-by-step block outage and self-healing simulation',
          slides: [
            {
              src: '/assets/img/cluster-health/sim-step1-healthy-slide.webp',
              alt: 'Step 1: Block domain with FT-1 healthy',
              w: 1400,
              h: 744,
              badge: 'Step 1 · Healthy Baseline',
              badgeTone: 'ok',
              stepLabel: 'Healthy Baseline',
              title: 'Two data copies live in separate blocks (FT-1)',
              description:
                'With Failure Domain set to Block and FT-1, both copies sit on separate physical blocks so the cluster can lose an entire block without losing data.',
            },
            {
              src: '/assets/img/cluster-health/sim-step2-failure-slide.webp',
              alt: 'Step 2: Block fails and FT drops to 0',
              w: 1400,
              h: 744,
              badge: 'Step 2 · Block Fails',
              badgeTone: 'critical',
              stepLabel: 'Block Fails',
              title: 'One block goes down, dropping fault tolerance to 0',
              description:
                'Only one live copy of data remains on the surviving block. Until the cluster rebuilds a second copy, another hardware failure would cause data unavailability.',
            },
            {
              src: '/assets/img/cluster-health/sim-step3-rebuild-slide.webp',
              alt: 'Step 3: Cluster self-heals into spare block',
              w: 1400,
              h: 744,
              badge: 'Step 3 · Ideal Self-Heal',
              badgeTone: 'ok',
              stepLabel: 'Ideal Self-Heal',
              title: 'Cluster rebuilds the lost copy in a spare block',
              description:
                'When a spare block is available, AOS automatically replicates the surviving copy into that third block, restoring both FT-1 and Block-level resiliency.',
            },
            {
              src: '/assets/img/cluster-health/sim-step4-degraded-slide.webp',
              alt: 'Step 4: Rebuilt on same block degrades domain to Node',
              w: 1400,
              h: 744,
              badge: 'Step 4 · Degraded Self-Heal',
              badgeTone: 'warning',
              stepLabel: 'Degraded Self-Heal',
              title: 'Rebuilt on another node in the same block: domain drops to Node',
              description:
                'Without a spare block, AOS restores a second copy on another node inside the surviving block. Data copies are back to 2, yet the failure domain has quietly degraded from Block to Node.',
            },
          ],
        },
        {
          type: 'callout',
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'Weakest-Link Constraint: Beyond User Data', b: 1, c: '#1856ad' }] },
            {
              type: 'text',
              runs: [
                {
                  t: 'Cluster fault tolerance is only as strong as its weakest subsystem. Even with intact data copies, losing ',
                },
                { t: 'internal metadata services', b: 1 },
                {
                  t: ' (Cassandra Ring, Oplog, Stargate, Extent Groups, Erasure Coding) or running out of ',
                },
                { t: 'free space', b: 1 },
                {
                  t: ' needed for writes, rebalancing, and rebuilds lowers cluster resiliency right away.',
                },
              ],
            },
          ],
        },
        {
          type: 'stickies',
          eyebrow: 'Five variables governing cluster fault tolerance',
          tone: 'mint',
          items: [
            {
              title: 'Cluster Domain',
              bullets: ['Node', 'Block', 'Rack'],
            },
            {
              title: 'Fault Tolerance Value',
              bullets: ['FT-1 (1 failure)', 'FT-2 (2 failures)'],
            },
            {
              title: 'Data Copies',
              bullets: ['2 copies for FT-1', '3 copies for FT-2'],
            },
            {
              title: 'Free Space Available',
              body: 'Headroom needed for writes, rebalancing, and automated self-heal rebuilds.',
            },
            {
              title: 'Metadata Services',
              bullets: ['Extent groups & EC', 'Cassandra Ring', 'Stargate & Oplog'],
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
        { type: 'heading', level: 2, runs: [{ t: '2. Discovery: Quiet When Healthy, Specific When Broken', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Reviewing prior 1:1 UX Research interviews and ongoing feedback from ',
            },
            { t: 'Nutanix Technology Champions (NTCs)', b: 1 },
            {
              t: ' pointed to a clear split in what admins want from cluster health monitoring:',
            },
          ],
        },
        {
          type: 'stickies',
          eyebrow: 'What admins told us in interviews',
          tone: 'yellow',
          items: [
            {
              title: 'Zero noise on good days',
              body: '“It really doesn’t matter as long as it is working fine.”',
            },
            {
              title: 'One clear verdict',
              body: '“If I see a big ‘All good’ written on my dashboard, that’s all I need.”',
            },
            {
              title: 'Fast outage context',
              body: '“In case of a failure, I need quick insights.”',
            },
            {
              title: 'Speed under pressure',
              body: '“Failures are rare, but when they happen, I need to know quick.”',
            },
            {
              title: 'Details on demand',
              body: '“There are a lot of reasons my cluster could fail. Showing all the details right away isn’t necessary.”',
            },
          ],
        },
        {
          type: 'callout',
          icon: { src: '/assets/img/9d8309ee1e.webp', size: 96 },
          iconGap: 28,
          bg: '#eef5ff',
          border: '#1856ad',
          blocks: [
            { type: 'heading', level: 4, runs: [{ t: 'How Might We', b: 1, c: '#1856ad' }] },
            {
              type: 'list',
              ordered: true,
              items: [
                {
                  runs: [
                    { t: 'Monitoring: ', b: 1 },
                    {
                      t: 'How might we distill five interdependent storage variables into a single health indicator that stays calm at a glance, while keeping exact configuration details one click away?',
                      i: 1,
                    },
                  ],
                },
                {
                  runs: [
                    { t: 'Troubleshooting: ', b: 1 },
                    {
                      t: 'How might we immediately show an admin where their cluster stands during an outage and point them directly to the failing subsystem?',
                      i: 1,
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
          gap: 20,
          cols: [
            {
              width: 508,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Core Goals', b: 1 }] },
                {
                  type: 'list',
                  ordered: false,
                  items: [
                    { runs: [{ t: 'Instant read of overall cluster health (OK / Warning / Critical).' }] },
                    { runs: [{ t: 'Live visibility into active Failure Domain (Node / Block / Rack) and remaining Fault Tolerance.' }] },
                    { runs: [{ t: 'Real-time status during an outage (whether self-healing is running, stalled, or degraded).' }] },
                    { runs: [{ t: 'One-click drill-down into every underlying storage component.' }] },
                  ],
                },
              ],
            },
            {
              width: 508,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Actionability Bar', b: 1 }] },
                {
                  type: 'list',
                  ordered: false,
                  items: [
                    { runs: [{ t: 'Plain-language status line explaining what changed and how much tolerance remains.' }] },
                    { runs: [{ t: 'Direct click-throughs on Rebuild Progress and View Details so admins don’t hunt across Prism tabs.' }] },
                    { runs: [{ t: 'No unnecessary storage jargon in the healthy state.' }] },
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
        { type: 'heading', level: 2, runs: [{ t: '3. Widget V1 Architecture: Progressive Disclosure Across Every Failure State', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'To see how a compact dashboard card covers an entire outage lifecycle without visual clutter, consider a cluster configured for ',
            },
            { t: 'Domain: Block · Fault Tolerance: 2', b: 1 },
            { t: ' (built to survive two simultaneous block failures).' },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Anatomy of the Healthy Baseline', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'When the cluster is healthy, the widget stays quiet: one clear ',
            },
            { t: 'OK', b: 1, c: '#15792e' },
            {
              t: ' verdict, a single confirming sentence, a two-column summary table showing active ',
            },
            { t: 'Failure Domain', b: 1 },
            { t: ' and ' },
            { t: 'Fault Tolerance', b: 1 },
            {
              t: ', and a ',
            },
            { t: 'View Details', b: 1 },
            {
              t: ' link. Info tooltips hold configured baseline values without crowding the card.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/widget-anatomy.webp',
          alt: 'Annotated anatomy of the Cluster Fault Tolerance widget in OK state',
          w: 980,
          h: 564,
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/widget-tooltips.webp',
          alt: 'Contextual tooltips showing Configured Domain and Configured Fault Tolerance',
          w: 980,
          h: 564,
        },
        { type: 'heading', level: 3, runs: [{ t: 'When a Block Fails: Self-Healing Without Panic', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'The moment a block goes down, overall status shifts to ',
            },
            { t: 'Warning', b: 1, c: '#b27600' },
            {
              t: ' with a plain-English summary (“Cluster resiliency reduced, a block has failed”) and a red downward arrow showing ',
            },
            { t: 'Fault Tolerance: ▼ 1', b: 1 },
            {
              t: '. Because Nutanix starts self-healing from the two surviving copies, an inline ',
            },
            { t: 'Rebuild Progress', b: 1 },
            {
              t: ' bar appears inside the card so admins can see recovery moving forward. Once the rebuild finishes on another block, the widget returns automatically to OK.',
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
                  type: 'image',
                  src: '/assets/img/cluster-health/state-warning-block.webp',
                  alt: 'Warning state after a block fails and FT drops from 2 to 1',
                  w: 508,
                  h: 430,
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'image',
                  src: '/assets/img/cluster-health/state-rebuilding.webp',
                  alt: 'Warning state showing live inline Rebuild Progress at 50%',
                  w: 508,
                  h: 430,
                },
              ],
            },
          ],
        },
        {
          type: 'text',
          runs: [
            {
              t: 'Clicking ',
            },
            { t: 'Rebuild Progress', b: 1 },
            {
              t: ' opens a focused modal with hardware Entity IDs, active rebuild phases (such as ',
            },
            { t: 'Data Rebuild', b: 1 },
            { t: ' vs. ' },
            { t: 'Cassandra Ring Rebuild', b: 1 },
            { t: '), elapsed time, and ETA, keeping the main dashboard clean.' },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/modal-rebuild-details.webp',
          alt: 'Rebuild Progress Details modal with entity IDs, phases, and ETA',
          w: 980,
          h: 400,
        },
        { type: 'heading', level: 3, runs: [{ t: 'Subtle Domain Degradation vs. Critical Zero Tolerance', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Two failure states needed extra care. First, if the cluster rebuilds onto another ',
            },
            { t: 'Node', b: 1 },
            {
              t: ' instead of a spare ',
            },
            { t: 'Block', b: 1 },
            {
              t: ', Fault Tolerance returns to ',
            },
            { t: '2', b: 1 },
            {
              t: ', yet the cluster is no longer protected against a block outage. Keeping overall status at ',
            },
            { t: 'Warning', b: 1, c: '#b27600' },
            {
              t: ' and placing the downward indicator next to ',
            },
            { t: 'Node ▼', b: 1 },
            {
              t: ' flags that domain downgrade immediately. Second, if both surviving nodes fail, only one copy of data remains: Fault Tolerance drops to ',
            },
            { t: '0', b: 1, c: '#bb213b' },
            {
              t: ' and the widget escalates to ',
            },
            { t: 'Critical', b: 1, c: '#bb213b' },
            { t: '.' },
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
                  type: 'image',
                  src: '/assets/img/cluster-health/state-domain-degraded.webp',
                  alt: 'Warning state with domain degraded from Block to Node while FT remains 2',
                  w: 508,
                  h: 430,
                },
              ],
            },
            {
              width: 508,
              blocks: [
                {
                  type: 'image',
                  src: '/assets/img/cluster-health/state-critical.webp',
                  alt: 'Critical state with Node domain degraded and Fault Tolerance at 0',
                  w: 508,
                  h: 430,
                },
              ],
            },
          ],
        },
        { type: 'heading', level: 3, runs: [{ t: 'Pinpointing the Weakest Link via View Details', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Clicking ',
            },
            { t: 'View Details', b: 1 },
            {
              t: ' lists every component governing fault tolerance (Extent Group, Oplog, Cassandra Ring, Free Space, and Erasure Coding) and highlights the exact bottleneck (for example, ',
            },
            { t: 'Free Space ▼ 1: Fault tolerance reduced because of a Node failure', b: 1 },
            { t: ') so admins know where to start.' },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/modal-cft-details.webp',
          alt: 'Cluster Fault Tolerance Details modal isolating Free Space as the degraded component',
          w: 940,
          h: 696,
        },
        { type: 'heading', level: 3, runs: [{ t: 'Full State Machine & Layout Iterations', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'Behind one calm card sits a full state progression covering healthy, rebuilding, recovered, degraded-domain warning, and critical transitions, refined through dozens of layout, height-compression, and state-matrix iterations.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/state-progression-v1.webp',
          alt: 'Complete Cluster Fault Tolerance widget state progression diagram',
          w: 1036,
          h: 411,
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/iterations-canvas.webp',
          alt: 'Figma exploration canvas spanning 6.8 release, height compression, and alternate FT models',
          w: 1036,
          h: 558,
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '4. The 2023 Evolution: Breaking the Single-Domain Model for Hybrid FT (1N/2D)', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'After V1 shipped, a new 2023 storage requirement arrived: support ',
            },
            { t: 'Hybrid Fault Tolerance (1N/2D)', b: 1, c: '#1856ad' },
            {
              t: '. Customers wanted protection against two hardware failures without paying the full storage overhead of FT-2. Under 1N/2D, data is stored as one copy on one node and two duplicates across separate disks on another node, allowing the cluster to survive ',
            },
            { t: 'either 1 Node failure OR 2 Disk failures', b: 1 },
            { t: '.' },
          ],
        },
        {
          type: 'callout',
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Why This Broke Our V1 Model: ', b: 1, c: '#1856ad' },
                {
                  t: 'Our V1 widget assumed one active Failure Domain and one Fault Tolerance value. Under 1N/2D, two domains (Node and Disk) are active at the same time, and their tolerances are asymmetrically coupled.',
                },
              ],
            },
          ],
        },
        {
          type: 'list',
          ordered: true,
          items: [
            {
              runs: [
                { t: 'Scenario A · A Node Fails → Instant Critical: ', b: 1 },
                {
                  t: 'Because 1N/2D tolerates 1 node OR 2 disks, losing a single node uses up all remaining redundancy. Both Node and Disk drop to ',
                },
                { t: '0', b: 1 },
                { t: ', and the cluster moves straight to Critical.' },
              ],
            },
            {
              runs: [
                { t: 'Scenario B · A Single Disk Fails → Coupled Warning: ', b: 1 },
                {
                  t: 'Surviving copies can still absorb ',
                },
                { t: '1 more disk failure', b: 1 },
                {
                  t: ' (Warning), yet ',
                },
                { t: 'Node tolerance drops to 0 even though no node has failed', b: 1 },
                { t: '. A second disk failure drops both to 0 (Critical).' },
              ],
            },
          ],
        },
        {
          type: 'text',
          runs: [
            { t: 'Separating Cause From Consequence: ', b: 1 },
            {
              t: 'Showing ',
            },
            { t: 'Node: ▼ 0', b: 1 },
            {
              t: ' during a disk failure risked sending admins to troubleshoot a healthy node. To avoid false alarms, we pinned a ',
            },
            { t: 'warning or critical alert icon directly next to the failed domain row', b: 1, c: '#1856ad' },
            {
              t: ' (',
            },
            { t: 'Disk ⚠', b: 1 },
            {
              t: ' when a disk fails vs. ',
            },
            { t: 'Node ⚠', b: 1 },
            {
              t: ' when a node fails). Click through the four states below to see how the icon isolates root cause:',
            },
          ],
        },
        {
          type: 'carousel',
          title: 'Scenario A · Node Failure',
          eyebrow: 'Interactive walkthrough: 1N/2D Node failure path',
          slides: [
            {
              src: '/assets/img/cluster-health/hybrid-ok.webp?v=3',
              alt: '1N/2D healthy state showing Node 1 and Disk 2',
              w: 704,
              h: 730,
              badge: 'OK · Healthy Baseline',
              badgeTone: 'ok',
              stepLabel: 'Healthy',
              title: 'Baseline: Node 1 / Disk 2',
              description:
                'Both domains are healthy and match the configured 1N/2D policy. The cluster can survive either 1 node failure or up to 2 disk failures with zero warning noise.',
            },
            {
              src: '/assets/img/cluster-health/hybrid-node-fail.webp?v=3',
              alt: '1N/2D node failure: alert icon on Node, both tolerances 0',
              w: 704,
              h: 730,
              badge: 'Critical · Node Failure',
              badgeTone: 'critical',
              stepLabel: 'Node Fails',
              title: 'Node Fails: Instant Critical (Node ⚠ 0)',
              description:
                'Losing one node exhausts all redundancy immediately. Both Node and Disk drop to 0, while the red alert icon sits strictly on the Node row to point straight to the failed hardware.',
            },
          ],
        },
        {
          type: 'carousel',
          title: 'Scenario B · Disk Failures',
          eyebrow: 'Interactive walkthrough: 1N/2D Disk failure path',
          slides: [
            {
              src: '/assets/img/cluster-health/hybrid-ok.webp?v=3',
              alt: '1N/2D healthy state showing Node 1 and Disk 2',
              w: 704,
              h: 730,
              badge: 'OK · Healthy Baseline',
              badgeTone: 'ok',
              stepLabel: 'Healthy',
              title: 'Baseline: Node 1 / Disk 2',
              description:
                'Starting from a healthy 1N/2D baseline, the cluster can absorb up to two disk failures before redundancy is exhausted.',
            },
            {
              src: '/assets/img/cluster-health/hybrid-disk-warn.webp?v=3',
              alt: '1N/2D first disk failure: Node drops to 0 without alert icon, Disk shows warning icon and 1',
              w: 704,
              h: 730,
              badge: 'Warning · 1st Disk Failure',
              badgeTone: 'warning',
              stepLabel: '1st Disk Fails',
              title: '1st Disk Fails: Coupled Warning (Disk ⚠ 1)',
              description:
                'Node tolerance drops to 0 as a collateral effect, even though every node is healthy. Pinning the amber alert icon strictly to Disk prevents admins from chasing a phantom node fault.',
            },
            {
              src: '/assets/img/cluster-health/hybrid-disk-crit.webp?v=3',
              alt: '1N/2D second disk failure: alert icon on Disk, both tolerances 0',
              w: 704,
              h: 730,
              badge: 'Critical · 2nd Disk Failure',
              badgeTone: 'critical',
              stepLabel: '2nd Disk Fails',
              title: '2nd Disk Fails: Critical (Disk ⚠ 0)',
              description:
                'A second disk failure consumes the last remaining tolerance. Status escalates to Critical with both tolerances at 0, and the red alert icon stays pinned on Disk.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/hybrid-flow-node.webp',
          alt: '1N/2D state progression when a node fails and self-heals or stays critical',
          w: 1036,
          h: 371,
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/hybrid-flow-disk.webp',
          alt: '1N/2D state progression across first and second disk failures',
          w: 1036,
          h: 257,
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'stack',
      gap: 24,
      blocks: [
        { type: 'heading', level: 2, runs: [{ t: '5. Validation: Catching the “AND vs. OR” Trap With 8 Customers', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'To verify whether admins actually understood coupled 1N/2D failure states beyond the happy path, we ran ',
            },
            { t: '1:1 usability sessions with 8 enterprise customers', b: 1 },
            {
              t: '. Using an interactive multi-scenario Figma prototype, participants walked end-to-end from cluster creation and FT policy setup into live dashboard monitoring across three simulated outages.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/research-prototype.webp',
          alt: 'Interactive Figma usability study prototype for Task 2: Cluster Resiliency Status',
          w: 980,
          h: 554,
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
                        { runs: [{ t: 'Strong overall reception: admins immediately understood health severity, rebuild progress, and where to click next.' }] },
                        { runs: [{ t: 'Domain-pinned alert icons kept admins from misreading a disk outage as a failed node.' }] },
                        { runs: [{ t: 'View Details gave engineers the exact subsystem breakdown without cluttering the dashboard.' }] },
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
                    { type: 'text', runs: [{ t: 'THE MENTAL-MODEL GAP WE CAUGHT', b: 1, c: '#ad2547' }] },
                    {
                      type: 'list',
                      ordered: false,
                      items: [
                        {
                          runs: [
                            { t: '2 of 8 customers initially read stacked Node: 1 and Disk: 2 rows as “1 Node AND 2 Disks simultaneously” rather than “1 Node OR 2 Disks.”' },
                          ],
                        },
                        {
                          runs: [
                            { t: 'They self-corrected only because they had configured 1N/2D in the previous task, showing that a Day-2 operator who didn’t set up the cluster could misjudge outage headroom.' },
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
        { type: 'heading', level: 3, runs: [{ t: 'The Two-Word Fix That Clarified the Entire Widget', b: 1 }] },
        {
          type: 'text',
          runs: [
            {
              t: 'We didn’t need more copy or heavier UI. We needed to ',
            },
            { t: 'show the configured policy upfront', b: 1 },
            {
              t: '. By placing ',
            },
            { t: 'Configured FT: 1N/2D', b: 1, c: '#1856ad' },
            {
              t: ' directly in the widget header (with full definitions tucked inside the info icon), the first thing an admin reads is the policy contract, so every domain row below makes immediate sense.',
            },
          ],
        },
        {
          type: 'image',
          src: '/assets/img/cluster-health/hybrid-final-upfront.webp',
          alt: 'Final shipped widget with upfront Configured FT: 1N/2D header label',
          w: 760,
          h: 624,
        },
        {
          type: 'callout',
          blocks: [
            {
              type: 'text',
              runs: [
                { t: 'Wider Product Impact: ', b: 1, c: '#1856ad' },
                {
                  t: 'Follow-up customer feedback confirmed immediate comprehension once the configured policy sat upfront. That same clarity push later influenced Nutanix’s move from legacy ',
                },
                { t: 'FT-1', b: 1 },
                { t: ' and ' },
                { t: 'FT-2', b: 1 },
                { t: ' labels to explicit ' },
                { t: 'FT-1N/1D', b: 1 },
                { t: ' and ' },
                { t: 'FT-2N/2D', b: 1 },
                { t: ' naming across the platform.' },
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
        { type: 'heading', level: 2, runs: [{ t: '6. Key Takeaways', b: 1 }] },
        {
          type: 'columns',
          variant: 'cards',
          gap: 18,
          cols: [
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Simplicity Comes From the State Matrix', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'A calm dashboard card only holds up if every failure, self-heal, domain downgrade, and coupled edge case is mapped out cleanly underneath.',
                    },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Separate Cause From Consequence', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'In coupled storage systems, one disk failure can zero out node tolerance. Pinning alerts directly to the failed entity keeps admins from chasing phantom faults.',
                    },
                  ],
                },
              ],
            },
            {
              width: 330,
              blocks: [
                { type: 'heading', level: 5, align: 'center', runs: [{ t: 'Pair Live Numbers With Their Policy', b: 1 }] },
                {
                  type: 'text',
                  align: 'center',
                  runs: [
                    {
                      t: 'Raw counts are easy to misread without context. Putting “Configured FT: 1N/2D” in the header resolved an AND-vs.-OR misinterpretation in two words.',
                    },
                  ],
                },
              ],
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
