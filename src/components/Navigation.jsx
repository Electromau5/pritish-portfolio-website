import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Section ids are stable identifiers (not DOM order):
// 0 Hero · 1 About · 2 Design Philosophy · 3 Case Studies · 4 Contact · 5 Skills & Expertise
// hideOnMobile: in-page scroll links dropped below `sm` so the bar fits a phone
const navItems = [
    { label: "Case Studies", sectionIndex: 3 },
    { label: "Design Systems", path: "/design-systems" },
    { label: "About", sectionIndex: 1, hideOnMobile: true },
    { label: "Resume", href: "/resume.pdf" },
    { label: "Contact", sectionIndex: 4, hideOnMobile: true },
];

const linkStyle = (active) => ({
    fontSize: 14,
    fontWeight: 500,
    color: active ? 'var(--accent)' : 'var(--text-secondary)',
    background: 'none',
    border: 'none',
    borderBottom: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
    padding: '6px 0',
    cursor: 'pointer',
    textDecoration: 'none',
    lineHeight: 1.4,
    transition: 'color 0.15s, border-color 0.15s',
});

const Navigation = ({ onNavigate, name = "Pritish Sai", email = "pritish@example.com" }) => {
    const navigate = useNavigate();
    const [activeSection, setActiveSection] = useState(null);

    // Highlight the nav link for the section currently under the top bar
    useEffect(() => {
        const indexes = navItems.filter((item) => item.sectionIndex !== undefined).map((item) => item.sectionIndex);
        const update = () => {
            const probe = 120;
            let current = null;
            indexes.forEach((index) => {
                const rect = document.getElementById(`section-${index}`)?.getBoundingClientRect();
                if (rect && rect.top <= probe && rect.bottom > probe) current = index;
            });
            setActiveSection(current);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const hoverOn = (e) => { e.currentTarget.style.color = 'var(--accent)'; };
    const hoverOff = (active) => (e) => { e.currentTarget.style.color = active ? 'var(--accent)' : 'var(--text-secondary)'; };

    return (
        <nav
            className="fixed top-0 inset-x-0 z-50"
            style={{ backgroundColor: 'var(--bg-page)', borderBottom: '1px solid var(--border-subtle)' }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-[16px] flex items-center justify-between gap-4">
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
                    {navItems.map((item) => {
                        if (item.href) {
                            return (
                                <a
                                    key={item.label}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={linkStyle(false)}
                                    onMouseEnter={hoverOn}
                                    onMouseLeave={hoverOff(false)}
                                >
                                    {item.label}
                                </a>
                            );
                        }
                        const active = item.sectionIndex !== undefined && item.sectionIndex === activeSection;
                        return (
                            <button
                                key={item.label}
                                className={item.hideOnMobile ? 'hidden sm:inline' : undefined}
                                onClick={() => (item.path ? navigate(item.path) : onNavigate(item.sectionIndex))}
                                aria-current={active ? 'true' : undefined}
                                style={{ ...linkStyle(active), whiteSpace: 'nowrap' }}
                                onMouseEnter={hoverOn}
                                onMouseLeave={hoverOff(active)}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                    <a
                        href={`mailto:${email}`}
                        className="hidden md:inline-block"
                        style={{
                            padding: '10px 20px',
                            backgroundColor: 'var(--accent)',
                            color: 'var(--accent-contrast)',
                            fontSize: 14,
                            fontWeight: 600,
                            borderRadius: 8,
                            textDecoration: 'none',
                            lineHeight: 1.4,
                            whiteSpace: 'nowrap',
                            transition: 'background-color 0.15s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--accent-hover)')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--accent)')}
                    >
                        Get in touch
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
