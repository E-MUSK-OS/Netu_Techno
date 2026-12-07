"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { MagneticWrap, TextMaskReveal } from "./MotionPrimitives";

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 70, y: 35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-[70vh] md:min-h-[86vh] flex flex-col justify-between bg-[#FAF8F4] border-b border-[#E4DFD3] overflow-hidden"
      style={{
        backgroundImage: `radial-gradient(560px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.09), transparent 65%)`,
      }}
    >
      {/* Looping Animated Architectural Lattice (Light-Mode Vector Graphic) */}
      <div
        className="pointer-events-none absolute right-[-8%] top-[-6%] w-[720px] h-[720px] opacity-[0.42] hidden md:block"
        aria-hidden="true"
      >
        <motion.svg
          viewBox="0 0 600 600"
          fill="none"
          className="w-full h-full"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        >
          <circle cx="300" cy="300" r="260" stroke="#D8D0C0" strokeWidth="1" strokeDasharray="4 8" />
          <circle cx="300" cy="300" r="195" stroke="#C59B27" strokeWidth="1" strokeOpacity="0.45" />
          <circle cx="300" cy="300" r="130" stroke="#D8D0C0" strokeWidth="1" />
          <line x1="40" y1="300" x2="560" y2="300" stroke="#E4DFD3" strokeWidth="1" />
          <line x1="300" y1="40" x2="300" y2="560" stroke="#E4DFD3" strokeWidth="1" />
          <rect
            x="165"
            y="165"
            width="270"
            height="270"
            stroke="#C59B27"
            strokeWidth="1"
            strokeOpacity="0.35"
            transform="rotate(45 300 300)"
          />
          <circle cx="300" cy="40" r="4" fill="#C59B27" />
          <circle cx="560" cy="300" r="3" fill="#141619" />
          <circle cx="300" cy="495" r="3.5" fill="#C59B27" />
        </motion.svg>
      </div>

      {/* Top Metadata Coordinates */}
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D838B]">
        <span className="text-[#9A7611] font-semibold">
          Netu Techno — Surat, India
        </span>
        <span className="hidden sm:inline">21.1702° N, 72.8311° E</span>
      </div>

      {/* Main Oversized Asymmetric Typography */}
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <TextMaskReveal>
              <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[4rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.02]">
                Software engineered
                <br />
                for <span className="text-gold-gradient">quiet scale.</span>
              </h1>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <p className="mt-5 text-base sm:text-lg text-[#4A5058] leading-relaxed max-w-2xl">
                From multi-channel ERPs and commerce backends to official messaging SaaS and workplace platforms—we architect systems built for 24/7 operational reliability.
              </p>
            </TextMaskReveal>
          </div>

          <div className="lg:col-span-3 space-y-6 lg:pb-2">
            <TextMaskReveal delay={0.12}>
              <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                Custom web platforms, multi-tenant SaaS, and operational automation—built from scratch with full code ownership.
              </p>
            </TextMaskReveal>

            <MagneticWrap>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors duration-200 group"
              >
                <span>Initiate a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Rule & Scroll Cue */}
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-6 border-t border-[#E4DFD3] flex items-center justify-between text-xs font-mono text-[#7D838B]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span>Custom Systems</span>
          <span>Commerce &amp; ERP</span>
          <span>Messaging SaaS</span>
          <span>Workplace OS</span>
        </div>
        <a
          href="#proof"
          className="inline-flex items-center gap-1.5 text-[#141619] hover:text-[#9A7611] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#C59B27]" />
        </a>
      </div>
    </section>
  );
}
