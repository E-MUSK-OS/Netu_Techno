import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllProjects } from "@/config/projects";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";

export const metadata: Metadata = {
  title: "Engineering Projects & Case Studies | Netu Techno (Netutechno)",
  description:
    "Explore enterprise software architectures, ERP platforms, multi-channel marketplace automation engines, and custom SaaS blueprints engineered by Netu Techno (Netutechno) in Surat, Gujarat.",
  keywords: [
    "Netu Techno projects",
    "Netutechno case studies",
    "KaroDeal cashback platform",
    "OrderOS ERP",
    "multi-channel ecommerce ERP",
    "cashback and deals platform India",
    "warehouse management software",
    "enterprise software development",
    "Amazon SP-API integration",
    "custom software development Surat",
    "SaaS architecture blueprints",
    "workflow automation engine",
    "software engineering Gujarat",
  ],
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Engineering Projects & Case Studies | Netu Techno (Netutechno)",
    description:
      "Explore enterprise software architectures, ERP platforms, and custom workflow engines engineered by Netu Techno (Netutechno).",
    url: `${siteConfig.url}/projects`,
    siteName: `${siteConfig.name} (Netutechno)`,
    images: [
      {
        url: "/images/netu-techno-clean.png",
        width: 1200,
        height: 630,
        alt: "Netu Techno (Netutechno) Engineering Projects & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Projects & Case Studies | Netu Techno (Netutechno)",
    description:
      "Explore enterprise software architectures and custom ERP platforms engineered by Netu Techno (Netutechno).",
    images: ["/images/netu-techno-clean.png"],
  },
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();

  const projectsStructuredData = {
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
        ],
      },
      {
        "@type": "ItemList",
        name: "Netu Techno (Netutechno) Software Projects & Engineering Case Studies",
        itemListElement: allProjects.map((project, idx) => ({
          "@type": "SoftwareApplication",
          position: idx + 1,
          name: project.title,
          description: project.shortDescription,
          url: `${siteConfig.url}/projects/${project.slug}`,
          applicationCategory: project.category,
          operatingSystem: project.operatingSystem || "Web, Cloud",
          provider: {
            "@type": "Organization",
            name: siteConfig.name,
            url: siteConfig.url,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsStructuredData) }}
      />
      <ProjectsDirectory projects={allProjects} />
    </>
  );
}
