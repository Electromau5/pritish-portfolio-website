import React from 'react';

// Closing CTA band + footer bar.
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
            className="pt-24 md:pt-36"
            style={{
                backgroundColor: 'var(--bg-subtle)',
                borderTop: '1px solid var(--border-subtle)',
                paddingBottom: 40,
            }}
        >
            <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
                <p
                    className="uppercase mb-6"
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
                    <h2
                        style={{
                            fontSize: 'clamp(48px, 9vw, 128px)',
                            fontWeight: 600,
                            color: 'var(--text-primary)',
                            lineHeight: 0.98,
                            letterSpacing: '-0.04em',
                            margin: 0,
                            marginBottom: 48,
                        }}
                    >
                        Let's work<br />together.
                    </h2>
                </a>

                <a
                    href={`mailto:${email}`}
                    style={{
                        display: 'inline-block',
                        padding: '16px 32px',
                        backgroundColor: 'var(--button-bg)',
                        color: 'var(--button-text)',
                        fontSize: 17,
                        fontWeight: 500,
                        borderRadius: 999,
                        lineHeight: 1.4,
                        textDecoration: 'none',
                        transition: 'background-color 0.15s',
                        maxWidth: '100%',
                        overflowWrap: 'anywhere',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--button-bg-hover)')}
                    onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--button-bg)')}
                >
                    {email}
                </a>

                {/* Bottom bar */}
                <div
                    className="mt-24 md:mt-32"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: 16,
                        borderTop: '1px solid var(--text-primary)',
                        paddingTop: 28,
                    }}
                >
                    <p
                        style={{
                            fontSize: 13,
                            fontWeight: 400,
                            color: 'var(--text-secondary)',
                            lineHeight: 1.4,
                            margin: 0,
                        }}
                    >
                        © 2025 Pritish Sai — Product Designer
                    </p>

                    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                        {socialLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    fontSize: 14,
                                    fontWeight: 500,
                                    color: 'var(--text-primary)',
                                    textDecoration: 'none',
                                    textUnderlineOffset: 6,
                                    lineHeight: 1.4,
                                }}
                                onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                                onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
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
