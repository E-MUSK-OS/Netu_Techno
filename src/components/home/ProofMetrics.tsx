"use client";

import React from "react";
import { CountUpNumber } from "./MotionPrimitives";

const proofFigures = [
  {
    value: 4,
    suffix: "",
    decimals: 0,
    label: "Flagship Platforms",
    note: "OrderOS, KaroDeal, WhatsMsg & HROS",
  },
  {
    value: 99.98,
    suffix: "%",
    decimals: 2,
    label: "API Sync Reliability",
    note: "Automated SP-API & webhook pipelines",
  },
  {
    value: 100,
    suffix: "k+",
    decimals: 0,
    label: "Monthly Orders Synced",
    note: "Processed across distributed warehouse hubs",
  },
  {
    value: 100,
    suffix: "%",
    decimals: 0,
    label: "Source Code Ownership",
    note: "Full repository, database & infra handover since 2021",
  },
];

export function ProofMetrics() {
  return (
    <section id="proof" className="bg-white border-b border-[#E4DFD3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E4DFD3]">
          {proofFigures.map((item) => (
            <div key={item.label} className="py-10 sm:py-14 sm:px-6 lg:px-8 first:pl-0 last:pr-0">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber
                  target={item.value}
                  suffix={item.suffix}
                  decimals={item.decimals}
                />
              </div>
              <div className="mt-3 text-sm font-bold text-[#9A7611] uppercase tracking-wider font-mono">
                {item.label}
              </div>
              <p className="mt-1 text-xs text-[#7D838B]">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
