"use client";

import Link from "next/link";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function BackOfficeFinancePage() {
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
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight">Back-Office & Finance Support</h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed">Billing, accounts payable, documentation, and reporting teams handling critical financial workflows.</p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-8 sm:gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Streamline Your Financial Operations</h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Financial operations require precision, attention to detail, and trust. Our back-office and finance support teams are built to handle your most critical financial workflows with the accuracy and reliability your business demands.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  We provide connection-based teams in the Philippines and Mexico who become deeply integrated into your financial processes. They understand your systems, your workflows, and your standards—ensuring consistent, accurate financial operations that support your business growth.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Financial Processing</h3>
                  <p className="text-gray-600 leading-relaxed">Accurate and timely processing of invoices, payments, receipts, and financial transactions. Teams trained in your accounting systems and procedures.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Reporting & Analytics</h3>
                  <p className="text-gray-600 leading-relaxed">Comprehensive financial reporting, data analysis, and insights that help you make informed business decisions. Regular reporting tailored to your needs.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Document Management</h3>
                  <p className="text-gray-600 leading-relaxed">Organized management of financial documents, records, and files. Secure storage and easy retrieval systems that maintain compliance and accessibility.</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Accounts Payable</h3>
                  <p className="text-gray-600 leading-relaxed">Efficient management of vendor payments, invoice processing, payment scheduling, and vendor relationship management to keep your cash flow optimized.</p>
                </div>
              </div>

              <div className="bg-[#2c84c4] rounded-lg p-8 sm:p-10 text-white">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">Why Trust Us With Your Financial Operations?</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Accuracy & Compliance</h3>
                      <p className="text-white/90">Rigorous quality control and compliance measures ensure accuracy and adherence to financial regulations.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Security & Confidentiality</h3>
                      <p className="text-white/90">Robust security protocols and confidentiality agreements protect your sensitive financial information.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">System Integration</h3>
                      <p className="text-white/90">Teams trained on your specific accounting software and systems for seamless integration.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-2xl mt-1">✓</span>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Scalable Capacity</h3>
                      <p className="text-white/90">Scale your financial operations support based on volume without the overhead of additional full-time staff.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-200 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Features</h3>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Financial Processing</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Reporting & Analytics</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Document Management</span></li>
                  <li className="flex items-start gap-2"><span className="text-[#2c84c4] mt-1">✓</span><span className="text-gray-600">Accounts Payable</span></li>
                </ul>
                <Link href="/contact" className="block w-full px-6 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-center">Get Started</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">Ready to Optimize Your Financial Operations?</h2>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 leading-relaxed">Let's discuss how our back-office and finance support can streamline your financial workflows.</p>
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
