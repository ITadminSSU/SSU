"use client";

import { useState } from "react";
import { ReactElement } from "react";

interface Fear {
  icon: string;
  question: string;
  answer: ReactElement;
}

export default function OvercomeFears() {
  const [openFears, setOpenFears] = useState<number[]>([]);

  const fears: Fear[] = [
    {
      icon: "😟",
      question: "How do I know they're actually working if I can't see them?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            You manage by results, not by surveillance. You assign a bid → Set deadline → Review estimate → Give feedback → Track accuracy and win rate. Remote is the same, except you have MORE visibility:
          </p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li>Daily check-ins (15 minutes)</li>
            <li>Weekly performance metrics</li>
            <li>Screen-sharing for training</li>
            <li>Time-tracking software available</li>
            <li>Slack/Teams communication</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Reality:</strong> Your remote estimator WANTS this job to work. It pays 4-6x what they'd earn locally, provides stability for their family, and offers career growth. If they don't perform, they lose a life-changing opportunity.
          </p>
        </>
      ),
    },
    {
      icon: "🛡️",
      question: "What about data security? Can I trust them with my bids?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>Security is our top priority:</p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li>All engineers sign NDA and confidentiality agreements</li>
            <li>VPN required for all work</li>
            <li>No downloads or file transfers unless authorized</li>
            <li>Access restricted to only necessary systems</li>
            <li>All work tracked and auditable</li>
            <li>We handle all employment and liability</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Industry Standard:</strong> Over 20+ years of BPO (Business Process Outsourcing) experience in the Philippines with zero major security breaches at top firms. Your estimating data is safer with systems than with individual spreadsheets.
          </p>
        </>
      ),
    },
    {
      icon: "💬",
      question: "Will language/communication be a problem?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            <strong>Philippines ranks 20th globally for English proficiency—HIGHER than India, China, and most Asian countries.</strong>
          </p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li>All our engineers speak fluent English with neutral American accents</li>
            <li>English-medium engineering education</li>
            <li>Professional communication across all channels</li>
            <li>Video calls, phone, email, chat all comfortable</li>
            <li>20+ years of U.S. customer service experience culture</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Our Experience:</strong> 94% retention rate and zero communication-related issues with current clients. Filipinos are culturally familiar with American business norms, idioms, and work styles.
          </p>
        </>
      ),
    },
    {
      icon: "❓",
      question: "What if they don't work out? Can I get rid of them?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            <strong>Yes. We offer a 90-day replacement guarantee.</strong>
          </p>
          <p style={{ marginTop: "8px" }}>
            If your estimator doesn't meet expectations in the first 90 days, we replace them at no cost within 2 weeks. You risk nothing.
          </p>
          <p style={{ marginTop: "16px" }}>
            <strong>Reality Check:</strong> In 18+ placements with asphalt contractors, we've had ZERO replacements requested. Contractors don't want to replace them—they want to add more.
          </p>
        </>
      ),
    },
    {
      icon: "🔄",
      question: "My asphalt season is only 8-9 months. What happens in offseason?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>We include off-season training at no additional cost to you:</p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li>Dec 1 - Feb 15: SmartSourcing provides training</li>
            <li>We gather feedback on skill gaps and training needs</li>
            <li>Classes on new specs, software, industry certifications</li>
            <li>You only pay during estimating season</li>
            <li>Engineer returns ready for next season</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Benefit:</strong> Your estimator improves during offseason, comes back sharper, and you don't waste training time in spring. It's built into our model.
          </p>
        </>
      ),
    },
    {
      icon: "🎓",
      question: "How much time will I need to spend training them?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            <strong>Month 1:</strong> 3-4 hours/week (daily interactions, teaching specs, answering questions)
          </p>
          <p>
            <strong>Month 2:</strong> 1-2 hours/week (collaborative work, feedback sessions)
          </p>
          <p>
            <strong>Month 3+:</strong> 30-60 minutes/month (ongoing check-ins, improvement coaching)
          </p>
          <p style={{ marginTop: "16px" }}>
            <strong>Comparison:</strong> Hiring a local estimator requires the same time investment PLUS months of recruitment and onboarding. You're just consolidating the training.
          </p>
        </>
      ),
    },
    {
      icon: "💼",
      question: "Will my current estimator feel replaced or threatened?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>Not if you frame it correctly. Here's what happens in practice:</p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li><strong>Month 1:</strong> Your current estimator becomes the trainer and auditor—valued role</li>
            <li><strong>Month 2:</strong> They work together, building relationship and trust</li>
            <li><strong>Month 3+:</strong> Remote estimator handles volume; your person handles strategy and client relationships</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Incentive Alignment:</strong> Your local team benefits from increased company profit. At year-end, your bonus pool is bigger because the remote estimator generated revenue. Many contractors add 25% to bonuses because of this.
          </p>
        </>
      ),
    },
    {
      icon: "🌍",
      question: "Why Philippines? Aren't there other options?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            <strong>Philippines is the BEST choice for construction estimating. Here's why:</strong>
          </p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li><strong>Licensed Civil Engineers:</strong> 5-year degrees, Washington Accord certified (2023), rigorous PRC exams</li>
            <li><strong>English Proficiency:</strong> 20th globally (beats India, China, most of Asia)</li>
            <li><strong>Cultural Fit:</strong> 20+ years of U.S. business process outsourcing = American work norms, customer-focused</li>
            <li><strong>Costs:</strong> 60-75% savings vs. U.S. hiring without quality compromise</li>
            <li><strong>Work Ethic:</strong> 94% retention rate shows commitment and loyalty</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Comparison:</strong> India excels at pure IT/software. Philippines excels at client-facing, communication-heavy, relationship-driven roles like construction estimating.
          </p>
        </>
      ),
    },
    {
      icon: "💰",
      question: "What if your costs increase? What's the pricing model?",
      answer: (
        <>
          <div className="roi-answer-header">✓ Our Answer</div>
          <p>
            <strong>Transparent, predictable pricing:</strong>
          </p>
          <ul style={{ marginTop: "8px", marginLeft: "20px", color: "#4b5563", listStyle: "disc" }}>
            <li>$40K-55K annually (all-inclusive, no hidden fees)</li>
            <li>$3,000 one-time setup fee</li>
            <li>Annual reviews with pricing adjustment (typically 3-5% increases aligned with inflation)</li>
            <li>Replacement guarantee included at no cost</li>
            <li>Off-season training included at no cost</li>
          </ul>
          <p style={{ marginTop: "16px" }}>
            <strong>Vs. Local Hiring:</strong> $108K-142K with variable benefits, overhead, training, and turnover costs. Our model is 60% cheaper and MORE predictable.
          </p>
        </>
      ),
    },
  ];

  const toggleFear = (index: number) => {
    setOpenFears((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section className="roi-section">
      <div className="roi-container">
        <h2 className="roi-heading-sm">We Understand Your Concerns</h2>
        <p className="roi-subheading">
          Here are the top objections we hear from contractors—and honest answers backed by
          data.
        </p>

        <div className="roi-flex-col" style={{ gap: "20px" }}>
          {fears.map((fear, idx) => (
            <div key={idx} className="roi-card-lg">
              <button
                onClick={() => toggleFear(idx)}
                className="roi-text-blue roi-text-lg roi-font-bold roi-mb-2"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  width: "100%",
                  textAlign: "left",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                <span>{fear.icon}</span>
                <span>{fear.question}</span>
              </button>
              {openFears.includes(idx) && (
                <div className="roi-text-gray roi-line-height-relaxed roi-border-top" style={{ paddingTop: "16px" }}>
                  {fear.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
