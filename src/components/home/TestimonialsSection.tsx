"use client";

import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Star } from "lucide-react";

interface ReviewItem {
  id: string;
  name: string;
  role: string;
  avatar?: string;
  initials?: string;
  quote: string;
}

const reviews: ReviewItem[] = [
  {
    id: "review-1",
    name: "Rajesh Patel",
    role: "Operations Director, Regional Logistics",
    avatar: "/images/home/reviewer-1.jpg",
    quote:
      "Netu Techno replaced our manual order spreadsheets with an automated dispatch and tracking dashboard. Our team saves hours every day and errors dropped immediately.",
  },
  {
    id: "review-2",
    name: "Ankit Mehta",
    role: "Founder, Multi-Channel Retail Brand",
    avatar: "/images/home/reviewer-2.jpg",
    quote:
      "Their engineers understood our warehouse and marketplace sync challenges from day one. Everything was delivered on schedule with clean documentation.",
  },
  {
    id: "review-3",
    name: "Priya Shah",
    role: "Product Lead, B2B SaaS Platform",
    avatar: "/images/home/reviewer-3.jpg",
    quote:
      "Responsive communication, solid architecture, and zero shortcuts. Netu Techno helped us launch our customer portal smoothly and scale without performance issues.",
  },
  {
    id: "review-4",
    name: "Vikram Desai",
    role: "CTO, Enterprise Distribution Network",
    avatar: "/images/home/reviewer-4.jpg",
    quote:
      "We needed reliable API integrations across our ERP and billing systems. Their team delivered a clean, fault-tolerant pipeline with zero downtime.",
  },
  {
    id: "review-5",
    name: "Neha Kulkarni",
    role: "Co-Founder, D2C E-Commerce Brand",
    avatar: "/images/home/reviewer-5.jpg",
    quote:
      "From custom storefront performance tuning to automated inventory alerts, Netu Techno gave us the exact tools we needed to scale festive sales.",
  },
  {
    id: "review-6",
    name: "Siddharth Verma",
    role: "Head of Operations, Supply Chain Co.",
    avatar: "/images/home/reviewer-6.jpg",
    quote:
      "Clear weekly milestones, transparent pricing, and direct access to senior developers. Working with Netu Techno felt like having an in-house engineering team.",
  },
  {
    id: "review-7",
    name: "Arjun Malhotra",
    role: "Managing Director, Wholesale Trade",
    initials: "AM",
    quote:
      "Their custom billing and inventory automation cut our monthly reconciliation time by more than half. Dependable support whenever we need new features.",
  },
];

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <div className="w-[300px] sm:w-[360px] lg:w-[400px] shrink-0 mx-3">
      <div className="card-luxury rounded-2xl p-6 h-full flex flex-col justify-between card-hairline-gold">
        <div>
          <div className="flex items-center gap-1 text-[#C59B27] mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#C59B27] text-[#C59B27]" />
            ))}
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            &ldquo;{review.quote}&rdquo;
          </p>
        </div>

        <div className="pt-4 mt-5 border-t border-[#DFD9CD] flex items-center gap-3">
          {review.avatar ? (
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#E8D7A5] shrink-0 bg-[#FAF4E4]">
              <Image
                src={review.avatar}
                alt={review.name}
                fill
                className="object-cover"
                sizes="44px"
              />
            </div>
          ) : (
            <div className="w-11 h-11 rounded-full border border-[#E8D7A5] shrink-0 bg-[#181F28] text-[#E5C365] font-bold text-sm flex items-center justify-center">
              {review.initials}
            </div>
          )}
          <div className="min-w-0">
            <div className="text-sm font-bold text-[#273138] truncate">
              {review.name}
            </div>
            <div className="text-xs text-slate-500 mt-0.5 truncate">
              {review.role}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const marqueeItems = [...reviews, ...reviews];

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-[#E4DFD3] overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeading
          badge="Client Feedback"
          title="Trusted by Growing Teams"
          description="Feedback from founders and engineering leads we've built with."
          align="left"
        />
      </div>

      {/* Continuous Right-to-Left Marquee (Pauses on Card Hover) */}
      <div className="mt-10 relative w-full overflow-hidden py-2">
        <div className="animate-marquee-left items-stretch">
          {marqueeItems.map((review, index) => (
            <ReviewCard key={`${review.id}-${index}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  );
}
