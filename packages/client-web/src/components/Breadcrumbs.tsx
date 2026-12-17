"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HiChevronRight, HiHome } from "react-icons/hi";

const ROUTE_LABELS: Record<string, string> = {
  about: "About Us",
  specialities: "Specialties",
  doctors: "Doctors",
  "second-opinion": "Second Opinion",
  "health-packages": "Health Packages",
  blog: "Blog",
  patients: "Patient Rights & Responsibilities",
  insurance: "Insurance & TPA",
  vaccinations: "Vaccination",
  "patient-visitor-guidelines": "Patient & Visitor Guidelines",
  "admission-guidelines": "Admission Guidelines",
  "news-media": "News & Media",
  contact: "Contact Us",
  "biomedical-waste": "Biomedical Waste",
  treatments: "Treatments",
  "thank-you": "Thank You",
  gallery: "Gallery",
  "virtual-tour": "Virtual Tour",
};

// Segments that do not have an index page of their own
const NON_LINKABLE_SEGMENTS = new Set(["treatments"]);

const UPPERCASE_TOKENS = new Set(["tpa", "icu", "ent", "ivf", "mri", "ct", "opd"]);

function formatSegment(segment: string): string {
  if (ROUTE_LABELS[segment]) {
    return ROUTE_LABELS[segment];
  }

  const decoded = decodeURIComponent(segment);
  return decoded
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (lower === "dr") return "Dr.";
      if (UPPERCASE_TOKENS.has(lower)) return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

export default function Breadcrumbs() {
  const pathname = usePathname();

  if (!pathname || pathname === "/" || pathname.toLowerCase().startsWith("/admin")) {
    return null;
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return null;
  }

  const crumbs = segments.map((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const isLast = index === segments.length - 1;
    const isLinkable = !isLast && !NON_LINKABLE_SEGMENTS.has(segment);

    return {
      label: formatSegment(segment),
      href,
      isLast,
      isLinkable,
    };
  });

  return (
    <div className="w-full bg-[#FAF8FC] border-b border-[#EEE8F6]">
      <nav
        aria-label="Breadcrumb"
        className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 md:px-12 lg:px-[120px] py-2.5 sm:py-3"
      >
        <ol className="flex items-center flex-wrap gap-x-1.5 gap-y-1 text-[12px] sm:text-[13px] leading-snug">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-gray-500 hover:text-[#663399] transition-colors font-medium"
            >
              <HiHome className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>

          {crumbs.map((crumb) => (
            <li
              key={crumb.href}
              className="inline-flex items-center gap-1.5 min-w-0"
            >
              <HiChevronRight
                className="w-3.5 h-3.5 text-gray-400 shrink-0"
                aria-hidden="true"
              />
              {crumb.isLast ? (
                <span
                  aria-current="page"
                  className="text-[#663399] font-semibold truncate max-w-[210px] sm:max-w-[360px] md:max-w-none"
                >
                  {crumb.label}
                </span>
              ) : crumb.isLinkable ? (
                <Link
                  href={crumb.href}
                  className="text-gray-500 hover:text-[#663399] transition-colors font-medium truncate max-w-[150px] sm:max-w-[240px]"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gray-500 font-medium truncate max-w-[150px] sm:max-w-[240px]">
                  {crumb.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
