"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function HowItWorksPage() {
    const placementTrackerRef = useRef<HTMLDivElement>(null);
    const roadmapRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Placement data with start dates
        const placements = {
            asphalt: { startDate: '2023-07-15', label: 'Commercial Asphalt' }, // 30 months
            gc: { startDate: '2024-10-15', label: 'General Contracting' }, // 15 months
            arch: { startDate: '2024-10-15', label: 'Architectural Services' }, // 15 months
            cladding: { startDate: '2024-03-15', label: 'Cladding & Siding' }, // 22 months
            pm: { startDate: '2025-04-01', label: 'Project Management' }
        };

        function calculateMonths(startDateStr: string): number {
            const startDate = new Date(startDateStr);
            const currentDate = new Date('2026-01-30');

            const yearDiff = currentDate.getFullYear() - startDate.getFullYear();
            const monthDiff = currentDate.getMonth() - startDate.getMonth();

            return yearDiff * 12 + monthDiff;
        }

        function createTicks(containerId: string, months: number) {
            const container = document.getElementById(containerId);
            if (!container) return;

            container.innerHTML = '';

            for (let i = 0; i < months; i++) {
                const tick = document.createElement('div');
                tick.className = 'tick';
                tick.style.animationDelay = `${i * 0.05}s`;
                container.appendChild(tick);
            }
        }

        function animateProgress(progressId: string, months: number) {
            const maxMonths = 31;
            const percentage = Math.min((months / maxMonths) * 100, 100);

            setTimeout(() => {
                const progressElement = document.getElementById(progressId);
                if (progressElement) {
                    progressElement.style.width = `${percentage}%`;
                }
            }, 100);
        }

        function updatePlacementDisplay(key: string, data: { startDate: string; label: string }) {
            const months = calculateMonths(data.startDate);

            const durationElement = document.getElementById(`duration-${key}`);
            if (durationElement) {
                durationElement.textContent = `${months} months`;
            }

            createTicks(`ticks-${key}`, months);
            animateProgress(`progress-${key}`, months);
        }

        // Initialize on page load
        const initializePlacements = () => {
            Object.keys(placements).forEach(key => {
                updatePlacementDisplay(key, placements[key as keyof typeof placements]);
            });
        };

        // Trigger animations when section comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    Object.keys(placements).forEach(key => {
                        updatePlacementDisplay(key, placements[key as keyof typeof placements]);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        if (placementTrackerRef.current) {
            observer.observe(placementTrackerRef.current);
        }

        initializePlacements();

        return () => {
            observer.disconnect();
        };
    }, []);

    // Roadmap animation observer
    useEffect(() => {
        const roadmapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const animatedElements = entry.target.querySelectorAll('.animate-fade-in-up');
                    animatedElements.forEach((el, index) => {
                        setTimeout(() => {
                            el.classList.add('animate');
                        }, index * 150);
                    });
                    roadmapObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        if (roadmapRef.current) {
            roadmapObserver.observe(roadmapRef.current);
        }

        return () => {
            roadmapObserver.disconnect();
        };
    }, []);

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <div className="h-20 sm:h-24 md:h-28"></div>

            {/* Hero Section */}
            <section className="py-16 sm:py-20 md:py-24 bg-[#2c84c4] bg-gradient-to-br from-[#2c84c4] via-[#2371a8] to-[#1a5d8a] relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 leading-tight tracking-tight text-white">
                            How We Build <span className="text-white">World-Class</span> Remote Teams
                        </h1>
                        <p className="text-base sm:text-lg md:text-xl text-white mb-8 sm:mb-10 font-light max-w-3xl mx-auto">
                            Discover the rigorous 28-step hiring and integration process that separates SmartSourcing USA from transactional outsourcing vendors.
                        </p>
                    </div>
                </div>
            </section>

            {/* Comparison Banner */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
                        <div className="bg-red-50 rounded-lg p-6 sm:p-8 md:p-10 border-2 border-red-500 text-center">
                            <div className="text-4xl sm:text-5xl mb-4">📞</div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-red-600 mb-4">Traditional Outsourcing</h3>
                            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                <strong>The Cubicle Farm Model:</strong> Take your call, assign a warm body to a cubicle, send generic workers without vetting. Zero cultural fit, minimal screening, high turnover. You're just another seat to fill.
                            </p>
                        </div>
                        <div className="bg-[#2c84c4]/10 rounded-lg p-6 sm:p-8 md:p-10 border-2 border-[#2c84c4] text-center">
                            <div className="text-4xl sm:text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl sm:text-3xl font-bold text-[#2c84c4] mb-4">SmartSourcing USA</h3>
                            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                                <strong>The Connection Model:</strong> Deep skills assessment, Criteria testing, cultural alignment, pre-training through SmartSourcing University, and 12-month ongoing support. You get integrated team members, not vendors.
                            </p>
                        </div>
                    </div>

                    {/* Traditional Process */}
                    <div className="bg-red-50 rounded-lg p-6 sm:p-8 md:p-10 border-2 border-red-500 mb-12 sm:mb-16">
                        <h3 className="text-2xl sm:text-3xl font-bold text-red-600 mb-6 sm:mb-8 text-center">❌ What Traditional Outsourcing Looks Like</h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">1. Quick Phone Call</h5>
                                <p className="text-sm text-gray-600">Generic intake call, surface-level requirements gathering</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">2. Assign to Cubicle</h5>
                                <p className="text-sm text-gray-600">Whoever is available gets assigned—no cultural fit assessment</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">3. Minimal Screening</h5>
                                <p className="text-sm text-gray-600">Resume review only, no skills testing or competency validation</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">4. Start Work Immediately</h5>
                                <p className="text-sm text-gray-600">No training, no integration support, sink or swim approach</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">5. High Turnover</h5>
                                <p className="text-sm text-gray-600">When it doesn't work, replace with another warm body and repeat</p>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 border-l-3 border-red-500">
                                <h5 className="text-lg font-bold text-red-600 mb-2">6. No Accountability</h5>
                                <p className="text-sm text-gray-600">No follow-up, no performance tracking, you're on your own</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 28-Step Process */}
            <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 sm:mb-12 md:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">The SmartSourcing USA 28-Step Process</h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-2">
                            From pre-training to 12-month follow-up, every step designed to ensure long-term success
                        </p>
                        <p className="text-base sm:text-lg text-gray-500 italic">
                            😄 Yeah, we paved this road too.
                        </p>
                    </div>

                    {/* Roadmap Container */}
                    <div ref={roadmapRef} className="relative bg-white rounded-2xl p-4 sm:p-6 md:p-8 lg:p-12 xl:p-16 overflow-hidden">
                        {/* SVG Road Path - Desktop (curved horizontal) */}
                        <svg
                            className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 hidden lg:block"
                            viewBox="0 0 1200 2000"
                            preserveAspectRatio="xMidYMin meet"
                            style={{ minHeight: '100%' }}
                        >
                            <defs>
                                <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" style={{ stopColor: '#475569', stopOpacity: 0.8 }} />
                                    <stop offset="50%" style={{ stopColor: '#64748b', stopOpacity: 0.9 }} />
                                    <stop offset="100%" style={{ stopColor: '#475569', stopOpacity: 0.8 }} />
                                </linearGradient>
                            </defs>
                            <path
                                d="M 100,80 Q 300,100 450,200 T 900,350 Q 1100,450 1000,600 Q 800,750 600,700 T 200,850 Q 100,950 150,1100 T 400,1300 Q 500,1500 600,1700 T 400,1900"
                                stroke="url(#roadGradient)"
                                strokeWidth="70"
                                fill="none"
                                strokeLinecap="round"
                            />
                            <path
                                d="M 100,80 Q 300,100 450,200 T 900,350 Q 1100,450 1000,600 Q 800,750 600,700 T 200,850 Q 100,950 150,1100 T 400,1300 Q 500,1500 600,1700 T 400,1900"
                                stroke="#fbbf24"
                                strokeWidth="4"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray="20,15"
                                opacity="0.9"
                            />
                        </svg>

                        {/* SVG Road Path - Tablet & Mobile (wavy vertical) */}
                        <svg
                            className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 block lg:hidden"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            style={{ width: '100%', height: '100%' }}
                        >
                            <defs>
                                <linearGradient id="roadGradientVertical" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" style={{ stopColor: '#475569', stopOpacity: 0.8 }} />
                                    <stop offset="50%" style={{ stopColor: '#64748b', stopOpacity: 0.9 }} />
                                    <stop offset="100%" style={{ stopColor: '#475569', stopOpacity: 0.8 }} />
                                </linearGradient>
                            </defs>

                            {/* Wavy Road Path - Tablet */}
                            <path
                                d="M 50,0 Q 45,5 50,10 Q 55,15 50,20 Q 45,25 50,30 Q 55,35 50,40 Q 45,45 50,50 Q 55,55 50,60 Q 45,65 50,70 Q 55,75 50,80 Q 45,85 50,90 Q 55,95 50,100"
                                stroke="#475569"
                                strokeWidth="6"
                                fill="none"
                                strokeLinecap="round"
                                opacity="0.8"
                                className="hidden md:block"
                            />
                            <path
                                d="M 50,0 Q 45,5 50,10 Q 55,15 50,20 Q 45,25 50,30 Q 55,35 50,40 Q 45,45 50,50 Q 55,55 50,60 Q 45,65 50,70 Q 55,75 50,80 Q 45,85 50,90 Q 55,95 50,100"
                                stroke="#fbbf24"
                                strokeWidth="0.5"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray="1.5,1"
                                opacity="0.9"
                                className="hidden md:block"
                            />

                            {/* Wavy Road Path - Mobile */}
                            <path
                                d="M 50,0 Q 45,5 50,10 Q 55,15 50,20 Q 45,25 50,30 Q 55,35 50,40 Q 45,45 50,50 Q 55,55 50,60 Q 45,65 50,70 Q 55,75 50,80 Q 45,85 50,90 Q 55,95 50,100"
                                stroke="#475569"
                                strokeWidth="5"
                                fill="none"
                                strokeLinecap="round"
                                opacity="0.8"
                                className="block md:hidden"
                            />
                            <path
                                d="M 50,0 Q 45,5 50,10 Q 55,15 50,20 Q 45,25 50,30 Q 55,35 50,40 Q 45,45 50,50 Q 55,55 50,60 Q 45,65 50,70 Q 55,75 50,80 Q 45,85 50,90 Q 55,95 50,100"
                                stroke="#fbbf24"
                                strokeWidth="0.4"
                                fill="none"
                                strokeLinecap="round"
                                strokeDasharray="1.2,0.8"
                                opacity="0.9"
                                className="block md:hidden"
                            />
                        </svg>

                        {/* Roadmap Steps */}
                        <div className="relative z-10 space-y-8 sm:space-y-10 md:space-y-12">
                            {/* Step 1 */}
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-full flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0 shadow-lg shadow-[#2c84c4]/50 relative z-20 animate-fade-in-up">
                                    <span className="text-xs sm:text-sm md:text-base">1-5</span>
                                </div>
                                <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[#2c84c4] flex-1 shadow-lg border border-gray-200 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                                    <h4 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Phase 1: SmartSourcing University Pre-Training</h4>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                                        <strong>Steps 1-5:</strong> We recruit and train candidates through SmartSourcing University before client needs arise. Students complete role-specific programs, earn certifications, and graduate to our prepared talent pool with documented credentials, skills assessments, and work samples.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Pre-Training</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Certification</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Ready Talent</span>
                                    </div>
                                </div>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:justify-end">
                                <div className="order-2 md:order-1 bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[#2c84c4] flex-1 shadow-lg border border-gray-200 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                                    <h4 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Phase 2: Client Match & Rigorous Assessment</h4>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                                        <strong>Steps 6-11:</strong> When you engage us, we create customized job posts and strategically match candidates from our talent pool. Candidates complete TWO Criteria Corp assessments, undergo comprehensive screening interviews, and pass through our quality gate. Only the top performers advance to you.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Strategic Match</span>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Criteria Testing</span>
                                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Quality Gate</span>
                                    </div>
                                </div>
                                <div className="order-1 md:order-2 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-full flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0 shadow-lg shadow-[#2c84c4]/50 relative z-20 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                                    <span className="text-xs sm:text-sm md:text-base">6-11</span>
                                </div>
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-full flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0 shadow-lg shadow-[#2c84c4]/50 relative z-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                                    <span className="text-xs sm:text-sm md:text-base">12-19</span>
                                </div>
                                <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[#2c84c4] flex-1 shadow-lg border border-gray-200 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                                    <h4 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Phase 3: Interview, Hire & Setup</h4>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                                        <strong>Steps 12-19:</strong> Pre-vetted candidates receive interview preparation training before you meet them. You conduct the interview and make the final hiring decision. We then handle contracts, equipment assessment and provisioning, accounting setup, and administrative processing—all while you retain operational control.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Client Prep</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Hire</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Infrastructure</span>
                                    </div>
                                </div>
                            </div>

                            {/* Step 4 */}
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start md:justify-end">
                                <div className="order-2 md:order-1 bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[#2c84c4] flex-1 shadow-lg border border-gray-200 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                                    <h4 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Phase 4: Integration & Day 1 Launch</h4>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                                        <strong>Steps 20-23:</strong> Your dedicated account representative is assigned. We conduct Train-the-Trainer sessions with your internal manager and deliver comprehensive 90-day onboarding materials. Day 1 begins with your team member fully equipped, trained, and supported for seamless integration into your workflows and culture.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Support</span>
                                        <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">Onboarding</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Launch</span>
                                    </div>
                                </div>
                                <div className="order-1 md:order-2 w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-full flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0 shadow-lg shadow-[#2c84c4]/50 relative z-20 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                                    <span className="text-xs sm:text-sm md:text-base">20-23</span>
                                </div>
                            </div>

                            {/* Step 5 */}
                            <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 bg-[#2c84c4] rounded-full flex items-center justify-center text-white text-lg sm:text-xl md:text-2xl font-bold flex-shrink-0 shadow-lg shadow-[#2c84c4]/50 relative z-20 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                                    <span className="text-xs sm:text-sm md:text-base">24-28</span>
                                </div>
                                <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-[#2c84c4] flex-1 shadow-lg border border-gray-200 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
                                    <h4 className="text-xl sm:text-2xl font-bold text-[#2c84c4] mb-3 sm:mb-4">Phase 5: Ongoing Success & Long-Term Partnership</h4>
                                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4">
                                        <strong>Steps 24-28:</strong> Structured follow-ups at 30, 60, and 90 days ensure smooth integration and address any early challenges. Strategic reviews at 6 months assess skill advancement opportunities. At 12 months and beyond, we conduct annual performance reviews and provide continuous improvement recommendations. Support continues as long as your team member is with you.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Checkpoint</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Growth</span>
                                        <span className="px-3 py-1 bg-[#2c84c4]/10 text-[#2c84c4] rounded-full text-xs font-semibold">Partnership</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Criteria Assessment Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="bg-[#2c84c4]/10 rounded-lg p-8 sm:p-10 md:p-12 border-2 border-[#2c84c4]">
                        <h3 className="text-3xl sm:text-4xl font-bold text-[#2c84c4] mb-6 sm:mb-8 text-center">🎯 The Criteria Assessment Difference</h3>
                        <p className="text-center text-gray-700 mb-8 sm:mb-10 text-lg max-w-3xl mx-auto">
                            Why do we invest in Criteria Corp assessments? Because generic interviews can't predict construction competency. Objective data can.
                        </p>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Technical Skills Validation</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Software proficiency tests measuring actual AutoCAD, Revit, PlanSwift, or Excel capabilities through timed practical exercises.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Cognitive Ability Assessment</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Problem-solving, pattern recognition, calculation accuracy, and engineering judgment evaluation.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Communication Competency</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Written and verbal English proficiency measuring technical explanation clarity and documentation quality.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Personality & Cultural Fit</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Behavioral assessments measuring teamwork orientation, customer service mindset, and adaptability to your company culture.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Construction Domain Knowledge</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Code interpretation, specification understanding, and industry-specific methodology comprehension.
                                </p>
                            </div>
                            <div className="bg-white rounded-lg p-6 border-l-3 border-[#2c84c4]">
                                <h5 className="text-lg sm:text-xl font-bold text-[#2c84c4] mb-3">Predictive Performance Data</h5>
                                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                    Assessment scores correlate with actual job performance—reducing hiring risk by 40-60% compared to interviews alone.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Table Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="bg-white rounded-lg p-8 sm:p-10 md:p-12">
                        <div className="text-center mb-8 sm:mb-10">
                            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Head-to-Head Process Comparison</h3>
                            <p className="text-lg text-gray-600">See exactly where traditional outsourcing fails and SmartSourcing USA delivers</p>
                        </div>

                        <div className="overflow-x-auto w-full" style={{ WebkitOverflowScrolling: 'touch' }}>
                            <div className="bg-gray-100 rounded-lg overflow-hidden" style={{ minWidth: '700px' }}>
                                <div className="grid grid-cols-3 border-b border-gray-200 bg-[#2c84c4]">
                                    <div className="p-3 sm:p-4 md:p-6 text-center font-bold text-white text-xs sm:text-sm md:text-base border-r border-white/20">Process Element</div>
                                    <div className="p-3 sm:p-4 md:p-6 text-center font-bold text-white text-xs sm:text-sm md:text-base border-r border-white/20 whitespace-nowrap">SmartSourcing USA</div>
                                    <div className="p-3 sm:p-4 md:p-6 text-center font-bold text-white text-xs sm:text-sm md:text-base whitespace-nowrap">Traditional Outsourcing</div>
                                </div>

                                {[
                                    { element: 'Pre-Training Program', smartsourcing: true, traditional: false },
                                    { element: 'Criteria Assessments', smartsourcing: true, traditional: false },
                                    { element: 'Skills Certification', smartsourcing: true, traditional: false },
                                    { element: 'Cultural Fit Assessment', smartsourcing: true, traditional: false },
                                    { element: 'Client Interview Control', smartsourcing: true, traditional: false },
                                    { element: 'Equipment Provisioning', smartsourcing: true, traditional: false },
                                    { element: 'Dedicated Account Rep', smartsourcing: true, traditional: false },
                                    { element: '90-Day Onboarding Plan', smartsourcing: true, traditional: false },
                                    { element: 'Monthly Check-Ins (First 3 Months)', smartsourcing: true, traditional: false },
                                    { element: '12-Month Follow-Up Support', smartsourcing: true, traditional: false },
                                    { element: 'Performance Tracking', smartsourcing: true, traditional: false },
                                    { element: 'Ongoing Professional Development', smartsourcing: true, traditional: false },
                                ].map((row, idx) => (
                                    <div key={idx} className={`grid grid-cols-3 ${idx < 11 ? 'border-b border-gray-200' : ''}`}>
                                        <div className="p-3 sm:p-4 md:p-6 text-xs sm:text-sm md:text-base text-gray-700 border-r border-gray-200 break-words hyphens-auto">
                                            {row.element}
                                        </div>
                                        <div className="p-3 sm:p-4 md:p-6 text-sm sm:text-base text-[#2c84c4] bg-[#2c84c4]/10 border-r border-gray-200 text-center flex items-center justify-center">
                                            {row.smartsourcing && <span className="text-green-600 font-bold text-lg sm:text-xl">✓</span>}
                                        </div>
                                        <div className="p-3 sm:p-4 md:p-6 text-sm sm:text-base text-gray-700 text-center flex items-center justify-center">
                                            {!row.traditional && <span className="text-red-600 font-bold text-lg sm:text-xl">✗</span>}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 mt-10 sm:mt-12">
                            <div className="bg-white rounded-lg p-4 sm:p-6 text-center border border-gray-200 shadow-sm">
                                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2">28</div>
                                <div className="text-xs sm:text-sm text-gray-600 break-words">Total Process Steps</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 text-center border border-gray-200 shadow-sm">
                                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2">90</div>
                                <div className="text-xs sm:text-sm text-gray-600 break-words">Days Structured Onboarding</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 text-center border border-gray-200 shadow-sm">
                                <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#2c84c4] mb-2">12+</div>
                                <div className="text-xs sm:text-sm text-gray-600 break-words">Months Ongoing Support</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 text-center border border-gray-200 shadow-sm">
                                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c84c4] mb-2">2+</div>
                                <div className="text-xs sm:text-sm text-gray-600 break-words">Criteria Assessments</div>
                            </div>
                            <div className="bg-white rounded-lg p-4 sm:p-6 text-center border border-gray-200 shadow-sm col-span-2 sm:col-span-1">
                                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#2c84c4] mb-2">40-60%</div>
                                <div className="text-xs sm:text-sm text-gray-600 break-words">Hiring Risk Reduction</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Placement Tracker Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="text-center mb-10 sm:mb-12">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">Proven Track Record Across Industries</h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
                            Real placements, real retention. See how long our team members have been successfully integrated with clients across construction verticals.
                        </p>
                    </div>

                    <div ref={placementTrackerRef} className="space-y-8 sm:space-y-12">
                        {[
                            { key: 'asphalt', label: 'Commercial Asphalt', startDate: '2023-07-15' },
                            { key: 'cladding', label: 'Cladding & Siding', startDate: '2024-03-15' },
                            { key: 'gc', label: 'General Contracting', startDate: '2024-10-15' },
                            { key: 'arch', label: 'Architectural Services', startDate: '2024-10-15' },
                            { key: 'pm', label: 'Project Management', startDate: '2025-04-01' },
                        ].map((placement) => (
                            <div key={placement.key} className="mb-8 sm:mb-12">
                                <div className="flex justify-between items-center mb-3 sm:mb-4">
                                    <h4 className="text-xl sm:text-2xl font-bold text-gray-900">{placement.label}</h4>
                                    <p className="text-lg sm:text-xl font-semibold text-[#2c84c4]" id={`duration-${placement.key}`}>
                                        Loading...
                                    </p>
                                </div>
                                <div className="relative">
                                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            id={`progress-${placement.key}`}
                                            className="h-full bg-gradient-to-r from-red-500 to-[#2c84c4] rounded-full transition-all duration-2000"
                                            style={{ width: '0%' }}
                                        ></div>
                                    </div>
                                    <div className="flex justify-between mt-2" id={`ticks-${placement.key}`}></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10 sm:mt-12">
                        <p className="text-base sm:text-lg text-gray-600">
                            Each tick represents one month of successful team member retention. Average client retention: <strong className="text-[#2c84c4]">15+ months</strong>
                        </p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-[#2c84c4] text-white">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
                        Ready to Build with Confidence?
                    </h2>
                    <p className="text-lg sm:text-xl text-white/90 mb-8 sm:mb-10 max-w-3xl mx-auto">
                        Experience the difference between transactional outsourcing and connection-based team building. Our 28-step process ensures you get integrated team members, not cubicle workers.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block px-8 py-3 sm:py-4 bg-white text-[#2c84c4] rounded-lg font-semibold text-base sm:text-lg hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Schedule Your Discovery Call
                    </Link>
                </div>
            </section>

            <Footer />
        </div>
    );
}

