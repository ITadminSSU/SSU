"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm bg-white/95" style={{ position: 'fixed', top: 0, left: 0, right: 0, width: '100%' }}>
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/horizontal-logo.png"
                        alt="Smartsourcing USA"
                        width={200}
                        height={60}
                        className="h-14 sm:h-16 md:h-20 w-auto"
                        priority
                    />
                </Link>
                <div className="hidden sm:flex items-center gap-3 md:gap-4 lg:gap-5">
                    <Link href="/about-us" className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap">
                        Who We Are
                    </Link>
                    <Link href="/#services" className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap">
                        What We Do
                    </Link>
                    <Link href="/how-it-works" className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap">
                        How It Works
                    </Link>
                    <Link href="/case-studies" className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap">
                        Asphalt Case Studies
                    </Link>
                    <Link href="/our-team" className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap">
                        Our Team
                    </Link>
                    <Link href="/contact" className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-[#2c84c4] text-white rounded-lg hover:bg-[#2371a8] transition-all duration-200 font-semibold shadow-md hover:shadow-lg whitespace-nowrap">
                        Contact
                    </Link>
                </div>

                {/* Mobile menu button */}
                <button
                    className="sm:hidden p-2.5 text-gray-800 hover:text-[#2c84c4] transition-colors rounded-lg hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        {mobileMenuOpen ? (
                            <path d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </nav>

            {/* Mobile menu */}
            <div
                className={`sm:hidden transition-all duration-300 ease-in-out ${mobileMenuOpen
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0 overflow-hidden"
                    }`}
            >
                <div className="px-4 pb-4 space-y-3 bg-white border-t border-gray-100">
                    <Link
                        href="/about-us"
                        className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Who We Are
                    </Link>
                    <Link
                        href="/#services"
                        className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        What We Do
                    </Link>
                    <Link
                        href="/how-it-works"
                        className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        How It Works
                    </Link>
                    <Link
                        href="/case-studies"
                        className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Asphalt Case Studies
                    </Link>
                    <Link
                        href="/our-team"
                        className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Our Team
                    </Link>
                    <Link
                        href="/contact"
                        className="block py-3 px-5 text-base bg-[#2c84c4] text-white rounded-md hover:bg-[#2371a8] transition-colors font-medium text-center"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        Contact
                    </Link>
                </div>
            </div>
        </header>
    );
}
