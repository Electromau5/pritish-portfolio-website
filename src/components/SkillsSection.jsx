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

// "Process" section: the expertise areas presented as numbered steps.
const SkillsSection = () => {
    return (
        <section
            id="section-2"
            className="py-24 md:py-36"
            style={{ backgroundColor: 'var(--bg-subtle)', borderTop: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <div className="mb-14 md:mb-20">
                    <p
                        className="uppercase mb-5"
                        style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-tertiary)', letterSpacing: '1.04px', lineHeight: 1.2 }}
                    >
                        Process
                    </p>
                    <h2
                        style={{
                            fontSize: 'clamp(40px, 6vw, 72px)',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            lineHeight: 1.05,
                            letterSpacing: '-0.03em',
                            margin: 0,
                        }}
                    >
                        Core Capabilities
                    </h2>
                </div>

                <ol style={{ listStyle: 'none', padding: 0, margin: 0, borderBottom: '1px solid var(--text-primary)' }}>
                    {expertiseAreas.map((area, index) => (
                        <li
                            key={index}
                            className="grid grid-cols-[56px_1fr] md:grid-cols-[120px_1fr_1fr] gap-x-6 md:gap-x-12 gap-y-5 py-8 md:py-12"
                            style={{ borderTop: '1px solid var(--text-primary)' }}
                        >
                            <span
                                style={{
                                    fontSize: 'clamp(28px, 3.4vw, 44px)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    lineHeight: 1,
                                    letterSpacing: '-0.02em',
                                    fontVariantNumeric: 'tabular-nums',
                                }}
                            >
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <h3
                                style={{
                                    fontSize: 'clamp(22px, 2.4vw, 30px)',
                                    fontWeight: 600,
                                    color: 'var(--text-primary)',
                                    lineHeight: 1.2,
                                    letterSpacing: '-0.01em',
                                    margin: 0,
                                }}
                            >
                                {area.title}
                            </h3>
                            <ul
                                className="col-start-2 md:col-start-3"
                                style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}
                            >
                                {area.skills.map((skill, i) => (
                                    <li
                                        key={i}
                                        style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.5 }}
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default SkillsSection;
