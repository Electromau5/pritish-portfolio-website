import React from 'react';

// Shared, data-driven sections for the /work case study pages.
// Every component takes the page's colour object `c` (cLight / cDark) so it follows the page theme.

// Page container: same centred 1440px box and side padding as the homepage sections,
// so case study content lines up with the homepage edges.
export const GUTTER = 'px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto w-full';

export const SectionLabel = ({ c, children, muted }) => (
  <span style={{ fontSize: 13, fontWeight: 600, color: muted ? c.muted : c.accent, letterSpacing: '0.26px', textTransform: 'uppercase' }}>
    {children}
  </span>
);

export const SectionTitle = ({ c, children }) => (
  <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, color: c.primary, lineHeight: 1.2, margin: 0 }}>
    {children}
  </h2>
);

// Section shell: label + title + optional intro, on a plain or tinted band.
export const Section = ({ c, label, title, intro, tinted, children }) => (
  // The band (tint + hairlines) runs full width; the content sits in the centred container.
  <section
    style={tinted ? { backgroundColor: c.bgSubtle, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` } : undefined}
  >
    <div className={`${GUTTER} py-16 md:py-24`} style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <SectionLabel c={c}>{label}</SectionLabel>
        <SectionTitle c={c}>{title}</SectionTitle>
        {intro && (
          <p style={{ fontSize: 18, color: c.secondary, lineHeight: 1.6, margin: 0, maxWidth: 820 }}>{intro}</p>
        )}
      </div>
      {children}
    </div>
  </section>
);

// Numbered rows separated by hairlines.
const Rows = ({ c, items, render }) => (
  <div style={{ display: 'flex', flexDirection: 'column' }}>
    {items.map((item, i) => (
      <div
        key={i}
        style={{
          borderTop: `1px solid ${c.border}`,
          ...(i === items.length - 1 ? { borderBottom: `1px solid ${c.border}` } : {}),
        }}
      >
        {render(item, i)}
      </div>
    ))}
  </div>
);

// Problem framing with headline stats: { intro, stats: [{ stat, label, desc }], points: [{ title, desc }] }
export const ChallengeSection = ({ c, label, title, intro, stats, points, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 32 }}>
        <p style={{ fontSize: 'clamp(18px, 2vw, 22px)', color: c.secondary, lineHeight: 1.5, margin: 0 }}>{intro}</p>
        <Rows
          c={c}
          items={points}
          render={({ title: t, desc }, i) => (
            <div style={{ padding: '24px 0', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: c.accent, width: 32, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{t}</span>
                <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
              </div>
            </div>
          )}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 lg:w-[320px] lg:flex-shrink-0">
        {stats.map(({ stat, label: l, desc }) => (
          <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 'clamp(36px, 4vw, 48px)', fontWeight: 700, color: c.accent, letterSpacing: '-0.96px', lineHeight: 1, whiteSpace: 'nowrap' }}>{stat}</span>
            <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{l}</span>
            <span style={{ fontSize: 14, color: c.muted, lineHeight: 1.4 }}>{desc}</span>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

// Audience cards + primary persona.
// segments: [{ tag, title, desc }]
// persona: { name, role, quote, bio, lists: [{ head, items }] }
export const AudienceSection = ({ c, label, title, segments, persona, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    {segments && segments.length > 0 && (
    <div className={`grid grid-cols-1 gap-6 ${segments.length === 4 ? 'md:grid-cols-2 xl:grid-cols-4' : segments.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
      {segments.map(({ tag, title: t, desc }) => (
        <div key={t} style={{ backgroundColor: tinted ? c.bg : c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.52px' }}>{tag}</span>
          <span style={{ fontSize: 19, fontWeight: 600, color: c.primary }}>{t}</span>
          <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
        </div>
      ))}
    </div>
    )}

    {persona && (
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12" style={{ backgroundColor: tinted ? c.bg : c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 20, padding: 'clamp(24px, 4vw, 40px)' }}>
        <div className="lg:w-[380px] lg:flex-shrink-0" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.52px' }}>Primary Persona</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: c.primary }}>{persona.name}</span>
            <span style={{ fontSize: 15, fontWeight: 500, color: c.secondary }}>{persona.role}</span>
          </div>
          <p style={{ fontSize: 'clamp(19px, 2vw, 22px)', fontWeight: 500, color: c.primary, lineHeight: 1.45, margin: 0, borderLeft: `3px solid ${c.accent}`, paddingLeft: 16 }}>
            “{persona.quote}”
          </p>
          <p style={{ fontSize: 15, color: c.muted, lineHeight: 1.6, margin: 0 }}>{persona.bio}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8" style={{ flex: 1 }}>
          {persona.lists.map(({ head, items }) => (
            <div key={head} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.56px' }}>{head}</span>
              {items.map(item => (
                <div key={item} style={{ display: 'flex', gap: 10, borderTop: `1px solid ${c.border}`, paddingTop: 12 }}>
                  <span style={{ color: c.accent, fontSize: 14, lineHeight: 1.5 }}>—</span>
                  <span style={{ fontSize: 15, color: c.secondary, lineHeight: 1.5 }}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    )}
  </Section>
);

// Journey stages: [{ stage, emotion, pain, opp }]
export const JourneySection = ({ c, label, title, stages, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${stages.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-5'}`}>
      {stages.map(({ stage, emotion, pain, opp }, i) => (
        <div key={stage} style={{ backgroundColor: tinted ? c.bg : 'transparent', border: `1px solid ${c.border}`, borderRadius: 16, padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent }}>Stage {String(i + 1).padStart(2, '0')}</span>
          <span style={{ fontSize: 17, fontWeight: 600, color: c.primary }}>{stage}</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: c.muted, fontStyle: 'italic' }}>{emotion}</span>
          <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Pain</span>
            <span style={{ fontSize: 14, color: c.secondary, lineHeight: 1.5 }}>{pain}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Opportunity</span>
            <span style={{ fontSize: 14, color: c.primary, lineHeight: 1.5 }}>{opp}</span>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

// Step-by-step flow: [{ who, title, desc, guard? }]
export const UserFlowSection = ({ c, label, title, intro, steps, tinted }) => (
  <Section c={c} label={label} title={title} intro={intro} tinted={tinted}>
    <Rows
      c={c}
      items={steps}
      render={({ who, title: t, desc, guard }, i) => (
        <div className="flex flex-col md:flex-row gap-3 md:gap-10" style={{ padding: '28px 0' }}>
          <div className="flex md:flex-col gap-3 md:gap-2 md:w-[140px] md:flex-shrink-0" style={{ alignItems: 'baseline' }}>
            <span style={{ fontSize: 18, fontWeight: 700, color: c.accent }}>{String(i + 1).padStart(2, '0')}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>{who}</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 20, fontWeight: 600, color: c.primary }}>{t}</span>
            <span style={{ fontSize: 16, color: c.secondary, lineHeight: 1.6 }}>{desc}</span>
            {guard && (
              <span style={{ fontSize: 14, color: c.muted, lineHeight: 1.5 }}>
                <span style={{ color: c.accent, fontWeight: 600 }}>Guardrail · </span>{guard}
              </span>
            )}
          </div>
        </div>
      )}
    />
  </Section>
);

// Competitor rows: [{ name, pos, gap }]
export const LandscapeSection = ({ c, label, title, rows, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    <Rows
      c={c}
      items={rows}
      render={({ name, pos, gap }) => (
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr_1fr] gap-2 md:gap-8" style={{ padding: '20px 0' }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: c.primary }}>{name}</span>
          <span style={{ fontSize: 15, color: c.secondary, lineHeight: 1.5 }}>{pos}</span>
          <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{gap}</span>
        </div>
      )}
    />
  </Section>
);

// Riskiest-assumption cards + optional rollout milestones.
// cards: [{ head, body }], milestones: [{ title, desc }]
export const ValidationSection = ({ c, label, title, cards, milestones, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map(({ head, body }) => (
        <div key={head} style={{ backgroundColor: tinted ? c.bg : c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, textTransform: 'uppercase', letterSpacing: '0.52px' }}>{head}</span>
          <span style={{ fontSize: 16, color: c.secondary, lineHeight: 1.6 }}>{body}</span>
        </div>
      ))}
    </div>
    {milestones && (
      <Rows
        c={c}
        items={milestones}
        render={({ title: t, desc }, i) => (
          <div style={{ padding: '22px 0', display: 'flex', gap: 24, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: c.accent, width: 32, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{t}</span>
              <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </div>
          </div>
        )}
      />
    )}
  </Section>
);

// Target metrics (goals, not measured results — each tile is labelled "Target").
// northStar: string, items: [{ stat, label, desc }]
export const TargetMetricsSection = ({ c, label, title, northStar, items, tinted }) => (
  <Section
    c={c}
    label={label}
    title={title}
    tinted={tinted}
    intro={northStar && (<><span style={{ color: c.primary, fontWeight: 600 }}>North star:</span> {northStar}</>)}
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
      {items.map(({ stat, label: l, desc }) => (
        <div key={l} style={{ borderTop: `1px solid ${c.borderDark}`, paddingTop: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.24px' }}>Target</span>
          <span style={{ fontSize: 'clamp(44px, 5vw, 64px)', fontWeight: 700, color: c.accent, letterSpacing: '-1.28px', whiteSpace: 'nowrap', lineHeight: 1 }}>{stat}</span>
          <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{l}</span>
          <span style={{ fontSize: 14, color: c.secondary, lineHeight: 1.5 }}>{desc}</span>
        </div>
      ))}
    </div>
  </Section>
);

// ── Page shell ─────────────────────────────────────────────────────────────
// Shared chrome for the data-driven case study pages (nav, hero, footer, etc.).

export const CaseStudyNav = ({ c, navigate }) => (
  <nav
    style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      backgroundColor: c.bg,
      borderBottom: `1px solid ${c.border}`,
    }}
  >
   <div className={`${GUTTER} py-5 md:py-7`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
      <button
        onClick={() => navigate('/')}
        style={{ fontSize: 16, fontWeight: 600, color: c.primary, background: 'none', border: 'none', padding: 0, cursor: 'pointer', lineHeight: 'normal' }}
      >
        Pritish Sai
      </button>
      <span className="hidden sm:inline" style={{ fontSize: 16, fontWeight: 500, color: c.muted }}>/ Systems Architect</span>
    </div>
    <div className="gap-3.5 sm:gap-5" style={{ display: 'flex', alignItems: 'center' }}>
      {[['Work', '/#section-3'], ['Design Systems', '/design-systems'], ['About', '/#section-1'], ['Resume', '/resume.pdf']].map(([label, href]) => (
        <a
          key={label}
          className={label === 'About' ? 'hidden sm:inline' : undefined}
          href={href}
          target={href.startsWith('/resume') ? '_blank' : undefined}
          rel={href.startsWith('/resume') ? 'noopener noreferrer' : undefined}
          style={{ fontSize: 14, fontWeight: 500, color: c.muted, textDecoration: 'none' }}
          onMouseEnter={e => (e.currentTarget.style.color = c.accent)}
          onMouseLeave={e => (e.currentTarget.style.color = c.muted)}
        >
          {label}
        </a>
      ))}
      <div className="hidden md:flex" style={{ backgroundColor: c.accentSubtle, border: `0.5px solid ${c.accent}`, borderRadius: 99, padding: '6px 12px', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: c.accent, flexShrink: 0 }} />
        <span style={{ fontSize: 13, fontWeight: 500, color: c.accent, whiteSpace: 'nowrap' }}>Available for Q3 Projects</span>
      </div>
    </div>
   </div>
  </nav>
);

// meta: [{ label, value }], visual: node rendered in the hero frame
export const CaseStudyHero = ({ c, eyebrow, eyebrowRight, title, lede, meta, visual }) => (
  <section className={`${GUTTER} pt-16 md:pt-24 pb-12 md:pb-16`} style={{ display: 'flex', flexDirection: 'column', gap: 40, marginTop: 73 }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.39px', textTransform: 'uppercase' }}>{eyebrow}</span>
      <span style={{ fontSize: 13, fontWeight: 500, color: c.muted, textTransform: 'uppercase' }}>{eyebrowRight}</span>
    </div>
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <h1 style={{ fontSize: 'clamp(40px, 7vw, 96px)', fontWeight: 700, color: c.primary, lineHeight: 1.02, letterSpacing: '-0.04em', margin: 0 }}>{title}</h1>
      <p style={{ fontSize: 'clamp(19px, 2.4vw, 32px)', fontWeight: 400, color: c.secondary, lineHeight: 1.4, margin: 0 }}>{lede}</p>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-16" style={{ borderTop: `1px solid ${c.border}`, paddingTop: 40 }}>
      {meta.map(({ label, value }) => (
        <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, letterSpacing: '0.24px', textTransform: 'uppercase' }}>{label}</span>
          <span style={{ fontSize: 15, fontWeight: 500, color: c.primary, lineHeight: 1.4 }}>{value}</span>
        </div>
      ))}
    </div>
    {visual && (
      <div style={{ backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 24, overflow: 'hidden' }}>
        {visual}
      </div>
    )}
  </section>
);

// Tag pills + Role / Timeline / Team row, rendered right after the hero.
// Pass only what the case study actually states — every item is optional and omitted when absent.
// tags: [string], role / timeline / team: string
export const CaseMetaHeader = ({ c, tags, role, timeline, team }) => {
  const meta = [['Role', role], ['Timeline', timeline], ['Team', team]].filter(([, value]) => value);
  const hasTags = tags && tags.length > 0;
  if (!hasTags && meta.length === 0) return null;
  return (
    <section className={`${GUTTER} pb-12 md:pb-16`} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {hasTags && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {tags.map((tag, i) => (
            <span
              key={tag}
              style={{
                padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 500, lineHeight: 1.4,
                backgroundColor: i === 0 ? c.accentSubtle : c.bgSubtle,
                border: `1px solid ${i === 0 ? c.accentSubtle : c.border}`,
                color: i === 0 ? c.accent : c.secondary,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      {meta.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-16" style={{ borderTop: `1px solid ${c.border}`, paddingTop: 24 }}>
          {meta.map(([label, value]) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, letterSpacing: '0.24px', textTransform: 'uppercase' }}>{label}</span>
              <span style={{ fontSize: 15, fontWeight: 500, color: c.primary, lineHeight: 1.4 }}>{value}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

// "Back to case studies" link for the bottom of a case study page (Featured Work is #section-3 on the homepage).
export const BackToCaseStudies = ({ c, href = '/#section-3' }) => (
  <div className={`${GUTTER} py-8`} style={{ borderTop: `1px solid ${c.border}` }}>
    <a
      href={href}
      style={{ fontSize: 15, fontWeight: 600, color: c.accent, textDecoration: 'none' }}
      onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
      onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
    >
      ← Back to case studies
    </a>
  </div>
);

// paragraphs: [string], stats: [{ stat, label, desc }]
export const OverviewSection = ({ c, label, title, paragraphs, stats }) => (
  <section className={`${GUTTER} py-16 md:py-20 flex flex-col lg:flex-row gap-12 lg:gap-16`} style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
      <span style={{ fontSize: 16, fontWeight: 600, color: c.accent, letterSpacing: '0.32px', textTransform: 'uppercase' }}>{label}</span>
      <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', fontWeight: 700, color: c.primary, lineHeight: 1.34, margin: 0 }}>{title}</h2>
      {paragraphs.map((text, i) => (
        <p key={i} style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>{text}</p>
      ))}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 lg:w-[360px] lg:flex-shrink-0">
      {stats.map(({ stat, label: l, desc }) => (
        <div key={l} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontSize: 'clamp(36px, 4vw, 48px)', fontWeight: 700, color: c.accent, letterSpacing: '-0.96px', lineHeight: 1, whiteSpace: 'nowrap' }}>{stat}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{l}</span>
            <span style={{ fontSize: 14, fontWeight: 400, color: c.muted, lineHeight: 1.4 }}>{desc}</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

// Sidebar-title problem list: points: [{ title, desc }]
export const ProblemSection = ({ c, label, title, intro, points }) => (
  <section className={`${GUTTER} py-16 md:py-24 flex flex-col lg:flex-row gap-10 lg:gap-20`}>
    <div className="lg:w-[360px] lg:flex-shrink-0" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <SectionLabel c={c} muted>{label}</SectionLabel>
      <h2 style={{ fontSize: 'clamp(26px, 3vw, 32px)', fontWeight: 700, color: c.primary, lineHeight: 1.2, margin: 0 }}>{title}</h2>
    </div>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 32 }}>
      <p style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 400, color: c.secondary, lineHeight: 1.5, margin: 0 }}>{intro}</p>
      <Rows
        c={c}
        items={points}
        render={({ title: t, desc }, i) => (
          <div style={{ padding: '24px 0', display: 'flex', gap: 20, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 16, fontWeight: 600, color: c.accent, width: 32, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{t}</span>
              <span style={{ fontSize: 15, fontWeight: 400, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </div>
          </div>
        )}
      />
    </div>
  </section>
);

// items: [{ title, desc }]
export const PrinciplesSection = ({ c, label, title, items, tinted }) => (
  <Section c={c} label={label} title={title} tinted={tinted}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map(({ title: t, desc }, i) => (
        <div key={t} style={{ backgroundColor: tinted ? c.bg : c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 16, fontWeight: 700, color: c.accent, width: 28, flexShrink: 0 }}>{String(i + 1).padStart(2, '0')}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{t}</span>
            <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

// cards: [{ label, title, desc }]
export const SolutionSection = ({ c, label, title, intro, cards, tinted }) => (
  <Section c={c} label={label} title={title} intro={intro} tinted={tinted}>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {cards.map(({ label: l, title: t, desc }) => (
        <div key={l} style={{ backgroundColor: tinted ? c.bg : c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.52px', textTransform: 'uppercase' }}>{l}</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span style={{ fontSize: 19, fontWeight: 600, color: c.primary }}>{t}</span>
            <span style={{ fontSize: 15, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export const NextProjectSection = ({ c, navigate, title, subtitle, path }) => (
  <section className={`${GUTTER} py-20 md:py-28`} style={{ borderTop: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', gap: 24, overflow: 'hidden' }}>
    <span style={{ fontSize: 13, fontWeight: 600, color: c.muted, letterSpacing: '0.26px', textTransform: 'uppercase' }}>
      (Next Project Design Spec)
    </span>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
        <h2 style={{ fontSize: 'clamp(36px, 7vw, 96px)', fontWeight: 700, color: c.primary, letterSpacing: '-0.03em', lineHeight: 1, margin: 0 }}>{title}</h2>
        <p style={{ fontSize: 'clamp(18px, 2.4vw, 32px)', fontWeight: 400, color: c.secondary, margin: 0 }}>{subtitle}</p>
      </div>
      <button
        onClick={() => navigate(path)}
        style={{
          width: 72, height: 72, borderRadius: 36, flexShrink: 0,
          backgroundColor: c.accent,
          border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 24, color: '#ffffff',
          transition: 'opacity 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
        onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
        aria-label="View next project"
      >
        →
      </button>
    </div>
  </section>
);

export const CaseStudyFooter = ({ c }) => (
  <footer className={`${GUTTER} pt-16 md:pt-20 pb-11`} style={{ borderTop: `1px solid ${c.border}`, display: 'flex', flexDirection: 'column', gap: 48 }}>
    <h2 style={{ fontSize: 'clamp(34px, 5vw, 60px)', fontWeight: 600, color: c.primary, letterSpacing: '-0.6px', lineHeight: 1.18, margin: 0 }}>
      Let's build the next intelligent system together.
    </h2>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 'clamp(18px, 2vw, 22px)', fontWeight: 500, color: c.primary }}>pritish@example.com</span>
      <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
        {['LinkedIn', 'GitHub', 'Figma Community'].map(link => (
          <span key={link} style={{ fontSize: 15, fontWeight: 500, color: c.muted }}>{link}</span>
        ))}
      </div>
    </div>
    <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
      <span style={{ fontSize: 13, fontWeight: 400, color: c.muted }}>© 2026 Pritish Sai. Constructed with strict tokens.</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: c.accent }} />
        <span style={{ fontSize: 13, fontWeight: 500, color: c.accent }}>Available for Q3 Projects</span>
      </div>
    </div>
  </footer>
);

// Frame for the hero concept illustrations
export const ConceptNote = ({ c }) => (
  <span style={{ fontSize: 12, color: c.muted }}>Concept illustration</span>
);
