"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function ContactPage() {
    useEffect(() => {
        // Handle smooth scrolling to anchor on page load
        if (window.location.hash) {
            const hash = window.location.hash.substring(1);
            const element = document.getElementById(hash);
            if (element) {
                setTimeout(() => {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    }, []);

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <Header />
            <div className="h-20 sm:h-24 md:h-28"></div>

            {/* Contact Hero Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
                            Let's Build Your Connection-Based Team
                        </h1>
                        <p className="text-lg sm:text-xl text-white/95 mb-2">
                            Ready to move beyond transactional outsourcing?
                        </p>
                        <p className="text-base sm:text-lg text-white/90 leading-relaxed">
                            Schedule a strategy call to discover how we can build a long-term, transcontinental connection that scales your business with teams that feel like your own.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Content Section */}
            <section id="contact-section" className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 w-full">
                        {/* Left Column - Contact Info */}
                        <div className="lg:col-span-1 space-y-8 min-w-0">
                            <div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                                    Get in Touch
                                </h2>
                                <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6">
                                    We're here to help you build connection-based remote teams that transform how you scale.
                                </p>
                            </div>

                            {/* Contact Methods */}
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[#2c84c4] rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">Email Us</h3>
                                        <a href="mailto:sales@smartsourcingusa.com" className="text-[#2c84c4] hover:text-[#2371a8] transition-colors break-words">
                                            sales@smartsourcingusa.com
                                        </a>
                                    </div>
                                </div>

                                {/* <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[#2c84c4] rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">Call Us</h3>
                                        <a href="tel:+1234567890" className="text-[#2c84c4] hover:text-[#2371a8] transition-colors break-words">
                                            +1 (234) 567-8900
                                        </a>
                                    </div>
                                </div> */}

                                {/* <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-[#2c84c4] rounded-lg flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">Locations</h3>
                                        <p className="text-gray-600 text-sm break-words">
                                            Philippines • Mexico • USA
                                        </p>
                                    </div>
                                </div> */}
                            </div>

                            {/* Why Schedule a Call */}
                            <div className="bg-white rounded-lg p-6 border border-gray-200">
                                <h3 className="font-bold text-gray-900 mb-3">Why Schedule a Call?</h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#2c84c4] mt-1 flex-shrink-0">✓</span>
                                        <span className="break-words">Discover how connection-based teams differ from traditional outsourcing</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#2c84c4] mt-1 flex-shrink-0">✓</span>
                                        <span className="break-words">Learn about our proven process for building remote teams</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#2c84c4] mt-1 flex-shrink-0">✓</span>
                                        <span className="break-words">Get a customized strategy for your business needs</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-[#2c84c4] mt-1 flex-shrink-0">✓</span>
                                        <span className="break-words">See real examples of successful partnerships</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Right Column - Calendly Embed */}
                        <div className="lg:col-span-2 min-w-0">
                            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 md:p-8 border border-gray-200 w-full overflow-hidden">
                                <div className="mb-6">
                                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                                        Schedule Your Strategy Call
                                    </h2>
                                    <p className="text-base sm:text-lg text-gray-600">
                                        Choose a time that works for you. We'll discuss your needs and show you how connection-based teams can transform your business.
                                    </p>
                                </div>

                                {/* Calendly Embed */}
                                <div className="w-full overflow-hidden rounded-lg" style={{ minHeight: '600px', height: '700px' }}>
                                    <iframe
                                        src="https://calendly.com/besmart-tucker-construction-group/30min"
                                        width="100%"
                                        height="100%"
                                        frameBorder="0"
                                        title="Schedule a meeting"
                                        className="w-full h-full max-w-full"
                                        style={{ minHeight: '600px' }}
                                        loading="lazy"
                                    ></iframe>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Additional CTA Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
                        Not Ready to Schedule? Let's Start a Conversation
                    </h2>
                    <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                        Have questions? Want to learn more? Reach out to us directly and we'll get back to you within 24 hours.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact#contact-section"
                            className="px-6 sm:px-8 py-3 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-sm sm:text-base inline-block"
                        >
                            Send Us an Email
                        </Link>
                        <Link
                            href="/#about"
                            className="px-6 sm:px-8 py-3 bg-white border-2 border-[#2c84c4] text-[#2c84c4] rounded-md font-semibold hover:bg-[#2c84c4] hover:text-white transition-colors text-sm sm:text-base inline-block"
                        >
                            Learn More About Us
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
