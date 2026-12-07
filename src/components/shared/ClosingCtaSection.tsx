"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { MagneticWrap } from "@/components/home/MotionPrimitives";

interface ClosingCtaSectionProps {
  eyebrow?: string;
  headline?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function ClosingCtaSection({
  eyebrow = "Next Step",
  headline = "Ready to build something dependable?",
  ctaText = "Start a Conversation",
  ctaHref = "/contact",
}: ClosingCtaSectionProps) {
  return (
    <section className="py-14 lg:py-28 bg-[#FAF8F4]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
              {eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#141619] tracking-[-0.03em] leading-[1.08]">
              {headline}
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-end gap-4">
            <MagneticWrap>
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors duration-200 group"
              >
                <span>{ctaText}</span>
                <span
                  aria-hidden="true"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  →
                </span>
              </Link>
            </MagneticWrap>

            <div className="text-xs font-mono text-[#7D838B] lg:text-right">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="hover:text-[#141619] transition-colors"
              >
                {siteConfig.contact.email}
              </a>{" "}
              • {siteConfig.contact.phone}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
