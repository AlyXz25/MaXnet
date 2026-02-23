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
        { label: "Services", href: "#services" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "About", href: "#founder" },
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
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "1rem 1.5rem",
                }}
            >
                {/* Logo */}
                <a href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="14" cy="14" r="13" stroke="url(#logoGrad)" strokeWidth="1.5" />
                        <circle cx="14" cy="14" r="3" fill="url(#logoGrad)" />
                        <line x1="14" y1="5" x2="14" y2="9" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="14" y1="19" x2="14" y2="23" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="5" y1="14" x2="9" y2="14" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                        <line x1="19" y1="14" x2="23" y2="14" stroke="url(#logoGrad)" strokeWidth="1.5" strokeLinecap="round" />
                        <defs>
                            <linearGradient id="logoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                                <stop stopColor="#3B82F6" />
                                <stop offset="1" stopColor="#06B6D4" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <span style={{
                        fontSize: "1.125rem",
                        fontWeight: 800,
                        color: "#f1f5f9",
                        letterSpacing: "-0.02em",
                    }}>
                        MA<span style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>X</span>net
                    </span>
                </a>

                {/* Desktop Nav */}
                <nav
                    style={{ display: "flex", alignItems: "center", gap: "2rem" }}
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
                    <a href="#book" className="btn-gradient" style={{ textDecoration: "none", fontSize: "0.875rem" }}>
                        Book a Call
                    </a>
                </nav>

                {/* Mobile hamburger */}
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
                    <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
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
        }
      `}</style>
        </header>
    );
}
