"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ROICalculator from "../components/roi/ROICalculator";
import HowItWorks from "../components/roi/HowItWorks";
import MeetEngineers from "../components/roi/MeetEngineers";
import OvercomeFears from "../components/roi/OvercomeFears";
import Pricing from "../components/roi/Pricing";
import FAQ from "../components/roi/FAQ";

export default function ROIPage() {
  const [activePage, setActivePage] = useState("roi");

  const pages = [
    { id: "roi", label: "ROI Calculator" },
    { id: "how-it-works", label: "How It Works" },
    { id: "engineers", label: "Meet Engineers" },
    { id: "case-studies", label: "Case Studies" },
    { id: "fears", label: "Overcome Fears" },
    { id: "pricing", label: "Pricing" },
    { id: "faq", label: "FAQ" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Page Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="roi-nav-container flex">
          {pages.map((page) => (
            page.id === "engineers" ? (
              <Link
                key={page.id}
                href="/our-team"
                className="roi-nav-button transition-all bg-transparent text-black font-medium hover:bg-gray-100"
              >
                {page.label}
              </Link>
            ) : page.id === "case-studies" ? (
              <Link
                key={page.id}
                href="/case-studies"
                className="roi-nav-button transition-all bg-transparent text-black font-medium hover:bg-gray-100"
              >
                {page.label}
              </Link>
            ) : (
              <button
                key={page.id}
                onClick={() => {
                  setActivePage(page.id);
                  window.scrollTo(0, 0);
                }}
                className={`roi-nav-button transition-all ${activePage === page.id
                  ? "roi-nav-button-active bg-[#2c84c4] text-white font-semibold"
                  : "bg-transparent text-black font-medium hover:bg-gray-100"
                  }`}
              >
                {page.label}
              </button>
            )
          ))}
        </div>
      </div>

      {/* Page Content */}
      {activePage === "roi" && <ROICalculator />}
      {activePage === "how-it-works" && <HowItWorks />}
      {activePage === "fears" && <OvercomeFears />}
      {activePage === "pricing" && <Pricing />}
      {activePage === "faq" && <FAQ />}

      <Footer />
    </div>
  );
}
