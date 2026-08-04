"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircle, Mail, MapPin } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json();
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to send message. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO */}
        <section className="py-24 md:py-32 bg-[#FCFBF8]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Initiate Connection
              </span>
              <h1 className="text-5xl md:text-7xl font-serif text-[#111111] mt-6 mb-8 leading-tight">
                Let's build a brand people remember.
              </h1>
              <p className="text-lg md:text-xl text-[#5F6368] font-sans font-light leading-relaxed">
                Whether you require executive thought leadership, brand repositioning, or long-form copy assets, I am ready to design your path to category authority.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT GRID */}
        <section className="py-16 md:py-24 bg-[#FCFBF8] border-t border-[#EBEAE5]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              
              {/* Form Side */}
              <div className="lg:col-span-7">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-8">
                  Project Inquiry
                </span>

                {submitted ? (
                  <div className="border border-[#C46B48] p-8 bg-[#F5F4F0] flex flex-col items-start gap-4 animate-fade-in-up font-sans">
                    <CheckCircle className="size-8 text-[#C46B48]" />
                    <h3 className="font-serif text-2xl text-[#111111]">Inquiry Received</h3>
                    <p className="text-xs text-[#5F6368] leading-relaxed">
                      Thank you for sharing details about your brand. I personally review every inquiry and will reach out to you within 48 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6 font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="bg-transparent border border-[#EBEAE5] text-xs uppercase tracking-widest px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48]"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Your Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="bg-transparent border border-[#EBEAE5] text-xs uppercase tracking-widest px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Subject</label>
                        <input
                          type="text"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="bg-transparent border border-[#EBEAE5] text-xs uppercase tracking-widest px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48]"
                        />
                      </div>
                      
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Message & Scope Details</label>
                      <textarea
                        rows={6}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell me about your brand, current bottlenecks, and goals..."
                        className="bg-transparent border border-[#EBEAE5] text-xs px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48] resize-none"
                      />
                    </div>

                    {error && (
                      <span className="text-xs text-red-600 font-semibold uppercase tracking-wider">
                        {error}
                      </span>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium self-start mt-2 disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>

              {/* Contact Details Side */}
              <div className="lg:col-span-5 flex flex-col gap-8 font-sans">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-6">
                    Direct Contact
                  </span>
                  <p className="text-sm text-[#5F6368] font-light leading-relaxed mb-8">
                    Have a specific question, proposal, or media inquiry? Send a message here, or reach out directly using the details below.
                  </p>
                  
                  <div className="flex flex-col gap-5 text-sm text-[#111111] font-medium">
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-[#F5F4F0] flex items-center justify-center text-[#C46B48] shrink-0">
                        <Mail className="size-4" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#5F6368] block">Email Address</span>
                        <a href="mailto:elizabethadefila51@gmail.com" className="hover:text-[#C46B48] transition-colors text-xs uppercase tracking-wider">
                          elizabethadefila51@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="size-10 rounded-full bg-[#F5F4F0] flex items-center justify-center text-[#C46B48] shrink-0">
                        <MapPin className="size-4" />
                      </div>
                      <div>
                        <span className="text-[9px] uppercase tracking-widest text-[#5F6368] block">Location</span>
                        <span className="text-xs uppercase tracking-wider text-[#111111]">Akure, Ondo State, Nigeria.</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#EBEAE5] pt-8">
                  <h4 className="font-serif text-lg text-[#111111] mb-2">Response Time</h4>
                  <p className="text-xs text-[#5F6368] font-light leading-relaxed">
                    I personally read and respond to every message. You can typically expect a response within 24–48 business hours.
                  </p>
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
