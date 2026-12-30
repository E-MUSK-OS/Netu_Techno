import { Boxes, CodeXml, RefreshCw, ShoppingBag } from "lucide-react";
import { getFeaturedProjects } from "@/config/projects";
import { CountUpNumber } from "./MotionPrimitives";

const platforms = getFeaturedProjects();
const proofFigures = [
  {
    icon: Boxes,
    value: platforms.length,
    label: "Flagship platforms",
    note: platforms.map(({ name }) => name.split("\u2014")[0].trim()).join(", "),
  },
  {
    icon: RefreshCw,
    value: 99.98,
    suffix: "%",
    decimals: 2,
    label: "API sync reliability",
    note: "Automated sync through Amazon SP-API and webhooks",
  },
  {
    icon: ShoppingBag,
    value: 100,
    suffix: "k+",
    label: "Monthly orders synced",
    note: "Orders processed across multiple warehouses",
  },
  {
    icon: CodeXml,
    value: 100,
    suffix: "%",
    label: "Source code ownership",
    note: "Full repository, database and infrastructure handover since 2026",
  },
];

export function ProofMetrics() {
  return (
    <section
      id="proof"
      aria-label="Netu Techno in numbers"
      className="scroll-mt-20 bg-[#101214] bg-[radial-gradient(ellipse_at_top,#342a18,transparent_70%)] text-white"
    >
      <dl className="site-container grid grid-cols-2 py-5 text-center sm:py-8 lg:grid-cols-4 lg:py-16">
        {proofFigures.map(({ icon: Icon, label, value, suffix, decimals, note }) => (
          <div
            key={label}
            className="flex flex-col items-center border-white/15 px-2 py-6 even:border-l max-lg:nth-[n+3]:border-t sm:px-5 lg:border-l lg:py-2 lg:first:border-l-0 xl:px-8"
          >
            <dt className="mt-3 text-balance font-display text-base leading-tight font-semibold sm:text-xl">
              {label}
            </dt>
            <dd className="order-first">
              <div aria-hidden="true" className="mb-4 flex items-center justify-center gap-3 text-[#ffc451] sm:mb-5">
                <span className="h-px w-7 bg-linear-to-r from-transparent to-current/60" />
                <Icon className="size-6 sm:size-7" strokeWidth={1.7} />
                <span className="h-px w-7 bg-linear-to-l from-transparent to-current/60" />
              </div>
              <span className="font-display text-[clamp(2rem,9vw,4rem)] leading-none font-bold tracking-[-0.05em] text-[#ffc451] tabular-nums lg:text-[clamp(3rem,4.75vw,4.5rem)]">
                <CountUpNumber target={value} suffix={suffix} decimals={decimals} />
              </span>
            </dd>
            <dd className="mt-2 max-w-64 text-balance text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {note}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
