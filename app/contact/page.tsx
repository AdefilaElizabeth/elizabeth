"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowUpRight, CheckCircle, Mail, MapPin, Calendar, Clock } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "positioning",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [schedulingStep, setSchedulingStep] = useState(1); // 1 = Select date/time, 2 = Confirmed
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleTimeSelect = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedTime(time);
    setSchedulingStep(2);
  };

  const timeSlots = [
    { date: "Thursday, July 16", slots: ["10:00 AM", "1:30 PM", "3:00 PM"] },
    { date: "Friday, July 17", slots: ["9:30 AM", "11:00 AM", "2:00 PM"] },
  ];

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
                      Thank you for sharing details about your brand. I personally review every inquiry and will reach out with prospective dates for an alignment call within 48 business hours.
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

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Company / Brand</label>
                        <input
                          type="text"
                          required
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="bg-transparent border border-[#EBEAE5] text-xs uppercase tracking-widest px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48]"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] uppercase tracking-widest text-[#111111] font-semibold">Primary Strategic Need</label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="bg-[#FCFBF8] border border-[#EBEAE5] text-xs uppercase tracking-widest px-4 py-3.5 text-[#111111] focus:outline-none focus:border-[#C46B48] appearance-none"
                        >
                          <option value="positioning">Brand Positioning</option>
                          <option value="linkedin">LinkedIn Thought Leadership</option>
                          <option value="content-strategy">Content Systems Strategy</option>
                          <option value="audit">Content & Brand Audit</option>
                          <option value="other">Bespoke Advisorship</option>
                        </select>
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

                    <button
                      type="submit"
                      className="px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium self-start mt-2"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>

              {/* Calendly Simulation Side */}
              <div className="lg:col-span-5 flex flex-col">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold block mb-8">
                  Direct Scheduling
                </span>

                <div className="border border-[#EBEAE5] p-6 md:p-8 bg-[#FCFBF8] flex flex-col gap-6">
                  <div className="flex gap-4 items-start">
                    <Calendar className="size-5 text-[#C46B48] mt-0.5 shrink-0" />
                    <div>
                      <h4 className="font-serif text-lg text-[#111111]">1:1 Discovery Call</h4>
                      <p className="text-xs text-[#5F6368] font-sans leading-relaxed mt-1">
                        A 30-minute strategic consultation. We will discuss your narrative architecture, explore alignment, and map prospective frameworks.
                      </p>
                    </div>
                  </div>

                  <div className="h-[1px] w-full bg-[#EBEAE5]" />

                  {schedulingStep === 1 ? (
                    <div className="flex flex-col gap-4 font-sans">
                      <span className="text-[9px] uppercase tracking-widest text-[#C8A45C] font-bold">Select Available Slot</span>
                      
                      {timeSlots.map((day) => (
                        <div key={day.date} className="flex flex-col gap-2">
                          <span className="text-[10px] text-[#111111] font-semibold">{day.date}</span>
                          <div className="grid grid-cols-3 gap-2">
                            {day.slots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => handleTimeSelect(day.date, slot)}
                                className="border border-[#EBEAE5] text-[10px] uppercase py-2 hover:border-[#C46B48] hover:text-[#C46B48] transition-colors duration-300 text-center"
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 bg-[#F5F4F0] border border-[#C46B48] font-sans animate-fade-in-up">
                      <CheckCircle className="size-8 text-[#C46B48] mb-3" />
                      <h5 className="font-serif text-base text-[#111111] mb-1">Call Booking Simulated</h5>
                      <p className="text-[11px] text-[#5F6368] leading-relaxed max-w-xs mb-4">
                        Confirming slot for <strong>{selectedDate}</strong> at <strong>{selectedTime}</strong>.
                      </p>
                      <button
                        onClick={() => setSchedulingStep(1)}
                        className="text-[10px] uppercase tracking-widest text-[#C46B48] hover:underline"
                      >
                        Reschedule
                      </button>
                    </div>
                  )}

                  <div className="h-[1px] w-full bg-[#EBEAE5] mt-2" />

                  {/* Connect details */}
                  <div className="flex flex-col gap-3 text-xs text-[#5F6368] font-sans font-light">
                    <div className="flex items-center gap-2">
                      <Mail className="size-3.5 text-[#C8A45C]" />
                      <span>elizabeth@visibilityarchitect.com</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-3.5 text-[#C8A45C]" />
                      <span>London, United Kingdom / Worldwide Advisor</span>
                    </div>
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
