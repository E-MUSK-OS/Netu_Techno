import React from "react";
import { Button } from "@/components/shared/Button";
import { FadeIn } from "@/components/shared/Motion";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
}

export function CTASection({
  headline = "Have a Business Challenge in Mind?",
  description = "Tell us what you want to build, automate, integrate, or improve. Let's explore a practical technical solution designed around your operations.",
  primaryButtonText = "Start a Project Discussion",
  primaryButtonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#10161E] py-14 lg:py-16 text-white border-t border-[#DFD9CD]">
      <div className="relative max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn direction="up">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight max-w-2xl mx-auto">
            {headline}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              href={primaryButtonHref}
              variant="gold"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
              className="w-full sm:w-auto"
            >
              {primaryButtonText}
            </Button>

            <Button
              href="/services"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto bg-[#18202A] text-slate-200 border-slate-700 hover:bg-[#222C3A] hover:border-slate-600 hover:text-white"
            >
              Explore Our Services
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
