"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Clock,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Validation Schema ────────────────────────────────────────────── */

const step1Schema = z.object({
  selectedServiceId: z.string().min(1, "Please select a service to continue"),
});

const step2Schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().optional(),
  website: z.string().url("Please enter a valid URL (e.g. https://...)").optional().or(z.literal("")),
  industry: z.string().optional(),
  country: z.string().optional(),
});

const step3Schema = z.object({
  biggestChallenge: z
    .string()
    .min(30, "Please share at least 30 characters about your challenge"),
  businessGoals: z
    .string()
    .min(30, "Please share at least 30 characters about your goals"),
  additionalNotes: z.string().optional(),
});

const fullSchema = step1Schema.merge(step2Schema).merge(step3Schema);
type FormValues = z.infer<typeof fullSchema>;

/* ─── Service Type ──────────────────────────────────────────────────── */

interface Service {
  id: string;
  title: string;
  duration: number;
  description: string;
  price: number | null;
}

/* ─── Animation Variants ────────────────────────────────────────────── */

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 40 : -40,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -40 : 40,
    opacity: 0,
  }),
};

const transitions = { duration: 0.4, ease: "easeInOut" as const };

/* ─── Form Input Component ──────────────────────────────────────────── */

function FormField({
  label,
  error,
  required,
  hint,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[11px] uppercase tracking-widest text-[#111111] font-semibold">
        {label}
        {required && <span className="text-[#C46B48] ml-1">*</span>}
        {hint && <span className="text-[#5F6368] normal-case tracking-normal font-normal ml-2">— {hint}</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-[#C46B48] flex items-center gap-1">
          <span>↑</span> {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "w-full bg-[#F5F4F0] border border-[#EBEAE5] px-4 py-3 text-sm text-[#111111] placeholder:text-[#5F6368]/60 focus:outline-none focus:border-[#C46B48] transition-colors duration-200 font-sans";

const textareaClass =
  "w-full bg-[#F5F4F0] border border-[#EBEAE5] px-4 py-3 text-sm text-[#111111] placeholder:text-[#5F6368]/60 focus:outline-none focus:border-[#C46B48] transition-colors duration-200 font-sans resize-none";

/* ─── Progress Indicator ────────────────────────────────────────────── */

function StepIndicator({
  currentStep,
  totalSteps,
}: {
  currentStep: number;
  totalSteps: number;
}) {
  const steps = [
    { label: "Service" },
    { label: "Profile" },
    { label: "Goals" },
  ];
  return (
    <div className="flex items-center gap-0">
      {steps.map((step, i) => {
        const stepNum = i + 1;
        const isDone = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        return (
          <div key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`size-8 flex items-center justify-center border transition-all duration-300 ${
                  isDone
                    ? "bg-[#C46B48] border-[#C46B48]"
                    : isActive
                    ? "bg-[#111111] border-[#111111]"
                    : "bg-transparent border-[#EBEAE5]"
                }`}
              >
                {isDone ? (
                  <CheckCircle className="size-4 text-[#FCFBF8]" />
                ) : (
                  <span
                    className={`text-xs font-mono ${
                      isActive ? "text-[#FCFBF8]" : "text-[#5F6368]"
                    }`}
                  >
                    {String(stepNum).padStart(2, "0")}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] uppercase tracking-widest hidden sm:block ${
                  isActive ? "text-[#111111] font-semibold" : "text-[#5F6368]"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`w-16 sm:w-24 h-px mx-2 mb-5 transition-all duration-500 ${
                  currentStep > stepNum ? "bg-[#C46B48]" : "bg-[#EBEAE5]"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ─── Main Component ────────────────────────────────────────────────── */

export default function ApplicationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(fullSchema),
    mode: "onBlur",
  });

  const selectedServiceId = watch("selectedServiceId");
  const selectedService = services.find((s) => s.id === selectedServiceId);

  // Fetch services on mount
  useEffect(() => {
    fetch("/api/services")
      .then((r) => r.json())
      .then((data) => {
        setServices(data.services ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const goNext = async () => {
    let valid = false;
    if (step === 1) valid = await trigger("selectedServiceId");
    if (step === 2)
      valid = await trigger(["fullName", "email", "company", "website", "industry", "country"]);
    if (step === 3)
      valid = await trigger(["biggestChallenge", "businessGoals", "additionalNotes"]);

    if (valid) {
      setDirection(1);
      setStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Something went wrong");
      }

      // Redirect to Cal.com
      if (data.calBookingUrl) {
        window.location.href = data.calBookingUrl;
      } else {
        router.push(
          `/work-with-elizabeth/success?ref=${data.bookingReference}&service=${encodeURIComponent(data.serviceName)}&name=${encodeURIComponent(values.fullName)}`
        );
      }
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      setSubmitting(false);
    }
  };

  function formatPrice(price: number | null) {
    if (price === null || price === undefined) return "Contact for pricing";
    if (price === 0) return "Complimentary";
    return `$${price.toLocaleString()}`;
  }

  function formatDuration(minutes: number) {
    if (minutes < 60) return `${minutes} minutes`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (mins === 0) return `${hours} ${hours === 1 ? "hour" : "hours"}`;
    return `${hours}h ${mins}m`;
  }

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#FCFBF8]">
        {/* PAGE HEADER */}
        <section className="border-b border-[#EBEAE5] py-12 md:py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C46B48] font-semibold">
              Work With Elizabeth
            </span>
            <h1 className="mt-4 text-4xl md:text-5xl font-serif text-[#111111] leading-tight">
              Your Application
            </h1>
            <p className="mt-4 text-base text-[#5F6368] font-light leading-relaxed max-w-2xl">
              Complete the form below so Elizabeth can craft a tailored,
              high-impact session for you.
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            {/* STEP INDICATOR */}
            <div className="mb-12 flex justify-center">
              <StepIndicator currentStep={step} totalSteps={3} />
            </div>

            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait" custom={direction}>
                {/* ── STEP 1: SELECT SERVICE ─────────────────────────────── */}
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={transitions}
                  >
                    <div className="mb-10">
                      <h2 className="font-serif text-3xl text-[#111111]">
                        Choose your service
                      </h2>
                      <p className="mt-3 text-sm text-[#5F6368] leading-relaxed">
                        Select the engagement that best matches your current
                        needs and goals.
                      </p>
                    </div>

                    {loading ? (
                      <div className="flex items-center justify-center py-24">
                        <Loader2 className="size-6 text-[#C46B48] animate-spin" />
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {services.map((service) => {
                          const isSelected = selectedServiceId === service.id;
                          return (
                            <button
                              key={service.id}
                              type="button"
                              onClick={() => {
                                setValue("selectedServiceId", service.id, {
                                  shouldValidate: true,
                                });
                              }}
                              className={`text-left p-6 border transition-all duration-300 flex flex-col gap-4 ${
                                isSelected
                                  ? "border-[#C46B48] bg-[#C46B48]/5"
                                  : "border-[#EBEAE5] hover:border-[#C46B48]/50"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2 text-[#5F6368]">
                                  <Clock className="size-3.5" />
                                  <span className="text-[11px] uppercase tracking-widest font-medium">
                                    {formatDuration(service.duration)}
                                  </span>
                                </div>
                                <div
                                  className={`size-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                    isSelected
                                      ? "border-[#C46B48] bg-[#C46B48]"
                                      : "border-[#EBEAE5]"
                                  }`}
                                >
                                  {isSelected && (
                                    <div className="size-2 rounded-full bg-[#FCFBF8]" />
                                  )}
                                </div>
                              </div>
                              <div>
                                <h3 className="font-serif text-xl text-[#111111]">
                                  {service.title}
                                </h3>
                                <p
                                  className={`text-2xl font-serif font-light mt-1 ${
                                    isSelected
                                      ? "text-[#C46B48]"
                                      : "text-[#5F6368]"
                                  }`}
                                >
                                  {formatPrice(service.price)}
                                </p>
                              </div>
                              <p className="text-sm text-[#5F6368] leading-relaxed">
                                {service.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {errors.selectedServiceId && (
                      <p className="mt-4 text-xs text-[#C46B48]">
                        ↑ {errors.selectedServiceId.message}
                      </p>
                    )}

                    {selectedService && (
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 border border-[#EBEAE5] bg-[#F5F4F0] p-5 flex items-center justify-between"
                      >
                        <div>
                          <p className="text-[11px] uppercase tracking-widest text-[#5F6368]">
                            Selected
                          </p>
                          <p className="font-serif text-lg text-[#111111] mt-1">
                            {selectedService.title}
                          </p>
                        </div>
                        <span className="text-sm text-[#C46B48] font-medium">
                          {formatPrice(selectedService.price)}
                        </span>
                      </motion.div>
                    )}
                  </motion.div>
                )}

                {/* ── STEP 2: PROFILE ───────────────────────────────────── */}
                {step === 2 && (
                  <motion.div
                    key="step-2"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={transitions}
                  >
                    <div className="mb-10">
                      <h2 className="font-serif text-3xl text-[#111111]">
                        Your profile
                      </h2>
                      <p className="mt-3 text-sm text-[#5F6368] leading-relaxed">
                        Help Elizabeth understand who you are and what you bring
                        to the table.
                      </p>
                    </div>

                    <div className="flex flex-col gap-7">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          label="Full Name"
                          required
                          error={errors.fullName?.message}
                        >
                          <input
                            {...register("fullName")}
                            placeholder="Your full name"
                            className={inputClass}
                          />
                        </FormField>

                        <FormField
                          label="Email Address"
                          required
                          error={errors.email?.message}
                        >
                          <input
                            {...register("email")}
                            type="email"
                            placeholder="you@yourdomain.com"
                            className={inputClass}
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          label="Company / Brand"
                          error={errors.company?.message}
                        >
                          <input
                            {...register("company")}
                            placeholder="Your company or brand name"
                            className={inputClass}
                          />
                        </FormField>

                        <FormField
                          label="Website"
                          hint="optional"
                          error={errors.website?.message}
                        >
                          <input
                            {...register("website")}
                            placeholder="https://yourwebsite.com"
                            className={inputClass}
                          />
                        </FormField>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          label="Industry"
                          hint="optional"
                          error={errors.industry?.message}
                        >
                          <input
                            {...register("industry")}
                            placeholder="e.g. Tech, Finance, Health, Education"
                            className={inputClass}
                          />
                        </FormField>

                        <FormField
                          label="Country"
                          hint="optional"
                          error={errors.country?.message}
                        >
                          <input
                            {...register("country")}
                            placeholder="e.g. Nigeria, United Kingdom, USA"
                            className={inputClass}
                          />
                        </FormField>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ── STEP 3: GOALS & CHALLENGES ───────────────────────── */}
                {step === 3 && (
                  <motion.div
                    key="step-3"
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={transitions}
                  >
                    <div className="mb-10">
                      <h2 className="font-serif text-3xl text-[#111111]">
                        Goals & challenges
                      </h2>
                      <p className="mt-3 text-sm text-[#5F6368] leading-relaxed">
                        The more context you provide, the more tailored and
                        valuable your session will be. Be specific.
                      </p>
                    </div>

                    <div className="flex flex-col gap-7">
                      <FormField
                        label="What is your biggest visibility or content challenge right now?"
                        required
                        error={errors.biggestChallenge?.message}
                      >
                        <textarea
                          {...register("biggestChallenge")}
                          rows={5}
                          placeholder="Describe the obstacle that's been holding your brand back. The more specific, the better..."
                          className={textareaClass}
                        />
                      </FormField>

                      <FormField
                        label="What are your top business goals for the next 6–12 months?"
                        required
                        error={errors.businessGoals?.message}
                      >
                        <textarea
                          {...register("businessGoals")}
                          rows={5}
                          placeholder="Describe what success looks like for you. Revenue goals, audience size, media presence, etc..."
                          className={textareaClass}
                        />
                      </FormField>

                      <FormField
                        label="Anything else Elizabeth should know before your session?"
                        hint="optional"
                        error={errors.additionalNotes?.message}
                      >
                        <textarea
                          {...register("additionalNotes")}
                          rows={4}
                          placeholder="Any additional context, past experiences, links to your work, or specific questions..."
                          className={textareaClass}
                        />
                      </FormField>

                      {/* Review Summary */}
                      {selectedService && (
                        <div className="border border-[#EBEAE5] bg-[#F5F4F0] p-6">
                          <p className="text-[11px] uppercase tracking-widest text-[#5F6368] mb-4">
                            Application Summary
                          </p>
                          <div className="flex flex-col gap-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-[#5F6368]">Service</span>
                              <span className="text-[#111111] font-medium">
                                {selectedService.title}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm border-t border-[#EBEAE5] pt-2 mt-1">
                              <span className="text-[#5F6368]">Investment</span>
                              <span className="text-[#C46B48] font-medium">
                                {formatPrice(selectedService.price)}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-[#5F6368] mt-4 leading-relaxed">
                            After submitting, you'll be redirected to Elizabeth's
                            calendar to select your preferred date and time.
                          </p>
                        </div>
                      )}

                      {submitError && (
                        <div className="border border-[#C46B48] bg-[#C46B48]/5 p-4 text-sm text-[#C46B48]">
                          {submitError}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* NAVIGATION BUTTONS */}
              <div className="mt-12 flex items-center justify-between">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#5F6368] hover:text-[#111111] transition-colors font-medium"
                  >
                    <ArrowLeft className="size-3.5" />
                    Back
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#111111] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#C46B48] transition-colors duration-300 font-medium"
                  >
                    Continue
                    <ArrowRight className="size-3.5" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#C46B48] text-xs uppercase tracking-widest text-[#FCFBF8] hover:bg-[#111111] transition-colors duration-300 font-medium disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit & Book Your Time
                        <ArrowRight className="size-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
