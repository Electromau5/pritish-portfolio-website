import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const cLight = {
  primary:      '#1d2029',
  secondary:    '#494c56',
  muted:        '#64748b',
  accent:       '#059669',
  accentSubtle: '#e6fbf4',
  border:       '#e2e8f0',
  borderDark:   '#cbd5e1',
  bg:           '#ffffff',
  bgSubtle:     '#f8fafc',
};

const cDark = {
  primary:      '#f4f4f4',
  secondary:    '#848484',
  muted:        '#848484',
  accent:       '#34d399',
  accentSubtle: '#1a1919',
  border:       '#2c2b2b',
  borderDark:   '#2c2b2b',
  bg:           '#0f0e0e',
  bgSubtle:     '#1a1919',
};

// Reusable placeholder image block (no real assets — speculative project)
const Placeholder = ({ c, ratio = '1440 × 960', label = 'Concept visual', height = 580 }) => (
  <div style={{
    border: `1px solid ${c.border}`,
    borderRadius: 24,
    height,
    backgroundColor: c.bgSubtle,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  }}>
    <span style={{ fontSize: 13, fontWeight: 500, color: c.muted }}>{ratio} · {label}</span>
    <span style={{ fontSize: 12, fontWeight: 400, color: c.muted, opacity: 0.7 }}>Placeholder</span>
  </div>
);

const NotionPropertyContractPage = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const c = isDark ? cDark : cLight;

  return (
    <div style={{ backgroundColor: c.bg, minHeight: '100vh', fontFamily: 'Inter, -apple-system, sans-serif', color: c.primary }}>

      {/* ── NAV ─────────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        backgroundColor: c.bg,
        borderBottom: `1px solid ${c.border}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '28px 64px',
      }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button
            onClick={() => navigate('/')}
            style={{ fontSize: 16, fontWeight: 600, color: c.primary, background: 'none', border: 'none', padding: 0, cursor: 'pointer', lineHeight: 'normal' }}
          >
            Pritish Sai
          </button>
          <span style={{ fontSize: 16, fontWeight: 500, color: c.muted }}>/ Systems Architect</span>
        </div>
        <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {[['Work', '/#section-3'], ['About', '/#section-1'], ['Resume', '/resume.pdf']].map(([label, href]) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('/resume') ? '_blank' : undefined}
              rel={href.startsWith('/resume') ? 'noopener noreferrer' : undefined}
              style={{ fontSize: 14, fontWeight: 500, color: c.muted, textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.color = c.primary)}
              onMouseLeave={e => (e.currentTarget.style.color = c.muted)}
            >
              {label}
            </a>
          ))}
          <div style={{ backgroundColor: c.accentSubtle, border: `0.5px solid ${c.accent}`, borderRadius: 99, padding: '6px 12px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: c.accent, flexShrink: 0 }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: c.accent, whiteSpace: 'nowrap' }}>Available for Q3 Projects</span>
          </div>
        </div>
      </nav>

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section style={{ paddingTop: 96, paddingBottom: 64, paddingLeft: 64, paddingRight: 64, display: 'flex', flexDirection: 'column', gap: 40, marginTop: 73 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.39px', textTransform: 'uppercase' }}>
            Case Study — Design Systems
          </span>
          <span style={{ fontSize: 13, fontWeight: 500, color: c.muted, textTransform: 'uppercase' }}>
            Speculative Project
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <h1 style={{ fontSize: 96, fontWeight: 700, color: c.primary, lineHeight: 1.02, letterSpacing: '-3.84px', margin: 0 }}>
            Governing Property Sprawl
          </h1>
          <p style={{ fontSize: 32, fontWeight: 400, color: c.secondary, lineHeight: 1.4, margin: 0 }}>
            A design systems case study on Notion's database architecture — building the governance layer that makes every future property type inherit consistency by default.
          </p>
        </div>

        {/* Speculative note */}
        <div style={{
          border: `1px solid ${c.border}`, borderRadius: 16, backgroundColor: c.bgSubtle,
          padding: '20px 24px', display: 'flex', gap: 14, alignItems: 'flex-start',
        }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: c.accent, flexShrink: 0, marginTop: 7 }} />
          <p style={{ fontSize: 15, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
            This is a speculative project — a real friction point in a product I use daily, approached the way I approach every systems problem: find the underlying mechanism before touching the surface.
          </p>
        </div>

        <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 40, display: 'flex', gap: 64, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {[
            { label: 'ROLE',     value: 'Design Systems Lead (Speculative)' },
            { label: 'TIMELINE', value: 'Self-Directed · 2026' },
            { label: 'FOCUS',    value: 'Property System Governance' },
            { label: 'SURFACE',  value: 'Notion · Database Properties' },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: c.muted, letterSpacing: '0.24px', textTransform: 'uppercase' }}>{label}</span>
              <span style={{ fontSize: 15, fontWeight: 500, color: c.primary }}>{value}</span>
            </div>
          ))}
        </div>
        <Placeholder c={c} ratio="1440 × 580" label="Property system — governance overview" height={580} />
      </section>

      {/* ── CONTEXT / OVERVIEW ──────────────────────────────────── */}
      <section style={{ borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`, padding: '80px 64px', display: 'flex', gap: 64, alignItems: 'flex-start' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: c.accent, letterSpacing: '0.32px', textTransform: 'uppercase' }}>(01) Context</span>
          <h2 style={{ fontSize: 36, fontWeight: 700, color: c.primary, lineHeight: 1.34, margin: 0 }}>
            30+ property types, one mostly flat list, and no visible contract.
          </h2>
          <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
            Open the "+ Add a property" menu in any Notion database today and you'll find more than 30 property types stacked in a single, mostly flat list — Text, Number, Select, Multi-select, Date, Person, Files &amp; Media, Checkbox, URL, Email, Phone, Formula, Relation, Rollup, Created time, Created by, Last edited time, Last edited by, Button, and a growing set of AI properties (Auto-fill, Translate, Summarize, and more added regularly).
          </p>
          <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
            Each of these was, at some point, shipped as its own feature by its own team, on its own timeline. The result is a property system that works, but doesn't feel governed.
          </p>
        </div>
        <div style={{ width: 480, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            'Some property types edit inline; others open a modal — and the rule for which is which isn\'t visible anywhere. It\'s memorized through use.',
            'The Formula editor is a fully separate visual language — its own typography, its own interaction model — dropped into a database that otherwise looks nothing like it.',
            'AI properties carry a distinct sparkle-and-purple treatment that reads as bolted on, because it was never folded into the core token set the rest of the system draws from.',
            'There\'s no visible contract for what a new property type must satisfy before it ships — no shared config layout, no shared icon logic, no conformance check.',
          ].map((text, i) => (
            <div key={i} style={{ backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 12, padding: 20, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span style={{ fontSize: 13, fontWeight: 700, color: c.accent, flexShrink: 0, marginTop: 1 }}>{String(i + 1).padStart(2, '0')}</span>
              <span style={{ fontSize: 14, fontWeight: 400, color: c.secondary, lineHeight: 1.5 }}>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY THIS IS A SYSTEMS PROBLEM ───────────────────────── */}
      <section style={{ padding: '96px 64px', display: 'flex', gap: 80, alignItems: 'flex-start' }}>
        <div style={{ width: 360, flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 20 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.muted, letterSpacing: '0.26px', textTransform: 'uppercase' }}>(02) The Real Problem</span>
          <h2 style={{ fontSize: 32, fontWeight: 700, color: c.primary, lineHeight: 1.2, margin: 0 }}>
            This is sprawl that compounds.
          </h2>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
          <p style={{ fontSize: 22, fontWeight: 400, color: c.secondary, lineHeight: 1.5, margin: 0 }}>
            None of this breaks the product. But it's the exact kind of sprawl that compounds: every new property type — and Notion ships them often, especially AI-driven ones — adds another one-off pattern instead of reinforcing a shared one.
          </p>
          <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
            That compounding cost is a design systems problem, not a UI problem. It's the kind of thing a Design Systems team is supposed to catch before it's 40 property types deep instead of 30.
          </p>
        </div>
      </section>

      {/* ── THE SYSTEM I'D BUILD ────────────────────────────────── */}
      <section style={{ backgroundColor: c.bgSubtle, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`, padding: '96px 64px', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.26px', textTransform: 'uppercase' }}>(03) The System I'd Build</span>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: c.primary, margin: 0, maxWidth: 820, lineHeight: 1.2 }}>
            Not a redesign of property types — the governance layer underneath them.
          </h2>
          <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0, maxWidth: 820 }}>
            Rather than redesigning individual property types, I'd build the governance layer that makes every future property type — internal or third-party — inherit consistency by default. Four layers.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {[
            { num: '01 / Token Set',            title: 'A unified property token set',      desc: 'One token architecture spanning icon treatment, color logic, and elevation — including AI properties, folded into the same system rather than living in a separate visual dialect. AI-generated content gets a consistent, legible signal that it\'s AI-touched, without requiring its own competing design language.' },
            { num: '02 / Interaction Contract', title: 'An interaction contract',           desc: 'A single, documented rule for when a property edits inline versus in a modal, based on data complexity — not team preference or shipping convenience. This is the kind of decision that should be invisible to the end user precisely because it\'s consistent.' },
            { num: '03 / Config Template',      title: 'A configuration panel template',    desc: 'Every property type\'s settings panel — from a simple checkbox to a multi-step Formula editor — follows the same layout schema: label, description, type-specific configuration, validation state. The Formula editor doesn\'t need to simplify; it needs to conform.' },
            { num: '04 / Conformance Layer',    title: 'A conformance validation layer',    desc: 'A lightweight internal tool that audits any new or modified property-type spec against the token, interaction, and layout contracts before it reaches engineering. The AI makes the conformance call within a scoped ruleset — I own the ruleset itself, not the individual judgment calls. That\'s the difference between "AI-assisted review" and a governed system.' },
          ].map(({ num, title, desc }) => (
            <div key={num} style={{ backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: c.accent, letterSpacing: '0.56px', textTransform: 'uppercase' }}>{num}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span style={{ fontSize: 20, fontWeight: 600, color: c.primary }}>{title}</span>
                <span style={{ fontSize: 15, fontWeight: 400, color: c.muted, lineHeight: 1.6 }}>{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── EXECUTION ───────────────────────────────────────────── */}
      <section style={{ padding: '96px 64px', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.26px', textTransform: 'uppercase' }}>(04) Execution</span>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: c.primary, margin: 0 }}>A variant architecture, and a tool I'd actually build.</h2>
        </div>
        <div style={{ display: 'flex', gap: 64, alignItems: 'flex-start' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
              In practice, this is a Figma component library with a true variant architecture — one property-type component with type-specific instances, rather than 30+ independently maintained components that happen to look similar. The configuration panel template ships as a Figma component with defined slots, so a new property type is assembled from the template rather than designed from a blank frame.
            </p>
            <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0 }}>
              The conformance tool is the piece I'd actually build, not just document — consistent with how I work: a vibe-coded internal agent that ingests a new property-type spec (icon, interaction pattern, config panel structure) and flags any deviation from the governed contract before it's reviewed by a human designer. This mirrors the design-ops tooling I built at CMA and NYCERS to catch drift at the system level instead of relying on manual review to catch it late.
            </p>
          </div>
          <div style={{ width: 480, flexShrink: 0 }}>
            <Placeholder c={c} ratio="480 × 360" label="Variant architecture + conformance tool" height={360} />
          </div>
        </div>
      </section>

      {/* ── WHAT I'D VALIDATE ───────────────────────────────────── */}
      <section style={{ backgroundColor: c.bgSubtle, borderTop: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}`, padding: '96px 64px', display: 'flex', flexDirection: 'column', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.26px', textTransform: 'uppercase' }}>(05) What I'd Validate — Not Claim</span>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: c.primary, margin: 0, maxWidth: 820, lineHeight: 1.2 }}>
            No invented percentages. Falsifiable questions instead.
          </h2>
          <p style={{ fontSize: 18, fontWeight: 400, color: c.secondary, lineHeight: 1.6, margin: 0, maxWidth: 820 }}>
            Because this is speculative, I'm not going to hand you invented percentages — that's not rigor, it's decoration. A governance system that can't be validated against real usage isn't a system, it's an opinion. Here's what I'd actually test post-implementation.
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {[
            { label: 'Efficiency',   title: 'Type-selection time',                tag: 'New vs. power users',        desc: 'Does a restructured, tokenized property menu measurably reduce time-to-select for both new and power users, versus the current flat list?' },
            { label: 'Velocity',     title: 'Shipping velocity for new types',    tag: 'Design → engineering',       desc: 'Does a governed contract shorten design-to-engineering handoff time for a new property type, compared to the current ad hoc process?' },
            { label: 'Conformance',  title: 'Conformance rate',                   tag: 'First-submission pass rate', desc: 'What percentage of new property-type specs pass the automated audit on first submission — and does that rate improve as teams internalize the contract?' },
            { label: 'Legibility',   title: 'AI-property legibility',             tag: 'Confidence, not identity',   desc: 'Does folding AI properties into the core token set change how confidently users tell AI-generated field values apart from user-entered ones — and does that confidence go up or down?' },
          ].map(({ label, title, tag, desc }) => (
            <div key={label} style={{ backgroundColor: c.bg, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: c.muted, textTransform: 'uppercase', letterSpacing: '0.56px' }}>{label}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <span style={{ fontSize: 18, fontWeight: 600, color: c.primary }}>{title}</span>
                <div style={{ display: 'inline-flex', alignSelf: 'flex-start' }}>
                  <span style={{ backgroundColor: c.accentSubtle, border: `0.5px solid ${c.accent}`, borderRadius: 99, padding: '4px 10px', fontSize: 12, fontWeight: 500, color: c.accent }}>{tag}</span>
                </div>
              </div>
              <span style={{ fontSize: 13, fontWeight: 400, color: c.muted, lineHeight: 1.5 }}>{desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY IT MATTERS SYSTEMICALLY ─────────────────────────── */}
      <section style={{ padding: '96px 64px', display: 'flex', flexDirection: 'column', gap: 40 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: c.accent, letterSpacing: '0.26px', textTransform: 'uppercase' }}>(06) Why It Matters Systemically</span>
          <h2 style={{ fontSize: 40, fontWeight: 700, color: c.primary, margin: 0, maxWidth: 900, lineHeight: 1.2 }}>
            The property system is the substrate every workflow is built on.
          </h2>
        </div>
        <p style={{ fontSize: 22, fontWeight: 400, color: c.secondary, lineHeight: 1.5, margin: 0, maxWidth: 900 }}>
          A CRM, a project tracker, a content calendar, and a personal wiki all trace back to the same 30+ property types. Every AI property Notion ships from here forward inherits whatever level of governance exists today. Fixing this isn't about making one menu tidier — it's about making sure the next 20 property types Notion ships don't cost the design system anything to absorb.
        </p>
        <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
          {[
            { org: 'NYCERS', scope: '350,000+ member pension platform — a single governed Figma system across every module.' },
            { org: 'CMA Global', scope: 'Unified design infrastructure across 10+ interconnected modules for a state-wide healthcare platform.' },
          ].map(({ org, scope }) => (
            <div key={org} style={{ flex: 1, backgroundColor: c.bgSubtle, border: `1px solid ${c.border}`, borderRadius: 16, padding: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <span style={{ fontSize: 16, fontWeight: 600, color: c.primary }}>{org}</span>
              <span style={{ fontSize: 15, fontWeight: 400, color: c.muted, lineHeight: 1.6 }}>{scope}</span>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 18, fontWeight: 500, color: c.primary, lineHeight: 1.6, margin: 0, maxWidth: 900 }}>
          That's the same problem I've solved before — building the factory that makes every new output consistent by construction, not by review.
        </p>
      </section>

      {/* ── NEXT PROJECT TEASER ─────────────────────────────────── */}
      <section style={{ borderTop: `1px solid ${c.border}`, padding: '110px 64px', display: 'flex', flexDirection: 'column', gap: 24, overflow: 'hidden' }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: c.muted, letterSpacing: '0.26px', textTransform: 'uppercase' }}>
          (Next Project Design Spec)
        </span>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ fontSize: 96, fontWeight: 700, color: c.primary, letterSpacing: '-2.88px', lineHeight: 1, margin: 0, whiteSpace: 'nowrap' }}>
              AI for School Decisions
            </h2>
            <p style={{ fontSize: 32, fontWeight: 400, color: c.secondary, margin: 0 }}>
              Distilling operational data into clear insight for 1,800 NYC schools.
            </p>
          </div>
          <button
            onClick={() => navigate('/work/ai-school-decisions')}
            style={{
              width: 72, height: 72, borderRadius: 36, flexShrink: 0,
              backgroundColor: c.accent, border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 24, color: '#ffffff', transition: 'opacity 0.15s',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            aria-label="View next project"
          >
            →
          </button>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────── */}
      <footer style={{ borderTop: `1px solid ${c.border}`, paddingTop: 80, paddingBottom: 44, paddingLeft: 64, paddingRight: 64, display: 'flex', flexDirection: 'column', gap: 48 }}>
        <h2 style={{ fontSize: 60, fontWeight: 600, color: c.primary, letterSpacing: '-0.6px', lineHeight: 1.18, margin: 0 }}>
          Let's build the next intelligent system together.
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 22, fontWeight: 500, color: c.primary }}>pritish@example.com</span>
          <div style={{ display: 'flex', gap: 24 }}>
            {['LinkedIn', 'GitHub', 'Figma Community'].map(link => (
              <span key={link} style={{ fontSize: 15, fontWeight: 500, color: c.muted }}>{link}</span>
            ))}
          </div>
        </div>
        <div style={{ borderTop: `1px solid ${c.border}`, paddingTop: 28, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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

export default NotionPropertyContractPage;
