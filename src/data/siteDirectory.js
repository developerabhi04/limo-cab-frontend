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
    title: "Route directory",
    path: "/sitemap",
    description: "Browse published routes and website pages.",
  },
];

function clean(value) {
  return String(value || "").trim();
}

function unique(values) {
  return [...new Set(values.map(clean).filter(Boolean))];
}

function buildKeywords(route) {
  const pickup = clean(route.pickup);
  const drop = clean(route.drop);

  const subject =
    pickup && drop
      ? `${pickup} to ${drop}`
      : clean(route.label) ||
        route.slug.replace(/-/g, " ");

  const suppliedKeywords = Array.isArray(route.keywords)
    ? route.keywords
    : [route.keywords];

  return unique([
    route.label,
    route.seoTitle,
    ...suppliedKeywords,

    `${subject} taxi`,
    `${subject} cab`,
    `${subject} taxi service`,
    `${subject} cab service`,
    `${subject} taxi booking`,
    `${subject} cab booking`,
    `${subject} taxi enquiry`,
    `${subject} cab enquiry`,
    `${subject} taxi quote`,
    `${subject} cab quote`,
    `${subject} taxi fare enquiry`,
    `${subject} cab fare enquiry`,
    `${subject} taxi availability`,
    `${subject} cab availability`,
    `${subject} travel enquiry`,
    `${subject} journey booking`,
    `${subject} car booking enquiry`,
    `${subject} vehicle booking enquiry`,
    `${subject} pickup enquiry`,
    `${subject} drop enquiry`,
    `${subject} passenger travel`,
    `${subject} trip planning`,
    `${subject} route information`,
    `${subject} Limo Cab Service`,
  ]);
}

function buildDirectory() {
  const result = new Map();

  const groups = Array.isArray(popularRouteGroups)
    ? popularRouteGroups
    : [];

  for (const group of groups) {
    const routes = Array.isArray(group?.routes)
      ? group.routes
      : [];

    for (const route of routes) {
      if (!route || typeof route.slug !== "string") {
        continue;
      }

      const slug = route.slug
        .trim()
        .replace(/^\/+|\/+$/g, "");

      if (!slug || result.has(slug)) {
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

      const keywords = buildKeywords({
        ...route,
        slug,
      });

      const cities = unique([
        route.pickup,
        route.drop,
      ]);

      result.set(slug, {
        slug,
        path: `/${slug}`,
        title,
        description,
        pickup: clean(route.pickup),
        drop: clean(route.drop),
        cities,
        keywords,

        searchText: [
          title,
          description,
          slug.replace(/-/g, " "),
          ...cities,
          ...keywords,
        ]
          .join(" ")
          .toLowerCase(),
      });
    }
  }

  return [...result.values()].sort(
    (a, b) => a.title.localeCompare(b.title, "en")
  );
}

export const directoryRoutes = buildDirectory();

export const directoryCities = unique(
  directoryRoutes.flatMap((route) => route.cities)
).sort((a, b) => a.localeCompare(b, "en"));

export const keywordCount = new Set(
  directoryRoutes.flatMap((route) =>
    route.keywords.map((keyword) => keyword.toLowerCase())
  )
).size;

export const sitemapPaths = unique([
  ...MAIN_PAGES.map((page) => page.path),
  ...directoryRoutes.map((route) => route.path),
]);