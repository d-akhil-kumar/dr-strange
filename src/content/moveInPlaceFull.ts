import type { CaseStudy } from './types'

// Generated from the published Figma site (cable-proud-04022221.figma.site).
const moveInPlaceFull: CaseStudy = {
  slug: "move-in-place-2",
  name: "Move-in-Place · Full Case Study",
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
          type: "stack",
          gap: 0,
          blocks: [
            {
              type: "text",
              runs: [
                {
                  t: "When Broadcom's VMware acquisition pushed thousands of customers to rethink their hypervisor, the technology to switch already existed. ",
                },
                { t: "The confidence didn't", c: "#15792e" },
                { t: "." },
              ],
              align: "center",
            },
            { type: "spacer" },
            {
              type: "text",
              runs: [
                {
                  t: "I led the design of a guided, reversible workflow that let administrators convert production clusters from ESXi to AHV on the hardware they already owned.",
                },
              ],
              align: "center",
            },
          ],
          align: "center",
        },
        {
          type: "toggle",
          items: [
            { label: "Quick Read", href: "/move-in-place-quick-version" },
            { label: "Full Case Study", active: true },
          ],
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
              width: 232,
              blocks: [
                { type: "heading", level: 4, runs: [{t: "Role and Timelines", b: 1}] },
                {
                  type: "text",
                  runs: [{t: "Lead UX Designer, strategy, IA, interaction & systems"}],
                  weight: 500,
                },
                { type: "text", runs: [{t: "~ 1 Year"}], weight: 500 },
              ],
            },
            {
              width: 253,
              blocks: [
                { type: "heading", level: 4, runs: [{t: "Collaborations", b: 1}] },
                { type: "text", runs: [{t: "UX Researcher"}], weight: 500 },
                { type: "text", runs: [{t: "Principal PM"}], weight: 500 },
              ],
            },
            {
              width: 265,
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
    {
      type: "columns",
      gap: 20,
      cols: [
        {
          width: 332,
          blocks: [
            {
              type: "callout",
              blocks: [
                { type: "text", runs: [{t: "The Problem", b: 1, i: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Converting a cluster meant wiping live servers. Admins could either buy duplicate hardware or perform risky manual surgery with no undo. ",
                      i: 1,
                    },
                    { t: "Most chose to do nothing.", b: 1, i: 1 },
                  ],
                  size: "xs",
                },
              ],
              icon: { src: "/assets/img/5da835a28d.webp", size: 62 },
              stacked: 1,
              gap: 10,
            },
          ],
        },
        {
          width: 332,
          blocks: [
            {
              type: "callout",
              blocks: [
                { type: "text", runs: [{t: "What I did", b: 1, i: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Reframed the work from \"make conversion easy\" to \"make conversion trustworthy\": ",
                      b: 1,
                      i: 1,
                    },
                    {
                      t: "staged execution, transparent system states, a hybrid security model, and rollback at the cluster and VM level.",
                      i: 1,
                    },
                  ],
                  size: "xs",
                },
              ],
              icon: { src: "/assets/img/5260a2f393.webp", size: 62 },
              stacked: 1,
              gap: 10,
            },
          ],
        },
        {
          width: 332,
          blocks: [
            {
              type: "callout",
              blocks: [
                { type: "text", runs: [{t: "The Outcome", b: 1, i: 1}] },
                {
                  type: "text",
                  runs: [
                    { t: "250+ cluster conversions ", b: 1, i: 1 },
                    { t: "during Early Access, a ", i: 1 },
                    { t: "17% lift in Move installations", b: 1, i: 1 },
                    { t: ", ", i: 1 },
                    { t: "a major enterprise deal", b: 1, i: 1 },
                    { t: ", and a spot in the CEO's .NEXT keynote.", i: 1 },
                  ],
                  size: "xs",
                },
              ],
              icon: { src: "/assets/img/5da835a28d.webp", size: 62 },
              stacked: 1,
              gap: 10,
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [
                {
                  t: "Context: A market moment that turned a settings change into a board-level decision",
                  b: 1,
                },
              ],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Nutanix is hypervisor-agnostic. For years, a large share of customers ran VMware ESXi on Nutanix hardware because it was familiar, widely adopted, and wired into their operational habits.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Then Broadcom acquired VMware. New licensing models and product bundling raised renewal costs sharply, sometimes overnight. Nutanix AHV, which ships with the platform, suddenly looked less like an alternative and more like an exit. Our sales teams were hearing the same question in every account: \"How do we get off ESXi without risking production?\"",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Switching hypervisors means replacing ESXi with AHV on every node of a running cluster. The VMs, data, and networking all have to survive the swap.",
                    },
                  ],
                },
              ],
            },
            {
              type: "stack",
              gap: 20,
              blocks: [
                { type: "image", src: "/assets/img/4d4d35b47d.webp", alt: "", w: 999, h: 395 },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Same hardware, same VMs, different hypervisor. Simple to draw, hard to do on a cluster serving production traffic.",
                      i: 1,
                      c: "#37414b",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "text", runs: [{t: "Customers were stuck between two bad options", b: 1}] },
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
                        {
                          type: "text",
                          runs: [{t: "Option A: The \"Swing Gear\" Tax (Duplicate Cluster)", b: 1}],
                        },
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
                        {
                          type: "text",
                          runs: [{t: "Option B: The \"Open-Heart Surgery\" (Manual Conversion)", b: 1}],
                        },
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
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "The Real Problem: The technology worked. Trust didn't.", b: 1}],
            },
            {
              type: "text",
              runs: [
                {
                  t: "Nutanix already had an automated conversion path in Prism Element. Almost nobody used it. When we asked why, the answer wasn't about features. Admins couldn't answer four basic questions before committing:",
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 244,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Is my cluster ready?", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "No upfront eligibility check. Problems surfaced mid-conversion.", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 244,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "What happens first?", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "No control over order. Everything converted in one opaque pass.", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 244,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "What if a step fails?", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "A spinner for 4+ hours, then either success or a support ticket.", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 244,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Can I get back?", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "No rollback. Every click was a point of no return.", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 3, runs: [{t: "The Problem Statement", b: 1}] },
            {
              type: "callout",
              blocks: [
                {
                  type: "heading",
                  level: 4,
                  runs: [
                    {
                      t: "Infrastructure admins need to convert production clusters to AHV without new hardware, but they won't commit to an irreversible change on live workloads unless they can verify:",
                      b: 1,
                      i: 1,
                    },
                  ],
                },
                {
                  type: "heading",
                  level: 4,
                  runs: [
                    {
                      t: "readiness, control the pace, watch the system work, and recover from partial failure.",
                      b: 1,
                      i: 1,
                    },
                  ],
                },
              ],
              icon: { src: "/assets/img/9d8309ee1e.webp", size: 124 },
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 3, runs: [{t: "How we defined success upfront", b: 1}] },
            {
              type: "text",
              runs: [{t: "Some metrics agreed upon between UX, PM, and engineering directors."}],
            },
            { type: "image", src: "/assets/img/fcc474d928.webp", alt: "", w: 1036, h: 329 },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "My Role: Leading the design, owning the hard calls", b: 1}],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "What I Owned", b: 1, i: 1}] },
                        {
                          type: "list",
                          ordered: false,
                          items: [
                            {
                              runs: [{t: "UX strategy and the \"trust framework\" that guided every decision"}],
                            },
                            {
                              runs: [
                                {
                                  t: "Where the feature lived (Move vs. Prism) and the Move information architecture overhaul",
                                },
                              ],
                            },
                            {
                              runs: [{t: "End-to-end workflow, interaction design, and the conversion state model"}],
                            },
                            { runs: [{t: "Prototypes and test plans for two rounds of usability testing"}] },
                          ],
                        },
                      ],
                      icon: { src: "/assets/img/1484466251.webp", size: 62 },
                      stacked: 1,
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Who I Partnered With", b: 1, i: 1}] },
                        {
                          type: "list",
                          ordered: false,
                          items: [
                            {
                              runs: [
                                { t: "UX Research: ", b: 1 },
                                { t: "survey design, deep-dive interviews, synthesis" },
                              ],
                            },
                            {
                              runs: [
                                { t: "Product/PM: ", b: 1 },
                                { t: "scope, EA customer recruitment, success metrics" },
                              ],
                            },
                            {
                              runs: [
                                { t: "Engineering: ", b: 1 },
                                {
                                  t: "mapping the backend state machine into user-facing states and actions; API shape",
                                },
                              ],
                            },
                            {
                              runs: [
                                { t: "Visual Design:", b: 1 },
                                { t: " illustrations for education and empty states" },
                              ],
                            },
                          ],
                        },
                      ],
                      icon: { src: "/assets/img/2c8444e9e9.webp", size: 62 },
                      stacked: 1,
                      gap: 10,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 3, runs: [{t: "How The Year Unfloded", b: 1}] },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 191,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Months 1-2", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Discover", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "Survey, 1:1 deep dives, landscape audit", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 191,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Months 3–4", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Define", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "Trust framework, platform decision, state model with engineering", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 191,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Months 4–7", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Design & test", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "Two rounds of usability testing; Mixed Mode emerges", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 191,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Months 8–10", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Early Access", b: 1, i: 1}] },
                        {
                          type: "text",
                          runs: [{t: "250+ cluster conversions, telemetry and feedback loops", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 191,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Month ~12", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "GA", b: 1, i: 1}] },
                        { type: "text", runs: [{t: "Unveiled at the .NEXT keynote", i: 1}], size: "xs" },
                      ],
                      gap: 10,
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
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "Research: Decoding Admin Anxiety", b: 1}] },
            {
              type: "text",
              runs: [
                {
                  t: "We used a short survey to learn what customers were doing, then 1:1 deep dives to learn why.",
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 332,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "heading", level: 2, runs: [{t: "38", b: 1, i: 1, c: "#418155"}] },
                        {
                          type: "text",
                          runs: [{t: "survey responses from admins across customer and partner communities", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 332,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "heading", level: 2, runs: [{t: "6", b: 1, i: 1, c: "#418155"}] },
                        {
                          type: "text",
                          runs: [{t: "1:1 deep dives with customers who'd attempted or planned a conversion", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 332,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "heading", level: 2, runs: [{t: "40+", b: 1, i: 1, c: "#418155"}] },
                        {
                          type: "text",
                          runs: [{t: "field escalations and SE call notes reviewed for failure patterns", i: 1}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "collage",
              bg: "#a0d5b1",
              w: 1036,
              h: 559,
              items: [{src: "/assets/img/f211b290d5.webp", alt: "", x: 13.32, y: 17.71, w: 73.36, h: 94.63}],
            },
            {
              type: "text",
              runs: [
                {
                  t: "The survey went out through community channels and asked how customers had converted (Prism Element, manual, or other), how their environments were shaped, and what held them back.",
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 3, runs: [{t: "Four insights that changed the brief", b: 1}] },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-1", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Simple UIs looked suspicious", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Every respondent who had converted did it by hand at the command line, despite a one-click option existing. Admins saw it as a black box that might hide failures.",
                            },
                          ],
                          size: "xs",
                        },
                        { type: "text", runs: [{t: "So", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "we wouldn't just build a simple UI. We'd build a transparent one, with the visibility of a script and the usability of a GUI.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-2", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Scale turns a mis-click into an outage", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Environments ran up to 16 nodes and 800+ VMs. A one-click bulk dashboard at that scale is dangerous.",
                            },
                          ],
                          size: "xs",
                        },
                        { type: "text", runs: [{t: "So", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "A linear wizard that intentionally constrains freedom, validating the cluster step by step before \"Convert\" unlocks.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-3", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Fear of the point of no return", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "The #1 reason for delay wasn't cost or effort. It was not knowing whether they could get back if something broke at 2 AM.",
                            },
                          ],
                          size: "xs",
                        },
                        { type: "text", runs: [{t: "So", b: 1}] },
                        {
                          type: "text",
                          runs: [{t: "Rollback became a launch requirement, not a v2 item."}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-3", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Predictability beats delight", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Titles ranged from Sr. IT Engineer to CTO, but the mindset was the same: zero trust. They wanted to know exactly what happens next, not a pleasant surprise.",
                            },
                          ],
                          size: "xs",
                        },
                        { type: "text", runs: [{t: "So", b: 1}] },
                        {
                          type: "text",
                          runs: [{t: "Deliberate detail and explicit confirmations over minimalism."}],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "callout",
          blocks: [
            {
              type: "text",
              runs: [
                {
                  t: "\"I don't need it to be pretty. I need to know what it's going to do to my cluster before it does it.\"",
                  b: 1,
                  i: 1,
                },
              ],
            },
            {
              type: "text",
              runs: [{t: "Sr. Infrastructure Engineer, financial services customer", i: 1, c: "#586678"}],
              size: "xs",
              weight: 500,
            },
          ],
          icon: { src: "/assets/img/00431b8ce7.webp", size: 62 },
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 3,
              runs: [{t: "Who we were designing for: the risk-averse skeptic", b: 1}],
            },
            { type: "image", src: "/assets/img/53d7b119bb.webp", alt: "", w: 1010, h: 568 },
            {
              type: "text",
              runs: [
                {
                  t: "We anchored on Nutanix's Infrastructure Admin archetype, sharpened by our interviews: 10–15 clusters, ~100 VMs per cluster, accountable for uptime, and personally on the hook if a conversion fails.",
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
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Competition: Nobody had solved in-place, observable, reversible conversion", b: 1}],
            },
            {
              type: "text",
              runs: [
                {
                  t: "I audited the tools customers were evaluating as VMware exits, plus our own legacy path, against the four trust questions.",
                },
              ],
            },
            { type: "image", src: "/assets/img/c31b177dac.webp", alt: "", w: 1036, h: 610 },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 3,
              runs: [{t: "Some generic patterns borrowed outside of enterprise/virtualisation", b: 1}],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-1", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Terraform plan / apply", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Show the full plan before anything changes. Became \"Validate Order\" and a downloadable stage report.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-2", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Canary deploys", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Roll out to a small group, verify, continue. Became stages with optional pauses.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-3", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Aviation checklists", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Explicit acknowledgment for steps a human owns. Became the manual-prep sign-off.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Insight-4", b: 1, i: 1, c: "#1856ad"}], size: "xs" },
                        { type: "text", runs: [{t: "Git revert", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Undo one commit without discarding the branch. Became selective VM and host rollback.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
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
      gap: 20,
      blocks: [
        { type: "heading", level: 2, runs: [{t: "Design Mandates: The Trust Framework", b: 1}] },
        {
          type: "text",
          runs: [
            {
              t: "We weren't building a feature. We were building a safety net. These pillars came out of synthesis and were signed off by product and engineering leadership before any screens were drawn.",
            },
          ],
        },
        {
          type: "columns",
          gap: 30,
          cols: [
            {
              width: 237,
              blocks: [
                { type: "image", src: "/assets/img/177d4c1b3b.webp", alt: "", w: 168, h: 168 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "In-Place Efficiency", b: 1}] },
                    {
                      type: "text",
                      runs: [{t: "Convert on existing hardware, with no swing gear and no data loss."}],
                    },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "image", src: "/assets/img/9765a68204.webp", alt: "", w: 168, h: 168 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "Granular Control (Batching)", b: 1}] },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "Reject the \"All or Nothing\" approach. Convert in batches to limit the blast radius of any failure.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "image", src: "/assets/img/2140843a1c.webp", alt: "", w: 168, h: 168 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "The Panic Button (Rollback)", b: 1}] },
                    {
                      type: "text",
                      runs: [{t: "Reliable rollback so failure is a recoverable state, not a disaster."}],
                    },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "image", src: "/assets/img/1841c51550.webp", alt: "", w: 168, h: 168 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "\"Glass Box\" Automation", b: 1}] },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "Show every automated step. The comfort of manual control at the speed of automation.",
                        },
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
      gap: 40,
      blocks: [
        {
          type: "heading",
          level: 2,
          runs: [{t: "Strategic Decision: Where should “conversion” feature live?", b: 1}],
        },
        { type: "image", src: "/assets/img/dfbce77ccb.webp", alt: "", w: 1036, h: 300 },
        {
          type: "stack",
          gap: 0,
          blocks: [
            { type: "text", runs: [{t: "This was the first big debate, and it shaped everything after it."}] },
            {
              type: "list",
              ordered: false,
              items: [
                {
                  runs: [
                    { t: "Engineering Preference: ", b: 1 },
                    {
                      t: "Nutanix’s Prism Central/Prism Element. Since the conversion happens on the cluster, building it here was technically cheapest and fastest.",
                    },
                  ],
                  gap: 1,
                },
                {
                  runs: [
                    { t: "The Risk: ", b: 1 },
                    { t: "Prism Central and" },
                    { t: " ", b: 1 },
                    {
                      t: "Prism Element are a \"Daily Management\" console. Adding a \"One-Time Conversion\" tool here would create permanent UI bloat for a temporary task.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 0,
          blocks: [
            {
              type: "text",
              runs: [
                { t: "My Proposal: ", b: 1 },
                { t: "I advocated for Nutanix Move, Nutanix’s dedicated migration application." },
              ],
            },
            {
              type: "list",
              ordered: false,
              items: [
                {
                  runs: [
                    { t: "The Rationale: ", b: 1 },
                    {
                      t: "I argued for a clean separation of concerns based on the user's mental model: \"Migration or conversion is a one time, transient utility, and not a permanent management state.\" Nutanix’s Move is already an established and highly used application for one time migrations. The sentiment holds.",
                    },
                  ],
                  gap: 1,
                },
                {
                  runs: [
                    { t: "The Trade-off: ", b: 1 },
                    {
                      t: "This decision increased engineering scope (requiring new API bridges between Move and the Cluster), which I had to defend to the Engineering Director.",
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "columns",
          gap: 30,
          cols: [
            {
              width: 68,
              blocks: [{type: "image", src: "/assets/img/ec82735921.webp", alt: "", w: 68, h: 68}],
            },
            {
              width: 436,
              blocks: [
                { type: "text", runs: [{t: "The Outcome: ", b: 1}, {t: "We chose Nutanix Move."}] },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    {
                      runs: [
                        { t: "UX Win: ", b: 1 },
                        { t: "Kept the core Prism interfaces clean for day to day operations." },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "Business Win: ", b: 1 },
                        {
                          t: "Positioned the tool correctly as a specialised utility. This decision directly drove the 17% lift in Move installs. It also forced us to rethink Move's navigation.",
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
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 3,
              runs: [{t: "Consequence: Nutanix Move had to grow from a tool into a platform", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    { t: "The Catalyst: ", b: 1 },
                    {
                      t: "Historically, Nutanix Move was a single-purpose tool for all things migrations (VM-the most used capability, Files and security policies). However, the introduction of \"Cluster Conversion\" signalled a shift: Move was evolving from a tool into a platform. The existing flat navigation structure was rigid, cluttered, and unable to accommodate this new product line without breaking.",
                    },
                  ],
                },
                { type: "spacer" },
                {
                  type: "text",
                  runs: [
                    { t: "The Hidden Debt: ", b: 1 },
                    {
                      t: "Beyond the scaling issue, we had a discoverability crisis. Powerful capabilities like Files Migration were shown in the flat list, leading to low adoption simply because there wasn’t much education designed around it",
                    },
                  ],
                },
                { type: "spacer" },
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
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Mapping the \"Zero-Trust\" Journey: Turning anxiety into a four-phase narrative", b: 1}],
            },
            {
              type: "columns",
              gap: 30,
              cols: [
                {
                  width: 141,
                  blocks: [{type: "image", src: "/assets/img/29ad194c78.webp", alt: "", w: 141, h: 141}],
                },
                {
                  width: 865,
                  blocks: [
                    {
                      type: "text",
                      runs: [
                        {
                          t: "With the PM and Engineering Director, I mapped each phase of the experience to the specific need the admin had at that moment. Each phase had to answer one question before the next could begin.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Phase 1", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Validation (Certainty)", b: 1}] },
                        {
                          type: "stack",
                          gap: 0,
                          blocks: [
                            {
                              type: "text",
                              runs: [{t: "\"I need to know my cluster is eligible before I commit.\"", b: 1, i: 1}],
                              size: "xs",
                            },
                            {
                              type: "text",
                              runs: [
                                {
                                  t: "Pre-conversion checks act as a strict gate. Incompatible configurations can't proceed.",
                                },
                              ],
                              size: "xs",
                            },
                          ],
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Phase 2", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Planning (Control)", b: 1}] },
                        {
                          type: "stack",
                          gap: 0,
                          blocks: [
                            {
                              type: "text",
                              runs: [{t: "\"I need to move at my own pace, not the tool's pace.\"", b: 1, i: 1}],
                              size: "xs",
                            },
                            {
                              type: "text",
                              runs: [
                                {
                                  t: "A stage builder to sequence the conversion: dev first, then staging, then production.",
                                },
                              ],
                              size: "xs",
                            },
                          ],
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Phase 3", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Execution (Transparency)", b: 1}] },
                        {
                          type: "stack",
                          gap: 0,
                          blocks: [
                            {
                              type: "text",
                              runs: [{t: "\"Show me the ugly details so I can trust the progress.\"", b: 1, i: 1}],
                              size: "xs",
                            },
                            {
                              type: "text",
                              runs: [{t: "Per-node, per-step status instead of a unified , singular progress bar."}],
                              size: "xs",
                            },
                          ],
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Phase 4", b: 1, i: 1, c: "#586678"}], size: "xs" },
                        { type: "text", runs: [{t: "Fallback (Safety)", b: 1}] },
                        {
                          type: "stack",
                          gap: 0,
                          blocks: [
                            {
                              type: "text",
                              runs: [{t: "\"I need an Undo button if anything goes wrong\"", b: 1, i: 1}],
                              size: "xs",
                            },
                            {
                              type: "text",
                              runs: [
                                {
                                  t: "A Rollback Workflow that treats failure as a managed state, allowing users to revert specific entities without losing the entire cluster.",
                                },
                              ],
                              size: "xs",
                            },
                          ],
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "How will in-place cluster conversion work?", b: 1}] },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "To understand how the conversion is done in the backend, without inturrupting the running apps or having to purchase the “swing gear”, please follow through the below shown prototype.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [{t: "The below shown prototype is simplified for the purpose of the case study.", b: 1}],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=1-32&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A32&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1036,
              h: 629,
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 20,
      blocks: [
        { type: "heading", level: 2, runs: [{t: "Execution : The empty state as a safety primer", b: 1}] },
        {
          type: "stack",
          gap: 0,
          blocks: [
            {
              type: "text",
              runs: [
                {
                  t: "In-place conversion was new to the industry, so admins had no mental model for it, and an empty dashboard would only add to the hesitation. I used the zero-data state to teach.",
                },
              ],
            },
            {
              type: "text",
              runs: [
                {
                  t: "With our visual design team, I created a three-step graphic, Add → Order → Convert, that explains the whole journey before the first click.",
                },
              ],
            },
          ],
        },
        { type: "image", src: "/assets/img/7e1d2d5e0f.webp", alt: "", w: 1036, h: 701 },
        {
          type: "text",
          runs: [
            {
              t: "Once the Admin connects one or more of their cluster (via standard IP/Auth validation) for conversion, the system immediately transitions from 'Education' to 'Action'. As shown below.",
            },
          ],
        },
        { type: "image", src: "/assets/img/6f2f71848a.webp", alt: "", w: 1036, h: 701 },
        {
          type: "text",
          runs: [
            { t: "Outcome: ", b: 1 },
            {
              t: "Users in testing confirmed that seeing the \"steps\" illustrated reduced their anxiety about \"accidentally\" starting a conversion.",
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "Planning : Designing the blast-radius control", b: 1}] },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Once the Admin selects a cluster and validates the ISO image compatibility (Steps 1–3), they enter the critical orchestration phase. This is where we shift from 'Configuration' to 'Risk Strategy'.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Converting 100+ VMs in one pass is reckless. If one thing fails, everything is exposed. The stage builder (step 4 of the wizard) lets admins decide exactly how much risk they take on at a time.",
                    },
                  ],
                },
                { type: "text", runs: [{t: "The Solution - Visual Staging Builder:", b: 1}] },
                {
                  type: "text",
                  runs: [{t: "A Stage-Based Orchestration model that forces Admins to think in \"safe batches.\""}],
                },
                {
                  type: "list",
                  ordered: false,
                  items: [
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
                        { t: "Pauses: a checkpoint between waves:", b: 1 },
                        {
                          t: " Optional pauses between stages make the system stop and wait for the admin to verify stability before authorizing the next wave. One terrifying bulk operation becomes a series of controlled checkpoints, the same way engineering teams ship canary deploys.",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "The Default Order: ", b: 1 },
                        {
                          t: "Asking admins to arrange 1, 000 VMs from scratch is a huge task, and many clusters don't need that much care. The system analyzes the cluster and proposes a default order (hosts first for availability, dependencies kept together). ",
                        },
                        {
                          t: "The admin's job changes from building a plan, which is hard, to reviewing one, which is easy",
                          b: 1,
                        },
                        {
                          t: ". Admins who want full control can clear the default and start from a blank slate.",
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
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=26-108&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A108&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 750,
            },
            {
              type: "callout",
              blocks: [
                {
                  type: "text",
                  runs: [
                    { t: "An approach we dropped: ", b: 1, i: 1 },
                    {
                      t: "My first concept was a drag-and-drop board with stages as columns. It tested well with 20 VMs and fell apart at 1, 000: columns overflowed, drag targets got tiny, and keyboard users had no clear path. Vertically stacked, collapsible stages with explicit \"Move this stage\" controls scaled and were accessible",
                      i: 1,
                    },
                  ],
                },
              ],
              icon: { src: "/assets/img/f647a88284.webp", size: 62 },
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "stack",
              gap: 0,
              blocks: [
                { type: "text", runs: [{t: "The Challenge - Solving for Scale:", b: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "While adding VMs to stage, selecting specific VMs is daunting when the list is 1, 000+ rows long. Scrolling is impossible, and Admins rarely memorise IP addresses",
                    },
                  ],
                },
                {
                  type: "list",
                  ordered: false,
                  items: [
                    {
                      runs: [
                        { t: "The Insight: ", b: 1 },
                        {
                          t: "Admins don't think in \"Rows\"; they think in \"Groups\" (e.g., \"All my Database Servers\" or \"Everything on Host A\").",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [{t: "The Solution: ", b: 1}, {t: "I designed a Metadata-Driven Filter System ."}],
                      children: [
                        {
                          type: "list",
                          ordered: false,
                          items: [
                            {
                              runs: [
                                { t: "Contextual Attributes:", b: 1 },
                                {
                                  t: " Instead of a generic search bar, I exposed infrastructure-specific filters like ESXi Groups, VM Tags, and Host Affinity.",
                                },
                              ],
                            },
                            {
                              runs: [
                                { t: "The Win: ", b: 1 },
                                {
                                  t: "This turned a manual hunt into a 5-second bulk query (e.g., \"Select all VMs tagged 'Production' in 'Group B'\").",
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
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=26-162&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A162&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 750,
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "stack",
              gap: 0,
              blocks: [
                { type: "text", runs: [{t: "The Detail - Micro interactions:", b: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Planning a migration is rarely linear; Admins frequently change their minds. I designed stage-level actions to support non-destructive restructuring.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=34-2134&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=34%3A2134&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 750,
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Preparation : Designing for compliance - Solving the federal deadlock", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "This is the moment the project's thinking changed most, and it came straight from testing.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Before a VM can boot on AHV, the system has to strip VMware tools and install Nutanix drivers (NGT) inside the guest. That requires administrator or root credentials. We designed two mutually exclusive paths:",
                    },
                  ],
                },
                {
                  type: "list",
                  ordered: true,
                  items: [
                    {
                      runs: [
                        { t: "Fully Automatic: “", b: 1 },
                        { t: "Give us credentials, we do the rest.”", b: 1, i: 1 },
                        { t: " ", b: 1 },
                        {
                          t: "Fast and scalable, but it requires sharing admin/root passwords with the tool.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=34-2277&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=34%3A2277&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 949,
            },
            {
              type: "list",
              ordered: true,
              start: 2,
              items: [
                {
                  runs: [
                    { t: "Fully Automatic: “", b: 1 },
                    { t: "Run our scripts yourself”. ", b: 1, i: 1 },
                    { t: "No credentials shared, but someone has to log in to every VM and run a script." },
                  ],
                },
              ],
            },
            { type: "image", src: "/assets/img/32831903f5.webp", alt: "", w: 1010, h: 1047 },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "What testing revealed:", b: 1}] },
            {
              type: "text",
              runs: [
                {
                  t: "Sessions with federal and banking customers exposed a paradox that our binary model couldn't handle:",
                },
              ],
            },
            {
              type: "columns",
              gap: 20,
              cols: [
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Security blocked automation", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Policy forbids sharing root credentials for High Value Assets. Automatic was off the table for those VMs.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
                {
                  width: 508,
                  blocks: [
                    {
                      type: "callout",
                      blocks: [
                        { type: "text", runs: [{t: "Scale blocked manual", b: 1}] },
                        {
                          type: "text",
                          runs: [
                            {
                              t: "Running scripts by hand on 800+ VMs is operationally impossible. Manual was off the table for the rest.",
                            },
                          ],
                          size: "xs",
                        },
                      ],
                      gap: 10,
                    },
                  ],
                },
              ],
            },
            {
              type: "callout",
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "\"So I can't use automatic because of 40 VMs, and I can't use manual because of the other 700. What am I supposed to do?\"",
                      b: 1,
                      i: 1,
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [{t: "Infrastructure lead, U.S. federal agency, usability session.", i: 1, c: "#586678"}],
                  size: "xs",
                  weight: 500,
                },
              ],
              icon: { src: "/assets/img/00431b8ce7.webp", size: 62 },
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "The answer: Mixed Mode, without adding a third choice", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "These customers didn't need one mode or the other. They needed both at once: automate the 90% of standard VMs and handle the 10% high-security assets by hand.",
                    },
                  ],
                },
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
                        { t: "Hiding the Complexity: I", b: 1 },
                        {
                          t: " decided not to present \"Mixed Mode\" as a third upfront option. The flow starts as \"Automatic\" by default.",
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
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "The \"Dead-End\" Prevention - Designing Actionable Failures:", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Telemetry from early builds showed VM preparation was the most common failure point, usually because of a bad password or a firewall rule.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    { t: "The Anti-Pattern: ", b: 1 },
                    {
                      t: "Most tools just say \"Failed\" and force the user to cancel the wizard to fix the issue.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [{t: "The Solution: ", b: 1}, {t: "I designed an In-Context, educationary flow."}],
                },
                {
                  type: "text",
                  runs: [
                    { t: "Inline Diagnostics: ", b: 1 },
                    {
                      t: "If a VM fails preparation, the user can hover on error to see the specific log (e.g., \"Authentication Failed\").",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    { t: "Immediate Fix: ", b: 1 },
                    {
                      t: "Crucially, I added an Edit & Retry action updates credentials for that VM and re-runs preparation without losing progress in the wizard.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=42-2374&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=42%3A2374&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 949,
            },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "Execution : Opening the black box", b: 1}] },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [
                    {
                      t: "Once an admin clicks Convert, the system re-images nodes and moves networking for four hours or more. Old CLI tools gave no feedback during that wait, which is exactly when admins worried something had crashed.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Before drawing a single monitoring screen, I sat with backend engineering and mapped the full finite state machine of a conversion. We covered the happy path, every failure, every pause, and every recovery route.",
                    },
                  ],
                },
              ],
            },
            { type: "image", src: "/assets/img/507be75019.webp", alt: "", w: 1036, h: 1382 },
            {
              type: "text",
              runs: [
                { t: "The refined workflow for plan creation", b: 1 },
                { t: ", used as the shared source of truth between design and engineering." },
              ],
            },
            { type: "image", src: "/assets/img/7a17a04788.webp", alt: "", w: 1036, h: 322 },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "The Design Impact: Translating Logic to Trust", b: 1}] },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "list",
                  ordered: true,
                  items: [
                    {
                      runs: [
                        { t: "The Granular visibility: ", b: 1 },
                        {
                          t: "\nA cluster goes through multiple intermediate states (e.g. Moving VMs → Imaging Node → Rebooting etc).\n\n",
                        },
                        { t: "The Fix: ", b: 1 },
                        {
                          t: "We rejected a global percentage in favour of Per-Node Progress, giving Admins visibility into exactly where the process is and why it might be waiting.. This confirms the system is alive and active.",
                        },
                      ],
                      gap: 1,
                    },
                    {
                      runs: [
                        { t: "Non-Blocking Monitoring: ", b: 1 },
                        {
                          t: "\nRecognising that migration is a long-running background task, I decoupled the progress view from the session.\n\n",
                        },
                        { t: "The Fix: ", b: 1 },
                        {
                          t: "Admins can navigate away to manage other clusters and return to the Conversion Dashboard at any time without interrupting the operation.",
                        },
                      ],
                    },
                  ],
                },
                { type: "spacer" },
                {
                  type: "text",
                  runs: [
                    {
                      t: "Before pushing pixels, I built upon the previously shown state diagram and finalised the user actions an admin can take during each state. This informed the API Creation process.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=42-2454&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=42%3A2454&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 719,
            },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "One dashboard for the whole lifecycle", b: 1}] },
            {
              type: "list",
              ordered: true,
              items: [
                {
                  runs: [
                    { t: "The \"Draft\" State - Designing for Asynchronous Work: ", b: 1 },
                    {
                      t: "\n\nI introduced a 'Draft' state to support asynchronous workflows. Admins can configure complex conversion plans on a Friday, validate them, and save them to execute during a maintenance window on Saturday. This decoupling reduces the pressure of \"live\" configuration.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=70-257&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=70%3A257&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 719,
            },
            {
              type: "list",
              ordered: true,
              start: 2,
              items: [
                {
                  runs: [
                    { t: "The \"Active\" State - The Glass Box:", b: 1 },
                    {
                      t: "\n\nWhile the cluster converts, I surface the specific backend operation (e.g., \"Imaging Node B\"). Crucially, this view is non blocking, the Admin can leave the page to manage other tasks and return to check the \"Heartbeat\" without interrupting the process.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=71-273&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=71%3A273&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 719,
            },
            {
              type: "list",
              ordered: true,
              start: 3,
              items: [
                {
                  runs: [
                    { t: "The \"Exception\" State - Actionable Failure:", b: 1 },
                    {
                      t: "\n\nIn a distributed system, partial failures are inevitable. Instead of a generic error, I designed contextual recovery actions (e.g., \"Edit Plan & Retry\"), allowing Admins to fix specific roadblocks mid-flight without scraping the entire plan.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=74-7878&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=74%3A7878&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 719,
            },
            {
              type: "text",
              runs: [
                {
                  t: "From asynchronous planning (Drafts) to Validation & Preparation to deep observability (Progress) and surgical recovery (Retry), the dashboard supports the Admin through the entire lifecycle of the conversion.",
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
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Recovery : Designing an undo button for a data center", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                { type: "text", runs: [{t: "The Fear Factor:", b: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "The #1 barrier to adoption wasn't technical, it was psychological. Admins were terrified of the \"Point of No Return.\" They feared that if the automation failed halfway, they would be left with a \"bricked\" production cluster and no way back.",
                    },
                  ],
                },
                { type: "spacer" },
                { type: "text", runs: [{t: "The Solution: Confidence Through Reversibility", b: 1}] },
                {
                  type: "text",
                  runs: [
                    {
                      t: "I designed the Rollback Workflow not just as a recovery tool but as a mechanism to encourage users to take the leap. Knowing there was an \"Escape Hatch\" increased their willingness to start the migration.",
                    },
                  ],
                },
                { type: "text", runs: [{t: "we decided to offer two levels of rollback:"}] },
              ],
            },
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
            { type: "image", src: "/assets/img/7b68140e87.webp", alt: "", w: 1010, h: 701 },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Key decision: what happens to a rolled-back VM?", b: 1}],
            },
            {
              type: "stack",
              gap: 0,
              blocks: [
                {
                  type: "text",
                  runs: [{t: "Key Design Decision : ", b: 1}, {t: "The \"Post-Failure\" State (Smart Defaults)"}],
                },
                {
                  type: "text",
                  runs: [
                    { t: "A critical UX dilemma emerged: ", b: 1 },
                    {
                      t: "Once a VM is selectively rolled back, it exists in a state of limbo. It still needs to be converted, but when? Do we force the Admin to immediately re-assign it to a new stage, or do we automate it?",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    { t: "The Insight: ", b: 1 },
                    {
                      t: "A rollback means something went wrong. The Admin is currently in a high-stress, troubleshooting mindset. Popping up a modal asking them to re-architect their migration plan introduces unnecessary decision fatigue.",
                    },
                  ],
                },
                {
                  type: "text",
                  runs: [
                    { t: "The Solution: ", b: 1 },
                    {
                      t: "I implemented a Smart Default logic. The system automatically catches the rolled-back VM and injects it into the immediate subsequent stage.",
                    },
                  ],
                },
              ],
            },
            {
              type: "embed",
              src: "https://embed.figma.com/proto/YxPzWBKZlLUnvtwA01VDRx/move-in-place-case-study?node-id=78-6346&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=78%3A6346&embed-host=share",
              title: "Interactive Figma prototype",
              w: 1010,
              h: 719,
            },
            {
              type: "text",
              runs: [
                { t: "The Balance of Control : ", b: 1 },
                {
                  t: "This auto-placement removes the cognitive load of micro-management. However, because we had already designed a robust \"Edit Plan\" capability, we preserved User Freedom. If the Admin disagrees with the default placement, they can simply edit the paused plan and move the VM elsewhere.",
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
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "heading",
              level: 2,
              runs: [{t: "Validation: Testing for confidence, not just usability", b: 1}],
            },
            {
              type: "text",
              runs: [
                {
                  t: "Task success alone wasn't enough. Our real question was \"Would you run this on production?\" We ran two rounds of moderated testing on high-fidelity prototypes.",
                },
              ],
            },
            { type: "image", src: "/assets/img/fcb2091b59.webp", alt: "", w: 1024, h: 392 },
          ],
        },
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 3, runs: [{t: "What changed between rounds", b: 1}] },
            { type: "image", src: "/assets/img/5c3da0be48.webp", alt: "", w: 1036, h: 464 },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 40,
      blocks: [
        {
          type: "stack",
          gap: 20,
          blocks: [
            { type: "heading", level: 2, runs: [{t: "Impact: UX as a sales multiplier", b: 1}] },
            {
              type: "text",
              runs: [
                {
                  t: "In-place conversion was a strategic play to win customers during the VMware turmoil. Turning a multi-day manual job into a trusted, observable workflow showed up in the business numbers.",
                },
              ],
            },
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
        {
          type: "stack",
          gap: 20,
          blocks: [
            {
              type: "text",
              runs: [
                { t: "Executive Spotlight: ", b: 1 },
                {
                  t: "The feature's strategic importance was cemented when it was officially unveiled by the Nutanix CEO during the keynote at the annual .NEXT event .",
                },
              ],
            },
            { type: "image", src: "/assets/img/bdd668fb9a.webp", alt: "", w: 1010, h: 758 },
          ],
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 20,
      blocks: [
        {
          type: "heading",
          level: 2,
          runs: [{t: "What’s next : From active monitoring to asynchronous trust", b: 1}],
        },
        { type: "text", runs: [{t: "V1 removed the risk. The next step is removing the need to watch."}] },
        {
          type: "columns",
          gap: 30,
          cols: [
            {
              width: 325,
              blocks: [
                { type: "tile", src: "/assets/img/eead08f97f.webp", size: 168, icon: 128 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "Centralized Audit & Event-Driven Observability", b: 1}] },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "A global task and audit log plus notifications, so admins can start a conversion and step away. They're alerted only when they're needed, and the log doubles as a compliance audit trail.",
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "tile", src: "/assets/img/fd1f01d89b.webp", size: 168, icon: 128 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "Dynamic Orchestration (\"Pause-Anywhere\")", b: 1}] },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "Today, pauses are set while planning. Next: pause mid-flight in response to something unexpected, like a network spike, without corrupting the state machine.",
                        },
                      ],
                    },
                    { type: "spacer" },
                  ],
                },
              ],
            },
            {
              width: 168,
              blocks: [
                { type: "tile", src: "/assets/img/1dfefd118c.webp", size: 168, icon: 128 },
                {
                  type: "stack",
                  gap: 0,
                  blocks: [
                    { type: "text", runs: [{t: "Telemetry-Driven Simplification", b: 1}] },
                    {
                      type: "text",
                      runs: [
                        {
                          t: "We're measuring how often admins re-order nodes by hand. If they rarely do, node placement moves to the backend and the wizard loses a step.",
                        },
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
      gap: 40,
      blocks: [
        {
          type: "heading",
          level: 2,
          runs: [{t: "Reflections : Designing for psychology, not just pixels", b: 1}],
        },
        {
          type: "callout",
          blocks: [
            {
              type: "text",
              runs: [
                {
                  t: "In enterprise infrastructure, psychological safety is the most important feature. The automation was impressive, but intentional friction, smart defaults, and radical transparency are what got admins to click \"Convert.\"",
                  b: 1,
                  i: 1,
                },
              ],
            },
            {
              type: "text",
              runs: [
                {
                  t: "My job wasn't just to make the system usable. It was to make the user brave.",
                  b: 1,
                  i: 1,
                },
              ],
            },
          ],
          icon: { src: "/assets/img/88693ab3e1.webp", size: 80 },
        },
      ],
    },
    { type: "divider" },
    {
      type: "stack",
      gap: 30,
      blocks: [
        { type: "image", src: "/assets/img/c4e2a53782.webp", alt: "", w: 128, h: 128 },
        { type: "heading", level: 3, runs: [{t: "Thank you for Reading", b: 1}], align: "center" },
        {
          type: "text",
          runs: [
            {
              t: "I’m always happy to talk about complex systems, finite state machines, or how to design for enterprise trust.",
            },
          ],
          align: "center",
        },
      ],
    },
    { type: "divider" },
  ],
}

export default moveInPlaceFull
