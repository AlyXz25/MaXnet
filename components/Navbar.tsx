"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { label: "About", href: "#founder" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Services", href: "#services" },
    ];

    return (
        <header
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                transition: "all 0.3s ease",
                backgroundColor: scrolled
                    ? "rgba(8, 12, 20, 0.95)"
                    : "rgba(8, 12, 20, 0.7)",
                backdropFilter: "blur(12px)",
                borderBottom: scrolled
                    ? "1px solid rgba(59, 130, 246, 0.12)"
                    : "1px solid transparent",
            }}
        >
            <div
                className="section-container"
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center",
                    padding: "1rem 1.5rem",
                }}
            >
                {/* Left: Logo */}
                <div style={{ display: "flex", alignItems: "center" }}>
                    <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.625rem", textDecoration: "none" }}>
                        {/* New Geometric Scalable Logo */}
                        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect width="30" height="30" rx="8" fill="url(#logoGrad)" fillOpacity="0.08" />
                            <path d="M15 7L22 11V19L15 23L8 19V11L15 7Z" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinejoin="round" />
                            <circle cx="15" cy="15" r="2.5" fill="url(#logoGrad)" />
                            <path d="M15 7V12" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M8 11L12 13.5" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M22 11L18 13.5" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                            <defs>
                                <linearGradient id="logoGrad" x1="0" y1="0" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#3B82F6" />
                                    <stop offset="1" stopColor="#06B6D4" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <span style={{
                            fontSize: "1.25rem",
                            fontWeight: 800,
                            color: "#f8fafc",
                            letterSpacing: "-0.03em",
                        }}>
                            Ma<span style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>X</span>net
                        </span>
                    </a>
                </div>

                {/* Center: Desktop Nav */}
                <nav
                    style={{ display: "flex", alignItems: "center", gap: "2.5rem", justifyContent: "center" }}
                    className="hidden-mobile"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            style={{
                                color: "var(--text-secondary)",
                                textDecoration: "none",
                                fontSize: "0.9375rem",
                                fontWeight: 500,
                                transition: "color 0.2s ease",
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-primary)")}
                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Right: CTA & Mobile hamburger */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "1rem" }}>
                    <a
                        href="#book"
                        className="btn-gradient premium-cta hidden-mobile"
                        style={{
                            textDecoration: "none",
                            fontSize: "0.875rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            padding: "0.6rem 1.25rem",
                            overflow: "hidden"
                        }}
                    >
                        <span>Book a Call</span>
                        <div className="arrow-container">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="first-arrow">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="second-arrow">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </div>
                    </a>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="show-mobile"
                        style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            color: "var(--text-primary)",
                            padding: "0.25rem",
                        }}
                        aria-label="Toggle menu"
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            {menuOpen ? (
                                <>
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </>
                            ) : (
                                <>
                                    <line x1="3" y1="7" x2="21" y2="7" />
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="17" x2="21" y2="17" />
                                </>
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {menuOpen && (
                <div
                    style={{
                        backgroundColor: "rgba(8, 12, 20, 0.98)",
                        borderTop: "1px solid rgba(59, 130, 246, 0.12)",
                        padding: "1rem 1.5rem 1.5rem",
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                display: "block",
                                color: "var(--text-secondary)",
                                textDecoration: "none",
                                padding: "0.75rem 0",
                                fontSize: "1rem",
                                fontWeight: 500,
                                borderBottom: "1px solid rgba(148, 163, 184, 0.08)",
                            }}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#book"
                        onClick={() => setMenuOpen(false)}
                        className="btn-gradient"
                        style={{ display: "block", textAlign: "center", marginTop: "1rem", textDecoration: "none" }}
                    >
                        Book a Call
                    </a>
                </div>
            )}

            <style>{`
                @media (min-width: 768px) {
                    .hidden-mobile { display: flex !important; }
                    .show-mobile { display: none !important; }
                }
                @media (max-width: 767px) {
                    .hidden-mobile { display: none !important; }
                    .show-mobile { display: block !important; }
                    /* Switch back to flex space-between on mobile to fix grid squashing */
                    .section-container { display: flex !important; justify-content: space-between; }
                }

                /* Premium CTA Button Arrow Hover Animation */
                .premium-cta .arrow-container {
                    display: flex;
                    align-items: center;
                    position: relative;
                    width: 14px;
                    height: 14px;
                    overflow: hidden;
                }

                .premium-cta .first-arrow {
                    position: absolute;
                    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                    /* cubic-bezier(0.16, 1, 0.3, 1) provides a smooth, non-bouncy 60fps elegant curve */
                }

                .premium-cta .second-arrow {
                    position: absolute;
                    transform: translateX(-20px);
                    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
                }

                .premium-cta:hover .first-arrow {
                    transform: translateX(20px);
                }

                .premium-cta:hover .second-arrow {
                    transform: translateX(0);
                }
            `}</style>
        </header>
    );
}
