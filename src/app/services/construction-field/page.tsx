"use client";

import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function ConstructionFieldPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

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
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight">Construction & Field Support</h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed">Takeoff support, documentation, project coordination, and vendor follow-up for construction firms.</p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Support Your Construction Operations</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Construction firms face unique challenges: complex projects, tight deadlines, multiple vendors, and extensive documentation requirements. Our construction and field support teams are specifically designed to handle the specialized needs of construction companies.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  We provide connection-based teams in the Philippines and Mexico who understand construction workflows, terminology, and industry standards. They integrate seamlessly into your operations, handling critical support functions that free your field teams to focus on what they do best—building.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Project Coordination</h3>
                  <p className="text-gray-600 leading-relaxed">Comprehensive project coordination support including scheduling, resource allocation, progress tracking, and communication between field teams, office staff, and stakeholders.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Takeoff Support</h3>
                  <p className="text-gray-600 leading-relaxed">Accurate quantity takeoffs, material calculations, and cost estimation support. Teams trained in construction estimating software and industry-standard methodologies.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Vendor Management</h3>
                  <p className="text-gray-600 leading-relaxed">Efficient vendor communication, order tracking, delivery coordination, and relationship management to ensure materials and services arrive on time and on budget.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Field Documentation</h3>
                  <p className="text-gray-600 leading-relaxed">Comprehensive documentation support including daily reports, progress photos, change orders, safety documentation, and compliance records that keep projects organized and compliant.</p>
                </div>
              </div>

              <div className="bg-[#2c84c4] rounded-lg p-8 sm:p-10 text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Construction Firms Choose Us</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Industry Expertise</h3>
                      <p className="text-white/90">Teams trained in construction terminology, workflows, and industry-specific software and processes.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Software Proficiency</h3>
                      <p className="text-white/90">Expertise in construction management software, estimating tools, and project management platforms.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Scalable Teams</h3>
                      <p className="text-white/90">Scale your support capacity based on project load and seasonal demands without the overhead of seasonal hiring.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Quality & Accuracy</h3>
                      <p className="text-white/90">Rigorous quality control ensures accurate takeoffs, documentation, and coordination that construction projects demand.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Project Coordination</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Takeoff Support</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Vendor Management</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Field Documentation</span></li>
                </ul>
                <Link href="/contact" className="block w-full px-6 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-center">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Enhance Your Construction Operations?</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">Let's discuss how our construction and field support can help your projects run more efficiently.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-sm sm:text-base">Schedule a Strategy Call</Link>
            <Link href="/#services" className="px-8 py-3 bg-white border-2 border-[#2c84c4] text-[#2c84c4] rounded-md font-semibold hover:bg-[#2c84c4] hover:text-white transition-colors text-sm sm:text-base">View All Services</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
