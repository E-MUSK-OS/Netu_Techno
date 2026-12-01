import React from "react";
import { HomeContactSection } from "@/components/home/HomeContactSection";

interface CTASectionProps {
  headline?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
}

export function CTASection(_props: CTASectionProps) {
  return <HomeContactSection />;
}
