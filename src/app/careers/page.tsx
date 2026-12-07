import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { careersData } from "@/config/careers";
import { CareersClient } from "@/components/careers/CareersClient";

export const metadata: Metadata = {
  title: "Careers at Netu Techno (Netutechno) — IT & Software Engineering Jobs in Surat",
  description:
    "Join Netu Techno (also known as Netutechno / NETUTECHNO) in Surat, Gujarat. Hiring Frontend Developers, Backend Developers, and Full Stack Engineers for high-impact software systems.",
  keywords: [
    "Netu Techno careers",
    "Netutechno jobs",
    "netutechno",
    "Netu Techno",
    "NETU TECHNO",
    "NETUTECHNO",
    "IT jobs in Surat",
    "software developer jobs Surat",
    "frontend developer jobs Gujarat",
    "backend developer jobs Surat",
    "full stack engineer careers Surat",
  ],
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    title: "Careers at Netu Techno (Netutechno) — IT & Software Jobs in Surat",
    description:
      "We are hiring Frontend Developers, Backend Developers, and Full Stack Developers. Join Netu Techno (Netutechno) in Surat, Gujarat.",
    url: `${siteConfig.url}/careers`,
    siteName: `${siteConfig.name} (Netutechno)`,
    type: "website",
    images: [
      {
        url: "/images/netu-techno-clean.png",
        width: 1200,
        height: 630,
        alt: "Careers at Netu Techno (Netutechno)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at Netu Techno (Netutechno) — IT & Software Jobs in Surat",
    description:
      "We are hiring Frontend Developers, Backend Developers, and Full Stack Developers. Join Netu Techno (Netutechno) in Surat, Gujarat.",
    images: ["/images/netu-techno-clean.png"],
  },
};

export default function CareersPage() {
  const careersStructuredData = {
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
            name: "Careers",
            item: `${siteConfig.url}/careers`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Open IT & Engineering Positions at Netu Techno (Netutechno)",
        itemListElement: careersData.map((job, idx) => ({
          "@type": "JobPosting",
          position: idx + 1,
          title: job.title,
          description: `${job.overview} Key responsibilities: ${job.responsibilities.join(", ")}. Requirements: ${job.requiredSkills.join(", ")}.`,
          datePosted: "2026-01-01",
          validThrough: "2026-12-31",
          employmentType: "FULL_TIME",
          directApply: true,
          hiringOrganization: {
            "@type": ["Organization", "ITService"],
            name: siteConfig.name,
            alternateName: [
              "Netutechno",
              "netutechno",
              "Netu Techno",
              "NETU TECHNO",
              "NETUTECHNO",
            ],
            sameAs: siteConfig.url,
            logo: `${siteConfig.url}/images/netu-techno-clean.png`,
          },
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              streetAddress: "83, Sardar Nagar Soc., Amroli Kosad Road, Gujarat Housing Board",
              addressLocality: "Surat",
              addressRegion: "Gujarat",
              postalCode: "394107",
              addressCountry: "IN",
            },
          },
          applicantLocationRequirements: {
            "@type": "Country",
            name: "India",
          },
        })),
      },
    ],
  };

  return (
    <>
      {/* Schema.org JobPosting & Breadcrumb Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(careersStructuredData) }}
      />

      <CareersClient />
    </>
  );
}
