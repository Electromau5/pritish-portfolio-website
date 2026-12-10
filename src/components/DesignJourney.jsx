import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import db from '../services/db';

const Tag = ({ label, accent }) => (
    <span
        style={{
            padding: '6px 12px',
            backgroundColor: accent ? 'var(--accent-subtle)' : 'var(--bg-subtle)',
            border: `1px solid ${accent ? 'transparent' : 'var(--border-subtle)'}`,
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 500,
            color: accent ? 'var(--accent)' : 'var(--text-secondary)',
            lineHeight: 1.4,
            whiteSpace: 'nowrap',
        }}
    >
        {label}
    </span>
);

// Wide card: cover image beside (stacked on mobile) title, summary and tag pills.
const ProjectCard = ({ project, onClick }) => (
    <article
        onClick={onClick}
        className="flex flex-col md:flex-row"
        style={{
            backgroundColor: 'var(--bg-page)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 16,
            overflow: 'hidden',
            cursor: (project.hasCaseStudy || project.caseStudyPath) ? 'pointer' : 'default',
            transition: 'border-color 0.15s, box-shadow 0.15s',
        }}
        onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'var(--accent)';
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(22, 24, 29, 0.08)';
        }}
        onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.boxShadow = 'none';
        }}
    >
        <div
            className="h-[240px] md:h-auto md:min-h-[340px] md:w-[46%]"
            style={{
                backgroundColor: 'var(--bg-subtle)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                position: 'relative',
            }}
        >
            {project.image ? (
                <img
                    src={project.image}
                    alt={project.title}
                    className="md:absolute md:inset-0"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            ) : (
                <p style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
                    1440 × 960 · Project image
                </p>
            )}
        </div>

        <div
            className="p-6 md:p-10"
            style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, flex: 1, minWidth: 0 }}
        >
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 10, fontSize: 13, fontWeight: 500, color: 'var(--text-tertiary)', lineHeight: 1.4 }}>
                <span>{project.year}</span>
                <span>·</span>
                <span>{project.subtitle}</span>
            </div>

            <h3
                style={{
                    fontSize: 'clamp(22px, 2.4vw, 30px)',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    lineHeight: 1.2,
                    letterSpacing: '-0.3px',
                    margin: 0,
                }}
            >
                {project.title}
            </h3>

            <p
                style={{
                    fontSize: 16,
                    fontWeight: 400,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                    margin: 0,
                }}
            >
                {project.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 4 }}>
                {project.tags.map((tag, i) => (
                    <Tag key={tag} label={tag} accent={i === 0} />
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
            style={{ backgroundColor: 'var(--bg-page)', borderTop: '1px solid var(--border-subtle)', paddingTop: 96, paddingBottom: 96 }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <div style={{ marginBottom: 64 }}>
                    <p
                        className="uppercase mb-4"
                        style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)', letterSpacing: '1.04px', lineHeight: 1.2 }}
                    >
                        Selected Work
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
                        Featured Projects
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-8">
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
