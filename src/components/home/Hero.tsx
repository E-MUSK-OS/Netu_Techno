"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F4] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 border-b border-[#E4DFD3]">
      {/* Fine 1px architectural blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #EDE8DC 1px, transparent 1px), linear-gradient(to bottom, #EDE8DC 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Left: Asymmetric Editorial Typography (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-3 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-[#9A7611]">
              <span className="w-6 h-[1.5px] bg-[#C59B27]" />
              <span>Netu Techno • Surat, India</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.03]">
              Precision Software for{" "}
              <span className="text-gold-gradient">Growing Enterprises</span>
            </h1>

            <p className="text-base sm:text-lg text-[#4A5058] leading-relaxed max-w-xl">
              We architect custom web platforms, multi-tenant SaaS products, and automated business workflows built for speed and long-term ownership.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors duration-200 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-lg bg-white border border-[#E4DFD3] hover:border-[#C59B27] text-[#141619] text-sm font-semibold transition-colors duration-200"
              >
                <span>Selected Work</span>
                <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
              </Link>
            </div>
          </motion.div>

          {/* Right: Editorial Image Frame (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#E4DFD3] bg-white p-2 shadow-[0_20px_50px_-24px_rgba(20,22,25,0.16)]">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/home/hero-team.jpg"
                  alt="Netu Techno software engineering team collaborating"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <div className="px-3 pt-3 pb-1.5 flex items-center justify-between text-xs">
                <span className="font-mono text-[#7D838B] uppercase tracking-wider">
                  Custom Engineering &amp; SaaS
                </span>
                <span className="font-semibold text-[#9A7611]">
                  100% IP Ownership
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
