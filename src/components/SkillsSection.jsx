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

// Design Philosophy = the first three expertise areas (cards);
// Skills & Expertise = the remaining areas (short items). Same content, shown once each.
const philosophyAreas = expertiseAreas.slice(0, 3);
const skillAreas = expertiseAreas.slice(3);

const BandHeader = ({ eyebrow, title }) => (
    <div style={{ marginBottom: 56 }}>
        <p
            className="uppercase mb-4"
            style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', letterSpacing: '1.04px', lineHeight: 1.2 }}
        >
            {eyebrow}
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
            {title}
        </h2>
    </div>
);

const bandStyle = {
    backgroundColor: 'var(--bg-subtle)',
    borderTop: '1px solid var(--border-subtle)',
    paddingTop: 96,
    paddingBottom: 96,
};

const PhilosophyBand = () => (
    <section id="section-2" style={bandStyle}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <BandHeader eyebrow="Expertise" title="Design Philosophy" />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {philosophyAreas.map((area, index) => (
                    <div
                        key={area.title}
                        style={{
                            backgroundColor: 'var(--bg-page)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: 12,
                            padding: '32px 28px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 20,
                        }}
                    >
                        <span
                            aria-hidden="true"
                            style={{
                                width: 40,
                                height: 40,
                                borderRadius: 10,
                                backgroundColor: 'var(--accent-subtle)',
                                color: 'var(--accent)',
                                fontSize: 14,
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3
                            style={{
                                fontSize: 20,
                                fontWeight: 600,
                                color: 'var(--text-primary)',
                                lineHeight: 1.3,
                                margin: 0,
                            }}
                        >
                            {area.title}
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {area.skills.map((skill) => (
                                <li
                                    key={skill}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: 999,
                                        backgroundColor: 'var(--accent-subtle)',
                                        color: 'var(--accent)',
                                        fontSize: 13,
                                        fontWeight: 500,
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

const SkillsBand = () => (
    <section id="section-5" style={bandStyle}>
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
            <BandHeader eyebrow="Core Capabilities" title="Skills & Expertise" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">
                {skillAreas.map((area) => (
                    <div key={area.title} style={{ borderTop: '2px solid var(--accent)', paddingTop: 20 }}>
                        <h3
                            style={{
                                fontSize: 18,
                                fontWeight: 600,
                                color: 'var(--text-primary)',
                                lineHeight: 1.4,
                                margin: '0 0 16px',
                            }}
                        >
                            {area.title}
                        </h3>
                        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                            {area.skills.map((skill) => (
                                <li
                                    key={skill}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: 999,
                                        backgroundColor: 'var(--bg-page)',
                                        border: '1px solid var(--border-subtle)',
                                        color: 'var(--text-secondary)',
                                        fontSize: 13,
                                        fontWeight: 500,
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// band: "philosophy" | "skills" — omit to render both bands back to back.
const SkillsSection = ({ band }) => (
    <>
        {band !== 'skills' && <PhilosophyBand />}
        {band !== 'philosophy' && <SkillsBand />}
    </>
);

export default SkillsSection;
