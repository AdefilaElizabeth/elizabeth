"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPolicy() {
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
                Privacy Policy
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
                    1. Introduction & Overview
                  </h2>
                  <p className="mb-4">
                    Welcome to the digital home of <strong>Elizabeth Adefila</strong> (referred to as "we," "our," or "The Visibility Architect"). We respect your privacy and are committed to protecting your personal data.
                  </p>
                  <p>
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (the "Site"), subscribe to our newsletter, or engage our strategic consulting services. Please read this policy carefully. If you do not agree with its terms, please discontinue use of the Site.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    2. Information We Collect
                  </h2>
                  <p className="mb-4">
                    We may collect information about you in a variety of ways. The information we may collect on the Site includes:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>
                      <strong>Personal Data:</strong> Personally identifiable information, such as your name, email address, phone number, and professional details, which you voluntarily provide when you submit a inquiry/contact form, subscribe to our newsletter, or book a discovery call.
                    </li>
                    <li>
                      <strong>Derivative Data:</strong> Information our servers automatically collect when you access the Site, such as your IP address, browser type, operating system, access times, and the pages you viewed directly before and after accessing the Site.
                    </li>
                    <li>
                      <strong>Cookies & Tracking:</strong> We may use cookies, web beacons, and other tracking technologies to help customize the Site and improve your experience.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    3. How We Use Your Information
                  </h2>
                  <p className="mb-4">
                    Having accurate information about you allows us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>Deliver services, consultation responses, and information that you request.</li>
                    <li>Administer and send emails, newsletters, or strategic brand resources (which you can opt-out of at any time).</li>
                    <li>Respond to your inquiries, schedule discovery calls, and resolve client service issues.</li>
                    <li>Analyze usage and trends to improve the performance and user experience of our Site.</li>
                    <li>Prevent fraudulent transactions, monitor against theft, and protect against criminal activity.</li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    4. Sharing & Disclosure of Your Information
                  </h2>
                  <p className="mb-4">
                    We do not sell, trade, rent, or lease your personal identification information to third parties. We may share information we have collected about you in certain situations:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>
                      <strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, or to protect the rights, property, and safety of others.
                    </li>
                    <li>
                      <strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, such as email delivery, hosting services, and scheduling tools (e.g., Calendly, Google Workspace).
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    5. Security of Your Information
                  </h2>
                  <p>
                    We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    6. Your Data Rights
                  </h2>
                  <p className="mb-4">
                    Depending on your location, you may have rights regarding your personal information, including:
                  </p>
                  <ul className="list-disc pl-6 flex flex-col gap-2.5">
                    <li>The right to request access to and receive a copy of your personal data.</li>
                    <li>The right to request rectification of inaccurate personal data.</li>
                    <li>The right to request deletion of your personal data when it is no longer necessary.</li>
                    <li>The right to withdraw consent at any time where we relied on consent to process your information.</li>
                  </ul>
                  <p className="mt-4">
                    To exercise any of these rights, please contact us using the details below.
                  </p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-[#111111] mb-4">
                    7. Contact Us
                  </h2>
                  <p className="mb-4">
                    If you have questions or comments about this Privacy Policy, please contact us at:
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
