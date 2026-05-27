"use client";

import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              More Than Outsourcing. <br/> We Are Your <span className="text-white/80">Global Team.</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed max-w-3xl">
              Smartsourcing USA was founded on a simple belief: The best teams aren't defined by geography, but by connection.
            </p>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-wider text-gray-500 mb-4">OUR MISSION</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                Redefining How The World Works Together
              </h2>
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  For too long, &quot;outsourcing&quot; has meant transactional relationships, hidden fees, and disposable teams. We knew there had to be a better way.
                </p>
                <p>
                  We built Smartsourcing USA to bridge the gap between U.S. companies and world-class talent in the Philippines and Mexico. We don't just fill seats; we build integrated, high-performing teams that share your culture, your goals, and your vision.
                </p>
                <p>
                  Our mission is to help businesses scale sustainably by providing the one thing traditional BPOs miss: <strong>Real Human Connection.</strong>
                </p>
              </div>
            </div>
            <div className="relative">
               <div className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden relative">
                   <Image
                       src="/portrait-business-people-worker-team-outside.jpg"
                       alt="Business people worker team collaboration"
                       fill
                       className="object-cover rounded-lg"
                       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                   />
               </div>
               {/* Decorative element */}
               <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-[#2c84c4]/10 rounded-full z-0"></div>
               <div className="absolute -top-6 -left-6 w-32 h-32 bg-[#2c84c4]/5 rounded-full z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">A Transcontinental Network</h2>
            <p className="text-lg text-gray-600">
              With offices and talent hubs across three key regions, we offer the flexibility, time-zone alignment, and diverse skill sets your business needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* USA */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
               <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🇺🇸</div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">United States</h3>
               <p className="text-gray-600">
                 Headquarters & Client Strategy. We are your local partners, understanding the nuance of U.S. business culture.
               </p>
            </div>
            {/* Mexico */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
               <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🇲🇽</div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Mexico</h3>
               <p className="text-gray-600">
                 Nearshore Talent Hub. Real-time collaboration, bilingual professionals, and cultural proximity.
               </p>
            </div>
            {/* Philippines */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
               <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🇵🇭</div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">Philippines</h3>
               <p className="text-gray-600">
                 Global Operations Center. Highly skilled, English-proficient professionals dedicated to service excellence.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Built on Values</h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">These core principles guide every partnership we build and every team member we hire.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { title: "Connection First", desc: "People perform better when they feel part of a team, not just a vendor list." },
                    { title: "Radical Transparency", desc: "No hidden fees, no black boxes. You know exactly who is working for you and how." },
                    { title: "Long-Term Growth", desc: "We don't look for quick fixes. We build foundations for years of scalable success." },
                    { title: "Excellence Always", desc: "We hire the top 1% of talent and invest in their continuous development." }
                ].map((value, i) => (
                    <div key={i} className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#2c84c4]">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                        <p className="text-sm text-gray-600">{value.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-[#2c84c4] text-white text-center">
         <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Meet Your New Team?</h2>
            <p className="text-xl mb-8 text-white/90">Stop outsourcing. Start connecting.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact" className="px-8 py-3 bg-white text-[#2c84c4] rounded-lg font-bold hover:bg-gray-100 transition-colors shadow-lg">
                    Schedule a Strategy Call
                </Link>
                <Link href="/case-studies" className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition-colors">
                    View Success Stories
                </Link>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
