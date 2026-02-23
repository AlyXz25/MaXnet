export default function Hero() {
    return (
        <section
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                paddingTop: "6rem",
                paddingBottom: "5rem",
            }}
        >
            {/* Background radial glow */}
            <div className="hero-glow" aria-hidden="true" />

            {/* Faint grid pattern */}
            <div
                aria-hidden="true"
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `
            linear-gradient(rgba(59,130,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,0.04) 1px, transparent 1px)
          `,
                    backgroundSize: "60px 60px",
                    pointerEvents: "none",
                }}
            />

            {/* Node dots */}
            {[
                { top: "20%", left: "8%", size: 4, delay: "0s" },
                { top: "35%", left: "92%", size: 3, delay: "1s" },
                { top: "70%", left: "5%", size: 5, delay: "2s" },
                { top: "60%", left: "88%", size: 3, delay: "0.5s" },
                { top: "15%", left: "75%", size: 4, delay: "1.5s" },
            ].map((dot, i) => (
                <div
                    key={i}
                    aria-hidden="true"
                    style={{
                        position: "absolute",
                        top: dot.top,
                        left: dot.left,
                        width: dot.size,
                        height: dot.size,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                        animation: `floatNode 4s ease-in-out infinite`,
                        animationDelay: dot.delay,
                    }}
                />
            ))}

            <div
                className="section-container"
                style={{
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                    maxWidth: "820px",
                }}
            >
                {/* Badge */}
                <div
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        background: "rgba(59, 130, 246, 0.1)",
                        border: "1px solid rgba(59, 130, 246, 0.25)",
                        borderRadius: "9999px",
                        padding: "0.375rem 1rem",
                        marginBottom: "1.75rem",
                    }}
                >
                    <span
                        style={{
                            width: 6,
                            height: 6,
                            borderRadius: "50%",
                            backgroundColor: "#06b6d4",
                            display: "inline-block",
                        }}
                    />
                    <span style={{ color: "#94a3b8", fontSize: "0.8125rem", fontWeight: 500 }}>
                        AI Systems &amp; Automation
                    </span>
                </div>

                {/* Headline */}
                <h1
                    style={{
                        fontSize: "clamp(2.25rem, 6vw, 3.75rem)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        letterSpacing: "-0.03em",
                        marginBottom: "1.5rem",
                        color: "var(--text-primary)",
                    }}
                >
                    AI Systems That{" "}
                    <span className="gradient-text">Eliminate Manual Work</span>
                    {" "}and Help You{" "}
                    <span className="gradient-text">Scale Smarter</span>
                </h1>

                {/* Subheadline */}
                <p
                    style={{
                        fontSize: "clamp(1rem, 2.5vw, 1.1875rem)",
                        color: "var(--text-secondary)",
                        lineHeight: 1.7,
                        marginBottom: "2.5rem",
                        maxWidth: "600px",
                        margin: "0 auto 2.5rem",
                    }}
                >
                    We build automation infrastructure so growing businesses stop losing leads,
                    time, and revenue to manual operations.
                </p>

                {/* CTAs */}
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "1rem",
                        justifyContent: "center",
                        marginBottom: "2rem",
                    }}
                >
                    <a href="#book" className="btn-gradient" style={{ textDecoration: "none" }}>
                        Book a Free Strategy Call
                    </a>
                    <a href="#how-it-works" className="btn-outline" style={{ textDecoration: "none" }}>
                        See How It Works
                    </a>
                </div>

                {/* Scarcity note */}
                <p
                    style={{
                        fontSize: "0.8125rem",
                        color: "rgba(148, 163, 184, 0.65)",
                        fontWeight: 400,
                    }}
                >
                    Currently onboarding a limited number of founding automation partners.
                </p>
            </div>
        </section>
    );
}
