"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -100px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in-view");
        }
      });
    }, observerOptions);

    sectionRefs.current.forEach((section) => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sectionRefs.current.forEach((section) => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Welcome Hero Section */}
      <section className="py-16 sm:py-20 md:py-24 bg-[#2c84c4] bg-gradient-to-br from-[#2c84c4] via-[#2371a8] to-[#1a5d8a] relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-6xl mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight tracking-tight text-white">
              Build Remote Teams That Feel Like <span className="text-white">Your Own</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white mb-4 sm:mb-6 font-light max-w-3xl mx-auto">
              Connection-based staffing solutions for construction, architecture, and professional services. Access top talent in the Philippines and Mexico without the overhead of traditional outsourcing.
            </p>
            <p className="text-sm sm:text-base md:text-lg text-white/90 mb-8 sm:mb-10 italic max-w-2xl mx-auto">
              "Where connection leads, performance follows"
            </p>
            <Link
              href="/roi"
              className="inline-block px-8 py-2.5 sm:py-3 sm:px-10 text-base sm:text-lg bg-white text-[#2c84c4] rounded-lg font-bold hover:bg-gray-50 transition-all duration-200 shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5"
            >
              Discover Why We're Different
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Section - Grid Layout */}
      {/* <section
        ref={(el) => { sectionRefs.current[0] = el; }}
        className="scroll-section relative overflow-hidden pt-8 sm:pt-12 md:pt-16 pb-12 sm:pb-16 md:pb-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">
            Left Column - Text
            <div className="space-y-4 sm:space-y-6 pt-2 sm:pt-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-gray-900">
                Connection-Based
                <br />
                <span className="text-[#2c84c4]">Remote Teams</span>
                <br />
                <span className="text-2xl sm:text-3xl md:text-4xl text-gray-900 font-bold">Not Transactional Outsourcing</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
                Smartsourcing USA builds long-term, transcontinental connections between U.S. companies and high-performing teams in the Philippines and Mexico—so you scale with people who feel like your own team, not a vendor.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link href="/contact" className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors w-full sm:w-auto text-center">
                  Book a Connection Strategy Call
                </Link>
                <button className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-white border border-gray-300 text-gray-700 rounded-md font-semibold hover:border-[#2c84c4] hover:text-[#2c84c4] transition-colors w-full sm:w-auto">
                  See How Our Model Works
                </button>
              </div>
            </div>

            Right Column - 2x2 Grid Blocks
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
              Top Left Block - Stats (Blue Background)
              <div className="bg-[#2c84c4] rounded-lg p-4 sm:p-6 md:p-8 text-white flex flex-col justify-between min-h-[160px] sm:min-h-[180px] md:min-h-[200px]">
                <div className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 sm:mb-3">3.2x</div>
                <div className="text-xs sm:text-sm md:text-base text-white/95 leading-snug">
                  Average Revenue Growth per Successful Client
                </div>
              </div>

              Top Right Block - Geometric Pattern
              <div className="bg-gray-50 rounded-lg p-3 sm:p-4 flex items-center justify-center min-h-[160px] sm:min-h-[180px] md:min-h-[200px]">
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2 w-full max-w-[140px] sm:max-w-[180px]">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded-sm ${(i < 4) || (i % 4 === 0)
                        ? 'bg-[#2c84c4]'
                        : 'bg-[#2c84c4]/20'
                        }`}
                    ></div>
                  ))}
                </div>
              </div>

              Bottom Left Block - Quote
              <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 flex flex-col justify-between min-h-[180px]">
                <p className="text-sm text-gray-700 italic leading-relaxed mb-4">
                  "Your team feels like an extension of our own—performance shows it."
                </p>
                <div className="mt-auto">
                  <div className="w-10 h-10 bg-[#2c84c4] rounded-full mb-2"></div>
                  <div className="text-xs text-gray-500">Client Testimonial</div>
                </div>
              </div>

              Bottom Right Block - Locations
              <div className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 md:p-8 flex flex-col justify-between min-h-[160px] sm:min-h-[180px] md:min-h-[200px]">
                <div className="text-xs sm:text-sm font-bold text-gray-900 mb-3 sm:mb-4">Philippines + Mexico + USA</div>
                <div className="space-y-2 sm:space-y-3 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#2c84c4] rounded-full"></div>
                    <div className="text-xs text-gray-600">Connected Teams</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#fc5856] rounded-full"></div>
                    <div className="text-xs text-gray-600">Global Partnership</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}



      {/* Trust Bar - commented out for now and will use ut in the future */}
      {/* <section
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="scroll-section py-10 bg-gray-50 border-y border-gray-100"
      >
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-gray-500 text-xs uppercase tracking-wider mb-4">TRUSTED BY BUILDERS, OPERATORS, AND PROFESSIONAL TEAMS ACROSS THE U.S.</p>
          <p className="text-center text-gray-600 text-lg font-medium mb-8">When connection leads, performance follows.</p>
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-10">
            {["logo1.png", "logo2.jpg", "logo3.png", "logo4.webp"].map((logoName, i) => (
              <div
                key={i}
                className="logo-container"
              >
                <Image
                  src={`/`}
                  alt={`Partner logo ${i + 1}`}
                  width={160}
                  height={0}
                  className="logo-image"
                />
                <div className="div">{`Partner logo ${i + 1}`}</div>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* Why Choose Section */}
      <section
        id="why-choose"
        ref={(el) => { sectionRefs.current[1] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-gray-50 rounded-lg p-6 sm:p-8 md:p-10 mb-10 sm:mb-12 md:mb-16 text-center border-2 border-[#2c84c4]">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-[#2c84c4]">
              Connection Over Transaction
            </h3>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
              We don't just outsource—we build integrated teams that become extensions of your company, not vendors on the side.
            </p>
          </div>

          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">Why Choose SmartSourcing USA?</h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              We've redefined remote staffing for construction and professional services by putting relationships first.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Connection-Based Approach</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Traditional outsourcing is transactional. We build long-term partnerships where your remote team integrates seamlessly into your culture, workflows, and goals. They feel like your people because we invest in making that connection real.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">On-the-Ground Presence</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                With offices in the Philippines and Mexico, we provide hands-on support, cultural alignment, and local expertise. You get the benefits of global talent with the reliability of boots-on-the-ground management.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Construction Industry Expertise</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We specialize in construction staffing—from estimators and project coordinators to architects and administrative support. We understand asphalt contractors, general contractors, cladding specialists, and the unique demands of your industry.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Cost Efficiency Without Compromise</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Reduce operational costs by 40-60% compared to U.S. hiring while maintaining quality. No overhead for office space, equipment, or benefits—we handle all infrastructure so you can focus on growth.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Scalability & Flexibility</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Scale your workforce up or down based on project demands without long-term commitments. Whether you need one estimator or an entire project team, we adapt to your cycles and workload fluctuations.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Pre-Vetted, Educated Workforce</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Access a diverse pool of highly educated professionals. The Philippines and Mexico offer strong technical education systems, producing talent in engineering, architecture, project management, and business operations at competitive rates.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Cultural Fit & Retention</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We don't just match skills—we match values. Our upfront investment in understanding your culture leads to better team integration, higher retention rates, and fewer headaches from vendor churn.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Faster Onboarding & Training</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We handle recruitment, training, and integration. Your new team members arrive ready to contribute, embedded in your tools, processes, and communication rhythms from day one.
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-4 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] hover:shadow-lg transition-all">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2c84c4] rounded-lg mb-4 sm:mb-6 flex items-center justify-center">
                <div className="grid grid-cols-2 gap-1 w-5 h-5 sm:w-6 sm:h-6">
                  <div className="bg-white rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white/50 rounded"></div>
                  <div className="bg-white rounded"></div>
                </div>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Risk Mitigation & Compliance</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We manage all employment compliance, HR administration, and regulatory requirements in-country. You avoid the complexity of international employment law while maintaining full operational control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section
        ref={(el) => { sectionRefs.current[2] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-lg p-8 sm:p-10 md:p-12">
            <div className="text-center mb-8 sm:mb-10">
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Head-to-Head Process Comparison</h3>
              <p className="text-lg text-gray-600">See exactly where traditional outsourcing fails and SmartSourcing USA delivers</p>
            </div>

            <div className="overflow-x-auto w-full" style={{ WebkitOverflowScrolling: 'touch' }}>
              <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ minWidth: '700px' }}>
                <div className="grid grid-cols-3 border-b border-gray-200 bg-[#2c84c4]">
                  <div className="p-4 sm:p-6 text-center font-bold text-white text-sm sm:text-base border-r border-white/20 whitespace-nowrap" style={{ minWidth: '220px' }}>Feature</div>
                  <div className="p-4 sm:p-6 text-center font-bold text-white text-sm sm:text-base border-r border-white/20 whitespace-nowrap" style={{ minWidth: '200px' }}>SmartSourcing USA</div>
                  <div className="p-4 sm:p-6 text-center font-bold text-white text-sm sm:text-base whitespace-nowrap" style={{ minWidth: '220px' }}>Traditional Outsourcing</div>
                </div>
                <div className="grid grid-cols-3 border-b border-gray-200">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>Culture Integration</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Deep upfront investment</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> Minimal alignment</div>
                </div>
                <div className="grid grid-cols-3 border-b border-gray-200">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>Team Retention</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Long-term partnerships</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> High turnover</div>
                </div>
                <div className="grid grid-cols-3 border-b border-gray-200">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>On-Ground Support</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Local offices in PH & MX</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> Remote management only</div>
                </div>
                <div className="grid grid-cols-3 border-b border-gray-200">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>Industry Specialization</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Construction expertise</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> Generic services</div>
                </div>
                <div className="grid grid-cols-3 border-b border-gray-200">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>Workflow Customization</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Tailored to your processes</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> One-size-fits-all</div>
                </div>
                <div className="grid grid-cols-3">
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 border-r border-gray-200 whitespace-nowrap" style={{ minWidth: '220px' }}>Feels Like Your Team</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center whitespace-nowrap" style={{ minWidth: '200px' }}><span className="text-green-600 font-bold text-xl">✓</span> Integrated extension</div>
                  <div className="p-4 sm:p-6 text-sm sm:text-base text-gray-700 text-center whitespace-nowrap" style={{ minWidth: '220px' }}><span className="text-red-600 font-bold text-xl">✗</span> External vendor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section
        ref={(el) => { sectionRefs.current[3] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-gray-50"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-lg p-8 sm:p-10 md:p-12 text-center border border-gray-200">
            <p className="text-lg sm:text-xl md:text-2xl text-[#2c84c4] italic mb-6 sm:mb-8 leading-relaxed">
              "We tried traditional outsourcing and kept churning through vendors. SmartSourcing USA built us a connected team in the Philippines that feels like our own people—and performance shows it."
            </p>
            <p className="text-sm sm:text-base text-[#2c84c4]">— Construction Industry Client</p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section
        id="process"
        ref={(el) => { sectionRefs.current[8] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight px-2">
              How We Build Your Team
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#2c84c4] rounded-lg mx-auto mb-4 sm:mb-6 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                1
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Discovery & Mapping</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We map your workflows, culture, and goals to identify where remote teams create the most leverage for your business.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#2c84c4] rounded-lg mx-auto mb-4 sm:mb-6 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                2
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Design & Build</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We design roles, hiring profiles, and work cadences—then recruit and build your team in the Philippines or Mexico.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center sm:col-span-2 lg:col-span-1">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#2c84c4] rounded-lg mx-auto mb-4 sm:mb-6 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                3
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">Integration & Optimization</h3>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We embed your team into your tools and rhythms, then provide ongoing support and optimization to ensure sustained performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Us / Transcontinental Partner Section */}
      {/* <section
        id="about"
        ref={(el) => { sectionRefs.current[4] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-3 sm:mb-4">ABOUT US</div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
                Smartsourcing USA: Your <span className="text-[#2c84c4]">Transcontinental Talent Partner</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 font-medium mb-4 sm:mb-6">We don't just outsource—we connect, integrate, and grow.</p>
              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10">
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  Smartsourcing USA is a connection based talent partner focused on building strong transcontinental relationships between U.S. companies and high performing teams in the Philippines and Mexico. With a diverse, educated workforce and on the ground offices in both regions, we help businesses scale with integrated remote teams—not transactional outsourcing vendors.
                </p>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  Our clients rely on us to build cross border teams in construction estimating, asphalt service, exterior cladding, masonry, operations, architecture, administration, customer support, and professional back office roles—teams that improve resilience, expand capacity, and preserve quality as they grow.
                </p>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  If you're ready to move beyond outsourcing and toward a connection driven model for global talent, Smartsourcing USA is your trusted partner in the Philippines and Mexico.
                </p>
              </div>

              Stats
              <div className="grid grid-cols-2 gap-6 sm:gap-8">
                <div>
                  <div className="text-4xl sm:text-5xl font-bold text-[#2c84c4] mb-2">15+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Years of Experience</div>
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-bold text-[#2c84c4] mb-2">5000+</div>
                  <div className="text-xs sm:text-sm text-gray-600">Satisfied Clients</div>
                </div>
              </div>
            </div>

            Right Side - Visual with L-shaped element
            <div className="relative">
              <Image
                src="/corporate-team-workers-it-company.jpg"
                alt="Corporate team workers"
                width={600}
                height={400}
                className="rounded-lg object-cover h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full"
              />

              L-shaped geometric element
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 md:-bottom-8 md:-left-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32">
                <div className="w-full h-full relative">
                  <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-lg"></div>
                  <div className="absolute bottom-0 left-0 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-[#2371a8] rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      {/* Products/Services Section */}
      <section
        id="services"
        ref={(el) => { sectionRefs.current[5] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="mb-10 sm:mb-12 md:mb-16">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-3 sm:mb-4">OUR PRODUCTS</div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-3 sm:mb-4">
              Specialized Services for Construction
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 font-medium mb-2">Remote teams designed for the unique demands of your industry</p>
          </div>

          {/* Services Grid - 6 Items */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Construction Estimating */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Construction Estimating</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Takeoff support, bid preparation, cost analysis, and vendor coordination for asphalt, masonry, cladding, and general contracting.
              </p>
            </div>

            {/* Project Coordination */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Project Coordination</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Documentation management, scheduling support, submittal tracking, and RFI coordination to keep projects on track.
              </p>
            </div>

            {/* Architecture & Drafting */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Architecture & Drafting</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                CAD drafting, design support, plan review, and technical documentation for architectural and engineering firms.
              </p>
            </div>

            {/* Administrative Support */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Administrative Support</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Executive assistants, coordinators, schedulers, and documentation teams that keep operations running smoothly.
              </p>
            </div>

            {/* Customer Service */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Customer Service</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Phone, chat, and email support teams trained to mirror your brand voice and deliver exceptional service.
              </p>
            </div>

            {/* Back Office Operations */}
            <div className="bg-white rounded-lg p-6 sm:p-8 border-l-3 border-[#2c84c4] border border-gray-200 hover:border-[#2c84c4] transition-all">
              <h4 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Back Office Operations</h4>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Billing, accounts payable, reporting, and financial workflow management for construction firms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section
        ref={(el) => { sectionRefs.current[6] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-3 sm:mb-4">
              The SmartSourcing USA Advantage
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">Real results for construction businesses like yours</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-gray-50 rounded-lg p-6 sm:p-8 text-center border border-gray-200 min-w-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2 sm:mb-3 whitespace-nowrap">40-60%</div>
              <div className="text-sm sm:text-base text-gray-600">Cost Reduction</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 sm:p-8 text-center border border-gray-200 min-w-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2 sm:mb-3">2</div>
              <div className="text-sm sm:text-base text-gray-600">Global Office Locations</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 sm:p-8 text-center border border-gray-200 min-w-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2 sm:mb-3">10+</div>
              <div className="text-sm sm:text-base text-gray-600">Years Experience</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-6 sm:p-8 text-center border border-gray-200 min-w-0">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2 sm:mb-3">100+</div>
              <div className="text-sm sm:text-base text-gray-600">Successful Placements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Work With Us Section */}
      {/* <section
        ref={(el) => { sectionRefs.current[7] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-16 items-center">
            Left - Content
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-3 sm:mb-4">WORK WITH US</div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Driving Your Success Through Innovation and Expertise
              </h2>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 sm:mb-8">
                Partner with us to unlock technological advancements and build connection-based teams that transform how you scale.
              </p>

              Testimonial
              <div className="border-l-4 border-[#2c84c4] pl-4 sm:pl-6 mb-6 sm:mb-8">
                <p className="text-sm sm:text-base text-gray-700 italic mb-3 sm:mb-4">
                  "They invested time understanding our culture and workflows before building the team. That upfront work paid off in better execution and retention."
                </p>
                <div className="text-xs sm:text-sm font-semibold text-gray-900">Michael Chen, Owner, Professional Services</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link href="/about-us">
                  <button className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors w-full sm:w-auto">
                    About Us
                  </button>
                </Link>
                <Link href="/our-team">
                  <button className="px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-base text-gray-700 font-semibold hover:text-[#2c84c4] transition-colors w-full sm:w-auto">
                    Meet Our Team
                  </button>
                </Link>
              </div>
            </div>

            Right - Image with L-shaped geometric element
            <div className="relative">
              <Image
                src="/portrait-business-people-worker-team-outside.jpg"
                alt="Business people worker team"
                width={600}
                height={400}
                className="rounded-lg object-cover h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] w-full"
              />

              L-shaped geometric element
              <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 md:-bottom-8 md:-left-8 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32">
                <div className="w-full h-full relative">
                  <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-lg"></div>
                  <div className="absolute bottom-0 left-0 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-[#2371a8] rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div> 
    </section> */}

      {/* Testimonials Section - Horizontal Scrollable */}
      {/* <section
        ref={(el) => { sectionRefs.current[6] = el; }}
        className="scroll-section py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <div className="text-xs uppercase tracking-wider text-gray-500 mb-4">TESTIMONIALS</div>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Client Success Stories: What Our Partners Say
              </h2>
              <p className="text-gray-600">
                Discover the impact Smartsourcing USA has made for businesses like yours.
              </p>
            </div>
          </div>


          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-[#2c84c4] rounded-lg p-8 text-white">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-white/20 rounded-full flex-shrink-0">
                  <Image
                    src="/face1.jpg"
                    alt="Business people worker team"
                    width={600}
                    height={400}
                    className="rounded-full object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg mb-1">Sarah Johnson</div>
                  <div className="text-sm text-white/80">VP Operations, U.S. Construction Firm</div>
                </div>
              </div>
              <p className="text-white/95 leading-relaxed text-lg">
                "We tried traditional outsourcing and kept churning through vendors. Smartsourcing USA built us a connected team in the Philippines that feels like our own people—and performance shows it."
              </p>
            </div>


            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-14 h-14 bg-gray-200 rounded-full flex-shrink-0">
                  <Image
                    src="/face3.jpg"
                    alt="Person 2"
                    width={600}
                    height={400}
                    className="rounded-full object-cover w-full h-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900 text-lg mb-1">Michael Chen</div>
                  <div className="text-sm text-gray-500">Owner, Professional Services</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed text-lg">
                "Unlike typical BPO vendors, they invested time understanding our culture and workflows before building the team. That upfront work paid off in better execution and retention."
              </p>
            </div>
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      <section
        id="contact"
        ref={(el) => { sectionRefs.current[9] = el; }}
        className="scroll-section py-12 sm:py-16 md:py-20 bg-[#2c84c4] text-white"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
            Ready to Build Your Connected Team?
          </h2>
          {/* <p className="text-lg sm:text-xl text-white font-medium mb-3 sm:mb-4">Less outsourcing. More connection. Better results.</p> */}
          <p className="text-base sm:text-lg text-white/90 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto">
            Let's design a connection-based remote team that feels like an extension of your core staff—not a vendor on the side.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
            <Link href="/contact" className="px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-[#2c84c4] rounded-md font-semibold hover:bg-gray-100 transition-colors text-sm sm:text-base w-full sm:w-auto">
              Schedule a Discovery Call
            </Link>
            {/* <button className="px-6 sm:px-8 py-2.5 sm:py-3 bg-transparent border-2 border-white text-white rounded-md font-semibold hover:bg-white/10 transition-colors text-sm sm:text-base w-full sm:w-auto">
              Download Our Model Overview (PDF)
            </button> */}
          </div>
        </div>
      </section>

      <Footer />
    </div >
  );
}
