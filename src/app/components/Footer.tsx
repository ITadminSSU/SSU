"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 sm:gap-12 mb-12">
            <div className="md:col-span-2">
              <h3 className="text-white font-bold text-lg mb-4">Smartsourcing USA</h3>
              <p className="text-sm leading-relaxed mb-3 max-w-md">
                Connection-based talent partner for U.S. companies. Offices in Philippines and Mexico.
              </p>
              <p className="text-sm text-gray-400 italic mb-6">Powered by people, defined by connection.</p>
              <div className="flex gap-4">
                {/* Social media icons */}
                <a
                  href="https://www.linkedin.com/company/smart-sourcing-usa/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <Image
                    src="/linkedin.png"
                    alt="LinkedIn"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <Image
                    src="/facebook.png"
                    alt="Facebook"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <Image
                    src="/youtube.png"
                    alt="YouTube"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <Image
                    src="/tiktok.png"
                    alt="TikTok"
                    width={32}
                    height={32}
                    className="w-full h-full object-contain"
                  />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about-us" className="hover:text-white transition-colors">Who We Are</Link></li>
                <li><Link href="/#services" className="hover:text-white transition-colors">Services</Link></li>
                <li><Link href="/#process" className="hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/services/operations-admin" className="hover:text-white transition-colors">Operations & Admin</Link></li>
                <li><Link href="/services/customer-support" className="hover:text-white transition-colors">Customer Support</Link></li>
                <li><Link href="/services/back-office-finance" className="hover:text-white transition-colors">Back-Office & Finance</Link></li>
                <li><Link href="/services/construction-field" className="hover:text-white transition-colors">Construction & Field</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4 text-sm">Learn More</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="hover:text-white transition-colors">Connection vs. Outsourcing Guide</Link></li>
                <li><Link href="/case-studies" className="hover:text-white transition-colors">Case Studies</Link></li>
                <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-xs">
            © 2026 Smartsourcing USA. All rights reserved.
          </div>
        </div>
      </footer>
  );
}
