const benefits = [
    "Direct access to the founder — no account managers",
    "Custom-built systems, not recycled templates",
    "Priority onboarding and dedicated support",
    "Honest, transparent pricing with no surprises",
];

export default function FoundingPartner() {
    return (
        <section
            id="founding-partner"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-primary)",
            }}
        >
            <div className="section-container">
                <div
                    style={{
                        maxWidth: "760px",
                        margin: "0 auto",
                        background: "var(--bg-card)",
                        border: "1px solid rgba(59, 130, 246, 0.25)",
                        borderRadius: "20px",
                        padding: "3rem",
                        textAlign: "center",
                        position: "relative",
                        overflow: "hidden",
                        boxShadow: "0 0 60px rgba(59, 130, 246, 0.08)",
                    }}
                >
                    {/* Glow accent */}
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            top: "-50%",
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: "400px",
                            height: "300px",
                            background: "radial-gradient(circle, rgba(59, 130, 246, 0.1), transparent 70%)",
                            pointerEvents: "none",
                        }}
                    />

                    <div style={{ position: "relative", zIndex: 1 }}>
                        {/* Tag */}
                        <span
                            style={{
                                display: "inline-block",
                                background: "rgba(59, 130, 246, 0.12)",
                                border: "1px solid rgba(59, 130, 246, 0.3)",
                                color: "#3b82f6",
                                borderRadius: "9999px",
                                padding: "0.3rem 0.875rem",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                marginBottom: "1.5rem",
                            }}
                        >
                            Limited Availability
                        </span>

                        <h2
                            className="section-title"
                            style={{ marginBottom: "1rem" }}
                        >
                            Work Directly With{" "}
                            <span className="gradient-text">the Founder</span>
                        </h2>

                        <p
                            style={{
                                color: "var(--text-secondary)",
                                fontSize: "1rem",
                                lineHeight: 1.7,
                                marginBottom: "2rem",
                                maxWidth: "580px",
                                margin: "0 auto 2rem",
                            }}
                        >
                            MAXnet is currently onboarding a limited number of founding automation
                            partners. This is your opportunity to build a custom AI systems stack from
                            the ground up — with direct strategic guidance from Arpit.
                        </p>

                        {/* Benefits */}
                        <ul
                            style={{
                                listStyle: "none",
                                padding: 0,
                                margin: "0 auto 2.25rem",
                                display: "inline-flex",
                                flexDirection: "column",
                                gap: "0.75rem",
                                textAlign: "left",
                            }}
                        >
                            {benefits.map((benefit, i) => (
                                <li
                                    key={i}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        fontSize: "0.9375rem",
                                        color: "var(--text-secondary)",
                                    }}
                                >
                                    <svg
                                        width="18"
                                        height="18"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        style={{ flexShrink: 0 }}
                                    >
                                        <circle cx="12" cy="12" r="10" fill="rgba(59,130,246,0.15)" />
                                        <polyline
                                            points="8 12 11 15 16 9"
                                            stroke="#3b82f6"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                    {benefit}
                                </li>
                            ))}
                        </ul>

                        <a
                            href="#book"
                            className="btn-gradient"
                            style={{
                                textDecoration: "none",
                                display: "inline-block",
                            }}
                        >
                            Apply as a Founding Partner
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
