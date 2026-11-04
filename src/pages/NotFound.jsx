// src/pages/NotFound.jsx

import { useMemo, useState } from "react";

import {
  Link,
  useLocation,
} from "react-router-dom";

import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Search,
  X,
} from "lucide-react";

import Seo from "../components/Seo";

import {
  MAIN_PAGES,
  directoryCities,
  directoryRoutes,
  keywordCount,
} from "../data/siteDirectory";

const PAGE_SIZE = 24;

export default function NotFound({
  isDirectoryPage = false,
}) {
  const location = useLocation();

  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const filteredRoutes = useMemo(() => {
    const words = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return directoryRoutes.filter((route) => {
      const matchesCity =
        !city || route.cities.includes(city);

      const matchesQuery = words.every((word) =>
        route.searchText.includes(word)
      );

      return matchesCity && matchesQuery;
    });
  }, [query, city]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredRoutes.length / PAGE_SIZE)
  );

  const currentPage = Math.min(
    pageNumber,
    totalPages
  );

  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const visibleRoutes = filteredRoutes.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  function updateQuery(value) {
    setQuery(value);
    setPageNumber(1);
  }

  function updateCity(value) {
    setCity(value);
    setPageNumber(1);
  }

  function clearFilters() {
    setQuery("");
    setCity("");
    setPageNumber(1);
  }

  function changePage(nextPage) {
    setPageNumber(nextPage);

    document
      .getElementById("route-directory")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  return (
    <>
      <Seo
        title="Route Directory & Website Sitemap"
        description="Browse Limo Cab Service pages and published routes. Search by city, pickup location or destination."
        path={
          isDirectoryPage
            ? "/sitemap"
            : location.pathname
        }
        noindex={!isDirectoryPage}
      />

      <main className="min-h-screen bg-slate-50">
        <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-400/10 blur-3xl"
          />

          <div className="container-page relative">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-200">
                <Compass size={16} aria-hidden="true" />
                Explore Limo Cab Service
              </p>

              <h1 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">
                Find your city.
                <br />
                Plan your next journey.
              </h1>

              <p className="mt-5 max-w-2xl leading-8 text-slate-300">
                Browse our website and published route
                directory. Search by pickup city,
                destination or travel requirement.
              </p>

              {!isDirectoryPage && (
                <p className="mt-4 text-sm leading-7 text-orange-200">
                  The requested address is unavailable.
                  Explore the available pages below.
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
                >
                  Request a booking
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>

                <a
                  href="#route-directory"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3 font-bold text-white transition hover:bg-white/10"
                >
                  Browse routes
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-300">
                <span>
                  {directoryRoutes.length} published routes
                </span>

                <span>
                  {directoryCities.length} pickup and
                  destination locations
                </span>

                <span>
                  {keywordCount} search phrases
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="container-page py-12">
          <h2 className="text-2xl font-extrabold text-brand-navy">
            Website sitemap
          </h2>

          <p className="mt-3 text-sm leading-7 text-slate-500">
            Jump directly to a main website page.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_PAGES.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-orange-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-extrabold text-brand-navy">
                    {item.title}
                  </h3>

                  <ArrowRight
                    size={18}
                    aria-hidden="true"
                    className="text-orange-500 transition group-hover:translate-x-1"
                  />
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>

        <section
          id="route-directory"
          className="container-page scroll-mt-28 pb-16"
          aria-labelledby="directory-heading"
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <h2
              id="directory-heading"
              className="text-2xl font-extrabold text-brand-navy sm:text-3xl"
            >
              Browse routes and destinations
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
              Search published routes by city or travel
              phrase. Contact our team to confirm
              availability, vehicle options and the fare.
            </p>

            <div className="mt-7 grid gap-4 lg:grid-cols-[1fr_260px]">
              <div>
                <label
                  htmlFor="directory-search"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Search routes
                </label>

                <div className="relative">
                  <Search
                    size={20}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="directory-search"
                    type="search"
                    value={query}
                    onChange={(event) =>
                      updateQuery(event.target.value)
                    }
                    placeholder="Try Delhi to Agra or Haridwar taxi..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />

                  {query && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => updateQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-500 hover:bg-slate-200"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="directory-city"
                  className="mb-2 block text-sm font-bold text-slate-700"
                >
                  Pickup or destination
                </label>

                <select
                  id="directory-city"
                  value={city}
                  onChange={(event) =>
                    updateCity(event.target.value)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none focus:border-orange-400"
                >
                  <option value="">All locations</option>

                  {directoryCities.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {directoryCities.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={city === name}
                  onClick={() =>
                    updateCity(city === name ? "" : name)
                  }
                  className={
                    city === name
                      ? "rounded-full bg-brand-navy px-3 py-2 text-xs font-bold text-white"
                      : "rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-orange-300"
                  }
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p
                role="status"
                aria-live="polite"
                className="text-sm text-slate-500"
              >
                {filteredRoutes.length
                  ? `Showing ${startIndex + 1}–${Math.min(
                      startIndex + PAGE_SIZE,
                      filteredRoutes.length
                    )} of ${filteredRoutes.length} routes`
                  : "No routes match your search."}
              </p>

              {(query || city) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-bold text-orange-600"
                >
                  Clear filters
                </button>
              )}
            </div>

            {visibleRoutes.length > 0 ? (
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {visibleRoutes.map((route) => (
                  <article
                    key={route.path}
                    className="flex flex-col rounded-2xl border border-slate-200 p-5 transition hover:border-orange-300 hover:shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="rounded-xl bg-orange-50 p-2 text-orange-600">
                        <MapPin
                          size={20}
                          aria-hidden="true"
                        />
                      </span>

                      <h3 className="font-extrabold leading-6 text-brand-navy">
                        <Link
                          to={route.path}
                          className="hover:text-orange-600"
                        >
                          {route.title}
                        </Link>
                      </h3>
                    </div>

                    <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-500">
                      {route.description}
                    </p>

                    {route.pickup && route.drop && (
                      <p className="mt-4 text-xs font-bold text-slate-600">
                        {route.pickup}
                        <span className="mx-2 text-orange-500">
                          →
                        </span>
                        {route.drop}
                      </p>
                    )}

                    <Link
                      to={route.path}
                      className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-orange-600"
                    >
                      View route
                      <ArrowRight
                        size={16}
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl bg-slate-50 p-8 text-center">
                <h3 className="text-lg font-extrabold text-brand-navy">
                  Tell us where you want to travel
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Try another search or send your journey
                  details to our team.
                </p>

                <Link
                  to="/booking"
                  className="mt-5 inline-flex rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-white"
                >
                  Enquire about a journey
                </Link>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Route directory pagination"
                className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-6"
              >
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    changePage(currentPage - 1)
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft
                    size={17}
                    aria-hidden="true"
                  />
                  Previous
                </button>

                <span className="text-sm text-slate-500">
                  {currentPage} / {totalPages}
                </span>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    changePage(currentPage + 1)
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight
                    size={17}
                    aria-hidden="true"
                  />
                </button>
              </nav>
            )}

            <details className="mt-8 border-t border-slate-100 pt-6">
              <summary className="cursor-pointer font-bold text-brand-navy">
                Complete published route index
              </summary>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                All published route links, without search
                filters or pagination.
              </p>

              <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {directoryRoutes.map((route) => (
                  <li key={route.path}>
                    <Link
                      to={route.path}
                      className="text-sm leading-6 text-slate-600 hover:text-orange-600"
                    >
                      {route.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </section>
      </main>
    </>
  );
}