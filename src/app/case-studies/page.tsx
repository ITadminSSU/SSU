"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function CaseStudiesPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            <div className="inline-block bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider mb-6 border border-white/30">
              Two Proven Case Studies • Two Years of Data
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              The Traditional Asphalt Model <span className="text-white/90">Is Broken.</span>
              <br />
              Here&apos;s the Proof It Can Be Fixed.
            </h1>
            <p className="text-lg sm:text-xl text-white/95 max-w-3xl mx-auto mb-8">
              See how SmartSourcing USA helped a residential paving contractor and a commercial asphalt company transform their estimating operations—with real numbers, real results, and real savings.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mt-10">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">8,033+</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wide">Combined Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">$171.6M</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wide">Combined Bid Value</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">$75K+</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wide">Annual Savings (Residential)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">179%</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wide">More Revenue Per Bid</div>
              </div>
              <div className="text-center col-span-2 sm:col-span-1">
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1">56%</div>
                <div className="text-xs sm:text-sm text-white/80 uppercase tracking-wide">Bid Capacity Increase</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Asphalt Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-block bg-[#2c84c4]/10 text-[#2c84c4] px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-6 border border-[#2c84c4]/20">
              Our Focus in 2026
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Asphalt. <span className="text-[#2c84c4]">Why Now.</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-700 mb-6 leading-relaxed">
              We&apos;re not trying to be everything to everyone. In 2026, SmartSourcing USA is laser-focused on asphalt companies—and here&apos;s why.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
              We have <strong className="text-gray-900">two full years of production data</strong> from both residential and commercial asphalt operations. That&apos;s not a pilot program. That&apos;s not a theory. That&apos;s a <strong className="text-gray-900">tried-and-tested system</strong> with real numbers proving it works—across different markets, different project types, and different company sizes.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
              We believe our model can <strong className="text-[#2c84c4]">fundamentally change the way asphalt companies estimate projects.</strong> The traditional model—where estimators double as project managers, waste hours on data entry, and rush bids at the end of the day—has been the industry default for decades. Our data proves there&apos;s a better way. A way that produces more bids, at higher accuracy, for a fraction of the cost.
            </p>
            <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed">
              In 2024, we deployed a remote estimator into a commercial asphalt operation and watched her outperform three U.S.-based estimators combined. In 2025, we embedded a remote team into a high-volume residential paving company and helped them support over 7,400 projects while reducing their field team. <strong className="text-gray-900">Two years. Two markets. One proven model.</strong>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl sm:text-5xl font-bold text-[#2c84c4] mb-2">2</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Years of Production Data</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl sm:text-5xl font-bold text-[#2c84c4] mb-2">2</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Market Segments Proven</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl sm:text-5xl font-bold text-[#2c84c4] mb-2">1</div>
                <div className="text-sm text-gray-600 uppercase tracking-wide">Mission: Redefine Asphalt Estimating</div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-16 sm:py-20 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold text-red-600 mb-4">Sound Familiar?</h2>
            <p className="text-lg text-gray-700">These are the top challenges crushing asphalt companies right now.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-white rounded-xl p-6 border border-red-200 text-center">
              <div className="text-4xl mb-3">👷</div>
              <h4 className="font-semibold text-red-600 mb-2">Labor Shortages</h4>
              <p className="text-sm text-gray-600">92% of firms can&apos;t find qualified workers. 41% of the asphalt workforce retires by 2031.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-red-200 text-center">
              <div className="text-4xl mb-3">📉</div>
              <h4 className="font-semibold text-red-600 mb-2">Razor-Thin Margins</h4>
              <p className="text-sm text-gray-600">3-6% profit margins with rising material, labor, and equipment costs.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-red-200 text-center">
              <div className="text-4xl mb-3">⏱️</div>
              <h4 className="font-semibold text-red-600 mb-2">Wasted Estimator Time</h4>
              <p className="text-sm text-gray-600">Estimators spending 25%+ of their day on data entry and office tasks instead of estimating.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-red-200 text-center">
              <div className="text-4xl mb-3">❌</div>
              <h4 className="font-semibold text-red-600 mb-2">Estimating Errors</h4>
              <p className="text-sm text-gray-600">Rushed bids cost mid-sized contractors $80K-$150K per year in overruns.</p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-red-200 text-center">
              <div className="text-4xl mb-3">🔀</div>
              <h4 className="font-semibold text-red-600 mb-2">Blended PM/Estimator Roles</h4>
              <p className="text-sm text-gray-600">The dual-role model looks cheaper on paper but breaks down in practice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Two Markets. Two Models. <span className="text-[#2c84c4]">One Solution.</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              SmartSourcing USA deployed remote estimators into both residential and commercial asphalt operations—with transformational results in both.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Residential Case Study */}
            <div className="bg-white rounded-xl border-2 border-orange-200 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 border-b-2 border-orange-300">
                <span className="inline-block bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-3 border border-orange-300">
                  Residential
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">High-Volume Paving Contractor</h3>
                <p className="text-sm text-gray-600">New York • Driveways, Sealing, HOA Projects</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Total Projects Supported</span>
                  <span className="text-lg font-bold text-orange-600">7,436</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Average Project Value</span>
                  <span className="text-lg font-bold text-orange-600">$4,850</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Total Dollar Value Supported</span>
                  <span className="text-lg font-bold text-orange-600">$36.1M</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Driveway Takeoffs</span>
                  <span className="text-lg font-bold text-orange-600">2,743</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Scheduling Tasks</span>
                  <span className="text-lg font-bold text-orange-600">2,567</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Aerial Measurements</span>
                  <span className="text-lg font-bold text-orange-600">93</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Off-Season Measurements</span>
                  <span className="text-lg font-bold text-orange-600">1,340</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Job Preparations (Sealing/Binder/Topcoat)</span>
                  <span className="text-lg font-bold text-orange-600">690</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">HOA Projects Managed</span>
                  <span className="text-lg font-bold text-orange-600">3</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">CRM Data Accuracy</span>
                  <span className="text-lg font-bold text-orange-600">100%</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Time Recovered Per Estimator/Day</span>
                  <span className="text-lg font-bold text-orange-600">100 min</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Field Team Reduction</span>
                  <span className="text-lg font-bold text-orange-600">3 → 2</span>
                </div>
                <div className="bg-orange-50 rounded-xl p-6 border border-orange-200 text-center mt-6">
                  <div className="text-4xl font-bold text-orange-600 mb-2">$75,000</div>
                  <div className="text-sm text-gray-600">Annual savings from field team optimization & headcount reduction</div>
                </div>
              </div>
            </div>

            {/* Commercial Case Study */}
            <div className="bg-white rounded-xl border-2 border-[#2c84c4] shadow-lg overflow-hidden">
              <div className="bg-gradient-to-br from-[#2c84c4]/10 to-[#2c84c4]/5 p-6 border-b-2 border-[#2c84c4]">
                <span className="inline-block bg-[#2c84c4]/20 text-[#2c84c4] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide mb-3 border border-[#2c84c4]/30">
                  Commercial
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Commercial Asphalt Subcontractor</h3>
                <p className="text-sm text-gray-600">U.S. • Parking Lots, Municipal, DOT Projects</p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Total Bids Produced (2025)</span>
                  <span className="text-lg font-bold text-[#2c84c4]">597</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Total Bid Dollar Value</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$135.5M</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Average Bid Value</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$226,951</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Revenue Potential Per Bid</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$65,139/hr</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Bid Capacity Increase (YoY)</span>
                  <span className="text-lg font-bold text-[#2c84c4]">+56%</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Owner Output Reduction</span>
                  <span className="text-lg font-bold text-[#2c84c4]">-50%</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Remote vs. 3 U.S. Estimators Output</span>
                  <span className="text-lg font-bold text-[#2c84c4]">597 vs 447</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Cost Per Bid (Remote)</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$65.33</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Cost Per Bid (U.S. Average)</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$418.85</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-sm text-gray-700">Revenue Growth (2023→2024)</span>
                  <span className="text-lg font-bold text-[#2c84c4]">$5M → $10M</span>
                </div>
                <div className="bg-[#2c84c4]/10 rounded-xl p-6 border border-[#2c84c4]/20 text-center mt-6">
                  <div className="text-4xl font-bold text-[#2c84c4] mb-2">179% More</div>
                  <div className="text-sm text-gray-600">Revenue potential per bid vs. next closest U.S. estimator</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto mt-10">
            <table className="w-full border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-[#2c84c4] text-white">
                  <th className="p-4 text-left text-sm font-bold uppercase tracking-wide border-b-2 border-white/20">Metric</th>
                  <th className="p-4 text-left text-sm font-bold uppercase tracking-wide border-b-2 border-white/20">🏠 Residential (NY Paving)</th>
                  <th className="p-4 text-left text-sm font-bold uppercase tracking-wide border-b-2 border-white/20">🏗️ Commercial (Asphalt Sub)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Remote Team Size</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">3 remote team members</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">1 remote estimator</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Remote Worker Salary</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">~$39,000/year</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">$39,000/year</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Project Volume</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">7,436 tasks in one season</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">597 bids in one year</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Dollar Value Supported</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">$36.1M (7,436 × $4,850 avg)</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">$135.5M in bid value</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Cost Per Bid/Task (Remote)</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">Fraction of U.S. cost</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">$65.33 vs. $418.85 (U.S.)</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Field Team Impact</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">Reduced 3 → 2 estimators</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">Owner freed 50% of time</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Annual Savings</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">~$75,000</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">~$242,000 (equivalent U.S. cost)</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Key Innovation</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">Aerial measurements matched field accuracy; time study analysis</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">Outproduced 3 U.S. estimators combined; 56% YoY bid increase</td>
                </tr>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-4 text-sm text-gray-700">Client Response</td>
                  <td className="p-4 text-sm font-semibold text-orange-600">Requested additional remote estimators</td>
                  <td className="p-4 text-sm font-semibold text-[#2c84c4]">Revenue doubled from $5M to $10M</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It <span className="text-[#2c84c4]">Works</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              From first conversation to full integration in 90 days or less.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { step: 1, title: "Discovery Call", desc: "We learn your current process, pain points, and goals. No sales pitch—just an honest assessment of whether remote support fits your operation." },
              { step: 2, title: "Custom Talent Match", desc: "We recruit, vet, and present candidates with construction backgrounds—licensed civil engineers trained on your tools, specs, and market." },
              { step: 3, title: "Onboarding & Shadow Mode", desc: "Days 1-30: Daily interaction, training on your systems, shadowing your current estimator. Your team stays in full control." },
              { step: 4, title: "Ramp & Refine", desc: "Days 31-60: Increasing autonomy with spot-check oversight. 2-3x per week feedback sessions. Quality auditing by your lead estimator." },
              { step: 5, title: "Full Autonomy", desc: "Days 61-90: Fully autonomous estimating with mandatory twice-weekly coordination. Your remote team member is now producing at full speed." },
              { step: 6, title: "Optimize & Scale", desc: "We continuously monitor performance, provide off-season training at no cost, and scale your team as your business grows." },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-6 border border-gray-200 text-center shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-[#2c84c4] to-[#2371a8] rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{item.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              The <span className="text-[#2c84c4]">Financial Case</span> for Remote Estimating
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              What owners want to see before making the decision.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { icon: "💰", title: "50-60% Cost Savings", desc: "Remote estimator: $40K-$48K/yr total vs. $108K-$142K for in-house (salary + benefits + office)." },
              { icon: "📈", title: "2-3x Bid Capacity", desc: "Go from 3-5 estimates/week to 8-12. More bids = more wins = $200K-$500K additional revenue." },
              { icon: "⏰", title: "60-90 Day Payback", desc: "Most contractors see positive ROI within the first quarter through increased capacity and accuracy." },
              { icon: "🎯", title: "15-25% Accuracy Improvement", desc: "Dedicated estimators catch more scope, reducing $80K-$150K in annual overrun costs." },
              { icon: "🛡️", title: "Zero Risk to Start", desc: "90-day pilot with month-by-month cancellation. Replacement guarantee if performance doesn't meet expectations." },
            ].map((item, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-6 border border-gray-200 text-center">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h4 className="text-base font-semibold text-[#2c84c4] mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Questions <span className="text-[#2c84c4]">Owners Ask</span>
            </h2>
          </div>
          <div className="space-y-4">
            {[
              {
                q: "\"Won't my current estimator feel like I'm replacing him?\"",
                a: "It's not about replacement—it's about amplification. Your current estimator becomes the trainer and auditor. Days 1-30 involve daily interactions; by Day 61-90 the remote estimator works autonomously with twice-weekly coordination. And the bonus pool math works in everyone's favor: $50K divided among 8 instead of 10 = a 25% raise for your local team."
              },
              {
                q: "\"My season is only 8-9 months. Will they still be available next year?\"",
                a: "Yes. Our contracts include off-season training at no additional cost to you. From Dec 1 to Feb 15, SmartSourcing covers their salary while providing additional training based on your feedback—specs, classes, and skill development—so they return stronger next season."
              },
              {
                q: "\"How do I know they're actually working?\"",
                a: "Working for a U.S.-based client remotely is a privilege that supports their family. If they don't perform, finding equivalent local work is extremely difficult. Beyond motivation, you'll see their output daily—bids produced, data entered, schedules created. The work speaks for itself."
              },
              {
                q: "\"Is my bid data secure?\"",
                a: "Every remote estimator works through your secure systems, on locked devices, over encrypted VPN with multi-factor authentication, under strict NDAs and role-based access. They never store files locally. If you have a dedicated IT department, we'll follow your existing security policies exactly."
              },
              {
                q: "\"What if it doesn't work out?\"",
                a: "We start with a 60-90 day pilot. If the fit isn't right, we provide a replacement estimator at no additional cost within 2 weeks. You're never stuck. Month-by-month cancellation is always available."
              },
              {
                q: "\"How much of my time does onboarding require?\"",
                a: "Month 1: 3-4 hours/week. Month 2: 1-2 hours/week. Month 3+: 30-60 minutes per month. We handle recruiting, vetting, technical training, and systems setup. You're reviewing live work and saying \"more of this, less of that.\""
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                  <span className={`text-2xl text-[#2c84c4] transition-transform flex-shrink-0 ${openFaq === idx ? 'rotate-45' : ''}`}>
                    +
                  </span>
                </button>
                <div className={`overflow-hidden transition-all duration-400 ${openFaq === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="p-5 pt-0 text-gray-600 leading-relaxed">
                    {faq.a}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Ready to Fix Your <span className="text-white/90">Estimating Model?</span>
          </h2>
          <p className="text-lg sm:text-xl text-white/95 mb-8 max-w-2xl mx-auto">
            Two asphalt companies trusted us. Both transformed their operations in one season. Two years of data prove the model works. Your company could be next.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-[#2c84c4] rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg text-center"
            >
              Schedule a Discovery Call
            </Link>
            <Link
              href="https://www.linkedin.com/company/smart-sourcing-usa/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-colors text-center"
            >
              Follow Us on LinkedIn
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/80">
            Or schedule a free 20-minute discovery call to discuss your specific challenges.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

