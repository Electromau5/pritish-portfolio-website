import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import {
  CaseStudyNav, CaseStudyHero, OverviewSection, ProblemSection, AudienceSection,
  PrinciplesSection, SolutionSection, LandscapeSection, ValidationSection,
  TargetMetricsSection, NextProjectSection, CaseStudyFooter, ConceptNote, BottomLineSection,
} from './caseStudySections';
import prototype from '../data/prototypes/nycepas.json';
import pulse from '../data/pulse/nycepas.json';
import {
  EmpathyMapSection, JourneyMapSection, UserFlowSection as UserFlowDiagramSection, ExperienceMapSection,
  ServiceBlueprintSection, StoryboardSection, InformationArchitectureSection, ImportanceMatrixSection,
  PrototypeSection,
} from './caseStudyArtifacts';

// Concept illustration of the core idea: one case file shared by every unit, with live status.
const CaseFileDiagram = ({ c }) => {
  const units = ['Client Services', 'Finance', 'Legal', 'Medical Board'];
  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 p-6 md:p-12" style={{ width: '100%' }}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full" style={{ maxWidth: 880 }}>
        {units.map((u, i) => (
          <div
            key={u}
            style={{
              backgroundColor: c.bg,
              border: `1px solid ${i === 1 ? c.accent : c.border}`,
              borderRadius: 12,
              padding: '14px 16px',
              display: 'flex', flexDirection: 'column', gap: 6,
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Unit</span>
            <span style={{ fontSize: 15, fontWeight: 600, color: c.primary }}>{u}</span>
            {i === 1 && (
              <span style={{ fontSize: 12, fontWeight: 500, color: c.accent }}>● Holding case</span>
            )}
          </div>
        ))}
      </div>

      <span style={{ fontSize: 20, color: c.muted, lineHeight: 1 }}>↕</span>

      <div
        style={{
          backgroundColor: c.bg,
          border: `1px solid ${c.borderDark}`,
          borderRadius: 16,
          padding: 24,
          width: '100%',
          maxWidth: 560,
          display: 'flex', flexDirection: 'column', gap: 16,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: c.primary }}>One Case File</span>
          <span style={{ backgroundColor: c.accentSubtle, border: `0.5px solid ${c.accent}`, borderRadius: 99, padding: '4px 10px', fontSize: 12, fontWeight: 500, color: c.accent }}>
            Service Retirement
          </span>
        </div>
        {[
          ['Documents', 'Classified · 1 item missing'],
          ['Tier & eligibility', 'Proposed with citation'],
          ['Benefit calculation', 'Every input sourced'],
          ['Status', 'Finance · validating calculation'],
          ['Audit trail', 'Every action recorded'],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, borderTop: `1px solid ${c.border}`, paddingTop: 12 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: c.muted }}>{k}</span>
            <span style={{ fontSize: 14, fontWeight: 500, color: c.primary, textAlign: 'right' }}>{v}</span>
          </div>
        ))}
      </div>
      <ConceptNote c={c} />
    </div>
  );
};

const NYCEPASCaseStudyPage = () => {
  const navigate = useNavigate();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <CaseStudyHero
        c={c}
        eyebrow="Case Study — GovTech · AI Workflow"
        eyebrowRight="NYCERS · Pension Administration"
        title="NYCEPAS — One Intelligent Case File for NYC Pensions"
        lede="Modernizing the New York City Employees Pension Administration System into an AI-assisted workflow that carries every member's case across Legal, Finance, Medical, and Client Services — from application to first pension check."
        meta={[
          { label: 'CLIENT',   value: 'NYC Employees’ Retirement System (NYCERS)' },
          { label: 'USERS',    value: 'Client Services · Finance · Legal · Medical Board' },
          { label: 'SCALE',    value: '419,206 members · retirement, disability & death benefits' },
          { label: 'PLATFORM', value: 'Web app over the legacy mainframe, paper files & unit tools' },
        ]}
        visual={<CaseFileDiagram c={c} />}
      />

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem', value: 'Four business units, one member, and no shared view of the case.' },
          { label: 'USERS',       value: 'Client Services · Finance · Legal · Medical Board' },
          { label: 'SCALE',       value: '419,206 members · retirement, disability & death benefits' },
          { label: 'PLATFORM',    value: 'Web app over the legacy mainframe, paper files & unit tools' },
        ]}
      />

      <OverviewSection
        c={c}
        label="(01) Overview"
        title="Four business units, one member, and no shared view of the case."
        paragraphs={[
          'NYCERS specialists administer retirement, disability, and death benefits for 419,206 members, adding about 9,600 retirees and beneficiaries a year. Their work runs across structurally isolated systems: a legacy mainframe, paper case files routed between units, and separate unit tools with no shared case record, so every unit re-verifies the same service, salary, and contribution data by hand.',
          'NYCEPAS is a human-in-the-loop exception queue built around one shared case record per member. The AI assembles the case file from the application packet, the mainframe extract, and the pension code — every figure linked to its source and given a confidence score. Specialists sign off on high-confidence figures; low-confidence figures and conflicts go to the queue of the unit that owns them.',
        ]}
        stats={[
          { stat: '419,206',  label: 'Members',                 desc: 'Active, retired, and vested members as of the June 30, 2023 valuation (NYCERS ACFR)' },
          { stat: '9,654',    label: 'Added in FY2023',         desc: 'New retirees and beneficiaries entering the system in a single fiscal year' },
          { stat: '15–20 mo', label: 'Automatic Revision',      desc: 'After finalization, every benefit is revised again (NYC Comptroller / Milliman review)' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(02) The Problem"
        title="Where the legacy process broke down."
        intro="Every hand-off between units forced manual re-entry and physical document transit. In public pension administration a wrong number isn’t an SLA miss — it’s a benefit paid incorrectly for a retiree’s lifetime."
        points={[
          { title: 'Case data scattered across systems', desc: 'Member records lived on the legacy mainframe, documents in paper files, and calculations in separate unit tools. Each unit re-keyed data on receipt, creating version drift and no shared audit trail.' },
          { title: 'Members wait on an estimate', desc: 'New retirees are paid a partial, estimated benefit until the Office of the Actuary certifies the final amount, and each finalized benefit is automatically revised 15 to 20 months later — so the number a member sees keeps moving.' },
          { title: 'Manual, error-prone determinations', desc: 'Tier and eligibility rules span decades of pension-code amendments across Tiers 1–6. Final-average-salary and payment-option math was done by hand, where one bad input produces a lifetime of incorrect payments.' },
          { title: 'Cases vanished between units', desc: 'Once a case left Client Services there was no shared status. Specialists phoned other units to locate it, reviewers received incomplete context and sent it back, and members couldn’t get a straight answer on timing.' },
          { title: 'Institutional knowledge was retiring', desc: 'Edge cases — transfers, reinstated service, tier reclassification — lived in experienced staff’s heads and personal notebooks. Audits were slow because determinations couldn’t be reproduced from the record.' },
        ]}
      />

      {/* ── WHO WE DESIGNED FOR ─────────────────────────────────── */}
      <AudienceSection
        c={c}
        tinted
        label="(03) Who We Designed For"
        title="Two groups, one shared case."
        segments={[
          {
            tag: 'Primary',
            title: 'Client Services Specialists',
            desc: 'Front-line examiners who receive applications, verify eligibility, run estimates, and shepherd cases to payment. The highest-volume users and the member’s main point of contact.',
          },
          {
            tag: 'Secondary',
            title: 'Legal, Finance & Medical Reviewers',
            desc: 'Attorneys handling QDROs and appeals, Finance analysts validating calculations and payroll, and Medical Board staff reviewing disability evidence — all applying judgment under audit constraints.',
          },
        ]}
        persona={{
          name: 'Denise Okafor',
          role: 'Retirement Benefits Specialist · 14 years at NYCERS',
          quote: 'I don’t need the system to decide for me — I need it to show its work so I can stand behind the number.',
          bio: 'The person newer examiners quietly ask about edge cases. She moves a single case across a mainframe, scanned folders, and spreadsheets, and personally fields calls from members anxious about their first check.',
          lists: [
            {
              head: 'Goals',
              items: [
                'Process cases accurately and get members paid on time',
                'Cut her backlog without cutting corners',
                'Give members a straight, confident status update',
                'Make every determination reproducible under audit',
              ],
            },
            {
              head: 'Frustrations',
              items: [
                'Tools that don’t talk to each other force re-entry',
                'Cases vanish into other units with no visible status',
                'Dense, frequently-amended rules with no single source',
                'Manual salary and option math that’s easy to get wrong',
              ],
            },
          ],
        }}
      />

      {/* ── JOURNEY ─────────────────────────────────────────────── */}
      <JourneyMapSection c={c} data={pulse} label="(04) Customer Journey Map" title="From application to first payment — and where it hurt." />

      <PrinciplesSection
        c={c}
        tinted
        label="(05) Design Principles"
        title="Correctness first. AI assists, humans decide."
        items={[
          { title: 'Correctness is non-negotiable', desc: 'Every calculation is explainable, sourced to statute, and auditable.' },
          { title: 'One case, every unit', desc: 'Legal, Finance, Medical, and Client Services share a single case file and status.' },
          { title: 'AI assists, humans decide', desc: 'The system recommends and surfaces evidence; a specialist always approves.' },
          { title: 'Members deserve to know where they stand', desc: 'Case status is transparent, not a black box.' },
        ]}
      />

      <SolutionSection
        c={c}
        label="(06) The Solution"
        title="A governed rules core with AI layered on top."
        intro="Rather than a generic case tool bent to fit a pension system, NYCEPAS encodes NYCERS’ tiered rules and cross-unit workflow into one engine. Intake runs as a nightly batch, so in the first 60 seconds a specialist opens a pre-built case file with its exceptions listed at the top; review happens in real time."
        cards={[
          { label: '01 / Case File', title: 'Case File Assembly', desc: 'One shared record per case, built from the application packet, the mainframe extract, and member documents, with OCR and auto-classification of the packet. Low-confidence extractions go to a human.' },
          { label: '02 / Rules Engine', title: 'Tier & Eligibility Engine', desc: 'Sets tier, plan, and eligible service against the codified pension rules and cites the rule it applied — marking ambiguous inputs provisional instead of guessing.' },
          { label: '03 / Calculation', title: 'Benefit Calculator With Citations', desc: 'Final average salary and the estimated benefit, with every input linked to its source document. Corrections recompute live; overrides require a reason.' },
          { label: '04 / Exception Queue', title: 'Exception Queue by Unit', desc: 'Specialists sign off on high-confidence figures. Low-confidence figures and conflicts route to the queue of the unit that owns them — Legal, Finance, Medical, or Client Services — on the same record.' },
          { label: '05 / Tracking', title: 'Finalization Tracker', desc: 'Shows each case’s status from application to certified benefit, and flags members still being paid on an estimate. Stalled cases escalate automatically.' },
          { label: '06 / Audit & Knowledge', title: 'Locked Records & Policy Q&A', desc: 'Final determinations are versioned and locked so audits reproduce exactly. Plain-language pension-code questions return answers sourced to statute.' },
        ]}
      />

      <UserFlowDiagramSection c={c} data={pulse} tinted label="(07) Core User Flow" title="Processing a service retirement inside one case file." />

      {/* ── LANDSCAPE ───────────────────────────────────────────── */}
      <LandscapeSection
        c={c}
        label="(08) Competitive Landscape"
        title="Pension-native and AI-native, without a full replatform."
        rows={[
          { name: 'Vitech V3locity', pos: 'Comprehensive core PAS replacement', gap: 'Multi-year replatform; AI is not the core design premise' },
          { name: 'Sagitec Neospin', pos: 'Proven traditional public-pension PAS', gap: 'Document handling is storage, not understanding; limited AI assistance' },
          { name: 'Pega / Appian', pos: 'Flexible generic BPM and case management', gap: 'No tier logic or statutory knowledge — every rule built by the customer' },
          { name: 'In-house build', pos: 'Maximally tailored to local rules', gap: 'Slow, costly, and dependent on scarce engineering and domain talent' },
          { name: 'Status quo', pos: 'Mainframe, paper files, and spreadsheets', gap: 'Opaque, manual, and reliant on retiring institutional knowledge' },
        ]}
      />

      {/* ── VALIDATION & ROLLOUT ────────────────────────────────── */}
      <ValidationSection
        c={c}
        tinted
        label="(09) Validation & Rollout"
        title="Prove correctness before anyone relies on it."
        cards={[
          { head: 'Riskiest Assumption', body: 'Experienced specialists will trust AI-assisted tier, eligibility, and benefit results enough to stop re-checking every one against the mainframe.' },
          { head: 'Test Method', body: 'Run service-retirement processing through NYCEPAS in parallel with the legacy process for eight weeks, logging every recommendation, override, and time-to-completion.' },
          { head: 'Success Looks Like', body: 'NYCEPAS matches or corrects the legacy determination in the vast majority of cases, cuts cycle time, and specialists stop re-checking the mainframe.' },
        ]}
        milestones={[
          { title: 'Codify and validate the rules engine', desc: 'Tier 1–6 eligibility and final-average-salary rules, tested against known-good determinations.' },
          { title: 'Ship the unified case file', desc: 'Document intake and cross-unit status tracking — the foundation every unit builds on.' },
          { title: 'Launch with Client Services', desc: 'The highest-volume, member-facing unit is the beachhead, with specialist approval gates on every AI-assisted step.' },
          { title: 'Extend to Legal, Finance, and Medical', desc: 'QDROs and appeals, calculation validation, and disability review join the same case file instead of adopting a new tool.' },
          { title: 'Add policy Q&A and member transparency', desc: 'Statute-sourced policy retrieval, then member-facing case status — only once the internal workflow is trusted.' },
        ]}
      />

      {/* ── SUCCESS METRICS ─────────────────────────────────────── */}
      <TargetMetricsSection
        c={c}
        label="(10) Success Metrics"
        title="What we set out to move."
        northStar="median time from retirement application to accurate first payment, with zero unexplained determinations. Targets below are measured against the legacy baseline."
        items={[
          { stat: '−40%', label: 'Case Cycle Time', desc: 'Median days from intake to approved first payment' },
          { stat: '≥ 99%', label: 'Determination Accuracy', desc: 'Determinations needing no downstream correction' },
          { stat: '100%', label: 'Audit Reproducibility', desc: 'Audited determinations reproduced exactly from the locked record' },
          { stat: '≥ 80%', label: 'AI Recommendation Acceptance', desc: 'Accepted without re-checking the mainframe, by end of rollout' },
          { stat: '≥ 90%', label: 'Cross-Unit Cases on One File', desc: 'Multi-unit cases handled entirely within one case file' },
          { stat: '−50%', label: '“Where Is My Case?” Calls', desc: 'Member status contacts per case' },
        ]}
      />

      <EmpathyMapSection c={c} data={pulse} label="(11) Empathy Map" title="Inside Denise’s head." persona="Denise" />
      <ExperienceMapSection c={c} data={pulse} tinted label="(12) Experience Map" title="The whole case, across every touchpoint." />
      <ServiceBlueprintSection c={c} data={pulse} label="(13) Service Blueprint" title="What the member sees, and what holds it up." />
      <StoryboardSection c={c} data={pulse} tinted label="(14) Storyboard" title="One case, start to first payment." />
      <InformationArchitectureSection c={c} data={pulse} label="(15) Information Architecture" title="One case file at the center." />
      <ImportanceMatrixSection c={c} data={pulse} tinted label="(16) Importance Matrix" title="Where the product has to be strongest." />

      <PrototypeSection c={c} data={prototype} label="(17) Prototype" title="The interface, redesigned." />

      <NextProjectSection
        c={c}
        navigate={navigate}
        title="Transforming Healthcare with Smart Automation"
        subtitle="HANDS AI — an intelligent assistant for complex caseloads."
        path="/work/hands-ai"
      />

      <CaseStudyFooter c={c} />

    </div>
  );
};

export default NYCEPASCaseStudyPage;
