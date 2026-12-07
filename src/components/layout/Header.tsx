"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { NetuLogo } from "@/components/shared/NetuLogo";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={cn(
          "w-full transition-all duration-300 backdrop-blur-md border-b",
          scrolled
            ? "bg-[#FAF8F4]/95 border-[#E4DFD3] shadow-[0_1px_12px_rgba(20,22,25,0.04)]"
            : "bg-[#FAF8F4]/85 border-[#E4DFD3]/70"
        )}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 sm:h-18">
            <Link
              href="/"
              className="flex items-center rounded-lg p-1 transition-opacity hover:opacity-85"
              aria-label="Netu Techno — Home"
            >
              <NetuLogo variant="horizontal" height={34} priority />
            </Link>

            <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-1">
              {siteConfig.navigation.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "px-3.5 py-1.5 text-sm transition-colors duration-200 relative whitespace-nowrap",
                      isActive
                        ? "text-[#141619] font-semibold"
                        : "text-[#4A5058] hover:text-[#141619]"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.title}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[1.5px] bg-[#C59B27]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#141619] hover:bg-[#C59B27] text-white text-xs font-semibold tracking-wide transition-colors duration-200"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#141619] hover:bg-[#F3EFE6] transition-colors"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-[#141619]/30 backdrop-blur-xs z-50 lg:hidden transition-opacity duration-300",
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Right-Side Slide-Out Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 w-[85vw] max-w-sm bg-[#FAF8F4] border-l border-[#E4DFD3] p-6 z-[60] shadow-2xl lg:hidden flex flex-col justify-between overflow-y-auto overscroll-contain transition-transform duration-300 ease-out",
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
        id="mobile-navigation"
        aria-hidden={!mobileMenuOpen}
      >
        <div>
          <div className="mb-6 pb-4 border-b border-[#E4DFD3] flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#9A7611] font-semibold">
              Navigation
            </span>
            <button
              type="button"
              onClick={closeMobileMenu}
              className="p-1.5 rounded-lg text-[#4A5058] hover:bg-[#F3EFE6] hover:text-[#141619] transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#E4DFD3]/70">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "py-3.5 text-base flex items-center justify-between transition-colors",
                    isActive ? "text-[#9A7611] font-semibold" : "text-[#141619] hover:text-[#9A7611]"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C59B27]" />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-[#E4DFD3] space-y-4">
          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#141619] hover:bg-[#C59B27] text-white text-sm font-semibold transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <p className="text-center text-xs text-[#7D838B]">
            <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-[#9A7611]">
              {siteConfig.contact.email}
            </a>
          </p>
        </div>
      </div>
    </header>
  );
}
