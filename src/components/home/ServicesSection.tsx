"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const blueprints = [
  {
    id: "custom-software",
    index: "01",
    title: "Custom Software & SaaS",
    href: "/services#custom-software-development",
    summary:
      "Multi-tenant SaaS products, internal ERPs, and operational dashboards engineered with strict type safety and clean relational schemas.",
    nodes: [
      { label: "Interface", detail: "Next.js App Router & TypeScript" },
      { label: "Core Logic", detail: "Layered Node.js & Validation" },
      { label: "Persistence", detail: "PostgreSQL + Prisma ACID" },
    ],
    outcome: "Built for multi-year maintainability and full source ownership.",
  },
  {
    id: "web-ecommerce",
    index: "02",
    title: "Web Platforms & Commerce",
    href: "/services#ecommerce-technology",
    summary:
      "High-speed storefronts, custom WordPress themes, and multi-channel catalog engines tuned for conversion and search visibility.",
    nodes: [
      { label: "Storefront", detail: "Server-Rendered React & Edge Cache" },
      { label: "Checkout", detail: "UPI, Cards & Multi-Gateway Sync" },
      { label: "Catalog", detail: "SKU Matrices & Stock Locking" },
    ],
    outcome: "Sub-second page loads with zero plugin bloat.",
  },
  {
    id: "api-automation",
    index: "03",
    title: "API & Process Automation",
    href: "/services#business-process-automation",
    summary:
      "Resilient marketplace connectors, webhook pipelines, and background job queues that replace manual spreadsheets.",
    nodes: [
      { label: "Ingestion", detail: "SP-API, Webhooks & Rate Limiting" },
      { label: "Queueing", detail: "BullMQ / Redis Batch Workers" },
      { label: "Recovery", detail: "Dead-Letter Retries & Audit Logs" },
    ],
    outcome: "Zero silent data drops across connected systems.",
  },
  {
    id: "cloud-optimization",
    index: "04",
    title: "Cloud & Performance",
    href: "/services#cloud-application-optimization",
    summary:
      "Query optimization, caching strategies, and automated monitoring to keep production systems fast under load.",
    nodes: [
      { label: "Profiling", detail: "Composite Indexing & Query Plans" },
      { label: "Runtime", detail: "Containerized CI/CD Pipelines" },
      { label: "Telemetry", detail: "Health Checks & Error Alerting" },
    ],
    outcome: "Predictable latency during peak traffic windows.",
  },
];

export function ServicesSection() {
  const [activeId, setActiveId] = useState(blueprints[0].id);
  const [cursor, setCursor] = useState({ x: 50, y: 50 });

  const active = blueprints.find((b) => b.id === activeId) || blueprints[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  return (
    <section className="py-16 lg:py-24 bg-white border-b border-[#E4DFD3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#E4DFD3]">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-[#9A7611]">
              <span className="w-5 h-[1.5px] bg-[#C59B27]" />
              <span>Architecture Explorer</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.025em]">
              What We Engineer
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors group"
            >
              <span>All 8 capabilities</span>
              <ArrowUpRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Signature Interactive 12-Column Blueprint Explorer */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Index List (5 cols) */}
          <div className="lg:col-span-5 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
            {blueprints.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left py-5 px-3 transition-colors duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected ? "bg-[#FAF8F4]" : "hover:bg-[#FAF8F4]/60"
                  }`}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-semibold transition-colors ${
                        isSelected ? "text-[#9A7611]" : "text-[#7D838B]"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span
                      className={`font-display text-lg sm:text-xl font-bold tracking-tight truncate transition-colors ${
                        isSelected ? "text-[#141619]" : "text-[#4A5058]"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isSelected
                        ? "text-[#C59B27] translate-x-0.5 opacity-100"
                        : "text-[#7D838B] opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Cursor-Reactive Live Blueprint Panel (7 cols) */}
          <div
            onMouseMove={handleMouseMove}
            className="lg:col-span-7 relative rounded-2xl border border-[#E4DFD3] bg-[#FAF8F4] p-6 sm:p-8 lg:p-10 overflow-hidden flex flex-col justify-between"
            style={{
              backgroundImage: `radial-gradient(420px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.11), transparent 70%)`,
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold">
                      Blueprint {active.index}
                    </span>
                    <span className="text-xs font-mono text-[#7D838B]">
                      System Topology
                    </span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
                    {active.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed max-w-2xl">
                    {active.summary}
                  </p>
                </div>

                {/* Live 3-Node Architectural Flow */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 relative">
                  {active.nodes.map((node, nIdx) => (
                    <div
                      key={node.label}
                      className="rounded-xl bg-white border border-[#E4DFD3] p-4 space-y-1.5 shadow-[0_1px_2px_rgba(20,22,25,0.03)]"
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-[#9A7611]">
                        <span>Layer 0{nIdx + 1}</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C59B27]" />
                      </div>
                      <div className="text-sm font-bold text-[#141619]">
                        {node.label}
                      </div>
                      <div className="text-xs text-[#4A5058] leading-snug">
                        {node.detail}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-[#E4DFD3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-[#4A5058]">
                    {active.outcome}
                  </span>

                  <Link
                    href={active.href}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors shrink-0 group"
                  >
                    <span>View specification</span>
                    <ArrowRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
