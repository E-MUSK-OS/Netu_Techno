"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { featuredProjects } from "@/config/projects";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";

export function FeaturedProjects() {
  const [activeSlug, setActiveSlug] = useState(featuredProjects[0]?.slug || "");
  const activeProject =
    featuredProjects.find((p) => p.slug === activeSlug) || featuredProjects[0];

  if (!activeProject) return null;

  return (
    <section className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#E4DFD3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-[#E4DFD3]">
          <div className="lg:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold tracking-[0.2em] uppercase text-[#9A7611]">
              <span className="w-5 h-[1.5px] bg-[#C59B27]" />
              <span>Selected Work</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#141619] tracking-[-0.025em]">
              Platforms Engineered in Production
            </h2>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors group"
            >
              <span>All case studies</span>
              <ArrowUpRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Light-Mode Asymmetric Showcase */}
        <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Project Selector (5 cols) */}
          <div className="lg:col-span-5 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
            {featuredProjects.map((project, idx) => {
              const isSelected = project.slug === activeProject.slug;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveSlug(project.slug)}
                  className={`w-full text-left py-5 px-3 transition-colors duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected ? "bg-white" : "hover:bg-white/60"
                  }`}
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span
                      className={`text-xs font-mono font-semibold mt-1 ${
                        isSelected ? "text-[#9A7611]" : "text-[#7D838B]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A7611] mb-0.5">
                        {project.category}
                      </div>
                      <div
                        className={`font-display text-lg font-bold truncate ${
                          isSelected ? "text-[#141619]" : "text-[#4A5058]"
                        }`}
                      >
                        {project.name.split("—")[0].trim()}
                      </div>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isSelected ? "text-[#C59B27] translate-x-0.5" : "text-[#7D838B] opacity-40"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Crisp White Paper Case Study Card (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeProject.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-2xl bg-white border border-[#E4DFD3] p-6 sm:p-8 lg:p-10 flex flex-col justify-between shadow-[0_12px_36px_-24px_rgba(20,22,25,0.16)]"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-md text-[11px] font-mono font-semibold uppercase tracking-wider bg-[#F8F2E0] text-[#9A7611] border border-[#E4DFD3]">
                      {activeProject.category}
                    </span>
                    {activeProject.status && (
                      <span className="text-xs font-mono text-[#7D838B]">
                        {activeProject.status}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight">
                    {activeProject.name}
                  </h3>

                  <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                    {activeProject.shortDescription}
                  </p>

                  {/* Real Project Metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    {activeProject.keyMetrics.slice(0, 2).map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3.5 rounded-xl bg-[#FAF8F4] border border-[#E4DFD3]"
                      >
                        <div className="font-display text-lg font-bold text-[#9A7611]">
                          {metric.value}
                        </div>
                        <div className="text-xs font-medium text-[#4A5058]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeProject.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[#FAF8F4] text-[#4A5058] border border-[#E4DFD3]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 mt-8 border-t border-[#E4DFD3] flex flex-wrap items-center gap-3">
                  <Link
                    href={`/projects/${activeProject.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors duration-200 group"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>

                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FAF8F4] hover:bg-white text-[#141619] text-sm font-semibold border border-[#E4DFD3] hover:border-[#C59B27] transition-colors"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C59B27]" />
                    </a>
                  )}
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
