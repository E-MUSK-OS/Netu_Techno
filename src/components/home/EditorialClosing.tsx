"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

const faqs = [
  {
    q: "What types of software does Netu Techno build?",
    a: "We build custom web applications, multi-tenant SaaS platforms, ERP & inventory systems, API integrations, and workflow automation tailored to your operations.",
  },
  {
    q: "Do we own 100% of the source code?",
    a: "Yes. You retain complete ownership of all source code, git repositories, database schemas, and deployment credentials upon delivery.",
  },
  {
    q: "How do projects start?",
    a: "Every engagement starts with a focused technical discovery call and a clear milestone roadmap—with mutual NDA protection before reviewing proprietary workflows.",
  },
  {
    q: "Do you support teams outside Surat?",
    a: "Yes. While our engineering studio is based in Surat, Gujarat, we work with businesses across India and globally.",
  },
];

export function EditorialClosing() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      {/* Minimal FAQ Section */}
      <section className="py-20 lg:py-24 bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-4 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Clarity
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.03em]">
                Common Questions
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              {faqs.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-base sm:text-lg font-bold text-[#141619]">
                        {item.q}
                      </span>
                      <span className="text-[#C59B27] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-3 text-sm sm:text-base text-[#4A5058] leading-relaxed max-w-2xl">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Typographic Contact Strip (No Cards) */}
      <ClosingCtaSection />
    </>
  );
}
