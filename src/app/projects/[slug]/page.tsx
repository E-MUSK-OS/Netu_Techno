import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { featuredProjects, getProjectBySlug } from "@/config/projects";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Terminal,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

export async function generateStaticParams() {
  return featuredProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Netu Techno",
    };
  }

  return {
    title: `${project.title} — Netu Techno (Netutechno) Engineering Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Netu Techno Case Study`,
      description: project.shortDescription,
      url: `${siteConfig.url}/projects/${project.slug}`,
      siteName: `${siteConfig.name} (Netutechno)`,
      type: "article",
      images: [
        {
          url: project.image || "/images/netu-techno-clean.png",
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDescription,
      images: [project.image || "/images/netu-techno-clean.png"],
    },
  };
}

function CaseStudySkeleton() {
  return (
    <div className="min-h-screen bg-[#EFEBE1] py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 animate-pulse">
        <div className="h-4 w-32 bg-[#DFD9CD] rounded" />
        <div className="h-12 w-3/4 bg-[#DFD9CD] rounded-xl" />
        <div className="h-5 w-full bg-[#E5DFD1] rounded" />
        <div className="h-5 w-2/3 bg-[#E5DFD1] rounded" />
        <div className="pt-8 space-y-4">
          <div className="h-40 w-full bg-[#E5DFD1] rounded-2xl" />
          <div className="h-40 w-full bg-[#E5DFD1] rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

async function CaseStudyContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const isKaroDeal = project.slug === "karodeal";

  const currentIndex = featuredProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0
      ? featuredProjects[currentIndex - 1]
      : featuredProjects[featuredProjects.length - 1];
  const nextProject =
    currentIndex < featuredProjects.length - 1
      ? featuredProjects[currentIndex + 1]
      : featuredProjects[0];

  const caseStudyStructuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${siteConfig.url}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `${siteConfig.url}/projects/${project.slug}`,
          },
        ],
      },
      {
        "@type": "TechArticle",
        "@id": `${siteConfig.url}/projects/${project.slug}#case-study`,
        headline: project.title,
        description: project.shortDescription,
        url: `${siteConfig.url}/projects/${project.slug}`,
        author: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/images/netu-techno-clean.png`,
          },
        },
        articleSection: project.category,
        image: project.image
          ? `${siteConfig.url}${project.image}`
          : `${siteConfig.url}/images/netu-techno-clean.png`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyStructuredData) }}
      />

      {/* Top Breadcrumb Navigation */}
      <div className="bg-gradient-to-b from-[#EFEBE1] to-[#F5F2E9] border-b border-[#DFD9CD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
          <nav
            aria-label="Breadcrumbs"
            className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-500 overflow-x-auto"
          >
            <Link href="/" className="hover:text-[#273138] transition-colors shrink-0">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <Link href="/projects" className="hover:text-[#273138] transition-colors shrink-0">
              Projects
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[#8C6D15] font-semibold truncate max-w-[200px] sm:max-w-md">
              {project.title}
            </span>
          </nav>
        </div>

        {/* Hero Header Section */}
        <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-8">
          {/* Status & Category Badges */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
              <Terminal className="w-3.5 h-3.5" />
              <span>{project.badgeText}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{project.status}</span>
            </span>

            <span className="text-xs sm:text-sm font-mono text-slate-500">
              Category: <strong className="text-[#273138]">{project.category}</strong>
            </span>
          </div>

          {/* Title & Subtitle */}
          <div className="space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold tracking-tight text-[#273138] leading-[1.12]">
              {project.title}
            </h1>
            <p className="text-lg sm:text-2xl text-[#8C6D15] font-semibold leading-relaxed">
              {project.subtitle}
            </p>
          </div>

          {/* Project Meta Chips */}
          <div className="pt-4 pb-2 border-t border-b border-[#DFD9CD] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Client / Partner:</span>
              <span className="font-semibold text-[#273138] mt-0.5 block truncate">
                {project.client}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Deployment Timeline:</span>
              <span className="font-semibold text-[#273138] mt-0.5 block">
                {project.timeline}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Target Industry:</span>
              <span className="font-semibold text-[#273138] mt-0.5 block truncate">
                {project.industry}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block uppercase text-[10px]">Architecture Spec:</span>
              <span className="font-semibold text-emerald-700 mt-0.5 block">
                {isKaroDeal ? "Production Web & PWA" : "Enterprise Production"}
              </span>
            </div>
          </div>

          {/* Key Metrics Quick Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            {project.keyMetrics.slice(0, 4).map((metric, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-white/90 border border-[#DFD9CD] shadow-sm hover:border-[#C59B27]/60 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-[#8C6D15]">
                  {metric.value}
                </div>
                <div className="text-sm font-bold text-[#273138] mt-1">
                  {metric.label}
                </div>
                {metric.description && (
                  <p className="text-xs text-slate-600 mt-1 leading-snug">
                    {metric.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Tech Stack Pills */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-slate-500 uppercase mr-1">
              Core Tech Stack:
            </span>
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white text-[#273138] border border-[#DFD9CD] shadow-2xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-4 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center font-semibold text-xs sm:text-sm px-5 py-2.5 gap-2 rounded-xl bg-gradient-to-r from-[#C59B27] via-[#D8AD34] to-[#C59B27] text-white hover:brightness-105 active:brightness-95 shadow-[0_4px_16px_-2px_rgba(197,155,39,0.38)] hover:shadow-[0_8px_24px_-2px_rgba(197,155,39,0.5)] border border-[#E5C365]/50 transition-all duration-200"
              >
                <span>Visit Live Platform</span>
                <ExternalLink className="w-4 h-4 ml-0.5" />
              </a>
            )}
            <Link
              href="/contact"
              className="inline-flex items-center justify-center font-semibold text-xs sm:text-sm px-5 py-2.5 gap-2 rounded-xl bg-white/95 text-[#273138] border border-[#DFD9CD] hover:bg-white hover:border-[#C59B27]/80 hover:shadow-md transition-all duration-200"
            >
              <span>Discuss Architecture Blueprint</span>
              <ArrowRight className="w-4 h-4 ml-0.5 text-[#C59B27]" />
            </Link>
          </div>
        </header>
      </div>

      {/* Main Body Content */}
      <main className="py-12 lg:py-16 bg-[#EFEBE1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Overview & Key Outcomes */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 card-luxury rounded-2xl p-6 sm:p-8 space-y-4 card-hairline-gold">
              <h2 className="text-xl sm:text-2xl font-bold text-[#273138] tracking-tight">
                Project Overview
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                {project.fullOverview}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-white/95 border border-[#DFD9CD] p-6 sm:p-8 space-y-4 shadow-sm">
              <h2 className="text-xl font-bold text-[#273138] tracking-tight">
                Key Outcomes
              </h2>
              <ul className="space-y-3">
                {project.keyOutcomes.slice(0, 4).map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                    <span className="leading-snug">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Core Modules (Compact, No Numbers) */}
          <section className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#273138] tracking-tight">
                Core Capabilities
              </h2>
              <p className="text-sm text-slate-600">
                Key functional modules powering this platform.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.coreModules.slice(0, 6).map((module) => (
                <div
                  key={module.id}
                  className="card-luxury rounded-2xl p-6 border border-[#DFD9CD] space-y-3 card-hairline-gold"
                >
                  <h3 className="text-lg font-bold text-[#273138] tracking-tight">
                    {module.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {module.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-[#DFD9CD] text-xs sm:text-sm text-slate-700">
                    {module.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Previous / Next Case Study Navigation */}
          {featuredProjects.length > 1 && (
            <section className="pt-6 border-t border-[#DFD9CD]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link
                  href={`/projects/${prevProject.slug}`}
                  className="card-luxury rounded-2xl p-5 group flex items-center justify-between border border-[#DFD9CD] hover:border-[#C59B27]"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500">
                      <ArrowLeft className="w-3.5 h-3.5 text-[#C59B27] group-hover:-translate-x-1 transition-transform" />
                      <span>PREVIOUS CASE STUDY</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#273138] group-hover:text-[#8C6D15] transition-colors truncate">
                      {prevProject.title}
                    </h4>
                  </div>
                </Link>

                <Link
                  href={`/projects/${nextProject.slug}`}
                  className="card-luxury rounded-2xl p-5 group flex items-center justify-between border border-[#DFD9CD] hover:border-[#C59B27] text-right"
                >
                  <div className="space-y-1 ml-auto min-w-0">
                    <div className="flex items-center justify-end gap-1.5 text-xs font-mono text-slate-500">
                      <span>NEXT CASE STUDY</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C59B27] group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-[#273138] group-hover:text-[#8C6D15] transition-colors truncate">
                      {nextProject.title}
                    </h4>
                  </div>
                </Link>
              </div>
            </section>
          )}
        </div>
      </main>

      <HomeContactSection />
    </>
  );
}

export default function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<CaseStudySkeleton />}>
      <CaseStudyContent params={params} />
    </Suspense>
  );
}

