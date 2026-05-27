"use client";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function BlogPage() {
  const posts = [
    {
      title: "Connection vs. Transaction: The Hidden Cost of Cheap Outsourcing",
      excerpt: "Why choosing the lowest hourly rate often costs you more in the long run—and how connection-based models solve the churn problem.",
      category: "Thought Leadership",
      date: "October 12, 2025",
      readTime: "5 min read",
      slug: "#"
    },
    {
      title: "5 Signs It's Time to Scale Your Team Globally",
      excerpt: "Are you turning down work? Is your core team burnout? Here are the key indicators that you're ready to expand your capacity with remote talent.",
      category: "Scaling Strategies",
      date: "September 28, 2025",
      readTime: "4 min read",
      slug: "#"
    },
    {
      title: "How to Onboard Remote Teams Effectively",
      excerpt: "A step-by-step guide to integrating global team members into your culture, tools, and workflows from day one.",
      category: "Management Guides",
      date: "September 15, 2025",
      readTime: "6 min read",
      slug: "#"
    },
    {
      title: "The Future of Construction Estimating is Remote",
      excerpt: "How forward-thinking construction firms are leveraging global talent to win more bids and reduce overhead.",
      category: "Industry Trends",
      date: "August 30, 2025",
      readTime: "4 min read",
      slug: "#"
    },
    {
        title: "Building Trust Across Time Zones",
        excerpt: "Practical tips for maintaining strong communication and trust with teams in the Philippines and Mexico.",
        category: "Culture",
        date: "August 12, 2025",
        readTime: "5 min read",
        slug: "#"
    },
    {
        title: "Why We Chose Mexico and the Philippines",
        excerpt: "An inside look at our global talent hubs and why they offer the best combination of skill, culture, and value for U.S. companies.",
        category: "Our Model",
        date: "July 24, 2025",
        readTime: "7 min read",
        slug: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Header />
      <div className="h-20 sm:h-24 md:h-28"></div>

      {/* Hero Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#2c84c4] to-[#2371a8] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Insights & <span className="text-white/80">Perspectives</span>
            </h1>
            <p className="text-xl sm:text-2xl text-white/95 leading-relaxed max-w-3xl">
              Expert advice on building, managing, and scaling high-performing remote teams.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.map((post, index) => (
                    <article key={index} className="flex flex-col bg-white rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                        <div className="h-48 bg-gray-100 w-full relative">
                            {/* Placeholder for Blog Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400 font-medium bg-gray-200">
                                Article Image
                            </div>
                        </div>
                        <div className="p-6 flex flex-col flex-grow">
                            <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                                <span className="text-[#2c84c4] font-semibold uppercase tracking-wide">{post.category}</span>
                                <span>•</span>
                                <span>{post.readTime}</span>
                            </div>
                            <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 hover:text-[#2c84c4] transition-colors">
                                <Link href={post.slug}>
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                                <span className="text-xs text-gray-400">{post.date}</span>
                                <Link href={post.slug} className="text-sm font-semibold text-[#2c84c4] hover:text-[#2371a8] transition-colors">
                                    Read More →
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-600 disabled:opacity-50" disabled>Previous</button>
                <button className="px-4 py-2 bg-[#2c84c4] text-white rounded hover:bg-[#2371a8]">1</button>
                <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-600">2</button>
                <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-600">3</button>
                <button className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 text-gray-600">Next</button>
            </div>
        </div>
      </section>

      {/* Newsletter Signup (Optional) */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Stay Connected</h2>
            <p className="text-gray-600 mb-8">Get the latest insights on remote team building delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" placeholder="Enter your email address" className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2c84c4]" />
                <button type="submit" className="px-6 py-3 bg-[#2c84c4] text-white font-bold rounded-md hover:bg-[#2371a8] transition-colors">Subscribe</button>
            </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
