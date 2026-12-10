import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navigation = ({ onNavigate, name = "Pritish Sai" }) => {
    const navigate = useNavigate();
    // hideOnMobile: in-page scroll links dropped below `sm` so the bar fits a phone
    const navItems = [
        { label: "Work", sectionIndex: 3 },
        { label: "Design Systems", path: "/design-systems" },
        { label: "About", sectionIndex: 1, hideOnMobile: true },
        { label: "Resume", href: "/resume.pdf" },
        { label: "Contact", sectionIndex: 4, hideOnMobile: true },
    ];

    return (
        <nav
            className="fixed top-0 inset-x-0 z-50"
            style={{ backgroundColor: 'var(--bg-page)', borderBottom: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-[24px] flex items-center justify-between">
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
                    }}
                >
                    {name}
                </button>
                <div className="flex items-center gap-4 sm:gap-9">
                    {navItems.map((item) =>
                        item.href ? (
                            <a
                                key={item.label}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    textDecoration: 'none',
                                    transition: 'color 0.15s',
                                }}
                                onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                            >
                                {item.label}
                            </a>
                        ) : (
                            <button
                                key={item.label}
                                className={item.hideOnMobile ? 'hidden sm:inline' : undefined}
                                onClick={() => (item.path ? navigate(item.path) : onNavigate(item.sectionIndex))}
                                style={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: 'var(--text-secondary)',
                                    background: 'none',
                                    border: 'none',
                                    padding: 0,
                                    cursor: 'pointer',
                                    transition: 'color 0.15s',
                                }}
                                onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                            >
                                {item.label}
                            </button>
                        )
                    )}
                    <a
                        href="mailto:pritish@example.com"
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--accent)',
                            color: '#ffffff',
                            fontSize: 14,
                            fontWeight: 500,
                            borderRadius: 999,
                            textDecoration: 'none',
                            whiteSpace: 'nowrap',
                            transition: 'background-color 0.15s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--accent-hover)'}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = 'var(--accent)'}
                    >
                        Get in touch
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
