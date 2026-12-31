import Image from "next/image";

export function MyntraPartnerBadge() {
  return (
    <span className="inline-flex min-h-12 items-center gap-3 rounded bg-white px-3 py-2 sm:px-4">
      <Image
        src="/images/badges/myntra.png"
        alt="Myntra"
        width={135}
        height={94}
        unoptimized
        className="h-8 w-auto"
      />
      <span className="border-l border-slate-300 pl-3 text-xs leading-snug font-semibold text-slate-700">
        <span className="block text-[10px] font-bold uppercase tracking-wide text-[#b51752]">
          Verified OMS Partner
        </span>
        NETUORDEROS
      </span>
    </span>
  );
}
