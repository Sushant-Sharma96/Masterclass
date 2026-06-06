/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Button from "./button";
import { CheckCircle2, ChevronRight, ArrowLeft } from "lucide-react";
import { cn } from "../../lib/utils";

export type LeadVariant = "advisor" | "interest" | "brochure" | "corporate";

interface LeadFormProps {
  variant: LeadVariant;
  pipeline?: "individual" | "enterprise";
  programName?: string;
  onSuccessCallback?: () => void;
  className?: string;
  /** Calm copy + elevated contrast for the inline enterprise section form. */
  enterpriseInline?: boolean;
}

// Full schema to accommodate all variants dynamically
const schema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Provide a valid business email." }),
  company: z.string().optional(),
  teamSize: z.string().optional(),
  role: z.string().optional(),
  program: z.string().optional(),
  timeline: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Consent is required to proceed.",
  }),
});

type LeadFormValues = z.infer<typeof schema>;

export default function LeadForm({
  variant,
  pipeline = "individual",
  programName = "",
  onSuccessCallback,
  className,
  enterpriseInline = false,
}: LeadFormProps) {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const isMultiStep = !enterpriseInline && (variant === "advisor" || variant === "corporate");

  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isValid },
    getValues,
  } = useForm<LeadFormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      company: "",
      teamSize: "2-5",
      role: "",
      program: programName,
      timeline: "Strategic (1-3 months)",
      consent: true,
    },
  });

  const onSubmit = (data: LeadFormValues) => {
    // Hidden pipeline parameter tracking context origin
    const submissionData = {
      ...data,
      pipeline,
      variant,
      submittedAt: new Date().toISOString(),
    };

    console.log("Submitting lead capture payload:", submissionData);

    // TODO: POST to CRM pipeline (HubSpot / Salesforce integration)
    // fetch("https://api.hubapi.com/uploads/...", { method: "POST", body: JSON.stringify(submissionData) })

    setSubmitted(true);
    if (onSuccessCallback) {
      setTimeout(() => {
        onSuccessCallback();
      }, 3000);
    }
  };

  const handleNextStep = async (e: React.MouseEvent) => {
    e.preventDefault();
    // Validate Step 1 fields (name, email) before progressing to next step
    const step1Valid = await trigger(["name", "email", "consent"]);
    if (step1Valid) {
      setStep(2);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center text-center justify-center py-8 px-2">
        <div className="h-12 w-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-4">
          <CheckCircle2 size={26} />
        </div>
        <h4 className="font-serif text-xl text-cream font-medium mb-2">Thank you</h4>
        <p className="text-sm text-body max-w-sm leading-relaxed font-sans">
          {enterpriseInline
            ? "An advisor will be in touch shortly to discuss the right programme for your team."
            : "Thank you — our Executive Registrar will review your profile and reach out within one business day to coordinate next steps."}
        </p>
      </div>
    );
  }

  const labelClass = enterpriseInline
    ? "font-sans text-[12px] font-medium text-body"
    : "text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5";

  const inputClass = enterpriseInline
    ? "bg-navy border border-white/35 rounded-sm px-4 py-3.5 text-sm text-cream placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-gold/60 focus:border-gold/40 font-sans"
    : "bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans tracking-wide placeholder-white/45";

  const formShellClass = enterpriseInline
    ? "bg-transparent border-0 p-0 gap-5"
    : "bg-surface border border-white/10 rounded-[3px] p-6 md:p-8 gap-5";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "flex flex-col w-full select-none text-left relative",
        formShellClass,
        className
      )}
    >
      {/* Hidden inputs to feed CRM pipelines cleanly */}
      <input type="hidden" value={pipeline} name="pipeline" />
      <input type="hidden" value={variant} name="variant" />

      {/* Progress Indicator for Enterprise details */}
      {isMultiStep && (
        <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[11px] font-sans text-muted">
          <span>{variant === "corporate" ? "Enterprise Partnership" : "Advisor Coordination"}</span>
          <span>Step {step} of 2</span>
        </div>
      )}

      {enterpriseInline && (
        <p className="font-sans text-[11px] text-muted pb-1 border-b border-white/10">
          Your details · Step 1 of 2
        </p>
      )}

      {/* Step 1 Fields (Light First Touch) */}
      {step === 1 && (
        <div className="flex flex-col gap-4 animate-fadeIn">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-name" className={labelClass}>
              {enterpriseInline ? "Full name" : "Legal Name"} <span className="text-gold">*</span>
            </label>
            <input
              id="lead-name"
              type="text"
              placeholder={enterpriseInline ? "Your full name" : "e.g. Vikram Singhania"}
              {...register("name")}
              className={inputClass}
            />
            {errors.name && (
              <span className="text-[10px] font-mono text-[#D71920] mt-1">{errors.name.message}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-email" className={labelClass}>
              {enterpriseInline
                ? "Work email"
                : variant === "interest"
                  ? "Contact Email"
                  : "Corporate/Work Email"}{" "}
              <span className="text-gold">*</span>
            </label>
            <input
              id="lead-email"
              type="email"
              placeholder="name@company.com"
              {...register("email")}
              className={inputClass}
            />
            {errors.email && (
              <span className="text-[10px] font-mono text-[#D71920] mt-1">{errors.email.message}</span>
            )}
          </div>

          {/* Program preset for context-driven calendar links */}
          {variant === "interest" && !programName && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-program" className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5">
                Preferred Specialty Field
              </label>
              <select
                id="lead-program"
                {...register("program")}
                className="bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans"
              >
                <option value="">-- Select Field --</option>
                <option value="AI Boardrooms">Generative AI Policy & Boardrooms</option>
                <option value="Governance & Crisis">High-Stakes Leadership & Board Operations</option>
                <option value="Strategy & Acquisitions">Corporate Strategy & Cross-Border M&A</option>
                <option value="Finance & Valuation">Asset Valuation & Global Macro Markets</option>
              </select>
            </div>
          )}

          {/* Consent / Opt-in */}
          <div className="flex items-start gap-2.5 mt-2">
            <input
              id="lead-consent"
              type="checkbox"
              {...register("consent")}
              className={cn(
                "mt-0.5 h-3.5 w-3.5 rounded-none text-gold focus:ring-offset-0 focus:ring-gold/60 focus-visible:ring-2",
                enterpriseInline
                  ? "border-white/35 bg-navy"
                  : "border-white/10 bg-navy focus:ring-gold"
              )}
            />
            <label htmlFor="lead-consent" className="text-[12px] text-body leading-snug font-sans cursor-pointer select-none">
              {enterpriseInline ? (
                <>
                  I agree to receive occasional updates about ET Masterclass programmes.{" "}
                  <span className="text-muted">DPDP compliant.</span>{" "}
                  <span className="text-gold">*</span>
                </>
              ) : (
                <>
                  I consent to receive structured masterclass briefings and professional coordination under DPDP parameters.{" "}
                  <span className="text-gold">*</span>
                </>
              )}
            </label>
          </div>
          {errors.consent && (
            <span className="text-[10px] font-mono text-[#D71920] mt-1">{errors.consent.message}</span>
          )}

          {/* Forward Action or Direct Submit */}
          <div className="pt-2">
            {isMultiStep ? (
              <Button
                variant="primary"
                size="md"
                className="w-full flex items-center justify-center gap-1 bg-gold text-navy font-bold hover:bg-gold-2 tracking-widest text-[11px]"
                onClick={handleNextStep}
                type="button"
              >
                <span>Continue</span>
                <ChevronRight size={14} />
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                className={cn(
                  "w-full bg-gold text-navy font-semibold hover:bg-gold-2",
                  enterpriseInline ? "text-[13px] tracking-[0.04em] py-3.5" : "font-bold tracking-widest text-[11px]"
                )}
                type="submit"
              >
                {enterpriseInline
                  ? "Request proposal"
                  : variant === "brochure"
                    ? "Download Curriculum Guide"
                    : "Register Formal Interest"}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Step 2 Fields (Progressive Disclosure) */}
      {step === 2 && isMultiStep && (
        <div className="flex flex-col gap-4 animate-fadeIn">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-company" className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5">
              Company Name <span className="text-gold">*</span>
            </label>
            <input
              id="lead-company"
              type="text"
              placeholder="e.g. Reliance Industries"
              {...register("company", { required: "Company is required in Step 2." })}
              className="bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-role" className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5">
                Professional Title <span className="text-gold">*</span>
              </label>
              <input
                id="lead-role"
                type="text"
                placeholder="e.g. VP Strategy / CHRO"
                {...register("role", { required: "Professional title is required." })}
                className="bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="lead-team" className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5">
                Estimated Team Size
              </label>
              <select
                id="lead-team"
                {...register("teamSize")}
                className="bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans"
              >
                <option value="1">1 Seat (Individual)</option>
                <option value="2-5">2 to 5 Seats</option>
                <option value="6-20">6 to 20 Seats</option>
                <option value="21-50">21 to 50 Seats</option>
                <option value="51+">50+ Corporate Group</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="lead-timeline" className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 font-bold mb-0.5">
              Expected Integration Timeline
            </label>
            <select
              id="lead-timeline"
              {...register("timeline")}
              className="bg-[#0E1530] border border-white/25 rounded-[2px] px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent font-sans"
            >
              <option value="Immediate (within 1 month)">Immediate (within 30 days)</option>
              <option value="Strategic (1-3 months)">Planning (1 to 3 months)</option>
              <option value="Planning (3-6 months)">Next Calendar Half (3 to 6 months)</option>
            </select>
          </div>

          {/* Navigation Actions */}
          <div className="flex items-center gap-3 pt-3">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#7A86A8] hover:text-white pb-1 focus:outline-none border-b border-transparent hover:border-white/20 cursor-pointer"
              type="button"
            >
              <ArrowLeft size={12} />
              <span>Back</span>
            </button>
            <Button
              variant="primary"
              size="md"
              className="flex-grow bg-gold text-navy font-bold hover:bg-gold-2 tracking-widest text-[11px]"
              type="submit"
            >
              {variant === "corporate" ? "Request Corporate Proposal" : "Submit Advisory Evaluation"}
            </Button>
          </div>
        </div>
      )}
    </form>
  );
}
