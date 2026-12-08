import React from "react";
import Image from "next/image";
import { Button } from "@/components/shared/Button";
import { ArrowRight } from "lucide-react";

export function AboutOverviewSection() {
  return (
    <section className="py-14 lg:py-20 bg-white/60 border-b border-[#DFD9CD]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Office Team Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#DFD9CD] shadow-md aspect-[4/3] bg-white">
              <Image
                src="/images/home/who-we-are.jpg"
                alt="Netu Techno engineers working together in office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          {/* Right: Who We Are */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
              Who We Are
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#273138] tracking-tight leading-snug">
              Your Practical Technology Partner in Surat & Beyond
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Netu Techno is a full-service IT and custom software development company based in Surat, Gujarat. We partner with growing businesses and enterprises to replace manual work with reliable web platforms, mobile-ready apps, API integrations, and cloud software.
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Every project is built with clean code, clear milestones, and 100% source code ownership, focused on real business results rather than unnecessary complexity.
            </p>

            <div className="pt-2">
              <Button
                href="/about"
                variant="gold"
                size="md"
                rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
              >
                About Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
