"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import type { BlogPost } from "@/config/blogs";
import {
  TextMaskReveal,
  CountUpNumber,
} from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

interface BlogListClientProps {
  initialPosts: BlogPost[];
}

export function BlogListClient({ initialPosts }: BlogListClientProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [cursor, setCursor] = useState({ x: 75, y: 25 });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const categories = useMemo(() => {
    const unique = Array.from(new Set(initialPosts.map((p) => p.category)));
    return ["All", ...unique];
  }, [initialPosts]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialPosts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  return (
    <div className="bg-[#FAF8F4] text-[#141619] min-h-screen selection:bg-[#C59B27]/20">
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C59B27] origin-left z-50 pointer-events-none"
        />
      )}

      {/* 1. Opening Editorial Hero */}
      <section
        onMouseMove={handleMouseMove}
        className="relative bg-[#FAF8F4] pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#E4DFD3] overflow-hidden"
        style={{
          backgroundImage: `radial-gradient(520px circle at ${cursor.x}% ${cursor.y}%, rgba(197, 155, 39, 0.08), transparent 65%)`,
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-9 space-y-5">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
                Engineering Journal &amp; Blueprints
              </span>
              <h1 className="font-display text-[2.25rem] sm:text-5xl lg:text-[4.25rem] font-bold text-[#141619] tracking-[-0.035em] leading-[1.03]">
                <TextMaskReveal>
                  Engineering notes &amp;{" "}
                  <span className="text-gold-gradient">
                    architectural blueprints.
                  </span>
                </TextMaskReveal>
              </h1>
              <p className="text-base sm:text-lg text-[#4A5058] leading-relaxed max-w-2xl">
                Deep technical teardowns on multi-tenant SaaS, autonomous workflows, database reliability, and cloud systems from the Netu Techno guild.
              </p>
            </div>

            <div className="lg:col-span-3 border-t border-[#141619] pt-5">
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#141619]">
                <CountUpNumber target={initialPosts.length} />
              </div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-[#9A7611] font-semibold">
                Published Articles
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filter Bar & Editorial Article Index (Zero Cards, Zero Icons) */}
      <section className="py-14 lg:py-24 bg-white border-b border-[#E4DFD3]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Mobile Category Dropdown + Desktop Category Tabs + Search Underline */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#E4DFD3] pb-4">
            {/* Mobile Custom Animated Dropdown */}
            <div className="md:hidden w-full relative">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A7611] mb-2">
                Category
              </div>
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="w-full py-2.5 flex items-center justify-between border-b border-[#141619] font-display text-base font-bold text-[#141619] cursor-pointer"
              >
                <span>{selectedCategory}</span>
                <motion.span
                  animate={{ rotate: dropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.22 }}
                  className="font-mono text-xs text-[#9A7611]"
                >
                  ▾
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {dropdownOpen && (
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: -6, height: 0 }
                    }
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={
                      shouldReduceMotion
                        ? undefined
                        : { opacity: 0, y: -6, height: 0 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border border-t-0 border-[#E4DFD3] bg-[#FAF8F4] divide-y divide-[#E4DFD3]"
                  >
                    {categories.map((category, idx) => {
                      const isActive = selectedCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => {
                            setSelectedCategory(category);
                            setDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                            isActive
                              ? "bg-[#FFFFFF] text-[#9A7611] font-bold"
                              : "text-[#4A5058] hover:bg-[#FFFFFF] hover:text-[#141619]"
                          }`}
                        >
                          <span className="font-display text-sm font-bold tracking-tight">
                            {category}
                          </span>
                          <span className="font-mono text-[11px] text-[#9A7611]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Horizontal Tabs */}
            <div className="hidden md:flex flex-wrap items-center gap-x-7 gap-y-3">
              {categories.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`relative pb-2 text-sm sm:text-base font-display font-bold tracking-tight transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#141619]"
                        : "text-[#7D838B] hover:text-[#141619]"
                    }`}
                  >
                    <span>{category}</span>
                    {isActive && (
                      <motion.span
                        layoutId="blogFilterUnderline"
                        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C59B27]"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-72">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by topic or keyword..."
                aria-label="Filter articles"
                className="w-full py-2 bg-transparent border-b border-[#E4DFD3] focus:border-[#141619] focus:outline-none text-sm font-mono text-[#141619] placeholder:text-[#7D838B]"
              />
            </div>
          </div>

          {/* Article Rows */}
          {filteredPosts.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-2xl font-bold text-[#141619]">
                No matching articles found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611] hover:text-[#141619] transition-colors cursor-pointer"
              >
                Reset Filters →
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post, idx) => {
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <motion.article
                      key={post.id}
                      layout
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.24 }}
                      className="group py-8 md:py-10"
                    >
                      <Link
                        href={`/blog/${post.slug}`}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
                      >
                        <div className="lg:col-span-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs">
                          <span className="text-[#9A7611] font-bold">{num}</span>
                          <span className="text-[#7D838B]">{post.category}</span>
                        </div>

                        <div className="lg:col-span-6 space-y-3">
                          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141619] tracking-[-0.02em] group-hover:text-[#9A7611] group-hover:translate-x-1.5 transition-all duration-300">
                            {post.title}
                          </h2>
                          <p className="text-sm sm:text-base text-[#4A5058] leading-relaxed line-clamp-2">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-between gap-2 font-mono text-xs text-[#7D838B]">
                          <span>
                            {post.publishedAt} • {post.readTime}
                          </span>
                          <span className="text-sm font-sans font-semibold text-[#141619] group-hover:text-[#9A7611] transition-colors">
                            Read Article →
                          </span>
                        </div>
                      </Link>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* 3. Unified Closing CTA */}
      <ClosingCtaSection
        eyebrow="Architecture Consultation"
        headline="Have a business problem that demands technical rigor?"
        ctaText="Schedule Consultation"
      />
    </div>
  );
}
