"use client";

import React, { useState } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { TextMaskReveal } from "@/components/home/MotionPrimitives";
import { ContactForm } from "@/components/contact/ContactForm";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

const ENGAGEMENT_STEPS = [
  {
    num: "01",
    title: "Mutual NDA & Discovery",
    detail:
      "We review your operational bottlenecks, existing stack, and security constraints before proposing code.",
  },
  {
    num: "02",
    title: "1-Business-Day Response",
    detail:
      "Every inquiry goes directly to our principal engineering team, not a generic sales script.",
  },
  {
    num: "03",
    title: "Clear Milestone Roadmap",
    detail:
      "You receive a concrete architecture plan, timeline, and fixed milestone structure with 100% code ownership.",
  },
];

export function ContactClient() {
  const shouldReduceMotion = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 75, y: 25 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="bg-[#FAF8F4] text-[#141619] min-h-screen selection:bg-[#C59B27]/20">
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C59B27] origin-left z-50 pointer-events-none"
        />
      )}

      {/* 1. Opening Hero + Hairline Contact Strip */}
      <section
        onMouseMove={handleMouseMove}
        className="relative bg-[#FAF8F4] pt-8 pb-10 sm:pt-14 sm:pb-20 border-b border-[#E4DFD3] overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.08), transparent 65%)`,
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="space-y-5 max-w-4xl">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
              Direct Engineering Inquiries
            </span>
            <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[4rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.03]">
              <TextMaskReveal>
                Tell us what you need to{" "}
                <span className="text-gold-gradient">solve.</span>
              </TextMaskReveal>
            </h1>
            <p className="text-base sm:text-lg text-[#4A5058] leading-relaxed max-w-2xl">
              Share your project scope or operational challenge. Our engineering team in Surat responds within one business day with a practical roadmap.
            </p>
          </div>

          {/* Thin Hairline Direct Contact Strip */}
          <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E4DFD3]">
            <div className="py-4 sm:py-5 sm:pr-6 border-b lg:border-b-0 sm:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Email
              </div>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-1.5 sm:mt-2 block text-sm font-medium text-[#141619] hover:text-[#9A7611] transition-colors"
              >
                {siteConfig.contact.email}
              </a>
            </div>
            <div className="py-4 sm:py-5 sm:pl-6 lg:px-6 border-b lg:border-b-0 lg:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Phone / WhatsApp
              </div>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                className="mt-1.5 sm:mt-2 block text-sm font-medium text-[#141619] hover:text-[#9A7611] transition-colors"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
            <div className="py-4 sm:py-5 sm:pr-6 lg:px-6 border-b sm:border-b-0 sm:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Studio
              </div>
              <div className="mt-1.5 sm:mt-2 text-sm font-medium text-[#141619]">
                Surat, Gujarat 394107
              </div>
            </div>
            <div className="py-4 sm:py-5 sm:pl-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Hours
              </div>
              <div className="mt-1.5 sm:mt-2 text-sm font-medium text-[#141619]">
                Mon to Fri, 9:00 AM to 6:30 PM IST
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Split Inquiry Workspace */}
      <section className="py-10 lg:py-24 bg-[#FAF8F4] border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          {/* Left Sticky Expectations */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 lg:space-y-10">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-4">
                How We Engage
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.025em] leading-[1.1]">
                Direct access to the engineers who build your system.
              </h2>
            </div>

            <div className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              {ENGAGEMENT_STEPS.map((step) => (
                <div key={step.num} className="py-6 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-[#9A7611] font-bold">
                      {step.num}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#141619]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#4A5058] leading-relaxed pl-7">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs font-mono text-[#7D838B]">
              <div className="uppercase tracking-[0.18em] text-[#9A7611]">
                Office Address
              </div>
              <p className="leading-relaxed text-[#4A5058]">
                {siteConfig.contact.address}
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* 3. Unified Closing CTA */}
      <ClosingCtaSection
        eyebrow="Explore Our Work"
        headline="Want to inspect our shipped systems first?"
        ctaText="View Case Studies"
        ctaHref="/projects"
      />
    </div>
  );
}
