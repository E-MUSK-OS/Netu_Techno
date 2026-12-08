"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Check } from "lucide-react";
import { ProjectItem } from "@/config/projects";
import { siteConfig } from "@/config/site";
import {
  TextMaskReveal,
  CountUpNumber,
} from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

interface ProjectsDirectoryProps {
  projects: ProjectItem[];
}

function ProjectSchematic({ project }: { project: ProjectItem }) {
  return (
    <div className="w-full py-2">
      {/* Sleek Laptop Display Lid */}
      <div className="relative mx-auto w-[94%] bg-[#141619] border border-[#2C3036] rounded-t-[14px] p-[7px] sm:p-[9px]">
        {/* Top Camera Notch */}
        <div className="absolute top-[7px] sm:top-[9px] left-1/2 -translate-x-1/2 z-10 w-16 sm:w-20 h-[10px] sm:h-[12px] bg-[#141619] rounded-b-[6px] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#2B3038] border border-[#3E4550]" />
        </div>

        {/* 16:10 Screen Viewport */}
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[6px] bg-[#0F1114]">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              unoptimized
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          ) : (
            <div className="w-full h-full bg-[#FAF8F4] p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-[#9A7611]">
                <span>Architectural Schematic</span>
                <span>{project.name.split("—")[0].trim()}</span>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono text-[#7D838B] border-t border-[#E4DFD3] pt-3">
                <span>{project.keyMetrics[0]?.value}</span>
                <span>{project.techStack.slice(0, 3).join(" • ")}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Laptop Aluminum Base Lip */}
      <div className="relative mx-auto w-full h-[10px] sm:h-[12px] bg-gradient-to-b from-[#EAE6DC] via-[#D4CEC0] to-[#B5AE9E] border border-[#C9C2B2] rounded-b-[8px]">
        <div className="mx-auto w-14 sm:w-20 h-[3px] bg-[#9E9686]/55 rounded-b-[3px]" />
      </div>
    </div>
  );
}

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredSlug, setHoveredSlug] = useState<string>(projects[0]?.slug ?? "");
  const [mobileOpenSlug, setMobileOpenSlug] = useState<string | null>(null);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState<boolean>(false);
  const filterDropdownRef = useRef<HTMLDivElement>(null);
  const [cursor, setCursor] = useState({ x: 75, y: 25 });

  useEffect(() => {
    if (!isFilterDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        filterDropdownRef.current &&
        !filterDropdownRef.current.contains(event.target as Node)
      ) {
        setIsFilterDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsFilterDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFilterDropdownOpen]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const activePreview =
    filteredProjects.find((p) => p.slug === hoveredSlug) || filteredProjects[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <>
      {/* 1. Full-Bleed Hero + Thin-Line Oversized Counters */}
      <section
        onMouseMove={handleMouseMove}
        className="relative bg-[#FAF8F4] pt-12 pb-16 sm:pt-16 sm:pb-24 border-b border-[#E4DFD3] overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.08), transparent 65%)`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EDE8DC 1px, transparent 1px), linear-gradient(to bottom, #EDE8DC 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
          <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.22em] text-[#7D838B]">
            <span className="text-[#9A7611] font-semibold">
              Portfolio &amp; Case Studies
            </span>
            <span className="hidden sm:inline">Selected Production Systems</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <TextMaskReveal>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.02]">
                  Work we&apos;re <span className="text-gold-gradient">proud of.</span>
                </h1>
              </TextMaskReveal>
            </div>

            <div className="lg:col-span-4 lg:pb-1">
              <TextMaskReveal delay={0.1}>
                <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed">
                  Enterprise ERPs, consumer cashback platforms, official messaging SaaS, and workplace operating systems.
                </p>
              </TextMaskReveal>
            </div>
          </div>

          {/* Oversized Animated Counters with Thin Line Above Each (No Boxes) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-4">
            <div className="border-t border-[#141619] pt-5">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={projects.length} />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Platforms Delivered
              </div>
            </div>

            <div className="border-t border-[#141619] pt-5">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={4} />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Industries Served
              </div>
            </div>

            <div className="border-t border-[#141619] pt-5">
              <div className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={100} suffix="%" />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Dedicated Engineering
              </div>
              <p className="mt-1 text-[11px] font-mono text-[#7D838B]">
                Engineering reliable software since 2021
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Text-Only Category Filter + Option A: Full-Width Interactive List */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Mobile / Tablet Compact Category Dropdown */}
          <div ref={filterDropdownRef} className="relative lg:hidden">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isFilterDropdownOpen}
              aria-label="Filter projects by category"
              onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
              className={`w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg border bg-[#FAF8F4] text-left font-display text-base font-bold tracking-tight text-[#141619] shadow-[0_1px_2px_rgba(20,22,25,0.04)] transition-colors cursor-pointer ${
                isFilterDropdownOpen
                  ? "border-[#C59B27]"
                  : "border-[#E4DFD3] hover:border-[#C59B27]/60"
              }`}
            >
              <span className="min-w-0 flex-1 truncate">
                {selectedCategory === "All" ? "All Categories" : selectedCategory}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[#9A7611] transition-transform duration-200 ${
                  isFilterDropdownOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {isFilterDropdownOpen && (
                <motion.div
                  role="listbox"
                  aria-label="Project categories"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 right-0 top-full mt-2 z-30 rounded-lg border border-[#E4DFD3] bg-white py-1.5 shadow-[0_12px_32px_-8px_rgba(20,22,25,0.14)] overflow-hidden"
                >
                  {categories.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        onClick={() => {
                          setSelectedCategory(category);
                          setMobileOpenSlug(null);
                          setIsFilterDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 text-left text-sm sm:text-base font-display tracking-tight transition-colors cursor-pointer ${
                          isActive
                            ? "bg-[#FAF8F4] text-[#141619] font-bold"
                            : "text-[#4A5058] font-medium hover:bg-[#FAF8F4]/70 hover:text-[#141619]"
                        }`}
                      >
                        <span className="leading-snug">{category}</span>
                        {isActive && (
                          <Check
                            className="w-4 h-4 shrink-0 text-[#9A7611]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop Text-Only Category Filter with Animated Underline (No Pills/Buttons) */}
          <div className="hidden lg:flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#E4DFD3] pb-4">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setMobileOpenSlug(null);
                  }}
                  className={`relative pb-2 text-base sm:text-lg font-display font-bold tracking-tight transition-colors cursor-pointer ${
                    isActive ? "text-[#141619]" : "text-[#7D838B] hover:text-[#141619]"
                  }`}
                >
                  <span>{category}</span>
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterUnderline"
                      className="absolute bottom-[-17px] left-0 right-0 h-[2px] bg-[#C59B27]"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Interactive Split: Full-Width Headline Rows (Left) + Fading Preview (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7 divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  const shortTitle = project.name.split("—")[0].trim();
                  const isMobileExpanded = mobileOpenSlug === project.slug;

                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25 }}
                      onMouseEnter={() => setHoveredSlug(project.slug)}
                      className="group"
                    >
                      {/* Desktop Row (Link directly to case study) */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="hidden lg:grid grid-cols-12 gap-4 items-baseline py-8 px-2 transition-all duration-300 hover:translate-x-2"
                      >
                        <span className="col-span-1 text-xs font-mono font-bold text-[#9A7611]">
                          {num}
                        </span>
                        <span className="col-span-5 font-display text-2xl xl:text-3xl font-bold text-[#141619] group-hover:text-[#9A7611] tracking-tight transition-colors">
                          {shortTitle}
                        </span>
                        <span className="col-span-4 text-xs font-mono text-[#7D838B] truncate">
                          {project.industry}
                        </span>
                        <span className="col-span-2 text-right text-xs font-mono text-[#4A5058] group-hover:text-[#9A7611]">
                          {project.year || "2026"} &nbsp;→
                        </span>
                      </Link>

                      {/* Mobile Row (Tap to expand preview, then open case study) */}
                      <div className="lg:hidden py-6">
                        <button
                          type="button"
                          onClick={() =>
                            setMobileOpenSlug(isMobileExpanded ? null : project.slug)
                          }
                          className="w-full text-left flex items-baseline justify-between gap-4 cursor-pointer"
                        >
                          <div className="space-y-1">
                            <div className="text-[11px] font-mono text-[#9A7611] font-semibold">
                              {num} / {project.industry}
                            </div>
                            <h3 className="font-display text-2xl font-bold text-[#141619] tracking-tight">
                              {shortTitle}
                            </h3>
                          </div>
                          <span className="font-mono text-sm text-[#9A7611] shrink-0">
                            {isMobileExpanded ? "−" : "+"}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isMobileExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-5 space-y-4">
                                <ProjectSchematic project={project} />
                                <p className="text-sm text-[#4A5058] leading-relaxed">
                                  {project.shortDescription}
                                </p>
                                <div className="flex flex-wrap items-center gap-6">
                                  <Link
                                    href={`/projects/${project.slug}`}
                                    className="inline-block text-sm font-semibold text-[#141619] hover:text-[#9A7611]"
                                  >
                                    Open Case Study →
                                  </Link>
                                  {project.liveUrl && (
                                    <a
                                      href={project.liveUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-block text-sm font-semibold text-[#9A7611] hover:text-[#141619] transition-colors"
                                    >
                                      Live Link ↗
                                    </a>
                                  )}
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Desktop Sticky Side Visual Reveal */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              {activePreview && (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreview.slug}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-4"
                  >
                    <ProjectSchematic project={activePreview} />
                    <div className="flex items-center justify-between text-xs font-mono text-[#9A7611]">
                      <span>{activePreview.category}</span>
                      <span>{activePreview.status}</span>
                    </div>
                    <p className="text-sm text-[#4A5058] leading-relaxed">
                      {activePreview.shortDescription}
                    </p>
                    <div className="flex flex-wrap items-center gap-6">
                      <Link
                        href={`/projects/${activePreview.slug}`}
                        className="inline-block text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors"
                      >
                        View Case Study →
                      </Link>
                      {activePreview.liveUrl && (
                        <a
                          href={activePreview.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-sm font-semibold text-[#9A7611] hover:text-[#141619] transition-colors"
                        >
                          Live Link ↗
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Closing Call to Action */}
      <ClosingCtaSection
        eyebrow="Next Build"
        headline="Have a project in mind?"
        ctaText="Start a Conversation"
      />
    </>
  );
}
