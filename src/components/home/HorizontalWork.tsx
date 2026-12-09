"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { featuredProjects } from "@/config/projects";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";

export function HorizontalWork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [maxScroll, setMaxScroll] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const updateMeasurements = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      if (desktop && trackRef.current && viewportRef.current) {
        const overflow =
          trackRef.current.scrollWidth - viewportRef.current.clientWidth;
        setMaxScroll(overflow > 0 ? overflow : 0);
      } else {
        setMaxScroll(0);
      }
    };

    updateMeasurements();
    const observer = new ResizeObserver(updateMeasurements);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    window.addEventListener("resize", updateMeasurements);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateMeasurements);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const xShift = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);
  const enableStickyScroll = !prefersReduced && isDesktop && maxScroll > 0;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (enableStickyScroll || e.pointerType === "touch") return;
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || enableStickyScroll) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - dx;
  };

  const handlePointerUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <section
      ref={containerRef}
      className={`relative bg-white border-b border-[#E4DFD3] ${
        enableStickyScroll ? "lg:h-[260vh]" : ""
      }`}
    >
      <div
        ref={viewportRef}
        className={
          enableStickyScroll
            ? "lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
            : "py-16 lg:py-24 overflow-hidden"
        }
      >
        <div className="site-container w-full mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <span className="eyebrow-label">
              Selected Systems
            </span>
            <h2 className="heading-section">
              Platforms in Production
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141619] hover:text-[#9A7611] transition-colors group"
          >
            <span>Explore all case studies</span>
            <ArrowUpRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Vertical column on mobile/tablet; pinned horizontal editorial track on desktop */}
        <motion.div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrLeave}
          onPointerCancel={handlePointerUpOrLeave}
          onPointerLeave={handlePointerUpOrLeave}
          onClickCapture={handleClickCapture}
          style={enableStickyScroll ? { x: xShift } : undefined}
          className="flex flex-col lg:flex-row gap-6 lg:gap-8 px-4 sm:px-6 lg:px-10 lg:overflow-visible pb-4 w-full lg:w-max"
        >
          {featuredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="w-full lg:shrink-0 lg:w-[34vw] xl:w-[31vw] lg:max-w-[460px] rounded-2xl bg-[#FAF8F4] border border-[#E4DFD3] p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 hover:bg-white hover:border-[#C59B27]/70 hover:shadow-[0_14px_34px_-14px_rgba(20,22,25,0.1)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#9A7611] font-bold">
                    0{idx + 1} / {project.category}
                  </span>
                  <span className="text-[#7D838B]">{project.status}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#141619] tracking-tight group-hover:text-[#9A7611] transition-colors">
                  <Link href={`/projects/${project.slug}`}>
                    {project.name.split("—")[0].trim()}
                  </Link>
                </h3>

                <p className="text-sm text-[#4A5058] leading-relaxed line-clamp-2 max-w-xl">
                  {project.shortDescription}
                </p>

                {/* Minimal Architectural Spec Strip */}
                <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-[#7D838B]">
                  {project.keyMetrics.slice(0, 2).map((m) => (
                    <span key={m.label}>
                      <strong className="text-[#141619]">{m.value}</strong>{" "}
                      {m.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E4DFD3] flex items-center justify-between gap-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#141619] group-hover:text-[#9A7611] transition-colors"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4 text-[#C59B27] group-hover:translate-x-1 transition-transform" />
                </Link>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#7D838B] hover:text-[#141619] transition-colors"
                  >
                    <span>Live</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#C59B27]" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
