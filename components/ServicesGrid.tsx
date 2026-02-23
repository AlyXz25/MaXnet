const services = [
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
        ),
        title: "AI Voice Agents",
        body: "Deploy always-on voice agents that answer, qualify, and book appointments 24/7 — without human intervention.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91" />
            </svg>
        ),
        title: "AI Calling Systems",
        body: "Automate outbound and inbound calling so your team focuses on closing deals, not dialing numbers.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        title: "Email Automation",
        body: "Build email systems that automatically nurture, follow up, and convert leads on autopilot — from first touch to close.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
            </svg>
        ),
        title: "CRM Automation",
        body: "Design CRM pipelines that automatically capture, qualify, and nurture leads without any manual follow-up.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
            </svg>
        ),
        title: "Lead Qualification",
        body: "Instantly score and route inbound leads so your team only speaks with the prospects most ready to buy.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
        ),
        title: "Workflow Automation",
        body: "Replace manual multi-step processes with intelligent workflows that run end-to-end without human intervention.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
        ),
        title: "WhatsApp & Chatbots",
        body: "Engage customers where they already are — automated, personalized, and instant conversations at scale.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
        ),
        title: "Appointment Booking",
        body: "Eliminate scheduling back-and-forth with automated booking systems integrated directly into your workflow.",
    },
    {
        icon: (
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" viewBox="0 0 24 24">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
        title: "Custom API Integrations",
        body: "Connect your entire software stack so data flows automatically between every tool you use — no more manual exports.",
    },
];

export default function ServicesGrid() {
    return (
        <section
            id="services"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-primary)",
            }}
        >
            <div className="section-container">
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
                    <span className="eyebrow">Our Services</span>
                    <h2 className="section-title">
                        Automation Systems <span className="gradient-text">Built for Results</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: "0 auto" }}>
                        Every solution we build is designed around one goal — eliminating the manual
                        work that&apos;s holding your business back and replacing it with intelligent,
                        scalable systems.
                    </p>
                </div>

                {/* Service cards grid */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                        gap: "1.25rem",
                    }}
                >
                    {services.map((service, i) => (
                        <div
                            key={i}
                            className="card"
                            style={{
                                position: "relative",
                                overflow: "hidden",
                            }}
                        >
                            {/* Top accent line */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    height: "2px",
                                    background: "linear-gradient(90deg, #3b82f6, transparent)",
                                }}
                            />
                            <div
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "0.875rem",
                                }}
                            >
                                <div style={{ color: "#3b82f6" }}>{service.icon}</div>
                                <h3
                                    style={{
                                        fontSize: "1rem",
                                        fontWeight: 700,
                                        color: "var(--text-primary)",
                                        margin: 0,
                                    }}
                                >
                                    {service.title}
                                </h3>
                                <p
                                    style={{
                                        fontSize: "0.9rem",
                                        color: "var(--text-secondary)",
                                        lineHeight: 1.65,
                                        margin: 0,
                                    }}
                                >
                                    {service.body}
                                </p>
                                <div
                                    style={{
                                        marginTop: "auto",
                                        paddingTop: "0.5rem",
                                        color: "#06b6d4",
                                        fontSize: "1rem",
                                        fontWeight: 600,
                                    }}
                                >
                                    →
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
