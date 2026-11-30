import React from "react";
import Link from "next/link";
import { servicesData, ServiceItem } from "@/config/services";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { FadeInStagger, FadeInStaggerItem } from "@/components/shared/Motion";
import {
  Code2,
  Layers,
  Workflow,
  ShoppingCart,
  Cpu,
  Cloud,
  Globe,
  Megaphone,
  ArrowRight,
} from "lucide-react";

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

export function ServicesSection() {
  const homeServices = servicesData.filter(
    (service) =>
      service.id !== "custom-wordpress" &&
      service.slug !== "custom-wordpress-development" &&
      service.id !== "ecommerce-tech" &&
      service.slug !== "ecommerce-technology"
  );

  return (
    <section className="py-14 lg:py-20 bg-[#EFEBE1] border-b border-[#DFD9CD]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="What We Build"
          title="IT Services & Software Solutions"
          description="Custom software engineering, SaaS platforms, and automation tailored to your operations."
        />

        <FadeInStagger className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {homeServices.map((service: ServiceItem) => {
            const Icon = iconMap[service.iconName] || Code2;

            return (
              <FadeInStaggerItem key={service.id}>
                <div className="card-luxury rounded-2xl p-6 flex flex-col justify-between group relative overflow-hidden card-hairline-gold h-full">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#181F28] border border-slate-800 flex items-center justify-center text-[#C59B27] shadow-sm mb-4 group-hover:bg-[#C59B27] group-hover:text-white transition-all duration-300">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg font-bold text-[#273138] mb-2 tracking-tight group-hover:text-[#9E7A18] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-5 font-normal line-clamp-3">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#DFD9CD]/80">
                    <Link
                      href={`/services#${service.slug}`}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#273138] hover:text-[#9E7A18] transition-colors group/btn"
                    >
                      <span>Explore Service</span>
                      <ArrowRight className="w-4 h-4 text-[#C59B27] group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </FadeInStaggerItem>
            );
          })}
        </FadeInStagger>
      </div>
    </section>
  );
}
