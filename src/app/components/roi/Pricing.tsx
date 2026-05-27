"use client";

export default function Pricing() {
  const scheduleCall = () => {
    window.location.href = "/contact";
  };

  const plans = [
    {
      name: "Entry Level",
      experience: "1–4 years of experience",
      price: "$39,000",
      period: "Annually",
      billingInfo: "Billed bi-weekly",
      cta: "Get Started",
      featured: false,
      features: [
        "Civil engineer degree with US credential recognition",
        "Foundational asphalt estimating knowledge",
        "Dedicated trainer (your estimator)",
        "30-60-90 structured onboarding",
        "Quality audits and feedback",
        "Off-season training included",
      ],
    },
    {
      name: "Experienced",
      experience: "5–10 years of experience",
      price: "$48,000",
      period: "Annually",
      billingInfo: "Billed bi-weekly",
      cta: "Choose Experienced",
      featured: true,
      features: [
        "Advanced asphalt project estimation",
        "Complex bid strategies and pricing",
        "Immediate productivity (70-80% on Day 1)",
        "Strategic auditor model",
        "Minimal ramp-up time needed",
        "Off-season training included",
      ],
    },
    {
      name: "US-Based Experience",
      experience: "2+ years US asphalt + 5–10 years civil engineering",
      price: "$5,000",
      period: "Per month",
      billingInfo: "Top-tier talent",
      cta: "Select Expert",
      featured: false,
      features: [
        "Expert-level asphalt project management",
        "Site assessment and client interaction ready",
        "90%+ productivity from day one",
        "Strategic partner role in bidding",
        "Process improvement contributions",
        "Off-season training included",
      ],
    },
  ] as const;

  const setupItems = [
    {
      // icon: "💻",
      title: "Hardware Equipment & Monitors",
      desc: "Laptop, monitors, peripherals, and ergonomic setup for remote work readiness",
    },
    {
      // icon: "🔧",
      title: "Software Licenses",
      desc: "PlanSwift, Bluebeam, project management tools, and all required estimating software",
    },
    {
      // icon: "📋",
      title: "15+ Criteria Assessments",
      desc: "Comprehensive vetting of technical skills, asphalt knowledge, and cultural fit",
    },
    {
      // icon: "🎓",
      title: "Technical Support",
      desc: "Initial setup, system configuration, software training, and ongoing IT support",
    },
    {
      // icon: "🎁",
      title: "13-Month Mandatory Bonus",
      desc: "One-time performance bonus at 1-year mark to incentivize quality and retention",
    },
    {
      // icon: "❤️",
      title: "Health Insurance",
      desc: "Comprehensive health coverage supporting employee wellbeing and retention",
    },
    {
      // icon: "⚙️",
      title: "Admin Setup Fees",
      desc: "Contract preparation, payroll setup, NDA processing, and compliance documentation",
    },
  ] as const;

  const faqs = [
    {
      q: "What's included in the pricing?",
      a: "All pricing includes: civil engineer with US credential recognition, dedicated training by your estimator, 30-60-90 structured onboarding, quality audits, and off-season training. The one-time setup fee covers hardware, software, assessments, technical support, health insurance, and admin fees.",
    },
    {
      q: "How quickly will they become productive?",
      a: "Entry Level: 60–90 days to full productivity. Experienced: 70–80% productivity immediately. Expert: 90%+ productivity from day one. Your estimator provides training and strategic oversight throughout.",
    },
    {
      q: "Is there a contract term?",
      a: "Yes. We recommend a 1-year minimum commitment to ensure ROI and successful integration. If you're unsatisfied in the first 90 days, we replace your estimator at no cost—no exceptions.",
    },
    {
      q: "What if they don't work out?",
      a: "We offer a 90-day replacement guarantee. If your estimator doesn't meet expectations, we replace them at no additional cost within 2 weeks. In 18+ placements with asphalt contractors, we've had zero replacements requested.",
    },
    {
      q: "Do they work full-time?",
      a: "Yes. Your remote estimator is a full-time, dedicated team member assigned exclusively to your company. They work your business hours and are available for training, audits, and strategic input from day one.",
    },
    {
      q: "Can I add more estimators later?",
      a: "Absolutely. Many contractors start with one and scale to 2–3 estimators as bid volume grows. Each adds incremental estimating capacity while your existing staff manages quality and strategy.",
    },
  ] as const;

  return (
    <section className="roi-pricing-section">
      <div className="roi-pricing-container">
        {/* Header */}
        <div className="text-center roi-mb-4" style={{ marginBottom: "56px" }}>
          <h2 className="roi-heading" style={{ fontSize: "2.5rem", marginBottom: "16px" }}>
            Simple, Transparent Pricing
        </h2>
          <p className="roi-subheading" style={{ maxWidth: "768px" }}>
            Choose the right remote estimator for your construction business. All plans include
            dedicated training, quality assurance, and strategic support.
        </p>
        </div>

        {/* Pricing Cards */}
        <div className="roi-grid-3" style={{ alignItems: "stretch", marginBottom: "64px" }}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`roi-pricing-card ${plan.featured ? "roi-pricing-card-featured" : "roi-pricing-card-normal"}`}
              style={{
                paddingBottom: "60px",
              }}
              onMouseEnter={(e) => {
                if (window.innerWidth >= 1024) {
                  e.currentTarget.style.transform = plan.featured ? "scale(1.05) translateY(-5px)" : "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 50px rgba(0, 0, 0, 0.15)";
                } else if (window.innerWidth >= 768) {
                  e.currentTarget.style.transform = plan.featured ? "scale(1.02) translateY(-3px)" : "translateY(-3px)";
                  e.currentTarget.style.boxShadow = "0 12px 40px rgba(0, 0, 0, 0.12)";
                }
              }}
              onMouseLeave={(e) => {
                if (window.innerWidth >= 1024) {
                  e.currentTarget.style.transform = plan.featured ? "scale(1.05)" : "scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                } else if (window.innerWidth >= 768) {
                  e.currentTarget.style.transform = plan.featured ? "scale(1.02)" : "scale(1)";
                  e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 0, 0, 0.1)";
                }
              }}
            >
              {plan.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: "-15px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 20,
                    pointerEvents: "none",
                  }}
            >
              <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                      color: "white",
                      padding: "8px 40px",
                      borderRadius: "50px",
                      fontSize: "0.75rem",
                      fontWeight: "700",
                      letterSpacing: "1px",
                      boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
                      textTransform: "uppercase",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <span style={{ color: "#fbbf24" }}>★</span>
                    Most Popular
                  </div>
                </div>
              )}

              <h3 className="text-3xl font-extrabold text-slate-900 mb-3" style={{ fontWeight: "600" }}>{plan.name}</h3>
              <p className="text-sm text-slate-500 italic mb-10">{plan.experience}</p>

              <div className="mb-2">
                {/* <div className="text-5xl font-extrabold text-emerald-500 tracking-tight">
                  {plan.price}
                </div> */}
                <div className="text-sm text-slate-500 mt-2">{plan.period}</div>
                <div className="text-sm text-slate-400 pb-7 mb-8 border-b border-slate-200">
                  {plan.billingInfo}
                </div>
              </div>

              <ul className="space-y-5 mb-10 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600">
                    <span className="text-emerald-500 font-bold leading-none mt-0.5 text-lg">
                      ✓
                    </span>
                    <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                type="button"
                  onClick={scheduleCall}
                className="roi-btn-primary-padded"
                >
                {plan.cta}
                </button>
            </div>
          ))}
        </div>

        {/* One-Time Setup Fee */}
        <div className="roi-setup-section">
          <h3 className="roi-setup-heading">
            One-Time Setup Fee
          </h3>
          <p className="roi-setup-description">
            Everything you need to launch your remote estimator successfully—included once.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {setupItems.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-lg p-6 sm:p-8 border border-gray-200 hover:border-[#2c84c4] transition-all min-h-[280px] sm:min-h-[300px] flex flex-col"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                  {/* {item.icon} */}
                  <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                    <div className="bg-white rounded"></div>
                    <div className="bg-white/50 rounded"></div>
                    <div className="bg-white/50 rounded"></div>
                    <div className="bg-white rounded"></div>
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                  {item.title}
          </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed flex-grow">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="roi-comparison-box">
            <p className="roi-comparison-text">
              <strong className="roi-comparison-strong">Why our pricing is better:</strong> Traditional
              in-house estimators cost $108K–$142K annually, plus overhead, recruitment, extended
              onboarding, and variable benefits. Our models include setup, training, quality
              oversight, and strategic support. You get{" "}
              <strong className="roi-comparison-strong">60% cost savings</strong> with{" "}
              <strong className="roi-comparison-strong">2–3x bid capacity</strong> and{" "}
              <strong className="roi-comparison-strong">
                predictable monthly or annual pricing.
              </strong>
            </p>
          </div>
        </div>

        {/* FAQ */}
        <div className="roi-mt-8">
          <h3 className="roi-heading" style={{ fontSize: "2rem", marginBottom: "40px" }}>
            Frequently Asked Questions
          </h3>

          <div className="roi-flex-col" style={{ gap: "20px" }}>
            {faqs.map((item) => (
              <div
                key={item.q}
                className="roi-card"
                style={{
                  borderRadius: "12px",
                  padding: "28px",
                  boxShadow: "0 5px 20px rgba(0, 0, 0, 0.1)",
                  border: "1px solid rgba(59, 130, 246, 0.15)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  if (window.innerWidth >= 768) {
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.15)";
                    e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.3)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (window.innerWidth >= 768) {
                    e.currentTarget.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
                    e.currentTarget.style.borderColor = "rgba(59, 130, 246, 0.15)";
                  }
                }}
              >
                <div className="roi-text-dark roi-font-semibold roi-mb-1" style={{ fontSize: "1.05rem" }}>
                  {item.q}
                </div>
                <p className="roi-text-gray" style={{ lineHeight: "1.6", fontSize: "0.9rem" }}>
                  {item.a}
          </p>
        </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

