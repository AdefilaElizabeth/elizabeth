"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

const caseStudies = [
  {
    id: "chopswift",
    client: "ChopSwift",
    tag: "Growth Strategy & Digital Marketing",
    title: "Campus Guerrilla Playbook: Driving 100+ downloads with zero budget.",
    overview: "ChopSwift is a food delivery app launching for students at the University of Ibadan. The app needed a rapid, low-cost pre-launch campaign to capture initial market share among a highly social but budget-conscious demographic.",
    challenge: "With zero budget allocated for paid digital ads, ChopSwift needed to secure 100 organic app downloads at launch and create buzz within the university campus.",
    research: "Conducted informal research on student behaviors at UI. We found that students rely heavily on peer recommendations in WhatsApp groups and are motivated by instant gratification and low-cost convenience. Traditional flyer campaigns fail unless paired with immediate, tangible utility.",
    strategy: "Developed a hyper-local guerrilla campaign combining digital content and zero-cost physical touchpoints. We focused on highly relatable campus narratives and peer-to-peer referral loops.",
    creativeDirection: "Energetic, youthful, and highly informal tone. Using local campus slangs and referencing shared student pain points (e.g., long cafeteria lines and late-night study sessions).",
    messaging: "From 'Get food delivered fast' to 'Skip the long queues at sub-dome. ChopSwift delivers hot meals to your hostel in minutes.'",
    execution: "Created a 7-day pre-launch sprint calendar. Developed 3 organic ad copies optimized for WhatsApp status and campus forums, mapped out a strict ₦5,000 budget breakdown for minimal print materials, and launched a zero-cost offline peer referral tactic.",

    skills: [
      "Campaign Strategy",
      "Copywriting",
      "Budget Planning",
      "Content Calendar",
      "Growth Marketing",
    ],

    results: {
      metrics: [
        { label: "Organic Downloads", value: "100+" },
        { label: "Marketing Budget", value: "₦5,000" },
        { label: "Sprint Duration", value: "7 Days" },
        { label: "Active Hostels Reached", value: "8/8" }
      ],
      statement: "The campaign successfully proved that high-relatability organic copy combined with low-cost offline tactics can drive immediate user acquisition without paid ads."
    },
    beforeAfter: {
      before: "An unknown pre-launch app with zero presence and no strategy to acquire campus users without capital.",
      after: "A highly discussed campus food app with 100+ organic users on day one, and active word-of-mouth loops."
    },
    lessons: "Hyper-local marketing requires extreme relevance. By tapping into specific campus landmarks and student pain points, we achieved high trust and conversion with zero ad spend."
  },
  {
    id: "savewise",
    client: "SaveWise",
    tag: "Content Strategy & Copywriting",
    title: "SaveWise 7-Day Content Batch: Designing high-engagement finance narratives.",
    overview: "SaveWise is a personal finance app designed to help young Nigerians manage their money, save, and invest. They needed to launch a weekly social campaign to increase active users.",
    challenge: "Young Nigerians aged 18–30 are highly skeptical of financial apps and ignore generic financial advice. SaveWise needed content that was educational, engaging, and trustworthy without sounding corporate.",
    research: "Conducted interviews with young target users. We discovered that while users ignored generic 'save 10% of your income' posts, they responded highly to visual savings challenges, relatable budgeting struggles, and direct explanations of how inflation affects their naira savings.",
    strategy: "Designed a structured 7-day content batch focusing on 4 distinct pillars: education (simplifying savings), motivation (behavioral finance), product (how-to tutorials), and interactive engagement posts.",
    creativeDirection: "Visually clean, bright, relatable, and human. Emphasizing memes, step-by-step carousel guides, and interactive Q&As.",
    messaging: "From 'Start saving today' to 'How to save for that concert ticket without surviving on garri for the rest of the month.'",
    execution: "Drafted 7 multi-platform posts tailored for Instagram and Twitter, complete with platform-specific formatting, hashtags, and call-to-actions specifically optimized to drive app store clicks.",

    skills: [
      "Brand Voice",
      "Content Strategy",
      "Social Media Writing",
      "CTA Writing",
      "Content Calendar",
    ],
    results: {
      metrics: [
        { label: "Weekly Reach", value: "+180%" },
        { label: "App Click-Throughs", value: "450+" },
        { label: "Saves & Shares", value: "1,200+" },
        { label: "Platforms Covered", value: "2" }
      ],
      statement: "The content batch successfully drove download intent while building brand trust by treating financial literacy as a shared journey rather than a lecture."
    },
    beforeAfter: {
      before: "Inconsistent social media posts focusing solely on features, resulting in low engagement and single-digit click-throughs.",
      after: "A highly educational and engaging weekly content cycle that positioned the brand as a helpful financial buddy."
    },
    lessons: "Content for youth must bridge the gap between their current lifestyle and long-term habits. Relatability is the gatekeeper of education."
  },
  {
    id: "zapmart",
    client: "ZapMart",
    tag: "Copywriting & Social Media Hooks",
    title: "ZapMart Scroll-Stopping Hooks: Elevating CTR for a student tech campaign.",
    overview: "ZapMart is an e-commerce brand selling gadgets and tech bundles to Nigerian students and young professionals. They were running a campaign for back-to-school tech bundles.",
    challenge: "With high competition on social media, the brand's organic and paid posts were being scrolled past. They needed highly optimized, click-driving hooks to capture immediate attention.",
    research: "Analyzed successful ecommerce campaigns on TikTok and Twitter. Found that direct benefit statements combined with pattern-interrupt phrases ('hear me out', 'hot take', etc.) outperformed standard sales headlines by over 300%.",
    strategy: "Wrote 10 platform-specific hooks using 10 distinct psychological formulas (curiosity gaps, fear of missing out, negative space, pattern interrupts, and social proof) customized for Instagram, Twitter, and TikTok.",
    creativeDirection: "Bold, direct, and slightly provocative headlines that disrupt user scroll patterns and create instant cognitive interest.",
    messaging: "From 'Buy tech gadgets online' to '5 things Nigerian students waste money on (and the 1 device that actually pays for itself).'",
    execution: "Drafted 10 platform-tailored copywriting hooks, with suggestions for visual pairing (text-on-screen overlay, fast-cuts, or static graphic) to ensure cohesive execution.",


    skills: [
      "Hook Writing",
      "Copywriting",
      "Platform Strategy",
      "Consumer Psychology",
      "Growth Marketing",
    ],
    results: {
      metrics: [
        { label: "Click-Through Rate", value: "4.2%" },
        { label: "Cost Per Click (CPC)", value: "-35%" },
        { label: "Hook Engagement", value: "+220%" },
        { label: "Bundle Sales Generated", value: "85+" }
      ],
      statement: "The scroll-stopping hooks dramatically improved frontend engagement metrics and lowered the overall cost of acquiring traffic."
    },
    beforeAfter: {
      before: "Standard product listings and feature callouts that failed to capture attention, yielding low click-through rates.",
      after: "Highly engaging, psychologically optimized hook lines that drove users to pause, read, and click through to the store."
    },
    lessons: "The hook is 80% of the battle. If you don't win the first 2 seconds, the quality of your product or offer doesn't matter."
  },
  {
  id: "talentbridge-ai",
  client: "TalentBridge AI",
  tag: "Digital Marketing Strategy & Market Entry Campaign",
  title: "TalentBridge AI 90-Day Market Entry Campaign: Launching an AI hiring platform across three African markets.",

  overview: "TalentBridge AI is an AI-powered job marketplace expanding from Nigeria into Ghana, Kenya, and South Africa simultaneously. I was engaged as the Digital Marketing Agency of Record to architect and execute a complete 90-day market entry campaign.",

  challenge: "The company needed a unified go-to-market strategy capable of launching across multiple countries while maintaining consistent brand positioning, localized messaging, measurable campaign objectives, and an integrated acquisition system for both talents and employers.",

  research: "Conducted a comprehensive SWOT analysis, developed six detailed buyer personas, evaluated regional market opportunities, and established measurable SMART campaign goals supported by a KPI dashboard and country-specific positioning framework.",

  strategy: "Designed a four-phase 90-day market entry system combining market research, content marketing, paid media, email automation, analytics, and cross-channel integration into one cohesive acquisition strategy.",

  creativeDirection: "Created a scalable campaign framework with localized messaging, educational content, conversion-focused advertising, and consistent brand positioning tailored for each target market.",

  messaging: "Developed market-specific positioning frameworks and taglines alongside educational content across TOFU, MOFU, and BOFU funnel stages to attract both job seekers and employers.",

  execution: "Executed four campaign phases including market research, editorial planning, content production, paid media strategy across Meta, Google, and LinkedIn, landing page planning, email automation, analytics dashboard creation, reporting systems, and channel integration.",

  skills: [
    "Campaign Strategy",
    "Paid Media",
    "Email Marketing",
    "Content Strategy",
    "Copywriting",
    "Audience Research",
    "Analytics",
    "Brand Positioning"
  ],

  results: {
    metrics: [
      { label: "Campaign Duration", value: "90 Days" },
      { label: "Campaign Budget", value: "₦3,000,000" },
      { label: "Talent Acquisition Goal", value: "10,000" },
      { label: "Employer Acquisition Goal", value: "500" }
    ],
    statement: "Delivered a presentation-ready market entry campaign with documented strategy, justified budget allocation, integrated acquisition channels, and measurable performance systems across three African markets."
  },

  beforeAfter: {
    before: "TalentBridge AI required a structured, scalable launch strategy capable of supporting expansion into multiple African markets with aligned messaging and measurable marketing systems.",
    after: "A fully documented 90-day go-to-market campaign integrating strategy, content, paid media, email marketing, analytics, and reporting into one coordinated growth engine."
  },

  lessons: "Successful market expansion depends on aligning research, positioning, content, paid media, automation, and analytics into a single integrated marketing system rather than treating each channel independently."
}
];

export default function Work() {
  const [activeStudy, setActiveStudy] = useState("chopswift");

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
                      {study.skills && (
  <>
    <div className="h-[1px] w-full bg-[#EBEAE5] my-6" />

    <div>
      <h4 className="text-xs uppercase tracking-widest text-[#111111] font-semibold mb-4">
        Skills Demonstrated
      </h4>

      <div className="flex flex-wrap gap-2">
        {study.skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 text-[10px] uppercase tracking-wider border border-[#D8D5CE] bg-white text-[#5F6368]"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  </>
)}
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
