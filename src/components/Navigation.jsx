import React from 'react';
import { useNavigate } from 'react-router-dom';

// Section indices match the `section-N` ids on the homepage components:
// 0 Hero · 1 About · 2 Process (SkillsSection) · 3 Work (DesignJourney) · 4 Contact
const linkStyle = {
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--text-primary)',
    background: 'none',
    border: 'none',
    padding: 0,
    cursor: 'pointer',
    textDecoration: 'none',
    textUnderlineOffset: 6,
    lineHeight: 1.4,
};

const underline = (e) => { e.currentTarget.style.textDecoration = 'underline'; };
const noUnderline = (e) => { e.currentTarget.style.textDecoration = 'none'; };

const Navigation = ({ onNavigate, name = "Pritish Sai" }) => {
    const navigate = useNavigate();
    // hideBelow: links dropped on narrow screens so the bar fits a phone
    const navItems = [
        { label: "Home", sectionIndex: 0, hideBelow: 'lg' },
        { label: "Work", sectionIndex: 3 },
        { label: "Design Systems", path: "/design-systems", hideBelow: 'sm' },
        { label: "About", sectionIndex: 1, hideBelow: 'md' },
        { label: "Process", sectionIndex: 2, hideBelow: 'md' },
        { label: "Resume", href: "/resume.pdf" },
    ];
    const hideClass = { sm: 'hidden sm:inline', md: 'hidden md:inline', lg: 'hidden lg:inline' };

    return (
        <nav
            className="fixed top-0 inset-x-0 z-50"
            style={{ backgroundColor: 'var(--bg-page)', borderBottom: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-[18px] flex items-center justify-between gap-4">
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    style={{
                        fontSize: 19,
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        lineHeight: 'normal',
                        letterSpacing: 0,
                        whiteSpace: 'nowrap',
                    }}
                >
                    {name}
                </button>
                <div className="flex items-center gap-4 sm:gap-8">
                    {navItems.map((item) =>
                        item.href ? (
                            <a
                                key={item.label}
                                className={item.hideBelow ? hideClass[item.hideBelow] : undefined}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={linkStyle}
                                onMouseEnter={underline}
                                onMouseLeave={noUnderline}
                            >
                                {item.label}
                            </a>
                        ) : (
                            <button
                                key={item.label}
                                className={item.hideBelow ? hideClass[item.hideBelow] : undefined}
                                onClick={() => (item.path ? navigate(item.path) : onNavigate(item.sectionIndex))}
                                style={linkStyle}
                                onMouseEnter={underline}
                                onMouseLeave={noUnderline}
                            >
                                {item.label}
                            </button>
                        )
                    )}
                    <button
                        onClick={() => onNavigate(4)}
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--button-bg)',
                            color: 'var(--button-text)',
                            fontSize: 14,
                            fontWeight: 500,
                            borderRadius: 999,
                            border: 'none',
                            cursor: 'pointer',
                            lineHeight: 1.4,
                            whiteSpace: 'nowrap',
                            transition: 'background-color 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--button-bg-hover)')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--button-bg)')}
                    >
                        Contact
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
