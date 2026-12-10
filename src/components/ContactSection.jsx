import React from 'react';

const ContactSection = ({
    email = "pritish@example.com",
    linkedinUrl = "https://linkedin.com/in/pritishpatel",
    twitterUrl = "https://twitter.com",
    dribbbleUrl = "https://dribbble.com",
    readcvUrl = "https://read.cv",
}) => {
    const socialLinks = [
        { label: "LinkedIn", href: linkedinUrl },
        { label: "Twitter", href: twitterUrl },
        { label: "Dribbble", href: dribbbleUrl },
        { label: "Read.cv", href: readcvUrl },
    ];

    return (
        <footer
            id="section-4"
            style={{
                backgroundColor: 'var(--bg-page)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 120,
                paddingBottom: 40,
            }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <p
                    className="uppercase mb-5"
                    style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: 'var(--text-tertiary)',
                        letterSpacing: '1.04px',
                        lineHeight: 1.2,
                    }}
                >
                    Get in touch
                </p>

                <a
                    href={`mailto:${email}`}
                    style={{ textDecoration: 'none', display: 'block' }}
                >
                    {/* Elaine Zam template: gray-blue lead-in, navy accent word */}
                    <h2
                        style={{
                            fontSize: 'clamp(40px, 6.5vw, 88px)',
                            fontWeight: 600,
                            color: 'var(--text-tertiary)',
                            lineHeight: 1.02,
                            letterSpacing: '-0.03em',
                            marginBottom: 40,
                        }}
                    >
                        Let's work<br /><span style={{ color: 'var(--accent)' }}>together.</span>
                    </h2>
                </a>

                {/* The email address is the call to action: navy button, white text */}
                <a
                    href={`mailto:${email}`}
                    className="hover:underline underline-offset-4"
                    style={{
                        display: 'inline-block',
                        padding: '14px 28px',
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-contrast)',
                        fontSize: 16,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        borderRadius: 999,
                        maxWidth: '100%',
                        overflowWrap: 'anywhere',
                    }}
                >
                    {email}
                </a>

                {/* Spacer */}
                <div style={{ height: 96 }} />

                {/* Bottom bar */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, borderTop: '1px solid var(--border-subtle)', paddingTop: 28 }}>
                    <p
                        style={{
                            fontSize: 13,
                            fontWeight: 400,
                            color: 'var(--text-tertiary)',
                            lineHeight: 1.4,
                            margin: 0,
                        }}
                    >
                        © 2025 Pritish Sai — Product Designer
                    </p>

                    <div style={{ display: 'flex', gap: 24 }}>
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)] hover:underline underline-offset-4 transition-colors"
                                style={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                    lineHeight: 1.4,
                                }}
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default ContactSection;
