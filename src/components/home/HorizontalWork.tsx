"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { featuredProjects } from "@/config/projects";

const projects = featuredProjects.map((project) => ({
  ...project,
  shortName: project.name.split("\u2014")[0].trim(),
}));

function numberLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

export function HorizontalWork() {
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const caseStudy = `/projects/${project.slug}`;
  const controls = "grid size-11 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors hover:border-[#ffc451] hover:text-[#ffc451]";

  return (
    <section aria-labelledby="work-title" className="bg-[#101214] text-white">
      <div className="site-container py-14 sm:py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-[#ffc451]">
              <span className="h-px w-9 bg-current" /> Selected systems
            </span>
            <h2 id="work-title" className="mt-4 font-display text-[clamp(2.25rem,4.5vw,4.75rem)] leading-[1.06] font-bold tracking-[-0.045em]">
              Platforms in <span className="text-[#ffc451]">Production</span>
            </h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 py-2 text-sm font-semibold hover:text-[#ffc451]">
            Explore all case studies <ArrowUpRight className="size-5 text-[#ffc451]" />
          </Link>
        </div>

        <div role="group" aria-label="Select a platform" className="mt-10 hidden grid-flow-col auto-cols-fr border-y border-white/15 md:grid">
          {projects.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className="flex cursor-pointer items-center justify-center gap-2 border-b-2 border-transparent py-5 text-sm font-semibold text-zinc-400 transition-colors hover:bg-white/5 hover:text-white aria-pressed:border-[#ffc451] aria-pressed:bg-[#ffc451]/10 aria-pressed:text-[#ffc451] xl:gap-4 xl:text-lg"
            >
              <span className="hidden font-mono text-xs opacity-75 lg:inline">{numberLabel(i)}</span>
              {item.shortName}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 md:hidden">
          <div className="relative min-w-0 flex-1">
            <select
              aria-label="Select a platform"
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
              className="h-12 w-full appearance-none rounded-xl border border-[#ffc451]/50 bg-[#272219] pr-8 pl-3 font-semibold text-[#ffc451]"
            >
              {projects.map((item, i) => (
                <option key={item.id} value={i}>{numberLabel(i)} / {item.shortName}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-4 right-3 size-4 text-[#ffc451]" />
          </div>
          <button type="button" className={controls} aria-label="Previous platform" onClick={() => setIndex((index + projects.length - 1) % projects.length)}>
            <ArrowLeft className="size-5" />
          </button>
          <button type="button" className={controls} aria-label="Next platform" onClick={() => setIndex((index + 1) % projects.length)}>
            <ArrowRight className="size-5" />
          </button>
        </div>

        <article aria-live="polite" className="mt-7 grid items-center gap-8 lg:mt-12 lg:grid-cols-[1.3fr_1fr] lg:gap-12 xl:gap-20">
          {project.image && (
            <Link
              href={caseStudy}
              aria-label={`View ${project.shortName} case study`}
              className="group block overflow-hidden rounded-2xl border border-white/15 bg-[#212327] shadow-[0_18px_60px_-28px_#000]"
            >
              <div aria-hidden="true" className="flex h-9 items-center gap-1.5 px-4 text-zinc-500 sm:h-11">
                <span className="size-2 rounded-full bg-[#ffc451]" />
                <span className="size-2 rounded-full bg-current" />
                <span className="size-2 rounded-full bg-current" />
                {project.liveUrl && (
                  <span className="flex-1 pr-10 text-center font-mono text-[11px] text-zinc-300">
                    {new URL(project.liveUrl).hostname}
                  </span>
                )}
              </div>
              <div className="relative aspect-[2/1] overflow-hidden bg-[#10141c]">
                <Image
                  key={project.slug}
                  src={project.image}
                  alt={`${project.shortName} website preview`}
                  fill
                  sizes="(min-width: 1536px) 780px, (min-width: 1024px) 51vw, 95vw"
                  className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.025]"
                />
              </div>
            </Link>
          )}
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
              <span className="text-[#ffc451]">{project.category}</span>
              <span className="inline-flex items-center gap-2 text-zinc-300">
                <span className={`size-1.5 rounded-full ${project.status === "In Development" ? "bg-amber-400" : "bg-emerald-400"}`} />
                {project.status}
              </span>
            </div>
            <h3 className="mt-4 font-display text-4xl font-bold tracking-tight xl:text-5xl">{project.shortName}</h3>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-zinc-300 sm:text-base">{project.shortDescription}</p>
            <dl className="my-7 grid grid-cols-2 gap-4 border-y border-white/15 py-5">
              {project.keyMetrics.slice(0, 2).map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse justify-end gap-1">
                  <dt className="text-xs text-zinc-400">{metric.label}</dt>
                  <dd className="text-base leading-snug font-semibold sm:text-xl">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
              <Link href={caseStudy} className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#ffc451] px-5 text-[#101214] transition-colors hover:bg-[#ffda89]">
                Read case study <ArrowRight className="size-4" />
              </Link>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 hover:text-[#ffc451]">
                  Visit site <ArrowUpRight className="size-4 text-[#ffc451]" />
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
