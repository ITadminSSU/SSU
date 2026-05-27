"use client";

import { useState } from "react";

export default function FAQ() {
  const [openFAQs, setOpenFAQs] = useState<number[]>([]);

  const faqs = [
    {
      question: "What qualifications do your engineers have?",
      answer:
        "All engineers are licensed civil engineers with 5-year engineering degrees from top Philippine universities (UP Diliman, Mapúa, De La Salle, etc.), Washington Accord certification, and passage of the rigorous PRC Civil Engineer Licensure Examination (30-35% pass rate, equivalent to U.S. PE exam rigor). All have 4-10+ years of construction experience and are trained specifically in asphalt estimating before placement.",
    },
    {
      question: "How long is the onboarding process?",
      answer:
        "Onboarding is 90 days with structured phases: Week 1-2 (systems setup), Week 3-4 (shadow phase), Week 5-8 (collaborative work), Week 9-12 (independent work with oversight). By day 90, they're delivering 25-35 quality bids per month with minimal oversight. Total time commitment from you: 3-4 hrs/week month 1, 1-2 hrs/week month 2, 30-60 min/month after.",
    },
    {
      question: "What software do they need to be proficient in?",
      answer:
        "Core: PlanSwift, Bluebeam, AutoCAD, Excel. Advanced: HCSS HeavyBid, B2W Estimate, Revit. We train them on YOUR specific software stack during onboarding. Most candidates already have proficiency in PlanSwift and Bluebeam; specialized tools are learned during month 1-2 training.",
    },
    {
      question: "Can they work my time zone?",
      answer:
        "Yes. Philippines is 12-16 hours ahead of U.S. time zones. We structure work so they overlap with U.S. business hours (typically 8 AM-5 PM Mountain Time is 12 AM-4 AM the next day in Manila, but they work evenings Philippine time). Email, file uploads, and asynchronous communication work 24/7; video calls scheduled during overlap windows.",
    },
    {
      question: "What happens if I'm not satisfied?",
      answer:
        "90-day replacement guarantee. If your estimator underperforms during the first 90 days, we replace them at no cost within 2 weeks. You only pay for what you use. No long-term contracts required; either party can end with 30 days notice after day 90.",
    },
    {
      question: "How do you handle off-season (winter months)?",
      answer:
        "Off-season training is included at no additional cost. Dec 1-Feb 15, we provide training on new specs, software updates, certifications, and skill development. You don't pay during offseason; the engineer trains with us. They return ready for next season, often with improved skills.",
    },
    {
      question: "Can I add more estimators later?",
      answer:
        "Absolutely. Many contractors start with one and add a second or third estimator after 6-12 months. Multi-engineer placements receive 10-15% discount on subsequent engineers. Onboarding is faster the second time because your team already understands the process.",
    },
    {
      question: "What about data security and confidentiality?",
      answer:
        "All engineers sign detailed NDAs and confidentiality agreements. VPN required for all work. No file downloads without authorization. Access restricted to needed systems only. We handle all employment and liability. Bids and project data never leave your systems. Industry standard security practices exceed what most small contractors have internally.",
    },
    {
      question: "What if they leave or get sick?",
      answer:
        "Unlikely. Our retention rate is 94% (far above industry average). If an engineer leaves unexpectedly outside the 90-day window, we provide a 4-week transition period and begin search for replacement. Backup coverage can be arranged if needed. Emergency protocols are documented in your agreement.",
    },
    {
      question: "Do you handle hiring, payroll, and employment?",
      answer:
        "Yes. SmartSourcing USA handles all recruitment, vetting, hiring, payroll, benefits, taxes, and legal employment responsibility. You pay us one monthly fee; we handle everything else. You avoid all HR/compliance burden and international employment complexity.",
    },
    {
      question: "What's the typical ROI timeline?",
      answer:
        "Most contractors see positive ROI in 60-90 days. Cost savings of $60K-90K annually, combined with increased revenue from 2-3x bid capacity, typically pay back the setup investment within 2-3 months. Use our ROI calculator to see your specific numbers.",
    },
    {
      question: "Can we start part-time or on a trial basis?",
      answer:
        "We recommend full-time engagement for optimal results. However, the 90-day replacement guarantee effectively makes this a trial period—if it doesn't work, you get a replacement at no cost. Most contractors confirm value within 30 days and commit long-term.",
    },
    {
      question: "How do you select candidates for my company?",
      answer:
        "We don't hire from job boards. We recruit directly from top Philippine universities and established engineering firms. We conduct a 4-stage vetting process: Resume review → Technical assessment → Video interviews → Reference checks. Only 1 in 15 candidates makes it to your presentation. You interview 2-3 finalists and choose the best fit.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="roi-section">
      <div className="roi-container">
        <h2 className="roi-heading">Frequently Asked Questions</h2>

        <div className="roi-flex-col">
          {faqs.map((faq, idx) => (
            <div key={idx} className="roi-card" style={{ overflow: "hidden" }}>
              <button
                onClick={() => toggleFAQ(idx)}
                className="roi-faq-btn"
              >
                <span>{faq.question}</span>
                <span
                  style={{
                    fontSize: "1.25rem",
                    transition: "transform 0.3s ease",
                    transform: openFAQs.includes(idx) ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  ▼
                </span>
              </button>
              {openFAQs.includes(idx) && (
                <div className="roi-answer-text">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
