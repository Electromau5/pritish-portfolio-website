import React from 'react';

const HeroSection = ({ onExploreClick }) => {
    return (
        <section
            id="section-0"
            className="min-h-screen flex items-center"
            style={{ backgroundColor: 'var(--bg-page)', paddingTop: 71 }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20 w-full">
                <p
                    className="mb-8 uppercase"
                    style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--text-tertiary)',
                        letterSpacing: '1.04px',
                        lineHeight: 1.2,
                    }}
                >
                    Pritish Sai · Lead Product Designer
                </p>

                <h1
                    className="mb-8"
                    style={{
                        fontSize: 'clamp(48px, 6vw, 80px)',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        lineHeight: 1.05,
                        letterSpacing: '-1.6px',
                        maxWidth: 900,
                    }}
                >
                    Founding Product Designer and <span style={{ color: 'var(--accent)' }}>Design Systems Architect</span>
                </h1>

                <p
                    className="mb-12"
                    style={{
                        fontSize: 20,
                        fontWeight: 400,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                        maxWidth: 680,
                    }}
                >
                    Senior design systems architect working end-to-end with AI. I design in Figma, build the system from zero, implement with Claude Code and Cursor, and ship deployed software — taking enterprise-grade AI products from concept to production. No handoffs, no mockup theater: working software is the deliverable.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                    <button
                        onClick={onExploreClick}
                        style={{
                            padding: '12px 24px',
                            backgroundColor: 'var(--accent)',
                            color: '#ffffff',
                            fontSize: 14,
                            fontWeight: 500,
                            borderRadius: 999,
                            border: 'none',
                            cursor: 'pointer',
                            lineHeight: 1.4,
                            transition: 'background-color 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--accent-hover)'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--accent)'}
                    >
                        View work
                    </button>
                    <a
                        href="mailto:pritish@example.com"
                        style={{
                            padding: '12px 24px',
                            backgroundColor: 'transparent',
                            color: 'var(--text-primary)',
                            fontSize: 14,
                            fontWeight: 500,
                            borderRadius: 999,
                            border: '1px solid var(--text-primary)',
                            cursor: 'pointer',
                            lineHeight: 1.4,
                            textDecoration: 'none',
                            transition: 'background-color 0.15s, color 0.15s',
                            display: 'inline-block',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.backgroundColor = 'var(--text-primary)';
                            e.currentTarget.style.color = 'var(--text-inverse)';
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = 'var(--text-primary)';
                        }}
                    >
                        Get in touch
                    </a>
                </div>

                <div
                    className="flex flex-wrap"
                    style={{ gap: 48, borderTop: '1px solid var(--border-subtle)', paddingTop: 40, marginTop: 64 }}
                >
                    {[
                        { number: '6', label: 'Years — enterprise systems to shipped AI products' },
                        { number: '3', label: 'Shipped AI products — GuardRail AI, Token Intelligence, Bakufu' },
                        { number: '5', label: 'Enterprise employers — Verizon, NBCUniversal, NYC Public Schools, CMA Global, NYCERS' },
                    ].map((stat) => (
                        <div key={stat.label}>
                            <div style={{ fontSize: 40, fontWeight: 600, color: 'var(--accent)', lineHeight: 1.1, marginBottom: 8 }}>
                                {stat.number}
                            </div>
                            <div style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5, maxWidth: 260 }}>
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
