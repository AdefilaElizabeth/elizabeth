"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight } from "lucide-react";

const timelineEvents = [
  {
    year: "Aug 2023 - Oct 2024",
    title: "Jobberman Nigeria. Intership",
    description: "Content creation.",
  },
  {
    year: "Sep 2024 - Aug 2025",
    title: "Content Strategist - Shenke Cosmetics",
    description: "Created engaging marke Created engaging marketing and social media copy for beauty products, Developed persuasive content that improved audience engagement and brand visibility, Maintained consistent brand voice across campaigns.",
  },
  {
    year: "Oct 2024 - Nov 2025",
    title: "Content Writer - Cosmetology LTD. Freelance",
    description: "Crafted compelling product descriptions, service pages, and promotional content tailored to the beauty and skincare audience.",
  },
  {
    year: "Sep 2025 - Dec 2025",
    title: "Big Joe Solar Technology. Freelance Content Strategist",
    description: "Wrote educational and promotional content on renewable energy solutions, Simplified technical concepts into engaging blog and social media content, Supported brand awareness through content creation and research",
  },
  {
    year: "Sep 2024 - Present",
    title: "Monipoint Nigeria. Business Relationship Manager",
    description: "At Moniepoint Microfinance Bank, I help business owners start and use Moniepoint services.  I build strong relationships by supporting customers and solving their problems.  My goal is to help businesses grow while increasing Moniepoint’s usage.",
  },
  {
    year: "Jul 2025 - Present",
    title: "AIDLEARN ANALYTICS - Freelance Content Writer",
    description: "As a volunteer at Aidlearn Analytics Institute, I contribute to the growth of the brand by: Writing compelling and strategic copy for marketing, promotions, and educational content.Supporting curriculum development by crafting syllabuses that align with learning goals and student needs. Assisting in class coordination through accurate attendance tracking and session organization.",
  },
];

const manifestoStatements = [
  "I believe stories outperform sales pitches.",
  "I believe clarity creates confidence.",
  "I believe visibility should feel authentic, not manufactured.",
  "I believe people don't connect with abstract corporate entities; they connect with people.",
  "I believe content should build trust before asking for attention.",
];

const strategicSkills = [
  "Content Strategy",
  "Brand Storytelling",
  "Personal Branding",
  "LinkedIn Strategy",
  "Newsletter Writing",
  "Messaging & Positioning"
];

const technicalProficiency = [
  "Canva",
  "Google Docs & Microsoft Word",
  "Notion",
  "ChatGPT & AI Writing Tools",
  "Grammarly",
  "Google Analytics (Basic)",
  "SEO Fundamentals"
];

const professionalStrengths = [
  "Strategic Thinking",
  "Audience Research",
  "Storytelling",
  "Content Planning",
  "Communication",
  "Collaboration",
  "Project Management",
  "Client Relationship Management"
];

export default function About() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO STORY SECTION */}
        <section className="py-12 md:py-24 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                The Narrative Origin
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-[#111111] mt-6 mb-12 leading-[1.1]">
                Every memorable brand begins with a memorable story.
              </h1>
              
              <div className="h-[1px] w-full bg-[#EBEAE5] mb-12" />
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 flex flex-col gap-6 text-base text-[#5F6368] font-light leading-relaxed font-sans">
                  <p>
                    Hi, I'm <strong>Elizabeth Adefila</strong>. Most experts have a story worth telling, they just don't know how to tell it strategically. That's what I fix.
                  </p>
                  <p>
                    As a <strong>Content Strategist and Brand Storyteller</strong> (also known as The Visibility Architect), I help coaches and founders turn their stories into visibility, trust, and paying clients.
                  </p>
                  
                  {/* Pull Quote */}
                  <blockquote className="my-8 border-l-2 border-[#C46B48] pl-6 font-serif text-xl italic text-[#111111]">
                    "I believe every brand has a story worth telling. My job is to help you tell yours with clarity and strategy, so it becomes the reason people remember, trust, and choose you."
                  </blockquote>

                  <p>
                    Traditional marketing tactics often focus on shouting louder. I focus on speaking clearer. True authority is not about social media volume; it's about strategic positioning that turns your unique expertise into an undeniable asset.
                  </p>
                  <p>
                    By architecting clear, story-driven content systems, we build authentic digital presence that establishes immediate credibility and converts audience attention into high-value relationships.
                  </p>
                </div>
                
                {/* Secondary Info Column */}
                <div className="md:col-span-4 flex flex-col gap-8 bg-[#F5F4F0] p-8 border border-[#EBEAE5]">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#5F6368] block mb-2 font-semibold">Focus Areas</span>
                    <ul className="text-xs flex flex-col gap-2 text-[#111111] font-medium">
                      <li>&bull; Executive positioning</li>
                      <li>&bull; Narrative design & copywriting</li>
                      <li>&bull; Content distribution systems</li>
                      <li>&bull; Founder personal branding</li>
                    </ul>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#5F6368] block mb-2 font-semibold">Design Philosophy</span>
                    <p className="text-xs text-[#5F6368] leading-relaxed">
                      Deep editorial styling, classic layout principles, heavy focus on semantic value, avoiding algorithmic templates.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PERSONAL MANIFESTO */}
        <section className="py-12 md:py-24 bg-[#F5F4F0] border-t border-b border-[#EBEAE5]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block text-center mb-12">
                Our Manifesto
              </span>
              
              <div className="flex flex-col gap-12">
                {manifestoStatements.map((statement, idx) => (
                  <div key={idx} className="flex gap-6 items-start">
                    <span className="font-serif text-lg text-[#C8A45C] italic shrink-0 pt-0.5">I believe</span>
                    <h3 className="font-serif text-2xl md:text-3xl text-[#111111] leading-snug">
                      {statement.replace("I believe ", "")}
                    </h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS AND EXPERTISE */}
        <section className="py-12 md:py-24 bg-[#FCFBF8] border-b border-[#EBEAE5]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-12">
                Skills & Expertise
              </span>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Strategic Skills */}
                <div className="flex flex-col gap-6">
                  <h3 className="font-serif text-2xl text-[#111111] border-b border-[#EBEAE5] pb-4">
                    Strategic Skills
                  </h3>
                  <ul className="flex flex-col gap-3 font-sans text-sm text-[#5F6368] font-light">
                    {strategicSkills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="size-1.5 bg-[#C46B48] rounded-full shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Proficiency */}
                <div className="flex flex-col gap-6">
                  <h3 className="font-serif text-2xl text-[#111111] border-b border-[#EBEAE5] pb-4">
                    Technical Proficiency
                  </h3>
                  <ul className="flex flex-col gap-3 font-sans text-sm text-[#5F6368] font-light">
                    {technicalProficiency.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="size-1.5 bg-[#C8A45C] rounded-full shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Professional Strengths */}
                <div className="flex flex-col gap-6">
                  <h3 className="font-serif text-2xl text-[#111111] border-b border-[#EBEAE5] pb-4">
                    Professional Strengths
                  </h3>
                  <ul className="flex flex-col gap-3 font-sans text-sm text-[#5F6368] font-light">
                    {professionalStrengths.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="size-1.5 bg-[#111111] rounded-full shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TIMELINE OF HER JOURNEY */}
        <section className="py-12 md:py-24 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-12">
                The Journey Architecture
              </span>
              
              <div className="flex flex-col gap-12 border-l border-[#EBEAE5] pl-6 md:pl-10">
                {timelineEvents.map((event) => (
                  <div key={event.title} className="relative group">
                    {/* Circle marker on line */}
                    <div className="absolute -left-[31px] md:-left-[47px] top-1.5 size-2 bg-[#C46B48] rounded-full group-hover:scale-125 transition-transform duration-300" />
                    
                    <span className="text-xs font-mono text-[#C8A45C] tracking-widest block mb-2">
                      {event.year}
                    </span>
                    <h3 className="font-serif text-xl text-[#111111] mb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#5F6368] font-light leading-relaxed max-w-2xl font-sans">
                      {event.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-12 bg-[#111111] text-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center flex flex-col items-center gap-6">
            <h2 className="text-4xl md:text-5xl font-serif text-[#FCFBF8] max-w-2xl leading-snug">
              Work with the architect who designs how leaders speak.
            </h2>
            <p className="text-xs uppercase tracking-widest text-[#C8A45C] mt-2 font-semibold">
              limited advisorship availability per quarter
            </p>
            <Link
              href="/work-with-elizabeth"
              className="inline-flex items-center gap-1.5 px-8 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C8A45C] transition-colors mt-6 font-medium"
            >
              Book Discovery Call
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
