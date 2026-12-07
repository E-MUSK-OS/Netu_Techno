"use client";

import React, { useState } from "react";
import Link from "next/link";
import { servicesData } from "@/config/services";
import { ArrowUpRight } from "lucide-react";

export function CapabilitiesIndex() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const coreServices = servicesData.slice(0, 6);

  return (
    <section className="py-14 lg:py-28 bg-[#FAF8F4] border-b border-[#E4DFD3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-7 space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
              Capabilities Index
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141619] tracking-[-0.03em]">
              Full-Spectrum Software Engineering
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors"
            >
              <span>View full service directory</span>
              <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
            </Link>
          </div>
        </div>

        {/* Full-Width Numbered Typographic List (Zero Cards) */}
        <div className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
          {coreServices.map((service, idx) => {
            const isHovered = hoveredId === service.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <Link
                key={service.id}
                href={`/services#${service.slug}`}
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group block py-6 sm:py-8 transition-colors duration-200 hover:bg-white/70 px-2 sm:px-4"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-8 items-center">
                  <div className="lg:col-span-1 text-xs font-mono font-bold text-[#9A7611]">
                    {num}
                  </div>

                  <div className="lg:col-span-5">
                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-transform duration-200 ${
                        isHovered ? "translate-x-2 text-[#9A7611]" : "text-[#141619]"
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-5 text-sm text-[#4A5058] line-clamp-2">
                    {service.shortDescription}
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <ArrowUpRight
                      className={`w-5 h-5 transition-all duration-200 ${
                        isHovered
                          ? "text-[#C59B27] translate-x-0.5 -translate-y-0.5"
                          : "text-[#7D838B]"
                      }`}
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
