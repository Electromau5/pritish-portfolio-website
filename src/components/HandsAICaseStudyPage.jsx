import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import {
  CaseStudyNav, CaseStudyHero, OverviewSection, ProblemSection, AudienceSection,
  PrinciplesSection, SolutionSection, LandscapeSection, ValidationSection,
  TargetMetricsSection, NextProjectSection, Section, GUTTER, BottomLineSection,
} from './caseStudySections';
import prototype from '../data/prototypes/hands-ai.json';
import pulse from '../data/pulse/hands-ai.json';
import {
  EmpathyMapSection, JourneyMapSection, UserFlowSection as UserFlowDiagramSection, ExperienceMapSection,
  ServiceBlueprintSection, StoryboardSection, InformationArchitectureSection, ImportanceMatrixSection,
  PrototypeSection,
} from './caseStudyArtifacts';

// Design-system engagement material. Not part of the Pulse product hypothesis.
const dsChallenges = [
  { title: 'Design-to-Code Drift', desc: 'Manual handoffs meant engineers spent about 35% of sprint cycles tweaking CSS, fixing UI alignment, and writing component boilerplate.' },
  { title: 'Inconsistent AI Component Implementation', desc: 'Different engineers built conversational interfaces, risk badges, and audit trails independently across product modules, producing visual and behavioural divergence.' },
  { title: 'No Machine-Readable Source of Truth', desc: 'Engineers lacked a single machine-readable source combining visual design rules with backend data logic, so updating guidelines manually delayed sprint releases.' },
];

const dsSolutions = [
  { label: '01 / Token Intelligence', title: 'Semantic Token Layer', desc: 'A three-tier W3C-compliant token hierarchy carrying WCAG 2.1 AA accessibility constraints into the codebase, so AI tools apply design rules without manual specification.' },
  { label: '02 / MCP Integration', title: 'Custom MCP Engine', desc: 'Custom MCP server connections linking Figma variables, GitHub repositories, and database schemas to developers’ AI environments, so Cursor and Claude Code generate compliant components without manual handoff.' },
  { label: '03 / Automated Quality', title: 'CI/CD Quality Gates', desc: 'GitHub Actions running token schema linting, visual regression testing via Chromatic, and WCAG 2.1 AA auditing via Axe on every pull request.' },
];

const dsComponents = [
  { title: 'Conversational UI Components', desc: 'Chat flows, typing indicators, inline action chips, and reprompting controls as a single token-bound component set.' },
  { title: 'Risk Prediction Cards', desc: 'Risk badges with explicit contributing-factor disclosures, keeping caseworkers in control of judgement.' },
  { title: 'AI Artifact Containers', desc: 'Containers for AI-generated summaries with provenance labels and confidence levels, so AI-authored output is distinguishable from caseworker-authored content.' },
  { title: 'Side-by-Side Diff Audit Trails', desc: 'Reversible, timestamped change visualization with Accept/Reject controls for every AI-assisted record modification.' },
];

const dsMetrics = [
  { stat: '−35%', label: 'Design-to-Engineering Handoff Time', desc: 'Manual spec writing reduced by letting AI coding tools read Figma component tokens via MCP.' },
  { stat: '85%+', label: 'Design Token Adoption', desc: 'Semantic token architecture adopted across 10+ product modules.' },
  { stat: '−31%', label: 'Systemic QC & UI Bugs', desc: 'Automated token schema validation and visual regression testing in CI/CD.' },
];

const Card = ({ c, children }) => (
  <div style={{ backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
    {children}
  </div>
);

const HandsAICaseStudyPage = () => {
  const navigate = useNavigate();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;
  const { clickTest, blueprint, insights } = pulse;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <CaseStudyHero
        c={c}
        eyebrow="Case Study — AI Product · Social Services"
        eyebrowRight="HANDS AI · Emma"
        title="HANDS AI — Know Which Families Need You Most, and Why"
        lede={pulse.hypothesis.solution}
        meta={[
          { label: 'USERS',    value: 'Family support specialists · Supervisors & program managers' },
          { label: 'CONTEXT',  value: 'HANDS home-visiting program, run out of a county health department' },
          { label: 'PRODUCT',  value: 'Emma, an AI assistant for risk prediction and natural-language search' },
          { label: 'STATUS',   value: 'Concept and validation plan' },
        ]}
        visual={
          <div style={{ width: '100%' }}>
            <div className="h-[240px] sm:h-[400px] md:h-[580px]" style={{ overflow: 'hidden' }}>
              <video src="/emma-demo.mp4" autoPlay muted loop playsInline style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            </div>
          </div>
        }
      />

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem', value: 'Risk was in the data. Nobody could see it in time.' },
          { label: 'USERS',       value: 'Family support specialists · Supervisors & program managers' },
          { label: 'PRODUCT',     value: 'Emma, an AI assistant for risk prediction and natural-language search' },
          { label: 'STATUS',      value: 'Concept and validation plan' },
        ]}
      />

      <OverviewSection
        c={c}
        label="(01) Overview"
        title="Risk was in the data. Nobody could see it in time."
        paragraphs={[
          pulse.hypothesis.problem,
          pulse.advantage.insight,
        ]}
        stats={[
          { stat: '~25',     label: 'Families per Caseload', desc: 'Carried by a home visitor like Alicia, who rebuilds her priorities from memory each morning' },
          { stat: '2',       label: 'Core Capabilities',     desc: 'Explained risk prediction and natural-language search over one participant model' },
          { stat: '8–12 wk', label: 'Click Test',            desc: 'Emma’s queue run alongside business-as-usual, with caseworkers making the final call' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(02) The Problem"
        title="Risk surfaced only once a family was already in crisis."
        intro="Caseworkers are capable and overloaded; the scarce resource is attention. The signals that predict a negative outcome were already flowing through the data, but never surfaced as a prioritized, explained queue."
        points={[
          { title: 'Signals stranded across systems', desc: 'Participant data lived in fragmented systems with no shared layer, so understanding one family meant digging across the state data system, notes, and spreadsheets.' },
          { title: 'Risk surfaced only in crisis', desc: 'Without a prioritized view, caseworkers triaged from memory and from whoever contacted them last. Families quietly disengaging stayed invisible until they were already in crisis.' },
          { title: 'Simple questions, rigid tools', desc: '“Which families missed appointments in the last 90 days?” meant manual exports and spreadsheets, so deadline-driven needs like recertifications slipped by unnoticed.' },
        ]}
      />

      <AudienceSection
        c={c}
        tinted
        label="(03) Who We Designed For"
        title="Built for the caseworker, trusted by the supervisor."
        segments={[
          { tag: 'Primary', title: 'Frontline Caseworkers & Home Visitors', desc: pulse.personas[0].description },
          { tag: 'Secondary', title: 'Supervisors & Program Managers', desc: pulse.personas[1].description },
        ]}
        persona={{
          name: pulse.persona.name,
          role: `${pulse.persona.role} · ${pulse.persona.location}`,
          quote: pulse.persona.quote,
          bio: pulse.personas[0].bio,
          lists: [
            { head: 'Goals', items: pulse.persona.goals },
            { head: 'Frustrations', items: pulse.persona.frustrations },
          ],
        }}
      />

      <JourneyMapSection c={c} data={pulse} label="(04) Customer Journey Map" title="A caseworker’s day — from guesswork to early warning." />

      <PrinciplesSection
        c={c}
        tinted
        label="(05) Design Principles"
        title="Emma prioritizes. The caseworker decides."
        items={[
          { title: 'Explain every flag', desc: 'A family is never surfaced without a clear, human-readable reason.' },
          { title: 'Prevention over reaction', desc: 'Surface risk before it escalates, not after.' },
          { title: 'Meet caseworkers in plain language', desc: 'Ask questions the way you would ask a colleague.' },
          { title: 'Emma prioritizes, the caseworker decides', desc: 'The assistant recommends; the human judges.' },
          { title: 'Protect the family', desc: 'Dignity, privacy, and fairness in every prediction.' },
          { title: 'Outcome over output', desc: 'Judge the product by negative outcomes prevented, not by flags generated.' },
        ]}
      />

      <SolutionSection
        c={c}
        label="(06) The Solution"
        title="An explained morning queue and a caseload you can question."
        intro={pulse.advantage.capability}
        cards={[
          { label: '01 / Risk Prediction', title: 'Prioritized Morning Queue', desc: 'Every family is scored from engagement patterns, approaching deadlines, and behavioral signals, and the families needing attention are ranked each morning.' },
          { label: '02 / Explainability', title: 'A Clear Reason for Every Flag', desc: 'Each flag spells out its contributing signals. Low-confidence or sparse-data flags are labeled as such rather than ranked as certain.' },
          { label: '03 / Search', title: 'Natural-Language Search', desc: 'Emma interprets a plain-language question and returns precisely relevant families across otherwise fragmented systems.' },
          { label: '04 / Deadlines', title: 'Deadline & Milestone Awareness', desc: 'Approaching recertifications and milestones are surfaced before they are missed.' },
          { label: '05 / Oversight', title: 'Supervisor Team View', desc: 'Supervisors get an early, explainable view of where risk is concentrating across their team.' },
          { label: '06 / Fairness & Privacy', title: 'Protecting the Family', desc: 'Predictions are validated for fairness against real outcomes, so no family is stigmatized by a biased score.' },
        ]}
      />

      <UserFlowDiagramSection c={c} data={pulse} tinted label="(07) Core User Flow" title="A morning with Emma, the HANDS AI assistant." />

      <LandscapeSection
        c={c}
        label="(08) Competitive Landscape"
        title="Predictive and explainable, not another system of record."
        rows={[
          { name: 'Bonterra (Apricot / ETO)', pos: 'Widely used nonprofit case-management system of record', gap: 'Reactive record-keeping and lagging reports; no predictive risk or natural-language search' },
          { name: 'Casebook', pos: 'Modern, usable human-services case management', gap: 'Records and workflow focus; no explainable morning risk queue' },
          { name: 'Salesforce Nonprofit Cloud', pos: 'Powerful configurable CRM with add-on AI', gap: 'Heavy configuration; generic AI with no domain-tuned family risk model' },
          { name: 'Tableau / Power BI', pos: 'Aggregate program dashboards for analysts', gap: 'Not caseworker-facing; no per-family explained risk or plain-language queries' },
          { name: 'Status quo', pos: 'Mandated legacy system plus spreadsheets and memory', gap: 'Fragmented and purely reactive; deadlines slip through unseen' },
        ]}
      />

      <ValidationSection
        c={c}
        tinted
        label="(09) Validation & Rollout"
        title="Earn trust before anyone reorganizes their day around it."
        cards={[
          { head: 'Riskiest Assumption', body: clickTest.riskiestAssumption },
          { head: 'Test Method', body: clickTest.testMethod },
          { head: 'Success Looks Like', body: clickTest.successMetric },
        ]}
        milestones={blueprint.milestones.map((m, i) => ({
          title: m,
          desc: i === 0 ? blueprint.timelineNotes : undefined,
        }))}
      />

      <ValidationSection
        c={c}
        label="(10) Blockers"
        title="What could stop it."
        cards={blueprint.blockers.map((b, i) => ({ head: `Blocker ${i + 1}`, body: b }))}
      />

      <TargetMetricsSection
        c={c}
        tinted
        label="(11) Success Metrics"
        title="What we set out to move."
        northStar={insights.northStar}
        items={[
          { stat: '≥ 80%', label: 'Queue Action Rate', desc: 'Working mornings on which caseworkers act on Emma’s prioritized queue' },
          { stat: '≥ 90%', label: 'Search Success Rate', desc: 'Natural-language queries that return the right results first try' },
          { stat: '≥ 95%', label: 'Deadlines Caught in Time', desc: 'Approaching recertifications and milestones surfaced before they are missed' },
          { stat: 'Weeks', label: 'Early-Warning Lead Time', desc: 'Surface risk weeks before escalation, versus reactive discovery' },
          { stat: '≥ 90%', label: 'Flags Rated Clear and Fair', desc: 'Measured through caseworker feedback and fairness audits' },
          { stat: 'Validated', label: 'Prediction Accuracy', desc: 'High precision and recall, checked against real outcomes' },
        ]}
      />

      <EmpathyMapSection c={c} data={pulse} label="(12) Empathy Map" title="Inside Alicia’s head." persona="Alicia" />
      <ExperienceMapSection c={c} data={pulse} tinted label="(13) Experience Map" title="A caseworker’s day across every touchpoint." />
      <ServiceBlueprintSection c={c} data={pulse} label="(14) Service Blueprint" title="What the caseworker sees, and what holds it up." />
      <StoryboardSection c={c} data={pulse} tinted label="(15) Storyboard" title="One morning, ahead of the crisis." />
      <InformationArchitectureSection c={c} data={pulse} label="(16) Information Architecture" title="Two capabilities over one participant model." />
      <ImportanceMatrixSection c={c} data={pulse} tinted label="(17) Importance Matrix" title="Where the product has to be strongest." />

      {/* ── DESIGN SYSTEM INFRASTRUCTURE (separate engagement, not in Pulse) ── */}
      <PrototypeSection c={c} data={prototype} label="(18) Prototype" title="The interface, redesigned." />

      <Section
        c={c}
        label="(19) Design System Infrastructure"
        title="The design-system engagement behind the build."
        intro="Figures in this section are from the design-system engagement and are not part of the product hypothesis."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dsChallenges.map(({ title, desc }) => (
            <Card key={title} c={c}>
              <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.52px' }}>Challenge</span>
              <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{title}</span>
              <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dsSolutions.map(({ label, title, desc }) => (
            <Card key={label} c={c}>
              <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.52px' }}>{label}</span>
              <span style={{ fontSize: 19, fontWeight: 600, color: c.primary }}>{title}</span>
              <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dsComponents.map(({ title, desc }) => (
            <Card key={title} c={c}>
              <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{title}</span>
              <span style={{ fontSize: 14, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </Card>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dsMetrics.map(({ stat, label, desc }) => (
            <div key={label} style={{ borderTop: `1px solid ${c.borderDark}`, paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Unverified</span>
              <span style={{ fontSize: 'clamp(44px, 5vw, 64px)', fontWeight: 700, color: c.accent, letterSpacing: '-1.28px', whiteSpace: 'nowrap', lineHeight: 1 }}>{stat}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{label}</span>
              <span style={{ fontSize: 14, color: c.secondary, lineHeight: 1.5 }}>{desc}</span>
            </div>
          ))}
        </div>
      </Section>

      <NextProjectSection
        c={c}
        navigate={navigate}
        title="AI for Smarter School Decisions"
        subtitle="An AI-powered tool helping families navigate complex school data."
        path="/work/ai-school-decisions"
      />

      <footer className={`${GUTTER} pt-16 md:pt-20 pb-11`} style={{ borderTop: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', gap: 48 }}>
        <h2 style={{ fontSize: 'clamp(34px, 5vw, 60px)', fontWeight: 600, color: c.primary, letterSpacing: '-0.6px', lineHeight: 1.18, margin: 0 }}>
          Let's build the next intelligent system together.
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <a href="mailto:itadmin@artemisdesignlabs.com" style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 500, color: c.primary, textDecoration: 'none' }}>
            itadmin@artemisdesignlabs.com
          </a>
        </div>
        <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, fontWeight: 400, color: c.muted }}>© 2026 Pritish Sai. Constructed with strict tokens.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: c.accent }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: c.accent }}>Available for Q3 Projects</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HandsAICaseStudyPage;
