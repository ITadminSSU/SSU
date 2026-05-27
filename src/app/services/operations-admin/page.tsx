"use client";

import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function OperationsAdminPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 rounded-lg mb-6 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-1 w-8 h-8 sm:w-10 sm:h-10">
                <div className="bg-white rounded"></div>
                <div className="bg-white/50 rounded"></div>
                <div className="bg-white/50 rounded"></div>
                <div className="bg-white rounded"></div>
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Operations & Admin Support
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed">
              Executive assistants, coordinators, schedulers, and documentation support that keeps your operations running smoothly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Streamline Your Operations</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our operations and administrative support teams are designed to integrate seamlessly into your workflow, handling the day-to-day tasks that keep your business moving forward. We provide connection-based teams in the Philippines and Mexico who understand your business culture and work as an extension of your core staff.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Unlike transactional outsourcing vendors, our teams build long-term relationships with your organization. They learn your processes, understand your priorities, and adapt to your working style—creating continuity and efficiency that traditional outsourcing can't match.
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Executive Support</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Dedicated executive assistants who manage calendars, coordinate meetings, handle communications, and ensure your leadership team stays focused on strategic priorities.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Coordination & Scheduling</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Expert coordinators who manage complex schedules, coordinate between teams, handle logistics, and ensure smooth operations across departments.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Documentation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Professional documentation support for reports, presentations, process documentation, and maintaining organized records that support your business operations.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Administrative Tasks</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Comprehensive administrative support including data entry, file management, research, vendor coordination, and other essential tasks that keep your business running.
                  </p>
                </div>
              </div>

              {/* Benefits Section */}
              <div className="bg-[#2c84c4] rounded-lg p-8 sm:p-10 text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Choose Our Operations Support?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Long-Term Integration</h3>
                      <p className="text-white/90">Our teams become embedded in your operations, learning your systems and processes for lasting efficiency.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Cultural Alignment</h3>
                      <p className="text-white/90">We match team members who align with your company culture and communication style.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Scalable Capacity</h3>
                      <p className="text-white/90">Scale your administrative support up or down based on your needs without the overhead of full-time hires.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Quality Assurance</h3>
                      <p className="text-white/90">Rigorous quality control ensures consistent, high-quality output that meets your standards.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-[#2c84c4] mt-1">✓</span>
                    <span className="text-gray-600">Executive Support</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2c84c4] mt-1">✓</span>
                    <span className="text-gray-600">Coordination & Scheduling</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2c84c4] mt-1">✓</span>
                    <span className="text-gray-600">Documentation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#2c84c4] mt-1">✓</span>
                    <span className="text-gray-600">Administrative Tasks</span>
                  </li>
                </ul>
                <Link href="/contact" className="block w-full px-6 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-center">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Streamline Your Operations?</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">
            Let's discuss how our operations and administrative support can help your business run more efficiently.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-sm sm:text-base">
              Schedule a Strategy Call
            </Link>
            <Link href="/#services" className="px-8 py-3 bg-white border-2 border-[#2c84c4] text-[#2c84c4] rounded-md font-semibold hover:bg-[#2c84c4] hover:text-white transition-colors text-sm sm:text-base">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
