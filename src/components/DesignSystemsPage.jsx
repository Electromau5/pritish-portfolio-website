import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { cLight, cDark } from './caseStudyTheme';
import { designSystems } from '../data/designSystems';
import { GUTTER, CaseStudyNav, CaseStudyFooter } from './caseStudySections';

const DesignSystemsPage = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const c = isDark ? cDark : cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary, overflowX: 'hidden' }}>
      <CaseStudyNav c={c} navigate={navigate} />

      <section className={`${GUTTER} pt-16 md:pt-24 pb-12 md:pb-16`} style={{ marginTop: 73, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.39px', textTransform: 'uppercase' }}>
          Design Systems
        </span>
        <h1 style={{ fontSize: 'clamp(40px, 7vw, 96px)', fontWeight: 700, color: c.primary, lineHeight: 1.02, letterSpacing: '-0.04em', margin: 0 }}>
          The systems behind the products.
        </h1>
        <p style={{ fontSize: 'clamp(19px, 2.4vw, 28px)', fontWeight: 400, color: c.secondary, lineHeight: 1.4, margin: 0, maxWidth: 980 }}>
          How each product’s hardest moments — explaining an AI flag, auditing a pension decision, triaging an outage at 3am — shaped its foundations, components, and rules.
        </p>
      </section>

      <section className={`${GUTTER} pb-20 md:pb-28`} style={{ borderTop: `1px solid ${c.border}`, paddingTop: 48 }}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {designSystems.map(ds => (
            <button
              key={ds.slug}
              onClick={() => navigate(`/design-systems/${ds.slug}`)}
              style={{
                textAlign: 'left', cursor: 'pointer', font: 'inherit',
                backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 20,
                padding: 'clamp(22px, 3vw, 32px)', display: 'flex', flexDirection: 'column', gap: 16,
                transition: 'border-color 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = c.accent)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = c.border)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 13, color: c.muted }}>{ds.client} · {ds.subtitle}</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.44px', border: `1px solid ${c.accent}`, borderRadius: 99, padding: '3px 9px' }}>
                  Draft
                </span>
              </div>
              <span style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 600, color: c.primary, lineHeight: 1.2 }}>{ds.title}</span>
              <span style={{ fontSize: 15, color: c.secondary, lineHeight: 1.6 }}>{ds.summary}</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 4 }}>
                {ds.tags.map(tag => (
                  <span key={tag} style={{ padding: '6px 12px', border: `1px solid ${c.border}`, borderRadius: 999, fontSize: 13, fontWeight: 500, color: c.secondary, backgroundColor: c.bg }}>
                    {tag}
                  </span>
                ))}
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: c.accent, paddingTop: 4 }}>Read draft →</span>
            </button>
          ))}
        </div>
      </section>

      <CaseStudyFooter c={c} />
    </div>
  );
};

export default DesignSystemsPage;
