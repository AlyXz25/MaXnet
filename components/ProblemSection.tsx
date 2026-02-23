const painPoints = [
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        title: "Manual Repetitive Work",
        body: "Your team spends hours on tasks that should take seconds. Every manual process is time and money leaving the business.",
    },
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                <line x1="2" y1="2" x2="22" y2="22" />
            </svg>
        ),
        title: "Missed Leads",
        body: "Slow or missed follow-ups mean prospects choose your competitors. Speed-to-lead is everything in today&apos;s market.",
    },
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <polyline points="10 15 15 12 10 9" />
            </svg>
        ),
        title: "Slow Response Times",
        body: "A delayed response is a lost customer. Manual workflows can&apos;t match the speed growing businesses need.",
    },
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
                <polyline points="13 2 13 9 20 9" />
                <line x1="9" y1="14" x2="15" y2="14" />
                <line x1="9" y1="18" x2="12" y2="18" />
            </svg>
        ),
        title: "Disorganized CRM",
        body: "Without a structured pipeline, deals fall through the cracks and your sales data tells you nothing actionable.",
    },
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
        ),
        title: "Operational Bottlenecks",
        body: "Every team waiting on another team is a bottleneck. Siloed tools and processes create invisible growth ceilings.",
    },
    {
        icon: (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
        ),
        title: "No Performance Visibility",
        body: "Without automated reporting, you&apos;re making decisions blind. You can&apos;t optimize what you can&apos;t measure.",
    },
];

export default function ProblemSection() {
    return (
        <section
            id="problems"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-surface)",
            }}
        >
            <div className="section-container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
                    <span className="eyebrow">The Problem</span>
                    <h2 className="section-title">
                        Sound Familiar? These Bottlenecks Are{" "}
                        <span className="gradient-text">Costing You Growth</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: "0 auto" }}>
                        Manual work is the enemy of scale. Most growing businesses are operating
                        at a fraction of their capacity — not because they lack ambition, but because
                        their systems can&apos;t keep up.
                    </p>
                </div>

                {/* Pain point grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
                        gap: "1.25rem",
                    }}
                >
                    {painPoints.map((point, i) => (
                        <div
                            key={i}
                            className="card"
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                gap: "0.875rem",
                                borderLeft: "2px solid rgba(59, 130, 246, 0.3)",
                            }}
                        >
                            <div style={{ color: "#3b82f6" }}>{point.icon}</div>
                            <h3
                                style={{
                                    fontSize: "1rem",
                                    fontWeight: 700,
                                    color: "var(--text-primary)",
                                    margin: 0,
                                }}
                            >
                                {point.title}
                            </h3>
                            <p
                                style={{
                                    fontSize: "0.9375rem",
                                    color: "var(--text-secondary)",
                                    lineHeight: 1.65,
                                    margin: 0,
                                }}
                                dangerouslySetInnerHTML={{ __html: point.body }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
