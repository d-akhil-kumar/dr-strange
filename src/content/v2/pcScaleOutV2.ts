import type { CaseStudy, Run } from '../types'
import { BACKUP_PATH, COVERAGE, PM_BLOG, resiliencyBlocks, seriesToggle } from './pcResiliencyBlocks'

const ACCENT = '#7c56d9'
const IMG = '/assets/img/pc-scale-out'

const { b, h2, h3, p, link, bullets, table, section, card, meta, slide, carousel, quote } = resiliencyBlocks(ACCENT, IMG)

const TITLE: Run[] = [
  b('When the Console Is the '),
  { t: 'Single Point of Failure', c: ACCENT },
  b(': Making Prism Central '),
  { t: 'Enterprise-Ready', c: ACCENT },
]

const study: CaseStudy = {
  slug: 'prism-central-scale-out',
  name: 'Prism Central Scale-Out',
  accent: ACCENT,
  next: 'prism-central-backup-restore',
  title: TITLE,
  blocks: [
    {
      type: 'stack',
      gap: 20,
      blocks: [
        { type: 'heading', level: 1, align: 'center', runs: TITLE },
        seriesToggle(1),
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Prism Central could already survive losing a node. Customers needed it to survive losing a whole cluster, and the plain form behind scale-out couldn’t carry that much complexity. This is how we stretched the protection across clusters, and turned a permanent change into one an admin can see before they commit.',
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
          src: `${IMG}/success.webp`,
          alt: 'Scale-out workflow with a topology diagram showing three validated Prism Central VMs behind one virtual IP',
          w: 1036,
          h: 679,
        },
        {
          type: 'columns',
          variant: 'meta',
          gap: 36,
          cols: [
            meta('Role & Timeline', 'Lead UX Designer, Strategy', '~4 months', 310),
            meta('Collaborators', 'Abhinav Mathur (Principal PM), Siddharth Jain (Engineering Lead)', 'UX Research, Nutanix Technology Champions', 320),
            meta('Outcome', 'One guided flow for single-cluster and multi-cluster', 'Single-cluster scale-out is live, multi-cluster is in backend testing', 334),
          ],
        },
      ],
    },
    { type: 'divider' },
    section(
      h2('Impact at a Glance'),
      {
        type: 'columns',
        variant: 'cards',
        gap: 20,
        cols: [
          card('Clusters It Can Span', 'Designed to keep the console available when a whole cluster is lost. In backend testing.', 330, '1 → 3'),
          card('When Admins See the Result', 'The end state is on screen from the first step. The old form showed it only after the change was permanent.', 330, 'Step 1'),
          card('What It Opened the Door To', 'Customers who have enabled Prism Central Backups, the second half of this resiliency story.', 330, '2,000+'),
        ],
      },
    ),
    { type: 'divider' },
    section(
      h2('1. The Irony: The Console Watching Everything Was Easy to Lose'),
      p(
        'Every Nutanix cluster comes with its own console, Prism Element. That works for one cluster. At ten, it means ten logins. ',
        b('Prism Central'),
        ' replaces them with a single place to manage clusters, VMs, networking, and storage, and it is where Nutanix plans to take every customer.',
      ),
      p('There was an uncomfortable detail in the architecture. Prism Central itself runs as a VM on one of the clusters it manages. If that VM goes down, so does the view of everything else.'),
      {
        type: 'image',
        src: `${IMG}/fail-single-vm.svg`,
        alt: 'One Prism Central VM on Cluster 1. When its node fails, the console for all three clusters is unavailable.',
        w: 1036,
        h: 581,
      },
      p(
        'Nutanix already had an answer: ',
        b('scale-out'),
        ', which runs Prism Central as three VMs instead of one. Yet adoption was slower than expected, and customers still told us Prism Central wasn’t resilient enough. My job was to find out why.',
      ),
    ),
    { type: 'divider' },
    section(
      h2('2. Discovery: We Had Resilience. Customers Didn’t Feel Resilient.'),
      p('With UX Research, we studied what was stopping customers from moving from Prism Element to Prism Central. Several blockers came up. One consistently ranked near the top.'),
      {
        type: 'stickies',
        eyebrow: 'What stood between customers and Prism Central',
        tone: 'yellow',
        items: [
          { title: 'It isn’t resilient', body: 'Customers couldn’t count on it to meet their internal SLAs.' },
          { title: 'It gets heavy', body: 'Resource needs grow as the environment grows.' },
          { title: 'It isn’t at parity', body: 'Some tasks were still more granular in Prism Element.' },
          { title: 'It costs more', body: 'Tiered licensing was a barrier for smaller teams.' },
        ],
      },
      p(
        'The strongest evidence wasn’t something customers asked for. It was something they had already done: ',
        b('some were using third-party tools to back up Prism Central themselves.'),
        ' That is a risky workaround. ',
        link('Nutanix doesn’t support it', PM_BLOG),
        ', because a restored copy may be inconsistent. People don’t take that risk for a problem they can live with.',
      ),
      {
        type: 'callout',
        icon: { src: '/assets/img/cfb3e51a98.webp', size: 54 },
        blocks: [
          {
            type: 'text',
            size: 'md',
            runs: [b('The insight: customers weren’t asking for more features. They were asking whether they could depend on the ones we had.')],
          },
        ],
      },
      p('Looking at scale-out through that lens, I found two gaps, and they became the project:'),
      bullets(
        ['Where the protection stopped.', 'All three VMs had to live on the same cluster.'],
        ['How little the experience explained.', 'A permanent change to a critical system was presented as a short form.'],
      ),
    ),
    { type: 'divider' },
    section(
      h2('3. “Resilient” Turned Out to Mean Two Different Things'),
      p('“Make it resilient” is a goal, not a requirement. To find out what it involves, we looked at how comparable management planes handle failure, and the word split in two.'),
      table(
        'How comparable management planes handle failure',
        ['Product', 'Staying up', 'Coming back', 'What we took from it'],
        [
          ['VMware vCenter', 'Three nodes: active, passive, and a witness. The passive node takes over automatically.', 'File-based backup, restored by deploying a new appliance and copying data into it.', 'The two promises are separate features with separate setup.'],
          ['VMware NSX Manager', 'Three managers in production, reached through one virtual IP. Two of three must be up.', 'Backup and restore, documented as potentially much slower than a cluster.', 'One address hides the complexity from everyone using it.'],
          ['Red Hat OpenShift', 'Three control plane nodes for production. Survives losing one.', 'Restore to a previous cluster state from an etcd backup.', 'Three is the standard, not a luxury tier.'],
          ['Prism Central, at the start', 'Three VMs behind one virtual IP, all on the same cluster.', 'Third-party tools and customer workarounds.', 'Staying up ended at the edge of one cluster.'],
        ],
      ),
      {
        type: 'columns',
        variant: 'cards',
        gap: 20,
        cols: [
          card('High Availability', '“Don’t go down.” Several live instances, so losing one goes unnoticed. This is scale-out.', 508, 'Stay up'),
          card('Disaster Recovery', '“If you do go down, get me back.” A protected copy to rebuild from. This is backup and restore.', 508, 'Come back'),
        ],
      },
      p('An enterprise needs both. Prism Central had half of the first one. This case study is about staying up. ', link('Part 2 is about coming back', BACKUP_PATH), '.'),
    ),
    { type: 'divider' },
    section(
      h2('4. Gap One: The Protection Stopped at One Cluster'),
      p(
        'Scale-out followed the patterns we saw everywhere: three members, one address, and separate hosts. That solved node failure. It also moved the single point of failure up a level. ',
        b('Three VMs on one cluster still share that cluster’s fate.'),
      ),
      carousel('What Survives What', [
        slide('fail-sc-node.svg', 'Node fails', 'Existing single-cluster scale-out: one node fails and the console stays available.', 1010, 'ok'),
        slide('fail-sc-cluster.svg', 'Cluster fails', 'Existing single-cluster scale-out: the whole cluster fails and the console is unavailable.', 1010, 'critical'),
        slide('fail-mc-cluster.svg', 'Multi-cluster', 'Proposed multi-cluster scale-out: the whole cluster fails and the console stays available.', 1010, 'ok'),
      ]),
      p('For a large enterprise, losing a cluster is the failure that matters most. It is when an admin most needs the console, and it was also when the console could disappear.'),
      h3('Customers Were Asking for It in Public'),
      p('The same idea shows up in public discussions, years apart, from people who had already worked out the answer for themselves:'),
      {
        type: 'columns',
        gap: 20,
        cols: [
          quote('“Would you recommend to scale out PCs by putting one of each in nutanix clusters…?”', 'Reader comment, April 2019', 'https://www.vmwaremine.com/2018/10/23/nutanix-prism-central-scale-out/'),
          quote('“Ideally I was thinking we could spread the Prism Central nodes across the two sites.”', 'Nutanix Community, March 2022', 'https://next.nutanix.com/how-it-works-22/scaling-out-prism-central-across-nutanix-clusters-in-a-metro-config-40675'),
        ],
      },
      p('The community thread ended with confirmation that all three VMs had to stay on one cluster. The need was clear. The product said no.'),
      p('So we designed for two levels of protection, and let customers choose the one that fits:'),
      bullets(
        ['Single cluster:', 'survives a node failure, using infrastructure the customer already has. The right start for most teams.'],
        ['Multi-cluster:', 'survives losing a cluster. It needs three registered clusters, which suits large enterprises where a management outage costs more than the hardware.'],
      ),
    ),
    { type: 'divider' },
    section(
      h2('5. The Bet: Prevent the Outage First, Then Make Recovery Better'),
      p('There was another way to handle a lost cluster: back Prism Central up and restore it elsewhere. With PM and Engineering, we compared the two from the customer’s side.'),
      table(
        'Two ways to handle losing a cluster',
        ['Question', 'Multi-cluster scale-out', 'Backup and restore'],
        [
          ['What happens when a cluster fails?', 'The remaining VMs are designed to keep serving.', 'The console is down until the restore finishes. Published guidance puts that at about two hours.'],
          ['What does it need?', 'Three registered clusters, with a Prism Central VM on each.', 'Another place to keep the backup.'],
          ['What does the admin do during the incident?', 'Keeps working.', 'Runs a recovery.'],
          ['What can’t it do?', 'Undo a bad change. All three VMs share it.', 'Prevent the outage in the first place.'],
          ['Our call', 'First', 'Second, and later delivered'],
        ],
      ),
      {
        type: 'callout',
        bg: '#eef5ff',
        border: '#1856ad',
        blocks: [
          { type: 'heading', level: 4, runs: [b('The trade-off we accepted')] },
          p('Scale-out is not a backup, so customers would still need a recovery plan. And spanning clusters is harder to build, because one address has to work across separate networks. We led with it because it extends something admins already had, and because the best recovery is the one nobody has to run. ', link('How we made the second bet', BACKUP_PATH), ' is its own story.'),
        ],
      },
    ),
    { type: 'divider' },
    section(
      h2('6. Gap Two: The Form Hid the Hard Part'),
      p('The existing experience was a warning, a form, and an “Expand” button. There was a diagram of the finished setup, but it appeared only once the work was done.'),
      { type: 'image', src: `${IMG}/before-form.svg`, alt: 'Simplified redraw of the existing experience: a warning that scale-out can’t be reversed, a form with five values to enter, and a diagram that appears only after the change is complete', w: 1036, h: 581 },
      { type: 'text', size: 'xs', align: 'center', runs: [{ t: 'Simplified redraw of the existing experience.', c: '#586678' }] },
      p('For one cluster, an admin could get by. The new VMs reused the cluster and network of the first, so there was little to picture. Multi-cluster removes that shortcut.'),
      table(
        'What the admin has to get right',
        ['', 'Existing form, one cluster', 'Multi-cluster'],
        [
          ['Values to enter', '5', '15'],
          ['Clusters', '1, already decided', '3, two of them to choose'],
          ['Networks', '1, already decided', '3, two of them to configure'],
          ['What the virtual IP connects', 'Three VMs on one cluster', 'Three VMs on three clusters'],
          ['Way back to a single VM', 'None', 'None'],
        ],
      ),
      p(
        'Adding those fields to the form would have tripled the questions without answering any. ',
        b('Multi-cluster wasn’t a longer form. It was a different kind of problem: a system the admin had to picture correctly.'),
      ),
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
                  { type: 'text', runs: [{ t: 'What a form asks', b: 1, c: '#ad2547' }] },
                  {
                    type: 'list',
                    ordered: false,
                    items: ['Which cluster?', 'Which network, subnet, and gateway?', 'Which IPs?', 'Expand?'].map(t => ({ runs: [{ t }] })),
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
                bg: '#e0ffea',
                border: '#0e4e25',
                blocks: [
                  { type: 'text', runs: [{ t: 'What an admin needs to know', b: 1, c: '#0e4e25' }] },
                  {
                    type: 'list',
                    ordered: false,
                    items: ['What am I building?', 'Where does this value go?', 'What happens to the VM I have now?', 'How do I know it will work?'].map(t => ({ runs: [{ t }] })),
                  },
                ],
              },
            ],
          },
        ],
      },
    ),
    { type: 'divider' },
    section(
      h2('7. Principles Before Pixels'),
      {
        type: 'callout',
        icon: { src: '/assets/img/1d009e48a5.webp', size: 78 },
        blocks: [
          { type: 'heading', level: 4, runs: [b('How might we')] },
          {
            type: 'text',
            runs: [{ t: 'help an infrastructure admin make a rare, permanent change to their most important console, and feel certain about it before they commit?', i: 1 }],
          },
        ],
      },
      p('Scaling out is a one-way door that most admins will walk through once, with no practice run. That set the bar for every decision.'),
      table(
        'How each principle became a requirement',
        ['Principle', 'What it required'],
        [
          ['Show the whole picture', 'The end state is visible from the first step, not revealed at the end.'],
          ['Respect what exists', 'The running VM’s cluster and network can’t be changed by accident.'],
          ['Explain it where it’s asked', 'Unfamiliar terms are answered beside the field.'],
          ['Prove it before doing it', 'Every cluster, network, and VM is checked, and a failed check stops the process.'],
          ['Leave a way out', 'Progress can be saved, and results can be downloaded and shared.'],
        ],
      ),
      h3('The Open Question: Should Scale-Out Stay in Settings?'),
      p('A redesign was the time to ask whether it was in the right place. I reviewed every point where an admin might meet it, then worked through telemetry with PM and Engineering to decide.'),
      table(
        'Three candidate entry points',
        ['Entry point', 'Why it was tempting', 'What decided it'],
        [
          ['During installation', 'Resilient from day one.', 'Not for this flow. Telemetry showed people rarely scale out at setup. They try one VM first. Multi-cluster also needs registered clusters, which don’t exist yet.'],
          ['During an upgrade', 'Admins are already in maintenance mode.', 'Rejected. Upgrades already carry enough decisions and risk.'],
          ['In Settings', 'It is where admins already manage Prism Central.', 'Kept. New customers find it once they trust a single VM. Existing customers already know where it is.'],
        ],
      ),
    ),
    { type: 'divider' },
    section(
      h2('8. The Design: The Picture Comes First'),
      p(
        'We kept the fields, split them into steps, and moved the diagram from the end to the beginning. ',
        b('Every value the admin enters lights up the part of the system it belongs to.'),
        ' The delight here isn’t decoration. It is understanding.',
      ),
      h3('It Starts Where They Already Are'),
      p('In Prism Central Management, the “PC VM Type” row reads “Single VM”, with Scale-Out right beside it. The current state and the way to improve it share one line.'),
      { type: 'image', src: `${IMG}/entry.webp`, alt: 'Prism Central Management page with a Scale-Out link beside the Single VM type', w: 1036, h: 840 },
      h3('Choose the Protection, See the Shape'),
      p('Each option says which failure it protects against. Switching between them redraws the diagram, so the difference is something you see rather than read. Without three registered clusters, multi-cluster is disabled and explains why.'),
      carousel('Type of Scale-Out', [
        slide('type-single.webp', 'Single cluster', 'Single cluster selected: three VMs share one cluster and one network in the diagram.'),
        slide('type-multi.webp', 'Multi-cluster', 'Multi-cluster selected: each VM gets its own cluster and network in the diagram.'),
      ]),
      h3('Build It One VM at a Time'),
      p('The existing VM comes first, already lit, with its cluster and network locked. That answers the biggest worry early: what you have is safe. Each new VM then fills in as its details are entered, and hovering over a cluster shows its capacity without leaving the step.'),
      carousel('Configure the VMs', [
        slide('vm1.webp', 'Existing VM', 'The existing Prism Central VM is pre-filled, with cluster and network read-only.'),
        slide('vm2-start.webp', 'Second VM', 'Selecting a cluster for the second VM lights up that cluster in the diagram.'),
        slide('vm2-context.webp', 'Capacity on hover', 'Hovering over a cluster shows its CPU, memory, and storage.'),
        slide('vm3.webp', 'Third VM', 'All three VMs are configured in the diagram.'),
      ]),
      h3('Three VMs, Still One Prism Central'),
      p('The virtual IP is the least familiar idea in the flow and the most important one. The diagram explains it without a paragraph: one bar, spanning all three VMs. A “What’s This?” link sits beside each networking concept, and the IP range step warns about conflicts before they happen.'),
      carousel('Bring It Together', [
        slide('vip.webp', 'Virtual IP', 'Entering the virtual IP lights up the bar that connects all three VMs.'),
        slide('ip-range.webp', 'IP range', 'The IP range step warns against conflicts with reserved addresses.'),
      ]),
      h3('Prove It, Then Do It'),
      p('Validation runs on the same diagram the admin just built, checking off each cluster, network, and VM. If something fails, the process stops, the failing part is marked, and the reason is written in plain language. A downloadable report helps when the fix belongs to another team.'),
      carousel('Validate and Scale Out', [
        slide('validating.webp', 'Checking', 'Validation at 50 percent, with checks appearing on each part of the diagram.'),
        slide('success.webp', 'Success', 'All clusters, networks, VMs, and the virtual IP pass validation.', 1180, 'ok'),
        slide('failed.webp', 'Stopped safely', 'Validation fails because of low storage and an unreachable network, and the failing cluster is marked.', 1180, 'critical'),
      ]),
      h3('What the Picture Changed'),
      table(
        'The same admin questions, before and after',
        ['The admin’s question', 'With the form', 'With the guided flow'],
        [
          ['What am I building?', 'Shown after it was built.', 'Shown from the first step.'],
          ['Is one cluster enough?', 'Not a question it could ask.', 'Two options, each with the failure it survives and the shape it creates.'],
          ['Where does this value go?', 'A field label.', 'The matching part of the diagram lights up.'],
          ['What is a virtual IP for?', 'A field to fill in before the VMs are described.', 'A bar across all three VMs, set after they exist in the picture.'],
          ['What happens to the VM I have now?', 'Listed first, grayed out.', 'Lit up first, with its cluster and network locked.'],
        ],
      ),
      p('The design was well received by the Principal PM, the Engineering Director, and Nutanix Technology Champions.'),
    ),
    { type: 'divider' },
    section(
      h2('9. The Day After: Resilience You Can See'),
      p('Protection you can’t see is hard to trust. After scale-out, the same page the admin started from confirms the new state: the VM type, the scale-out type, and an action that is no longer offered because the job is done.'),
      { type: 'image', src: `${IMG}/after-summary.webp`, alt: 'Prism Central Management after scale-out, showing Scale-Out VM and Multi-Cluster', w: 1036, h: 892 },
      p('The PC VM tab then answers the first question in any incident: which VM is where? Each VM lists its IP and resources, and multi-cluster adds the cluster it lives on, with the current one tagged.'),
      { type: 'image', src: `${IMG}/after-vms.webp`, alt: 'PC VM details compared for single-cluster and multi-cluster scale-out', w: 1036, h: 719 },
    ),
    { type: 'divider' },
    section(
      h2('10. Did We Make It Enterprise-Ready?'),
      p('We went back to the worries that started the project and checked each one.'),
      table(
        'Customer worries, and where each one stands',
        ['The worry', 'The answer', 'Status'],
        [
          ['“What if a node fails?”', 'Single-cluster scale-out keeps the console available at the same address.', 'Live'],
          ['“What if we need to recover?”', [{ t: 'Backup and restore, built into Prism Central. ' }, link('Read Part 2', BACKUP_PATH)], 'Live, delivered after scale-out'],
          ['“What if the whole cluster fails?”', 'Multi-cluster scale-out keeps a VM running on two other clusters.', 'Designed, in backend testing'],
          ['“Will I know what I’m committing to?”', 'A live diagram from the first step, and validation before anything changes.', 'Designed'],
          ['“Can we go back to one VM?”', 'Not yet. The backend work is significant.', 'Open'],
        ],
      ),
      h3('The Half That Scale-Out Can’t Cover'),
      p('Scale-out answers the first two kinds of loss. It can’t help when the whole site goes, or when the data itself is the problem, because every live copy shares the same state.'),
      COVERAGE,
      p(
        'That is where the second bet came in. Since it shipped, ',
        b('2,000+ customers have enabled Prism Central Backups'),
        '. I read that as a sign of how much customers wanted a console they could depend on.',
      ),
      { type: 'button', label: 'Part 2: Giving Prism Central a Way Back', href: BACKUP_PATH, variant: 'filled' },
      h3('What’s Next'),
      bullets(
        ['Ship multi-cluster.', 'The remaining work is networking between clusters, and I’m supporting Engineering through it.'],
        ['Measure the picture.', 'Compare completed setups and failed validations between the form and the guided flow.'],
        ['Reach customers with two clusters.', 'Multi-cluster needs three today, and some of the people asking for it have two.'],
        ['Open the one-way door.', 'Give admins a graceful path back to a single VM.'],
        ['Make the VMs recognizable.', 'I’ve proposed detecting Prism Central VMs across clusters and showing which Prism Central each one belongs to. It needs new API support.'],
      ),
    ),
    { type: 'divider' },
    section(
      h2('11. What I Took Away'),
      {
        type: 'columns',
        variant: 'cards',
        gap: 18,
        cols: [
          card('Shipped Isn’t Solved', 'Scale-out existed. Customers’ workarounds showed us it stopped short of what they needed.', 330),
          card('Split the Big Word', '“Resilient” was too vague to plan. “Stay up” and “come back” gave us an order to work in.', 330),
          card('Show It Before They Commit', 'The old flow had a diagram too. Moving it before the permanent step is what made it useful.', 330),
        ],
      },
      {
        type: 'callout',
        icon: { src: '/assets/img/5da835a28d.webp', size: 54 },
        blocks: [
          { type: 'heading', level: 4, runs: [b('What I’d do differently')] },
          p('I’d design the way back alongside the way in. We put great care into helping admins commit, but the lack of an undo is part of what makes committing hard. I’d raise it with Engineering while the architecture was still open.'),
        ],
      },
      {
        type: 'stack',
        gap: 12,
        align: 'center',
        blocks: [
          { type: 'image', src: '/assets/img/c4e2a53782.webp', alt: '', w: 128, h: 128, noZoom: 1 },
          { type: 'heading', level: 3, align: 'center', runs: [b('Thank you for Reading')] },
        ],
      },
    ),
  ],
}

export default study
