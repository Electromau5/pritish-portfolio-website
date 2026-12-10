import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import {
  CaseStudyNav, CaseStudyHero, OverviewSection, ProblemSection, AudienceSection,
  PrinciplesSection, SolutionSection, LandscapeSection, ValidationSection,
  TargetMetricsSection, NextProjectSection, CaseStudyFooter, ConceptNote, BottomLineSection,
} from './caseStudySections';
import prototype from '../data/prototypes/verizon-project-inbox.json';
import pulse from '../data/pulse/verizon-project-inbox.json';
import {
  EmpathyMapSection, JourneyMapSection, UserFlowSection as UserFlowDiagramSection, ExperienceMapSection,
  ServiceBlueprintSection, StoryboardSection, InformationArchitectureSection, ImportanceMatrixSection,
  PrototypeSection,
} from './caseStudyArtifacts';

// Concept illustration: a contributor's inbox aggregating owned and contributed work across projects.
const InboxDiagram = ({ c }) => {
  const rows = [
    { item: 'Billing API integration', project: 'Project A', role: 'Owner', status: 'Collision', flag: true },
    { item: 'Network config review', project: 'Project B', role: 'Owner', status: 'Due Thu' },
    { item: 'Release checklist sign-off', project: 'Project C', role: 'Contributor', status: 'Waiting on you' },
    { item: 'Monitoring alert thresholds', project: 'Project D', role: 'Contributor', status: 'On track' },
  ];
  return (
    <div className="flex flex-col items-center gap-4 p-5 md:p-12">
      <div style={{ backgroundColor: c.bg, border: `1px solid ${c.borderDark}`, borderRadius: 16, width: '100%', maxWidth: 760, overflow: 'hidden' }}>
        <div style={{ padding: '18px 20px', borderBottom: `1px solid ${c.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 18, fontWeight: 700, color: c.primary }}>My Inbox</span>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Owned by me · 2', 'Involved · 2', 'Attention · 1'].map((t, i) => (
              <span
                key={t}
                style={{
                  fontSize: 12, fontWeight: 500, borderRadius: 99, padding: '4px 10px',
                  color: i === 2 ? c.accent : c.muted,
                  backgroundColor: i === 2 ? c.accentSubtle : 'transparent',
                  border: `0.5px solid ${i === 2 ? c.accent : c.border}`,
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
        {rows.map(({ item, project, role, status, flag }) => (
          <div
            key={item}
            className="grid grid-cols-[1fr_auto] md:grid-cols-[1fr_120px_110px_130px] gap-x-4 gap-y-1"
            style={{ padding: '14px 20px', borderBottom: `1px solid ${c.border}`, alignItems: 'center' }}
          >
            <span style={{ fontSize: 15, fontWeight: 600, color: c.primary }}>{item}</span>
            <span className="md:order-last" style={{ fontSize: 13, fontWeight: 600, color: flag ? c.accent : c.muted, textAlign: 'right' }}>
              {flag ? '● ' : ''}{status}
            </span>
            <span style={{ fontSize: 13, color: c.muted }}>{project}</span>
            <span style={{ fontSize: 13, color: c.secondary }}>{role}</span>
          </div>
        ))}
        <div style={{ padding: '14px 20px', fontSize: 13, color: c.secondary, lineHeight: 1.5 }}>
          <span style={{ color: c.accent, fontWeight: 600 }}>Collision · </span>
          Project A and Project E both list you as owner of the billing API integration in the same release week.
        </div>
      </div>
      <ConceptNote c={c} />
    </div>
  );
};

const VerizonProjectInboxPage = () => {
  const navigate = useNavigate();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <CaseStudyHero
        c={c}
        eyebrow="Case Study — Enterprise · Work Coordination"
        eyebrowRight="Verizon · Engineering Operations"
        title="My Project Inbox — Know What You Own"
        lede="A shared coordination system that gives every Verizon engineer and manager one dependable place to see the projects they own or contribute to, what they’re responsible for, what’s blocking them, and who else is involved."
        meta={[
          { label: 'CLIENT',  value: 'Verizon' },
          { label: 'USERS',   value: 'Software & systems engineers · Engineering managers & project leads' },
          { label: 'SCOPE',   value: 'Engineers contributing to several concurrent projects' },
          { label: 'SYSTEMS', value: 'Jira · Confluence · Spreadsheets · Email & Slack' },
        ]}
        visual={<InboxDiagram c={c} />}
      />

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem', value: 'The teams had the talent. They lacked a shared way to see who owned what.' },
          { label: 'USERS',       value: 'Software & systems engineers · Engineering managers & project leads' },
          { label: 'SCOPE',       value: 'Engineers contributing to several concurrent projects' },
          { label: 'SYSTEMS',     value: 'Jira · Confluence · Spreadsheets · Email & Slack' },
        ]}
      />

      <OverviewSection
        c={c}
        label="(01) Overview"
        title="The teams had the talent. They lacked a shared way to see who owned what."
        paragraphs={[
          'Verizon’s engineering teams were managing critical work through scattered spreadsheets, buried email threads, and outdated tracking tools. Projects collided, ownership blurred, and contributors lacked a dependable way to understand what they were responsible for — or who else was involved.',
          'My Project Inbox replaces that spreadsheet-and-email sprawl with a single source of coordination truth: a personal inbox for each contributor, layered on a shared project state so everyone works from the same picture. It’s a coordination layer, not another tracker.',
          'The teams already had the talent and the tools. What they lacked was a shared way to see who owned what and who was involved — coordination clarity, not more tracking features, was the actual product.',
        ]}
        stats={[
          { stat: '4', label: 'Concurrent Projects', desc: 'Marcus Chen, our persona, contributes to four at once' },
          { stat: '3', label: 'Spreadsheets Reconciled', desc: 'Every morning, just to work out what he owns' },
          { stat: '2', label: 'Projects, One Owner', desc: 'Both counted on him for the same integration — and neither found out until release week' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(02) The Problem"
        title="Coordination, not capability, was breaking down."
        intro="Engineers contributing to several concurrent projects had no canonical cross-project view. Their real responsibilities lived in other people’s spreadsheets and threads — and the failure mode was social and organizational, not technical."
        points={[
          { title: 'Ownership spread across many tools', desc: 'Jira boards, Confluence pages, spreadsheets, and email and Slack threads each held a partial picture. No tool showed an engineer everything they owned across projects.' },
          { title: 'Ownership was implicit', desc: 'Who owned what lived in people’s heads. Colliding assumptions — two projects counting on the same person for the same integration — surfaced only in release week.' },
          { title: 'Status was duplicated and stale', desc: 'Engineers re-posted the same update in several tools, statuses disagreed, and managers reconstructed the picture by hand.' },
          { title: 'The coordination tax ate focus time', desc: 'Repeated “what’s the status?” requests and constant tool-switching pulled capable engineers out of deep work.' },
        ]}
      />

      <AudienceSection
        c={c}
        tinted
        label="(03) Who We Designed For"
        title="One shared state, a view built around each person."
        segments={[
          { tag: 'Primary', title: 'Engineers Across Multiple Projects', desc: 'Software and systems engineers contributing to several projects at once, who can’t reliably answer “what am I on the hook for this week, and who’s waiting on me?”' },
          { tag: 'Secondary', title: 'Engineering Managers & Project Leads', desc: 'Accountable for delivery across teams — like Priya Raman, a senior engineering manager leading three teams — and spending disproportionate time reconstructing status and chasing who owns what.' },
        ]}
        persona={{
          name: 'Marcus Chen',
          role: 'Staff Software Engineer · contributes to four projects',
          quote: 'I don’t need another tracker. I need one place that tells me what’s mine and who’s in it with me.',
          bio: 'Technically strong and trusted — and the de facto glue between two of his projects. A real slice of his week goes to reconciling three spreadsheets, confirming ownership over chat, and re-posting status. He’s been burned when two projects both counted on him for the same integration.',
          lists: [
            {
              head: 'Goals',
              items: [
                'Know exactly what he owns across all projects at a glance',
                'Never let a responsibility slip because it was invisible',
                'Spend more of the day building, less coordinating',
                'See who’s involved and who’s blocking him without chasing',
              ],
            },
            {
              head: 'Frustrations',
              items: [
                'Responsibilities buried in other people’s spreadsheets',
                'Implicit ownership that surfaces only when projects collide',
                'Posting the same status update in multiple tools',
                'Status requests for things he already posted',
              ],
            },
          ],
        }}
      />

      <JourneyMapSection c={c} data={pulse} label="(04) Customer Journey Map" title="A contributor’s day — reconstructed from scratch, every day." />

      <PrinciplesSection
        c={c}
        tinted
        label="(05) Design Principles"
        title="Coordination is the product."
        items={[
          { title: 'Clarity of ownership over activity noise', desc: 'Always show who is responsible, explicitly.' },
          { title: 'One shared truth, personalized per contributor', desc: 'The same project state, with a view built around you.' },
          { title: 'Coordination is the product', desc: 'Surface responsibility and involvement, not vanity tracking.' },
          { title: 'Meet engineers where they work', desc: 'The inbox is the daily starting point, not another destination.' },
        ]}
      />

      <SolutionSection
        c={c}
        label="(06) The Solution"
        title="A per-person inbox on top of shared project state."
        intro="Work is aggregated across every project into one view for each contributor, while ownership, dependencies, and collaborators stay consistent for everyone looking at the same project."
        cards={[
          { label: '01 / My Inbox', title: 'Everything You Own, in One View', desc: 'Owned and contributed items across every project, prioritized and tagged with project, role, and status.' },
          { label: '02 / Ownership', title: 'Explicit Owner on Every Item', desc: 'Every work item names its owner and each person’s role, so responsibility is never implied.' },
          { label: '03 / Collisions', title: 'Collision & Ambiguity Detection', desc: 'Flags when two projects claim the same owner or work — and when ownership is unclear — before it causes a slip.' },
          { label: '04 / Dependencies', title: 'Blockers & In-Context Nudges', desc: 'See collaborators, dependency chains, and who’s blocking whom; nudge the blocker inside the item instead of chasing by email.' },
          { label: '05 / Status', title: 'Update Once, Seen Everywhere', desc: 'One status update propagates to the shared project view and every collaborator — no re-posting across tools.' },
          { label: '06 / Project View', title: 'Shared View for Leads', desc: 'An ownership map and dependency timeline built from the same source contributors use — kept current through integrations with existing trackers, email, and chat.' },
        ]}
      />

      <UserFlowDiagramSection c={c} data={pulse} tinted label="(07) Core User Flow" title="Starting the day in My Project Inbox." />

      <LandscapeSection
        c={c}
        label="(08) Competitive Landscape"
        title="Person-centric coordination, not another project tracker."
        rows={[
          { name: 'Jira', pos: 'Dominant, deeply configurable engineering tracker', gap: 'Project-centric and board-first — no per-person, cross-project inbox' },
          { name: 'Asana', pos: 'Polished work management with a “My Tasks” view', gap: 'General-purpose; accuracy depends on disciplined manual entry' },
          { name: 'Monday.com', pos: 'Flexible, visual work OS', gap: 'Every team builds its own board, recreating fragmentation' },
          { name: 'Microsoft Planner / Project', pos: 'Convenient planning inside M365', gap: 'Plan-centric and manager-oriented, not contributor-first' },
          { name: 'Status quo', pos: 'Spreadsheets and email threads', gap: 'No shared truth; ownership implicit and collisions found late' },
        ]}
      />

      <ValidationSection
        c={c}
        tinted
        label="(09) Validation & Rollout"
        title="Earn trust before breadth."
        cards={[
          { head: 'Riskiest Assumption', body: 'Engineers and leads will adopt the inbox as their daily starting point and trust it to reflect true project state — instead of falling back to the spreadsheets and email they already know.' },
          { head: 'Test Method', body: 'Pilot with a few engineering teams for eight weeks on active cross-team projects, retire the parallel spreadsheets, and track daily opens, ownership clarity, and coordination breakdowns against the prior baseline.' },
          { head: 'Success Looks Like', body: 'Most contributors open their inbox first each day, “who owns this?” escalations drop noticeably, and contributors can reliably see what they own and who’s involved.' },
        ]}
        milestones={[
          { title: 'Model shared project state', desc: 'Explicit ownership, dependencies, and collaborators as the foundation.' },
          { title: 'Ship the personal inbox', desc: 'Aggregates every contributor’s owned and contributed work across projects — before the manager view, because contributor adoption is what makes the shared state real.' },
          { title: 'Add the shared project view for leads', desc: 'Built from the same source as the inbox, so it’s never a prettier view over stale data.' },
          { title: 'Surface collisions proactively', desc: 'Flag colliding and ambiguous ownership before it causes slippage.' },
          { title: 'Integrate with existing tools', desc: 'Keep the inbox effortlessly current once the core coordination loop is trusted.' },
        ]}
      />

      <TargetMetricsSection
        c={c}
        label="(10) Success Metrics"
        title="What we set out to move."
        northStar="the share of contributors who start each day in My Project Inbox and can reliably see everything they own — with ownership collisions caught before they cause slippage."
        items={[
          { stat: '≥ 80%', label: 'Daily Inbox Habit', desc: 'Active contributors opening the inbox as their first coordination step' },
          { stat: '≥ 95%', label: 'Ownership Clarity', desc: 'Work items with a single, explicit, uncontested owner' },
          { stat: '−50%', label: 'Status Requests', desc: '“What’s the status?” pings to contributors vs. baseline' },
          { stat: '≥ 90%', label: 'Update-Once Compliance', desc: 'Status updates made once in the inbox, not duplicated across tools' },
          { stat: '≥ 85%', label: 'Confidence Nothing Slipped', desc: 'Contributors confident their owned work is fully visible' },
          { stat: 'Most', label: 'Collisions Caught Early', desc: 'Ownership collisions surfaced before they cause a slip or rework' },
        ]}
      />

      <PrinciplesSection
        c={c}
        tinted
        label="(11) What Stood in the Way"
        title="Coordination clarity, not more tracking features, was the actual product."
        items={[
          { title: 'Earning trust', desc: 'The inbox only works if teams believe it reflects true state and retire their shadow spreadsheets.' },
          { title: 'Staying current without manual burden', desc: 'Data has to stay fresh without adding update work for already-busy engineers.' },
          { title: 'Fragmented trackers', desc: 'Integrating with existing trackers, email, and chat without recreating the sprawl.' },
          { title: 'Who this is not for', desc: 'Small, co-located teams where a daily standup already keeps everyone aligned, and organizations already standardized on a well-governed work platform.' },
        ]}
      />

      <EmpathyMapSection c={c} data={pulse} label="(12) Empathy Map" title="Inside Marcus’s head." persona="Marcus" />
      <ExperienceMapSection c={c} data={pulse} tinted label="(13) Experience Map" title="A day of coordination, across every touchpoint." />
      <ServiceBlueprintSection c={c} data={pulse} label="(14) Service Blueprint" title="What the contributor sees, and what holds it up." />
      <StoryboardSection c={c} data={pulse} tinted label="(15) Storyboard" title="One Monday, one collision caught." />
      <InformationArchitectureSection c={c} data={pulse} label="(16) Information Architecture" title="One inbox on top of shared project state." />
      <ImportanceMatrixSection c={c} data={pulse} tinted label="(17) Importance Matrix" title="Where the product has to be strongest." />

      <PrototypeSection c={c} data={prototype} label="(18) Prototype" title="The interface, redesigned." />

      <NextProjectSection
        c={c}
        navigate={navigate}
        title="Data Mesh"
        subtitle="One real-time view of NBCUniversal’s media supply chain."
        path="/work/data-mesh"
      />

      <CaseStudyFooter c={c} />
    </div>
  );
};

export default VerizonProjectInboxPage;
