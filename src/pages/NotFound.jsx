import { useMemo, useState } from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  ArrowRight,
  CarFront,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  MapPin,
  Search,
  X,
} from "lucide-react";

import Button from "../components/Button";
import Seo from "../components/Seo";

import {
  seoLandingPages,
} from "../data/seoLandingPages";

const PAGE_SIZE = 18;

const MAIN_PAGES = [
  {
    title: "Homepage",
    description: "Explore Limo Cab Service.",
    path: "/",
    icon: Home,
  },
  {
    title: "Explore our fleet",
    description: "Find a vehicle for your journey.",
    path: "/fleet",
    icon: CarFront,
  },
  {
    title: "Book a cab",
    description: "Submit your pickup and travel details.",
    path: "/booking",
    icon: MapPin,
  },
  {
    title: "Contact our team",
    description: "Get help with your travel enquiry.",
    path: "/contact",
    icon: Compass,
  },
];

function getServicePages() {
  const pages = Array.isArray(seoLandingPages)
    ? seoLandingPages
    : [];

  const seen = new Set();

  return pages
    .filter((page) => {
      if (!page || typeof page.slug !== "string") {
        return false;
      }

      const slug = page.slug
        .trim()
        .replace(/^\/+|\/+$/g, "");

      if (!slug || seen.has(slug)) {
        return false;
      }

      seen.add(slug);
      return true;
    })
    .map((page) => {
      const slug = page.slug
        .trim()
        .replace(/^\/+|\/+$/g, "");

      const keywords = Array.isArray(page.keywords)
        ? page.keywords.join(" ")
        : String(page.keywords || "");

      return {
        slug,
        path: `/${slug}`,
        title: page.h1 || page.title || slug,
        description:
          page.description ||
          page.intro ||
          "Explore this Limo Cab service and enquire about your journey.",
        pickup: page.pickup || "",
        drop: page.drop || "",
        searchText: [
          page.h1,
          page.title,
          page.description,
          page.pickup,
          page.drop,
          slug.replace(/-/g, " "),
          keywords,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
      };
    })
    .sort((a, b) =>
      a.title.localeCompare(b.title, "en")
    );
}

export default function NotFound() {
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const services = useMemo(
    () => getServicePages(),
    []
  );

  const filteredServices = useMemo(() => {
    const words = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (!words.length) {
      return services;
    }

    return services.filter((service) =>
      words.every((word) =>
        service.searchText.includes(word)
      )
    );
  }, [query, services]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredServices.length / PAGE_SIZE)
  );

  const currentPage = Math.min(
    pageNumber,
    totalPages
  );

  const startIndex =
    (currentPage - 1) * PAGE_SIZE;

  const visibleServices = filteredServices.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  function updateQuery(value) {
    setQuery(value);
    setPageNumber(1);
  }

  return (
    <>
      <Seo
        title="Page not found | Limo Cab Service"
        description="Find your way back to Limo Cab Service. Browse our fleet, booking page and available service destinations."
        path={location.pathname}
        noindex
      />

      <main className="min-h-screen bg-slate-50">
        <section className="relative overflow-hidden bg-brand-navy px-4 py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-amber-400/10 blur-3xl"
          />

          <div className="container-page relative">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-200">
                <Compass
                  size={15}
                  aria-hidden="true"
                />
                Let us get you back on route
              </span>

              <p
                aria-hidden="true"
                className="mt-6 text-8xl font-extrabold tracking-tight text-white/15 sm:text-9xl"
              >
                404
              </p>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
                This page took a wrong turn.
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300">
                The address may have changed or the page
                may no longer exist. Find a service below
                or start a new booking.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button to="/">
                  Back to homepage
                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                  />
                </Button>

                <Button
                  to="/booking"
                  variant="secondary"
                >
                  Book a cab
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="main-pages-heading"
          className="container-page py-10 sm:py-14"
        >
          <div className="mb-6">
            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
              Website directory
            </p>

            <h2
              id="main-pages-heading"
              className="mt-2 text-2xl font-extrabold text-brand-navy"
            >
              Where would you like to go?
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MAIN_PAGES.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Icon
                      size={22}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-4 flex items-center justify-between gap-3 font-extrabold text-brand-navy">
                    {item.title}

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-orange-600"
                    />
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="service-directory-heading"
          className="container-page pb-16 sm:pb-20"
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-orange-600">
                  Routes and services
                </p>

                <h2
                  id="service-directory-heading"
                  className="mt-2 text-2xl font-extrabold text-brand-navy sm:text-3xl"
                >
                  Find your next journey
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                  Search our published service directory
                  by city, pickup, destination or service
                  name. Contact our team to confirm route
                  availability and fare.
                </p>
              </div>

              <span className="w-fit shrink-0 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600">
                {services.length} service pages
              </span>
            </div>

            <div className="mt-7">
              <label
                htmlFor="service-search"
                className="mb-2 block text-sm font-bold text-slate-700"
              >
                Search routes and services
              </label>

              <div className="relative">
                <Search
                  size={20}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(event) =>
                    updateQuery(event.target.value)
                  }
                  placeholder="Try Delhi, Agra, airport or outstation..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-14 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => updateQuery("")}
                    aria-label="Clear service search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 transition hover:bg-slate-200"
                  >
                    <X
                      size={17}
                      aria-hidden="true"
                    />
                  </button>
                )}
              </div>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="mt-4 text-sm text-slate-500"
            >
              {filteredServices.length === 0
                ? "No matching service pages."
                : `Showing ${startIndex + 1}–${Math.min(
                  startIndex + PAGE_SIZE,
                  filteredServices.length
                )} of ${filteredServices.length} service pages`}
            </p>

            {visibleServices.length > 0 ? (
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleServices.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 p-5 transition hover:border-orange-300 hover:bg-orange-50/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
                  >
                    <div className="flex items-start gap-3">
                      <span className="rounded-lg bg-orange-50 p-2 text-orange-600">
                        <MapPin
                          size={18}
                          aria-hidden="true"
                        />
                      </span>

                      <h3 className="font-extrabold leading-6 text-brand-navy">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-500">
                      {service.description}
                    </p>

                    {service.pickup && service.drop && (
                      <p className="mt-4 text-xs font-semibold leading-6 text-slate-600">
                        {service.pickup}
                        <span
                          aria-hidden="true"
                          className="mx-2 text-orange-500"
                        >
                          →
                        </span>
                        {service.drop}
                      </p>
                    )}

                    <span className="mt-auto flex items-center gap-2 pt-5 text-sm font-bold text-orange-600">
                      Explore service
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                        className="transition group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
                <Search
                  size={30}
                  aria-hidden="true"
                  className="mx-auto text-slate-400"
                />

                <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
                  Cannot find your route?
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                  Try another city or service name.
                  You can also submit your journey
                  details for our team to review.
                </p>

                <Button
                  to="/booking"
                  className="mt-6"
                >
                  Enquire about a journey
                </Button>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Service directory pagination"
                className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setPageNumber(currentPage - 1)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft
                    size={17}
                    aria-hidden="true"
                  />
                  Previous
                </button>

                <span className="text-sm font-semibold text-slate-500">
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setPageNumber(currentPage + 1)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight
                    size={17}
                    aria-hidden="true"
                  />
                </button>
              </nav>
            )}
          </div>
        </section>
      </main>
    </>
  );
}