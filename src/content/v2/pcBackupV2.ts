import type { CaseStudy, Run } from '../types'
import { COVERAGE, PM_BLOG, SCALE_OUT_PATH, resiliencyBlocks, seriesToggle } from './pcResiliencyBlocks'

const ACCENT = '#0f766e'
const IMG = '/assets/img/pc-backup'
const OBJECTS_BLOG = 'https://www.nutanix.com/blog/enhanced-backup-and-restore-for-nutanix-prism'
const PCBR_DEEP_DIVE = 'https://mikedent.io/post/2026/7/prism-central-backup-pcbr/'

const { b, h2, h3, p, link, table, section, card, meta, slide, carousel } = resiliencyBlocks(ACCENT, IMG)

const TITLE: Run[] = [
  b('When Staying Up Isn’t Enough: Giving Prism Central '),
  { t: 'a Way Back', c: ACCENT },
]

const study: CaseStudy = {
  slug: 'prism-central-backup-restore',
  name: 'Prism Central Backup & Restore',
  accent: ACCENT,
  next: 'cluster-fault-tolerance',
  title: TITLE,
  blocks: [
    {
      type: 'stack',
      gap: 20,
      blocks: [
        { type: 'heading', level: 1, align: 'center', runs: TITLE },
        seriesToggle(2),
        {
          type: 'text',
          align: 'center',
          runs: [
            {
              t: 'Scale-out was our first bet on resiliency: keep Prism Central running when hardware fails. But some days, running isn’t enough. The site is gone, or the data itself can’t be trusted. This is how backup and restore completed the story, and why its most important design decision was an option we left out.',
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
          src: `${IMG}/summary-ok.webp`,
          alt: 'Prism Central Backups summary page with Continuous Backup and Point-in-Time Backup both marked Configured',
          w: 1036,
          h: 679,
        },
        {
          type: 'columns',
          variant: 'meta',
          gap: 36,
          cols: [
            meta('Role & Timeline', 'Lead UX Designer, Research, Strategy', '8 months to 1 year', 310),
            meta('Collaborators', 'Abhinav Mathur (Principal PM), Siddharth Jain (Engineering Lead)', 'Monica Poddar (study at .NEXT), Illustration team, Nutanix Technology Champions', 320),
            meta('Outcome', 'Shipped', 'Two kinds of backup, one way to restore', 334),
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
          card('Customers Protected', 'Have enabled Prism Central Backups.', 244, '2,000+'),
          card('Restores in One Month', 'Customers don’t just set it up. They use it to come back.', 244, '140+'),
          card('Feature Adoption', 'Within 90 days.', 244, '70%'),
          card('Usability Score', 'From testing at .NEXT, Nutanix’s annual conference.', 244, '6.6/7'),
        ],
      },
    ),
    { type: 'divider' },
    section(
      h2('1. Where Part One Stopped'),
      p(
        'Prism Central is the one console that manages every Nutanix cluster, and it runs as a VM on one of them. ',
        link('In Part 1', SCALE_OUT_PATH),
        ', we split “make it resilient” into two promises: stay up, and come back. Scale-out took the first. It runs three live copies, so losing one goes unnoticed.',
      ),
      p('But three live copies share everything, including the bad days. Lose the site and all three go. Corrupt the data and all three agree on the wrong answer.'),
      COVERAGE,
      p(
        b('Neither half replaces the other.'),
        ' Scale-out prevents the outages it can. Backup is for the ones it can’t.',
      ),
    ),
    { type: 'divider' },
    section(
      h2('2. Discovery: One Request, Two Different Fears'),
      p(
        'Resiliency kept surfacing as a top priority in our studies with UX Research, and some customers were already backing up Prism Central with third-party tools, which ',
        link('Nutanix doesn’t support', PM_BLOG),
        '. The request sounded simple: “give us backups”. The user stories behind it weren’t the same.',
      ),
      {
        type: 'columns',
        variant: 'cards',
        gap: 20,
        cols: [
          card('Business Continuity', 'A cluster just died. I need the latest version of Prism Central back, as fast as possible.', 508, '“Get me back.”'),
          card('A Known Good State', 'Something went wrong. I need Prism Central exactly as it was before that happened.', 508, '“Take me back to before.”'),
        ],
      },
      p('We then looked at how comparable management planes protect themselves:'),
      table(
        'How comparable management planes are backed up',
        ['Product', 'Where the backup goes', 'What kind of backup', 'How it comes back'],
        [
          ['VMware vCenter', 'A file server the admin provides.', 'One schedule, with a set number of copies kept.', 'Deploy a new appliance, then copy the data into it.'],
          ['VMware NSX Manager', 'An SFTP server the admin provides.', 'On a schedule, or when the configuration changes.', 'Restore onto a newly installed manager.'],
          ['Prism Central, at the start', 'Wherever a third-party tool put it.', 'Whatever the tool offered.', 'Unsupported, and possibly inconsistent.'],
        ],
      ),
      {
        type: 'callout',
        icon: { src: '/assets/img/cfb3e51a98.webp', size: 54 },
        blocks: [
          {
            type: 'text',
            size: 'md',
            runs: [b('The opening: others ask admins to bring a server before they can be safe. An admin running several clusters already has somewhere to put a copy, and Prism Central already manages it.')],
          },
        ],
      },
      p('That gave each fear its own natural home:'),
      carousel('Two Ways Back', [
        slide('continuous.svg', 'Continuous', 'Continuous backup: the latest copy lives on up to three other clusters, and Prism Central is restored from one of them.', 1010, 'ok'),
        slide('point-in-time.svg', 'Point-in-time', 'Point-in-time backup: scheduled restore points in object storage let an admin go back to the last good state.', 1010, 'ok'),
      ]),
    ),
    { type: 'divider' },
    section(
      h2('3. The Decision: The Option We Left Out'),
      p('Two places to keep a backup and two kinds of history make four combinations. The complete answer was to offer them all, including point-in-time backups on clusters. It was possible, and on a feature list it would have looked stronger.'),
      p(
        'So we asked what an admin is really telling us when they choose a cluster. They are choosing speed and continuity. They want the console back, now, as it was a moment ago. ',
        b('In that moment, the most recent safe copy isn’t one of the options. It’s the answer.'),
      ),
      { type: 'image', src: `${IMG}/matrix.svg`, alt: 'Matrix of backup location and history. Latest state on a cluster is Continuous. A moment in the past in a bucket is Point-in-Time. Point-in-time on a cluster was left out, and the latest state in a bucket is already covered by the newest restore point.', w: 1036, h: 581 },
      table(
        'What point-in-time on clusters would have added',
        ['Moment', 'Continuous, as shipped', 'With history on clusters'],
        [
          ['Setting it up', 'Pick up to three clusters.', 'Pick clusters, then a schedule, then how much history to keep.'],
          ['Living with it', 'One current copy per cluster.', 'Many copies, using space meant for workloads.'],
          ['Restoring in an outage', 'Pick a cluster.', 'Pick a cluster, then decide which copy to trust, under pressure.'],
          ['Choosing between the two types', 'Latest here, history there.', 'Both types do a bit of both.'],
        ],
      ),
      {
        type: 'callout',
        bg: '#eef5ff',
        border: '#1856ad',
        blocks: [
          { type: 'heading', level: 4, runs: [b('The rule, and the trade-off')] },
          p('Clusters hold continuous backups. Buckets hold point-in-time backups. The cost was real: a customer without object storage gets no history. We accepted that because an admin who needs to go back in time usually needs that copy somewhere the problem can’t reach, and a cluster isn’t that place.'),
        ],
      },
      p('This was a hypothesis, not a fact. Section 8 covers how it held up.'),
    ),
    { type: 'divider' },
    section(
      h2('4. The Name: Sell the Capability, Not the Technology'),
      p('With the model settled, the obvious labels were “cluster backup” and “bucket backup”. They were accurate, and they described our architecture. An admin would still have to work out what each one meant for them.'),
      table(
        'The same two features, named two ways',
        ['Name', 'What it tells the admin', 'What they still have to work out'],
        [
          ['Cluster backup', 'Where the copy is kept.', 'Is it current? How much will I lose?'],
          ['Continuous backup', 'It keeps itself up to date.', 'Nothing important.'],
          ['Bucket backup', 'Where the copy is kept.', 'Why would I want one?'],
          ['Point-in-time backup', 'I can go back to a moment I choose.', 'Nothing important.'],
        ],
      ),
      p('An earlier version of the restore page shows the difference. Its options were titled by location. The final version leads with what you get, and leaves the location to the supporting line.'),
      carousel('Restore Options', [
        slide('name-before.webp', 'Named by location', 'Earlier restore options titled “from Prism Element” and “from S3 compatible object storage”.', 1180, 'warning'),
        slide('name-after.webp', 'Named by capability', 'Final restore options titled “from Continuous Backups” and “from Point-in-Time Backups”.', 1180, 'ok'),
      ]),
      p(
        'The names also aged well. ',
        link('Nutanix Objects later joined AWS S3', OBJECTS_BLOG),
        ' as a place to keep backups. It is object storage that runs on Nutanix’s own infrastructure, so “cluster or bucket?” would have become a confusing question. “Point-in-time” didn’t need to change.',
      ),
      p('It is the same principle as ', link('scale-out’s two options', SCALE_OUT_PATH), ', where each choice says which failure it survives before it says how.'),
    ),
    { type: 'divider' },
    section(
      h2('5. The Design: Am I Protected?'),
      p('An admin opens a backup page with one question. The summary answers it before anything else: two cards, two statuses, and one line on what each protects against.'),
      carousel('Summary', [
        slide('summary-none.webp', 'Not protected', 'Neither backup is configured, and a banner says Prism Central is not protected.', 1180, 'warning'),
        slide('summary-one.webp', 'Partly protected', 'Continuous Backup is configured and Point-in-Time Backup is not.', 1180, 'warning'),
        slide('summary-ok.webp', 'Protected', 'Both backup types are configured.', 1180, 'ok'),
        slide('summary-failed.webp', 'Needs attention', 'Point-in-Time Backup is out of sync while Continuous Backup is healthy.', 1180, 'critical'),
      ]),
      h3('Continuous: Pick a Cluster, and You’re Done'),
      p('Before setup, we list what won’t be backed up first, then what will. A surprise is easier to handle now than during a restore. After that, there is one decision. A “Local” tag marks the cluster Prism Central already runs on, because a copy there is lost along with it.'),
      carousel('Continuous Backup', [
        slide('covered.webp', 'What’s covered', 'A dialog listing the data that will not be backed up, followed by the data that will.'),
        slide('clusters.webp', 'Pick clusters', 'Cluster selection with a maximum of three, and a Local tag on the current cluster.'),
        slide('cluster-limits.webp', 'Limits', 'Five states of the cluster selection dialog, with messages when no cluster is selected or the maximum is exceeded.', 1180, 'warning'),
        slide('cont-syncing.webp', 'Syncing', 'One cluster listed with its first sync in progress.'),
        slide('cont-three.webp', 'Up to three', 'Three clusters listed, each with its last synced time.', 1180, 'ok'),
        slide('cont-remove.webp', 'Remove', 'A confirmation that warns Prism Central might be left unprotected, and asks the admin to type Remove.', 1180, 'warning'),
      ]),
      h3('Point-in-Time: A Little More Setup, a Lot More History'),
      p('This one asks for more: a bucket, credentials, and how often to create a restore point. In return, the admin can go back up to 30 days. When something fails, the message says what probably caused it, how long to wait, and what to check.'),
      carousel('Point-in-Time Backup', [
        slide('pit-config.webp', 'Set up', 'Bucket location, authentication, and how often to create restore points.'),
        slide('pit-created.webp', 'Restore points', 'A bucket expanded to show how many restore points were created and how many failed.', 1180, 'ok'),
        slide('pit-failed-points.webp', 'Failed points', 'A list of failed restore points that can be downloaded as a PDF.', 1180, 'critical'),
        slide('pit-error.webp', 'Missed schedule', 'A missed backup with likely causes, a recommended wait, and the last successful backup.', 1180, 'critical'),
      ]),
    ),
    { type: 'divider' },
    section(
      h2('6. The Worst Day: Restoring When the Console Is Gone'),
      p(
        'Restore has an awkward problem: the obvious home for the button is the thing that’s down. So recovery starts in ',
        b('Prism Element'),
        ', the console built into every cluster. Its Prism Central widget turns red and offers “Restore Now”, right where an admin would look next.',
      ),
      carousel('Where Recovery Starts', [
        slide('pe-dashboard.webp', 'The first sign', 'Prism Element dashboard with the Prism Central widget showing Disconnected and a Restore Now link.', 1180, 'critical'),
        slide('restore-choice.webp', 'Which way back?', 'Two restore options: from Continuous Backups or from Point-in-Time Backups.'),
        slide('restore-info.webp', 'Before you begin', 'A dialog explaining what will be restored and what to check first.'),
      ]),
      h3('Two Ways In, One Way Through'),
      p('Restoring from a continuous backup takes six steps, and point-in-time takes seven. The extra step is choosing the moment. That is the step history on clusters would have added to every fast recovery.'),
      carousel('Choosing the Backup', [
        slide('restore-active.webp', 'Still running', 'A message that this Prism Central is currently active and doesn’t need restoring, with the option to restore a different one.'),
        slide('restore-cont-source.webp', 'Continuous: source', 'Choosing a cluster by its last synced time.'),
        slide('restore-pit-connect.webp', 'Point-in-time: connect', 'Entering bucket details and credentials.'),
        slide('restore-pit-source.webp', 'Point-in-time: source', 'Choosing which Prism Central to restore from the backups in the bucket.'),
        slide('restore-pit-point.webp', 'Point-in-time: moment', 'Choosing a date and a restore point.'),
        slide('restore-pit-calendar.webp', 'Going back in time', 'A calendar that shows how many restore points each day has.'),
      ]),
      p('From there, both paths are the same. Restoring Prism Central is close to installing it, so I proposed building on the existing installation APIs instead of a new workflow. Engineering had less to build, and admins got a flow they had seen before, with details filled in from the backup.'),
      p('Once the restore starts, the admin has one question: is it back yet? Progress stays on the page, and a second restore can’t be started by accident. Then there are three ways it can end, including the one in between, where Prism Central is back but some services may still need a manual install or upgrade.'),
      carousel('Bringing It Back', [
        slide('restore-progress.webp', 'In progress', 'The restore page at 50 percent, with a notification linking to progress details. Restore Now is disabled because a restore is already running.'),
        slide('restore-success.webp', 'Restored', 'The restore page with a notification that Prism Central was restored successfully.', 1180, 'ok'),
        slide('restore-warning.webp', 'Restored, with a warning', 'The restore page with a warning that Prism Central is restored but some services might need to be installed or upgraded manually.', 1180, 'warning'),
        slide('restore-failed.webp', 'Failed', 'The restore page with an error that Prism Central failed to restore, linking to details.', 1180, 'critical'),
      ]),
    ),
    { type: 'divider' },
    section(
      h2('7. Testing: What Worked, and What We Didn’t Ship'),
      p(
        'We demoed the design to more than 200 Nutanix Technology Champions, and ran usability and A/B testing at .NEXT, where it scored ',
        b('6.6 out of 7'),
        '. One Demo Day attendee called it “very intuitive and clean”.',
      ),
      table(
        'What we learned',
        ['What we tested', 'What we heard', 'What it confirmed'],
        [
          ['Summary page', 'People liked the quick, high-level status.', 'The first question is “am I protected?”'],
          ['A dedicated page or a Settings widget', 'The dedicated page won. It was easier to find.', 'Backup deserves its own place, though it is still inside Settings.'],
          ['“Local” tag', 'A nice touch.', 'Small labels can prevent big mistakes.'],
          ['Calendar for going back in time', 'Quick and easy, with a lot of value.', 'History earns its extra step when someone asks for it.'],
        ],
      ),
      h3('The North Star We Left on the Table'),
      p('I also explored a bigger idea: one Prism Central Resiliency page that drew scale-out, continuous, and point-in-time backups as a single live map. It told the whole story in one picture, and we took it through testing with UX.'),
      carousel('North Star Exploration', [
        slide('northstar-1.webp', 'The whole picture', 'A map linking Prism Central to three clusters and two buckets, with one failed connection.'),
        slide('northstar-2.webp', 'Expanded', 'The same map with all three scaled-out Prism Central VMs shown.'),
      ]),
      p(
        'It never shipped, and I think that was right. The feature was already simple. The map took more effort to read than the thing it was explaining. ',
        link('In scale-out', SCALE_OUT_PATH),
        ', a diagram earned its place because the admin was building something they had to picture. Here, they were checking something.',
      ),
      table(
        'Same idea, opposite answer',
        ['', 'Scale-out', 'Backup and restore'],
        [
          ['The admin’s question', 'What am I building?', 'Am I protected?'],
          ['How many parts to picture', 'Three VMs, clusters, and networks, under one address', 'Two backups, each working or not'],
          ['How often they look', 'Once, before a permanent change', 'Regularly, at a glance'],
          ['What works', 'A live diagram', 'Two cards with a status'],
        ],
      ),
    ),
    { type: 'divider' },
    section(
      h2('8. Did the Bet Hold?'),
      p('So far, yes. Leaving point-in-time out of clusters was the decision most likely to come back as a complaint, so it is the one we watched.'),
      table(
        'The hypothesis, checked',
        ['Stage', 'What we saw'],
        [
          ['What we believed', 'An admin who backs up to a cluster wants the latest safe copy, and nothing more to decide.'],
          ['In testing', 'With only these two types on offer, the design scored 6.6 out of 7.'],
          ['After release', 'Customers haven’t asked for point-in-time backups on clusters.'],
          ['What they asked for instead', 'More places to keep point-in-time backups, and an easier way to find the feature.'],
          ['Where that leaves us', 'The hypothesis holds so far. A lack of requests isn’t proof, so we keep listening.'],
        ],
      ),
      p(
        b('Customers wanted more of the model, not a different one.'),
        ' The first request has shipped: ',
        link('Nutanix Objects and adjustable schedules', OBJECTS_BLOG),
        ', then ',
        link('other S3-compatible storage', PCBR_DEEP_DIVE),
        '. Continuous backup still keeps only the latest copy.',
      ),
      h3('The Second Request: Help Me Find It'),
      p('Protection only works if people turn it on. I went back to the drawing board to raise awareness without getting in the way, and explored two moments where a reminder would feel useful.'),
      carousel('Making It Easier to Find', [
        slide('widget-before.webp', 'Widget today', 'The existing Prism Central widget shows only OK or Disconnected.', 1180, 'warning'),
        slide('widget-after.webp', 'Widget, redesigned', 'The redesigned widget prompts the admin to back up when no backup is configured.', 1180, 'ok'),
        slide('install-nudge.webp', 'During installation', 'Continuous backup is switched on by default while installing Prism Central.'),
      ]),
    ),
    { type: 'divider' },
    section(
      h2('9. One Resiliency Story'),
      p('Two projects, one promise: customers can depend on the console that runs everything else. Together, they answer the worries that were holding Prism Central back.'),
      table(
        'What enterprise-ready means now',
        ['The worry', 'The answer', 'Where it stands'],
        [
          ['“What if a node fails?”', 'Single-cluster scale-out keeps the console running.', [{ t: 'Live · ' }, link('Part 1', SCALE_OUT_PATH)]],
          ['“What if a whole cluster fails?”', 'Continuous backup brings the console back in about two hours. Multi-cluster scale-out is designed to avoid the outage.', 'Backup live · Multi-cluster in backend testing'],
          ['“What if we lose the site?”', 'Point-in-time backups live away from it.', 'Live · Part 2'],
          ['“What if it’s ransomware or data loss?”', 'Go back up to 30 days, to before it happened.', 'Live · Part 2'],
          ['“Do we still need another tool for this?”', 'No. Both are built in, with no additional license.', 'Live · Both parts'],
        ],
      ),
      { type: 'button', label: 'Part 1: Making Prism Central Enterprise-Ready', href: SCALE_OUT_PATH, variant: 'filled' },
    ),
    { type: 'divider' },
    section(
      h2('10. What I Took Away'),
      {
        type: 'columns',
        variant: 'cards',
        gap: 18,
        cols: [
          card('Leave Out the Obvious', 'The strongest decision here was a missing option. It made everything around it simpler.', 330),
          card('Name the Promise', 'People choose what a feature does for them, not where it keeps its files.', 330),
          card('A Picture Isn’t Always Clearer', 'The approach that made scale-out work was the wrong one here. The question decides the format.', 330),
        ],
      },
      {
        type: 'callout',
        icon: { src: '/assets/img/5da835a28d.webp', size: 54 },
        blocks: [
          { type: 'heading', level: 4, runs: [b('What I’d do differently')] },
          p('I’d design for discovery from the start. We made backup easy to use and then had to work out how to help people find it. For a feature that only matters if it’s switched on before the bad day, that belonged in the first release.'),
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
