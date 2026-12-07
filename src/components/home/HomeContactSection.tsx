import React from "react";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/shared/Button";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

export function HomeContactSection() {
  return (
    <section className="py-14 lg:py-20 bg-[#EFEBE1]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-luxury rounded-3xl p-6 sm:p-10 lg:p-12 card-hairline-gold">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Contact Info & CTA */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#FAF4E4] text-[#8C6D15] border border-[#E8D7A5]">
                Get in Touch
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#273138] tracking-tight">
                Have a Project in Mind? Let&apos;s Talk.
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                Share your requirements and our team will get back to you within one business day with a practical plan and timeline.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-700">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF6EC] border border-[#E8DDBF] hover:border-[#C59B27] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="font-medium truncate">{siteConfig.contact.email}</span>
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#FAF6EC] border border-[#E8DDBF] hover:border-[#C59B27] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span className="font-medium">{siteConfig.contact.phone}</span>
                </a>
              </div>

              <div className="flex items-start gap-2 text-xs text-slate-500">
                <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                <span>{siteConfig.contact.address}</span>
              </div>

              <div className="pt-2">
                <Button
                  href="/contact"
                  variant="gold"
                  size="lg"
                  rightIcon={<ArrowRight className="w-4 h-4 ml-1" />}
                >
                  Send a Message
                </Button>
              </div>
            </div>

            {/* Right: Collaboration Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#DFD9CD] shadow-md aspect-[4/3] bg-white">
                <Image
                  src="/images/home/consultation-meeting.jpg"
                  alt="Netu Techno client consultation and project planning"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
