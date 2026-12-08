"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { careersData, CareerItem } from "@/config/careers";
import { siteConfig } from "@/config/site";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import {
  TextMaskReveal,
  CountUpNumber,
} from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

const perks = [
  {
    number: "01",
    title: "Clean engineering",
    line: "Typed, modern code. No legacy baggage.",
  },
  {
    number: "02",
    title: "Fair pay",
    line: "Competitive packages, timely reviews, yearly rewards.",
  },
  {
    number: "03",
    title: "Hybrid by default",
    line: "Flexible hours, judged on outcomes, not seat time.",
  },
  {
    number: "04",
    title: "Always learning",
    line: "Learning budget, course reimbursements, peer code reviews.",
  },
  {
    number: "05",
    title: "Real ownership",
    line: "Your code runs live client workflows. No red tape.",
  },
  {
    number: "06",
    title: "Modern stack",
    line: "Next.js, TypeScript, PostgreSQL, Tailwind, modern workflows.",
  },
];

const hiringSteps = [
  {
    number: "01",
    title: "Resume review",
    detail: "We read your projects, code samples, and background within 48 hours.",
  },
  {
    number: "02",
    title: "Technical sync",
    detail: "A 30 minute conversation with an engineering lead about real architecture.",
  },
  {
    number: "03",
    title: "Practical task",
    detail: "A short, realistic coding exercise mirroring daily engineering work in our stack.",
  },
  {
    number: "04",
    title: "Offer & start",
    detail: "Direct offer discussion, clear role scope, and structured onboarding.",
  },
];

function PerkRow({
  perk,
}: {
  perk: { number: string; title: string; line: string };
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inCenter = useInView(rowRef, { margin: "-35% 0px -35% 0px" });
  const prefersReduced = useReducedMotion();

  return (
    <div
      ref={rowRef}
      className={`py-9 sm:py-12 transition-opacity duration-500 ${
        prefersReduced || inCenter ? "opacity-100" : "opacity-30"
      }`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 items-baseline">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="sm:col-span-3 font-display text-4xl sm:text-5xl font-bold text-[#C59B27]"
        >
          {perk.number}
        </motion.div>
        <div className="sm:col-span-9 space-y-2">
          <TextMaskReveal>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
              {perk.title}
            </h3>
          </TextMaskReveal>
          <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
            {perk.line}
          </p>
        </div>
      </div>
    </div>
  );
}

export function CareersClient() {
  const [selectedRole, setSelectedRole] = useState<CareerItem | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(null);
  const [cursor, setCursor] = useState({ x: 75, y: 25 });

  // Modal form state
  const [mounted, setMounted] = useState(false);
  const [isApplying, setIsApplying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experience: "",
    portfolioUrl: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isApplying) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isApplying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isApplying) {
        handleCloseModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isApplying]);

  const handleOpenApply = (role: CareerItem) => {
    setSelectedRole(role);
    setFormSubmitted(false);
    setFormError(null);
    setResumeFile(null);
    setIsApplying(true);
  };

  const handleCloseModal = () => {
    setIsApplying(false);
    setSelectedRole(null);
    setFormSubmitted(false);
    setFormError(null);
    setIsSubmitting(false);
    setResumeFile(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.phone.length !== 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return;
    }
    const trimmedPortfolio = formData.portfolioUrl.trim();
    let isValidPortfolio = false;
    try {
      const parsedUrl = new URL(trimmedPortfolio);
      isValidPortfolio =
        parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:";
    } catch {
      isValidPortfolio = false;
    }
    if (!trimmedPortfolio || !isValidPortfolio) {
      setFormError(
        "Please enter a valid GitHub or portfolio link (e.g. https://github.com/handle)."
      );
      return;
    }
    if (!resumeFile) {
      setFormError("Please upload your resume in PDF format.");
      return;
    }
    if (
      resumeFile.type !== "application/pdf" &&
      !resumeFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFormError("Only PDF files are accepted.");
      return;
    }
    if (resumeFile.size > 10 * 1024 * 1024) {
      setFormError("Resume file size must not exceed 10MB.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      const payload = new FormData();
      payload.append("roleTitle", selectedRole?.title || "Engineering Position");
      payload.append("fullName", formData.fullName);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("experience", formData.experience);
      payload.append("portfolioUrl", formData.portfolioUrl);
      payload.append("resume", resumeFile);

      const res = await fetch("/api/careers/apply", {
        method: "POST",
        body: payload,
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setFormSubmitted(true);
      } else {
        setFormError(data.error || "Failed to submit application. Please email us directly.");
      }
    } catch {
      setFormError(
        `Network error. Email your resume directly to ${siteConfig.contact.careersEmail}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredRoles =
    filter === "all"
      ? careersData
      : careersData.filter((r) => r.id.toLowerCase().includes(filter));

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <>
      {/* 1. Full-Bleed Typographic Hero */}
      <section
        onMouseMove={handleMouseMove}
        className="relative bg-[#FAF8F4] pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E4DFD3] overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.08), transparent 65%)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EDE8DC 1px, transparent 1px), linear-gradient(to bottom, #EDE8DC 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D838B]">
            <span className="text-[#9A7611] font-semibold">
              Careers · Surat, India &amp; Hybrid
            </span>
            <span className="hidden sm:inline">Engineering Guild</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <TextMaskReveal>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.03]">
                  Build software that runs{" "}
                  <span className="text-gold-gradient">real businesses.</span>
                </h1>
              </TextMaskReveal>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <TextMaskReveal delay={0.1}>
                <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                  Join a focused team of engineers shipping production web platforms, ERPs, and SaaS systems without corporate bloat.
                </p>
              </TextMaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Oversized Animated Figure Row (No Boxes) */}
      <section className="bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DFD3]">
            <div className="py-10 sm:py-12 sm:pr-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={careersData.length} />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Open Positions
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                Frontend, Backend &amp; Full Stack roles
              </p>
            </div>

            <div className="py-10 sm:py-12 sm:px-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={4} suffix="+" />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Platforms Shipped
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                [Placeholder: Update with total team size / years]
              </p>
            </div>

            <div className="py-10 sm:py-12 sm:pl-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={48} suffix="h" />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Application Review
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                Direct feedback from senior engineers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Option A: Sticky Split-Screen Perks List (Zero Cards, Zero Icons) */}
      <section className="py-14 lg:py-28 bg-[#FAF8F4] border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Sticky Left Side */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Culture
              </span>
              <TextMaskReveal>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141619] tracking-[-0.03em] leading-[1.06]">
                  Why engineers join us
                </h2>
              </TextMaskReveal>
              <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed max-w-sm">
                High autonomy, clean systems, and work that ships directly to production.
              </p>
            </div>

            {/* Scrolling Right Side */}
            <div className="lg:col-span-7 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              {perks.map((perk) => (
                <PerkRow key={perk.number} perk={perk} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Open Positions — Full-Width Rows (No Job Cards) */}
      <section className="py-14 lg:py-28 bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Openings
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.03em]">
                Open Engineering Roles
              </h2>
            </div>

            {/* Minimal Text-Only Filter Bar */}
            <div className="flex flex-wrap items-center gap-6 border-b border-[#E4DFD3] pb-2 text-xs font-mono">
              {[
                { key: "all", label: `All (${careersData.length})` },
                { key: "frontend", label: "Frontend" },
                { key: "backend", label: "Backend" },
                { key: "fullstack", label: "Full Stack" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`pb-1 transition-colors cursor-pointer relative ${
                    filter === tab.key
                      ? "text-[#141619] font-bold"
                      : "text-[#7D838B] hover:text-[#141619]"
                  }`}
                >
                  {tab.label}
                  {filter === tab.key && (
                    <span className="absolute bottom-[-9px] left-0 right-0 h-[2px] bg-[#C59B27]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
            {filteredRoles.map((role) => {
              const isOpen = expandedRoleId === role.id;

              return (
                <article key={role.id} id={role.slug} className="scroll-mt-24">
                  <button
                    type="button"
                    onClick={() => setExpandedRoleId(isOpen ? null : role.id)}
                    aria-expanded={isOpen}
                    className="w-full py-7 sm:py-9 px-2 text-left cursor-pointer group hover:bg-[#FAF8F4]/70 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-center">
                      <div className="lg:col-span-5">
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight group-hover:text-[#9A7611] group-hover:translate-x-1 transition-all duration-200">
                          {role.title}
                        </h3>
                      </div>

                      <div className="lg:col-span-5 text-xs sm:text-sm font-mono text-[#7D838B]">
                        {role.location} &nbsp;•&nbsp; {role.employmentType} &nbsp;•&nbsp;{" "}
                        {role.experienceLevel}
                      </div>

                      <div className="lg:col-span-2 flex lg:justify-end items-center gap-2 text-sm font-semibold text-[#9A7611]">
                        <span>{isOpen ? "Close" : "Inspect"}</span>
                        <span
                          className={`inline-block transition-transform duration-200 ${
                            isOpen ? "rotate-90" : "group-hover:translate-x-1"
                          }`}
                        >
                          →
                        </span>
                      </div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden bg-[#FAF8F4]"
                      >
                        <div className="px-4 sm:px-8 py-8 sm:py-10 border-t border-[#E4DFD3] space-y-8">
                          <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed max-w-3xl">
                            {role.overview}
                          </p>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#E4DFD3]">
                            <div className="space-y-3">
                              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold block">
                                Responsibilities
                              </span>
                              <ul className="space-y-2 text-sm text-[#141619]">
                                {role.responsibilities.map((resp, i) => (
                                  <li key={i} className="flex gap-2.5 leading-snug">
                                    <span className="font-mono text-xs text-[#9A7611] mt-0.5">
                                      0{i + 1}
                                    </span>
                                    <span>{resp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="space-y-3">
                              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D838B] font-semibold block">
                                Requirements
                              </span>
                              <ul className="space-y-2 text-sm text-[#4A5058]">
                                {role.requiredSkills.map((req, i) => (
                                  <li key={i} className="flex gap-2.5 leading-snug">
                                    <span className="text-[#C59B27]">—</span>
                                    <span>{req}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-6 border-t border-[#E4DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="text-xs font-mono text-[#7D838B]">
                              Stack: {role.technologies.join("  •  ")}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenApply(role)}
                              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
                            >
                              <span>Apply for Role →</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Hiring Process — Numbered Vertical Timeline with Thin Lines (No Step Boxes) */}
      <section className="py-14 lg:py-28 bg-[#FAF8F4] border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Process
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.03em]">
                Four direct steps from application to offer
              </h2>
              <p className="text-sm text-[#4A5058] leading-relaxed max-w-sm">
                Focused on real engineering skills and architecture, never trivia.
              </p>
            </div>

            <div className="lg:col-span-7 border-l border-[#E4DFD3] pl-6 sm:pl-10 space-y-10">
              {hiringSteps.map((step) => (
                <div key={step.number} className="relative space-y-1.5">
                  <span className="absolute -left-[29px] sm:-left-[45px] top-1.5 w-2 h-2 rounded-full bg-[#C59B27]" />
                  <div className="text-xs font-mono font-bold text-[#9A7611]">
                    {step.number}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141619]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Full-Bleed Open Pitch Closing Band */}
      <ClosingCtaSection
        eyebrow="Open Pitch"
        headline="Don’t see your exact role? Send us your work."
        ctaText="Email Your Portfolio"
        ctaHref={`mailto:${siteConfig.contact.careersEmail}?subject=Open%20Engineering%20Pitch%20-%20Netu%20Techno`}
      />

      {/* Application Modal (Preserves /api/careers/apply, zero icon library icons) */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isApplying && selectedRole && (
              <div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby="apply-modal-title"
                onClick={handleCloseModal}
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-[#141619]/40 backdrop-blur-xs"
                />

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-xl bg-white border border-[#E4DFD3] p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto my-auto"
                >
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="absolute top-5 right-5 text-xl leading-none text-[#7D838B] hover:text-[#141619] cursor-pointer px-2 py-1"
                    aria-label="Close modal"
                  >
                    ×
                  </button>

                  {formSubmitted ? (
                    <div className="py-8 space-y-4">
                      <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold block">
                        Received
                      </span>
                      <h3 className="font-display text-2xl font-bold text-[#141619]">
                        Application Submitted
                      </h3>
                      <p className="text-sm text-[#4A5058] leading-relaxed">
                        Thank you for applying for <strong>{selectedRole.title}</strong>. Our engineering leads review all applications within 48 business hours.
                      </p>
                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={handleCloseModal}
                          className="px-6 py-2.5 rounded-full bg-[#141619] text-white text-xs font-semibold hover:bg-[#C59B27] transition-colors cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="mb-6">
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold">
                          Engineering Application
                        </span>
                        <h3
                          id="apply-modal-title"
                          className="font-display text-2xl font-bold text-[#141619] tracking-tight mt-1"
                        >
                          {selectedRole.title}
                        </h3>
                      </div>

                      <form onSubmit={handleFormSubmit} className="space-y-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Alex Sharma"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#C59B27] focus:outline-none text-[#141619]"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                              Email *
                            </label>
                            <input
                              type="email"
                              required
                              placeholder="alex@domain.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#C59B27] focus:outline-none text-[#141619]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                              Phone (10 digits) *
                            </label>
                            <input
                              type="tel"
                              required
                              inputMode="numeric"
                              pattern="[0-9]{10}"
                              maxLength={10}
                              placeholder="9876543210"
                              value={formData.phone}
                              onChange={(e) => {
                                const onlyDigits = e.target.value.replace(/\D/g, "").slice(0, 10);
                                setFormData({ ...formData, phone: onlyDigits });
                                if (formError) setFormError(null);
                              }}
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#C59B27] focus:outline-none text-[#141619]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                              Experience
                            </label>
                            <input
                              type="text"
                              placeholder="e.g. 2 Years"
                              value={formData.experience}
                              onChange={(e) =>
                                setFormData({ ...formData, experience: e.target.value })
                              }
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#C59B27] focus:outline-none text-[#141619]"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                              GitHub / Portfolio *
                            </label>
                            <input
                              type="url"
                              required
                              placeholder="https://github.com/handle"
                              value={formData.portfolioUrl}
                              onChange={(e) =>
                                setFormData({ ...formData, portfolioUrl: e.target.value })
                              }
                              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F4] border border-[#E4DFD3] focus:border-[#C59B27] focus:outline-none text-[#141619]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-[#4A5058] mb-1.5">
                            Resume (PDF, max 10MB) *
                          </label>
                          {!resumeFile ? (
                            <label
                              htmlFor="resume-file-input"
                              className="block p-4 border border-dashed border-[#D8D0C0] hover:border-[#C59B27] bg-[#FAF8F4] text-center cursor-pointer transition-colors"
                            >
                              <span className="text-xs font-semibold text-[#141619] block">
                                Select PDF Resume
                              </span>
                              <input
                                id="resume-file-input"
                                type="file"
                                accept=".pdf,application/pdf"
                                required
                                className="sr-only"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    if (
                                      file.type !== "application/pdf" &&
                                      !file.name.toLowerCase().endsWith(".pdf")
                                    ) {
                                      setFormError("Only PDF files are accepted.");
                                      e.target.value = "";
                                      return;
                                    }
                                    if (file.size > 10 * 1024 * 1024) {
                                      setFormError("Resume file size must be under 10MB.");
                                      e.target.value = "";
                                      return;
                                    }
                                    setResumeFile(file);
                                    setFormError(null);
                                  }
                                }}
                              />
                            </label>
                          ) : (
                            <div className="p-3 bg-[#FAF8F4] border border-[#E4DFD3] flex items-center justify-between gap-3">
                              <div className="text-xs font-mono text-[#141619] truncate">
                                {resumeFile.name} ({(resumeFile.size / 1024).toFixed(0)} KB)
                              </div>
                              <button
                                type="button"
                                onClick={() => setResumeFile(null)}
                                className="text-xs font-mono text-[#9A7611] hover:text-[#141619] cursor-pointer"
                              >
                                Remove
                              </button>
                            </div>
                          )}
                        </div>

                        {formError && (
                          <p className="text-xs text-rose-700 font-medium">{formError}</p>
                        )}

                        <div className="pt-3 flex items-center justify-end gap-4">
                          <button
                            type="button"
                            onClick={handleCloseModal}
                            disabled={isSubmitting}
                            className="text-xs font-semibold text-[#7D838B] hover:text-[#141619] cursor-pointer"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="px-6 py-2.5 rounded-full bg-[#141619] hover:bg-[#C59B27] disabled:opacity-60 text-white text-xs font-semibold transition-colors cursor-pointer"
                          >
                            {isSubmitting ? "Submitting..." : "Submit Application →"}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
