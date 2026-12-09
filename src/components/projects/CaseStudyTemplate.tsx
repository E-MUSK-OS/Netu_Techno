"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import {
  TextMaskReveal,
  CountUpNumber,
} from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";
import type { CaseStudyData } from "@/lib/caseStudy";

export function CaseStudyTemplate({ data }: { data: CaseStudyData }) {
  const shouldReduceMotion = useReducedMotion();
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [hoverNext, setHoverNext] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  // Global top scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Hero visual parallax
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroVisualY = useTransform(heroProgress, [0, 1], [0, -70]);

  // Challenge scroll highlight
  const challengeRef = useRef<HTMLElement>(null);
  const { scrollYProgress: challengeProgress } = useScroll({
    target: challengeRef,
    offset: ["start 0.78", "end 0.45"],
  });

  // Approach vertical line draw
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.7", "end 0.6"],
  });
  const lineScaleY = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 26,
  });

  // Showcase dual-speed parallax
  const showcaseRef = useRef<HTMLElement>(null);
  const { scrollYProgress: showcaseProgress } = useScroll({
    target: showcaseRef,
    offset: ["start end", "end start"],
  });
  const leftFrameY = useTransform(showcaseProgress, [0, 1], [48, -48]);
  const rightFrameY = useTransform(showcaseProgress, [0, 1], [-36, 56]);

  const handleNextProjectClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (shouldReduceMotion) {
      router.push(`/projects/${data.nextProject.slug}`);
      return;
    }
    setTransitioning(true);
    setTimeout(() => {
      router.push(`/projects/${data.nextProject.slug}`);
    }, 320);
  };

  return (
    <motion.div
      animate={transitioning ? { opacity: 0, y: -16 } : { opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#FAF8F4] text-[#141619] min-h-screen selection:bg-[#C59B27]/20"
    >
      {/* Top Scroll-Linked Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C59B27] origin-left z-50 pointer-events-none"
        />
      )}

      {/* 1. OPENING HERO */}
      <section
        ref={heroRef}
        className="relative flex flex-col justify-between pt-10 sm:pt-14 pb-12 border-b border-[#E4DFD3] overflow-hidden"
      >
        <div className="site-container w-full">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#141619] max-w-5xl">
            <TextMaskReveal delay={0.05}>{data.shortTitle}</TextMaskReveal>
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-[#4A5058] max-w-3xl leading-relaxed font-sans">
            {data.subtitle}
          </p>

          {data.liveUrl && (
            <div className="mt-6">
              <a
                href={data.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] hover:text-[#141619] transition-colors"
              >
                Live Link ↗
              </a>
            </div>
          )}
        </div>

        {/* Cropped Parallax Architectural Visual */}
        <div className="site-container w-full mt-14 md:mt-20">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            style={shouldReduceMotion ? undefined : { y: heroVisualY }}
            className="relative w-full aspect-[16/10] md:aspect-auto md:h-[480px] border border-[#E4DFD3] bg-[#FFFFFF] overflow-hidden"
          >
            {data.heroImage ? (
              <img
                src={data.heroImage}
                alt={data.shortTitle}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex flex-col justify-between p-8 md:p-14 bg-[#FFFFFF]">
                <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-6">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611]">
                    System Telemetry · {data.shortTitle}
                  </span>
                  <span className="font-mono text-xs text-[#7D838B]">
                    {data.heroVisual.headline}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end my-auto py-8">
                  <div className="md:col-span-6">
                    <div className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#141619]">
                      {data.heroVisual.statMetric}
                    </div>
                    <div className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
                      {data.heroVisual.statLabel}
                    </div>
                  </div>
                  <div className="md:col-span-6 grid grid-cols-3 gap-6 border-t md:border-t-0 md:border-l border-[#E4DFD3] pt-6 md:pt-0 md:pl-8">
                    {data.heroVisual.metrics.slice(0, 3).map((m, idx) => (
                      <div key={idx}>
                        <div className="font-display text-xl md:text-2xl font-bold text-[#141619]">
                          {m.value}
                        </div>
                        <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#7D838B]">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-[1px] w-full bg-[#E4DFD3]" />
              </div>
            )}
          </motion.div>

          {/* Thin Hairline Info Strip */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#E4DFD3]">
            <div className="py-5 sm:pr-6 border-b lg:border-b-0 lg:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Client / Industry
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {data.info.clientIndustry}
              </div>
            </div>
            <div className="py-5 sm:px-6 border-b lg:border-b-0 lg:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Services
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {data.info.services}
              </div>
            </div>
            <div className="py-5 sm:pr-6 lg:px-6 border-b sm:border-b-0 sm:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Year / Status
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {data.info.year}
              </div>
            </div>
            <div className="py-5 sm:pl-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Duration
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {data.info.duration}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERVIEW — Sticky Split Layout */}
      <section className="section-pad border-b border-[#E4DFD3]">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-5">
                01 Overview
              </div>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.18] tracking-[-0.02em] text-[#141619]">
                {data.overview.leadSentence}
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10 text-base md:text-lg leading-[1.75] text-[#4A5058]">
            {data.overview.contextParagraphs.map((para, idx) => (
              <p
                key={idx}
                className={
                  idx > 0 ? "pt-10 border-t border-[#E4DFD3]" : undefined
                }
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 3. THE CHALLENGE — Scroll-Drawn Gold Rule & Staggered Problem Breakdown */}
      <section
        ref={challengeRef}
        className="section-pad bg-[#FFFFFF] border-b border-[#E4DFD3]"
      >
        <div className="site-container">
          <div className="flex items-center justify-between gap-6 mb-8">
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611]">
              02 The Challenge
            </div>
            <div className="font-mono text-xs text-[#7D838B]">
              {String(data.challenge.lines.length).padStart(2, "0")} Core Bottlenecks
            </div>
          </div>

          <div className="relative h-[2px] w-full bg-[#E4DFD3] mb-12 overflow-hidden">
            {!shouldReduceMotion && (
              <motion.div
                style={{ scaleX: challengeProgress }}
                className="absolute inset-0 bg-[#C59B27] origin-left"
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-6">
              <motion.p
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45 }}
                className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.2] tracking-[-0.025em] text-[#141619]"
              >
                {data.challenge.pullSegments.map((seg, idx) => (
                  <span
                    key={idx}
                    className={seg.highlight ? "text-[#9A7611]" : "text-[#141619]"}
                  >
                    {seg.text}{" "}
                  </span>
                ))}
              </motion.p>
            </div>

            <div className="lg:col-span-6 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              {data.challenge.lines.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="py-6 group hover:pl-3 transition-all duration-300"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A7611] mb-2">
                    0{idx + 1} Friction Point
                  </div>
                  <p className="text-sm md:text-base leading-relaxed text-[#4A5058] group-hover:text-[#141619] transition-colors">
                    {line}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. THE APPROACH / SOLUTION — Self-Drawing Vertical Timeline + Layered Active Visual */}
      <section className="section-pad border-b border-[#E4DFD3]">
        <div className="site-container">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-14">
            03 The Approach
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            {/* Left: Self-Drawing Vertical Timeline */}
            <div ref={timelineRef} className="lg:col-span-6 relative pl-8 md:pl-12">
              <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#E4DFD3]" />
              {!shouldReduceMotion && (
                <motion.div
                  style={{ scaleY: lineScaleY }}
                  className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#C59B27] origin-top"
                />
              )}

              <div className="space-y-10 md:space-y-24">
                {data.approachSteps.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    onViewportEnter={() => setActiveStep(idx)}
                    viewport={{ amount: 0.55 }}
                    onMouseEnter={() => setActiveStep(idx)}
                    className={`transition-opacity duration-300 ${
                      activeStep === idx ? "opacity-100" : "opacity-55"
                    }`}
                  >
                    <div className="font-mono text-xs tracking-[0.2em] text-[#9A7611] mb-3">
                      {step.number}
                    </div>
                    <h3 className="font-display text-2xl md:text-3xl font-bold text-[#141619] tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#4A5058]">
                      {step.summary}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Sticky Changing Architectural Layer Visual */}
            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28 border border-[#E4DFD3] bg-[#FFFFFF] p-8 md:p-12 min-h-[380px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
                    Architecture Layer
                  </span>
                  <span className="font-mono text-xs text-[#9A7611]">
                    {data.approachSteps[activeStep]?.number} /{" "}
                    {String(data.approachSteps.length).padStart(2, "0")}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    className="py-10 space-y-6"
                  >
                    <div className="font-mono text-xs uppercase tracking-[0.15em] text-[#9A7611]">
                      {data.approachSteps[activeStep]?.visualLabel}
                    </div>
                    <div className="font-display text-2xl md:text-3xl font-bold text-[#141619]">
                      {data.approachSteps[activeStep]?.title}
                    </div>
                    <div className="space-y-4 pt-4 border-t border-[#E4DFD3]">
                      {data.approachSteps[activeStep]?.visualNodes.map(
                        (node, nIdx) => (
                          <div
                            key={nIdx}
                            className="text-sm leading-relaxed text-[#4A5058]"
                          >
                            {node}
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 border-t border-[#E4DFD3] flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D838B]">
                  <span>System Blueprint</span>
                  <span>Scroll to step</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. VISUAL SHOWCASE — Full-Bleed Dual-Speed Parallax + Horizontal Gallery */}
      <section
        ref={showcaseRef}
        className="py-14 md:py-28 lg:py-36 bg-[#FFFFFF] border-b border-[#E4DFD3] overflow-hidden"
      >
        <div className="site-container">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-12">
            04 Visual Showcase
          </div>

          {/* Differently sized dual-speed frames */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: leftFrameY }}
              className="lg:col-span-7 border border-[#E4DFD3] bg-[#FAF8F4] p-8 md:p-12 min-h-[340px] flex flex-col justify-between"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
                Primary Interface · {data.shortTitle}
              </div>
              <div className="my-10">
                <div className="font-display text-2xl md:text-3xl font-bold text-[#141619] leading-tight">
                  {data.heroVisual.headline}
                </div>
                <p className="mt-4 text-sm md:text-base text-[#4A5058] max-w-xl">
                  {data.subtitle}
                </p>
              </div>
              <div className="border-t border-[#E4DFD3] pt-5 flex justify-between font-mono text-xs text-[#9A7611]">
                <span>{data.heroVisual.statLabel}</span>
                <span>{data.heroVisual.statMetric}</span>
              </div>
            </motion.div>

            <motion.div
              style={shouldReduceMotion ? undefined : { y: rightFrameY }}
              className="lg:col-span-5 border border-[#E4DFD3] bg-[#FAF8F4] p-8 md:p-10 min-h-[260px] flex flex-col justify-between lg:mt-24"
            >
              <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
                Live Operational Matrix
              </div>
              <div className="divide-y divide-[#E4DFD3] my-6">
                {data.heroVisual.metrics.slice(0, 3).map((m, i) => (
                  <div key={i} className="py-4 flex items-baseline justify-between">
                    <span className="font-mono text-xs uppercase tracking-wider text-[#7D838B]">
                      {m.label}
                    </span>
                    <span className="font-display text-xl font-bold text-[#141619]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D838B]">
                Instant telemetry
              </div>
            </motion.div>
          </div>
        </div>

        {/* Horizontal Scroll Gallery of Key Screens */}
        <div className="mt-20 border-t border-[#E4DFD3] pt-14">
          <div className="site-container mb-8 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
              Key Module Screens
            </span>
            <span className="font-mono text-xs text-[#7D838B]">
              {String(data.showcase.galleryScreens.length).padStart(2, "0")} Screens
            </span>
          </div>

          <div className="overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div
              className={
                shouldReduceMotion
                  ? "flex gap-8 overflow-x-auto px-4 sm:px-6 lg:px-10"
                  : "animate-marquee-left gap-8 pr-8"
              }
            >
              {(shouldReduceMotion
                ? data.showcase.galleryScreens
                : [...data.showcase.galleryScreens, ...data.showcase.galleryScreens]
              ).map((screen, idx) => (
                <div
                  key={`${screen.index}-${idx}`}
                  className="w-[300px] sm:w-[380px] md:w-[440px] shrink-0 border border-[#E4DFD3] bg-[#FAF8F4] p-7 sm:p-8 flex flex-col justify-between min-h-[250px]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4 border-b border-[#E4DFD3] pb-4">
                    <span className="font-mono text-xs text-[#9A7611] shrink-0">
                      {screen.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#7D838B] sm:text-right break-words">
                      {screen.subtitle}
                    </span>
                  </div>
                  <div className="py-5">
                    <h4 className="font-display text-xl md:text-2xl font-bold text-[#141619]">
                      {screen.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#4A5058]">
                      {screen.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. RESULTS — Oversized Animated Counters */}
      <section className="section-pad border-b border-[#E4DFD3]">
        <div className="site-container">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-14">
            05 Results
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            {data.results.map((res, idx) => {
              const formattedSuffix =
                res.suffix && /^[a-zA-Z]/.test(res.suffix)
                  ? ` ${res.suffix}`
                  : res.suffix;
              return (
                <div key={idx} className="border-t border-[#141619] pt-7">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#141619]">
                    {res.prefix && <span>{res.prefix}</span>}
                    <CountUpNumber
                      target={res.value}
                      decimals={res.decimals}
                      suffix={formattedSuffix}
                    />
                  </div>
                  <div className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611]">
                    {res.label}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5058]">
                    {res.context}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. TECH STACK — Clean Typographic List */}
      <section className="section-pad bg-[#FFFFFF] border-b border-[#E4DFD3]">
        <div className="site-container">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-10">
            06 Tech Stack
          </div>

          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-4">
            {data.techStack.map((tech, idx) => (
              <React.Fragment key={tech}>
                <span className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-[-0.02em] text-[#141619] hover:text-[#9A7611] transition-colors cursor-default">
                  {tech}
                </span>
                {idx < data.techStack.length - 1 && (
                  <span className="font-mono text-xl text-[#C59B27]/70 select-none">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CLIENT QUOTE (Only rendered when a real quote exists) */}
      {data.clientQuote && (
        <section className="section-pad border-b border-[#E4DFD3]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7 }}
            className="max-w-[1100px] mx-auto px-6 md:px-12"
          >
            <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-8">
              07 Client Perspective
            </div>
            <blockquote className="font-display text-2xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[-0.02em] text-[#141619]">
              &ldquo;{data.clientQuote.quote}&rdquo;
            </blockquote>
            <div className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
              {data.clientQuote.author}, {data.clientQuote.role}
            </div>
          </motion.div>
        </section>
      )}

      {/* 9. NEXT PROJECT — Giant Full-Width Interactive Link */}
      <section className="border-b border-[#E4DFD3] relative overflow-hidden">
        <Link
          href={`/projects/${data.nextProject.slug}`}
          onClick={handleNextProjectClick}
          onMouseEnter={() => setHoverNext(true)}
          onMouseLeave={() => setHoverNext(false)}
          className="block py-14 md:py-28 site-container group relative"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7D838B] mb-6">
            <span>Next Project</span>
            <span>
              {data.nextProject.industry} · {data.nextProject.year}
            </span>
          </div>

          <div className="relative flex items-center justify-between gap-8">
            <motion.span
              animate={
                !shouldReduceMotion && hoverNext ? { x: 18 } : { x: 0 }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.03em] text-[#141619] group-hover:text-[#9A7611] transition-colors"
            >
              {data.nextProject.title}
            </motion.span>

            {data.nextProject.image && (
              <motion.div
                initial={false}
                animate={
                  hoverNext
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.96 }
                }
                transition={{ duration: 0.3 }}
                className="hidden lg:block w-[360px] xl:w-[440px] shrink-0 pointer-events-none"
              >
                <div className="w-full py-1">
                  {/* Sleek Laptop Display Lid */}
                  <div className="relative mx-auto w-[94%] bg-[#141619] border border-[#2C3036] rounded-t-[14px] p-[7px] sm:p-[9px]">
                    {/* Top Camera Notch */}
                    <div className="absolute top-[7px] sm:top-[9px] left-1/2 -translate-x-1/2 z-10 w-16 sm:w-20 h-[10px] sm:h-[12px] bg-[#141619] rounded-b-[6px] flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2B3038] border border-[#3E4550]" />
                    </div>
                    {/* 16:10 Screen Viewport */}
                    <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[6px] bg-[#0F1114]">
                      <img
                        src={data.nextProject.image}
                        alt={data.nextProject.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                  {/* Laptop Aluminum Base Lip */}
                  <div className="relative mx-auto w-full h-[10px] sm:h-[12px] bg-gradient-to-b from-[#EAE6DC] via-[#D4CEC0] to-[#B5AE9E] border border-[#C9C2B2] rounded-b-[8px]">
                    <div className="mx-auto w-14 sm:w-20 h-[3px] bg-[#9E9686]/55 rounded-b-[3px]" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </Link>
      </section>

      {/* 10. CLOSING CALL TO ACTION — Unified Across All Pages */}
      <ClosingCtaSection
        eyebrow="Start a Conversation"
        headline="Want something like this?"
        ctaText="Discuss Your Project"
      />
    </motion.div>
  );
}
