"use client";

import React, { useState, useMemo } from "react";
import { servicesData } from "@/config/services";
import { CustomSelect, SelectOption } from "@/components/shared/CustomSelect";
import {
  Code2,
  Layers,
  Workflow,
  ShoppingCart,
  Cpu,
  Cloud,
  Globe,
  Megaphone,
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

export function ServicesJumpDropdown() {
  const [selectedSlug, setSelectedSlug] = useState<string>("");

  const serviceOptions: SelectOption[] = useMemo(() => {
    return servicesData.map((service) => {
      const Icon = iconMap[service.iconName] || Code2;
      return {
        value: service.slug,
        label: service.title,
        icon: <Icon className="w-4 h-4" />,
      };
    });
  }, []);

  const handleSelect = (slug: string) => {
    setSelectedSlug(slug);
    const target = document.getElementById(slug);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="md:hidden mt-8 max-w-md mx-auto">
      <label htmlFor="services-jump-select" className="sr-only">
        Jump to a service
      </label>
      <CustomSelect
        id="services-jump-select"
        value={selectedSlug}
        onChange={handleSelect}
        options={serviceOptions}
        placeholder="Jump to a service..."
      />
    </div>
  );
}
