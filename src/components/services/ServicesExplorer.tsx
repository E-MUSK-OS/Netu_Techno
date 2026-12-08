"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { servicesData } from "@/config/services";
import {
  TextMaskReveal,
  CountUpNumber,
} from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

export function ServicesExplorer() {
  const [openId, setOpenId] = useState<string | null>(servicesData[0]?.id ?? null);
  const [cursor, setCursor] = useState({ x: 70, y: 30 });
  const prefersReduced = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <>
      {/* 1. Full-Bleed Architectural Hero */}
      <section
        onMouseMove={handleMouseMove}
        className="relative bg-[#FAF8F4] pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E4DFD3] overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.08), transparent 65%)`,
        }}
      >
        {/* Fine 72px blueprint grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EDE8DC 1px, transparent 1px), linear-gradient(to bottom, #EDE8DC 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
          aria-hidden="true"
        />

        {/* Subtle geometric vector accent */}
        <div
          className="pointer-events-none absolute right-[-6%] top-[-10%] w-[520px] h-[520px] opacity-35 hidden lg:block"
          aria-hidden="true"
        >
          <motion.svg
            viewBox="0 0 500 500"
            fill="none"
            className="w-full h-full"
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
          >
            <circle cx="250" cy="250" r="210" stroke="#D8D0C0" strokeWidth="1" strokeDasharray="3 7" />
            <circle cx="250" cy="250" r="145" stroke="#C59B27" strokeWidth="1" strokeOpacity="0.4" />
            <line x1="40" y1="250" x2="460" y2="250" stroke="#E4DFD3" strokeWidth="1" />
            <line x1="250" y1="40" x2="250" y2="460" stroke="#E4DFD3" strokeWidth="1" />
            <circle cx="250" cy="40" r="3.5" fill="#C59B27" />
          </motion.svg>
        </div>

        <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D838B]">
            <span className="text-[#9A7611] font-semibold">
              02 / Services &amp; Capabilities
            </span>
            <span className="hidden sm:inline">Netu Techno Engineering</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <TextMaskReveal>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.25rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.03]">
                  Systems built to{" "}
                  <span className="text-gold-gradient">solve real bottlenecks.</span>
                </h1>
              </TextMaskReveal>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <TextMaskReveal delay={0.1}>
                <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                  Eight focused engineering disciplines covering custom SaaS, marketplace APIs, and fast web platforms.
                </p>
              </TextMaskReveal>
            </div>
          </div>

          {/* Continuous Right-to-Left Marquee Jump Strip (Text-only, hairline separated) */}
          <div className="pt-6 border-t border-[#E4DFD3] overflow-hidden">
            <motion.div
              animate={prefersReduced ? undefined : { x: ["0%", "-50%"] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-8 w-max text-xs font-mono"
            >
              {(prefersReduced ? servicesData : [...servicesData, ...servicesData]).map(
                (s, idx) => {
                  const displayIndex = (idx % servicesData.length) + 1;
                  return (
                    <a
                      key={`${s.id}-${idx}`}
                      href={`#${s.slug}`}
                      onClick={() => setOpenId(s.id)}
                      className="shrink-0 text-[#4A5058] hover:text-[#9A7611] transition-colors whitespace-nowrap"
                    >
                      <span className="text-[#9A7611] mr-1.5">
                        {String(displayIndex).padStart(2, "0")}
                      </span>
                      {s.title}
                    </a>
                  );
                }
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Oversized Typographic Proof Strip (No Cards) */}
      <section className="bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DFD3]">
            <div className="py-8 sm:py-10 sm:pr-8">
              <div className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={8} />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Core Disciplines
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                Complete engineering, commerce, APIs &amp; cloud
              </p>
            </div>

            <div className="py-8 sm:py-10 sm:px-8">
              <div className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={100} suffix="%" />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                IP Ownership
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                Complete repository, schema &amp; infra handover
              </p>
            </div>

            <div className="py-8 sm:py-10 sm:pl-8">
              <div className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={1} suffix=" Day" />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Technical Response
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">
                Direct engineering scope &amp; timeline within 1 business day
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Width Numbered Service Ledger (Zero Cards, Zero Icons) */}
      <section className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Service Index
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.03em]">
                Select a discipline to inspect scope
              </h2>
            </div>
            <span className="text-xs font-mono text-[#7D838B]">
              Click any row to expand deliverables &amp; stack
            </span>
          </div>

          <div className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
            {servicesData.map((service, idx) => {
              const isOpen = openId === service.id;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <article
                  key={service.id}
                  id={service.slug}
                  className="scroll-mt-24 transition-colors duration-200"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                    aria-expanded={isOpen}
                    className="w-full py-7 sm:py-9 px-2 sm:px-4 text-left cursor-pointer group hover:bg-white/70 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-baseline">
                      <div className="lg:col-span-1 text-xs font-mono font-bold text-[#9A7611]">
                        {num}
                      </div>

                      <div className="lg:col-span-5">
                        <h3
                          className={`font-display text-xl sm:text-2xl lg:text-[1.75rem] font-bold tracking-tight transition-transform duration-200 ${
                            isOpen
                              ? "text-[#9A7611]"
                              : "text-[#141619] group-hover:translate-x-2 group-hover:text-[#9A7611]"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>

                      <div className="lg:col-span-5 text-sm text-[#4A5058] leading-relaxed">
                        {service.shortDescription}
                      </div>

                      <div className="lg:col-span-1 flex lg:justify-end font-mono text-lg text-[#9A7611]">
                        {isOpen ? "−" : "+"}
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
                        className="overflow-hidden bg-white"
                      >
                        <div className="px-4 sm:px-8 lg:px-12 py-8 sm:py-10 border-t border-[#E4DFD3] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                          {/* Left: Approach & Tech Stack */}
                          <div className="lg:col-span-5 space-y-6">
                            <div className="space-y-2">
                              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold block">
                                Technical Approach
                              </span>
                              <p className="text-sm text-[#4A5058] leading-relaxed">
                                {service.technicalApproach}
                              </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-[#E4DFD3]">
                              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D838B] block">
                                Best Fit
                              </span>
                              <p className="text-sm text-[#141619] font-medium leading-relaxed">
                                {service.whoNeedsThis}
                              </p>
                            </div>

                            <div className="space-y-2 pt-4 border-t border-[#E4DFD3]">
                              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D838B] block">
                                Core Stack
                              </span>
                              <p className="text-xs font-mono text-[#4A5058] leading-relaxed">
                                {service.technologies.join("  •  ")}
                              </p>
                            </div>
                          </div>

                          {/* Right: Deliverables & Outcomes */}
                          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[#E4DFD3] lg:pl-10">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                              <div className="space-y-3">
                                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold block">
                                  Deliverables
                                </span>
                                <ul className="space-y-2.5 text-sm text-[#141619]">
                                  {service.whatWeDeliver.slice(0, 4).map((item, i) => (
                                    <li key={i} className="leading-snug flex gap-2.5">
                                      <span className="font-mono text-xs text-[#9A7611] mt-0.5">
                                        0{i + 1}
                                      </span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="space-y-3">
                                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#7D838B] font-semibold block">
                                  Outcomes
                                </span>
                                <ul className="space-y-2.5 text-sm text-[#4A5058]">
                                  {service.businessOutcomes.slice(0, 4).map((item, i) => (
                                    <li key={i} className="leading-snug flex gap-2.5">
                                      <span className="text-[#C59B27]">—</span>
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="pt-6 border-t border-[#E4DFD3] flex items-center justify-between">
                              <span className="text-xs font-mono text-[#7D838B]">
                                Scope &amp; timeline tailored to requirements
                              </span>
                              <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors"
                              >
                                <span>Discuss this service →</span>
                              </Link>
                            </div>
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

      {/* 4. Full-Bleed Typographic Closing Band */}
      <ClosingCtaSection
        eyebrow="Technical Scoping"
        headline="Not sure which architecture fits? Let’s map it together."
        ctaText="Schedule a Scoping Call"
      />
    </>
  );
}
