"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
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

const CLIENT_STANDARDS = [
  {
    num: "01",
    title: "Full Source Code Ownership",
    detail:
      "You receive complete ownership of every Git repository, database schema, and deployment credential upon delivery.",
  },
  {
    num: "02",
    title: "Mutual NDA First",
    detail:
      "Every discovery conversation is protected under a mutual NDA before reviewing proprietary workflows or internal data.",
  },
  {
    num: "03",
    title: "Weekly Staging Builds",
    detail:
      "We ship working software to staging every week so your operations team tests real progress instead of slides.",
  },
  {
    num: "04",
    title: "Zero Vendor Lock In",
    detail:
      "We build on standard TypeScript, Next.js, Node.js, and PostgreSQL stacks that any experienced engineer can maintain.",
  },
  {
    num: "05",
    title: "Direct Architect Access",
    detail:
      "You collaborate directly with the senior engineers designing your schema, APIs, and production infrastructure.",
  },
  {
    num: "06",
    title: "Structured Documentation",
    detail:
      "Every system ships with clear environment setup, API contracts, and operational runbooks for smooth handover.",
  },
];

interface TimelineMilestone {
  year: string;
  title: string;
  line: string;
  focus: string;
  detail: string;
}

const MILESTONES: TimelineMilestone[] = [
  {
    year: "2021",
    title: "Started in Surat",
    line: "Founded to replace fragile spreadsheets and disconnected tools with dependable custom software.",
    focus: "Foundation · Surat, India",
    detail: "Direct client engineering with zero middlemen.",
  },
  {
    year: "2022",
    title: "Systems & Integrations",
    line: "Expanded into high volume API gateways, marketplace connectors, and automated workflows.",
    focus: "Integration · API & Automation",
    detail: "Automated event pipelines built for zero silent drops.",
  },
  {
    year: "2024",
    title: "Enterprise Platforms",
    line: "Architected complete ERP, warehouse management, and live team collaboration systems.",
    focus: "Platform Scale · Enterprise Systems",
    detail: "PostgreSQL isolation, WebSockets, and hardware bridges.",
  },
  {
    year: "2026",
    title: "Production Ecosystem",
    line: "Operating flagship platforms across ecommerce, cashback, official Meta messaging, and HR ops.",
    focus: "Current · Surat, Gujarat",
    detail: "OrderOS, KaroDeal, WhatsMsg, and HROS in active delivery.",
  },
];

const VALUES = [
  {
    title: "Understand before building",
    explanation:
      "We map domain rules, edge cases, and operational bottlenecks before writing a single line of code.",
  },
  {
    title: "Reliability over novelty",
    explanation:
      "Defensive validation, idempotent jobs, and predictable schemas beat brittle hype every time.",
  },
  {
    title: "Design for integration",
    explanation:
      "Every platform we ship is built with clean APIs and webhook contracts so it connects cleanly with your stack.",
  },
  {
    title: "Direct engineering candor",
    explanation:
      "Clear architectural tradeoffs, transparent commits, and honest timelines without vanity jargon.",
  },
];

const ENGINEERING_DISCIPLINES = [
  {
    index: "01",
    title: "Systems Architecture",
    headline: "Shared tenant databases, asynchronous queues, and resilient backends.",
    stack: "Node.js / PostgreSQL / Prisma / Redis / BullMQ",
    standard: "Strict tenant isolation, idempotent jobs, and zero silent payload drops.",
  },
  {
    index: "02",
    title: "Product & UI Engineering",
    headline: "Fast, accessible web interfaces engineered for daily operational speed.",
    stack: "Next.js / React 19 / TypeScript / Tailwind CSS",
    standard: "Fast server rendered views under 200ms with strict type contracts throughout.",
  },
  {
    index: "03",
    title: "APIs & Hardware Bridges",
    headline: "Direct integrations across marketplaces, messaging APIs, and local devices.",
    stack: "Amazon SP API / Meta Cloud API / WebSockets / PrintBridge",
    standard: "Automated dead letter recovery, webhook verification, and instant sync.",
  },
  {
    index: "04",
    title: "Cloud & Observability",
    headline: "Predictable deployments, automated backups, and live telemetry.",
    stack: "Docker / Linux / Prometheus / Nginx",
    standard: "Zero downtime releases, structured audit logs, and continuous health monitoring.",
  },
];

function ScrollHighlightParagraph({
  text,
  keywords,
}: {
  text: string;
  keywords: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "center 0.45"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const words = text.split(" ");

  return (
    <motion.p
      ref={ref}
      style={shouldReduceMotion ? undefined : { opacity }}
      className="text-lg md:text-2xl leading-[1.65] text-[#4A5058]"
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,—]/g, "").toLowerCase();
        const isKey = keywords.includes(clean);
        return (
          <span
            key={idx}
            className={isKey ? "text-[#141619] font-semibold" : undefined}
          >
            {word}{" "}
          </span>
        );
      })}
    </motion.p>
  );
}

export function AboutClient({ projectCount }: { projectCount: number }) {
  const shouldReduceMotion = useReducedMotion();
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [hoveredValue, setHoveredValue] = useState<number | null>(0);
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [hoveredStandard, setHoveredStandard] = useState<number | null>(null);

  // Global scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  // Timeline vertical draw
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.72", "end 0.62"],
  });
  const lineScaleY = useSpring(timelineProgress, {
    stiffness: 120,
    damping: 26,
  });

  // Culture parallax
  const cultureRef = useRef<HTMLElement>(null);
  const { scrollYProgress: cultureProgress } = useScroll({
    target: cultureRef,
    offset: ["start end", "end start"],
  });
  const cultureImageY = useTransform(cultureProgress, [0, 1], ["-10%", "10%"]);

  return (
    <div className="bg-[#FAF8F4] text-[#141619] min-h-screen selection:bg-[#C59B27]/20">
      {/* Top Scroll Progress Line */}
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C59B27] origin-left z-50 pointer-events-none"
        />
      )}

      {/* 1. OPENING STATEMENT */}
      <section className="flex flex-col justify-between pt-10 md:pt-14 pb-12 border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 pb-16 pt-4">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A7611] mb-6">
            Netu Techno · Surat, India
          </div>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.03em] leading-[1.06] text-[#141619] max-w-5xl">
            <span className="block">
              <TextMaskReveal delay={0.05}>
                We build software that
              </TextMaskReveal>
            </span>
            <span className="block">
              <TextMaskReveal delay={0.14}>
                <span className="text-gold-gradient">
                  businesses can rely on.
                </span>
              </TextMaskReveal>
            </span>
          </h1>
        </div>

        {/* Thin Hairline Info Row */}
        <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#E4DFD3]">
            <div className="py-5 pr-6 border-b lg:border-b-0 border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Founded
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                2021
              </div>
            </div>
            <div className="py-5 px-6 border-b lg:border-b-0 lg:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Based In
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                Surat, Gujarat, India
              </div>
            </div>
            <div className="py-5 pr-6 lg:px-6 border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Team Size
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                15 Engineers &amp; Specialists
              </div>
            </div>
            <div className="py-5 pl-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Flagship Systems
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                0{projectCount} Production Platforms
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE — Sticky Split Layout with Scroll Highlight */}
      <section className="py-14 md:py-28 lg:py-36 border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-5">
                01 Who We Are
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-[-0.025em] text-[#141619]">
                An engineering studio built for operational clarity.
              </h2>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <ScrollHighlightParagraph
              text="Netu Techno is a software engineering company in Surat, Gujarat. We design and build custom web platforms, SaaS products, and workflow automation for companies that cannot afford brittle tools."
              keywords={["engineering", "surat", "custom", "saas", "automation"]}
            />
            <ScrollHighlightParagraph
              text="Most business friction comes from disconnected systems, where inventory sits in one sheet, orders in another, and approvals get buried in chat. We replace that fragmentation with unified, reliable software."
              keywords={["disconnected", "unified", "reliable", "software"]}
            />
            <ScrollHighlightParagraph
              text="Every engagement is led directly by engineers who write the architecture, own the deployment, and stay accountable after launch."
              keywords={["engineers", "architecture", "deployment", "accountable"]}
            />
          </div>
        </div>
      </section>

      {/* 3. NUMBERS — Oversized Animated Counters */}
      <section className="py-14 md:py-28 lg:py-32 bg-[#FFFFFF] border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-14">
            02 By The Numbers
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="border-t border-[#141619] pt-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={2021} />
              </div>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611]">
                Year Founded
              </div>
              <p className="mt-2 text-xs text-[#4A5058]">
                Engineering reliable systems since 2021.
              </p>
            </div>

            <div className="border-t border-[#141619] pt-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={projectCount} />
              </div>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611]">
                Flagship Platforms
              </div>
              <p className="mt-2 text-xs text-[#4A5058]">
                OrderOS, KaroDeal, WhatsMsg, and HROS.
              </p>
            </div>

            <div className="border-t border-[#141619] pt-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={20} suffix="+" />
              </div>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611]">
                Clients Served
              </div>
              <p className="mt-2 text-xs text-[#4A5058]">
                Active engagements across retail, SaaS, and logistics.
              </p>
            </div>

            <div className="border-t border-[#141619] pt-8">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.03em] text-[#141619]">
                <CountUpNumber target={15} />
              </div>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.16em] text-[#9A7611]">
                Team Staff
              </div>
              <p className="mt-2 text-xs text-[#4A5058]">
                Dedicated architects, engineers, and product specialists.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR STORY / JOURNEY — Self-Drawing Vertical Timeline + Sticky Visual */}
      <section className="py-14 md:py-28 lg:py-36 border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-14">
            03 Our Story
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
            <div ref={timelineRef} className="lg:col-span-6 relative pl-8 md:pl-12">
              <div className="absolute left-0 top-2 bottom-2 w-[1px] bg-[#E4DFD3]" />
              {!shouldReduceMotion && (
                <motion.div
                  style={{ scaleY: lineScaleY }}
                  className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#C59B27] origin-top"
                />
              )}

              <div className="space-y-10 md:space-y-24">
                {MILESTONES.map((item, idx) => (
                  <motion.div
                    key={item.year}
                    onViewportEnter={() => setActiveMilestone(idx)}
                    viewport={{ amount: 0.55 }}
                    onMouseEnter={() => setActiveMilestone(idx)}
                    className={`transition-opacity duration-300 ${
                      activeMilestone === idx ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    <div className="font-display text-3xl md:text-4xl font-bold text-[#9A7611] tracking-tight">
                      {item.year}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[#141619]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base text-[#4A5058] leading-relaxed">
                      {item.line}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="lg:sticky lg:top-28 border border-[#E4DFD3] bg-[#FFFFFF] p-8 md:p-12 min-h-[340px] flex flex-col justify-between">
                <div className="flex items-center justify-between border-b border-[#E4DFD3] pb-5">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#7D838B]">
                    Milestone Frame
                  </span>
                  <span className="font-mono text-xs text-[#9A7611]">
                    {String(activeMilestone + 1).padStart(2, "0")} /{" "}
                    {String(MILESTONES.length).padStart(2, "0")}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28 }}
                    className="py-10 space-y-4"
                  >
                    <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611]">
                      {MILESTONES[activeMilestone]?.focus}
                    </div>
                    <div className="font-display text-3xl md:text-4xl font-bold text-[#141619]">
                      {MILESTONES[activeMilestone]?.title}
                    </div>
                    <p className="text-base text-[#4A5058]">
                      {MILESTONES[activeMilestone]?.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 border-t border-[#E4DFD3] font-mono text-[11px] uppercase tracking-[0.16em] text-[#7D838B]">
                  Surat, Gujarat · Engineering Timeline
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHAT WE BELIEVE (VALUES) — Expanding Headline Rows */}
      <section className="py-14 md:py-28 lg:py-36 bg-[#FFFFFF] border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-12">
            04 What We Believe
          </div>

          <div
            className="border-t border-[#E4DFD3]"
            onMouseLeave={() => setHoveredValue(null)}
          >
            {VALUES.map((val, idx) => {
              const isActive = hoveredValue === idx;
              const isDimmed = hoveredValue !== null && !isActive;

              return (
                <div
                  key={val.title}
                  onMouseEnter={() => setHoveredValue(idx)}
                  onClick={() => setHoveredValue(isActive ? null : idx)}
                  className={`border-b border-[#E4DFD3] py-8 md:py-10 cursor-pointer transition-opacity duration-300 ${
                    isDimmed ? "opacity-30" : "opacity-100"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-6">
                    <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-bold tracking-[-0.025em] text-[#141619]">
                      {val.title}
                    </h3>
                    <span className="font-mono text-xs text-[#9A7611] shrink-0">
                      0{idx + 1}
                    </span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={
                          shouldReduceMotion ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-4 text-base md:text-lg text-[#4A5058] max-w-2xl leading-relaxed">
                          {val.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CLIENT STANDARDS — Built for Long Term Ownership */}
      <section className="py-14 md:py-28 lg:py-32 border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-4">
                05 Client Standards
              </div>
              <TextMaskReveal>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-[#141619]">
                  What every client keeps.
                </h2>
              </TextMaskReveal>
            </div>
            <Link
              href="/projects"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611] hover:text-[#141619] transition-colors"
            >
              See Shipped Systems →
            </Link>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12"
            onMouseLeave={() => setHoveredStandard(null)}
          >
            {CLIENT_STANDARDS.map((item, idx) => {
              const isActive = hoveredStandard === idx;
              const isDimmed = hoveredStandard !== null && !isActive;

              return (
                <motion.div
                  key={item.num}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredStandard(idx)}
                  className={`relative pt-7 transition-opacity duration-300 ${
                    isDimmed ? "opacity-45" : "opacity-100"
                  }`}
                >
                  {/* Animated Top Hairline */}
                  <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#E4DFD3] overflow-hidden">
                    <motion.div
                      initial={shouldReduceMotion ? false : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full w-full origin-left transition-colors duration-300 ${
                        isActive ? "bg-[#C59B27]" : "bg-[#141619]"
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#9A7611] font-bold">
                      {item.num}
                    </span>
                    <motion.span
                      animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -6 }}
                      transition={{ duration: 0.2 }}
                      className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C59B27]"
                    >
                      Guaranteed
                    </motion.span>
                  </div>

                  <h3
                    className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-200 ${
                      isActive ? "text-[#9A7611]" : "text-[#141619]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#4A5058] leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ENGINEERING GUILD — Interactive Discipline Switcher */}
      <section className="py-14 md:py-28 lg:py-36 bg-[#FFFFFF] border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-4">
                06 Engineering Guild
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-[-0.025em] text-[#141619]">
                How the studio is structured.
              </h2>
            </div>
            <Link
              href="/careers"
              className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611] hover:text-[#141619] transition-colors"
            >
              Join the Guild →
            </Link>
          </div>

          {/* Horizontal Discipline Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-b border-[#E4DFD3]">
            {ENGINEERING_DISCIPLINES.map((item, idx) => {
              const isSelected = activeDiscipline === idx;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setActiveDiscipline(idx)}
                  onMouseEnter={() => setActiveDiscipline(idx)}
                  className={`relative text-left py-6 px-4 sm:px-6 border-b lg:border-b-0 border-r last:border-r-0 border-[#E4DFD3] transition-colors cursor-pointer ${
                    isSelected ? "text-[#141619]" : "text-[#7D838B] hover:text-[#141619]"
                  }`}
                >
                  <div className="font-mono text-[11px] text-[#9A7611] mb-2">
                    {item.index}
                  </div>
                  <div className="font-display text-lg sm:text-xl font-bold tracking-tight">
                    {item.title}
                  </div>
                  {isSelected && (
                    <motion.span
                      layoutId="guildTabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C59B27]"
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Discipline Specification Strip */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDiscipline}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-12"
            >
              <div className="lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B] mb-3">
                  Core Focus
                </div>
                <p className="font-display text-2xl sm:text-3xl font-bold leading-[1.2] tracking-[-0.02em] text-[#141619]">
                  {ENGINEERING_DISCIPLINES[activeDiscipline].headline}
                </p>
              </div>
              <div className="lg:col-span-3 lg:border-l border-[#E4DFD3] lg:pl-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A7611] mb-3">
                  Primary Stack
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#4A5058]">
                  {ENGINEERING_DISCIPLINES[activeDiscipline].stack}
                </p>
              </div>
              <div className="lg:col-span-3 lg:border-l border-[#E4DFD3] lg:pl-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A7611] mb-3">
                  Delivery Standard
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#4A5058]">
                  {ENGINEERING_DISCIPLINES[activeDiscipline].standard}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 8. CULTURE / BEHIND THE SCENES — Full-Bleed Parallax Layer */}
      <section
        ref={cultureRef}
        className="relative h-[52vh] min-h-[360px] md:h-[62vh] md:min-h-[440px] max-h-[680px] overflow-hidden border-b border-[#E4DFD3] bg-[#141619] flex items-end"
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { y: cultureImageY }}
          className="absolute inset-x-0 -top-16 -bottom-16"
        >
          <img
            src="/images/about-studio.jpg"
            alt="Minimalist software engineering workspace"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141619]/85 via-[#141619]/50 to-[#141619]/35" />
        </motion.div>

        <div className="relative z-10 max-w-[1400px] mx-auto w-full px-6 md:px-12 pb-16 md:pb-24 text-[#FAF8F4]">
          <p className="font-display text-xl sm:text-3xl md:text-4xl font-bold leading-[1.18] tracking-[-0.02em] max-w-4xl">
            &ldquo;Good software is quiet. It runs at 3 AM without anyone checking on it.&rdquo;
          </p>
          <div className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#C59B27]">
            Surat Engineering Studio · Daily Systems Craft
          </div>
        </div>
      </section>

      {/* 9. CLOSING CALL TO ACTION — Unified Across All Pages */}
      <ClosingCtaSection
        eyebrow="Next Step"
        headline="Let’s build something together."
        ctaText="Start a Conversation"
      />
    </div>
  );
}
