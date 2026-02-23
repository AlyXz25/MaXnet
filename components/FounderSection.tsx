const traits = ["Workflow Optimization", "Automation Architecture", "Systems Thinking"];

export default function FounderSection() {
    return (
        <section
            id="founder"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-surface)",
            }}
        >
            <div className="section-container">
                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <span className="eyebrow">The Founder</span>
                    <h2 className="section-title">
                        You&apos;re Working With{" "}
                        <span className="gradient-text">the Builder</span>, Not a Project Manager
                    </h2>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "3rem",
                        alignItems: "center",
                        maxWidth: "860px",
                        margin: "0 auto",
                    }}
                >
                    {/* Founder image */}
                    <div
                        style={{
                            flex: "0 0 auto",
                            width: "220px",
                            height: "220px",
                            borderRadius: "16px",
                            overflow: "hidden",
                            border: "2px solid rgba(59, 130, 246, 0.25)",
                            boxShadow: "0 0 40px rgba(59, 130, 246, 0.15)",
                            margin: "0 auto",
                            flexShrink: 0,
                        }}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/arpit-saha.jpg"
                            alt="Arpit Saha — Founder, MAXnet"
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                    </div>

                    {/* Bio */}
                    <div style={{ flex: "1 1 340px" }}>
                        <h3
                            style={{
                                fontSize: "1.5rem",
                                fontWeight: 800,
                                color: "var(--text-primary)",
                                marginBottom: "0.25rem",
                            }}
                        >
                            Arpit Saha
                        </h3>
                        <p
                            style={{
                                color: "#3b82f6",
                                fontSize: "0.9375rem",
                                fontWeight: 600,
                                marginBottom: "1.25rem",
                            }}
                        >
                            AI Automation Systems Builder
                        </p>
                        <p
                            style={{
                                color: "var(--text-secondary)",
                                fontSize: "0.9375rem",
                                lineHeight: 1.75,
                                marginBottom: "1.5rem",
                            }}
                        >
                            Arpit builds AI automation systems that help growing businesses eliminate
                            manual operations and scale with confidence. His focus is on practical
                            automation architecture — designing workflows, pipelines, and integrations
                            that solve real operational problems, not hypothetical ones.
                        </p>
                        <p
                            style={{
                                color: "var(--text-secondary)",
                                fontSize: "0.9375rem",
                                lineHeight: 1.75,
                                marginBottom: "1.75rem",
                            }}
                        >
                            When you work with MAXnet, you work directly with Arpit — no handoffs,
                            no junior team members, no disconnect between strategy and execution.
                        </p>

                        {/* Trait chips */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.625rem" }}>
                            {traits.map((trait) => (
                                <span
                                    key={trait}
                                    style={{
                                        background: "rgba(59, 130, 246, 0.1)",
                                        border: "1px solid rgba(59, 130, 246, 0.2)",
                                        color: "var(--text-secondary)",
                                        borderRadius: "9999px",
                                        padding: "0.3rem 0.875rem",
                                        fontSize: "0.8125rem",
                                        fontWeight: 500,
                                    }}
                                >
                                    {trait}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
