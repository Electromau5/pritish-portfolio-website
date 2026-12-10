import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import db from '../services/db';

const Tag = ({ label }) => (
    <span
        style={{
            padding: '7px 14px',
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 500,
            color: 'var(--text-primary)',
            lineHeight: 1.4,
            whiteSpace: 'nowrap',
        }}
    >
        {label}
    </span>
);

const cardLabelStyle = {
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--text-tertiary)',
    letterSpacing: '0.96px',
    textTransform: 'uppercase',
    lineHeight: 1.2,
    margin: 0,
};

// One labelled block on a work card. Renders nothing when the card data has no value for it.
const CardFact = ({ label, children }) => (
    children ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderTop: '1px solid var(--border-subtle)', paddingTop: 16 }}>
            <p style={cardLabelStyle}>{label}</p>
            <p style={{ fontSize: 16, fontWeight: 400, color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>{children}</p>
        </div>
    ) : null
);

// Large work card: summary info up front. "My role" and "Result" only render when the
// project data carries a `role` / `result` string — nothing is filled in otherwise.
const ProjectCard = ({ project, onClick }) => (
    <article
        onClick={onClick}
        className="grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-16 items-start py-12 md:py-16"
        style={{ borderTop: '1px solid var(--text-primary)', cursor: (project.hasCaseStudy || project.caseStudyPath) ? 'pointer' : 'default' }}
    >
        <div
            style={{
                backgroundColor: 'var(--bg-subtle)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 20,
                overflow: 'hidden',
                aspectRatio: '3 / 2',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
            }}
        >
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            ) : (
                <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
                    1440 × 960 · Project image
                </p>
            )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text-tertiary)', lineHeight: 1.4 }}>
                <span>{project.year}</span>
                <span>·</span>
                <span>{project.subtitle}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <p style={cardLabelStyle}>What it is</p>
                <h3
                    style={{
                        fontSize: 'clamp(28px, 3vw, 40px)',
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.02em',
                        margin: 0,
                    }}
                >
                    {project.title}
                </h3>
                <p
                    style={{
                        fontSize: 17,
                        fontWeight: 400,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6,
                        margin: 0,
                    }}
                >
                    {project.description}
                </p>
            </div>

            <CardFact label="My role">{project.role}</CardFact>
            <CardFact label="Result">{project.result}</CardFact>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 4 }}>
                {project.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                ))}
            </div>
        </div>
    </article>
);

const DesignJourney = () => {
    const navigate = useNavigate();
    const testImage = "/images/hands-ai/hands-ai-cover.png";
    const [publishedCaseStudies, setPublishedCaseStudies] = useState([]);

    const fallbackProjects = [
        {
            id: 1,
            title: "Transforming Healthcare with Smart Automation",
            subtitle: "Healthcare · AI Chatbot",
            year: "2024",
            description: "Redefining healthcare case management by embedding an intelligent assistant that turns complex case workflows into seamless, insight-driven experiences.",
            tags: ["Healthcare", "Conversational AI", "Case Automation"],
            image: "/images/hands-ai/banner.jpg",
            hasCaseStudy: true,
            caseStudyPath: '/work/hands-ai',
        },
        {
            id: 2,
            title: "AI for Smarter School Decisions",
            subtitle: "Education · Data Analytics",
            year: "2023",
            description: "Distilling student and school data into clear, actionable insights that empower educators with real-time clarity and turn data complexity into strategic action.",
            tags: ["AI Insights", "Data Visualization", "Education"],
            image: "/images/ai-school-decisions/banner.jpg",
            hasCaseStudy: true,
            caseStudyPath: '/work/ai-school-decisions',
        },
        {
            id: 6,
            title: "One Intelligent Case File for NYC Pensions",
            subtitle: "GovTech · AI Workflow",
            year: "NYCERS",
            description: "Modernizing NYC's pension administration system into an AI-assisted workflow that carries every member's case across Legal, Finance, Medical, and Client Services — from application to first pension check.",
            tags: ["GovTech", "AI Workflow", "Legacy Modernization"],
            image: "/images/nycepas/banner.jpg",
            hasCaseStudy: true,
            caseStudyPath: '/work/nycepas',
        },
        {
            id: 3,
            title: "Simplifying Verizon's Engineering Operations",
            subtitle: "Enterprise · Project Management",
            year: "2021",
            description: "Redesigned project management workflows to empower Verizon's engineering and network teams to manage complex initiatives from inception to delivery.",
            tags: ["Project Management", "Workflow Design", "Collaboration"],
            image: "/images/verizon-project-inbox/banner.jpg",
            hasCaseStudy: true,
            caseStudyPath: '/work/verizon-project-inbox',
        },
        {
            id: 7,
            title: "One Real-Time View of the Media Supply Chain",
            subtitle: "Media Infrastructure · Observability",
            year: "NBCUniversal",
            description: "Unifying latency, throughput, and error telemetry across linear, cable, and streaming distribution so NOC engineers catch incidents before viewers ever see a spinner.",
            tags: ["Observability", "Real-time Data", "Incident Response"],
            image: "/images/data-mesh/banner.jpg",
            hasCaseStudy: true,
            caseStudyPath: '/work/data-mesh',
        },
        {
            id: 4,
            title: "Structuring Network Data for Greater Clarity",
            subtitle: "Enterprise · Monitoring Dashboard",
            year: "2021",
            description: "Reengineered Verizon's diagnostic interface by flattening overloaded network hierarchies into a modular, intuitive experience.",
            tags: ["Real-time Data", "Operations", "Data Visibility"],
            image: testImage,
            hasCaseStudy: true,
        },
        {
            id: 5,
            title: "Reimagining Network Search for Field Operations",
            subtitle: "Enterprise · Customer Experience",
            year: "2021",
            description: "Redesigned Verizon's internal search function into an intuitive interface that enhanced metadata transparency and reorganized search logic.",
            tags: ["Customer Experience", "Enterprise Search", "Service Design"],
            image: testImage,
            hasCaseStudy: true,
        },
    ];

    useEffect(() => {
        const fetchPublishedCaseStudies = async () => {
            try {
                const published = await db.caseStudies
                    .where('status')
                    .equals('published')
                    .toArray();
                setPublishedCaseStudies(published);
            } catch (error) {
                console.error('Error fetching published case studies:', error);
            }
        };
        fetchPublishedCaseStudies();
    }, []);

    const cmsProjects = publishedCaseStudies.map((cs) => ({
        id: `cms-${cs.id}`,
        title: cs.title,
        subtitle: cs.subtitle || 'Case Study',
        year: new Date(cs.createdAt).getFullYear().toString(),
        description: cs.sections?.[0]?.content?.[0]?.data?.description || cs.subtitle || '',
        tags: cs.tags || [],
        image: cs.coverImage || testImage,
        hasCaseStudy: true,
        slug: cs.slug,
        isCMS: true,
    }));

    const projects = [...cmsProjects, ...fallbackProjects];

    const handleProjectClick = (project) => {
        if (project.hasCaseStudy) {
            if (project.caseStudyPath) {
                navigate(project.caseStudyPath);
            } else if (project.isCMS && project.slug) {
                navigate(`/case-study/${project.slug}`);
            } else {
                navigate(`/project/${project.id}`);
            }
        }
    };

    return (
        <section
            id="section-3"
            className="py-24 md:py-36"
            style={{ backgroundColor: 'var(--bg-page)', borderTop: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <div className="mb-14 md:mb-20">
                    <p
                        className="uppercase mb-5"
                        style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-tertiary)', letterSpacing: '1.04px', lineHeight: 1.2 }}
                    >
                        Selected Work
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
                        Featured Projects
                    </h2>
                </div>

                <div style={{ borderBottom: '1px solid var(--text-primary)' }}>
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onClick={() => handleProjectClick(project)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default DesignJourney;
