"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactFormSchema,
  ContactFormData,
  SERVICE_OPTIONS,
} from "@/lib/validation/contact";
import { MagneticWrap } from "@/components/home/MotionPrimitives";

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const [serviceOpen, setServiceOpen] = useState(false);
  const [submissionState, setSubmissionState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ status: "idle" });

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      service: undefined,
      otherService: "",
      projectDescription: "",
      companyName: "",
      phone: "",
      _honeyPot: "",
    },
  });

  const selectedService = watch("service");

  const onSubmit = async (data: ContactFormData) => {
    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmissionState({
          status: "success",
          message:
            result.message ||
            "Your project inquiry has been successfully received. Our lead architect will review your requirements and reach out within 1 business day.",
        });
        reset();
      } else {
        setSubmissionState({
          status: "error",
          message:
            result.error ||
            "Failed to send your request. Please check your details and try again.",
        });
      }
    } catch {
      setSubmissionState({
        status: "error",
        message:
          "Network communication failure. Please check your internet connection or email us directly at info@netutechno.com.",
      });
    }
  };

  return (
    <div className="w-full border-t-2 border-[#141619] bg-[#FFFFFF] border-x border-b border-x-[#E4DFD3] border-b-[#E4DFD3] p-5 sm:p-10">
      <div className="mb-6 pb-5 sm:mb-8 sm:pb-6 border-b border-[#E4DFD3]">
        <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#9A7611] mb-2">
          Project Brief
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-[-0.02em]">
          Scope Your System
        </h2>
        <p className="mt-2 text-sm text-[#4A5058]">
          Fields marked with <span className="text-[#9A7611] font-bold">*</span> are required so our engineers can evaluate your scope.
        </p>
      </div>

      {/* Success Banner */}
      {submissionState.status === "success" && (
        <div
          role="alert"
          className="mb-8 p-6 border border-[#C59B27] bg-[#FAF8F4] space-y-3"
        >
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611] font-semibold">
            Inquiry Received
          </div>
          <p className="text-sm text-[#141619] leading-relaxed">
            {submissionState.message}
          </p>
          <button
            type="button"
            onClick={() => setSubmissionState({ status: "idle" })}
            className="font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611] hover:text-[#141619] transition-colors cursor-pointer"
          >
            Submit another inquiry →
          </button>
        </div>
      )}

      {/* Error Banner */}
      {submissionState.status === "error" && (
        <div
          role="alert"
          className="mb-8 p-5 border border-rose-300 bg-rose-50/70 text-rose-900"
        >
          <div className="font-mono text-xs uppercase tracking-[0.16em] font-semibold mb-1">
            Submission Error
          </div>
          <p className="text-sm">{submissionState.message}</p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
        {/* Honeypot anti-spam field */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
          {...register("_honeyPot")}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="fullName"
              className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Your full name"
              {...register("fullName")}
              className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B]"
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-rose-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="workEmail"
              className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
            >
              Work Email *
            </label>
            <input
              id="workEmail"
              type="email"
              placeholder="you@company.com"
              {...register("workEmail")}
              className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B]"
            />
            {errors.workEmail && (
              <p className="mt-1.5 text-xs text-rose-600">
                {errors.workEmail.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="companyName"
              className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
            >
              Company / Organization
            </label>
            <input
              id="companyName"
              type="text"
              placeholder="Company name"
              {...register("companyName")}
              className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B]"
            />
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9]{10}"
              placeholder="10-digit mobile number"
              {...register("phone", {
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/\D/g, "").slice(0, 10);
                },
              })}
              className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B]"
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-rose-600">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Custom Animated Service Selector */}
        <div className="relative">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2">
            Service Required *
          </div>
          <Controller
            name="service"
            control={control}
            render={({ field }) => (
              <>
                <button
                  type="button"
                  aria-expanded={serviceOpen}
                  onClick={() => setServiceOpen((prev) => !prev)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none cursor-pointer"
                >
                  <span
                    className={
                      field.value ? "text-[#141619] font-medium" : "text-[#7D838B]"
                    }
                  >
                    {field.value || "Select an engineering discipline"}
                  </span>
                  <motion.span
                    animate={{ rotate: serviceOpen ? 180 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="font-mono text-xs text-[#9A7611]"
                  >
                    ▾
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {serviceOpen && (
                    <motion.div
                      initial={
                        shouldReduceMotion
                          ? false
                          : { opacity: 0, y: -6, height: 0 }
                      }
                      animate={{ opacity: 1, y: 0, height: "auto" }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : { opacity: 0, y: -6, height: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden border border-t-0 border-[#E4DFD3] bg-[#FAF8F4] divide-y divide-[#E4DFD3]"
                    >
                      {SERVICE_OPTIONS.map((option, idx) => {
                        const isSelected = field.value === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => {
                              field.onChange(option);
                              setServiceOpen(false);
                            }}
                            className={`w-full px-4 py-2.5 flex items-center justify-between text-left text-sm transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#FFFFFF] text-[#9A7611] font-semibold"
                                : "text-[#4A5058] hover:bg-[#FFFFFF] hover:text-[#141619]"
                            }`}
                          >
                            <span>{option}</span>
                            <span className="font-mono text-[11px] text-[#9A7611]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          />
          {errors.service && (
            <p className="mt-1.5 text-xs text-rose-600">
              {errors.service.message}
            </p>
          )}
        </div>

        {/* Conditional Other Service Field */}
        {selectedService === "Other" && (
          <div>
            <label
              htmlFor="otherService"
              className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
            >
              Specify Service *
            </label>
            <input
              id="otherService"
              type="text"
              placeholder="Describe the service or integration needed"
              {...register("otherService")}
              className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B]"
            />
            {errors.otherService && (
              <p className="mt-1.5 text-xs text-rose-600">
                {errors.otherService.message}
              </p>
            )}
          </div>
        )}

        <div>
          <label
            htmlFor="projectDescription"
            className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[#4A5058] mb-2"
          >
            Project Requirements &amp; Context *
          </label>
          <textarea
            id="projectDescription"
            rows={5}
            placeholder="Describe your workflow bottleneck, target users, integrations, or timeline..."
            {...register("projectDescription")}
            className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-[#141619] placeholder:text-[#7D838B] resize-y"
          />
          {errors.projectDescription && (
            <p className="mt-1.5 text-xs text-rose-600">
              {errors.projectDescription.message}
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-[#E4DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="font-mono text-xs text-[#7D838B]">
            Protected under mutual NDA upon request.
          </span>

          <MagneticWrap>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-[#141619] hover:bg-[#C59B27] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer"
            >
              <span>
                {isSubmitting ? "Sending Inquiry..." : "Send Project Inquiry →"}
              </span>
            </button>
          </MagneticWrap>
        </div>
      </form>
    </div>
  );
}
