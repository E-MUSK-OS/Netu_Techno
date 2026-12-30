import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Crosshair,
  Megaphone,
  SlidersHorizontal,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const capabilities = [
  {
    icon: Megaphone,
    title: "Campaign management",
    description: "Manage Sponsored Products and Sponsored Brands campaigns in one place.",
  },
  {
    icon: SlidersHorizontal,
    title: "Bid and budget automation",
    description: "Set bidding rules, schedule hourly adjustments and cap daily spend.",
  },
  {
    icon: Crosshair,
    title: "Keyword targeting",
    description: "Find search terms that drive sales and exclude irrelevant keywords.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Reporting and placement insights",
    description: "Compare performance across ad placements and adjust bids based on results.",
  },
];

function CampaignGraphic() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 380"
      className="pointer-events-none absolute inset-y-0 right-0 my-auto w-[80%] opacity-20 lg:relative lg:w-full lg:opacity-100"
      fill="none"
    >
      <defs>
        <linearGradient id="ads-bars" x2="0" y2="1">
          <stop stopColor="#f9bf4b" stopOpacity=".48" />
          <stop offset="1" stopColor="#f9bf4b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ads-line">
          <stop stopColor="#ffad22" stopOpacity="0" />
          <stop offset=".35" stopColor="#ffad22" />
          <stop offset="1" stopColor="#ffe5a0" />
        </linearGradient>
        <pattern id="ads-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" stroke="#fff" strokeOpacity=".12" />
        </pattern>
        <radialGradient id="ads-glow">
          <stop stopColor="#ffb32c" stopOpacity=".42" />
          <stop offset="1" stopColor="#ffb32c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="380" fill="url(#ads-grid)" className="[mask-image:radial-gradient(ellipse,black,transparent_74%)]" />
      {[54, 76, 62, 98, 135, 116, 98, 126, 170, 206, 174, 156, 186, 222, 274].map((height, i) => (
        <rect key={i} x={49 + i * 38} y={360 - height} width="22" height={height} rx="4" fill="url(#ads-bars)" />
      ))}
      <path d="M0 305C102 305 132 188 212 188S270 228 326 228S379 117 440 117S483 146 516 146S567 92 592 46" stroke="url(#ads-line)" strokeWidth="4" strokeLinecap="round" />
      {[[212, 188], [440, 117], [592, 46]].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="45" fill="url(#ads-glow)" />
          <circle cx={x} cy={y} r="9" fill="#191918" stroke="#ffce68" strokeWidth="3" />
          <circle cx={x} cy={y} r="4" fill="#fff0c6" />
        </g>
      ))}
    </svg>
  );
}

export function AmazonAdsPartner() {
  return (
    <section
      aria-labelledby="amazon-ads-title"
      className="overflow-hidden bg-[#121416] bg-[radial-gradient(ellipse_at_80%_28%,#392c18,transparent_46%)] text-white"
    >
      <div className="site-container">
        <div className="relative grid items-center gap-6 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] xl:py-24">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-4 rounded-lg bg-white px-4 py-3 text-[#181a1e]">
              <Image src="/images/badges/amazon.svg" alt="Amazon" width={88} height={27} className="mt-2 h-auto w-22" />
              <div className="border-l border-black/20 pl-4">
                <span className="block text-[10px] font-bold uppercase tracking-[0.14em]">Ads Partner</span>
                <span className="block text-sm font-semibold">NetuAdvertise</span>
              </div>
            </div>
            <h2 id="amazon-ads-title" className="mt-8 font-display text-[clamp(2rem,10vw,4rem)] leading-[1.02] font-bold tracking-[-0.045em] lg:text-[clamp(3rem,5.1vw,5rem)]">
              Amazon Ads
              <span className="block text-[#ffc451]">Partner Solutions</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#dedbd4] sm:text-lg">
              See which Amazon ads drive sales. Use NetuAdvertise to adjust
              bids by the hour and focus your budget on the campaigns that perform best.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link
                href="/services#amazon-advertising-services"
                className="group inline-flex min-h-13 w-full items-center justify-center gap-4 rounded-full bg-[#ffc451] px-6 text-sm font-bold text-[#141619] transition-colors hover:bg-[#ffda89] sm:w-auto"
              >
                Explore Ads Solutions
                <ArrowRight aria-hidden="true" className="size-5 motion-safe:transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={siteConfig.amazonAdsPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 text-sm font-semibold hover:text-[#ffc451] sm:w-auto"
              >
                View partner profile
                <ArrowUpRight aria-hidden="true" className="size-4 text-[#ffc451]" />
              </a>
            </div>
          </div>
          <CampaignGraphic />
        </div>

        <ul className="grid gap-y-8 border-t border-white/15 py-10 sm:grid-cols-2 sm:py-14 lg:grid-cols-4">
          {capabilities.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-4 sm:block sm:pr-6 sm:even:border-l sm:even:border-white/15 sm:even:pl-6 lg:border-l lg:border-white/15 lg:px-6 lg:first:border-0 lg:first:pl-0 lg:last:pr-0">
              <Icon aria-hidden="true" className="size-7 shrink-0 text-[#ffc451] sm:mb-5" strokeWidth={1.7} />
              <div>
                <h3 className="text-lg leading-snug font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#bcbec3]">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
