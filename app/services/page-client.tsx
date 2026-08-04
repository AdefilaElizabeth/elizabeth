"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowUpRight, HelpCircle, Layers, Award, Target } from "lucide-react";
import { useState } from "react";

const services = [
  {
    id: "positioning",
    title: "Brand Positioning & Messaging House",
    subtitle: "Define your market category-of-one positioning.",
    problem: "Founders frequently struggle to articulate their value succinctly, leading to generic market messaging that dilutes premium pricing power.",
    approach: "A thorough competitive audit and executive positioning session to establish your core narrative values, brand differentiators, and target client personas.",
    deliverables: [
      "Bespoke Messaging Framework Document",
      "Category-of-One Core Value Proposition",
      "Unified Elevator Pitch & Founder Story Arc",
      "Competitive Position Playbook"
    ],
    outcome: "Immediate clarity on marketing copy, allowing you to consistently command premium pricing and confidently reject bad-fit clients."
  },
  {
    id: "linkedin",
    title: "LinkedIn Personal Branding & Thought Leadership",
    subtitle: "Establish an authentic executive voice that drives lead flow.",
    problem: "Traditional executive posting sounds robotic, corporate, and fails to drive actual business value or relationship conversion.",
    approach: "Developing signature thought pillars based on your expertise, drafting premium insights, and setting up distribution habits that target decision-makers.",
    deliverables: [
      "Personal Positioning Audit",
      "LinkedIn Profile Optimization (Full Rewrite)",
      "4 Signature Content Pillars",
      "12 High-Value Written Posts per Month",
      "Comment Strategy & Networking Guide"
    ],
    outcome: "Consistent, authority-driven digital footprint placing you in front of founders, investors, and potential partners daily."
  },
  {
    id: "content-strategy",
    title: "Content Strategy & Editorial Systems",
    subtitle: "Build scalable long-form assets and newsletters.",
    problem: "Creating content ad-hoc leads to burnout, inconsistent messaging, and zero measurable brand trust build-up over time.",
    approach: "Architecting a repeatable, structured editorial schedule mapping high-quality long-form articles, newsletters, and micro-content.",
    deliverables: [
      "6-Month Editorial Calendar",
      "Newsletter Structure & Templates",
      "SEO Target Map & Long-Form Outline Systems",
      "Repurposing Playbook (Long-form to Social)"
    ],
    outcome: "A self-sustaining content engine that builds long-term organic authority and educates your prospects before they book a call."
  },
  {
    id: "content-audit",
    title: "The Content & Authority Audit",
    subtitle: "A comprehensive review of your active brand narrative.",
    problem: "Wasting time and capital on marketing materials without knowing which assets actually build trust and which are turning prospects away.",
    approach: "A deep qualitative review of your website, newsletters, social channels, and public decks to locate messaging inconsistencies and opportunities.",
    deliverables: [
      "Audit Scorecard & Analysis Document",
      "3 Immediate Quick-Wins Recommendation",
      "Voice & Tone Calibration Report",
      "Video Walkthrough of Audit Findings"
    ],
    outcome: "A clear roadmap showing exactly what copy to rewrite, what content to retire, and where to double-down on strategic messaging."
  },
  {
  id: "newsletter-writing",
  title: "Newsletter Writing",
  subtitle: "Stay top-of-mind with strategic, value-driven emails.",
  problem: "Most newsletters either sound promotional or are sent inconsistently, causing subscribers to disengage and forget your brand.",
  approach: "Crafting engaging newsletters with clear messaging, storytelling, and consistent publishing rhythms that nurture trust and encourage action.",
  deliverables: [
    "Monthly Newsletter Content",
    "Email Content Calendar",
    "Subject Line Optimization",
    "Call-to-Action Strategy",
    "Audience Engagement Framework"
  ],
  outcome: "An email newsletter your audience actually looks forward to, building stronger relationships, increasing engagement, and generating repeat opportunities."
},
{
  id: "blog-writing",
  title: "Blog Writing",
  subtitle: "SEO-friendly articles that build authority and attract ideal clients.",
  problem: "Publishing random blog posts without strategy rarely improves search rankings or positions you as an industry expert.",
  approach: "Writing research-backed, SEO-optimized articles aligned with your audience's questions and business goals, creating a growing library of evergreen content.",
  deliverables: [
    "SEO Blog Articles",
    "Keyword & Topic Research",
    "Content Briefs",
    "Internal Linking Strategy",
    "Meta Titles & Descriptions"
  ],
  outcome: "A consistent stream of high-value content that improves search visibility, establishes authority, and attracts qualified organic traffic."
},
{
  id: "client-attraction-systems",
  title: "Client Attraction Systems",
  subtitle: "Turn visibility into predictable client inquiries.",
  problem: "Many businesses create content consistently but lack a system that converts attention into qualified leads and booked conversations.",
  approach: "Designing a strategic client journey that connects content, lead magnets, email nurturing, and conversion-focused touchpoints into one seamless system.",
  deliverables: [
    "Lead Generation Funnel",
    "Lead Magnet Strategy",
    "Landing Page Messaging",
    "Email Nurture Sequence",
    "Conversion Journey Blueprint"
  ],
  outcome: "A repeatable client acquisition system that transforms audience attention into consistent inquiries, qualified leads, and long-term business growth."
},
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-24 md:py-32 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Strategic Offerings
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-[#111111] mt-6 mb-8 leading-tight">
                Strategic narrative solutions for category leaders.
              </h1>
              <p className="text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed">
                I do not sell words or hourly writing packages. I design the core positioning systems and authority frameworks that build long-term enterprise value.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES CONTAINER */}
        <section className="py-16 md:py-24 bg-[#FCFBF8] border-t border-[#EBEAE5]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col gap-16">
              {services.map((service, idx) => (
                <div
                  key={service.id}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`border border-[#EBEAE5] p-8 md:p-12 transition-all duration-500 ${
                    hoveredIndex === idx ? "bg-[#F5F4F0] border-[#C46B48]" : "bg-transparent"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8 border-b border-[#EBEAE5] pb-8">
                    <div>
                      <span className="text-xs font-mono text-[#C8A45C] block mb-2">0{idx + 1}</span>
                      <h2 className="font-serif text-3xl text-[#111111]">{service.title}</h2>
                      <p className="text-sm text-[#5F6368] italic mt-1 font-sans">{service.subtitle}</p>
                    </div>
                    <Link
                      href={`/work-with-elizabeth?service=${service.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#111111] text-xs uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-[#FCFBF8] transition-colors rounded-none font-medium self-start"
                    >
                      Inquire
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
                    {/* The Problem */}
                    <div className="lg:col-span-3">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-3 flex items-center gap-1">
                        <HelpCircle className="size-3.5" /> Problem
                      </h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">
                        {service.problem}
                      </p>
                    </div>

                    {/* The Approach */}
                    <div className="lg:col-span-3">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-3 flex items-center gap-1">
                        <Target className="size-3.5" /> Approach
                      </h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">
                        {service.approach}
                      </p>
                    </div>

                    {/* Deliverables */}
                    <div className="lg:col-span-3">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-3 flex items-center gap-1">
                        <Layers className="size-3.5" /> Deliverables
                      </h4>
                      <ul className="text-xs text-[#111111] flex flex-col gap-1.5 font-medium">
                        {service.deliverables.map((item, index) => (
                          <li key={index}>&bull; {item}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Expected Outcome */}
                    <div className="lg:col-span-3">
                      <h4 className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold mb-3 flex items-center gap-1">
                        <Award className="size-3.5" /> Expected Outcome
                      </h4>
                      <p className="text-xs text-[#5F6368] leading-relaxed font-light">
                        {service.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WORK WITH ME CTA */}
        <section className="py-24 bg-[#111111] text-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-serif text-[#FCFBF8] max-w-2xl leading-snug">
              Ready to construct a strategy tailored to your business goals?
            </h2>
            <Link
              href="/work-with-elizabeth"
              className="inline-flex items-center gap-1.5 px-8 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C8A45C] transition-colors mt-6 font-medium"
            >
              Request Advisory Proposal
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
