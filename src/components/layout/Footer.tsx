"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { servicesData } from "@/config/services";
import { NetuLogo } from "@/components/shared/NetuLogo";
import { MyntraPartnerBadge } from "@/components/shared/MyntraPartnerBadge";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number>(2026);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-[#141619] text-[#FAF8F4] border-t border-[#2A2E34]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#2A2E34]">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center hover:opacity-85 transition-opacity"
              aria-label="Netu Techno — Home"
            >
              <NetuLogo variant="horizontal-dark" height={34} priority={false} />
            </Link>

            <p className="text-sm text-[#B8B3A6] leading-relaxed max-w-sm">
              Custom software engineering, SaaS platforms, and operational automation, built in Surat, Gujarat for teams worldwide.
            </p>

            <div className="pt-1 text-xs font-mono text-[#8C877B]">
              {siteConfig.contact.address}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-[#B8B3A6]">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Capabilities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-[#B8B3A6]">
              {servicesData.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="hover:text-[#FAF8F4] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-[11px] font-mono font-semibold uppercase tracking-[0.18em] text-[#C59B27]">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-[#B8B3A6]">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[#FAF8F4] transition-colors font-medium"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, "")}`}
                  className="hover:text-[#FAF8F4] transition-colors font-mono text-xs"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C59B27] hover:text-[#FAF8F4] transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <nav
          aria-label="Reviews and affiliations"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 py-7 border-b border-[#2A2E34] lg:justify-between [&_a]:flex [&_a]:min-h-12 [&_a]:items-center [&_a]:rounded [&_a]:transition-opacity [&_a:hover]:opacity-80 [&_a:focus-visible]:outline-offset-4"
        >
          <a href="https://clutch.co/profile/netutechno" target="_blank" rel="noopener noreferrer">
            <Image src="/images/badges/clutch-image.svg" alt="Netu Techno on Clutch" width={112} height={30} />
          </a>
          <a
            href="https://www.google.com/search?q=Netu+Techno&stick=H4sIAAAAAAAA_-NgU1I1qLAwSEw2SklNtbA0MU-0MLO0MqhINDIySrMwNjcyskg1s0xMXsTK7ZdaUqoQkpqckZcPAGsp3vA3AAAA&hl=en-GB#lrd=0x80ac2dee8947a869:0xa222f837228e69ac,1,,,"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/images/badges/google-reviews.svg" alt="Read Netu Techno reviews on Google" width={104} height={43} />
          </a>
          <a href="https://www.makeinindia.com/" target="_blank" rel="noopener noreferrer">
            <Image src="/images/badges/make-in-india.svg" alt="Make in India" width={102} height={45} />
          </a>
          <a
            href={siteConfig.amazonAdsPartnerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white px-2 sm:px-4 gap-2 sm:gap-3"
          >
            <Image src="/images/badges/amazon.svg" alt="Amazon" width={80} height={24} className="w-14 sm:w-20 h-auto mt-1" />
            <span className="border-l border-slate-300 pl-2 sm:pl-3 text-[9px] sm:text-xs leading-snug font-semibold text-slate-700">
              <span className="block uppercase text-[#006BA6]">Ads Partner</span>
              NetuAdvertise
            </span>
          </a>
          <Link href="/projects/orderos">
            <MyntraPartnerBadge />
          </Link>
        </nav>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C877B]">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>
              © {currentYear} {siteConfig.name}. All rights reserved.
            </span>
            <Link
              href="/privacy-policy"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={siteConfig.contact.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={siteConfig.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              Instagram
            </a>
            <a
              href={siteConfig.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FAF8F4] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
