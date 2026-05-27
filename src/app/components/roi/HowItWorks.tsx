"use client";

export default function HowItWorks() {
    return (
        <section className="roi-section">
            <div className="roi-container">
                <h2 className="roi-heading">Our 4-Step Process</h2>
                <div className="roi-grid-auto roi-mb-4">
                    {[
                        {
                            number: 1,
                            title: "Assessment Call",
                            content:
                                "Schedule a 15-minute call to discuss your current workflow, volume, challenges, and goals. We'll understand your specific needs and how we can help.",
                        },
                        {
                            number: 2,
                            title: "Candidate Matching",
                            content:
                                "Within 3-5 business days, we match you with 2-3 pre-vetted civil engineers. Each has credentials, asphalt experience, and software proficiency.",
                        },
                        {
                            number: 3,
                            title: "Interview & Selection",
                            content:
                                "You conduct interviews with candidates. Pick the engineer who fits your culture and needs best. Complete transparency and control in selection.",
                        },
                        {
                            number: 4,
                            title: "90-Day Onboarding",
                            content:
                                "Dedicated training and support. Month 1: shadowing and learning. Month 2: collaborative work. Month 3: independent with oversight.",
                        },
                    ].map((step) => (
                        <div key={step.number} className="roi-card-top-border">
                            {/* Number badge (top-right) */}
                            <div style={{
                                position: "absolute",
                                top: "16px",
                                right: "16px",
                                backgroundColor: "#2c84c4",
                                color: "#ffffff",
                                width: "48px",
                                height: "48px",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "1.5rem",
                                fontWeight: "700",
                                boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
                            }}>
                                {step.number}
                            </div>

                            {/* Reserve space on the right so text never sits under the badge */}
                            <div style={{ paddingRight: "80px" }}>
                                <h3 className="roi-text-dark roi-mb-2 roi-text-xl roi-font-bold" style={{ lineHeight: "1.375" }}>
                                    {step.title}
                                </h3>
                                <p className="roi-text-gray roi-text-sm roi-line-height-relaxed">
                                    {step.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="roi-bg-gray" style={{ padding: "40px", borderRadius: "8px", marginTop: "40px" }}>
                    <h3 className="roi-text-dark roi-mb-3" style={{ fontSize: "1.5rem", fontWeight: "700" }}>90-Day Training Timeline</h3>
                    {[
                        {
                            marker: "Week 1-2",
                            description: (
                                <>
                                    <strong> Onboarding & Access:</strong> System setup, software access, NDA
                                    completion, company orientation
                                </>
                            ),
                        },
                        {
                            marker: "Week 3-4",
                            description: (
                                <>
                                    <strong>Shadow Phase:</strong> Daily interaction with your team, learning
                                    specifications, observing workflow
                                </>
                            ),
                        },
                        {
                            marker: "Week 5-8",
                            description: (
                                <>
                                    <strong>Collaborative Phase:</strong> Creating estimates together with your
                                    manager, 2-3x per week check-ins, feedback and refinement
                                </>
                            ),
                        },
                        {
                            marker: "Week 9-12",
                            description: (
                                <>
                                    <strong>Independent Phase:</strong> Working autonomously with weekly
                                    oversight, increasing bid volume, quality assurance reviews
                                </>
                            ),
                        },
                        {
                            marker: "Week 13+",
                            description: (
                                <>
                                    <strong>Full Productivity:</strong> Delivering 25-35 quality bids per month,
                                    monthly performance check-ins, continuous improvement
                                </>
                            ),
                        },
                    ].map((item, idx) => (
                        <div
                            key={idx}
                            style={{
                                display: "flex",
                                marginBottom: idx === 4 ? "0" : "16px",
                                paddingBottom: "16px",
                                borderBottom: idx < 4 ? "1px solid #d1d5db" : "none",
                            }}
                        >
                            <div className="roi-font-bold roi-text-blue-alt" style={{ minWidth: "100px" }}>{item.marker}</div>
                            <div style={{ flex: 1, paddingLeft: "20px" }}>{item.description}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
