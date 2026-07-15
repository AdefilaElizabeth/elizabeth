"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle, Calendar, Download, Home, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

function SuccessContent() {
  const params = useSearchParams();
  const ref = params.get("ref") ?? "EA-XXXX-XXXX";
  const service = params.get("service") ?? "Your Selected Service";
  const name = params.get("name") ?? "there";
  const date = params.get("date");
  const time = params.get("time");
  const timezone = params.get("tz") ?? "UTC";

  // Google Calendar link builder
  const buildGoogleCalendarLink = () => {
    const title = encodeURIComponent(`Strategy Session with Elizabeth Adefila — ${service}`);
    const details = encodeURIComponent(
      `Booking Reference: ${ref}\n\nService: ${service}\n\nPrepare by:\n• Noting your top 3 business goals\n• Identifying your biggest content gaps\n• Gathering links to current content`
    );
    const now = new Date();
    const startDate = date
      ? date.replace(/-/g, "")
      : `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    const timeStr = time ? time.replace(":", "") + "00" : "100000";
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&dates=${startDate}T${timeStr}/${startDate}T${timeStr}`;
  };

  return (
    <main className="flex-1 bg-[#FCFBF8]">
      {/* SUCCESS HERO */}
      <section className="relative overflow-hidden border-b border-[#EBEAE5] py-24 md:py-36">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#C8A45C]/8 blur-3xl translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#C46B48]/6 blur-3xl -translate-x-1/4 translate-y-1/4" />
        </div>

        <div className="mx-auto max-w-3xl px-6 lg:px-8 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center gap-8"
          >
            {/* Icon */}
            <motion.div
              custom={0}
              variants={fadeUp}
              className="size-20 bg-[#111111] flex items-center justify-center"
            >
              <CheckCircle className="size-10 text-[#C8A45C]" />
            </motion.div>

            <motion.div custom={1} variants={fadeUp} className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
                Application Submitted
              </span>
              <h1 className="text-5xl md:text-6xl font-serif text-[#111111] leading-tight tracking-tight">
                You're on your way,
                <br />
                <span className="italic text-[#C8A45C]">{name.split(" ")[0]}.</span>
              </h1>
            </motion.div>

            <motion.p
              custom={2}
              variants={fadeUp}
              className="text-base md:text-lg text-[#5F6368] font-light leading-relaxed max-w-xl"
            >
              Your application has been received and a confirmation email is on its way.
              Check your inbox for preparation tips and session details.
            </motion.p>

            {/* Booking Reference */}
            <motion.div
              custom={3}
              variants={fadeUp}
              className="w-full max-w-md border border-[#EBEAE5] bg-[#F5F4F0]"
            >
              <div className="border-b border-[#EBEAE5] px-6 py-4">
                <p className="text-[10px] uppercase tracking-widest text-[#5F6368] font-semibold">
                  Booking Reference
                </p>
                <p className="font-mono text-2xl text-[#C46B48] mt-1 tracking-widest">
                  {ref}
                </p>
              </div>
              <div className="px-6 py-4 flex flex-col gap-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#5F6368]">Service</span>
                  <span className="text-[#111111] font-medium text-right max-w-[200px]">{service}</span>
                </div>
                {date && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#5F6368]">Date</span>
                    <span className="text-[#111111] font-medium">{date}</span>
                  </div>
                )}
                {time && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#5F6368]">Time</span>
                    <span className="text-[#111111] font-medium">{time} ({timezone})</span>
                  </div>
                )}
                {!date && (
                  <div className="flex justify-between text-sm">
                    <span className="text-[#5F6368]">Status</span>
                    <span className="text-[#C46B48] font-medium">Calendar redirect pending</span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* WHAT HAPPENS NEXT */}
      <section className="py-16 md:py-24 border-b border-[#EBEAE5] bg-[#F5F4F0]">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
              What Happens Next
            </span>
            <h2 className="mt-4 text-3xl md:text-4xl font-serif text-[#111111]">
              How to prepare for your session.
            </h2>
          </motion.div>

          <div className="mt-10 flex flex-col gap-0 border-t border-[#EBEAE5]">
            {[
              {
                num: "01",
                title: "Check Your Inbox",
                body: "A confirmation email with your booking reference and all session details has been sent to your email address.",
              },
              {
                num: "02",
                title: "Set Your Intention",
                body: "Reflect on your top 3 business goals, your biggest content gap, and what a successful outcome from this session looks like for you.",
              },
              {
                num: "03",
                title: "Gather Your Context",
                body: "Bring links to your current content, social profiles, and any brand assets you'd like Elizabeth to review ahead of the session.",
              },
              {
                num: "04",
                title: "Show Up Ready to Commit",
                body: "This session is high-value and high-speed. Come ready to be challenged, redirected, and empowered.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="border-b border-[#EBEAE5] py-6 grid grid-cols-[48px_1fr] gap-6 items-start"
              >
                <span className="text-[10px] font-mono text-[#C8A45C] pt-1">
                  {item.num}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-[#111111]">{item.title}</h3>
                  <p className="text-sm text-[#5F6368] leading-relaxed mt-2">{item.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACTIONS */}
      <section className="py-16 md:py-20 bg-[#FCFBF8] border-b border-[#EBEAE5]">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-2xl text-[#111111] mb-8">
              Quick actions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={buildGoogleCalendarLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col gap-3 border border-[#EBEAE5] p-6 hover:border-[#C46B48] transition-all duration-300 group"
              >
                <Calendar className="size-5 text-[#C46B48]" />
                <span className="text-xs uppercase tracking-widest text-[#111111] font-semibold">
                  Add to Google Calendar
                </span>
                <span className="text-xs text-[#5F6368]">
                  Keep your session top of mind
                </span>
              </a>

              <button
                type="button"
                onClick={() => {
                  // Simple ICS download
                  const icsContent = [
                    "BEGIN:VCALENDAR",
                    "VERSION:2.0",
                    "PRODID:-//Elizabeth Adefila//Booking//EN",
                    "BEGIN:VEVENT",
                    `DTSTART:${date ? date.replace(/-/g, "") : new Date().toISOString().split("T")[0].replace(/-/g, "")}T${time ? time.replace(":", "") + "00" : "100000"}`,
                    `SUMMARY:Strategy Session with Elizabeth Adefila — ${service}`,
                    `DESCRIPTION:Booking Reference: ${ref}\\n\\nService: ${service}`,
                    `UID:${ref}@elizabethadefila.com`,
                    "END:VEVENT",
                    "END:VCALENDAR",
                  ].join("\r\n");

                  const blob = new Blob([icsContent], {
                    type: "text/calendar;charset=utf-8",
                  });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement("a");
                  a.href = url;
                  a.download = `Elizabeth-Session-${ref}.ics`;
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                className="flex flex-col gap-3 border border-[#EBEAE5] p-6 hover:border-[#C46B48] transition-all duration-300 group text-left"
              >
                <Download className="size-5 text-[#C46B48]" />
                <span className="text-xs uppercase tracking-widest text-[#111111] font-semibold">
                  Download ICS File
                </span>
                <span className="text-xs text-[#5F6368]">
                  For Outlook & Apple Calendar
                </span>
              </button>

              <Link
                href="/"
                className="flex flex-col gap-3 border border-[#EBEAE5] p-6 hover:border-[#111111] transition-all duration-300 group"
              >
                <Home className="size-5 text-[#5F6368]" />
                <span className="text-xs uppercase tracking-widest text-[#111111] font-semibold">
                  Return Home
                </span>
                <span className="text-xs text-[#5F6368]">
                  Explore more of Elizabeth's work
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#111111]">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-serif text-[#FCFBF8]">
            While you wait, explore Elizabeth's work.
          </h2>
          <p className="text-sm text-[#EBEAE5]/70 leading-relaxed max-w-md">
            Dive into the case studies, journal articles, and visibility frameworks
            that have helped dozens of founders build undeniable authority.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C8A45C] transition-colors duration-300 font-medium"
            >
              View Case Studies
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#FCFBF8] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#FCFBF8] hover:text-[#111111] transition-colors duration-300 font-medium"
            >
              Read the Journal
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-40">
            <div className="size-8 border-2 border-[#C46B48] border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <SuccessContent />
      </Suspense>
      <Footer />
    </>
  );
}
