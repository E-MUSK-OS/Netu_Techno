import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Home, Layers } from "lucide-react";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 sm:px-6 lg:px-10 py-24">
      <div className="max-w-xl mx-auto text-center">
        <span className="eyebrow-label mb-5">
          HTTP 404 Error
        </span>
        <h1 className="heading-hero mb-4">
          Page Not Found
        </h1>
        <p className="lead-copy mb-8 max-w-md mx-auto">
          The requested system route does not exist or has been relocated. Return to our homepage or explore our core software capabilities.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto btn-primary"
          >
            <Home className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto btn-secondary"
          >
            <Layers className="w-4 h-4" />
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
}

