import type { Block } from '../types'

type CarouselBlock = Extract<Block, { type: 'carousel' }>

/** 1. How in-place cluster conversion works under the hood (Section 7) */
export const carouselUnderTheHood: CarouselBlock = {
  type: 'carousel',
  title: 'Under the Hood',
  eyebrow: 'Step-by-step walkthrough of zero-swing-hardware in-place conversion',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow01-01-1_32.png?v=2',
      alt: 'Starting Nutanix cluster running VMware ESXi across three nodes with VMs',
      w: 2072,
      h: 1156,
      badge: 'Step 1 · Starting State',
      badgeTone: 'info',
      stepLabel: 'ESXi Cluster',
      title: 'A Nutanix cluster running ESXi hypervisor',
      description:
        'Three physical nodes run VMware ESXi with live production VMs distributed across the cluster, with no spare swing hardware available.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-02-1_45.png?v=2',
      alt: 'Evacuating first VM off Node 1 onto sibling ESXi nodes',
      w: 2072,
      h: 1156,
      badge: 'Step 2 · Evacuate Node',
      badgeTone: 'info',
      stepLabel: 'Evacuate VM 1',
      title: 'Live-evacuate VMs off the first node',
      description:
        'Before touching the hypervisor on Node 1, Move evacuates its running VMs one by one onto surviving sibling nodes.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-03-1_59.png?v=2',
      alt: 'Completing VM evacuation so Node 1 is empty',
      w: 2072,
      h: 1156,
      badge: 'Step 3 · Node Empty',
      badgeTone: 'info',
      stepLabel: 'Node Drained',
      title: 'Drain remaining VMs so Node 1 can enter maintenance',
      description:
        'Once all workloads have cleared Node 1, the host is safely isolated while applications keep running uninterrupted on Nodes 2 and 3.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-04-1_73.png?v=2',
      alt: 'Uninstalling ESXi hypervisor from the drained node',
      w: 2072,
      h: 1156,
      badge: 'Step 4 · Re-Image',
      badgeTone: 'warning',
      stepLabel: 'Uninstall ESXi',
      title: 'Uninstall ESXi from the drained host',
      description:
        'The system strips VMware ESXi from the isolated node while keeping underlying Nutanix storage data intact.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-05-1_87.png?v=2',
      alt: 'Installing Nutanix AHV hypervisor onto Node 1',
      w: 2072,
      h: 1156,
      badge: 'Step 5 · Install AHV',
      badgeTone: 'ok',
      stepLabel: 'Install AHV',
      title: 'Install Nutanix AHV in place',
      description:
        'Node 1 boots cleanly with AHV installed, creating the first native AHV landing zone inside the same physical cluster.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-06-1_101.png?v=2',
      alt: 'Migrating first VM back onto the converted AHV node',
      w: 2072,
      h: 1156,
      badge: 'Step 6 · Convert VMs',
      badgeTone: 'info',
      stepLabel: 'Move VM Back',
      title: 'Move prepared VMs onto the AHV node',
      description:
        'VMs prepared with Nutanix Guest Tools begin migrating back onto the newly converted AHV host.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-07-1_115.png?v=2',
      alt: 'Completing VM move onto the converted AHV node',
      w: 2072,
      h: 1156,
      badge: 'Step 7 · Rebalance',
      badgeTone: 'info',
      stepLabel: 'Rebalance VMs',
      title: 'Restore balanced workload placement on AHV',
      description:
        'Additional VMs land on Node 1, freeing up capacity so the next ESXi host can be drained safely.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-08-1_129.png?v=2',
      alt: 'Repeating rolling conversion node by node across the cluster',
      w: 2072,
      h: 1156,
      badge: 'Step 8 · Rolling Wave',
      badgeTone: 'info',
      stepLabel: 'Repeat Nodes',
      title: 'Repeat the rolling cycle for every remaining node',
      description:
        'The same drain, re-image, and return sequence repeats across each node in staged waves without requiring external swing gear.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow01-09-1_143.png?v=2',
      alt: 'Completed Nutanix cluster running AHV across all nodes',
      w: 2072,
      h: 1156,
      badge: 'Step 9 · Complete',
      badgeTone: 'ok',
      stepLabel: 'AHV Cluster',
      title: 'A fully converted Nutanix AHV cluster',
      description:
        'All three hosts and their workloads now run natively on AHV using the exact same hardware, eliminating millions in swing-cluster costs.',
    },
  ],
}

/** 2. Visual Staging Builder: Default Order, Reset & Stage Navigation (Section 8.2 + Quick Read Decision 02) */
export const carouselStagingOverview: CarouselBlock = {
  type: 'carousel',
  title: 'Visual Staging Builder',
  eyebrow: 'Default order review, custom reset, and fast stage navigation',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow02-01-17_47.png?v=2',
      alt: 'Visual Staging Builder opening with a system-generated default stage order across 9 stages, 6 hosts, and 1,000 VMs',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Default Order',
      badgeTone: 'ok',
      stepLabel: 'Default Order',
      title: 'Start in calm review mode, not from a blank canvas',
      description:
        'Move analyzes cluster topology and proposes a safe 9-stage default plan across all 6 hosts and 1,000 VMs, complete with inline Add a Pause checkpoints between waves.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow02-02-17_52.png?v=2',
      alt: 'Clear default Order action highlighted to switch from auto-generated staging to custom planning',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Custom Override',
      badgeTone: 'info',
      stepLabel: 'Clear Default',
      title: 'One-click reset when custom sequencing is required',
      description:
        'Admins with strict application dependencies can clear the default order at any time to craft bespoke conversion waves from scratch.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow02-03-17_59.png?v=2',
      alt: 'Left-rail Navigate Stages anchor list for jumping quickly across long multi-stage plans',
      w: 2020,
      h: 1402,
      badge: 'Step 3 · Scale Navigation',
      badgeTone: 'info',
      stepLabel: 'Stage Jump Rail',
      title: 'Sticky stage rail eliminates endless scrolling',
      description:
        'A persistent Navigate Stages sidebar lets admins jump directly between waves in large plans without losing spatial orientation.',
    },
  ],
}

/** 3. Visual Staging Builder: Blank Slate & Auto-Appended Stages (Section 8.2) */
export const carouselStagingBlankSlate: CarouselBlock = {
  type: 'carousel',
  title: 'Custom Stage Creation',
  eyebrow: 'Building a conversion sequence from a blank slate with zero wasted clicks',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow03-01-26_108.png?v=2',
      alt: 'Blank Stage 1 ready to add hosts or VMs after clearing the default order',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Blank Slate',
      badgeTone: 'info',
      stepLabel: 'Empty Stage 1',
      title: 'Clear the default order to build wave by wave',
      description:
        'Clearing the auto-generated sequence drops the admin into a clean Stage 1 card with direct Add a Host and Add VMs actions.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow03-02-26_114.png?v=2',
      alt: 'Add Hosts in Stage 1 modal showing host IP, hypervisor, memory, CPU, storage, and VM count',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Host Picker',
      badgeTone: 'info',
      stepLabel: 'Select Host',
      title: 'Pick hosts with full capacity and VM-density context',
      description:
        'The host modal surfaces Memory, CPU, Storage, and VM count per host so admins can pick the lowest-risk canary host first.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow03-03-26_121.png?v=2',
      alt: 'Stage 1 populated with Host-1 and Stage 2 automatically appended below with a high-availability recommendation',
      w: 2020,
      h: 1402,
      badge: 'Step 3 · Auto-Next Stage',
      badgeTone: 'ok',
      stepLabel: 'Auto-Added Stage',
      title: 'Next empty stage appears automatically with HA guardrails',
      description:
        'As soon as Host-1 lands in Stage 1, Stage 2 is appended automatically to save a click, paired with an inline reminder to convert two hosts early for high availability.',
    },
  ],
}

/** 4. Metadata-Driven Bulk Selection & Pause Checkpoints (Section 8.2) */
export const carouselBulkFilter: CarouselBlock = {
  type: 'carousel',
  title: 'Bulk Selection & Pauses',
  eyebrow: 'Filtering 1,000+ VMs by infrastructure metadata and inserting wave checkpoints',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow04-01-26_162.png?v=2',
      alt: 'Clicking Add VMs inside Stage 2 of the Visual Staging Builder',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Add VMs',
      badgeTone: 'info',
      stepLabel: 'Open VM Picker',
      title: 'Launch bulk VM selection directly from any stage',
      description:
        'Admins populate Stage 2 straight from the stage card without leaving their sequence context.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow04-02-26_168.png?v=2',
      alt: 'Add VMs modal with right-hand Filters panel for VM Name, VM State, Host Name, ESXi Group, and VM Tag',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Metadata Query',
      badgeTone: 'info',
      stepLabel: 'Filter 1,000 VMs',
      title: 'Query by ESXi Group, VM Tag, Host, or Power State',
      description:
        'Because admins think in workload groups rather than raw IP lists, infrastructure-native filters narrow 1,000+ VMs into a target batch in seconds.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow04-03-26_175.png?v=2',
      alt: 'Stage 2 populated with 6 SQLDB VMs and an active Pause checkpoint inserted between Stage 1 and Stage 2',
      w: 2020,
      h: 1402,
      badge: 'Step 3 · Canary Pause',
      badgeTone: 'ok',
      stepLabel: 'Insert Pause',
      title: 'Drop Pause checkpoints between any two waves',
      description:
        'Once VMs land in Stage 2, a single click inserts a Pause barrier so conversion halts automatically after Stage 1 until the team verifies application health.',
    },
  ],
}

/** 5. Non-Destructive Stage Micro-Interactions (Section 8.2) */
export const carouselStageActions: CarouselBlock = {
  type: 'carousel',
  title: 'Stage Restructuring',
  eyebrow: 'Reordering, swapping, or editing waves without rebuilding the plan',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow05-01-34_2134.png?v=2',
      alt: 'Stage-level Actions dropdown menu exposing Move Stage, Swap Stage, and Delete Stage',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Stage Menu',
      badgeTone: 'info',
      stepLabel: 'Stage Actions',
      title: 'Explicit stage-level actions replace fragile drag-and-drop',
      description:
        'Every collapsible stage exposes deterministic Actions (Move, Swap, Remove) that scale effortlessly to dozens of stages and stay fully keyboard-accessible.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow05-02-34_2140.png?v=2',
      alt: 'Move Stage 2 and Swap Stage 2 popovers showing explicit preview summaries before applying changes',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Preview Impact',
      badgeTone: 'ok',
      stepLabel: 'Move & Swap',
      title: 'Move before/after or swap stages with clear impact previews',
      description:
        'Inline confirmation banners state the exact result ("Stage 2 will be moved before Stage 20") before anything shifts, removing anxiety during late-stage edits.',
    },
  ],
}

/** 6. Fully Automatic VM Preparation Flow (Section 8.3) */
export const carouselAutoPrep: CarouselBlock = {
  type: 'carousel',
  title: 'Automatic VM Preparation',
  eyebrow: 'Bulk credential-based preparation paired with full script transparency',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow06-01-34_2277.png?v=2',
      alt: 'Step 5 Prepare VMs configured in Automatic mode with shared credentials and Retain Static IP enabled',
      w: 2020,
      h: 1800,
      badge: 'Step 1 · Automatic Mode',
      badgeTone: 'info',
      stepLabel: 'Configure Auto',
      title: 'Fast bulk preparation with common credentials',
      description:
        'Admins retain static IPs and enter common OS credentials once so Move can strip VMware tools and install Nutanix Guest Tools across hundreds of VMs automatically.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow06-02-34_2283.png?v=2',
      alt: 'View Scripts modal displaying the exact Windows PowerShell and Linux commands Move will execute',
      w: 2020,
      h: 1800,
      badge: 'Step 2 · Glass-Box Audit',
      badgeTone: 'ok',
      stepLabel: 'Inspect Scripts',
      title: 'View exact Windows and Linux scripts before execution',
      description:
        'Exposing the exact PowerShell and Linux commands upfront lets security and ops teams audit every guest change before clicking Prepare VMs.',
    },
  ],
}

/** 7. Mixed Mode Per-VM Override (Section 8.3 + Quick Read Decision 03) */
export const carouselMixedMode: CarouselBlock = {
  type: 'carousel',
  title: 'Mixed Mode Preparation',
  eyebrow: 'Solving the federal compliance deadlock via progressive disclosure',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow07-01-38_2318.png?v=2',
      alt: 'Prepare VMs step showing Change Settings entry point to override preparation mode for individual VMs',
      w: 2020,
      h: 1832,
      badge: 'Step 1 · Default Clean Path',
      badgeTone: 'info',
      stepLabel: 'Override Entry',
      title: 'Start in Automatic without a noisy upfront mode picker',
      description:
        '80% of accounts never need hybrid prep. Compliance-sensitive admins click Change Settings only when specific High-Value Asset VMs require manual handling.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow07-02-38_2324.png?v=2',
      alt: 'Change Settings for Individual VMs modal overriding specific VM rows from Automatic to Manual',
      w: 2020,
      h: 1832,
      badge: 'Step 2 · Per-VM Override',
      badgeTone: 'warning',
      stepLabel: 'Per-VM Table',
      title: 'Flip individual High-Value Asset rows to Manual',
      description:
        'Admins switch restricted VMs to Manual, customize per-VM credentials or static-IP rules, and access scripts per row while the rest of the fleet stays Automatic.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow07-03-38_2331.png?v=2',
      alt: 'Prepare VMs summary automatically updating to Mixed mode with a distribution table showing 54 Automatic and 16 Manual VMs',
      w: 2020,
      h: 1832,
      badge: 'Step 3 · Hybrid Summary',
      badgeTone: 'ok',
      stepLabel: 'Mixed Summary',
      title: 'Mixed Mode activates invisibly with a clear distribution table',
      description:
        'Once overrides are saved, Move shifts to Mixed mode, summarizes the exact Automatic vs. Manual split (54 vs. 16), and gates launch on a manual script acknowledgement.',
    },
  ],
}

/** 8. Inline Diagnostics & Edit-and-Retry Recovery (Section 8.3) */
export const carouselPrepDiagnostics: CarouselBlock = {
  type: 'carousel',
  title: 'Inline Prep Diagnostics',
  eyebrow: 'Non-blocking VM preparation progress and in-context Edit & Retry recovery',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow08-01-42_2374.png?v=2',
      alt: 'Clicking Prepare VMs after acknowledging manual scripts inside Step 5',
      w: 2020,
      h: 1696,
      badge: 'Step 1 · Trigger Prep',
      badgeTone: 'info',
      stepLabel: 'Start Prep',
      title: 'Kick off preparation directly inside the wizard',
      description:
        'Once the admin confirms manual scripts have run on applicable VMs, Prepare VMs activates to begin automated guest-tool injection.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow08-02-42_2386.png?v=2',
      alt: 'Inline VM Preparation progress card at 50% with non-blocking message and View Preparation Details link',
      w: 2020,
      h: 1696,
      badge: 'Step 2 · Live Progress',
      badgeTone: 'info',
      stepLabel: '50% In Progress',
      title: 'Non-blocking progress bar with deep-dive link',
      description:
        'Progress updates inline while explicitly reassuring admins that closing the window will not abort background preparation.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow08-03-42_2393.png?v=2',
      alt: 'VM Preparation progress bar surfacing Preparation Failed for some VMs with View Preparation Details link',
      w: 2020,
      h: 1696,
      badge: 'Step 3 · Partial Failure',
      badgeTone: 'critical',
      stepLabel: 'Partial Failure',
      title: 'Pinpoint failures without throwing away the wizard',
      description:
        'Instead of a dead-end error forcing a restart, the inline card flags partial failures and routes straight to per-VM diagnostics.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow08-04-42_2380.png?v=2',
      alt: 'VM Preparation Details modal showing per-VM Completed, Failed, In Progress, and Queued statuses with inline Edit and Retry actions',
      w: 2020,
      h: 1696,
      badge: 'Step 4 · Edit & Retry',
      badgeTone: 'warning',
      stepLabel: 'Edit & Retry',
      title: 'Inspect exact failure causes and fix credentials in place',
      description:
        'Hovering a Failed row reveals the exact error log (such as an invalid password), while inline Edit and Retry buttons recover only the failed VMs without losing wizard state.',
    },
  ],
}

/** 9. State-to-Action Mapping (Plan Level & Stage Level) (Section 8.4) */
export const carouselStateActions: CarouselBlock = {
  type: 'carousel',
  title: 'State-to-Action Matrix',
  eyebrow: 'Deterministic allowed actions mapped across Plan and Stage finite states',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow09-01-42_2454.png?v=2',
      alt: 'Conversion Plan level State Diagram and allowed actions from Saved as Draft through In Progress, Failed, and Awaiting Confirmation',
      w: 2072,
      h: 1238,
      badge: 'Level 1 · Plan Scope',
      badgeTone: 'ok',
      stepLabel: 'Plan-Level States',
      title: 'Conversion Plan state diagram and allowed actions',
      description:
        'Co-designed with backend engineering to define exact user actions in every plan state: Draft (Start/Edit/Delete), In Progress (Rollback), and Failed (Edit Plan or Rollback Cluster).',
    },
    {
      src: '/assets/img/move-in-place-flows/flow09-02-42_2511.png?v=2',
      alt: 'Individual Stage level State Diagram and allowed actions depending on whether a failed entity is selected',
      w: 2072,
      h: 1238,
      badge: 'Level 2 · Stage Scope',
      badgeTone: 'info',
      stepLabel: 'Stage-Level States',
      title: 'Individual Stage state diagram and contextual actions',
      description:
        'Within a failed stage, available controls adapt strictly to selection state: Edit Plan when no entity is selected, or surgical Retry and Skip once a failed VM or host is checked.',
    },
  ],
}

/** 10. Draft State: Asynchronous Planning (Section 8.4) */
export const carouselDraftState: CarouselBlock = {
  type: 'carousel',
  title: 'Draft Lifecycle State',
  eyebrow: 'Asynchronous planning before and after conversion stages are finalized',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow10-01-70_257.png?v=2',
      alt: 'Saved as Draft plan before stages are created, with Start Conversion disabled and Edit or Delete enabled',
      w: 2020,
      h: 1402,
      badge: 'Draft · Incomplete',
      badgeTone: 'warning',
      stepLabel: 'Pre-Stage Draft',
      title: 'Saved as Draft before stages are created',
      description:
        'Admins can save work-in-progress plans early; Start Conversion stays safely disabled until staging is complete, leaving only Edit and Delete active.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow10-02-70_264.png?v=2',
      alt: 'Saved as Draft plan with 8 stages (6 Hosts, 1,000 VMs) configured and Start Conversion unlocked',
      w: 2020,
      h: 1402,
      badge: 'Draft · Ready to Launch',
      badgeTone: 'ok',
      stepLabel: 'Staged Draft',
      title: 'Saved as Draft after all 8 stages are validated',
      description:
        'Once 6 hosts and 1,000 VMs are staged on Friday, Start Conversion unlocks cleanly so the on-call team can launch with one click during Saturday’s maintenance window.',
    },
  ],
}

/** 11. Active State: Glass-Box Per-Node Monitoring (Section 8.4) */
export const carouselActiveState: CarouselBlock = {
  type: 'carousel',
  title: 'Active Glass-Box Monitoring',
  eyebrow: 'Non-blocking conversion dashboard with granular stage and VM telemetry',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow11-01-71_273.png?v=2',
      alt: 'Cluster Conversion Summary showing live In Progress status with Stage 4 conversion underway',
      w: 2020,
      h: 1402,
      badge: 'Active · Summary View',
      badgeTone: 'info',
      stepLabel: 'Summary Dashboard',
      title: 'Non-blocking overview while conversion runs',
      description:
        'Admins can leave the browser or manage other clusters and return anytime to see exact stage status ("Stage 4 conversion is in progress") and elapsed runtime.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow11-02-71_279.png?v=2',
      alt: 'Cluster Conversion Status deep-dive showing completed stages, active Stage 4 per-VM progress table, and a Show Completed Stages toggle',
      w: 2020,
      h: 1402,
      badge: 'Active · Deep-Dive',
      badgeTone: 'ok',
      stepLabel: 'Per-VM Telemetry',
      title: 'Expand active stages and hide completed noise',
      description:
        'Drilling into the plan reveals live per-VM hypervisor status inside Stage 4, upcoming pause barriers, and a Show/Hide Completed Stages toggle to keep focus sharp.',
    },
  ],
}

/** 12. Exception State: Mid-Flight Failure Recovery (Section 8.4) */
export const carouselExceptionState: CarouselBlock = {
  type: 'carousel',
  title: 'Exception Recovery',
  eyebrow: 'Surfacing exact stage failures and dedicated mitigation actions mid-flight',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow12-01-74_7878.png?v=2',
      alt: 'Cluster Conversion Summary flagging Failed status on Stage 4 VMs with Edit Plan and Rollback Cluster actions',
      w: 2020,
      h: 1402,
      badge: 'Exception · Plan Alert',
      badgeTone: 'critical',
      stepLabel: 'Failure Summary',
      title: 'Immediate failure visibility at the summary level',
      description:
        'When a conversion step fails, the summary row names the exact stage affected and unlocks plan-level Edit and Rollback Cluster recovery options.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow12-02-74_7944.png?v=2',
      alt: 'Deep-dive status view showing Stage 4 Failed, SQLDB-2 checked, and dedicated Retry, Continue, Edit, and Rollback toolbar actions',
      w: 2020,
      h: 1402,
      badge: 'Exception · Surgical Fix',
      badgeTone: 'warning',
      stepLabel: 'Mitigation Toolbar',
      title: 'Isolate the failed VM and act without scrapping the run',
      description:
        'Selecting the failed SQLDB-2 row lights up dedicated Retry, Continue, Edit, and Rollback controls so admins resolve the single roadblock while preserving all completed stages.',
    },
  ],
}

/** 13. Full Cluster Rollback Flow (Section 8.5) */
export const carouselFullRollback: CarouselBlock = {
  type: 'carousel',
  title: 'Full Cluster Rollback',
  eyebrow: 'End-to-end safety net from typed confirmation through rollback error recovery',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow13-01-74_9680.png?v=2',
      alt: 'Selecting Rollback Cluster from the failed conversion plan overflow menu',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Trigger',
      badgeTone: 'warning',
      stepLabel: 'Trigger Rollback',
      title: 'Initiate Full Cluster Rollback from the plan menu',
      description:
        'When a critical failure demands a full reset, admins trigger Rollback Cluster directly from the failed plan’s action menu.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow13-02-74_9746.png?v=2',
      alt: 'Rollback Cluster confirmation modal listing exact reverse-order effects and requiring typed confirm input',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Guardrail',
      badgeTone: 'critical',
      stepLabel: 'Typed Confirm',
      title: 'Explicit impact checklist and typed confirmation',
      description:
        'Before reverting anything, the modal explains that only converted stages roll back in reverse order without pauses, gated behind typing "confirm".',
    },
    {
      src: '/assets/img/move-in-place-flows/flow13-03-74_9814.png?v=2',
      alt: 'Cluster Conversion Summary displaying live Cluster Rollback in progress on Stage 6',
      w: 2020,
      h: 1402,
      badge: 'Step 3 · Active Rollback',
      badgeTone: 'info',
      stepLabel: 'In Progress',
      title: 'Live rollback progress in the main dashboard',
      description:
        'The summary row shifts seamlessly into Cluster Rollback in progress, reporting the exact stage currently reverting back to ESXi.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow13-04-74_9882.png?v=2',
      alt: 'Cluster Rollback Status deep-dive filtering strictly to previously converted stages and live VM rollback status',
      w: 2020,
      h: 1402,
      badge: 'Step 4 · Stage Telemetry',
      badgeTone: 'info',
      stepLabel: 'Monitor Stages',
      title: 'Glass-box view scoped only to converted stages',
      description:
        'Drilling into Cluster Rollback Status shows only stages previously converted to AHV, tracking every VM as it moves safely back to ESXi.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow13-05-74_9950.png?v=2',
      alt: 'Rollback Failed on Stage 3 Host-1 with Retry and Continue recovery buttons enabled',
      w: 2020,
      h: 1402,
      badge: 'Step 5 · Edge Recovery',
      badgeTone: 'critical',
      stepLabel: 'Rollback Error',
      title: 'Even rollback failures have a clean recovery path',
      description:
        'If an individual host fails during rollback (Stage 3 Host-1), the exact same Retry and Continue controls let admins recover without ever stranding the cluster.',
    },
  ],
}

/** 14. Smart Default Placement After Selective VM Rollback (Section 8.5) */
export const carouselSelectiveRollback: CarouselBlock = {
  type: 'carousel',
  title: 'Post-Rollback Smart Defaults',
  eyebrow: 'Removing scheduling fatigue during an incident while preserving full editability',
  layout: 'wide',
  hideCopy: true,
  slides: [
    {
      src: '/assets/img/move-in-place-flows/flow14-01-78_6346.png?v=2',
      alt: 'Selective VM rollback completed inside Stage 4 before notifying the admin of automatic stage reassignment',
      w: 2020,
      h: 1402,
      badge: 'Step 1 · Selective Rollback',
      badgeTone: 'info',
      stepLabel: 'Rollback Done',
      title: 'Revert only misbehaving VMs, leave healthy waves intact',
      description:
        'After selectively rolling back specific VMs from Stage 4, the rest of the converted cluster stays untouched rather than forcing a full reset.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow14-02-78_6412.png?v=2',
      alt: 'Informational banner confirming rolled-back VMs were shifted to subsequent stages based on available resources with a View and Edit link',
      w: 2020,
      h: 1402,
      badge: 'Step 2 · Smart Default',
      badgeTone: 'ok',
      stepLabel: 'Auto-Requeued',
      title: 'Auto-queue rolled-back VMs into later stages, zero modal tax',
      description:
        'Instead of interrupting a high-stress incident with a forced scheduling modal, Move automatically shifts rolled-back VMs into subsequent stages and informs the admin via a calm banner.',
    },
    {
      src: '/assets/img/move-in-place-flows/flow14-03-78_6479.png?v=2',
      alt: 'Viewing and editing Rolled back VMs modal showing 24 VMs auto-assigned across stages with per-VM Stage dropdowns',
      w: 2020,
      h: 1402,
      badge: 'Step 3 · Full Control',
      badgeTone: 'info',
      stepLabel: 'Optional Edit',
      title: 'Freedom to reassign any rolled-back VM on your own terms',
      description:
        'Clicking View and Edit Rolled-back VMs opens a focused table where admins can inspect all 24 auto-placed VMs and override any individual Stage assignment before resuming.',
    },
  ],
}
