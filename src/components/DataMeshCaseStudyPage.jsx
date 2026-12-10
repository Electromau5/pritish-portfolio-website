import React from 'react';
import { useNavigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import {
  CaseStudyNav, CaseStudyHero, OverviewSection, ProblemSection, AudienceSection,
  PrinciplesSection, SolutionSection, LandscapeSection, ValidationSection,
  TargetMetricsSection, NextProjectSection, CaseStudyFooter, ConceptNote, BottomLineSection,
} from './caseStudySections';
import prototype from '../data/prototypes/data-mesh.json';
import pulse from '../data/pulse/data-mesh.json';
import {
  EmpathyMapSection, JourneyMapSection, UserFlowSection as UserFlowDiagramSection, ExperienceMapSection,
  ServiceBlueprintSection, StoryboardSection, InformationArchitectureSection, ImportanceMatrixSection,
  PrototypeSection,
} from './caseStudyArtifacts';

// Concept illustration: the supply chain as one topology, with a single anomaly flagged before viewers feel it.
const TopologyDiagram = ({ c }) => {
  const stages = ['Ingest', 'Transcode', 'Packaging', 'CDN', 'Last Mile'];
  const flagged = 'Packaging';
  return (
    <div className="flex flex-col items-center gap-6 md:gap-8 p-5 md:p-12">
      <div className="flex flex-col md:flex-row items-stretch md:items-center gap-2 md:gap-0 w-full" style={{ maxWidth: 960 }}>
        {stages.map((s, i) => (
          <React.Fragment key={s}>
            <div
              style={{
                flex: 1,
                backgroundColor: c.bg,
                border: `1px solid ${s === flagged ? c.accent : c.border}`,
                borderRadius: 12,
                padding: '12px 14px',
                display: 'flex', flexDirection: 'column', gap: 4,
              }}
            >
              <span style={{ fontSize: 11, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Stage {i + 1}</span>
              <span style={{ fontSize: 15, fontWeight: 600, color: c.primary }}>{s}</span>
              <span style={{ fontSize: 12, fontWeight: 500, color: s === flagged ? c.accent : c.muted }}>
                {s === flagged ? '● Latency drifting' : 'Healthy'}
              </span>
            </div>
            {i < stages.length - 1 && (
              <span className="self-center md:px-2" style={{ fontSize: 16, color: c.muted, lineHeight: 1 }}>
                <span className="hidden md:inline">→</span>
                <span className="md:hidden">↓</span>
              </span>
            )}
          </React.Fragment>
        ))}
      </div>

      <div style={{ backgroundColor: c.bg, border: `1px solid ${c.borderDark}`, borderRadius: 16, padding: 22, width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 17, fontWeight: 700, color: c.primary }}>Anomaly · Packaging → CDN</span>
          <span style={{ backgroundColor: c.accentSubtle, border: `0.5px solid ${c.accent}`, borderRadius: 99, padding: '4px 10px', fontSize: 12, fontWeight: 500, color: c.accent }}>
            Before viewer impact
          </span>
        </div>
        {[
          ['Signal', 'Segment latency above learned baseline'],
          ['Probable root cause', 'Upstream transcode profile'],
          ['Blast radius', 'Streaming · 2 regions'],
          ['Platforms', 'Linear · Cable · Streaming'],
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

const DataMeshCaseStudyPage = () => {
  const navigate = useNavigate();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <CaseStudyHero
        c={c}
        eyebrow="Case Study — Media Infrastructure · Observability"
        eyebrowRight="NBCUniversal · Global Content Distribution"
        title="Data Mesh — One Real-Time View of the Media Supply Chain"
        lede="An enterprise observability platform that unifies latency, throughput, and error telemetry across linear, cable, and streaming distribution — so NOC engineers detect, triage, and resolve incidents before viewers ever see a spinner."
        meta={[
          { label: 'CLIENT',       value: 'NBCUniversal' },
          { label: 'USERS',        value: 'NOC engineers · Broadcast & streaming operations' },
          { label: 'SCOPE',        value: 'Linear, cable & streaming delivery to millions of concurrent viewers' },
          { label: 'SUPPLY CHAIN', value: 'Ingest → Transcode → Packaging → CDN → Last mile' },
        ]}
        visual={<TopologyDiagram c={c} />}
      />

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem',  value: 'The signal was always there — scattered across a dozen tools.' },
          { label: 'USERS',        value: 'NOC engineers · Broadcast & streaming operations' },
          { label: 'SCOPE',        value: 'Linear, cable & streaming delivery to millions of concurrent viewers' },
          { label: 'SUPPLY CHAIN', value: 'Ingest → Transcode → Packaging → CDN → Last mile' },
        ]}
      />

      <OverviewSection
        c={c}
        label="(01) Overview"
        title="The signal was always there — scattered across a dozen tools."
        paragraphs={[
          'NBCUniversal’s Network Operations Center keeps global content distribution on air across linear channels, cable feeds, and streaming — including the moments that cannot fail, like live sports, awards shows, and breaking news. Engineers monitored it all through a patchwork of single-purpose tools, each showing one slice of the supply chain in its own units and sampling rate.',
          'Data Mesh is the centralized nervous system for that supply chain: one real-time topology that correlates latency, throughput, and error rates across every stage and platform, ranks incidents by audience impact, and records an authoritative timeline as the incident unfolds. It is deliberately not for single-platform streaming startups without a formal NOC, or small footprints that general-purpose APM already covers.',
        ]}
        stats={[
          { stat: '~12', label: 'Dashboards per Shift', desc: 'Encoder, packager, CDN, QoE, and Grafana boards watched at once' },
          { stat: '5', label: 'Tools to Correlate', desc: 'Matched by timestamp, by hand, to root-cause a single fault' },
          { stat: 'Millions', label: 'Concurrent Viewers', desc: 'Watching during tentpole live events' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(02) The Problem"
        title="Incidents were detected late and root-caused slowly."
        intro="In broadcast and streaming, downtime is measured in lost audiences and contractual penalties, not SLA credits. Yet the signals that predict an outage were spread across systems that were never designed to speak the same language."
        points={[
          { title: 'Fragmented telemetry', desc: 'Latency, throughput, and error signals lived in separate vendor tools with their own units, sampling rates, and definitions of “normal” — so engineers held the baseline in their heads.' },
          { title: 'Alert storms buried the cause', desc: 'A single packaging fault could fire twenty symptom alerts across five tools within seconds, none of them connected to the one signal that started it.' },
          { title: 'Manual correlation cost viewer-facing minutes', desc: 'Tracing a fault upstream and confirming its blast radius meant sweeping CDN portals and matching timestamps by hand, while business impact was estimated in the engineer’s head.' },
          { title: 'Post-incident evidence was scattered', desc: 'Reviews meant exporting screenshots from five tools and reconciling their clocks — slow, never fully authoritative, and easy to repeat the same incident unlearned.' },
        ]}
      />

      <AudienceSection
        c={c}
        tinted
        label="(03) Who We Designed For"
        title="Built for the 3am incident."
        persona={{
          name: 'Renée Okafor',
          role: 'Senior NOC Engineer, Global Content Distribution · 12 years in broadcast ops',
          quote: 'I don’t get judged on dashboards — I get judged on whether the game stayed on. By the time three tools agree something’s wrong, viewers already saw the spinner.',
          bio: 'On call for the events that cannot fail. She’s technical and fast, but her real skill is pattern memory — knowing which flicker precedes an outage. She trusts what she can verify, distrusts anything that cries wolf, and judges every tool by one question: would it have caught the last incident sooner?',
          lists: [
            {
              head: 'Goals',
              items: [
                'Detect incidents before viewers see buffering or a black screen',
                'See linear, cable, and streaming health in one place',
                'Cut time-to-detect and time-to-resolve on live events',
                'Walk into reviews with an evidence-backed timeline',
              ],
            },
            {
              head: 'Frustrations',
              items: [
                'Signals live in vendor tools that never agree',
                'Alert storms bury the one signal that explains the cause',
                'Root-causing means correlating timestamps by hand under pressure',
                'Learning a stream degraded from social media first',
              ],
            },
          ],
        }}
      />

      <JourneyMapSection c={c} data={pulse} label="(04) Customer Journey Map" title="A live event, from wall of tabs to post-incident review." />

      <PrinciplesSection
        c={c}
        tinted
        label="(05) Design Principles"
        title="Fast detection and root cause under pressure."
        items={[
          { title: 'Real-time over retrospective', desc: 'Surface latency, throughput, and error shifts the moment they happen — not in a next-day report.' },
          { title: 'One topology, every platform', desc: 'Linear, cable, and streaming render in one unified view, never as disconnected dashboards.' },
          { title: 'Signal tied to impact', desc: 'Every metric maps to the content flow and audience it affects, so engineers triage by business severity.' },
          { title: 'Built for the 3am incident', desc: 'Optimized for fast detection and root cause under pressure, not leisurely exploration.' },
          { title: 'Boring reliability > flashy features', desc: 'An observability tool that is itself flaky is worse than none, so dependable signal comes before novelty.' },
          { title: 'Outcome > Output', desc: 'Success is incidents caught before viewers notice, not the number of dashboards or alerts shipped.' },
        ]}
      />

      <SolutionSection
        c={c}
        label="(06) The Solution"
        title="A media-native topology that general-purpose APM doesn’t understand."
        intro="Data Mesh models the media supply chain end to end — ingest, transcode, packaging, CDN, and last-mile delivery — and correlates its telemetry into a single graph."
        cards={[
          { label: '01 / Unified View', title: 'One Real-Time Operational Picture', desc: 'Latency, throughput, and error rates from every distribution path in one live view, replacing the wall of tabs.' },
          { label: '02 / Topology', title: 'Supply-Chain Graph', desc: 'Ingest → transcode → packaging → CDN → last mile as a connected graph, so an anomaly appears in the context of the stage and content flow it affects.' },
          { label: '03 / Cross-Platform', title: 'Linear, Cable & Streaming Together', desc: 'One topology and one alerting surface, with per-platform drill-down but a single operational view.' },
          { label: '04 / Correlation', title: 'Root Cause, Not Alert Storms', desc: 'Related signals across stages are correlated against learned per-path baselines to surface a probable root-cause candidate.' },
          { label: '05 / Severity', title: 'Impact-Ranked Incidents', desc: 'Every anomaly is tied to the audience and service it affects, and incidents are ranked by viewer and revenue impact in a shared triage workspace.' },
          { label: '06 / Record', title: 'Authoritative Incident Timeline', desc: 'A clock-aligned record — detection, trace, actions, blast radius, recovery — with time-to-detect and time-to-resolve computed automatically.' },
        ]}
      />

      <UserFlowDiagramSection c={c} data={pulse} tinted label="(07) Core User Flow" title="Catching a latency spike during a tentpole live event." />

      <LandscapeSection
        c={c}
        label="(08) Competitive Landscape"
        title="Media-native and unified across platforms."
        rows={[
          { name: 'Datadog', pos: 'Best-in-class generic observability', gap: 'No concept of transcode profiles, packagers, CDN edges, or linear channels — media context is hand-built' },
          { name: 'Conviva', pos: 'Leader in streaming quality-of-experience analytics', gap: 'Answers “is the viewer suffering?” more than “where is the fault?”; limited linear and cable' },
          { name: 'Touchstream', pos: 'Video-delivery monitoring for NOC teams — the nearest competitor', gap: 'Less deep on linear, cable, and streaming as one graph; impact severity isn’t the organizing principle' },
          { name: 'Telestream', pos: 'Deep media QC and compliance probes', gap: 'A suite of point tools; correlating across them is still manual' },
          { name: 'Grafana + Prometheus', pos: 'The DIY status quo', gap: 'Topology, correlation, and severity are whatever the team wires up by hand' },
        ]}
      />

      <ValidationSection
        c={c}
        tinted
        label="(09) Validation & Rollout"
        title="Prove engineers will watch it before building the engine."
        cards={[
          { head: 'Riskiest Assumption', body: 'NOC engineers will trust a unified real-time view enough to make it their primary incident-detection surface, displacing the siloed tools they rely on today.' },
          { head: 'Test Method', body: 'Instrument one regional streaming feed into a live Data Mesh view and run it side-by-side with existing tooling during real operations shifts for two weeks.' },
          { head: 'Success Looks Like', body: 'Data Mesh surfaces at least one incident earlier than the incumbent tools, and engineers reference it first in a majority of triage events.' },
        ]}
        milestones={[
          { title: 'Read-only telemetry lens', desc: 'One distribution path in a unified real-time view, side-by-side with incumbent tools — de-risking adoption first. (3 weeks to build, 2 to observe)' },
          { title: 'Supply-chain topology model', desc: 'Map ingest → transcode → packaging → CDN → last mile as a connected graph. (5 weeks)' },
          { title: 'Cross-platform unification', desc: 'Linear, cable, and streaming in one topology and one alerting surface — before correlation, which only pays off on a shared graph. (5 weeks)' },
          { title: 'Correlation & anomaly detection', desc: 'Per-path baselines and cross-stage correlation that surface a root-cause candidate instead of an alert wall. (6 weeks)' },
          { title: 'Incident workspace & impact severity', desc: 'Rank incidents by audience and revenue impact, with a shared triage timeline and handoff. (5 weeks)' },
          { title: 'Rollout & on-call adoption', desc: 'PagerDuty and ticketing integrations, the full distribution footprint, and role-based access — making Data Mesh the primary detection surface. (4 weeks)' },
        ]}
      />

      <TargetMetricsSection
        c={c}
        label="(10) Success Metrics"
        title="What we set out to move."
        northStar="viewer-impacting downtime minutes prevented on critical broadcast and streaming services — the buffering and black screens that never reached an audience because the cause surfaced in time."
        items={[
          { stat: '−50%', label: 'Mean Time to Detect', desc: 'Versus incumbent tooling, with most incidents caught before viewer-facing symptoms' },
          { stat: '−30%', label: 'Mean Time to Resolve', desc: 'On critical live-event incidents' },
          { stat: '≥ 80%', label: 'Alert-to-Incident Precision', desc: 'Confirmed incidents per surfaced anomaly — the bar to keep engineers’ trust' },
          { stat: '≥ 70%', label: 'Primary-Surface Usage', desc: 'Incidents triaged from Data Mesh by end of rollout' },
          { stat: '100%', label: 'Telemetry Coverage', desc: 'Critical linear, cable, and streaming paths connected' },
          { stat: 'QoQ ↓', label: 'Viewer-Impacting Downtime', desc: 'Sustained quarter-over-quarter reduction on tentpole events' },
        ]}
      />

      <EmpathyMapSection c={c} data={pulse} label="(11) Empathy Map" title="Inside Renée’s head." persona="Renée" />
      <ExperienceMapSection c={c} data={pulse} tinted label="(12) Experience Map" title="The whole supply chain, across every touchpoint." />
      <ServiceBlueprintSection c={c} data={pulse} label="(13) Service Blueprint" title="What the engineer sees, and what holds it up." />
      <StoryboardSection c={c} data={pulse} tinted label="(14) Storyboard" title="One latency spike, caught before the viewer." />
      <InformationArchitectureSection c={c} data={pulse} label="(15) Information Architecture" title="One topology at the center." />
      <ImportanceMatrixSection c={c} data={pulse} tinted label="(16) Importance Matrix" title="Where the product has to be strongest." />

      <PrototypeSection c={c} data={prototype} label="(17) Prototype" title="The interface, redesigned." />

      <NextProjectSection
        c={c}
        navigate={navigate}
        title="One Intelligent Case File for NYC Pensions"
        subtitle="NYCEPAS — AI-assisted pension administration for NYCERS."
        path="/work/nycepas"
      />

      <CaseStudyFooter c={c} />
    </div>
  );
};

export default DataMeshCaseStudyPage;
