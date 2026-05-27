"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        <div className="prose prose-blue max-w-none text-gray-600">
          <p className="mb-4">Last Updated: October 2025</p>
          <p className="mb-4">
            Please read these Terms of Service ("Terms") carefully before using the Smartsourcing USA website and services.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Acceptance of Terms</h2>
          <p className="mb-4">
            By accessing or using our website, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access the service.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Use of Services</h2>
          <p className="mb-4">
            Our services are provided "as is" and "as available" for your professional use. You agree not to use our services for any illegal or unauthorized purpose.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Intellectual Property</h2>
          <p className="mb-4">
            The content, features, and functionality of this website are and will remain the exclusive property of Smartsourcing USA and its licensors.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">4. Limitation of Liability</h2>
          <p className="mb-4">
            In no event shall Smartsourcing USA, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
          </p>
          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">5. Governing Law</h2>
          <p className="mb-4">
            These Terms shall be governed and construed in accordance with the laws of the United States, without regard to its conflict of law provisions.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
