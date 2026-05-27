"use client";

import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function CustomerSupportPage() {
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
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight">Customer Support & CX</h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed">Phone, chat, and email support teams trained to mirror your brand voice and deliver exceptional service.</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Elevate Your Customer Experience</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our customer support teams are more than just call centers—they're brand ambassadors who understand your business, your customers, and your values. We build connection-based support teams in the Philippines and Mexico who become an integral part of your customer experience strategy.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Every team member undergoes comprehensive training on your products, services, and brand voice. They're not just following scripts—they're building relationships with your customers, solving problems, and creating positive experiences that drive loyalty and retention.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Multi-Channel Support</h3>
                  <p className="text-gray-600 leading-relaxed">Comprehensive support across phone, email, live chat, social media, and other channels your customers prefer. Seamless integration ensures consistent experience across all touchpoints.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Brand Alignment</h3>
                  <p className="text-gray-600 leading-relaxed">Teams trained to understand and embody your brand voice, values, and customer service philosophy. Every interaction reflects your brand identity.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Availability</h3>
                  <p className="text-gray-600 leading-relaxed">Round-the-clock support coverage that ensures your customers always have someone to help, regardless of time zone or day of the week.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
                  <p className="text-gray-600 leading-relaxed">Rigorous monitoring, training, and feedback systems ensure consistent quality and continuous improvement in every customer interaction.</p>
                </div>
              </div>

              <div className="bg-[#2c84c4] rounded-lg p-8 sm:p-10 text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Our Customer Support Stands Out</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Connection-Based Approach</h3>
                      <p className="text-white/90">Our teams build long-term relationships with your customers, not just transactional interactions.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Deep Product Knowledge</h3>
                      <p className="text-white/90">Comprehensive training ensures your support team understands your products and services inside and out.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Scalable Teams</h3>
                      <p className="text-white/90">Easily scale your support capacity up or down based on demand without the overhead of hiring and training.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Performance Metrics</h3>
                      <p className="text-white/90">Regular reporting on key metrics like response time, resolution rate, and customer satisfaction keeps you informed.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Multi-Channel Support</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Brand Alignment</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">24/7 Availability</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Quality Assurance</span></li>
                </ul>
                <Link href="/contact" className="block w-full px-6 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-center">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Elevate Your Customer Experience?</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">Let's discuss how our customer support teams can help you deliver exceptional service.</p>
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
