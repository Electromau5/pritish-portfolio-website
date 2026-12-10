import React from 'react';
import { useNavigate, useParams, Navigate } from 'react-router-dom';
import { cLight } from './caseStudyTheme';
import { getDesignSystem, designSystems } from '../data/designSystems';
import {
  GUTTER, Section, CaseStudyNav, CaseStudyHero, ProblemSection, PrinciplesSection, SolutionSection,
  NextProjectSection, CaseStudyFooter, BottomLineSection,
} from './caseStudySections';

const DraftBanner = ({ c, note }) => (
  <div className={GUTTER} style={{ marginTop: 73, paddingTop: 20 }}>
    <div style={{ backgroundColor: c.accentSubtle, border: `1px solid ${c.accent}`, borderRadius: 12, padding: '12px 16px', display: 'flex', gap: 10, alignItems: 'baseline', flexWrap: 'wrap' }}>
      <span style={{ fontSize: 12, fontWeight: 700, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.48px' }}>Draft</span>
      <span style={{ fontSize: 14, color: c.secondary, lineHeight: 1.5 }}>{note} Items marked “To confirm” need real details before publishing.</span>
    </div>
  </div>
);

const DesignSystemCaseStudyPage = () => {
  const navigate = useNavigate();
  const { slug } = useParams();
  // Case studies are light-mode only (Figma UX Portfolio template)
  const c = cLight;

  const ds = getDesignSystem(slug);
  if (!ds) return <Navigate to="/design-systems" replace />;

  const index = designSystems.indexOf(ds);
  const next = designSystems[(index + 1) % designSystems.length];

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />
      <DraftBanner c={c} note={ds.sourceNote} />

      {/* Hero has its own top margin for the fixed nav; the banner already clears it */}
      <div style={{ marginTop: -73 }}>
        <CaseStudyHero
          c={c}
          eyebrow={`Design System — ${ds.subtitle}`}
          eyebrowRight={ds.client}
          title={ds.title}
          lede={ds.summary}
          meta={[
            { label: 'PRODUCT',  value: ds.product },
            { label: 'CLIENT',   value: ds.client },
            { label: 'ROLE',     value: 'To confirm' },
            { label: 'STATUS',   value: 'Draft case study' },
          ]}
        />
      </div>

      <BottomLineSection
        c={c}
        items={[
          { label: 'The problem', value: ds.why.title },
          { label: 'PRODUCT',     value: ds.product },
          { label: 'CLIENT',      value: ds.client },
          { label: 'STATUS',      value: 'Draft case study' },
        ]}
      />

      <ProblemSection
        c={c}
        label="(01) Why a System"
        title={ds.why.title}
        intro={ds.why.intro}
        points={ds.why.points}
      />

      <SolutionSection
        c={c}
        tinted
        label="(02) Foundations"
        title="The decisions everything else inherits."
        cards={ds.foundations}
      />

      <SolutionSection
        c={c}
        label="(03) Core Components"
        title="Components shaped by the product’s hardest moments."
        cards={ds.components}
      />

      <PrinciplesSection
        c={c}
        tinted
        label="(04) Usage Rules"
        title="Rules every component follows."
        items={ds.rules}
      />

      <Section c={c} label="(05) Governance & Handoff" title="How the system stays consistent.">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ds.governance.map(({ title, desc }) => (
            <div key={title} style={{ backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{title}</span>
              <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section c={c} tinted label="(06) Outcomes" title="What the system changed.">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {ds.outcomes.map(({ stat, label, desc, confirmed }) => (
            <div key={label} style={{ borderTop: `1px solid ${c.borderDark}`, paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>
                {confirmed ? 'Result' : 'To confirm'}
              </span>
              <span style={{ fontSize: 'clamp(40px, 5vw, 56px)', fontWeight: 700, color: confirmed ? c.accent : c.borderDark, letterSpacing: '-1px', whiteSpace: 'nowrap', lineHeight: 1 }}>{stat}</span>
              <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{label}</span>
              <span style={{ fontSize: 14, color: c.secondary, lineHeight: 1.5 }}>{desc}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section c={c} label="(07) To Confirm Before Publishing" title="Open questions for this draft.">
        <div style={{ border: `1px dashed ${c.borderDark}`, borderRadius: 16, padding: 'clamp(20px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {ds.toConfirm.map(item => (
            <div key={item} style={{ display: 'flex', gap: 12 }}>
              <span style={{ color: c.accent, fontSize: 15, lineHeight: 1.5 }}>☐</span>
              <span style={{ fontSize: 15, color: c.secondary, lineHeight: 1.5 }}>{item}</span>
            </div>
          ))}
          <button
            onClick={() => navigate(ds.productPath)}
            style={{ alignSelf: 'flex-start', marginTop: 6, background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontSize: 14, fontWeight: 600, color: c.accent }}
          >
            Read the {ds.product} product case study →
          </button>
        </div>
      </Section>

      <NextProjectSection
        c={c}
        navigate={navigate}
        title={next.title}
        subtitle={next.summary.split(' — ')[0] + '.'}
        path={`/design-systems/${next.slug}`}
      />

      <CaseStudyFooter c={c} />
    </div>
  );
};

export default DesignSystemCaseStudyPage;
