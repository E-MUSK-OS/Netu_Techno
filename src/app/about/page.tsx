import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { featuredProjects } from "@/config/projects";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title:
    "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
  description:
    "Learn about Netu Techno (also known as Netutechno / NETUTECHNO), a trusted IT and custom software development company in Surat, Gujarat. Discover our engineering philosophy, enterprise solutions, and technical guild.",
  keywords: [
    "About Netu Techno",
    "Netutechno",
    "netutechno",
    "Netu Techno",
    "NETU TECHNO",
    "NETUTECHNO",
    "NetuTechno",
    "IT company in Surat",
    "software company in Surat",
    "software development company Gujarat",
    "IT solutions provider Surat",
    "custom software development",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title:
      "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
    description:
      "Learn about Netu Techno (Netutechno), a trusted IT and custom software development company in Surat, Gujarat.",
    url: `${siteConfig.url}/about`,
    siteName: `${siteConfig.name} (Netutechno)`,
    images: [
      {
        url: "/images/netu-techno-clean.png",
        width: 1200,
        height: 630,
        alt: "About Netu Techno (Netutechno)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
    description:
      "Learn about Netu Techno (Netutechno), a trusted IT and custom software development company in Surat, Gujarat.",
    images: ["/images/netu-techno-clean.png"],
  },
};

export default function AboutPage() {
  const aboutStructuredData = {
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
            name: "About Us",
            item: `${siteConfig.url}/about`,
          },
        ],
      },
      {
        "@type": "AboutPage",
        "@id": `${siteConfig.url}/about#about`,
        name: "About Netu Techno (Netutechno)",
        description: siteConfig.description,
        url: `${siteConfig.url}/about`,
        mainEntity: {
          "@type": ["Organization", "ITService"],
          name: siteConfig.name,
          alternateName: [
            "Netutechno",
            "netutechno",
            "Netu Techno",
            "NETU TECHNO",
            "NETUTECHNO",
            "NetuTechno",
            "Netu Techno Solutions",
          ],
          url: siteConfig.url,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutStructuredData),
        }}
      />
      <AboutClient projectCount={featuredProjects.length} />
    </>
  );
}
