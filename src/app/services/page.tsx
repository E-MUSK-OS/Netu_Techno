import type { Metadata } from "next";
import { servicesData } from "@/config/services";
import { siteConfig } from "@/config/site";
import { ServicesExplorer } from "@/components/services/ServicesExplorer";

export const metadata: Metadata = {
  title: "IT Services & Software Engineering Solutions | Netu Techno (Netutechno)",
  description:
    "Explore IT services and custom software solutions by Netu Techno (Netutechno) in Surat, Gujarat. Custom software development, WordPress engineering, SaaS products, cloud DevOps, API integration, and business automation.",
  keywords: [
    "IT services Surat",
    "IT services company Gujarat",
    "software development services",
    "Netutechno services",
    "Netu Techno",
    "netutechno",
    "NETU TECHNO",
    "custom software development",
    "SaaS product engineering",
    "WordPress development company",
    "API integration services",
    "business process automation",
    "cloud DevOps solutions",
    "full stack IT development",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "IT Services & Software Engineering Solutions | Netu Techno (Netutechno)",
    description:
      "Explore IT services and custom software solutions by Netu Techno (Netutechno). Custom software, SaaS, API integrations, and cloud architectures.",
    url: `${siteConfig.url}/services`,
    siteName: `${siteConfig.name} (Netutechno)`,
    images: [
      {
        url: "/images/netu-techno-clean.png",
        width: 1200,
        height: 630,
        alt: "Netu Techno (Netutechno) IT & Software Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services & Software Engineering Solutions | Netu Techno (Netutechno)",
    description:
      "Explore IT services and custom software solutions by Netu Techno (Netutechno).",
    images: ["/images/netu-techno-clean.png"],
  },
};

export default function ServicesPage() {
  const servicesStructuredData = {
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
            name: "Services",
            item: `${siteConfig.url}/services`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: "Netu Techno (Netutechno) IT & Software Engineering Services",
        itemListElement: servicesData.map((s, idx) => ({
          "@type": "Service",
          position: idx + 1,
          name: s.title,
          description: s.shortDescription,
          url: `${siteConfig.url}/services#${s.slug}`,
          serviceType: s.title,
          provider: {
            "@type": ["Organization", "ITService"],
            name: siteConfig.name,
            alternateName: [
              "Netutechno",
              "netutechno",
              "Netu Techno",
              "NETU TECHNO",
              "NETUTECHNO",
            ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesStructuredData) }}
      />
      <ServicesExplorer />
    </>
  );
}
