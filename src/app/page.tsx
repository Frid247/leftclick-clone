"use client";

import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#ebebed]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between max-w-7xl">
          <div className="flex items-center">
            <Image
              src="https://ext.same-assets.com/2195675786/617111157.svg"
              alt="LeftClick"
              width={140}
              height={32}
              className="h-8 w-auto"
            />
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#case-studies" className="text-sm text-gray-900 hover:text-gray-600 transition-colors">
              Case studies
            </a>
            <a href="#about" className="text-sm text-gray-900 hover:text-gray-600 transition-colors">
              About
            </a>
            <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
              Let's talk
              <ArrowRight className="w-4 h-4" />
            </button>
          </nav>
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <nav className="container mx-auto px-6 py-4 flex flex-col gap-4">
              <a
                href="#case-studies"
                className="text-sm text-gray-900 hover:text-gray-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Case studies
              </a>
              <a
                href="#about"
                className="text-sm text-gray-900 hover:text-gray-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
              <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 justify-center hover:bg-gray-800 transition-colors">
                Let's talk
                <ArrowRight className="w-4 h-4" />
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden bg-[#ebebed]">
        <div className="absolute top-0 right-0 bottom-0 flex items-start justify-end">
          <div className="flex gap-[2px] h-full pt-24">
            {Array.from({ length: 35 }).map((_, i) => (
              <div
                key={i}
                className="w-6 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 opacity-70"
                style={{
                  height: `${400 + Math.sin(i * 0.4) * 150}px`,
                  alignSelf: "flex-start",
                }}
              />
            ))}
          </div>
        </div>
        <div className="container mx-auto max-w-7xl relative z-10">
          <h1 className="text-[56px] md:text-[72px] lg:text-[88px] font-normal leading-[1.05] tracking-tight max-w-5xl mb-8">
            The definitive <span className="italic font-light">AI</span> growth partner<br />
            for fast-moving B2B companies.
          </h1>
          <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
            Let's talk
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              1
            </div>
            <span className="text-sm text-gray-600">Introducing LeftClick</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-16">
            Tens of millions of dollars generated<br />
            (& more saved).
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Nick & his team have generated millions of across both SMB & enterprise. We use a
                proprietary, AI-driven consulting stack and a framework that dives deep into the heart of your
                business to fix real, practical problems—not just theoretical ones that look good on paper, but
                actual ways to drive revenue & grow.
              </p>
              <button className="bg-black text-white px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-800 transition-colors">
                Let's talk
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="https://ext.same-assets.com/2195675786/4249062328.webp"
                alt="Team collaboration"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>

          {/* Media Logos */}
          <div className="flex flex-wrap items-center justify-center gap-12 pt-8 border-t border-gray-200">
            <Image src="https://ext.same-assets.com/2195675786/2050261927.svg" alt="Popular Mechanics" width={120} height={40} className="h-8 w-auto opacity-80" />
            <Image src="https://ext.same-assets.com/2195675786/2274156024.svg" alt="Yahoo Finance" width={120} height={40} className="h-8 w-auto opacity-80" />
            <Image src="https://ext.same-assets.com/2195675786/1592573897.svg" alt="Digital Journal" width={120} height={40} className="h-8 w-auto opacity-80" />
            <Image src="https://ext.same-assets.com/2195675786/2106286176.svg" alt="Associated Press" width={120} height={40} className="h-8 w-auto opacity-80" />
            <Image src="https://ext.same-assets.com/2195675786/2320777910.svg" alt="Bloomberg" width={120} height={40} className="h-8 w-auto opacity-80" />
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section id="case-studies" className="py-20 px-6 bg-[#ebebed]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              2
            </div>
            <span className="text-sm text-gray-600">Case Studies</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-16">
            Some of our work.
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { image: "https://ext.same-assets.com/2195675786/2259186567.webp", title: "1SecondCopy" },
              { image: "https://ext.same-assets.com/2195675786/1166989390.webp", title: "Dad's Printing" },
              { image: "https://ext.same-assets.com/2195675786/927705973.webp", title: "AlterCall" },
              { image: "https://ext.same-assets.com/2195675786/229665784.webp", title: "XWECAN" },
            ].map((project, index) => (
              <div key={index} className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  className="w-full h-auto aspect-[4/3] object-cover transition-transform group-hover:scale-[1.02] duration-500"
                />
                <div className="absolute top-6 left-6">
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-5 h-5 -rotate-45" />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-lg font-normal drop-shadow-lg">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              3
            </div>
            <span className="text-sm text-gray-600">About us</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-4">
            AI-natives since 2020.
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-16 max-w-3xl">
            The LeftClick leadership team was early to spot the business utility of generative AI. In 2020,
            well before ChatGPT, Nick & Noah used GPT-2 and GPT-3 to build one of the largest content agencies
            in Canada.
          </p>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex gap-6">
              <Image
                src="https://ext.same-assets.com/2195675786/2657922987.webp"
                alt="Nick Saraev"
                width={160}
                height={160}
                className="w-40 h-40 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <h3 className="text-2xl font-normal mb-1">Nick Saraev</h3>
                <p className="text-sm text-gray-600 mb-4">CEO / Talent</p>
                <p className="text-base text-gray-700 leading-relaxed">
                  An educator and strategic consultant, Nick runs one of the largest AI channels on YouTube and
                  manages Maker School, the #1 no-code community on Skool. His exposure to talent lets him
                  source exceptional, senior-level development in days, not months.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <Image
                src="https://ext.same-assets.com/2195675786/35797650.webp"
                alt="Noah Edis"
                width={160}
                height={160}
                className="w-40 h-40 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <h3 className="text-2xl font-normal mb-1">Noah Edis</h3>
                <p className="text-sm text-gray-600 mb-4">COO / Operations</p>
                <p className="text-base text-gray-700 leading-relaxed">
                  An engineer and veteran systems architect, Noah has worked with multibillion dollar companies
                  to install, scale, and optimize high-performance outreach & content systems. He has a keen
                  understanding of modern AI, like agents, MCP, & project management flows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 bg-[#ebebed]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              4
            </div>
            <span className="text-sm text-gray-600">Our Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-16">
            What we specialize in.
          </h2>
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-16">
            <div>
              <h3 className="text-3xl font-normal mb-6 tracking-tight">Lead Generation</h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Cold Email Systems</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">Application Systems</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">Content Systems</span>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-normal mb-6 tracking-tight">Project Management</h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Automated Fulfillment</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Onboarding Systems</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">PM Systems</span>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-normal mb-6 tracking-tight">Hiring Systems</h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">Intake Systems</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Scoring Systems</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">Trial Systems</span>
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-normal mb-6 tracking-tight">Sales Administration</h3>
              <div className="flex flex-wrap gap-2.5">
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">Customized CRMs</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Asset Generators</span>
                <span className="px-5 py-2.5 bg-[#d8d8d8] rounded-full text-sm font-normal">AI Nurture Systems</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 bg-white">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
              5
            </div>
            <span className="text-sm text-gray-600">Client reviews</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-normal leading-tight mb-16">
            Some words from happy clients.
          </h2>
          <div className="bg-[#f5f5f5] rounded-3xl p-10 md:p-12 border border-gray-300 max-w-5xl shadow-sm">
            <div className="grid md:grid-cols-[1.8fr_1fr] gap-12 items-center">
              <div className="flex items-center">
                <blockquote className="text-2xl md:text-[32px] font-normal leading-[1.4] tracking-tight">
                  "Nick & the LeftClick team knows their stuff. Their AI systems are incredible."
                </blockquote>
              </div>
              <div className="flex flex-col items-center justify-center text-center bg-white rounded-2xl p-8">
                <Image
                  src="https://ext.same-assets.com/2195675786/1593083979.webp"
                  alt="Joe Davies"
                  width={80}
                  height={80}
                  className="w-20 h-20 rounded-full object-cover mb-4"
                />
                <h4 className="text-lg font-medium mb-0.5">Joe Davies</h4>
                <p className="text-sm text-gray-600">Cofounder, FATJOE</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-6 bg-black text-white">
        <div className="container mx-auto max-w-7xl">
          <p className="text-sm text-gray-400 mb-4">Work with us</p>
          <h2 className="text-4xl md:text-5xl font-normal leading-tight mb-8">
            Start with a free, thirty minute growth<br />
            mapping call.
          </h2>
          <button className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-medium flex items-center gap-2 hover:bg-gray-100 transition-colors mb-20">
            Let's talk
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Large Logo */}
          <div className="mb-20">
            <Image
              src="https://ext.same-assets.com/2195675786/3673197152.svg"
              alt="LeftClick Logo"
              width={300}
              height={300}
              className="w-64 h-auto opacity-20"
            />
          </div>

          {/* Footer Links */}
          <div className="flex flex-wrap gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Cookie preferences</a>
            <span className="ml-auto text-gray-400">© Copyright 2025, LeftClick Inc</span>
          </div>
        </div>
      </section>
    </div>
  );
}
