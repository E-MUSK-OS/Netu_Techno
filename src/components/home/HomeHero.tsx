"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown } from "lucide-react";
import { MagneticWrap, TextMaskReveal } from "./MotionPrimitives";

const HERO_PHRASES = [
  "quiet scale",
  "real operations",
  "daily reliability",
  "lasting speed",
];

export function HomeHero() {
  const prefersReduced = useReducedMotion();
  const [cursor, setCursor] = useState({ x: 70, y: 35 });
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(HERO_PHRASES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const current = HERO_PHRASES[phraseIdx];

    if (!isDeleting && charCount < current.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 65);
      return () => clearTimeout(t);
    }

    if (!isDeleting && charCount === current.length) {
      const t = setTimeout(() => setIsDeleting(true), 2200);
      return () => clearTimeout(t);
    }

    if (isDeleting && charCount > 0) {
      const t = setTimeout(() => setCharCount((c) => c - 1), 36);
      return () => clearTimeout(t);
    }

    if (isDeleting && charCount === 0) {
      const t = setTimeout(() => {
        setIsDeleting(false);
        setPhraseIdx((p) => (p + 1) % HERO_PHRASES.length);
      }, 220);
      return () => clearTimeout(t);
    }
  }, [prefersReduced, phraseIdx, charCount, isDeleting]);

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
      className="relative min-h-[68vh] md:min-h-[82vh] flex flex-col justify-between bg-[#FAF8F4] border-b border-[#E4DFD3] overflow-hidden"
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
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-7 sm:pt-10 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D838B]">
        <span className="text-[#9A7611] font-semibold">
          Netu Techno · Surat, India
        </span>
        <span className="hidden sm:inline">21.1702° N, 72.8311° E</span>
      </div>

      {/* Main Oversized Asymmetric Typography */}
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 pt-6 pb-12 sm:pt-8 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-9">
            <TextMaskReveal>
              <h1 className="heading-hero">
                Software engineered
                <br />
                for{" "}
                <span className="relative inline-flex flex-wrap items-baseline">
                  <AnimatePresence initial={false} mode="popLayout">
                    {(prefersReduced
                      ? HERO_PHRASES[0]
                      : HERO_PHRASES[phraseIdx].slice(0, charCount)
                    )
                      .split("")
                      .map((char, cIdx) => (
                        <motion.span
                          key={`${phraseIdx}-${cIdx}`}
                          initial={
                            prefersReduced
                              ? false
                              : { opacity: 0, filter: "blur(8px)", y: 6, scale: 0.92 }
                          }
                          animate={{
                            opacity: 1,
                            filter: "blur(0px)",
                            y: 0,
                            scale: 1,
                            transition: {
                              type: "spring",
                              stiffness: 320,
                              damping: 24,
                              mass: 0.6,
                            },
                          }}
                          exit={
                            prefersReduced
                              ? undefined
                              : {
                                  opacity: 0,
                                  filter: "blur(6px)",
                                  scale: 0.9,
                                  transition: { duration: 0.16, ease: "easeOut" },
                                }
                          }
                          className="inline-block text-gold-gradient"
                        >
                          {char === " " ? "\u00A0" : char}
                        </motion.span>
                      ))}
                  </AnimatePresence>
                  <motion.span
                    layout={!prefersReduced}
                    transition={{ type: "spring", stiffness: 460, damping: 32 }}
                    aria-hidden="true"
                    className="inline-block w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#C59B27] ml-1.5 shrink-0"
                  />
                </span>
              </h1>
            </TextMaskReveal>
            <TextMaskReveal delay={0.08}>
              <p className="mt-5 lead-copy max-w-2xl">
                We build reliable software for enterprise operations, ecommerce, business messaging, and workplace management. From relational database architecture and automated API pipelines to cloud deployments, every platform is engineered for high availability, predictable speed, and complete source ownership.
              </p>
            </TextMaskReveal>
          </div>

          <div className="lg:col-span-3 space-y-6 lg:pb-2">
            <TextMaskReveal delay={0.12}>
              <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                Custom web platforms, cloud SaaS, and operational automation built from scratch with full code ownership.
              </p>
            </TextMaskReveal>

            <MagneticWrap>
              <Link
                href="/contact"
                className="btn-primary group"
              >
                <span>Initiate a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticWrap>
          </div>
        </div>
      </div>

      {/* Bottom Editorial Rule & Scroll Cue */}
      <div className="relative max-w-screen-2xl w-full mx-auto px-4 sm:px-6 lg:px-10 pb-8 pt-6 border-t border-[#E4DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-[#7D838B]">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-6 gap-y-2">
          <span>Custom Systems</span>
          <span>Commerce &amp; ERP</span>
          <span>Messaging SaaS</span>
          <span>Workplace OS</span>
        </div>
        <a
          href="#proof"
          className="hidden sm:inline-flex items-center gap-1.5 text-[#141619] hover:text-[#9A7611] transition-colors shrink-0"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 text-[#C59B27]" />
        </a>
      </div>
    </section>
  );
}
