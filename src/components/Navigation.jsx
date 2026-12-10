import React from 'react';
import { useNavigate } from 'react-router-dom';

// Monochrome link: dark gray, turns black and underlined on hover. No accent colour.
const linkClass =
    'whitespace-nowrap text-[13px] sm:text-[14px] font-medium ' +
    'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] ' +
    'hover:underline underline-offset-4 transition-colors';

const Navigation = ({ onNavigate, name = "Pritish Sai" }) => {
    const navigate = useNavigate();
    // sectionIndex maps to the section ids owned by each homepage component
    // (2: SkillsSection, 3: DesignJourney, 1: AboutSection, 4: ContactSection).
    // hideOnMobile: in-page scroll links dropped below `sm` so the bar fits a phone
    const navItems = [
        { label: "Services", sectionIndex: 2, hideOnMobile: true },
        { label: "Portfolio", sectionIndex: 3 },
        { label: "Design Systems", path: "/design-systems" },
        { label: "About", sectionIndex: 1, hideOnMobile: true },
        { label: "Resume", href: "/resume.pdf" },
    ];

    return (
        <nav
            className="fixed top-0 inset-x-0 z-50"
            style={{ backgroundColor: 'var(--bg-page)', borderBottom: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-[18px] flex items-center justify-between gap-4">
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="whitespace-nowrap text-[16px] sm:text-[19px]"
                    style={{
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        lineHeight: 'normal',
                        letterSpacing: 0,
                    }}
                >
                    {name}
                </button>
                <div className="flex items-center gap-3 sm:gap-8">
                    {navItems.map((item) =>
                        item.href ? (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                            >
                                {item.label}
                            </a>
                        ) : (
                            <button
                                key={item.label}
                                className={`${linkClass}${item.hideOnMobile ? ' hidden sm:inline' : ''}`}
                                onClick={() => (item.path ? navigate(item.path) : onNavigate(item.sectionIndex))}
                                style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                            >
                                {item.label}
                            </button>
                        )
                    )}
                    <button
                        onClick={() => onNavigate(4)}
                        className="hidden sm:inline-block whitespace-nowrap hover:underline underline-offset-4"
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-contrast)',
                            fontSize: 14,
                            fontWeight: 500,
                            lineHeight: 1.4,
                            borderRadius: 999,
                            border: 'none',
                            cursor: 'pointer',
                        }}
                    >
                        Let's Talk
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
