import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { featuredProjects, getProjectBySlug } from "@/config/projects";
import { CaseStudyTemplate } from "@/components/projects/CaseStudyTemplate";
import { buildCaseStudyData } from "@/lib/caseStudy";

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
    <div className="min-h-screen bg-[#FAF8F4] pt-32 pb-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 space-y-10 animate-pulse">
        <div className="h-3 w-40 bg-[#E4DFD3]" />
        <div className="h-16 w-4/5 bg-[#E4DFD3]" />
        <div className="h-6 w-2/3 bg-[#E4DFD3]" />
        <div className="h-[420px] w-full border border-[#E4DFD3] bg-[#FFFFFF]" />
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

  const currentIndex = featuredProjects.findIndex((p) => p.slug === project.slug);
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

  const caseStudyData = buildCaseStudyData(project, nextProject);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudyStructuredData),
        }}
      />
      <CaseStudyTemplate data={caseStudyData} />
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
