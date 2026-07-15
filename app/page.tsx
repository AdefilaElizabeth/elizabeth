"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, ArrowUpRight, Play, ChevronRight, FileText } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

// Mock client logos styled elegantly
const clientLogos = [
  { name: "Aether", logo: "ÆTHER" },
  { name: "Solis", logo: "SOLIS" },
  { name: "Lumen Corp", logo: "LUMEN" },
  { name: "Kora", logo: "KORA" },
  { name: "Vertex", logo: "VERTEX" },
  { name: "Nordic", logo: "NORDIC" },
];

const frameworkSteps = [
  {
    step: "01",
    name: "Discover",
    description: "Deep dive into your founding story, hidden value, and market realities.",
    details: "We start by uncovering the foundational narrative assets that differentiate you from competitors.",
  },
  {
    step: "02",
    name: "Clarify",
    description: "Synthesize scattered ideas into a singular, cohesive brand vision.",
    details: "Strip away the noise to isolate the core messages that resonate with high-value audiences.",
  },
  {
    step: "03",
    name: "Position",
    description: "Align your expertise with the exact needs of your premium client base.",
    details: "Establish a category-of-one positioning that makes your offering a natural luxury choice.",
  },
  {
    step: "04",
    name: "Narrate",
    description: "Architect the storytelling systems and narrative pillars.",
    details: "Develop signature story assets and client transformation paths that educate and convert.",
  },
  {
    step: "05",
    name: "Create",
    description: "Draft high-fidelity articles, bios, website copy, and newsletter formats.",
    details: "Craft every word to reflect the strategic goals, ensuring premium voice consistency.",
  },
  {
    step: "06",
    name: "Amplify",
    description: "Distribute across key channels (LinkedIn, Medium, podcasts, press).",
    details: "Build dynamic organic systems that ensure your message reaches industry decision-makers.",
  },
  {
    step: "07",
    name: "Convert",
    description: "Convert attention into booked discovery calls and strategic partnerships.",
    details: "Implement low-friction call-to-actions and trust systems that lead prospects directly to you.",
  },
];

const caseStudies = [
  {
    id: "chopswift",
    client: "ChopSwift",
    tag: "Growth Strategy & Digital Marketing",
    title: "Campus Guerrilla Playbook: Driving 100+ downloads with zero budget.",
    challenge: "A food delivery app targeting University of Ibadan students needed pre-launch momentum and organic user acquisition with zero ad budget.",
    strategy: "Developed a hyper-local guerrilla playbook featuring 3 organic ad copies, a 7-day sprint calendar, a ₦5,000 print budget breakdown, and zero-cost offline tactics.",
    result: "Secured 100+ organic app downloads on launch day through hyper-targeted student referral loops.",
  },
  {
    id: "savewise",
    client: "SaveWise",
    tag: "Content Strategy & Copywriting",
    title: "SaveWise 7-Day Content Batch: Designing high-engagement finance narratives.",
    challenge: "A personal finance app targeting young Nigerians (18–30) needed to build brand trust and drive downloads across Instagram and Twitter.",
    strategy: "Created a structured 7-day content batch covering educational, motivational, product, and engagement content designed to match the target audience's tone.",
    result: "Drove record-high app downloads and established a highly relatable, consistent brand voice.",
  },
  {
    id: "zapmart",
    client: "ZapMart",
    tag: "Copywriting & Social Media Hooks",
    title: "ZapMart Scroll-Stopping Hooks: Elevating CTR for a student tech campaign.",
    challenge: "An ecommerce brand selling tech gadgets to young Nigerians needed to stop scrolls and drive clicks for a student bundle campaign.",
    strategy: "Wrote 10 platform-specific hooks across Instagram, Twitter, and TikTok utilizing 10 different psychological copywriting formulas.",
    result: "Stopped the scroll and dramatically increased click-through rates and high-intent landing page traffic.",
  },
];

const testimonials = [
  {
    quote: "Elizabeth doesn't just write copy; she extracts the soul of your business and presents it in a way that makes you impossible to ignore. Working with her is a transformation.",
    author: "Nwadi Osita",
    role: "CEO of Shenke Cosmetics",
  },
  {
    quote: "Before working with Elizabeth, our brand felt scattered. She gave us a clear voice, a magnetic message, and a content blueprint that actually brings enterprise clients to our door.",
    author: "Ogunmade Peter",
    role: "Founder of Big Solar Technology",
  },
];

export default function Home() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden py-12 md:py-24 border-b border-[#EBEAE5] bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Text Area */}
              <div className="lg:col-span-7 flex flex-col items-start gap-8 z-10">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                  Content Strategist & Brand Storyteller
                </span>
                <h1 className="text-5xl md:text-7xl font-serif text-[#111111] leading-[1.08] tracking-tight">
                  Visibility isn't luck.<br />
                  <span className="italic text-[#C8A45C]">It's intentionally</span><br />
                  architected.
                </h1>
                <p className="text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed max-w-xl">
                  Most experts have a story worth telling, they just don't know how to tell it strategically. That's what I fix. As a Content Strategist and Brand Storyteller, I help coaches and founders turn their stories into visibility, trust, and paying clients.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-2">
                  <Link
                    href="/work-with-elizabeth"
                    className="inline-flex items-center justify-center px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium"
                  >
                    Work With Me
                  </Link>
                  <Link
                    href="/work"
                    className="inline-flex items-center justify-center px-8 py-4 border border-[#111111] text-xs uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-[#FCFBF8] transition-colors duration-300 font-medium"
                  >
                    Explore My Work
                  </Link>
                </div>
              </div>

              {/* Visual Portrait Placeholder with Soft Shape Animation */}
 
   <div className="lg:col-span-5 relative flex items-center justify-center">
      {/* Card Container */}
      <div className="relative w-full max-w-md aspect-[4/5] bg-[#F5F4F0] border border-[#EBEAE5] flex flex-col justify-between p-8 overflow-hidden group rounded-sm shadow-sm">
        
        {/* 1. Next.js Background Image with low z-index */}
        <Image 
          src="/elizabeth.jpg" 
          alt="Elizabeth Adefila Portrait"
          fill 
          priority // Add priority if this sits above the fold
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
          className="object-cover object-center z-0 transition-transform duration-700 group-hover:scale-105"
        />

        {/* 2. Sophisticated Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F5F4F0]/80 via-transparent to-[#F5F4F0]/90 z-10 transition-opacity duration-500 group-hover:opacity-85" />

        {/* 3. Soft Animated Background Shapes */}
        <motion.div
          className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#C8A45C]/15 blur-2xl z-10 pointer-events-none"
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#C46B48]/15 blur-3xl z-10 pointer-events-none"
          animate={{
            scale: [1, 1.12, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* 4. Top Text Content */}
        <div className="z-20 flex flex-col gap-1.5">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#5F6368]">
            Digital Headquarters
          </span>
          <h3 className="font-serif text-2xl italic text-[#111111] tracking-wide">
            Elizabeth Adefila
          </h3>
        </div>

        {/* 5. Bottom Text Content */}
        <div className="z-20 flex flex-col gap-4">
          <div className="h-[1px] w-full bg-[#EBEAE5] opacity-50" />
          <p className="text-xs uppercase tracking-widest text-[#111111]/80 leading-relaxed font-light">
            "I don't just write content — I shape how the world sees your brand."
          </p>
          <div className="flex justify-between items-end pt-1">
            <span className="text-[10px] uppercase tracking-widest text-[#C46B48] font-bold">
              THE VISIBILITY ARCHITECT™
            </span>
            <span className="text-[10px] text-[#5F6368] font-mono">
              Est. 2018
            </span>
          </div>
        </div>
      </div>
    </div>

            </div>
          </div>
        </section>

        {/* CLIENT LOGOS SECTION */}
        {/* <section className="py-12 border-b border-[#EBEAE5] bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <span className="text-[10px] uppercase tracking-widest text-[#5F6368] font-semibold">
                TRUSTED BY FOUNDERS AT
              </span>
              <div className="grid grid-cols-3 md:flex md:items-center gap-x-12 gap-y-6">
                {clientLogos.map((client) => (
                  <span
                    key={client.name}
                    className="font-serif text-sm tracking-[0.25em] text-[#5F6368] hover:text-[#111111] transition-colors duration-300 text-center"
                  >
                    {client.logo}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section> */}

        {/* TRUST SECTION / CREDIBILITY STATEMENTS */}
        <section className="py-12 md:py-24 border-b border-[#EBEAE5] bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mb-16">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Strategic Credibility
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#111111] mt-4 leading-[1.2]">
                Building authority requires depth, not noise.
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="border border-[#EBEAE5] p-8 flex flex-col justify-between h-48 hover:border-[#C46B48] transition-all duration-300">
                <span className="text-xs text-[#C8A45C] font-mono">01</span>
                <div>
                  <h3 className="font-serif text-lg text-[#111111] mb-2">High-Growth Strategy</h3>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    Designed narrative systems that helped founders secure over $120M in collective venture funding.
                  </p>
                </div>
              </div>
              <div className="border border-[#EBEAE5] p-8 flex flex-col justify-between h-48 hover:border-[#C46B48] transition-all duration-300">
                <span className="text-xs text-[#C8A45C] font-mono">02</span>
                <div>
                  <h3 className="font-serif text-lg text-[#111111] mb-2">Story-Driven Frameworks</h3>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    Rejecting cookie-cutter templates in favor of bespoke positioning blueprints that reflect human truth.
                  </p>
                </div>
              </div>
              <div className="border border-[#EBEAE5] p-8 flex flex-col justify-between h-48 hover:border-[#C46B48] transition-all duration-300">
                <span className="text-xs text-[#C8A45C] font-mono">03</span>
                <div>
                  <h3 className="font-serif text-lg text-[#111111] mb-2">Organic Amplification</h3>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    Attracting high-value clients via custom thought leadership, eliminating the need for expensive ads.
                  </p>
                </div>
              </div>
              <div className="border border-[#EBEAE5] p-8 flex flex-col justify-between h-48 hover:border-[#C46B48] transition-all duration-300">
                <span className="text-xs text-[#C8A45C] font-mono">04</span>
                <div>
                  <h3 className="font-serif text-lg text-[#111111] mb-2">Human-Centered Voice</h3>
                  <p className="text-xs text-[#5F6368] leading-relaxed">
                    Developing distinct, recognizable thought styles for elite executives, partners, and founders.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE FRAMEWORK: THE VISIBILITY BLUEPRINT™ */}
        <section className="py-12 md:py-24 border-b border-[#EBEAE5] bg-[#F5F4F0]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                  How We Work
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-[#111111] mt-4">
                  THE VISIBILITY BLUEPRINT™
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#5F6368] leading-relaxed">
                An intentional, 7-step process engineered to transition brands from obscurity to category authority. Hover over each phase to explore.
              </p>
            </div>

            {/* Horizontal Blueprint Timeline */}
            <div className="grid grid-cols-1 md:grid-cols-7 border-t border-[#EBEAE5] mt-12">
              {frameworkSteps.map((step, idx) => (
                <div
                  key={step.name}
                  onMouseEnter={() => setActiveStep(idx)}
                  onMouseLeave={() => setActiveStep(null)}
                  className={`border-b md:border-b-0 md:border-r border-[#EBEAE5] p-6 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[220px] ${
                    activeStep === idx ? "bg-[#FCFBF8] shadow-sm" : "bg-transparent"
                  } ${idx === 6 ? "md:border-r-0" : ""}`}
                >
                  <div>
                    <span className="text-xs font-mono text-[#C8A45C] block mb-2">{step.step}</span>
                    <h3 className="font-serif text-xl text-[#111111] mb-4 flex items-center justify-between">
                      {step.name}
                      <ChevronRight className={`size-4 text-[#C46B48] transition-transform duration-300 md:rotate-90 ${activeStep === idx ? "translate-x-1" : ""}`} />
                    </h3>
                    <p className="text-xs text-[#5F6368] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  
                  <AnimatePresence>
                    {activeStep === idx && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-[11px] text-[#C46B48] leading-normal pt-4 border-t border-[#EBEAE5] mt-4"
                      >
                        {step.details}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED WORK / CASE STUDIES */}
        <section className="py-12 md:py-24 border-b border-[#EBEAE5] bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                  Case Studies
                </span>
                <h2 className="text-4xl md:text-5xl font-serif text-[#111111] mt-4">
                  Stories that drove impact.
                </h2>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#111111] hover:text-[#C46B48] transition-colors duration-300 font-semibold group"
              >
                View all case studies
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="flex flex-col gap-20">
              {caseStudies.map((study, idx) => (
                <div
                  key={study.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start ${
                    idx % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  {/* Case Info */}
                  <div className={`lg:col-span-5 flex flex-col gap-6 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <span className="text-[10px] uppercase tracking-widest text-[#C8A45C] font-semibold">
                      {study.client} &mdash; {study.tag}
                    </span>
                    <h3 className="font-serif text-3xl text-[#111111] leading-snug">
                      {study.title}
                    </h3>
                    <div className="flex flex-col gap-4 text-sm text-[#5F6368] font-light leading-relaxed">
                      <p><strong>The Challenge:</strong> {study.challenge}</p>
                      <p><strong>The Strategy:</strong> {study.strategy}</p>
                    </div>
                    <div>
                      <Link
                        href={`/work#${study.id}`}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#111111] hover:text-[#C46B48] transition-all font-semibold"
                      >
                        Read Deep Dive Case Study
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Case Impact Box (Editorial & Typography Driven) */}
                  <div className="lg:col-span-7 bg-[#F5F4F0] border border-[#EBEAE5] p-10 flex flex-col justify-between min-h-[320px]">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-[#5F6368] block mb-6">KEY OUTCOME</span>
                      <p className="font-serif text-4xl italic text-[#C46B48] leading-tight">
                        "{study.result}"
                      </p>
                    </div>
                    <div className="flex justify-between items-end mt-12 border-t border-[#EBEAE5] pt-6">
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#5F6368] block">Project Stage</span>
                        <span className="text-xs text-[#111111] font-medium">Completed Expansion</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#5F6368] block">Positioning Focus</span>
                        <span className="text-xs text-[#111111] font-medium">Thought Leadership System</span>
                      </div>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section className="py-12 md:py-24 border-b border-[#EBEAE5] bg-[#F5F4F0]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold mb-8">
                Client Reflections
              </span>
              
              <div className="min-h-[220px] flex items-center justify-center">
                <p className="font-serif text-2xl md:text-3xl italic text-[#111111] leading-relaxed">
                  "{testimonials[activeTestimonial].quote}"
                </p>
              </div>

              <div className="mt-8 flex items-center justify-center gap-4">
                {testimonials.map((t, idx) => (
                  <button
                    key={t.author}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`size-2.5 rounded-full transition-all duration-300 ${
                      activeTestimonial === idx ? "bg-[#C46B48] scale-125" : "bg-[#EBEAE5]"
                    }`}
                    aria-label={`Testimonial from ${t.author}`}
                  />
                ))}
              </div>

              <div className="mt-6">
                <h4 className="font-serif text-lg text-[#111111]">
                  {testimonials[activeTestimonial].author}
                </h4>
                <p className="text-xs uppercase tracking-widest text-[#5F6368] mt-1">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CALL TO ACTION */}
        <section className="py-12 md:py-24 bg-[#111111] text-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center flex flex-col items-center gap-8">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C8A45C] font-semibold">
              Begin Your Narrative Shift
            </span>
            <h2 className="text-5xl md:text-7xl font-serif text-[#FCFBF8] max-w-3xl leading-tight">
              Let's build a brand people remember.
            </h2>
            <p className="text-base md:text-lg text-[#EBEAE5]/80 font-light max-w-xl">
              Are you ready to transform your expertise into an undeniable authority asset? Secure a strategic mapping call today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-10 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C8A45C] transition-colors duration-300 font-medium"
              >
                Book Discovery Call
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center px-10 py-4 border border-[#FCFBF8] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#FCFBF8] hover:text-[#111111] transition-colors duration-300 font-medium"
              >
                Read Manifesto
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
