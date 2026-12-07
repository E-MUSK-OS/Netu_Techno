import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact Netu Techno (Netutechno) — IT & Software Company in Surat",
  description:
    "Get in touch with Netu Techno (also known as Netutechno / NETUTECHNO) for custom software development, IT services, and digital solutions. Located in Surat, Gujarat 394107.",
  keywords: [
    "Contact Netu Techno",
    "Netutechno contact",
    "netutechno",
    "Netu Techno",
    "NETU TECHNO",
    "NETUTECHNO",
    "Netu Techno Surat address",
    "IT company in Surat contact",
    "software company contact Surat",
    "Netu Techno phone number",
    "Netu Techno email",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Netu Techno (Netutechno) — IT & Software Company in Surat",
    description:
      "Get in touch with Netu Techno (Netutechno) for custom software development, IT services, and digital solutions in Surat, Gujarat.",
    url: `${siteConfig.url}/contact`,
    siteName: `${siteConfig.name} (Netutechno)`,
    images: [
      {
        url: "/images/netu-techno-clean.png",
        width: 1200,
        height: 630,
        alt: "Contact Netu Techno (Netutechno)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Netu Techno (Netutechno) — IT & Software Company in Surat",
    description:
      "Get in touch with Netu Techno (Netutechno) for custom software development and IT services.",
    images: ["/images/netu-techno-clean.png"],
  },
};

export default function ContactPage() {
  const contactStructuredData = {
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
            name: "Contact Us",
            item: `${siteConfig.url}/contact`,
          },
        ],
      },
      {
        "@type": "ContactPage",
        "@id": `${siteConfig.url}/contact#contact`,
        name: "Contact Netu Techno (Netutechno)",
        description:
          "Submit project requirements or business automation inquiries to Netu Techno (Netutechno).",
        url: `${siteConfig.url}/contact`,
        mainEntity: {
          "@type": ["ProfessionalService", "ITService"],
          name: siteConfig.name,
          alternateName: [
            "Netutechno",
            "netutechno",
            "Netu Techno",
            "NETU TECHNO",
            "NETUTECHNO",
            "NetuTechno",
          ],
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone,
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "83, Sardar Nagar Soc., Amroli Kosad Road, Gujarat Housing Board",
            addressLocality: "Surat",
            addressRegion: "Gujarat",
            postalCode: "394107",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 21.2333,
            longitude: 72.8468,
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
              ],
              opens: "09:00",
              closes: "18:30",
            },
          ],
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactStructuredData),
        }}
      />
      <ContactClient />
    </>
  );
}
