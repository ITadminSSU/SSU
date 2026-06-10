"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = useTranslations("nav");

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-sm bg-white/95"
      style={{ position: "fixed", top: 0, left: 0, right: 0, width: "100%" }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src="/horizontal-logo.png"
            alt="Smartsourcing USA"
            width={240}
            height={120}
            className="h-12 sm:h-14 md:h-16 w-auto"
            priority
          />
        </Link>
        <div className="hidden sm:flex items-center gap-2 md:gap-3 lg:gap-4">
          <Link
            href="/about-us"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("about")}
          </Link>
          <Link
            href="/#services"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("services")}
          </Link>
          <Link
            href="/how-it-works"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("howItWorks")}
          </Link>
          <Link
            href="/case-studies"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("caseStudies")}
          </Link>
          <Link
            href="/our-team"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("team")}
          </Link>
          <Link
            href="/careers"
            className="text-xs sm:text-sm text-gray-800 hover:text-[#2c84c4] transition-colors font-semibold tracking-wide whitespace-nowrap"
          >
            {t("careers")}
          </Link>
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 text-xs sm:text-sm bg-[#2c84c4] text-white rounded-lg hover:bg-[#2371a8] transition-all duration-200 font-semibold shadow-md hover:shadow-lg whitespace-nowrap"
          >
            {t("contact")}
          </Link>
        </div>

        <div className="sm:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            className="p-2.5 text-gray-800 hover:text-[#2c84c4] transition-colors rounded-lg hover:bg-gray-50"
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
        </div>
      </nav>

      <div
        className={`sm:hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="px-4 pb-4 space-y-3 bg-white border-t border-gray-100">
          <Link
            href="/about-us"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("about")}
          </Link>
          <Link
            href="/#services"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("services")}
          </Link>
          <Link
            href="/how-it-works"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("howItWorks")}
          </Link>
          <Link
            href="/case-studies"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("caseStudies")}
          </Link>
          <Link
            href="/our-team"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("team")}
          </Link>
          <Link
            href="/careers"
            className="block py-2 text-base text-gray-700 hover:text-[#2c84c4] transition-colors font-medium"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("careers")}
          </Link>
          <Link
            href="/contact"
            className="block py-3 px-5 text-base bg-[#2c84c4] text-white rounded-md hover:bg-[#2371a8] transition-colors font-medium text-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
