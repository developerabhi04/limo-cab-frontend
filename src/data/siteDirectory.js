// src/data/siteDirectory.js

import { popularRouteGroups } from "./popularRoutes.js";

export const SITE_URL = "https://limocabservice.com";

export const MAIN_PAGES = [
  {
    title: "Homepage",
    path: "/",
    description: "Explore Limo Cab Service.",
  },
  {
    title: "About us",
    path: "/about",
    description: "Learn more about our cab service.",
  },
  {
    title: "Our services",
    path: "/services",
    description: "Explore cab and travel services.",
  },
  {
    title: "Our fleet",
    path: "/fleet",
    description: "Explore vehicle options for your journey.",
  },
  {
    title: "Book a cab",
    path: "/booking",
    description: "Send your travel details and request a quotation.",
  },
  {
    title: "Travel blogs",
    path: "/blogs",
    description: "Browse travel articles and guides.",
  },
  {
    title: "Gallery",
    path: "/gallery",
    description: "Explore our gallery.",
  },
  {
    title: "Contact us",
    path: "/contact",
    description: "Contact our team about your travel requirements.",
  },
  {
    title: "Privacy policy",
    path: "/privacy-policy",
    description: "How we handle your information.",
  }
];

// Kept in sync with src/data/services.js. Hardcoded so the Node sitemap
// script does not need to import React/lucide code.
export const SERVICE_IDS = [
  "airport-railway-pickup",
  "corporate-taxi-service",
  "outstation-cab-rental",
  "events-weddings",
  "monthly-car-rental",
  "luxury-car-rental",
];

export const BLOG_PATHS = ["/blogs/travel-around-gurugram-without-car"];

function clean(value) {
  return String(value || "").trim();
}

function unique(values) {
  return [...new Set(values.map(clean).filter(Boolean))];
}

function buildDirectory() {
  const result = new Map();

  const groups = Array.isArray(popularRouteGroups)
    ? popularRouteGroups
    : [];

  for (const group of groups) {
    const routes = Array.isArray(group?.routes) ? group.routes : [];

    for (const route of routes) {
      if (!route || typeof route.slug !== "string") {
        continue;
      }

      const slug = route.slug.trim().replace(/^\/+|\/+$/g, "");

      // gurgaon-taxi is merged into gurgaon-taxi-service (301 redirect)
      if (!slug || slug === "gurgaon-taxi" || result.has(slug)) {
        continue;
      }

      const title =
        clean(route.label) ||
        clean(route.seoTitle) ||
        slug.replace(/-/g, " ");

      const description =
        clean(route.seoDescription) ||
        clean(route.intro) ||
        "Share your journey details to enquire about availability and fare.";

      result.set(slug, {
        slug,
        path: `/${slug}`,
        title,
        description,
        pickup: clean(route.pickup),
        drop: clean(route.drop),
        cities: unique([route.pickup, route.drop]),
      });
    }
  }

  return [...result.values()].sort((a, b) =>
    a.title.localeCompare(b.title, "en")
  );
}

export const directoryRoutes = buildDirectory();

export const directoryCities = unique(
  directoryRoutes.flatMap((route) => route.cities)
).sort((a, b) => a.localeCompare(b, "en"));

// Only real, rendering URLs go in the sitemap (about 44).
export const sitemapPaths = unique([
  ...MAIN_PAGES.map((page) => page.path),
  ...SERVICE_IDS.map((id) => `/services/${id}`),
  ...BLOG_PATHS,
  ...directoryRoutes.map((route) => route.path),
]);