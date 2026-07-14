"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowUpRight, TrendingUp, BookOpen, Layers, CheckCircle } from "lucide-react";
import { useState } from "react";

const caseStudies = [
  {
    id: "case-1",
    client: "Solis Venture Partners",
    tag: "Brand Positioning & Personal Branding",
    title: "How a leading VC partner became the defining voice in climate tech.",
    overview: "Solis Venture Partners is an early-stage venture capital firm investing in climate resilience infrastructure. Despite deep technical expertise, they struggled to attract top-tier founders organically in a highly competitive market.",
    challenge: "The lead partner was entirely offline, causing Solis to rely exclusively on outbound deal sourcing or standard broker networks. They needed a high-fidelity organic distribution channel that positioned them as the primary capital source for climate tech.",
    research: "We analyzed 50 climate-focused VCs on LinkedIn and Twitter. 90% published generic news updates, deal announcements, or press release copy. There was an open category-of-one positioning gap for raw, data-backed analytical breakdowns of energy grid economics written directly by an investor.",
    strategy: "Transition the founder from a passive observer to an industry commentator. We created a system to extract their internal partner memos and transform them into public-facing thought leadership essays.",
    creativeDirection: "High-contrast, data-dense, minimalist typography layout. No generic stock graphics. Instead, clean custom charts and executive portraits in moody black and white.",
    messaging: "From 'We invest in green tech' to 'Architecting the infrastructure that survives the transition.' The narrative tone was calibrated to be academic, authoritative, yet approachable.",
    execution: "A 6-month campaign: 2 deep-dive essay publications on Medium/Substack, and 3 structured weekly LinkedIn breakdowns focusing on deal flow analysis, market failures, and capital distribution mechanics.",
    results: {
      metrics: [
        { label: "LinkedIn Impressions", value: "12M+" },
        { label: "Substack Subscribers", value: "18,400" },
        { label: "LPs Sourced Directly", value: "3" },
        { label: "Inbound Pitch Deck Increase", value: "+34%" }
      ],
      statement: "Within 6 months, the partner received direct invitations to brief COP advisory panels and was cited in major climate tech newsletters."
    },
    beforeAfter: {
      before: "A ghost-town profile with 1,200 connections, sharing corporate deal notices that averaged 5 likes.",
      after: "An industry hub with 28,000+ followers, generating over 100 organic profile visits daily from clean-tech founders."
    },
    lessons: "Depth will always outperform volume. Calibration of tone is key when talking to technical founders; they spot generic copy instantly."
  },
  {
    id: "case-2",
    client: "Aether AI",
    tag: "Website Messaging & Content Audit",
    title: "Rewriting the enterprise AI narrative for a $50M Series B expansion.",
    overview: "Aether AI provides machine learning pipeline orchestration software for security-conscious enterprise teams in finance and healthcare.",
    challenge: "Despite raising a successful Series B, the sales cycle remained long (8+ months) because their website used confusing, hyper-technical jargon that average buyers failed to comprehend.",
    research: "Conducted 12 interviews with current clients. We discovered that while engineers bought the tool for its 'auto-scaling orchestration capabilities', decision-makers approved it because it 'cut compliance audit prep times from weeks to minutes.'",
    strategy: "A complete overhaul of the homepage, product landing pages, and sales decks. Reframe the value proposition away from raw feature lists to executive risk mitigation and cost containment.",
    creativeDirection: "Clean, ultra-premium editorial layouts reminiscent of Apple and Linear. Generous spacing, large modern sans-serif headings, and interactive interactive product diagrams.",
    messaging: "From 'An automated Kubernetes pipeline scheduler' to 'The enterprise standard for secure, compliant machine learning orchestrations.'",
    execution: "Developed a 45-page messaging house, re-wrote the top 5 traffic pages on the website, and created a standard sales-enablement deck format for outbound representatives.",
    results: {
      metrics: [
        { label: "Homepage Demo Conversions", value: "+42%" },
        { label: "Average Sales Cycle Reduction", value: "-18 Days" },
        { label: "Customer Acquisition Cost", value: "-14%" }
      ],
      statement: "The rewritten copy aligned developer buy-in with VP-level business goals, removing the primary friction point in sales meetings."
    },
    beforeAfter: {
      before: "A dense, black-themed website filled with overlapping code snippets and highly generic claims of 'Next-Gen AI'.",
      after: "A clean, white editorial page detailing precise compliance alignments, security certifications, and high-fidelity product previews."
    },
    lessons: "Always speak to the person who signs the check, not just the developer who writes the code. Translate technical capability into business security."
  }
];

export default function Work() {
  const [activeStudy, setActiveStudy] = useState("case-1");

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-24 md:py-32 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Case Studies & Impact
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-[#111111] mt-6 mb-8 leading-tight">
                Case studies of strategic narrative alignment.
              </h1>
              <p className="text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed">
                Explore the research, deep strategic frameworks, and exact copywriting execution that transformed these brands into category benchmarks.
              </p>
            </div>
          </div>
        </section>

        {/* WORK TABS */}
        <section className="py-8 bg-[#FCFBF8] border-t border-b border-[#EBEAE5]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex gap-8">
              {caseStudies.map((study) => (
                <button
                  key={study.id}
                  onClick={() => setActiveStudy(study.id)}
                  className={`text-xs uppercase tracking-widest py-3 border-b-2 font-medium transition-all ${
                    activeStudy === study.id
                      ? "border-[#C46B48] text-[#111111]"
                      : "border-transparent text-[#5F6368] hover:text-[#111111]"
                  }`}
                >
                  {study.client}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ACTIVE CASE STUDY DETAIL */}
        <section className="py-16 md:py-24 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            {caseStudies.map((study) => {
              if (study.id !== activeStudy) return null;
              return (
                <div key={study.id} className="animate-fade-in-up">
                  
                  {/* Overview Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                    <div className="lg:col-span-8">
                      <span className="text-[10px] uppercase tracking-widest text-[#C8A45C] block mb-2 font-semibold">
                        {study.tag}
                      </span>
                      <h2 className="font-serif text-3xl md:text-4xl text-[#111111] mb-6 leading-snug">
                        {study.title}
                      </h2>
                      <p className="text-base text-[#5F6368] font-light leading-relaxed font-sans mb-8">
                        {study.overview}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
                        <div>
                          <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-2">The Challenge</h4>
                          <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.challenge}</p>
                        </div>
                        <div>
                          <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-2">The Research</h4>
                          <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.research}</p>
                        </div>
                      </div>
                    </div>

                    {/* Sidebar Metrics */}
                    <div className="lg:col-span-4 bg-[#F5F4F0] p-8 border border-[#EBEAE5]">
                      <h3 className="text-xs uppercase tracking-widest text-[#111111] font-semibold mb-6">Verified Outcomes</h3>
                      <div className="grid grid-cols-2 gap-y-8 gap-x-4 mb-6">
                        {study.results.metrics.map((m) => (
                          <div key={m.label}>
                            <span className="block font-serif text-3xl text-[#C46B48]">{m.value}</span>
                            <span className="text-[10px] uppercase tracking-widest text-[#5F6368]">{m.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="h-[1px] w-full bg-[#EBEAE5] mb-6" />
                      <p className="text-xs text-[#5F6368] leading-relaxed italic">
                        "{study.results.statement}"
                      </p>
                    </div>
                  </div>

                  {/* Before/After Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 bg-[#F5F4F0] p-8 border border-[#EBEAE5] font-sans">
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-red-700 font-bold mb-2">Original State</h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.beforeAfter.before}</p>
                    </div>
                    <div>
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-2">Architected State</h4>
                      <p className="text-xs text-[#111111] leading-relaxed font-light">{study.beforeAfter.after}</p>
                    </div>
                  </div>

                  {/* Methodology Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 font-sans">
                    <div className="border-t border-[#EBEAE5] pt-6">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C8A45C] font-bold mb-2">01 / Strategy</h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.strategy}</p>
                    </div>
                    <div className="border-t border-[#EBEAE5] pt-6">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C8A45C] font-bold mb-2">02 / Creative Direction</h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.creativeDirection}</p>
                    </div>
                    <div className="border-t border-[#EBEAE5] pt-6">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C8A45C] font-bold mb-2">03 / Messaging & Execution</h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">{study.execution}</p>
                    </div>
                  </div>

                  {/* Lessons Learned */}
                  <div className="border border-[#C46B48] p-8 bg-[#FCFBF8] font-sans">
                    <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-2">Key Lesson Learned</h4>
                    <p className="text-sm text-[#111111] font-light leading-relaxed">
                      {study.lessons}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-24 bg-[#111111] text-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-serif text-[#FCFBF8] max-w-2xl leading-snug">
              Construct a similar narrative system for your brand.
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-8 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C8A45C] transition-colors mt-6 font-medium"
            >
              Get In Touch
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
