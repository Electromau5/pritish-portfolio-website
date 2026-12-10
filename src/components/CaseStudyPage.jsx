import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import {
  CaseStudyNav, CaseStudyHero, OverviewSection, ProblemSection, AudienceSection,
  PrinciplesSection, SolutionSection, LandscapeSection, ValidationSection,
  TargetMetricsSection, NextProjectSection, CaseStudyFooter, ConceptNote, BottomLineSection,
} from './caseStudySections';
import prototype from '../data/prototypes/ai-school-decisions.json';
import pulse from '../data/pulse/ai-school-decisions.json';
import {
  EmpathyMapSection, JourneyMapSection, UserFlowSection as UserFlowDiagramSection, ExperienceMapSection,
  ServiceBlueprintSection, StoryboardSection, InformationArchitectureSection, ImportanceMatrixSection,
  PrototypeSection,
} from './caseStudyArtifacts';

// Concept screen (design mock, not a shipped product) of the Student Detail View.
const ConceptScreen = ({ c }) => (
  <div className="flex flex-col items-center gap-3 p-4 md:p-8" style={{ width: '100%' }}>
    <div className="h-[240px] sm:h-[400px] md:h-[560px]" style={{ width: '100%', border: `1px solid ${c.border}`, borderRadius: 16, overflow: 'hidden' }}>
      <img
        src="/images/doe-hero.png"
        alt="Insight AI concept — Student Detail View showing attendance trends, grade averages, and intervention plans"
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top left', display: 'block' }}
      />
    </div>
    <ConceptNote c={c} />
  </div>
);

const p = pulse;
const m = p.persona;
const metricStat = {
  'Mean time to flag': '≤ 72 hrs',
  'Intervention rate on flagged students': '≥ 70%',
  'Metric movement after intervention': 'Improves',
  'Platform as primary data surface': '≥ 80%',
  'Meeting prep time reduction': '−60%',
  'Alert precision': '≥ 80%',
};
const principleDesc = [
  'Surface the few signals that matter to a principal this week, not every number the district collects.',
  'A raw rate means little alone. Every metric is shown against a benchmark, a prior period, or a peer cohort.',
  'Teachers, counselors, and administrators look at the same picture, so accountability is shared.',
  'A note on a data point is a decision in progress. Flags, comments, and tags are core objects, not an afterthought.',
  'Fast, accurate, and boring beats clever. Educators stop checking a tool the first time it is wrong.',
  'Success is a documented intervention on a student who needed one, not a dashboard viewed.',
];

const CaseStudyPage = () => {
  const navigate = useNavigate();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <CaseStudyHero
        c={c}
        eyebrow="Case Study — Data & AI Products"
        eyebrowRight="Insight AI · Concept"
        title="AI for Smarter School Decisions"
        lede={p.hypothesis.hook + ' Insight AI is a concept for an analytics platform that turns attendance, achievement, course access, and discipline data into visual narratives school staff can act on together.'}
        meta={[
          { label: 'STATUS',   value: 'Concept, not yet validated or shipped' },
          { label: 'USERS',    value: 'Principals, teachers, counselors, district staff' },
          { label: 'FOCUS',    value: 'Research, journey, flows, and product strategy' },
          { label: 'PLATFORM', value: 'Web app · analytics dashboard' },
        ]}
        visual={<ConceptScreen c={c} />}
      />

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem', value: 'Educators have the data. They lack a shared way to read it.' },
          { label: 'USERS',       value: 'Principals, teachers, counselors, district staff' },
          { label: 'STATUS',      value: 'Concept, not yet validated or shipped' },
          { label: 'PLATFORM',    value: 'Web app · analytics dashboard' },
        ]}
      />

      <OverviewSection
        c={c}
        label="(01) Overview"
        title="Educators have the data. They lack a shared way to read it."
        paragraphs={[
          p.hypothesis.problem,
          p.hypothesis.solution,
          p.advantage.insight + '.',
        ]}
        stats={[
          { stat: '3–4 wks', label: 'Signal Lag', desc: 'How old a trend often is by the time it shows up in the spreadsheets staff merge by hand' },
          { stat: '4', label: 'Systems to Merge', desc: 'Separate sources Maria exports and combines every Monday morning' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(02) The Problem"
        title="Data is everywhere. Decisions are late."
        intro={p.advantage.motivation + '.'}
        points={[
          { title: 'Fragmented, dense data', desc: 'Attendance, achievement, course access, and discipline live in separate systems, so staff export and merge them by hand each week.' },
          { title: 'Trends arrive late', desc: 'By the time a decline is visible in a spreadsheet it is often 3–4 weeks old, past the point where an early intervention is easy.' },
          { title: 'No shared picture', desc: 'Teachers and counselors work from different snapshots, and printed handouts stand in for a shared digital view.' },
          { title: 'Reports built for compliance', desc: 'District reports are formatted to satisfy reporting rules, not to help someone decide what to do for a student on Monday.' },
        ]}
      />

      <AudienceSection
        c={c}
        tinted
        label="(03) Who We Designed For"
        title="From the school building to the district office."
        segments={[
          { tag: 'Primary', title: 'Principals, Teachers & Counselors', desc: 'Daily users of student data and direct owners of intervention decisions, responsible for spotting at-risk students and coordinating support.' },
          { tag: 'Secondary', title: 'District Staff', desc: 'Accountable for outcomes across a portfolio of schools, they need to see where early identification is failing without weeks of manual reports.' },
        ]}
        persona={{
          name: m.name,
          role: `${m.role} · PS 147, ${m.location}`,
          quote: m.quote,
          bio: m.bio,
          lists: [
            { head: 'Goals', items: m.goals },
            { head: 'Frustrations', items: m.frustrations },
          ],
        }}
      />

      <JourneyMapSection c={c} data={p} label="(04) Customer Journey Map" title="A week of student data, before Insight AI." />

      <PrinciplesSection
        c={c}
        tinted
        label="(05) Design Principles"
        title="Fewer signals, shared, and trusted."
        items={p.principles.map((full, i) => {
          const [head, ...rest] = full.split(' — ');
          return { title: head, desc: rest.length ? rest.join(' — ') : principleDesc[i] };
        })}
      />

      <SolutionSection
        c={c}
        label="(06) The Solution"
        title="One workspace from signal to documented action."
        intro="Insight AI is a concept, so these are the planned capabilities in the order Pulse sequences them, not shipped features."
        cards={p.blueprint.milestones.map((ms, i) => {
          const [head, ...rest] = ms.split(': ');
          return { label: `0${i + 1} / Milestone`, title: head, desc: rest.join(': ') || ms };
        })}
      />

      <UserFlowDiagramSection c={c} data={p} tinted label="(07) Core User Flow" title="From a flagged student to a shared intervention plan." />

      <LandscapeSection
        c={c}
        label="(08) Competitive Landscape"
        title="Decision-focused and whole-student, not another record system."
        rows={p.competitors.map(({ name, description, weaknesses }) => ({
          name,
          pos: description.split('. ')[0].replace(/\.$/, ''),
          gap: weaknesses.slice(0, 2).join('; '),
        }))}
      />

      <ValidationSection
        c={c}
        tinted
        label="(09) Validation & Rollout"
        title="Prove people will act on it before building it all."
        cards={[
          { head: 'Riskiest Assumption', body: p.clickTest.riskiestAssumption },
          { head: 'Test Method', body: p.clickTest.testMethod },
          { head: 'Success Looks Like', body: p.clickTest.successMetric },
        ]}
        milestones={[
          ...p.blueprint.milestones.map((ms) => {
            const [head, ...rest] = ms.split(': ');
            return { title: head, desc: rest.join(': ') };
          }),
          { title: 'Known blockers', desc: p.blueprint.blockers.join(' · ') },
          { title: 'Timeline (target)', desc: p.blueprint.timelineNotes },
        ]}
      />

      <TargetMetricsSection
        c={c}
        label="(10) Success Metrics"
        title="What we would set out to move."
        northStar={p.insights.northStar + ' These are targets for a pilot, not measured results.'}
        items={p.insights.metrics.map((x) => ({
          stat: metricStat[x.name] || 'Target',
          label: x.name,
          desc: x.target,
        }))}
      />

      <EmpathyMapSection c={c} data={p} label="(11) Empathy Map" title="Inside Maria’s head." persona="Maria" />
      <ExperienceMapSection c={c} data={p} tinted label="(12) Experience Map" title="The week across every touchpoint." />
      <ServiceBlueprintSection c={c} data={p} label="(13) Service Blueprint" title="What staff see, and what holds it up." />
      <StoryboardSection c={c} data={p} tinted label="(14) Storyboard" title="From Monday merge to shared decision." />
      <InformationArchitectureSection c={c} data={p} label="(15) Information Architecture" title="One workspace at the center." />
      <ImportanceMatrixSection c={c} data={p} tinted label="(16) Importance Matrix" title="Where the product has to be strongest." />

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

export default CaseStudyPage;
