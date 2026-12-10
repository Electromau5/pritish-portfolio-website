// Draft design-system case studies, one per documented product case study.
//
// Source of truth for each draft:
//  - hands-ai: facts already published on /work/hands-ai (tokens, MCP, CI/CD, components, metrics).
//  - insight-ai: the component library + adoption facts on /work/ai-school-decisions; the rest is derived.
//  - nycepas, verizon-project-inbox, data-mesh: derived from the product case study (MVP Creator spec).
//    Nothing about these systems' real size, team, or results is known — those live in `toConfirm`
//    and in outcome tiles with `confirmed: false`, and must be filled in before the draft is published.

export const designSystems = [
  {
    slug: 'hands-ai',
    product: 'HANDS AI',
    productPath: '/work/hands-ai',
    title: 'HANDS AI Design System',
    subtitle: 'Healthcare · AI UX Components',
    client: 'CMA Global',
    sourceNote: 'Based on the published HANDS AI case study.',
    summary: 'Evolving a static UI kit into AI-ready design system infrastructure — semantic tokens, custom MCP integrations, and CI/CD quality gates — so a lean team could ship explainable AI caseworker tools across six U.S. health departments.',
    tags: ['Token Intelligence', 'MCP', 'AI UX Components'],
    why: {
      title: 'AI features were being built faster than they could be kept consistent.',
      intro: 'Emma, the HANDS AI assistant, puts risk scores, AI summaries, and record changes in front of caseworkers who must trust and audit them. Without a shared system, every engineer was solving those interactions differently.',
      points: [
        { title: 'Design-to-code drift', desc: 'Manual handoffs meant engineers spent about 35% of sprint cycles tweaking CSS, fixing alignment, and writing component boilerplate.' },
        { title: 'Inconsistent AI components', desc: 'Conversational UI, risk badges, and audit trails were built independently across product modules, eroding coherence and trust.' },
        { title: 'No machine-readable source of truth', desc: 'Design rules and medical data logic weren’t encoded anywhere AI coding tools could read, so guideline updates delayed releases and added compliance risk.' },
      ],
    },
    foundations: [
      { label: 'Tokens', title: 'Three-Tier Semantic Tokens', desc: 'A W3C-format token hierarchy carrying medical context and WCAG 2.1 AA constraints straight into the codebase.' },
      { label: 'Risk Scale', title: 'Four-Tier Risk Colour', desc: 'Colour-coded risk levels paired with text and contributing factors, never colour alone.' },
      { label: 'Provenance', title: 'AI vs. Human Authorship', desc: 'Visual treatment that always distinguishes AI-generated content from caseworker-authored content.' },
    ],
    components: [
      { label: 'Component 01', title: 'Conversational UI', desc: 'Chat flows, typing indicators, inline action chips, and reprompting controls replacing ad hoc implementations.' },
      { label: 'Component 02', title: 'Risk Prediction Cards', desc: 'Four-tier risk badges with explicit contributing-factor disclosure, keeping caseworkers in control of the judgement.' },
      { label: 'Component 03', title: 'Medical Artifact Containers', desc: 'Cards for AI summaries with provenance labels, confidence levels, and “continue editing” controls.' },
      { label: 'Component 04', title: 'Diff Audit Trails', desc: 'Reversible, timestamped side-by-side changes with Accept / Reject — a compliance trail for every AI-assisted record edit.' },
      { label: 'Component 05', title: 'Memory Management UI', desc: 'Controls for what the assistant remembers about a caseload, with clear governance rules.' },
    ],
    rules: [
      { title: 'Explain every flag', desc: 'A family is never surfaced without a human-readable reason attached to the component.' },
      { title: 'The assistant recommends, the caseworker decides', desc: 'Every AI output ships with accept, edit, or dismiss controls.' },
      { title: 'Show provenance and confidence', desc: 'AI-authored content always carries its source and certainty.' },
      { title: 'Every change is reversible and logged', desc: 'Record edits produce a diff and an audit entry by default.' },
    ],
    governance: [
      { title: 'Figma MCP', desc: 'AI coding tools read component variants and tokens directly from Figma frames.' },
      { title: 'Token MCP server', desc: 'Bidirectional token sync between Figma and the codebase, eliminating drift across 10+ modules.' },
      { title: 'GitHub MCP', desc: 'Automated PR review, component-adoption tracking, and changelog generation.' },
      { title: 'CI/CD quality gates', desc: 'Token schema linting, Chromatic visual regression, and Axe WCAG 2.1 AA audits on every pull request.' },
    ],
    outcomes: [
      { stat: '85%+', label: 'Token Adoption', desc: 'Semantic tokens deployed across 10+ product modules', confirmed: true },
      { stat: '−35%', label: 'Handoff Time', desc: 'Manual spec writing replaced by MCP-assisted coding', confirmed: true },
      { stat: '−31%', label: 'QC & UI Bugs', desc: 'Through automated token validation and visual regression', confirmed: true },
    ],
    toConfirm: [
      'Memory Management UI is listed as the fifth component on the HANDS AI page but not described there — confirm its scope.',
      'Add real component screenshots or Figma frames.',
    ],
  },
  {
    slug: 'insight-ai',
    product: 'Insight AI',
    productPath: '/work/ai-school-decisions',
    title: 'Insight AI Design System',
    subtitle: 'Education · Data Visualization',
    client: 'NYC Department of Education',
    sourceNote: 'Library and adoption facts from the published case study; component details derived from the product spec.',
    summary: 'A token-bound React component library for student-data dashboards — turning raw attendance, grade, and discipline metrics into benchmarked visual narratives, annotations, and shareable reports. Adopted by the NYC DOE product team as its standard for internal dashboards.',
    tags: ['Data Visualization', 'Dashboard Components', 'Adopted by DOE'],
    why: {
      title: 'Every educator was looking at a different snapshot.',
      intro: 'Insight AI unifies STARS, ATS, and SESIS data for principals, teachers, counselors, and district staff. The interface had to make trends legible at a glance and keep every role looking at the same facts.',
      points: [
        { title: 'Data without context', desc: 'Educators judged numbers by gut because nothing showed a benchmark — the system needed a consistent way to pair every metric with context.' },
        { title: 'One view, many roles', desc: 'Principals, teachers, counselors, and district staff need scoped views built from the same components so meetings start from the same facts.' },
        { title: 'Annotations as decisions', desc: 'Notes, flags, and intervention logs had to be first-class, persistent components — not comments buried in personal spreadsheets.' },
      ],
    },
    foundations: [
      { label: 'Data Viz', title: 'Trend & Benchmark Palette', desc: 'Colour and line rules that separate a student’s trend from cohort and school benchmarks, legible in print and on screen.' },
      { label: 'Signal States', title: 'Alert Severity Tokens', desc: 'Consistent states for on-track, watch, and at-risk — always paired with a plain-language reason.' },
      { label: 'Roles', title: 'Role-Scoped Layouts', desc: 'Shared layout primitives that adapt density and scope for principal, teacher, counselor, and district views.' },
    ],
    components: [
      { label: 'Component 01', title: 'Trend Chart with Benchmark Overlay', desc: 'Week-over-week attendance and grade trends against comparable cohorts.' },
      { label: 'Component 02', title: 'AI Alert Card', desc: 'Flags a student with the signals behind the alert, in plain language, so educators act rather than investigate.' },
      { label: 'Component 03', title: 'Annotation Thread', desc: 'Notes and tags attached to a student or data point, visible to the whole team.' },
      { label: 'Component 04', title: 'Intervention Log', desc: 'Records an action against a student and links it to later metric movement.' },
      { label: 'Component 05', title: 'Report Builder Blocks', desc: 'Composable blocks that turn a dashboard view into a shareable meeting or district report in one click.' },
      { label: 'Component 06', title: 'Unified Student Header', desc: 'One summary of attendance, grades, discipline, and IEP status across systems.' },
    ],
    rules: [
      { title: 'Clarity over completeness', desc: 'Show the signal, not the noise — default views surface what changed.' },
      { title: 'Every metric gets a benchmark', desc: 'No number appears without the context needed to judge it.' },
      { title: 'Annotations are decisions', desc: 'Notes and flags persist, are attributed, and are visible to the team.' },
      { title: 'Same data, scoped by role', desc: 'Roles change what you see, never what the numbers say.' },
    ],
    governance: [
      { title: 'Token-bound React library', desc: 'Components consume shared tokens, so dashboards stay visually consistent as new views are added.' },
      { title: 'Validated through testing', desc: 'Refined across four prototype rounds and 40+ usability sessions with administrators.' },
      { title: 'District adoption', desc: 'Adopted by the NYC DOE product team as the standard for internal dashboard development.' },
    ],
    outcomes: [
      { stat: 'Standard', label: 'Adopted by NYC DOE', desc: 'For all internal dashboard development', confirmed: true },
      { stat: '40+', label: 'Usability Sessions', desc: 'Used to refine the components and briefing model', confirmed: true },
      { stat: 'TBD', label: 'Component Coverage', desc: 'Share of dashboard screens built from the library', confirmed: false },
    ],
    toConfirm: [
      'Component list is derived from the product spec — confirm which components actually shipped.',
      'Token structure (tiers, naming) and how dashboards consume them.',
      'Your role on the design system and who maintained it after handoff.',
      'Any measured results: coverage, build-time savings, consistency or accessibility audits.',
    ],
  },
  {
    slug: 'nycepas',
    product: 'NYCEPAS',
    productPath: '/work/nycepas',
    title: 'NYCEPAS Design System',
    subtitle: 'GovTech · Explainable AI',
    client: 'NYCERS',
    sourceNote: 'Derived from the NYCEPAS product case study.',
    summary: 'A design system for high-stakes, explainable decisions — components that show their work, mark uncertainty, and leave an audit trail, so pension specialists across four units can trust AI-assisted determinations.',
    tags: ['Explainability', 'Audit Trails', 'Enterprise Workflow'],
    why: {
      title: 'A wrong number is paid for a retiree’s lifetime.',
      intro: 'NYCEPAS puts AI-assisted tier, eligibility, and benefit determinations in front of specialists who must stand behind them. The interface had to make reasoning visible and correctness auditable — consistently, in every unit.',
      points: [
        { title: 'Explainability had to be consistent', desc: 'Citations, sourced inputs, and confidence needed one visual language everywhere a determination appears.' },
        { title: 'Four units, one case', desc: 'Client Services, Finance, Legal, and the Medical Board work the same case file, so status and hand-offs needed shared components.' },
        { title: 'Uncertainty must be visible', desc: 'Low-confidence extractions and provisional results had to look different from approved facts — never silently accepted.' },
      ],
    },
    foundations: [
      { label: 'Confidence', title: 'Certainty States', desc: 'Distinct treatments for approved, proposed, provisional, and low-confidence values.' },
      { label: 'Citation', title: 'Statute Reference Style', desc: 'A consistent way to attach and display the legal basis for a result.' },
      { label: 'Status', title: 'Cross-Unit Status Tokens', desc: 'Shared colours and labels for who holds a case, what’s pending, and how long it has waited.' },
    ],
    components: [
      { label: 'Component 01', title: 'Case File Header', desc: 'Member, benefit type, current holder, and pending action at a glance.' },
      { label: 'Component 02', title: 'Document Checklist', desc: 'Required documents with present, missing, and low-confidence extraction states.' },
      { label: 'Component 03', title: 'Citation Chip', desc: 'Links a proposed tier or eligibility result to its statutory basis.' },
      { label: 'Component 04', title: 'Calculation Derivation', desc: 'Final average salary and payment options with every input sourced and editable.' },
      { label: 'Component 05', title: 'Approve / Override Control', desc: 'Approval gate that requires a reason for any override.' },
      { label: 'Component 06', title: 'Audit Timeline', desc: 'Versioned, locked record of every action and determination.' },
    ],
    rules: [
      { title: 'Show the work', desc: 'Every computed value can expand to its inputs and source.' },
      { title: 'AI proposes, a specialist approves', desc: 'No determination becomes final without an explicit approval action.' },
      { title: 'Never hide uncertainty', desc: 'Provisional and low-confidence states are always visually distinct.' },
      { title: 'Every override is explained', desc: 'Changes require a reason captured in the audit trail.' },
    ],
    governance: [
      { title: 'Accessibility for public sector', desc: 'Target to confirm: accessibility standard the system was held to (e.g. WCAG 2.1 AA / Section 508).' },
      { title: 'Shared across four units', desc: 'Client Services, Finance, Legal, and Medical Board screens built from one component set.' },
    ],
    outcomes: [
      { stat: 'TBD', label: 'Component Coverage', desc: 'Share of NYCEPAS screens built from the system', confirmed: false },
      { stat: 'TBD', label: 'Accessibility Compliance', desc: 'Audit result against the target standard', confirmed: false },
      { stat: 'TBD', label: 'Design-to-Dev Speed', desc: 'Change in handoff or build time', confirmed: false },
    ],
    toConfirm: [
      'Whether a dedicated design system was built for NYCEPAS, or components lived in the product.',
      'Which components shipped vs. the derived list above.',
      'Accessibility standard, tooling (Figma libraries, code framework), and your role.',
      'Any measured results.',
    ],
  },
  {
    slug: 'verizon-project-inbox',
    product: 'Verizon My Project Inbox',
    productPath: '/work/verizon-project-inbox',
    title: 'My Project Inbox Design System',
    subtitle: 'Enterprise · Work Coordination',
    client: 'Verizon',
    sourceNote: 'Derived from the My Project Inbox product case study.',
    summary: 'A component system for making ownership explicit — inbox rows, ownership badges, collision flags, and dependency chips that read the same in a contributor’s inbox and a lead’s project view.',
    tags: ['Ownership UI', 'Enterprise', 'Status Systems'],
    why: {
      title: 'Ownership had to look the same everywhere.',
      intro: 'My Project Inbox shows one shared project state through two lenses: each contributor’s personal inbox and each lead’s project view. If ownership, status, and blockers looked different in each, the “one shared truth” would fall apart.',
      points: [
        { title: 'Two views, one state', desc: 'Inbox and project view had to be built from the same components so they never disagree.' },
        { title: 'Explicit, not implied', desc: 'Owner, contributor, and blocked-by relationships needed unmistakable visual treatments.' },
        { title: 'Trust depends on freshness', desc: 'Synced, stale, and not-yet-synced states had to be visible so the inbox is never quietly wrong.' },
      ],
    },
    foundations: [
      { label: 'Roles', title: 'Ownership Tokens', desc: 'Distinct treatments for owner, contributor, and unassigned.' },
      { label: 'Status', title: 'Status & Freshness States', desc: 'On track, due, waiting on you, blocked, stale, and not-yet-synced.' },
      { label: 'Density', title: 'Inbox Density Scale', desc: 'Compact and comfortable row densities for daily scanning across many projects.' },
    ],
    components: [
      { label: 'Component 01', title: 'Inbox Row', desc: 'Work item with project, role, and status — the core unit of the inbox.' },
      { label: 'Component 02', title: 'Ownership Badge', desc: 'States who is responsible and in what role.' },
      { label: 'Component 03', title: 'Collision Flag', desc: 'Calls out work claimed by two projects, with a one-action resolution.' },
      { label: 'Component 04', title: 'Dependency Chip & Nudge', desc: 'Shows what’s blocking an item and lets you nudge the blocker in-context.' },
      { label: 'Component 05', title: 'Sync Status Indicator', desc: 'Makes stale or unsynced data visible instead of implying it’s current.' },
      { label: 'Component 06', title: 'Ownership Map', desc: 'Lead-facing view of who owns what across a project.' },
    ],
    rules: [
      { title: 'Always show who’s responsible', desc: 'Every item renders an explicit owner.' },
      { title: 'Same components, both lenses', desc: 'Inbox and project view share the same item and status components.' },
      { title: 'Never imply “all clear”', desc: 'Unsynced or unverified data is always marked.' },
      { title: 'Advise, don’t reassign', desc: 'Low-confidence collision flags are advisory and never change ownership automatically.' },
    ],
    governance: [
      { title: 'Enterprise integration context', desc: 'Item data arrives from Jira, Confluence, ServiceNow, and chat — components must handle partial and delayed data gracefully.' },
    ],
    outcomes: [
      { stat: 'TBD', label: 'Component Coverage', desc: 'Share of screens built from the system', confirmed: false },
      { stat: 'TBD', label: 'Adoption', desc: 'Teams or products using the components', confirmed: false },
      { stat: 'TBD', label: 'Consistency', desc: 'Measured improvement in UI consistency or build time', confirmed: false },
    ],
    toConfirm: [
      'Whether this used or extended an existing Verizon design system.',
      'Which components shipped vs. the derived list above.',
      'Tooling, team, your role, and any measured results.',
    ],
  },
  {
    slug: 'data-mesh',
    product: 'Data Mesh',
    productPath: '/work/data-mesh',
    title: 'Data Mesh Design System',
    subtitle: 'Media Infrastructure · Real-Time Data',
    client: 'NBCUniversal',
    sourceNote: 'Derived from the Data Mesh product case study.',
    summary: 'A real-time observability system built for the 3am incident — topology nodes, anomaly cards, impact-ranked severity, and clock-aligned charts designed for NOC video walls and high-pressure triage.',
    tags: ['Real-Time Data', 'Dark-First UI', 'Incident Response'],
    why: {
      title: 'Built for a video wall, read under pressure.',
      intro: 'Data Mesh replaces a dozen vendor dashboards with one topology. Its interface is read on NOC video walls during live events, so every component had to be fast to parse, consistent across platforms, and calm rather than noisy.',
      points: [
        { title: 'One language across a dozen sources', desc: 'Vendor tools used different units, colours, and definitions of “normal” — the system had to normalize how every signal looks.' },
        { title: 'Severity by impact, not by number', desc: 'Engineers triage by audience and revenue impact, so severity needed one scale tied to business impact.' },
        { title: 'Calm under alert storms', desc: 'Components had to group related signals and surface one probable cause instead of twenty red alerts.' },
      ],
    },
    foundations: [
      { label: 'Theme', title: 'Dark-First NOC Theme', desc: 'High-contrast dark theme for video walls and long shifts, with a light theme for reviews.' },
      { label: 'Severity', title: 'Impact-Ranked Severity Scale', desc: 'One scale tied to affected viewers and services, used by every alert and node.' },
      { label: 'Time', title: 'Single-Clock Chart Rules', desc: 'All time-series align to one clock so latency, throughput, and errors read together.' },
    ],
    components: [
      { label: 'Component 01', title: 'Topology Node', desc: 'A supply-chain stage with health, baseline drift, and platform context.' },
      { label: 'Component 02', title: 'Anomaly Card', desc: 'One high-signal card with confidence, probable cause, and blast radius.' },
      { label: 'Component 03', title: 'Correlated Trace', desc: 'Traces a fault from symptom to source across stages.' },
      { label: 'Component 04', title: 'Aligned Metric Charts', desc: 'Latency, throughput, and error trends on one clock against learned baselines.' },
      { label: 'Component 05', title: 'Severity Panel', desc: 'Affected channels, regions, and projected viewers next to the root-cause candidate.' },
      { label: 'Component 06', title: 'Incident Timeline', desc: 'Clock-aligned record of detection, actions, and recovery, with gaps marked.' },
    ],
    rules: [
      { title: 'One signal over twenty alerts', desc: 'Related symptoms group under a single anomaly.' },
      { title: 'Severity means impact', desc: 'Colour and rank always reflect audience impact, never raw metric size.' },
      { title: 'Mark missing data', desc: 'Gaps in telemetry are shown explicitly, never smoothed over.' },
      { title: 'Readable at wall distance', desc: 'Status must be legible on a NOC video wall at a glance.' },
    ],
    governance: [
      { title: 'Multi-vendor normalization', desc: 'Components consume normalized telemetry so encoder, packager, CDN, and QoE sources render identically.' },
    ],
    outcomes: [
      { stat: 'TBD', label: 'Component Coverage', desc: 'Share of Data Mesh views built from the system', confirmed: false },
      { stat: 'TBD', label: 'Triage Speed', desc: 'Change in time to read and act on an incident', confirmed: false },
      { stat: 'TBD', label: 'Accessibility', desc: 'Contrast and colour-blind safety audit results', confirmed: false },
    ],
    toConfirm: [
      'Whether a dark-first theme and video-wall layouts were actually designed.',
      'Which components shipped vs. the derived list above.',
      'Tooling, team, your role, and any measured results.',
    ],
  },
];

export const getDesignSystem = (slug) => designSystems.find(ds => ds.slug === slug);
