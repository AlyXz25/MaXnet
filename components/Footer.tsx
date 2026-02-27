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
                    <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none" }}>
                        <svg width="26" height="26" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="30" height="30" rx="8" fill="url(#footerGrad)" fillOpacity="0.08" />
                            <path d="M15 7L22 11V19L15 23L8 19V11L15 7Z" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinejoin="round" />
                            <circle cx="15" cy="15" r="2.5" fill="url(#footerGrad)" />
                            <path d="M15 7V12" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M8 11L12 13.5" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M22 11L18 13.5" stroke="url(#footerGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <defs>
                                <linearGradient id="footerGrad" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3B82F6" />
                                    <stop offset="1" stopColor="#06B6D4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span style={{
                            fontSize: "1.125rem",
                            fontWeight: 800,
                            color: "#f8fafc",
                            letterSpacing: "-0.03em",
                        }}>
                            Ma<span style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>X</span>net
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
                        © {new Date().getFullYear()} MaXnet. All rights reserved.
                    </p>
                    <p style={{ color: "rgba(148, 163, 184, 0.35)", fontSize: "0.8rem", margin: 0 }}>
                        Built for growing businesses.
                    </p>
                </div>
            </div>
        </footer>
    );
}
