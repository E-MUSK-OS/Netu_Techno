import React from "react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Search, Code2, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Identify",
    description:
      "We analyze your business workflows, bottlenecks, and technical requirements to define a clear solution.",
    icon: Search,
  },
  {
    number: "02",
    title: "Implement",
    description:
      "Our engineers build and integrate your custom web platform, SaaS tool, or automation with clean, scalable code.",
    icon: Code2,
  },
  {
    number: "03",
    title: "Manage",
    description:
      "We provide ongoing cloud monitoring, updates, and technical support so your systems run smoothly as you grow.",
    icon: ShieldCheck,
  },
];

export function ProcessSection() {
  return (
    <section className="py-14 lg:py-20 bg-[#EFEBE1] border-b border-[#DFD9CD]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="How We Help"
          title="Let Us Help with Your Business IT Needs"
          description="We turn operational challenges into dependable software through a straightforward three-step approach."
        />

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="card-luxury rounded-2xl p-6 card-hairline-gold flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-[#181F28] text-[#C59B27] flex items-center justify-center border border-slate-800 group-hover:bg-[#C59B27] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xl font-extrabold font-mono text-[#D5CEBF] group-hover:text-[#C59B27] transition-colors">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#273138] mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
