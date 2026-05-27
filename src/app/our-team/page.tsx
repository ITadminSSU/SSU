"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface TeamMember {
    name: string;
    title: string;
    department: string;
    startDate: string;
    email: string;
    phone: string;
    bio: string;
    skills: string[];
    initials: string;
    image?: string;
}

const teamMembers: TeamMember[] = [
    {
        name: "Marian Minosa",
        title: "Chief Executive Officer",
        department: "Executive",
        startDate: "2019-03",
        email: "sarah.mitchell@smartsourcingusa.com",
        phone: "marianminosa@gmail.com",
        bio: "I am a Registered Civil Engineer and Senior Estimator with extensive experience managing construction bids and quantity take-offs for U.S.-based commercial and public roadwork projects. Currently working as an independent contractor, I specialize in performing detailed assessments and preparing Bills of Quantities (BOQ) using industry-standard tools such as Planswift, B2W, and Procore. My professional background also includes a strong foundation in QA/QC engineering for underground utilities and architectural fit-out management, ensuring that every phase of the project meets rigorous quality standards and client specifications.",
        skills: ["Strategic Planning", "Business Development", "Leadership", "Construction Industry", "P&L Management"],
        initials: "MM",
        image: "/teammembers/marian.png"
    },
    {
        name: "Angela Anadon",
        title: "Vice President of Operations",
        department: "Operations",
        startDate: "2020-01",
        email: "marcus.chen@smartsourcingusa.com",
        phone: "(555) 100-1002",
        bio: "Hi, I’m Ar. Angela Anadon, a licensed architect and construction estimator with nearly 8 years of experience in the Philippine construction industry. I have completed training in U.S. general contractor estimating, which allows me to add value and support projects more effectively. I specialize in architectural drawings and cost estimates, including MEPFS, aluminum and glass curtain wall systems, and residential and commercial projects. I am detail-oriented and take a practical, hands-on approach from planning through project execution.",
        skills: ["Operations Management", "Process Optimization", "Civil Engineering", "Team Leadership", "Quality Assurance"],
        initials: "AA",
        image: "/teammembers/anadon1.png"
    },
    {
        name: "Jayson Pama",
        title: "Director of Business Development",
        department: "Sales",
        startDate: "2020-06",
        email: "jennifer.rodriguez@smartsourcingusa.com",
        phone: "(555) 100-1003",
        bio: "Detail-oriented Civil Engineer with over 7 years of combined experience in project management, estimation, and drafting/design for residential, commercial, and industrial projects. Currently receiving specialized training from Smartsourcing as a General Contractor Estimator.",
        skills: ["Business Development", "Sales Strategy", "Client Relations", "Asphalt Industry", "Contract Negotiation"],
        initials: "JP",
        image: "/teammembers/pama.png"
    },
    {
        name: "Delmar Delos Reyes",
        title: "Senior Marketing Director",
        department: "Marketing",
        startDate: "2021-02",
        email: "david.thompson@smartsourcingusa.com",
        phone: "(555) 100-1004",
        bio: "For the past three years, I have been working in the construction industry in the Philippines, with hands-on experience in quantity takeoffs, cost estimating, and plan analysis. I have also undergone training focused on U.S.-based construction projects, where I developed familiarity with U.S. plans, estimating standards, and workflows. I am a Civil Engineering graduate based in the Philippines, and my technical background allows me to effectively support U.S. construction teams remotely.",
        skills: ["Digital Marketing", "Content Strategy", "LinkedIn Marketing", "Brand Management", "Campaign Analytics"],
        initials: "DDP",
        image: "/teammembers/delmar.png"
    },
    {
        name: "Harold John Parambita",
        title: "Head of Talent Acquisition",
        department: "Recruitment",
        startDate: "2019-09",
        email: "rachel.kim@smartsourcingusa.com",
        phone: "(555) 100-1005",
        bio: "For the past two years, I have been estimating U.S.- and Canada-based residential and commercial projects. To date, I have completed estimates for 122 projects with a total combined value of $3,826,880.00. I am a licensed Civil Engineer in the Philippines, holding a Bachelor of Science in Civil Engineering degree. My expertise includes quantity takeoffs, construction estimating, on-screen takeoff, RFIs, Microsoft Office, and architectural plan reading. Supported by strong teamwork, analytical skills, and a solid foundation in engineering mathematics, these competencies have shaped my professional growth and contributed to my effectiveness in my work to this day.",
        skills: ["Talent Acquisition", "Construction Recruiting", "Candidate Assessment", "HR Strategy", "Relationship Building"],
        initials: "HJP",
        image: "/teammembers/parambita.png"
    },
    {
        name: "MJ Transporto",
        title: "Senior Estimating Consultant",
        department: "Technical Services",
        startDate: "2020-11",
        email: "michael.obrien@smartsourcingusa.com",
        phone: "(555) 100-1006",
        bio: "For the past two years, I have worked as a construction estimator for U.S.- and Canada-based residential and commercial projects, completing estimates for over 120 projects with a total combined value exceeding 3.5 million USD. I am a licensed Civil Engineer in the Philippines and hold a Bachelor of Science in Civil Engineering and currently pursuing my Master’s Degree in Civil Engineering - Geotechnical Engineering. My professional experience includes preparing detailed quantity takeoffs and cost estimates for architectural works using on-screen takeoff software such as PlanSwift and MeasureSquare. I am proficient in reviewing construction drawings and specifications, preparing and responding to RFIs, and coordinating with project managers, designers, and subcontractors to address scope clarifications and quantity discrepancies. Backed by strong analytical skills, attention to detail, and a solid foundation in engineering mathematics, I consistently deliver accurate and dependable estimates that support effective budgeting, project planning, and successful project execution.",
        skills: ["Cost Estimating", "Asphalt Construction", "HCSS HeavyBid", "Project Bidding", "Mentorship"],
        initials: "MT",
        image: "/teammembers/transporto.png"
    },
    {
        name: "Mary Alexis Mondragon",
        title: "Technology Integration Manager",
        department: "IT",
        startDate: "2021-08",
        email: "priya.patel@smartsourcingusa.com",
        phone: "(555) 100-1007",
        bio: "I’m a licensed Civil Engineer based in the Philippines with over four years of experience in the construction industry, specializing in quantity surveying and construction estimating. I started my career in QA/QC, which built my strong attention to detail, and later transitioned into estimating—where I help turn plans into clear quantities, accurate costs, and reliable bids.I’ve worked with both local and international clients on residential, commercial, high-rise, and pavement projects, and for almost a year now, I’ve been working closely with U.S.-based clients. I like creating simple, efficient tools and workflows that make estimating easier and more reliable.",
        skills: ["IT Management", "Construction Software", "Cloud Solutions", "Cybersecurity", "Technical Support"],
        initials: "MAM",
        image: "/teammembers/mondragon.png"
    },
    {
        name: "Fernando Ortiz",
        title: "Client Success Manager",
        department: "Client Services",
        startDate: "2021-01",
        email: "james.wilson@smartsourcingusa.com",
        phone: "(555) 100-1008",
        bio: "I worked for nearly three years as a Project Engineer for a General Contractor in Utah, USA, where I performed in the few teams that were delivering projects on time, with profit and with great feedback from the clients. In Mexico I worked for a GC as a pre-construction Project Manager for a multifamily project of 200 units. The skills I like the most about myself are leadership and team building, I´ve always had good recommendations from my peers and I have learned how to work with different team members to achive our goals ",
        skills: ["Account Management", "Client Relations", "Problem Solving", "Strategic Planning", "Communication"],
        initials: "FO",
        image: "/teammembers/ortiz.png"
    },
    {
        name: "Stephen John Apostol",
        title: "Remote Workforce Coordinator",
        department: "Operations",
        startDate: "2022-03",
        email: "amanda.foster@smartsourcingusa.com",
        phone: "(555) 100-1009",
        bio: "Stephen John Apostol is a Licensed Civil Engineer from the Philippines with over four years of professional experience, including hands-on US asphalt paving and driveway estimating. He has completed 1,027 driveway estimates and sketch drawings and 670 aerial measurements using PlanSwift and Google Earth Pro, supporting high-volume US-based projects. He was recognized with an Exemplary Contribution Award by the CEO of his previous organization for his performance, reliability, and attention to detail.",
        skills: ["Workforce Management", "Project Coordination", "Process Improvement", "Communication", "Time Management"],
        initials: "SJA",
        image: "/teammembers/apostol.png"
    },
    {
        name: "Kevin Moralidad",
        title: "Senior Proposal Writer",
        department: "Marketing",
        startDate: "2020-09",
        email: "carlos.mendoza@smartsourcingusa.com",
        phone: "(555) 100-1010",
        bio: "Hi I'm Kevin Joseph R. Moralidad a civil engineer in the Philippines and a construction management consultant in mass housing and residential projects also a USA Estimator and admin associate.",
        skills: ["Proposal Writing", "Technical Writing", "Construction Bidding", "Project Management", "Research"],
        initials: "KM",
        image: "/teammembers/moralidad.png"
    },
    {
        name: "Al-Cair",
        title: "Training and Development Manager",
        department: "HR",
        startDate: "2021-05",
        email: "lisa.chang@smartsourcingusa.com",
        phone: "(555) 100-1011",
        bio: "Since May 2025, I have been working as a freelance construction estimator for U.S.-based projects, specializing in exterior quantity takeoffs using PlanSwift and Excel. To date, I have completed 43 U.S.-based estimates, covering various exterior scopes such as siding systems, EIFS, stucco, brick, and panel systems. Additionally, I completed two months of drywall estimating training to further expand my scope and expertise as a freelance estimator. Prior to freelancing, I gained hands-on experience as an engineering assistant and trainee, supporting construction and surveying projects through site visits, field measurements, plan verification, and project documentation. I am currently pursuing my second degree, a Bachelor of Science in Civil Engineering, and expect to graduate in 2026. I previously graduated cum laude with a Bachelor of Engineering Technology in Civil Engineering Technology, allowing me to approach estimating with both academic grounding and practical site awareness.",
        skills: ["Training Development", "Curriculum Design", "Performance Management", "Construction Software Training", "Employee Development"],
        initials: "AC",
        image: "/default_man.png"
    },
    // {
    //     name: "Kriscian Santos",
    //     title: "Training and Development Manager",
    //     department: "HR",
    //     startDate: "2021-05",
    //     email: "lisa.chang@smartsourcingusa.com",
    //     phone: "(555) 100-1011",
    //     bio: "A licensed Civil Engineer specializing in US construction estimating with extensive experience in asphalt paving and driveway projects. Completed 1,027 driveway estimates and 670 aerial measurements using PlanSwift and Google Earth Pro for high-volume US projects.",
    //     skills: ["Training Development", "Curriculum Design", "Performance Management", "Construction Software Training", "Employee Development"],
    //     initials: "KS",
    //     image: "/default_man.png"
    // },
    {
        name: "Daniela",
        title: "Training and Development Manager",
        department: "HR",
        startDate: "2021-05",
        email: "lisa.chang@smartsourcingusa.com",
        phone: "(555) 100-1011",
        bio: "To be provided.",
        skills: [""],
        initials: "D",
        image: "/default_woman.png"
    }
];

function formatDate(dateStr: string): string {
    const date = new Date(dateStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function getTenure(startDate: string): string {
    const start = new Date(startDate + '-01');
    const now = new Date();
    const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    if (years === 0) return `${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
    if (remainingMonths === 0) return `${years} year${years !== 1 ? 's' : ''}`;
    return `${years} year${years !== 1 ? 's' : ''}, ${remainingMonths} month${remainingMonths !== 1 ? 's' : ''}`;
}

export default function OurTeamPage() {
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLargeScreen, setIsLargeScreen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [screenSize, setScreenSize] = useState({ width: typeof window !== 'undefined' ? window.innerWidth : 1024, height: typeof window !== 'undefined' ? window.innerHeight : 768 });

    useEffect(() => {
        const checkScreenSize = () => {
            setIsLargeScreen(window.innerWidth >= 640);
            setScreenSize({ width: window.innerWidth, height: window.innerHeight });
        };
        if (typeof window !== 'undefined') {
            checkScreenSize();
            window.addEventListener('resize', checkScreenSize);
            return () => window.removeEventListener('resize', checkScreenSize);
        }
    }, []);

    useEffect(() => {
        const scrollContainer = document.querySelector('[data-carousel-scroll]');
        if (!scrollContainer) return;

        const handleScroll = () => {
            const container = document.querySelector('[data-carousel-container]');
            if (!container) return;

            const cards = container.children;
            const scrollRect = scrollContainer.getBoundingClientRect();
            const scrollCenter = scrollRect.left + scrollRect.width / 2;

            let closestIndex = 0;
            let closestDistance = Infinity;

            Array.from(cards).forEach((card) => {
                const cardRect = card.getBoundingClientRect();
                const cardCenter = cardRect.left + cardRect.width / 2;
                const distance = Math.abs(cardCenter - scrollCenter);
                const cardIndex = parseInt((card as HTMLElement).getAttribute('data-card-index') || '0');

                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestIndex = cardIndex;
                }
            });

            setCurrentIndex(closestIndex);
        };

        scrollContainer.addEventListener('scroll', handleScroll);
        return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }, [isModalOpen]);

    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isModalOpen]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closeModal();
            }
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, []);

    const openModal = (member: TeamMember) => {
        setSelectedMember(member);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedMember(null);
    };

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <div className="h-20 sm:h-24 md:h-28"></div>

            {/* Hero */}
            <section className="py-16 sm:py-20 md:py-24 bg-[#2c84c4] relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 leading-tight text-white">
                            Meet Our Team
                        </h1>
                        <p className="text-lg sm:text-xl text-white/95 leading-relaxed">
                            The exceptional people behind SmartSourcing USA's success
                        </p>
                    </div>
                </div>
            </section>

            {/* Team Carousel Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6">
                    <div className="relative" style={{ paddingTop: '20px', paddingBottom: '20px' }}>
                        {/* Left Arrow */}
                        <button
                            onClick={() => {
                                if (currentIndex > 0) {
                                    const newIndex = currentIndex - 1;
                                    setCurrentIndex(newIndex);
                                    const scrollContainer = document.querySelector('[data-carousel-scroll]');
                                    const container = document.querySelector('[data-carousel-container]');
                                    if (scrollContainer && container) {
                                        const prevCard = container.querySelector(`[data-card-index="${newIndex}"]`) as HTMLElement;
                                        if (prevCard) {
                                            const scrollLeft = prevCard.offsetLeft - (scrollContainer.clientWidth / 2) + (prevCard.clientWidth / 2);
                                            scrollContainer.scrollTo({
                                                left: scrollLeft,
                                                behavior: 'smooth'
                                            });
                                        }
                                    }
                                }
                            }}
                            style={{
                                position: 'absolute',
                                left: screenSize.width < 640 ? '5px' : '10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 20,
                                width: screenSize.width < 640 ? '32px' : '40px',
                                height: screenSize.width < 640 ? '32px' : '40px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                border: '1px solid #e5e7eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#f3f4f6';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'white';
                                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                            }}
                        >
                            <svg style={{ width: '20px', height: '20px', color: '#374151' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Right Arrow */}
                        <button
                            onClick={() => {
                                if (currentIndex < teamMembers.length - 1) {
                                    const newIndex = currentIndex + 1;
                                    setCurrentIndex(newIndex);
                                    const scrollContainer = document.querySelector('[data-carousel-scroll]');
                                    const container = document.querySelector('[data-carousel-container]');
                                    if (scrollContainer && container) {
                                        const nextCard = container.querySelector(`[data-card-index="${newIndex}"]`) as HTMLElement;
                                        if (nextCard) {
                                            const scrollLeft = nextCard.offsetLeft - (scrollContainer.clientWidth / 2) + (nextCard.clientWidth / 2);
                                            scrollContainer.scrollTo({
                                                left: scrollLeft,
                                                behavior: 'smooth'
                                            });
                                        }
                                    }
                                }
                            }}
                            style={{
                                position: 'absolute',
                                right: screenSize.width < 640 ? '5px' : '10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 20,
                                width: screenSize.width < 640 ? '32px' : '40px',
                                height: screenSize.width < 640 ? '32px' : '40px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                border: '1px solid #e5e7eb',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#f3f4f6';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'white';
                                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                            }}
                        >
                            <svg style={{ width: '20px', height: '20px', color: '#374151' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>

                        <div
                            className="overflow-x-auto overflow-y-visible hide-scrollbar"
                            data-carousel-scroll
                            style={{
                                scrollBehavior: 'smooth',
                                WebkitOverflowScrolling: 'touch',
                                paddingTop: '20px',
                                paddingBottom: '20px',
                                width: '100%',
                                overflowX: 'auto',
                                overflowY: 'visible',
                                paddingLeft: screenSize.width < 640 ? '50px' : '60px',
                                paddingRight: screenSize.width < 640 ? '50px' : '60px',
                                minHeight: screenSize.width < 640 ? '360px' : screenSize.width < 1024 ? '400px' : '440px'
                            }}
                        >
                            <div
                                className="flex items-center"
                                data-carousel-container
                                style={{
                                    minWidth: 'max-content',
                                    gap: screenSize.width < 640 ? '12px' : screenSize.width < 1024 ? '14px' : '16px',
                                    alignItems: 'flex-start',
                                    paddingTop: '0',
                                    paddingBottom: '0'
                                }}
                            >
                                {teamMembers.map((member, index) => {
                                    const isCenter = index === currentIndex;

                                    return (
                                        <div
                                            key={index}
                                            data-card-index={index}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                openModal(member);
                                            }}
                                            className="bg-white rounded-lg border cursor-pointer overflow-hidden flex-shrink-0 flex flex-col"
                                            style={{
                                                width: screenSize.width < 640 ? (isCenter ? '180px' : '160px') : screenSize.width < 1024 ? (isCenter ? '220px' : '200px') : (isCenter ? '240px' : '220px'),
                                                height: screenSize.width < 640 ? '320px' : screenSize.width < 1024 ? '360px' : '400px',
                                                transform: isCenter ? 'scale(1.05)' : 'scale(1)',
                                                opacity: isCenter ? 1 : 0.85,
                                                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                                borderColor: isCenter ? '#2c84c4' : '#e5e7eb',
                                                borderWidth: isCenter ? '2px' : '1px',
                                                boxShadow: isCenter ? '0 10px 25px rgba(0, 0, 0, 0.1)' : '0 2px 8px rgba(0, 0, 0, 0.05)',
                                                marginLeft: isCenter ? '0' : '0',
                                                marginRight: isCenter ? '0' : '0'
                                            }}
                                            onMouseEnter={(e) => {
                                                if (window.innerWidth >= 768) {
                                                    e.currentTarget.style.transform = isCenter ? 'scale(1.08)' : 'scale(1.02)';
                                                    e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.15)';
                                                    e.currentTarget.style.borderColor = '#2c84c4';
                                                }
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.transform = isCenter ? 'scale(1.05)' : 'scale(1)';
                                                e.currentTarget.style.boxShadow = isCenter ? '0 10px 25px rgba(0, 0, 0, 0.1)' : '0 2px 8px rgba(0, 0, 0, 0.05)';
                                                e.currentTarget.style.borderColor = isCenter ? '#2c84c4' : '#e5e7eb';
                                            }}
                                        >
                                            {/* Card Image */}
                                            <div
                                                className="w-full overflow-hidden relative flex-shrink-0"
                                                style={{
                                                    height: screenSize.width < 640 ? '180px' : screenSize.width < 1024 ? '220px' : '260px',
                                                    transition: 'height 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                                }}
                                            >
                                                <Image
                                                    src={member.image || "/default_man.png"}
                                                    alt={member.name}
                                                    width={400}
                                                    height={400}
                                                    className="w-full h-full object-cover"
                                                    style={{
                                                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                                    }}
                                                />
                                            </div>

                                            {/* Card Content */}
                                            <div
                                                className="p-4 sm:p-5 flex flex-col flex-1 justify-start"
                                                style={{
                                                    transition: 'padding 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                                }}
                                            >
                                                <h3
                                                    className="font-bold text-gray-900 mb-1 sm:mb-2"
                                                    style={{
                                                        fontSize: isCenter ? '20px' : '18px',
                                                        transition: 'font-size 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                                    }}
                                                >
                                                    {member.name}
                                                </h3>
                                                <p
                                                    className="text-gray-600 line-clamp-2 leading-relaxed"
                                                    style={{
                                                        fontSize: isCenter ? '14px' : '13px',
                                                        transition: 'font-size 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                                                    }}
                                                >
                                                    {member.bio.substring(0, 100)}...
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal */}
            {isModalOpen && selectedMember && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 md:p-6 lg:p-8 xl:p-10 bg-black/75 backdrop-blur-sm"
                    onClick={closeModal}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 100
                    }}
                >
                    <div
                        className="bg-white rounded-lg w-full max-w-md sm:max-w-lg md:max-w-xl relative shadow-2xl flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                        style={{ zIndex: 101, maxHeight: '85vh', maxWidth: '650px', width: '90%', display: 'flex', flexDirection: 'column', margin: '0 auto', padding: '15px' }}
                    >
                        {/* Modal Header */}
                        <div className="relative p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 border-b border-gray-200 flex-shrink-0 min-w-0">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 sm:gap-4 md:gap-5 pr-0 sm:pr-12 md:pr-14">
                                <div
                                    style={{
                                        height: '120px',
                                        width: '120px',
                                        border: '2px solid #2c84c4'
                                    }}
                                    className="sm:h-[170px] sm:w-[170px] bg-gradient-to-br from-[#2c84c4] to-[#2371a8] rounded-lg flex items-center justify-center flex-shrink-0 overflow-hidden relative"
                                >
                                    {selectedMember.image ? (
                                        <Image
                                            src={selectedMember.image}
                                            alt={selectedMember.name}
                                            width={200}
                                            height={200}
                                            className="w-full h-full object-cover rounded-lg"
                                        />
                                    ) : (
                                        <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white">
                                            {selectedMember.initials}
                                        </div>
                                    )}
                                </div>
                                <div
                                    className="flex-1 min-w-0 pt-0 w-full sm:w-auto text-center sm:text-left"
                                >
                                    <h2
                                        className="text-[24px] sm:text-[28px] md:text-[30px] font-bold text-gray-900 mb-0 break-words text-center sm:text-left"
                                    >
                                        {selectedMember.name}
                                    </h2>
                                </div>
                            </div>
                            {/* Close Button - Right Side */}
                            <button
                                onClick={closeModal}
                                style={{
                                    position: 'absolute',
                                    top: '8px',
                                    right: '8px',
                                    width: '32px',
                                    height: '32px',
                                    backgroundColor: '#f3f4f6',
                                    borderRadius: '50%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: '#374151',
                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    cursor: 'pointer',
                                    zIndex: 10,
                                    border: 'none',
                                    transition: 'background-color 0.2s'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#e5e7eb';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = '#f3f4f6';
                                }}
                            >
                                ×
                            </button>
                        </div>

                        {/* Modal Body - Scrollable */}
                        <div className="p-4 sm:p-5 md:p-6 lg:p-7 xl:p-8 space-y-3 sm:space-y-4 md:space-y-5 min-w-0" style={{ overflowY: 'auto', flex: '1 1 auto', minHeight: 0 }}>
                            {/* About Section */}
                            <div className="min-w-0">
                                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                    </svg>
                                    About
                                </h3>
                                <p className="text-xs sm:text-sm md:text-base text-gray-600 leading-relaxed break-words overflow-wrap-anywhere">
                                    {selectedMember.bio}
                                </p>
                            </div>

                            {/* Skills Section */}
                            <div>
                                <h3 className="text-sm sm:text-base md:text-lg font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Key Skills
                                </h3>
                                <div className="flex flex-wrap gap-2 sm:gap-3">
                                    {selectedMember.skills && selectedMember.skills.length > 0 && selectedMember.skills.some(skill => skill.trim() !== '') ? (
                                        selectedMember.skills.filter(skill => skill.trim() !== '').map((skill, idx) => (
                                            <span
                                                key={idx}
                                                className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 lg:px-7 lg:py-1.5 bg-[#2c84c4]/10 border border-[#2c84c4]/30 text-[#2c84c4] rounded-full text-xs sm:text-sm md:text-base font-medium"
                                            >
                                                {skill}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="px-4 py-2 sm:px-5 sm:py-2.5 md:px-6 md:py-3 lg:px-7 lg:py-1.5 bg-[#2c84c4]/10 border border-[#2c84c4]/30 text-[#2c84c4] rounded-full text-xs sm:text-sm md:text-base font-medium">
                                            To be provided
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Contact Information Section */}
                            {/* <div className="min-w-0">
                                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2 sm:mb-3 flex items-center gap-2">
                                    <span>📞</span> Contact Information
                                </h3>
                                <div className="text-xs sm:text-sm md:text-base text-gray-600 mb-3 sm:mb-4 space-y-2">
                                    <p className="break-words">
                                        <span className="font-semibold text-gray-900">Email: </span>
                                        <a href={`mailto:${selectedMember.email}`} className="text-[#2c84c4] hover:text-[#2371a8] transition-colors break-all">
                                            {selectedMember.email}
                                        </a>
                                    </p>
                                    <p className="break-words">
                                        <span className="font-semibold text-gray-900">Phone: </span>
                                        <a href={`tel:${selectedMember.phone.replace(/[^0-9]/g, '')}`} className="text-[#2c84c4] hover:text-[#2371a8] transition-colors break-all">
                                            {selectedMember.phone}
                                        </a>
                                    </p>
                                </div>
                                <div className="flex flex-wrap gap-2 sm:gap-3">
                                    <a
                                        href={`mailto:${selectedMember.email}`}
                                        className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#2c84c4] text-white rounded-md font-semibold hover:bg-[#2371a8] transition-colors text-xs sm:text-sm"
                                    >
                                        Send Email
                                    </a>
                                    <a
                                        href={`tel:${selectedMember.phone.replace(/[^0-9]/g, '')}`}
                                        className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white border-2 border-[#2c84c4] text-[#2c84c4] rounded-md font-semibold hover:bg-[#2c84c4] hover:text-white transition-colors text-xs sm:text-sm"
                                    >
                                        Call
                                    </a>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            )}

            {/* CTA Section */}
            <section className="py-16 sm:py-20 md:py-24 bg-[#2c84c4] relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 leading-tight text-white">
                            Ready to Move Beyond Outsourcing to Real Connection?
                        </h2>
                        <p className="text-lg sm:text-xl text-white font-medium mb-3 sm:mb-4">
                            Less outsourcing. More connection. Better results.
                        </p>
                        <p className="text-base sm:text-lg text-white/90 mb-8 sm:mb-10 leading-relaxed max-w-2xl mx-auto">
                            Let's design a connection-based remote team in the Philippines and Mexico that feels like an extension of your core staff—not a vendor on the side.
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-white text-[#2c84c4] rounded-md font-semibold hover:bg-gray-100 transition-all duration-200 text-sm sm:text-base w-full sm:w-auto shadow-lg hover:shadow-xl"
                        >
                            Book a Connection Strategy Call
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}