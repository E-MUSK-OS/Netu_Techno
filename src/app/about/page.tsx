import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn, FadeInStagger, FadeInStaggerItem } from "@/components/shared/Motion";
import {
  Compass,
  Layers,
  MessageSquare,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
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
    title: "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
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
    title: "About Netu Techno (Netutechno) — Premier IT & Software Development Company",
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

  const principles = [
    {
      number: "01",
      icon: Compass,
      title: "Understand Before Building",
      description:
        "Code is the last step in solving a problem. We begin by uncovering the business workflows, domain rules, and human constraints behind the request. We don't write software until the problem is crystal clear.",
    },
    {
      number: "02",
      icon: ShieldCheck,
      title: "Build With Reliability in Mind",
      description:
        "We prioritize rock-solid stability, defensive coding, automated schema validations, and idempotent operations over fragile novelty. The software we deliver is built to operate smoothly 24/7.",
    },
    {
      number: "03",
      icon: Layers,
      title: "Design for Integration",
      description:
        "Every business system lives within an ecosystem. We engineer with standardized APIs, predictable webhook contracts, clean data models, and decoupled services that easily interconnect with your broader operations.",
    },
    {
      number: "04",
      icon: MessageSquare,
      title: "Communicate Transparently",
      description:
        "We communicate with direct engineering candor. You get clear architectural tradeoffs, straightforward milestone tracking, transparent Git commits, and zero vanity jargon.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutStructuredData) }}
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#EFEBE1] via-[#F4F1E8] to-[#EFEBE1] pt-16 pb-20 border-b border-[#DFD9CD]">
          <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              badge="About Netu Techno (Netutechno)"
              title="IT & Custom Software Development Company Built on Practical Engineering"
              description="Netu Techno (also known as Netutechno / NETU TECHNO) is a premier IT and software solutions company based in Surat, Gujarat, focused on helping businesses turn operational challenges into resilient digital systems."
              titleAs="h1"
            />

            <div className="mt-12 max-w-5xl mx-auto text-center">
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                Headquartered in Surat, Gujarat, <strong className="text-[#181F28]">Netu Techno (Netutechno)</strong> was founded on a straightforward premise: modern IT and software engineering should make businesses more resilient, productive, and scalable — not burdened by unnecessary complexity, bloated dependencies, or vendor lock-in. We combine rigorous software engineering with practical business understanding to build long-term digital value.
              </p>
            </div>
          </div>
        </section>

      {/* Mission & Vision Section */}
      <section className="py-12 lg:py-16 bg-[#EFEBE1] border-b border-[#DFD9CD]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Our Mission */}
            <FadeIn direction="up">
              <div className="card-luxury card-hairline-gold rounded-2xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden h-full">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#8C6D15] bg-[#FAF4E4] border border-[#E8D7A5] px-3 py-1 rounded-full mb-4 inline-block">
                    Our Mission
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[#273138] tracking-tight mb-3">
                    Simplify Complex Operations With Dependable Software
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    We help teams replace manual spreadsheets and disconnected tools with custom software built for clarity, reliability, and speed.
                  </p>
                </div>
              </div>
            </FadeIn>

            {/* Our Vision */}
            <FadeIn direction="up" delay={0.1}>
              <div className="card-luxury-dark rounded-2xl text-white p-6 sm:p-8 flex flex-col justify-between border border-slate-800 relative overflow-hidden group h-full">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#E5C365] bg-[#C59B27]/20 border border-[#C59B27]/40 px-3 py-1 rounded-full mb-4 inline-block">
                    Our Vision
                  </span>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3">
                    Software Built to Scale With{" "}
                    <span className="text-[#E5C365]">Your Business</span>
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    We build modular, maintainable B2B systems designed to adapt as your operations grow—without vendor lock-in or bloated dependencies.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Engineering Principles */}
      <section className="py-12 lg:py-16 bg-[#EFEBE1] border-b border-[#DFD9CD]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Core Philosophy"
            title="Our Engineering Principles"
            description="The technical standards behind every architecture and release."
          />

          <FadeInStagger className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <FadeInStaggerItem key={item.number}>
                  <div className="card-luxury card-hairline-gold rounded-2xl p-6 sm:p-7 flex flex-col justify-between group relative overflow-hidden h-full">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-2xl font-extrabold font-mono text-[#D5CEBF] group-hover:text-[#C59B27] transition-colors duration-300">
                          {item.number}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-[#181F28] border border-slate-800 flex items-center justify-center text-[#C59B27] shadow-sm group-hover:bg-[#C59B27] group-hover:text-white transition-all duration-300">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-[#273138] tracking-tight mb-2 group-hover:text-[#9E7A18] transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeInStaggerItem>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      {/* Trust & Technical Expertise */}
      <section className="py-12 lg:py-16 bg-[#EFEBE1] border-b border-[#DFD9CD]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="How We Work"
            title="Transparent Delivery & Full Ownership"
            description="Clear milestones, mutual NDAs, and 100% source code ownership on every engagement."
          />

          <FadeInStagger className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeInStaggerItem>
              <div className="card-luxury card-hairline-gold rounded-2xl p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#181F28] text-[#C59B27] flex items-center justify-center font-mono font-bold text-sm mb-4 border border-slate-800">
                  01
                </div>
                <h4 className="text-base font-bold text-[#273138] mb-2">
                  Complete Codebase Ownership
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You retain 100% of the intellectual property, git repositories, deployment credentials, and documentation.
                </p>
              </div>
            </FadeInStaggerItem>

            <FadeInStaggerItem>
              <div className="card-luxury card-hairline-gold rounded-2xl p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#181F28] text-[#C59B27] flex items-center justify-center font-mono font-bold text-sm mb-4 border border-slate-800">
                  02
                </div>
                <h4 className="text-base font-bold text-[#273138] mb-2">
                  Strict Non-Disclosure & Security
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We sign mutual NDAs before reviewing sensitive workflows or credentials to protect your proprietary systems.
                </p>
              </div>
            </FadeInStaggerItem>

            <FadeInStaggerItem>
              <div className="card-luxury card-hairline-gold rounded-2xl p-6 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#181F28] text-[#C59B27] flex items-center justify-center font-mono font-bold text-sm mb-4 border border-slate-800">
                  03
                </div>
                <h4 className="text-base font-bold text-[#273138] mb-2">
                  Clear Milestone Deliverables
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Projects run on fixed milestone roadmaps with regular working demos and transparent scope.
                </p>
              </div>
            </FadeInStaggerItem>
          </FadeInStagger>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Let's Solve the Right Problem First."
        description="Schedule a technical discussion with Netu Techno (Netutechno) engineering leads to explore your business requirements, architecture options, and feasibility."
        primaryButtonText="Talk to Our Team"
        primaryButtonHref="/contact"
      />
    </>
  );
}
