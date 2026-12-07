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
            : "py-20 lg:py-28 overflow-hidden"
        }
      >
        <div className="max-w-screen-2xl mx-auto w-full px-4 sm:px-6 lg:px-10 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#9A7611] font-semibold block">
              Selected Systems
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141619] tracking-[-0.03em]">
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

        {/* Horizontal Editorial Track (Pinned scroll-driven on desktop, swipeable on mobile) */}
        <motion.div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrLeave}
          onPointerCancel={handlePointerUpOrLeave}
          onPointerLeave={handlePointerUpOrLeave}
          onClickCapture={handleClickCapture}
          style={
            enableStickyScroll
              ? { x: xShift }
              : {
                  touchAction: "pan-x pan-y",
                  WebkitOverflowScrolling: "touch",
                }
          }
          className="flex gap-8 lg:gap-12 px-4 sm:px-6 lg:px-10 overflow-x-auto lg:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden pb-4 w-full lg:w-max select-none lg:select-auto"
        >
          {featuredProjects.map((project, idx) => (
            <article
              key={project.id}
              className="snap-start shrink-0 w-[85vw] sm:w-[68vw] lg:w-[44vw] rounded-2xl bg-[#FAF8F4] border border-[#E4DFD3] border-t-2 border-t-[#141619] p-7 sm:p-9 flex flex-col justify-between group hover:bg-white hover:border-[#C59B27]/60 hover:shadow-[0_12px_32px_rgba(20,22,25,0.06)] transition-all duration-300"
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

              <div className="mt-8 pt-4 border-t border-[#E4DFD3] flex items-center justify-between gap-4">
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
