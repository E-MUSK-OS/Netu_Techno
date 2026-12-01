"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/shared/Button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-[#EFEBE1] via-[#F4F1E8] to-[#EFEBE1] py-12 sm:py-16 lg:py-20 border-b border-[#DFD9CD]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
              IT & Software Development Company
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#273138] tracking-tight leading-[1.15]">
              Build Scalable Software & Web Platforms with{" "}
              <span className="text-gold-gradient">Netu Techno</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              We design and build custom web applications, SaaS platforms, e-commerce systems, and workflow automation that help businesses run faster and grow online.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Button
                href="/contact"
                variant="gold"
                size="lg"
                rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
                className="w-full sm:w-auto"
              >
                Get a Free Quote
              </Button>
              <Button
                href="/services"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Our Services
              </Button>
            </div>
          </div>

          {/* Right Column: Team Photo */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#DFD9CD] shadow-lg bg-white aspect-[16/10]">
              <Image
                src="/images/home/about-team.png"
                alt="Netu Techno software engineering and consulting team collaborating"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
