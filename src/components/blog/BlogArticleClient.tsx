"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import type { BlogPost } from "@/config/blogs";
import { TextMaskReveal } from "@/components/home/MotionPrimitives";
import { ClosingCtaSection } from "@/components/shared/ClosingCtaSection";

interface BlogArticleClientProps {
  post: BlogPost;
  nextPost: BlogPost;
}

export function BlogArticleClient({ post, nextPost }: BlogArticleClientProps) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div className="bg-[#FAF8F4] text-[#141619] min-h-screen selection:bg-[#C59B27]/20">
      {!shouldReduceMotion && (
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C59B27] origin-left z-50 pointer-events-none"
        />
      )}

      {/* 1. Opening Article Hero */}
      <section className="pt-10 md:pt-14 pb-12 border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611]">
            <span>{post.category}</span>
            <Link
              href="/blog"
              className="text-[#7D838B] hover:text-[#141619] transition-colors"
            >
              ← All Articles
            </Link>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.12] text-[#141619] max-w-4xl">
            <TextMaskReveal delay={0.05}>{post.title}</TextMaskReveal>
          </h1>

          <p className="mt-5 text-base md:text-lg text-[#4A5058] max-w-3xl leading-relaxed">
            {post.excerpt}
          </p>

          {/* Hairline Metadata Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-[#E4DFD3]">
            <div className="py-5 pr-6 border-b lg:border-b-0 border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Author
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {post.author.name}
              </div>
            </div>
            <div className="py-5 px-6 border-b lg:border-b-0 lg:border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Role
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {post.author.role}
              </div>
            </div>
            <div className="py-5 pr-6 lg:px-6 border-r border-[#E4DFD3]">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Published
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {post.publishedAt}
              </div>
            </div>
            <div className="py-5 pl-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7D838B]">
                Reading Time
              </div>
              <div className="mt-2 text-sm font-medium text-[#141619]">
                {post.readTime}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Split Article Content */}
      <section className="py-14 md:py-24 bg-[#FFFFFF] border-b border-[#E4DFD3]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left Sticky Table of Contents & Topics */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-10">
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A7611] mb-5">
                  Contents
                </div>
                <nav className="divide-y divide-[#E4DFD3] border-t border-b border-[#E4DFD3]">
                  {post.sections.map((sec, idx) => (
                    <a
                      key={idx}
                      href={`#section-${idx + 1}`}
                      className="block py-3.5 text-sm text-[#4A5058] hover:text-[#141619] hover:pl-2 transition-all"
                    >
                      <span className="font-mono text-xs text-[#9A7611] mr-2.5">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      {sec.heading}
                    </a>
                  ))}
                </nav>
              </div>

              {post.tags.length > 0 && (
                <div>
                  <div className="font-mono text-xs uppercase tracking-[0.2em] text-[#7D838B] mb-3">
                    Topics
                  </div>
                  <div className="text-sm font-mono text-[#141619] leading-relaxed">
                    {post.tags.join(" / ")}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Right Editorial Sections */}
          <article className="lg:col-span-8 space-y-16">
            {post.sections.map((section, idx) => (
              <div
                key={idx}
                id={`section-${idx + 1}`}
                className={
                  idx > 0
                    ? "pt-14 border-t border-[#E4DFD3] scroll-mt-28"
                    : "scroll-mt-28"
                }
              >
                <div className="font-mono text-xs text-[#9A7611] mb-3">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-[-0.02em] mb-6">
                  {section.heading}
                </h2>

                <div className="space-y-5 text-base md:text-lg leading-[1.78] text-[#4A5058]">
                  {section.content.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {section.quote && (
                  <blockquote className="my-8 pl-6 border-l-2 border-[#C59B27] font-display text-xl sm:text-2xl font-bold text-[#141619] leading-snug">
                    &ldquo;{section.quote}&rdquo;
                  </blockquote>
                )}

                {section.codeSnippet && (
                  <div className="my-8 border border-[#E4DFD3] bg-[#141619] text-[#FAF8F4]">
                    <div className="px-5 py-3 border-b border-[#2A2E34] flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#C59B27]">
                      <span>{section.codeSnippet.language}</span>
                      {section.codeSnippet.caption && (
                        <span className="text-[#8C877B] normal-case tracking-normal">
                          {section.codeSnippet.caption}
                        </span>
                      )}
                    </div>
                    <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
                      <code>{section.codeSnippet.code}</code>
                    </pre>
                  </div>
                )}

                {section.keyTakeaways && section.keyTakeaways.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-[#E4DFD3]">
                    <div className="font-mono text-xs uppercase tracking-[0.18em] text-[#9A7611] mb-4">
                      Key Takeaways
                    </div>
                    <div className="space-y-3">
                      {section.keyTakeaways.map((item, kIdx) => (
                        <div
                          key={kIdx}
                          className="flex items-baseline gap-4 text-sm sm:text-base text-[#4A5058]"
                        >
                          <span className="font-mono text-xs text-[#9A7611] shrink-0">
                            {String(kIdx + 1).padStart(2, "0")}
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </article>
        </div>
      </section>

      {/* 3. Next Article Link */}
      <section className="border-b border-[#E4DFD3] bg-[#FAF8F4]">
        <Link
          href={`/blog/${nextPost.slug}`}
          className="block py-10 md:py-16 max-w-[1400px] mx-auto px-6 md:px-12 group"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#7D838B] mb-4">
            <span>Next Article</span>
            <span>
              {nextPost.category} · {nextPost.readTime}
            </span>
          </div>
          <div className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-[-0.025em] leading-[1.2] text-[#141619] group-hover:text-[#9A7611] group-hover:translate-x-2 transition-all duration-300 max-w-4xl">
            {nextPost.title} →
          </div>
        </Link>
      </section>

      {/* 4. Unified Closing CTA */}
      <ClosingCtaSection
        eyebrow="Engineering Guild"
        headline="Want us to architect this for your team?"
        ctaText="Discuss Your System"
      />
    </div>
  );
}
