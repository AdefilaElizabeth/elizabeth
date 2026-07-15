"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Star, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const processSteps = [
  {
    step: "01",
    title: "Choose Your Service",
    description: "Select the engagement that aligns with where you are in your visibility journey.",
  },
  {
    step: "02",
    title: "Complete Your Application",
    description: "Answer a few strategic questions so Elizabeth can prepare a tailored session for you.",
  },
  {
    step: "03",
    title: "Select Your Time",
    description: "Pick a date and time that works for you directly on Elizabeth's calendar.",
  },
  {
    step: "04",
    title: "Receive Confirmation",
    description: "Get your booking reference and a preparation guide delivered to your inbox.",
  },
];

const services = [
  {
    title: "Discovery Call",
    duration: "20 Min",
    price: "Complimentary",
    description: "A complimentary introductory call to discuss your business goals, challenges, and determine the best path forward.",
    ideal: "New to working with Elizabeth · Not sure where to start",
  },
  {
    title: "Brand Positioning & Messaging Session",
    duration: "90 Min",
    price: "From $500",
    description: "A collaborative strategy session to define your unique market positioning, messaging framework, founder story, and competitive advantage.",
    ideal: "Founders · Coaches · Executives building authority",
    featured: true,
  },
  {
    title: "LinkedIn Personal Branding Consultation",
    duration: "60 Min",
    price: "From $300",
    description: "An in-depth consultation to optimize your LinkedIn presence, establish thought leadership, and build a content strategy that attracts decision-makers.",
    ideal: "Professionals · Executives · Thought leaders growing visibility",
  },
  {
    title: "Content Strategy & Editorial Planning",
    duration: "90 Min",
    price: "From $400",
    description: "A strategy workshop to develop your editorial calendar, long-form content plan, newsletter structure, and content repurposing workflow.",
    ideal: "Brands ready to build consistent authority through content",
  },
  {
    title: "Content & Authority Audit",
    duration: "90 Min",
    price: "From $450",
    description: "A comprehensive review of your website, social channels, newsletters, and messaging with actionable recommendations for improving authority and trust.",
    ideal: "Brands with existing content that isn't building enough credibility",
  },
  {
    title: "Newsletter Writing Consultation",
    duration: "60 Min",
    price: "From $250",
    description: "A planning session to build a consistent newsletter strategy that nurtures your audience, increases engagement, and supports business growth.",
    ideal: "Founders · Creators · Businesses building audience relationships",
  },
  {
    title: "Blog Writing Strategy Session",
    duration: "60 Min",
    price: "From $250",
    description: "A consultation focused on SEO-driven blog planning, keyword research, content structure, and creating articles that attract your ideal audience.",
    ideal: "Brands looking to increase organic visibility and authority",
  },
  {
    title: "Client Attraction Systems Strategy",
    duration: "90 Min",
    price: "From $500",
    description: "A strategic session to design your lead generation funnel, landing pages, email nurture sequence, and conversion journey for consistent client acquisition.",
    ideal: "Businesses ready to create predictable client acquisition systems",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function WorkWithElizabethPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="relative border-b border-[#EBEAE5] bg-[#FCFBF8] py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#C8A45C]/5 blur-3xl translate-x-1/4 -translate-y-1/4" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#C46B48]/5 blur-3xl -translate-x-1/4 translate-y-1/4" />
          </div>
          <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              className="max-w-4xl"
            >
              <motion.span
                custom={0}
                variants={fadeUp}
                className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold"
              >
                Work With Elizabeth
              </motion.span>

              <motion.h1
                custom={1}
                variants={fadeUp}
                className="mt-6 text-5xl md:text-7xl font-serif text-[#111111] leading-[1.08] tracking-tight"
              >
                Begin your{" "}
                <span className="italic text-[#C8A45C]">visibility</span>
                <br />
                transformation.
              </motion.h1>

              <motion.p
                custom={2}
                variants={fadeUp}
                className="mt-8 text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed max-w-2xl"
              >
                Every collaboration begins with clarity. Choose the engagement
                that meets you where you are — and let's architect the story
                that makes you impossible to ignore.
              </motion.p>

              <motion.div custom={3} variants={fadeUp} className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/work-with-elizabeth/application"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium"
                >
                  Start Your Application
                  <ArrowRight className="size-3.5" />
                </Link>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 border border-[#111111] text-xs uppercase tracking-widest text-[#111111] hover:bg-[#111111] hover:text-[#FCFBF8] transition-colors duration-300 font-medium"
                >
                  Explore Services
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="py-16 md:py-24 border-b border-[#EBEAE5] bg-[#F5F4F0]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-14">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                How It Works
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-serif text-[#111111]">
                Simple. Intentional. Effective.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-[#EBEAE5]">
              {processSteps.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                  className={`border-b md:border-b-0 md:border-r border-[#EBEAE5] p-8 flex flex-col gap-4 ${i === processSteps.length - 1 ? "md:border-r-0" : ""}`}
                >
                  <span className="text-xs font-mono text-[#C8A45C]">{step.step}</span>
                  <h3 className="font-serif text-xl text-[#111111]">{step.title}</h3>
                  <p className="text-sm text-[#5F6368] leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="py-16 md:py-28 border-b border-[#EBEAE5] bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                  Strategic Services
                </span>
                <h2 className="mt-4 text-4xl md:text-5xl font-serif text-[#111111]">
                  Choose your engagement.
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#5F6368] leading-relaxed">
                Each service is crafted to meet you at a specific stage of your visibility journey.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, i) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                  className={`group relative border p-8 flex flex-col gap-6 transition-all duration-300 hover:shadow-sm ${
                    service.featured
                      ? "border-[#C46B48] bg-[#111111] text-[#FCFBF8]"
                      : "border-[#EBEAE5] bg-[#FCFBF8] hover:border-[#C46B48]"
                  }`}
                >
                  {service.featured && (
                    <span className="absolute top-6 right-6 text-[10px] uppercase tracking-widest text-[#C8A45C] font-semibold border border-[#C8A45C] px-2 py-1">
                      Most Popular
                    </span>
                  )}

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <Clock className={`size-3.5 ${service.featured ? "text-[#C8A45C]" : "text-[#5F6368]"}`} />
                      <span className={`text-[11px] uppercase tracking-widest font-medium ${service.featured ? "text-[#C8A45C]" : "text-[#5F6368]"}`}>
                        {service.duration}
                      </span>
                    </div>
                    <h3 className={`font-serif text-2xl ${service.featured ? "text-[#FCFBF8]" : "text-[#111111]"}`}>
                      {service.title}
                    </h3>
                    <p className={`text-3xl font-serif font-light ${service.featured ? "text-[#C8A45C]" : "text-[#C46B48]"}`}>
                      {service.price}
                    </p>
                  </div>

                  <p className={`text-sm leading-relaxed flex-1 ${service.featured ? "text-[#EBEAE5]/80" : "text-[#5F6368]"}`}>
                    {service.description}
                  </p>

                  <div className={`text-[11px] uppercase tracking-widest border-t pt-4 ${service.featured ? "border-[#FCFBF8]/20 text-[#EBEAE5]/60" : "border-[#EBEAE5] text-[#5F6368]"}`}>
                    <Star className="size-3 inline mr-1.5 mb-0.5" />
                    Ideal for: {service.ideal}
                  </div>

                  <Link
                    href="/work-with-elizabeth/application"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-xs uppercase tracking-widest font-medium transition-all duration-300 ${
                      service.featured
                        ? "bg-[#C46B48] text-[#FCFBF8] hover:bg-[#C8A45C]"
                        : "border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-[#FCFBF8]"
                    }`}
                  >
                    Apply For This Service
                    <ArrowRight className="size-3.5" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* GUARANTEE / TRUST */}
        <section className="py-16 md:py-24 bg-[#111111] text-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
              {[
                {
                  icon: <CheckCircle className="size-5 text-[#C8A45C]" />,
                  title: "Strategic, Not Generic",
                  body: "Every session is custom-crafted around your story, goals, and ideal audience — not a template.",
                },
                {
                  icon: <CheckCircle className="size-5 text-[#C8A45C]" />,
                  title: "Your Time is Valued",
                  body: "Sessions begin and end on time. Every minute is intentional and outcome-driven.",
                },
                {
                  icon: <CheckCircle className="size-5 text-[#C8A45C]" />,
                  title: "Confidentiality Guaranteed",
                  body: "Everything discussed in our sessions is held in strict confidence.",
                },
              ].map((item) => (
                <div key={item.title} className="flex flex-col gap-4">
                  {item.icon}
                  <h3 className="font-serif text-xl text-[#FCFBF8]">{item.title}</h3>
                  <p className="text-sm text-[#EBEAE5]/70 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
