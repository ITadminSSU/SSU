"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function FAQPage() {
  const faqs = [
    {
      question: "How is Smartsourcing USA different from traditional outsourcing?",
      answer: "Traditional outsourcing often involves transactional, project-based work with hidden fees and little transparency. We build connection-based teams. Your remote staff are dedicated to you, integrated into your culture, and work as long-term team members, not temporary vendors."
    },
    {
      question: "Do I manage the team, or do you?",
      answer: "We offer a co-managed model. You retain direct control over their daily tasks, priorities, and workflows—just like your local team. We handle the HR, payroll, benefits, equipment, and compliance side, while providing ongoing support to ensure the relationship thrives."
    },
    {
      question: "Where are your teams located?",
      answer: "We have talent hubs in the Philippines and Mexico. The Philippines offers exceptional English proficiency and a service-oriented culture, while Mexico provides real-time collaboration (CST/EST time zones) and strong bilingual capabilities."
    },
    {
      question: "What is the typical cost savings?",
      answer: "While every role is different, our clients typically save 50-70% on total employment costs (salary, benefits, taxes, overhead) compared to hiring equivalent talent locally in the US, without sacrificing quality."
    },
    {
      question: "How long does it take to launch a team?",
      answer: "Our typical timeline is 2-4 weeks. This includes defining the role, sourcing candidates, interviewing, and onboarding. We prioritize finding the *right* fit over speed, but our active talent pool allows us to move quickly."
    },
    {
      question: "What about data security?",
      answer: "We take security seriously. All team members undergo background checks and work in secure environments. We implement strict data protection protocols, including secure networks, endpoint protection, and NDA compliance."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Frequently Asked <span className="text-white/80">Questions</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed max-w-3xl">
              Everything you need to know about building your connection-based remote team.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                        <button
                            className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        >
                            <span className="text-lg font-bold text-gray-900">{faq.question}</span>
                            <span className={`transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}>
                                <svg className="w-6 h-6 text-[#2c84c4]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </span>
                        </button>
                        <div
                            className={`transition-all duration-300 ease-in-out overflow-hidden ${
                                openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                        >
                            <div className="p-6 pt-0 text-gray-600 bg-white leading-relaxed border-t border-gray-100">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-gray-50 border-t border-gray-200">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Still Have Questions?</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">We'd love to chat. Schedule a call to discuss your specific needs and concerns.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 py-3 bg-[#2c84c4] text-white rounded-lg font-bold hover:bg-[#2371a8] transition-colors shadow-lg">
                    Schedule a Q&A Call
                </Link>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
