import React from 'react';
import { Section } from './caseStudySections';

// Data-driven research artifacts for the /work case study pages.
// Every component reads the project's Pulse export (src/data/pulse/<slug>.json) so the site and Pulse stay one source of truth.
// All take the page colour object `c` and follow the page theme.

// User flow board key (~/dev/mvp-creator/shared/userFlowBoardKey.js): shape says what a node is, colour says who acts.
const KEY = {
  entry: { fill: '#CDF4D3', stroke: '#66D575' },
  exit:  { fill: '#FFC7C2', stroke: '#F24822' },
  step:  { fill: '#FFFFFF', stroke: '#757575' },
  sys:   { fill: '#C2E5FF', stroke: '#3DADFF' },
  ask:   { fill: '#C2E5FF', stroke: '#3DADFF' },
  stuck: { fill: '#FFE0C2', stroke: '#FF9E42' },
};
const INK = '#1d2029'; // text on the key fills, readable in both themes

const Chip = ({ c, children, tone }) => (
  <span style={{
    display: 'inline-block', fontSize: 12, fontWeight: 600, letterSpacing: '0.2px',
    padding: '4px 10px', borderRadius: 99,
    backgroundColor: tone === 'warn' ? '#FFE0C2' : c.accentSubtle,
    border: `1px solid ${tone === 'warn' ? '#FF9E42' : c.accent}`,
    color: tone === 'warn' ? INK : c.accent,
  }}>{children}</span>
);

const Scroller = ({ children, minWidth }) => (
  <div style={{ overflowX: 'auto', padding: '10px 0 12px', WebkitOverflowScrolling: 'touch' }}>
    <div style={{ minWidth }}>{children}</div>
  </div>
);

// ── Empathy map ─────────────────────────────────────────────────────────────
const Quadrant = ({ c, title, items, accent }) => (
  <div style={{ backgroundColor: c.bg, border: `1px solid ${c.border}`, borderTop: `3px solid ${accent}`, borderRadius: 16, padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
    <span style={{ fontSize: 13, fontWeight: 700, color: c.primary, letterSpacing: '0.52px', textTransform: 'uppercase' }}>{title}</span>
    <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
      {items.map((t, i) => (
        <li key={i} style={{ fontSize: 15, color: c.secondary, lineHeight: 1.5, paddingLeft: 14, position: 'relative' }}>
          <span style={{ position: 'absolute', left: 0, top: 9, width: 5, height: 5, borderRadius: 99, backgroundColor: accent }} />
          {t}
        </li>
      ))}
    </ul>
  </div>
);

export const EmpathyMapSection = ({ c, data, label, title, persona, tinted }) => {
  const e = data.empathyMap;
  return (
    <Section c={c} label={label} title={title} tinted={tinted}
      intro={persona ? `What ${persona} says, thinks, does and feels — and where it hurts.` : undefined}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Quadrant c={c} title="Says" items={e.says} accent="#3DADFF" />
        <Quadrant c={c} title="Thinks" items={e.thinks} accent="#874FFF" />
        <Quadrant c={c} title="Does" items={e.does} accent="#66D575" />
        <Quadrant c={c} title="Feels" items={e.feels} accent="#FFC943" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Quadrant c={c} title="Pains" items={e.pains} accent="#F24822" />
        <Quadrant c={c} title="Gains" items={e.gains} accent={c.accent} />
      </div>
    </Section>
  );
};

// ── Customer journey map ────────────────────────────────────────────────────
export const JourneyMapSection = ({ c, data, label, title, tinted }) => {
  const j = data.journey;
  const n = j.stages.length;
  return (
    <Section c={c} label={label} title={title} tinted={tinted} intro={j.goal}>
      <Scroller minWidth={n * 250}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, minmax(230px, 1fr))`, gap: 14 }}>
          {j.stages.map((s, i) => (
            <div key={s.id || i} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ backgroundColor: c.accent, color: '#fff', borderRadius: 14, padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'baseline' }}>
                <span style={{ fontSize: 13, fontWeight: 700, opacity: 0.8 }}>{String(i + 1).padStart(2, '0')}</span>
                <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.25 }}>{s.name}</span>
              </div>
              <Cell c={c} head="Doing"><ul style={{ margin: 0, paddingLeft: 16 }}>{s.steps.map((t, k) => <li key={k} style={{ marginBottom: 6 }}>{t}</li>)}</ul></Cell>
              <Cell c={c} head="Feeling"><span style={{ fontStyle: 'italic' }}>{s.emotion}</span></Cell>
              <Cell c={c} head="Pain points" tone="#FFE0C2" edge="#FF9E42"><ul style={{ margin: 0, paddingLeft: 16 }}>{s.painPoints.map((t, k) => <li key={k} style={{ marginBottom: 6 }}>{t}</li>)}</ul></Cell>
              <Cell c={c} head="Opportunities" tone={c.accentSubtle} edge={c.accent}><ul style={{ margin: 0, paddingLeft: 16 }}>{s.opportunities.map((t, k) => <li key={k} style={{ marginBottom: 6 }}>{t}</li>)}</ul></Cell>
            </div>
          ))}
        </div>
      </Scroller>
    </Section>
  );
};

const Cell = ({ c, head, tone, edge, children }) => (
  <div style={{ backgroundColor: tone || c.bg, border: `1px solid ${edge || c.border}`, borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
    <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', color: tone ? INK : c.muted }}>{head}</span>
    <div style={{ fontSize: 14, color: tone ? INK : c.secondary, lineHeight: 1.45 }}>{children}</div>
  </div>
);

// ── User flow (board key shapes and colours) ────────────────────────────────
const Arrow = ({ c }) => (
  <svg width="36" height="20" viewBox="0 0 36 20" style={{ flexShrink: 0, alignSelf: 'center' }} aria-hidden="true">
    <path d="M0 10h30m0 0l-7-6m7 6l-7 6" stroke={c.muted} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FlowNode = ({ step, i }) => {
  const type = step.type;
  const k = type === 'system-action' ? KEY.sys : KEY.step;
  const common = { width: 200, minHeight: 92, display: 'flex', flexDirection: 'column', gap: 6, justifyContent: 'center', color: INK };
  if (type === 'user-decision') {
    return (
      <div style={{ position: 'relative', width: 200, height: 150, flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 14, transform: 'rotate(45deg)', backgroundColor: KEY.ask.fill, border: `3px solid ${KEY.ask.stroke}`, borderRadius: 10 }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 34px', color: INK, fontSize: 13, fontWeight: 600, lineHeight: 1.25 }}>
          {step.label}
        </div>
      </div>
    );
  }
  return (
    <div style={{ ...common, flexShrink: 0, backgroundColor: k.fill, border: `3px solid ${k.stroke}`, borderRadius: 18, padding: '14px 16px' }}>
      <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', opacity: 0.7 }}>
        {type === 'system-action' ? `System step ${i + 1}` : `Step ${i + 1}`}
      </span>
      <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{step.label}</span>
    </div>
  );
};

const Terminal = ({ kind, label }) => (
  <div style={{ flexShrink: 0, width: 190, minHeight: 70, backgroundColor: KEY[kind].fill, border: `3px solid ${KEY[kind].stroke}`, borderRadius: 28, padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: INK, fontSize: 12, fontWeight: 700, lineHeight: 1.3 }}>
    {label}
  </div>
);

export const UserFlowSection = ({ c, data, label, title, tinted }) => {
  const f = data.userFlow;
  const legend = [
    ['Entry point', KEY.entry, 40], ['Exit point', KEY.exit, 40], ['Step', KEY.step, 10], ['System step', KEY.sys, 10], ['Decision', KEY.ask, 4], ['Stuck path', KEY.stuck, 10],
  ];
  return (
    <Section c={c} label={label} title={title} tinted={tinted}
      intro={`${f.persona} — ${f.goal}`}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
        {legend.map(([n, k, r]) => (
          <span key={n} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600, color: c.secondary }}>
            <span style={{ width: 22, height: 14, backgroundColor: k.fill, border: `2px solid ${k.stroke}`, borderRadius: r, transform: n === 'Decision' ? 'rotate(45deg) scale(.75)' : undefined }} />{n}
          </span>
        ))}
      </div>
      <Scroller minWidth={Math.max(900, f.steps.length * 240 + 420)}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 4 }}>
          <div style={{ paddingTop: 10 }}><Terminal kind="entry" label={f.entryPoint} /></div>
          {f.steps.map((s, i) => (
            <React.Fragment key={s.id || i}>
              <div style={{ paddingTop: 36 }}><Arrow c={c} /></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 200, flexShrink: 0 }}>
                <FlowNode step={s} i={i} />
                {(s.branches || []).map((b, k) => (
                  <div key={k} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{b.condition}</span>
                    <div style={{ backgroundColor: KEY.step.fill, border: `2px solid ${KEY.step.stroke}`, borderRadius: 14, padding: '8px 12px', fontSize: 12, color: INK, lineHeight: 1.35 }}>{b.outcome}</div>
                  </div>
                ))}
                {s.errorPath && (
                  <div style={{ backgroundColor: KEY.stuck.fill, border: `2px dashed ${KEY.stuck.stroke}`, borderRadius: 14, padding: '8px 12px', fontSize: 12, color: INK, lineHeight: 1.35 }}>
                    <b>Stuck path: </b>{s.errorPath}
                  </div>
                )}
              </div>
            </React.Fragment>
          ))}
          <div style={{ paddingTop: 36 }}><Arrow c={c} /></div>
          <div style={{ paddingTop: 10 }}><Terminal kind="exit" label={f.exitPoint} /></div>
        </div>
      </Scroller>
    </Section>
  );
};

// ── Experience map ──────────────────────────────────────────────────────────
export const ExperienceMapSection = ({ c, data, label, title, tinted }) => {
  const m = data.experienceMap;
  return (
    <Section c={c} label={label} title={title} tinted={tinted} intro={m.overview}>
      <Scroller minWidth={m.phases.length * 260}>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${m.phases.length}, minmax(240px, 1fr))`, gap: 14 }}>
          {m.phases.map((p, i) => (
            <div key={p.id || i} style={{ backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: 16, padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: c.accent, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Phase {i + 1}</span>
              <span style={{ fontSize: 17, fontWeight: 700, color: c.primary, lineHeight: 1.25 }}>{p.name}</span>
              <span style={{ fontSize: 12, color: c.muted, lineHeight: 1.4 }}>{p.channel}</span>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 13, color: c.secondary, lineHeight: 1.45 }}>
                {p.touchpoints.map((t, k) => <li key={k} style={{ marginBottom: 4 }}>{t}</li>)}
              </ul>
              <p style={{ margin: 0, fontSize: 13, color: c.secondary, lineHeight: 1.5 }}>{p.experience}</p>
              {p.emotion && <Chip c={c}>{p.emotion}</Chip>}
            </div>
          ))}
        </div>
      </Scroller>
    </Section>
  );
};

// ── Service blueprint (swimlanes) ───────────────────────────────────────────
export const ServiceBlueprintSection = ({ c, data, label, title, tinted }) => {
  const b = data.serviceBlueprint;
  const lanes = [
    ['customerAction', 'Customer action', '#EDE9FE', '#7C3AED'],
    ['frontstage', 'Frontstage', '#CDF4D3', '#66D575'],
    ['backstage', 'Backstage', '#C2E5FF', '#3DADFF'],
    ['support', 'Support systems', '#FFF1C2', '#FFC943'],
    ['evidence', 'Evidence', '#FFE0C2', '#FF9E42'],
  ];
  const cols = b.steps.length;
  return (
    <Section c={c} label={label} title={title} tinted={tinted} intro={b.overview}>
      <Scroller minWidth={150 + cols * 220}>
        <div style={{ display: 'grid', gridTemplateColumns: `130px repeat(${cols}, minmax(200px, 1fr))`, gap: 8 }}>
          <div />
          {b.steps.map((s, i) => (
            <div key={s.id || i} style={{ fontSize: 14, fontWeight: 700, color: c.primary, padding: '4px 4px 8px', borderBottom: `2px solid ${c.accent}` }}>
              <span style={{ color: c.accent, marginRight: 6 }}>{i + 1}</span>{s.name}
            </div>
          ))}
          {lanes.map(([k, name, fill, stroke]) => (
            <React.Fragment key={k}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.4px', textTransform: 'uppercase', color: c.muted, display: 'flex', alignItems: 'center' }}>{name}</div>
              {b.steps.map((s, i) => (
                <div key={i} style={{ backgroundColor: fill, border: `2px solid ${stroke}`, borderRadius: 12, padding: '10px 12px', fontSize: 12.5, color: INK, lineHeight: 1.4 }}>{s[k]}</div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </Scroller>
    </Section>
  );
};

// ── Storyboard ──────────────────────────────────────────────────────────────
export const StoryboardSection = ({ c, data, label, title, tinted }) => {
  const s = data.storyboard;
  return (
    <Section c={c} label={label} title={title} tinted={tinted} intro={s.scenario}>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {s.frames.map((f, i) => (
          <figure key={f.id || i} style={{ margin: 0, backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: 18, padding: 22, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ width: 32, height: 32, borderRadius: 99, backgroundColor: c.accent, color: '#fff', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{f.panel}</span>
              {f.emotion && <Chip c={c}>{f.emotion}</Chip>}
            </div>
            <p style={{ margin: 0, fontSize: 15, color: c.secondary, lineHeight: 1.55 }}>{f.description}</p>
            {f.dialogue && <blockquote style={{ margin: 0, paddingLeft: 14, borderLeft: `3px solid ${c.accent}`, fontSize: 14, fontStyle: 'italic', color: c.primary, lineHeight: 1.5 }}>{f.dialogue}</blockquote>}
          </figure>
        ))}
      </div>
    </Section>
  );
};

// ── Information architecture ────────────────────────────────────────────────
const IANode = ({ c, node, nodes }) => {
  const kids = nodes.filter((n) => n.parentId === node.id);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div title={node.description} style={{
        backgroundColor: node.level === 0 ? c.accent : c.bg, color: node.level === 0 ? '#fff' : c.primary,
        border: `1px solid ${node.level === 0 ? c.accent : c.border}`, borderRadius: 12, padding: '10px 14px',
      }}>
        <div style={{ fontSize: node.level === 1 ? 15 : 13.5, fontWeight: node.level < 2 ? 700 : 600 }}>{node.label}</div>
        {node.description && <div style={{ fontSize: 12, lineHeight: 1.4, marginTop: 3, opacity: node.level === 0 ? 0.9 : 1, color: node.level === 0 ? '#fff' : c.muted }}>{node.description}</div>}
      </div>
      {kids.length > 0 && (
        <div style={{ marginLeft: 14, paddingLeft: 14, borderLeft: `2px solid ${c.border}`, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {kids.map((k) => <IANode key={k.id} c={c} node={k} nodes={nodes} />)}
        </div>
      )}
    </div>
  );
};

export const InformationArchitectureSection = ({ c, data, label, title, tinted }) => {
  const ia = data.informationArchitecture;
  const root = ia.nodes.find((n) => n.level === 0);
  const l1 = ia.nodes.filter((n) => n.parentId === root.id);
  return (
    <Section c={c} label={label} title={title} tinted={tinted} intro={ia.overview}>
      <IANode c={{ ...c }} node={{ ...root }} nodes={[]} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {l1.map((n) => <IANode key={n.id} c={c} node={n} nodes={ia.nodes} />)}
      </div>
    </Section>
  );
};

// ── Importance vs effectiveness matrix ──────────────────────────────────────
export const ImportanceMatrixSection = ({ c, data, label, title, tinted }) => {
  const items = data.importanceMatrix.items;
  const W = 560, H = 420, P = 44;
  const lo = Math.min(...items.flatMap((i) => [i.importance, i.solutionEffectiveness]), 0.5);
  const scale = (v) => (Math.max(v, lo) - lo) / (1 - lo);
  const x = (v) => P + scale(v) * (W - P * 2);
  const y = (v) => H - P - scale(v) * (H - P * 2);
  return (
    <Section c={c} label={label} title={title} tinted={tinted}
      intro="What matters most to the person, against how well the solution answers it. Top right is where the product has to be strongest.">
      <div className="flex flex-col lg:flex-row gap-10">
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 640, flexShrink: 0 }} role="img" aria-label="Importance versus solution effectiveness scatter plot">
          <rect x={P} y={P} width={W - P * 2} height={H - P * 2} fill={c.bg} stroke={c.border} rx="12" />
          <line x1={W / 2} y1={P} x2={W / 2} y2={H - P} stroke={c.border} strokeDasharray="5 5" />
          <line x1={P} y1={H / 2} x2={W - P} y2={H / 2} stroke={c.border} strokeDasharray="5 5" />
          <text x={W - P - 8} y={P + 20} textAnchor="end" fontSize="11" fontWeight="700" fill={c.accent}>CORE STRENGTH</text>
          <text x={P + 8} y={P + 20} fontSize="11" fontWeight="700" fill={c.muted}>OVER-SERVED</text>
          <text x={W - P - 8} y={H - P - 10} textAnchor="end" fontSize="11" fontWeight="700" fill="#F24822">GAP</text>
          <text x={W / 2} y={H - 10} textAnchor="middle" fontSize="12" fill={c.muted}>Importance to the person →</text>
          <text x={14} y={H / 2} textAnchor="middle" fontSize="12" fill={c.muted} transform={`rotate(-90 14 ${H / 2})`}>Solution effectiveness →</text>
          {items.map((it, i) => (
            <g key={it.id || i}>
              <circle cx={x(it.importance)} cy={y(it.solutionEffectiveness)} r="13" fill={c.accent} opacity="0.92" />
              <text x={x(it.importance)} y={y(it.solutionEffectiveness) + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">{i + 1}</text>
            </g>
          ))}
        </svg>
        <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
          {items.map((it, i) => (
            <li key={it.id || i} style={{ display: 'flex', gap: 12 }}>
              <span style={{ width: 24, height: 24, borderRadius: 99, backgroundColor: c.accent, color: '#fff', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ fontSize: 15, fontWeight: 600, color: c.primary }}>{it.label}</span>
                <span style={{ fontSize: 13, color: c.muted, lineHeight: 1.4 }}>{it.description}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

// ── Prototype gallery (frames exported from Figma, src/data/prototypes/<slug>.json) ──
export const PrototypeSection = ({ c, data, label, title, intro, tinted }) => {
  const [active, setActive] = React.useState(0);
  const screens = data.screens.filter((s) => s.file);
  if (screens.length === 0) return null;
  const cur = screens[Math.min(active, screens.length - 1)];
  const go = (d) => setActive((i) => (i + d + screens.length) % screens.length);
  return (
    <Section c={c} label={label} title={title} tinted={tinted}
      intro={intro || 'The redesigned interface, screen by screen. Illustrative data throughout.'}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ borderRadius: 18, overflow: 'hidden', border: `1px solid ${c.borderDark}`, boxShadow: '0 24px 60px -24px rgba(15,23,42,0.35)', backgroundColor: c.bgSubtle }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: `1px solid ${c.border}`, backgroundColor: c.bg }}>
            {['#FF5F57', '#FEBC2E', '#28C840'].map((k) => <span key={k} style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: k }} />)}
            <span style={{ marginLeft: 10, fontSize: 12, fontWeight: 600, color: c.muted }}>{String(active + 1).padStart(2, '0')} / {String(screens.length).padStart(2, '0')} · {cur.name}</span>
          </div>
          <img key={cur.file} src={cur.file} alt={`${cur.name} — ${cur.caption || ''}`} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: 'auto' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <p style={{ margin: 0, fontSize: 16, color: c.secondary, lineHeight: 1.55, maxWidth: 720 }}>{cur.caption}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[['←', -1, 'Previous screen'], ['→', 1, 'Next screen']].map(([g, d, l]) => (
              <button key={l} type="button" aria-label={l} onClick={() => go(d)}
                style={{ width: 40, height: 40, borderRadius: 99, border: `1px solid ${c.borderDark}`, backgroundColor: c.bg, color: c.primary, fontSize: 16, cursor: 'pointer' }}>{g}</button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }} role="tablist" aria-label="Prototype screens">
          {screens.map((s, i) => (
            <button key={s.file} type="button" role="tab" aria-selected={i === active} onClick={() => setActive(i)}
              style={{ flex: '0 0 auto', width: 168, padding: 0, textAlign: 'left', cursor: 'pointer', backgroundColor: 'transparent', border: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ display: 'block', borderRadius: 10, overflow: 'hidden', border: `2px solid ${i === active ? c.accent : c.border}`, opacity: i === active ? 1 : 0.7 }}>
                <img src={s.file} alt="" loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: 'auto' }} />
              </span>
              <span style={{ fontSize: 12, fontWeight: 600, color: i === active ? c.primary : c.muted, lineHeight: 1.3 }}>{s.name}</span>
            </button>
          ))}
        </div>
        {data.figmaUrl && (
          <a href={data.figmaUrl} target="_blank" rel="noopener noreferrer" style={{ alignSelf: 'flex-start', fontSize: 15, fontWeight: 600, color: c.accent, textDecoration: 'none' }}>
            Open the Figma file →
          </a>
        )}
      </div>
    </Section>
  );
};
