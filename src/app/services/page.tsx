import type { Metadata } from "next";
import { servicesData, ServiceItem } from "@/config/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/shared/Button";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn } from "@/components/shared/Motion";
import { ServicesJumpDropdown } from "@/components/services/ServicesJumpDropdown";
import { siteConfig } from "@/config/site";
import {
  Code2,
  Layers,
  Workflow,
  ShoppingCart,
  Cpu,
  Cloud,
  Globe,
  Megaphone,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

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

const iconMap = {
  Code2,
  Layers,
  Workflow,
  ShoppingCart,
  Cpu,
  Cloud,
  Globe,
  Megaphone,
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

      {/* Services Header Banner */}
      <section className="bg-gradient-to-b from-[#EFEBE1] via-[#F4F1E8] to-[#EFEBE1] pt-14 pb-16 border-b border-[#DFD9CD]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="IT & Software Services"
            title="Engineering Solutions Built for Scale"
            description="Practical IT and custom software services to streamline workflows, integrate systems, and ship reliable products."
            titleAs="h1"
          />

          {/* Mobile / Small Screen Service Jump Dropdown */}
          <ServicesJumpDropdown />

          {/* Desktop Jump Navigation Pills */}
          <div className="hidden md:flex mt-8 flex-wrap items-center justify-center gap-2">
            {servicesData.map((service) => (
              <a
                key={service.id}
                href={`#${service.slug}`}
                className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white/90 text-[#273138] border border-[#DFD9CD] shadow-2xs hover:bg-[#181F28] hover:text-[#E5C365] hover:border-slate-800 transition-all duration-200"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-12 lg:py-16 bg-[#EFEBE1]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service: ServiceItem) => {
            const Icon = iconMap[service.iconName] || Code2;

            return (
              <FadeIn key={service.id} direction="up">
                <article
                  id={service.slug}
                  className="scroll-mt-28 card-luxury card-hairline-gold rounded-2xl p-6 sm:p-7 h-full flex flex-col justify-between relative overflow-hidden group"
                >
                  <div>
                    <div className="flex items-center gap-3.5 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-[#181F28] text-[#C59B27] flex items-center justify-center shadow-sm border border-slate-800 shrink-0 group-hover:bg-[#C59B27] group-hover:text-white transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#273138] tracking-tight">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.shortDescription}
                    </p>

                    <div className="space-y-2 mb-5">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#8C6D15] block">
                        Key Deliverables
                      </span>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {service.whatWeDeliver.slice(0, 3).map((deliv, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                            <span className="leading-snug">{deliv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DFD9CD] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {service.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono text-[#273138] bg-white border border-[#DFD9CD] px-2 py-0.5 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button
                      href="/contact"
                      variant="gold"
                      size="sm"
                      rightIcon={<ArrowRight className="w-3.5 h-3.5 ml-1" />}
                    >
                      Discuss Service
                    </Button>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <CTASection />
    </>
  );
}
