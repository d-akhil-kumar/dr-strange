import type { CaseStudy } from './types'

// Generated from the published Figma site (cable-proud-04022221.figma.site).
const moveInPlaceQuick: CaseStudy = {
  slug: "move-in-place-quick-version",
  name: "Move-in-Place · Quick Read",
  accent: "#15792e",
  next: "flow-deployment",
  title: [
    { t: "Designing for ", b: 1 },
    { t: "Zero-Touch Trust", b: 1, c: "#15792e" },
    { t: ": Converting Live Infrastructure ", b: 1 },
    { t: "Without the Panic", b: 1, c: "#15792e" },
  ],
  blocks: [
    {
      type: "stack",
      gap: 30,
      blocks: [
        {
          type: "heading",
          level: 1,
          runs: [
            { t: "Designing for ", b: 1 },
            { t: "Zero-Touch Trust", b: 1, c: "#15792e" },
            { t: ": Converting Live Infrastructure ", b: 1 },
            { t: "Without the Panic", b: 1, c: "#15792e" },
          ],
          align: "center",
        },
        {
          type: "text",
          runs: [
            {
              t: "After Broadcom bought VMware, hundreds of Nutanix customers wanted off ESXi but wouldn't risk production to do it. I led the design of a ",
            },
            { t: "staged, observable, reversible conversion", c: "#15792e" },
            { t: " that runs on the hardware they already own." },
          ],
          align: "center",
        },
        {
          type: "toggle",
          items: [{label: "Quick Read", active: true}, {label: "Full Case Study", href: "/move-in-place-2"}],
        },
      ],
    },
    {
      type: "stack",
      gap: 30,
      blocks: [
        { type: "image", src: "/assets/img/e693189418.webp", alt: "", w: 1036, h: 559 },
        {
          type: "columns",
          gap: 143,
          cols: [
            {
              width: 250,
              blocks: [
                { type: "heading", level: 4, runs: [{t: "Role and Timelines", b: 1}] },
                {
                  type: "text",
                  runs: [{t: "Lead UX Designer, strategy, IA, interaction & systems"}],
                  weight: 500,
                },
                { type: "text", runs: [{t: "~ 1 Year - discovery to GA"}], weight: 500 },
              ],
            },
            {
              width: 250,
              blocks: [
                { type: "heading", level: 4, runs: [{t: "Collaborations", b: 1}] },
                { type: "text", runs: [{t: "UX Researcher"}], weight: 500 },
                { type: "text", runs: [{t: "Principal PM"}], weight: 500 },
              ],
            },
            {
              width: 250,
              blocks: [
                { type: "heading", level: 4, runs: [{t: "Collaborations (Engineering)", b: 1}] },
                { type: "text", runs: [{t: "Engineering Director"}], weight: 500 },
                { type: "text", runs: [{t: "Engineering Lead"}], weight: 500 },
              ],
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 30,
      blocks: [
        { type: "heading", level: 2, runs: [{t: "Business Impact", b: 1}] },
        {
          type: "columns",
          gap: 30,
          cols: [
            {
              width: 237,
              blocks: [
                { type: "tile", src: "/assets/img/7621d19dfd.webp", size: 168, icon: 128 },
                {
                  type: "heading",
                  level: 5,
                  runs: [{t: "Immediate Feature Adoption & Trust", b: 1}],
                  align: "center",
                },
                {
                  type: "text",
                  runs: [
                    { t: "During the Early Access (EA) release, customers " },
                    { t: "successfully completed 250+ cluster conversions", b: 1 },
                    {
                      t: ". This high adoption rate validated our \"Trust Architecture,\" proving we had successfully overcome the user's fear of the \"point of no return.”",
                    },
                  ],
                },
              ],
            },
            {
              width: 237,
              blocks: [
                { type: "tile", src: "/assets/img/d3441e5cc5.webp", size: 168, icon: 128 },
                {
                  type: "heading",
                  level: 5,
                  runs: [{t: "90% Uptick in AHV Adoption", b: 1}],
                  align: "center",
                },
                {
                  type: "text",
                  runs: [
                    { t: "By 2026, we have more than " },
                    { t: "4M VMs running on AHV (est.)", b: 1 },
                    { t: ", which has doubled in 2 years with an " },
                    { t: "average of conversion of 100 VMs every 2 weeks", b: 1 },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "tile", src: "/assets/img/3e9d1aa7f4.webp", size: 168, icon: 128 },
                { type: "heading", level: 5, runs: [{t: "Driving Revenue", b: 1}], align: "center" },
                {
                  type: "text",
                  runs: [
                    {
                      t: "The intuitive \"Blast Radius\" control and \"Surgical Rollback\" features instilled enough confidence to directly help ",
                    },
                    { t: "win a major enterprise deal.", b: 1 },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "tile", src: "/assets/img/9898ef464a.webp", size: 168, icon: 128 },
                {
                  type: "heading",
                  level: 5,
                  runs: [{t: "Platform Growth & Discoverability", b: 1}],
                  align: "center",
                },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    {
                      type: "text",
                      runs: [{t: "The launch drove a 17% overall uptick in Nutanix Move installations.", b: 1}],
                    },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "Furthermore, the Information Architecture overhaul, transitioning to the new Category First Home Screen, correlated with a ",
                        },
                        { t: "12% growth in secondary migrations (Files and Security Policies)", b: 1 },
                        { t: ", proving the business value of designing for discoverability." },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
          variant: "cards",
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 30,
      blocks: [
        {
          type: "heading",
          level: 2,
          runs: [{t: "The Challenge: The technology worked.", b: 1}, {t: " Trust didn't.", b: 1, c: "#15792e"}],
        },
        {
          type: "text",
          runs: [
            {
              t: "Nutanix already offered a one-click conversion. Admins ignored it and did the job by hand at the command line, because the tool couldn't answer the questions that mattered on a production cluster.",
            },
          ],
        },
        {
          type: "chips",
          items: [
            { runs: [{t: "Is my cluster ready?", i: 1}], bg: "#ffe3e3", color: "#d02550" },
            { runs: [{t: "What happens first?", i: 1}], bg: "#ffe3e3", color: "#d02550" },
            { runs: [{t: "What if a step fails?", i: 1}], bg: "#ffe3e3", color: "#d02550" },
            { runs: [{t: "Can I get back?", i: 1}], bg: "#ffe3e3", color: "#d02550" },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "text", runs: [{t: "Existing conversion methods:", b: 1}] },
            {
              type: "columns",
              gap: 30,
              cols: [
                {
                  width: 503,
                  blocks: [
                    { type: "image", src: "/assets/img/0290388fb9.webp", alt: "", w: 503, h: 168 },
                    {
                      type: "stack",
                      gap: 0,
                      blocks: [
                        { type: "text", runs: [{t: "Buy duplicate hardware", b: 1}] },
                        {
                          type: "list",
                          ordered: false,
                          items: [
                            {
                              runs: [
                                { t: "The Method: ", b: 1 },
                                {
                                  t: "Buy a second set of hardware (Swing Gear), migrate VMs there, wipe the original, and migrate back.",
                                },
                              ],
                              gap: 1,
                            },
                            {
                              runs: [
                                { t: "The Pain: ", b: 1 },
                                {
                                  t: "It is safe but expensive. It doubles the hardware cost just for a one time operation. This is expensive for many SMBs.",
                                },
                              ],
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  width: 503,
                  blocks: [
                    { type: "image", src: "/assets/img/f5bd8b25b4.webp", alt: "", w: 503, h: 168 },
                    {
                      type: "stack",
                      gap: 0,
                      blocks: [
                        { type: "text", runs: [{t: "Convert by hand", b: 1}] },
                        {
                          type: "list",
                          ordered: false,
                          items: [
                            {
                              runs: [
                                { t: "The Method: ", b: 1 },
                                {
                                  t: "Manually move VMs node-by-node, wipe the node, reinstall the OS, and move VMs back.",
                                },
                              ],
                              gap: 1,
                            },
                            {
                              runs: [
                                { t: "The Pain: ", b: 1 },
                                {
                                  t: "It costs $0 but carries maximum risk. There is no \"Undo\" button. If a script fails halfway, the node is bricked, and going back is a set of painful manual tasks.",
                                },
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
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 30,
      blocks: [
        { type: "heading", level: 2, runs: [{t: "Three decisions that made it work", b: 1}] },
        {
          type: "heading",
          level: 3,
          runs: [
            { t: "DECISION 01 · STRATEGY ", b: 1, c: "#15792e" },
            { t: "- Put conversion in Nutanix Move, not Prism Central", b: 1 },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "THE CALL", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Engineering preferred Prism, the daily management console, because it was cheaper to build. I argued for Move, the migration app: conversion is a one-time job, and admins already linked Move with leaving VMware.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "TRADE OFF", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "New APIs between Move and the cluster. I made the case to the Engineering Director with interview evidence.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "RESULT", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Prism stayed clean, conversion became a reason to install Move (+17%), and the Move redesign lifted other migrations (+12%).",
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: "divider" },
        {
          type: "stack",
          gap: 0,
          blocks: [
            {
              type: "text",
              runs: [
                { t: "The Strategic Redesign: ", b: 1 },
                {
                  t: "I undertook a complete overhaul of the Information Architecture to solve for Scalability and Discovery as illustrated below :",
                },
              ],
            },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  runs: [
                    { t: "From Flat to Hierarchical: ", b: 1 },
                    {
                      t: "I grouped capabilities by intent as \"Migration\" vs. \"Conversion\", creating a scalable bucket for future features.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: "image", src: "/assets/img/b590b66e4b.webp", alt: "", w: 1010, h: 518 },
        {
          type: "list",
          ordered: true,
          start: 2,
          items: [
            {
              runs: [
                { t: "Home Screen as a Directory:", b: 1 },
                {
                  t: " I introduced a dashboard-style entry point that creates a \"menu of services,\" instantly exposing undervalued features like Files Migration to every user. This also gave me a room to quickly educate about each capability and serve an ongoing migrations metric against each service.",
                },
              ],
            },
          ],
        },
        { type: "image", src: "/assets/img/5bc843e892.webp", alt: "", w: 1010, h: 683 },
      ],
    },
    {
      type: "stack",
      gap: 30,
      blocks: [
        {
          type: "heading",
          level: 3,
          runs: [
            { t: "DECISION 02 · TRUST ARCHITECTURE ", b: 1, c: "#15792e" },
            { t: "- Convert in stages, with an undo button", b: 1 },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "THE CALL", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "No all-or-nothing. Admins convert in stages with optional pauses between them, starting from an order the system proposes. Every plan can be rolled back, for the whole cluster or for individual VMs in case of errors/change in decisions.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "TRADE OFF", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Fear of the point of no return was the #1 blocker. Rollback became a P0 requirement, not a v2 feature.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "RESULT", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Planning 1, 000 VMs became a review task instead of a build task, and a failure only affects one stage.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: "divider" },
        {
          type: "list",
          ordered: true,
          items: [
            {
              runs: [{t: "Visual Staging Builder:", b: 1}],
              children: [
                {
                  type: "list",
                  ordered: true,
                  items: [
                    {
                      runs: [
                        {
                          t: "I designed a Stage-Based Orchestration model that forces Admins to think in \"safe batches.\"",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "Sequential Logic: ", b: 1 },
                        {
                          t: "Users can add VMs into defined stages (e.g. Stage 1: Dev Test → Stage 2: Non-Critical → Stage 3: Production).",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "The \"Pause\" Safety Net: ", b: 1 },
                        {
                          t: "I introduced optional \"Pauses\" between stages. If configured, the system halts automatically after the stage, forcing the Admin to verify stability before manually authorising the next wave. This turns a terrifying bulk operation into a series of controlled, manageable checkpoints.",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "The Default Order: ", b: 1 },
                        {
                          t: "That said, not all clusters are equally important and may not need equal, deliberate attention. We implemented an \"Auto-Generate Default Order\" logic. The system analyses the cluster and proposes a recommended order (e.g., separating dependencies), which the Admin can then tweak. This changed the user task from \"Creation\" (hard) to \"Review\" (easy).",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "embed",
          src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=17-47&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=17%3A47&embed-host=share",
          title: "Interactive Figma prototype",
          w: 1010,
          h: 750,
        },
        { type: "divider" },
        {
          type: "embed",
          src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=26-108&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A108&embed-host=share",
          title: "Interactive Figma prototype",
          w: 1010,
          h: 750,
        },
        { type: "divider" },
        {
          type: "list",
          ordered: true,
          start: 2,
          items: [
            {
              runs: [
                { t: "Undo Button : Confidence Through Reversibility:", b: 1 },
                {
                  t: "\nI designed the Rollback Workflow not just as a recovery tool but as a mechanism to encourage users to take the leap. Knowing there was an \"Escape Hatch\" increased their willingness to start the migration.\n\nwe decided to offer two levels of rollback:",
                },
              ],
            },
          ],
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              runs: [],
              children: [
                {
                  type: "list",
                  ordered: true,
                  items: [
                    {
                      runs: [
                        { t: "Full Cluster Rollback:", b: 1 },
                        {
                          t: "\nReverts the entire cluster to its pre-conversion state — ideal for critical failures or when a clean reset is needed.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "embed",
          src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=74-9680&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=74%3A9680&embed-host=share",
          title: "Interactive Figma prototype",
          w: 1010,
          h: 719,
        },
        {
          type: "list",
          ordered: true,
          items: [
            {
              runs: [],
              children: [
                {
                  type: "list",
                  ordered: true,
                  start: 2,
                  items: [
                    {
                      runs: [
                        { t: "Selective VM/Host Rollback:", b: 1 },
                        {
                          t: "\nAllows users to rollback specific VMs or hosts, offering granular control and minimizing disruption to unaffected components.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: "image", src: "/assets/img/7b68140e87.webp", alt: "", w: 1010, h: 701 },
      ],
    },
    {
      type: "stack",
      gap: 30,
      blocks: [
        {
          type: "heading",
          level: 3,
          runs: [
            { t: "DECISION 03 · FROM TESTING ", b: 1, c: "#15792e" },
            { t: "- Solve security vs. scale without adding a mode", b: 1 },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "FOUND", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Federal and banking customers couldn't share root credentials for sensitive VMs, so automatic prep was blocked. They couldn't prep 800 VMs by hand either.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "THE CALL", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Mixed Mode, hidden behind per-VM overrides. Everyone starts on Automatic. Only admins who need it ever see the split.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 40,
          cols: [
            { width: 123, blocks: [{type: "text", runs: [{t: "RESULT", b: 1}]}] },
            {
              width: 873,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Regulated customers became convertible, and the flow stayed simple for everyone else.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        { type: "divider" },
        {
          type: "stack",
          gap: 0,
          blocks: [
            { type: "text", runs: [{t: "Mixed Mode Strategy:", b: 1}] },
            {
              type: "text",
              runs: [
                { t: "The Design Decision - Progressive Disclosure: ", b: 1 },
                {
                  t: "The challenge was complexity. For the average user, \"Mixed Mode\" is confusing and unnecessary.",
                },
              ],
            },
            {
              type: "list",
              ordered: false,
              items: [
                {
                  runs: [
                    { t: "Hiding the Complexity: ", b: 1 },
                    {
                      t: "I decided not to present \"Mixed Mode\" as a third upfront option. The flow starts as \"Automatic\" by default.",
                    },
                  ],
                  gap: 1,
                },
                {
                  runs: [
                    { t: "On-Demand Power: ", b: 1 },
                    {
                      t: "\"Mixed Mode\" is only triggered if a user explicitly overrides the preparation method for a specific VM row. This keeps the interface clean for 80% of users while invisibly supporting the complex needs of the top 20%.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "embed",
          src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=38-2318&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=38%3A2318&embed-host=share",
          title: "Interactive Figma prototype",
          w: 1010,
          h: 949,
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 30,
      blocks: [
        { type: "image", src: "/assets/img/c4e2a53782.webp", alt: "", w: 128, h: 128 },
        {
          type: "heading",
          level: 3,
          runs: [{t: "Thank you for Reading! Want the Details?", b: 1}],
          align: "center",
        },
        { type: "text", runs: [{t: "Go through the full case study by clicking the below button."}] },
        { type: "button", label: "Go to Full Case Study", href: "/move-in-place-2", variant: "filled" },
      ],
    },
  ],
}

export default moveInPlaceQuick
