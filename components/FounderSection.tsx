const capabilities = ["Systems Architecture", "Revenue Operations", "AI Workflows", "Process Automation"];

export default function FounderSection() {
    return (
        <section
            id="founder"
            style={{
                padding: "8rem 0",
                backgroundColor: "var(--bg-surface)",
            }}
        >
            <div className="section-container">
                <div style={{ textAlign: "center", marginBottom: "4rem" }}>
                    <span className="eyebrow" style={{ display: "inline-block", padding: "0.5rem 1.25rem", borderRadius: "99px", border: "1px solid var(--border-subtle)", background: "var(--bg-card)", marginBottom: "1.5rem" }}>01. About Us</span>
                    <h2 className="section-title" style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)" }}>
                        The Growth Architect behind <span className="gradient-text">MaXnet</span>.
                    </h2>
                </div>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                        gap: "4rem",
                        maxWidth: "1024px",
                        margin: "0 auto",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "32px",
                        padding: "clamp(2rem, 5vw, 4rem)",
                        boxShadow: "0 20px 40px -20px rgba(0,0,0,0.1)",
                        alignItems: "center",
                    }}
                >
                    {/* Image Column */}
                    <div
                        style={{
                            width: "100%",
                            aspectRatio: "1/1",
                            borderRadius: "24px",
                            overflow: "hidden",
                            border: "1px solid var(--border-subtle)",
                            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.05)",
                        }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/arpit-saha.jpg"
                            alt="Arpit Saha — CEO, MaXnet"
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                objectPosition: "center 20%",
                                display: "block"
                            }}
                        />
                    </div>

                    {/* Content Column */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                        <div>
                            <h3
                                style={{
                                    fontSize: "2rem",
                                    fontWeight: 800,
                                    color: "var(--text-primary)",
                                    marginBottom: "0.25rem",
                                    letterSpacing: "-0.02em"
                                }}
                            >
                                Arpit Saha
                            </h3>
                            <p
                                style={{
                                    color: "var(--text-secondary)",
                                    fontSize: "1rem",
                                    fontWeight: 600,
                                    margin: 0,
                                }}
                            >
                                CEO & Lead Architect
                            </p>
                        </div>

                        <p
                            style={{
                                color: "var(--text-primary)",
                                fontSize: "1.0625rem",
                                lineHeight: 1.8,
                                opacity: 0.9,
                                margin: 0,
                            }}
                        >
                            An engineer and AI automation systems builder, Arpit builds highly-efficient pipelines that help growing B2B agencies and startups scale rapidly. His deep focus on practical automation architecture lets him eliminate manual operations and implement systems that drive time-to-revenue since day one.
                        </p>
                        <p
                            style={{
                                color: "var(--text-primary)",
                                fontSize: "1.0625rem",
                                lineHeight: 1.8,
                                opacity: 0.9,
                                margin: 0,
                            }}
                        >
                            When you work with MaXnet, you work directly with Arpit — ensuring zero disconnect between strategy and execution.
                        </p>

                        {/* Capability Pills */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1rem" }}>
                            {capabilities.map((cap) => (
                                <span
                                    key={cap}
                                    style={{
                                        background: "rgba(255, 255, 255, 0.03)",
                                        border: "1px solid rgba(255, 255, 255, 0.08)",
                                        color: "var(--text-secondary)",
                                        borderRadius: "99px",
                                        padding: "0.4rem 1rem",
                                        fontSize: "0.8125rem",
                                        fontWeight: 500,
                                        letterSpacing: "0.01em"
                                    }}
                                >
                                    {cap}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
