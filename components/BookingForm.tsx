"use client";

import { useState } from "react";

export default function BookingForm() {
    const [form, setForm] = useState({ businessName: "", email: "" });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMsg("");

        try {
            const res = await fetch("/api/book", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (!res.ok) {
                setErrorMsg(data.error || "Something went wrong. Please try again.");
                setStatus("error");
            } else {
                setStatus("success");
            }
        } catch {
            setErrorMsg("Network error. Please check your connection and try again.");
            setStatus("error");
        }
    };

    return (
        <section
            id="book"
            style={{
                padding: "6rem 0",
                backgroundColor: "var(--bg-primary)",
            }}
        >
            <div className="section-container">
                <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                    <span className="eyebrow" style={{ color: "#06b6d4" }}>
                        Get Started
                    </span>
                    <h2 className="section-title">
                        Book Your <span className="gradient-text">Free Strategy Call</span>
                    </h2>
                    <p className="section-subtitle" style={{ margin: "0 auto" }}>
                        Tell us about your business and we&apos;ll reach out within 24 hours to
                        schedule your call. No commitment, no pitch decks — just a real conversation.
                    </p>
                </div>

                <div
                    style={{
                        maxWidth: "480px",
                        margin: "0 auto",
                        background: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "20px",
                        padding: "2.5rem",
                    }}
                >
                    {status === "success" ? (
                        <div style={{ textAlign: "center", padding: "1rem 0" }}>
                            <div
                                style={{
                                    width: 64,
                                    height: 64,
                                    borderRadius: "50%",
                                    background: "rgba(59, 130, 246, 0.12)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: "0 auto 1.5rem",
                                }}
                            >
                                <svg width="28" height="28" fill="none" viewBox="0 0 24 24">
                                    <polyline
                                        points="20 6 9 17 4 12"
                                        stroke="#3b82f6"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.75rem" }}>
                                You&apos;re on the list!
                            </h3>
                            <p style={{ color: "var(--text-secondary)", lineHeight: 1.65, fontSize: "0.9375rem" }}>
                                We&apos;ll reach out within 24 hours to schedule your strategy call.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            <div style={{ marginBottom: "1.25rem" }}>
                                <label htmlFor="businessName" className="form-label">
                                    Business Name
                                </label>
                                <input
                                    id="businessName"
                                    type="text"
                                    className="form-input"
                                    placeholder="Your company name"
                                    value={form.businessName}
                                    onChange={(e) => setForm((f) => ({ ...f, businessName: e.target.value }))}
                                    required
                                    disabled={status === "loading"}
                                />
                            </div>

                            <div style={{ marginBottom: "1.75rem" }}>
                                <label htmlFor="email" className="form-label">
                                    Email Address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    className="form-input"
                                    placeholder="your@email.com"
                                    value={form.email}
                                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                                    required
                                    disabled={status === "loading"}
                                />
                            </div>

                            {status === "error" && errorMsg && (
                                <div
                                    style={{
                                        background: "rgba(239, 68, 68, 0.1)",
                                        border: "1px solid rgba(239, 68, 68, 0.25)",
                                        borderRadius: "8px",
                                        padding: "0.75rem 1rem",
                                        marginBottom: "1.25rem",
                                        color: "#fca5a5",
                                        fontSize: "0.875rem",
                                    }}
                                >
                                    {errorMsg}
                                </div>
                            )}

                            <button
                                type="submit"
                                className="btn-gradient"
                                disabled={status === "loading"}
                                style={{
                                    width: "100%",
                                    opacity: status === "loading" ? 0.7 : 1,
                                    cursor: status === "loading" ? "not-allowed" : "pointer",
                                    fontSize: "0.9375rem",
                                }}
                            >
                                {status === "loading" ? "Sending..." : "Book My Free Strategy Call"}
                            </button>

                            <p
                                style={{
                                    textAlign: "center",
                                    marginTop: "1rem",
                                    color: "rgba(148, 163, 184, 0.55)",
                                    fontSize: "0.8rem",
                                }}
                            >
                                No commitment required. We&apos;ll reach out within 24 hours.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
