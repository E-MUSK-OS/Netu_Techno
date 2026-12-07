"use client";

import React from "react";
import { motion } from "framer-motion";
import { TextMaskReveal } from "./MotionPrimitives";

const steps = [
  {
    number: "01",
    title: "System Audit & Scope",
    detail:
      "We map your existing bottlenecks, spreadsheets, and third-party APIs before writing a single line of code.",
    deliverable: "Technical blueprint & fixed milestone plan",
  },
  {
    number: "02",
    title: "Relational Architecture",
    detail:
      "Schema design, role-based access boundaries, and queue topology built for ACID data integrity from day one.",
    deliverable: "PostgreSQL schema & API contract",
  },
  {
    number: "03",
    title: "Iterative Engineering",
    detail:
      "Weekly working builds in TypeScript, Next.js, and Node.js—reviewed directly with your operations team.",
    deliverable: "Staging previews & automated checks",
  },
  {
    number: "04",
    title: "Deployment & Handover",
    detail:
      "Production rollout with monitoring, documentation, and 100% repository and infrastructure ownership.",
    deliverable: "Full IP transfer & ongoing SLA",
  },
];

export function StickyProcess() {
  return (
    <section className="py-14 lg:py-28 bg-[#FAF8F4] border-b border-[#E4DFD3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Sticky Editorial Manifesto + Abstract Architectural SVG */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Methodology
              </span>
              <TextMaskReveal>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141619] tracking-[-0.03em] leading-[1.06]">
                  How we take systems from friction to production.
                </h2>
              </TextMaskReveal>
              <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed max-w-md">
                No vague timelines or bloated templates. Every engagement follows a disciplined four-phase engineering lifecycle.
              </p>
            </div>

            {/* Abstract Minimal Architectural Layer Graphic */}
            <div className="pt-4">
              <svg viewBox="0 0 360 140" fill="none" className="w-full max-w-sm">
                <rect x="1" y="1" width="358" height="138" rx="12" stroke="#E4DFD3" fill="#FFFFFF" />
                <line x1="28" y1="70" x2="332" y2="70" stroke="#E4DFD3" strokeDasharray="3 4" />
                <circle cx="56" cy="70" r="8" fill="#FAF8F4" stroke="#C59B27" strokeWidth="2" />
                <circle cx="138" cy="70" r="8" fill="#FAF8F4" stroke="#141619" strokeWidth="2" />
                <circle cx="220" cy="70" r="8" fill="#FAF8F4" stroke="#141619" strokeWidth="2" />
                <circle cx="302" cy="70" r="10" fill="#C59B27" />
                <text x="42" y="106" fill="#7D838B" fontSize="9" fontFamily="monospace">AUDIT</text>
                <text x="118" y="106" fill="#7D838B" fontSize="9" fontFamily="monospace">SCHEMA</text>
                <text x="204" y="106" fill="#7D838B" fontSize="9" fontFamily="monospace">BUILD</text>
                <text x="284" y="106" fill="#9A7611" fontSize="9" fontFamily="monospace" fontWeight="bold">SHIP</text>
              </svg>
            </div>
          </div>

          {/* Right: Scrolling Editorial Timeline (No Cards) */}
          <div className="lg:col-span-7 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
            {steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start"
              >
                <div className="sm:col-span-3 font-display text-4xl sm:text-5xl font-bold text-[#D8D0C0]">
                  {step.number}
                </div>
                <div className="sm:col-span-9 space-y-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141619]">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                    {step.detail}
                  </p>
                  <div className="pt-1 text-xs font-mono text-[#9A7611]">
                    Output → {step.deliverable}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
