const steps = [
    {
        number: "01",
        title: "Business Audit",
        body: "We start by understanding your current processes, team structure, bottlenecks, and growth goals. No assumptions — just clarity.",
    },
    {
        number: "02",
        title: "Automation Strategy",
        body: "We design a tailored automation roadmap specific to your business. Not generic templates — a real system plan built around your operations.",
    },
    {
        number: "03",
        title: "Build & Integrate",
        body: "We build and connect your automation systems directly into your existing tools and workflows — with minimal disruption to your team.",
    },
    {
        number: "04",
        title: "Optimize & Scale",
        body: "We monitor performance, identify improvements, and refine your systems as your business grows. Automation isn&apos;t set-and-forget.",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-surface)",
            }}
        >
            <div className="section-container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
                    <span className="eyebrow">How It Works</span>
                    <h2 className="section-title">
                        From First Call to{" "}
                        <span className="gradient-text">Full Automation</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: "0 auto" }}>
                        A clear, structured path so you always know what&apos;s happening, what comes next,
                        and what results to expect.
                    </p>
                </div>

                {/* Steps */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "1.5rem",
                        position: "relative",
                    }}
                >
                    {steps.map((step, i) => (
                        <div
                            key={i}
                            style={{
                                position: "relative",
                                padding: "2rem 1.75rem",
                                background: "var(--bg-card)",
                                borderRadius: "14px",
                                border: "1px solid var(--border-subtle)",
                                transition: "all 0.25s ease",
                            }}
                            className="card"
                        >
                            {/* Step number */}
                            <div
                                style={{
                                    fontSize: "2.5rem",
                                    fontWeight: 900,
                                    lineHeight: 1,
                                    marginBottom: "1.25rem",
                                    backgroundImage: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                {step.number}
                            </div>

                            {/* Connector dot */}
                            {i < steps.length - 1 && (
                                <div
                                    aria-hidden="true"
                                    style={{
                                        position: "absolute",
                                        top: "2.5rem",
                                        right: "-0.75rem",
                                        width: "1.5rem",
                                        height: "1.5rem",
                                        borderRadius: "50%",
                                        background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        zIndex: 2,
                                        boxShadow: "0 0 12px rgba(59,130,246,0.5)",
                                    }}
                                >
                                    <div style={{ width: 6, height: 6, background: "white", borderRadius: "50%" }} />
                                </div>
                            )}

                            <h3
                                style={{
                                    fontSize: "1.0625rem",
                                    fontWeight: 700,
                                    color: "var(--text-primary)",
                                    marginBottom: "0.75rem",
                                }}
                            >
                                {step.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: "0.9rem",
                                    color: "var(--text-secondary)",
                                    lineHeight: 1.65,
                                    margin: 0,
                                }}
                                dangerouslySetInnerHTML={{ __html: step.body }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
