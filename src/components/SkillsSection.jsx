import React from 'react';

const expertiseAreas = [
    {
        title: "End-to-End Product Design for Enterprise AI",
        skills: [
            "Product Strategy & UX Architecture",
            "AI-Driven Workflow Design",
            "Complex Information Architecture",
            "End-to-End Service & Journey Mapping",
        ],
    },
    {
        title: "Mixed-Methods Research & Validation",
        skills: [
            "Behavioral Research & Synthesis",
            "Multi-Role Interaction Design",
            "Systems Design for Regulated Environments",
        ],
    },
    {
        title: "High-Fidelity Prototyping & Interface Design",
        skills: [
            "Prototyping for Complex Logic",
            "Data Interaction & Visualization",
            "AI Explainability & Trust Modeling",
        ],
    },
    {
        title: "Scalable Design Systems",
        skills: [
            "Component Engineering",
            "Design Token Architecture",
            "Enterprise Systems Architecture",
        ],
    },
    {
        title: "Cross-Functional Leadership",
        skills: [
            "Stakeholder Alignment Strategy",
            "Cross-Functional Product Alignment",
            "Executive Communication",
        ],
    },
];

// "Services": the expertise areas as a numbered list (01, 02, ...).
// Each row is number / area title / its existing skills joined on one line.
const SkillsSection = () => {
    return (
        <section
            id="section-2"
            style={{ backgroundColor: 'var(--bg-page)', borderTop: '1px solid var(--border-subtle)', paddingTop: 120, paddingBottom: 120 }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <div style={{ marginBottom: 64 }}>
                    <p
                        className="uppercase mb-4"
                        style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-tertiary)', letterSpacing: '1.04px', lineHeight: 1.2 }}
                    >
                        Expertise
                    </p>
                    <h2
                        style={{
                            fontSize: 'clamp(32px, 4vw, 48px)',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            lineHeight: 1.1,
                            letterSpacing: '-1px',
                            margin: 0,
                        }}
                    >
                        Core Capabilities
                    </h2>
                </div>

                <ol style={{ listStyle: 'none', padding: 0, margin: 0, borderBottom: '1px solid var(--border-subtle)' }}>
                    {expertiseAreas.map((area, index) => (
                        <li
                            key={index}
                            className="grid grid-cols-[48px_1fr] md:grid-cols-[96px_1fr_1.2fr] gap-x-6 md:gap-x-10 gap-y-2 items-baseline"
                            style={{ borderTop: '1px solid var(--border-subtle)', padding: '32px 0' }}
                        >
                            <span
                                style={{
                                    fontSize: 'clamp(20px, 2vw, 28px)',
                                    fontWeight: 600,
                                    color: 'var(--accent)',
                                    lineHeight: 1.2,
                                    fontVariantNumeric: 'tabular-nums',
                                }}
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3
                                style={{
                                    fontSize: 'clamp(20px, 2vw, 28px)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    lineHeight: 1.2,
                                    letterSpacing: '-0.3px',
                                    margin: 0,
                                }}
                            >
                                {area.title}
                            </h3>
                            <p
                                className="col-start-2 md:col-start-3"
                                style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}
                            >
                                {area.skills.join(' · ')}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default SkillsSection;
