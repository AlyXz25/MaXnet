"use client";

const navLinks = [
    { label: "Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Founder", href: "#founder" },
    { label: "Book a Call", href: "#book" },
];

export default function Footer() {
    return (
        <footer
            style={{
                backgroundColor: "#050810",
                borderTop: "1px solid rgba(59, 130, 246, 0.1)",
                padding: "3rem 0 2rem",
            }}
        >
            <div className="section-container">
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "2rem",
                        marginBottom: "2.5rem",
                    }}
                >
                    {/* Logo */}
                    <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
                        <svg width="24" height="24" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="14" cy="14" r="13" stroke="url(#footerGrad)" strokeWidth="1.5" />
                            <circle cx="14" cy="14" r="3" fill="url(#footerGrad)" />
                            <line x1="14" y1="5" x2="14" y2="9" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <line x1="14" y1="19" x2="14" y2="23" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <line x1="5" y1="14" x2="9" y2="14" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <line x1="19" y1="14" x2="23" y2="14" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <defs>
                                <linearGradient id="footerGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3B82F6" />
                                    <stop offset="1" stopColor="#06B6D4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span style={{ fontSize: "1rem", fontWeight: 800, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
                            MA<span style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>X</span>net
                        </span>
                    </a>

                    {/* Tagline */}
                    <p style={{ color: "rgba(148, 163, 184, 0.5)", fontSize: "0.8125rem", margin: 0 }}>
                        AI Systems &amp; Automation for Growing Businesses
                    </p>

                    {/* Nav links */}
                    <nav style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                style={{
                                    color: "rgba(148, 163, 184, 0.6)",
                                    textDecoration: "none",
                                    fontSize: "0.875rem",
                                    fontWeight: 500,
                                    transition: "color 0.2s ease",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.color = "#f1f5f9")}
                                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(148, 163, 184, 0.6)")}
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>
                </div>

                {/* Divider */}
                <div
                    style={{
                        borderTop: "1px solid rgba(148, 163, 184, 0.08)",
                        paddingTop: "1.5rem",
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "1rem",
                    }}
                >
                    <p style={{ color: "rgba(148, 163, 184, 0.35)", fontSize: "0.8rem", margin: 0 }}>
                        © {new Date().getFullYear()} MAXnet. All rights reserved.
                    </p>
                    <p style={{ color: "rgba(148, 163, 184, 0.35)", fontSize: "0.8rem", margin: 0 }}>
                        Built for growing businesses.
                    </p>
                </div>
            </div>
        </footer>
    );
}
