import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MyntraPartnerBadge } from "@/components/shared/MyntraPartnerBadge";

export function MyntraOmsPartner() {
  return (
    <section
      aria-labelledby="myntra-oms-title"
      className="border-t border-white/15 bg-[#121416] bg-[radial-gradient(ellipse_at_85%_100%,#482034,transparent_65%)] text-white"
    >
      <div className="site-container flex flex-col items-start gap-6 py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-16">
        <Link href="/projects/orderos" className="shrink-0 rounded hover:opacity-90">
          <MyntraPartnerBadge />
        </Link>
        <div className="max-w-lg">
          <h2 id="myntra-oms-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Myntra order management
          </h2>
          <p className="mt-3 leading-relaxed text-[#dedbd4]">
            Use NETUORDEROS to import Myntra orders, sync inventory across
            warehouses and confirm shipments in one place.
          </p>
        </div>
        <Link
          href="/projects/orderos"
          className="group inline-flex min-h-13 w-full shrink-0 items-center justify-center gap-4 rounded-full bg-[#ff92b7] px-6 text-sm font-bold text-[#141619] transition-colors hover:bg-[#ffb4ce] sm:w-auto"
        >
          Explore NETUORDEROS
          <ArrowRight aria-hidden="true" className="size-5 motion-safe:transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
