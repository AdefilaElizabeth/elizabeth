"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function TermsOfService() {
  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HEADER SECTION */}
        <section className="py-20 md:py-28 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#C46B48] hover:text-[#111111] transition-colors mb-8 font-semibold"
              >
                <ArrowLeft className="size-3.5" />
                Back to Home
              </Link>
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-4">
                Legal & Privacy
              </span>
              <h1 className="text-4xl md:text-6xl font-serif text-[#111111] mb-6 leading-tight">
                Terms of Service
              </h1>
              <p className="text-sm font-mono text-[#C8A45C] tracking-wider">
                LAST UPDATED: JULY 14, 2026
              </p>
            </div>
          </div>
        </section>

        {/* CONTENT SECTION */}
        <section className="pb-24 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="h-[1px] w-full bg-[#EBEAE5] mb-12" />
              
              <div className="prose prose-neutral max-w-none flex flex-col gap-10 text-base text-[#5F6368] font-light leading-relaxed font-sans">
                
                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    1. Agreement to Terms
                  </h2>
                  <p className="mb-4">
                    These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity ("you") and <strong>Elizabeth Adefila</strong> ("we," "us" or "our"), concerning your access to and use of this website, as well as any other media form, media channel, mobile website, or mobile application related, linked, or otherwise connected thereto (collectively, the "Site").
                  </p>
                  <p>
                    By accessing the Site, you acknowledge that you have read, understood, and agree to be bound by all of these Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the Site and must discontinue use immediately.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    2. Intellectual Property Rights
                  </h2>
                  <p className="mb-4">
                    Unless otherwise indicated, the Site is our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein (the "Marks") are owned or controlled by us or licensed to us, and are protected by copyright and trademark laws.
                  </p>
                  <p>
                    The portfolio layouts, specific copy formulas, the "Visibility Architect" framework, case studies, and editorial expressions are the intellectual property of Elizabeth Adefila. No part of the Site and no Content or Marks may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    3. User Representations
                  </h2>
                  <p className="mb-4">
                    By using the Site, you represent and warrant that:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>All registration or submission information you submit will be true, accurate, current, and complete.</li>
                    <li>You will maintain the accuracy of such information and promptly update such information as necessary.</li>
                    <li>You have the legal capacity and you agree to comply with these Terms of Service.</li>
                    <li>You will not access the Site through automated or non-human means, whether through a bot, script, or otherwise.</li>
                    <li>You will not use the Site for any illegal or unauthorized purpose, and your use of the Site will not violate any applicable law or regulation.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    4. Advisory Services Disclaimer
                  </h2>
                  <p className="mb-4">
                    The strategic services, case studies, journal articles, and resources provided on this Site are for professional insight and general guidance. While our advisory services aim to transform brand positioning and amplify authority, business outcomes and visibility results depend heavily on execution, market variables, and individual client commitment.
                  </p>
                  <p>
                    We do not guarantee specific revenue growth, client acquisition quotas, or metrics, and any testimonials or references to previous case study metrics (e.g., ChopSwift, SaveWise, ZapMart) represent specific historical projects and do not constitute a promise or guarantee of identical results for future clients.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    5. Prohibited Activities
                  </h2>
                  <p className="mb-4">
                    You may not access or use the Site for any purpose other than that for which we make the Site available. The Site may not be used in connection with any commercial endeavors except those that are specifically endorsed or approved by us. As a user of the Site, you agree not to:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>Systematically retrieve data or other content from the Site to create or compile, directly or indirectly, a collection, compilation, database, or directory without written permission from us.</li>
                    <li>Trick, defraud, or mislead us and other users, especially in any attempt to learn sensitive account information or send fraudulent inquiries.</li>
                    <li>Circumvent, disable, or otherwise interfere with security-related features of the Site.</li>
                    <li>Disparage, tarnish, or otherwise harm, in our opinion, us and/or the Site.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    6. Limitation of Liability
                  </h2>
                  <p>
                    In no event will we or our employees, partners, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the Site or our strategic services, even if we have been advised of the possibility of such damages.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    7. Modifications & Interruptions
                  </h2>
                  <p>
                    We reserve the right to change, modify, or remove the contents of the Site at any time or for any reason at our sole discretion without notice. We also reserve the right to modify or discontinue all or part of the Site or our service offerings without notice at any time. We will not be liable to you or any third party for any modification, price change, suspension, or discontinuance of the Site.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    8. Governing Law
                  </h2>
                  <p>
                    These Terms of Service and your use of the Site are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to its conflict of law principles.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    9. Contact Us
                  </h2>
                  <p className="mb-4">
                    In order to resolve a complaint regarding the Site or to receive further information regarding use of the Site, please contact us at:
                  </p>
                  <div className="bg-[#F5F4F0] p-6 border border-[#EBEAE5] font-sans text-sm text-[#111111]">
                    <p className="font-semibold">Elizabeth Adefila</p>
                    <p className="text-[#5F6368] font-light mt-1">The Visibility Architect</p>
                    <p className="text-[#5F6368] font-light mt-2">
                      WhatsApp: <a href="https://wa.me/2348141540028" target="_blank" rel="noopener noreferrer" className="text-[#C46B48] hover:underline">Chat on WhatsApp</a>
                    </p>
                    <p className="text-[#5F6368] font-light mt-1">
                      LinkedIn: <a href="https://www.linkedin.com/in/elizabeth-adefila-0ba462238/" target="_blank" rel="noopener noreferrer" className="text-[#C46B48] hover:underline">Connect on LinkedIn</a>
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
