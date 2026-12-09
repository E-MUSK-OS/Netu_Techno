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
    <section className="section-pad bg-[#FAF8F4]">
      <div className="site-container">
        <span className="eyebrow-label mb-4">
          {eyebrow}
        </span>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <h2 className="heading-sub lg:max-w-3xl">
            {headline}
          </h2>

          <div className="shrink-0">
            <MagneticWrap>
              <Link
                href={ctaHref}
                className="btn-primary group"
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
          </div>
        </div>

        <div className="mt-4 text-xs font-mono text-[#7D838B] lg:text-right">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="hover:text-[#141619] transition-colors"
          >
            {siteConfig.contact.email}
          </a>{" "}
          • {siteConfig.contact.phone}
        </div>
      </div>
    </section>
  );
}
