import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    MapPin,
} from "lucide-react";

import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";

import Button from "../components/Button";
import Seo from "../components/Seo";
import NotFound from "./NotFound.jsx";

import {
    findRouteBySlug,
    popularRouteGroups,
} from "../data/popularRoutes";

const SITE_URL = "https://www.limocabservice.com";

function serializeJsonLd(value) {
    return JSON.stringify(value).replace(/</g, "\\u003c");
}

function getRelatedRoutes(currentRoute) {
    const uniqueRoutes = new Map();

    const groups = Array.isArray(popularRouteGroups)
        ? popularRouteGroups
        : [];

    for (const group of groups) {
        const routes = Array.isArray(group?.routes)
            ? group.routes
            : [];

        for (const item of routes) {
            if (
                item?.slug &&
                item.slug !== currentRoute.slug
            ) {
                uniqueRoutes.set(item.slug, item);
            }
        }
    }

    function relevanceScore(item) {
        let score = 0;

        if (
            currentRoute.pickup &&
            item.pickup === currentRoute.pickup
        ) {
            score += 2;
        }

        if (
            currentRoute.drop &&
            item.drop === currentRoute.drop
        ) {
            score += 1;
        }

        return score;
    }

    return [...uniqueRoutes.values()]
        .sort(
            (a, b) =>
                relevanceScore(b) - relevanceScore(a)
        )
        .slice(0, 5);
}

export default function RouteLandingPage() {
    const { slug } = useParams();

    const route = findRouteBySlug(slug);

    // Unknown route: display the full website directory.
    if (!route) {
        return <NotFound />;
    }

    const bookingParams = new URLSearchParams();

    if (route.pickup) {
        bookingParams.set("pickup", route.pickup);
    }

    if (route.drop) {
        bookingParams.set("drop", route.drop);
    }

    const query = bookingParams.toString();

    const bookingUrl = query
        ? `/booking?${query}`
        : "/booking";

    const pageUrl = `${SITE_URL}/${route.slug}`;

    const pageTitle =
        route.seoTitle || route.label;

    const pageDescription =
        route.seoDescription || route.intro;

    const paragraphs = Array.isArray(route.body)
        ? route.body
        : [];

    const highlights = Array.isArray(route.highlights)
        ? route.highlights
        : [];

    const relatedRoutes = getRelatedRoutes(route);

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${SITE_URL}/`,
            },
            {
                "@type": "ListItem",
                position: 2,
                name: route.label,
                item: pageUrl,
            },
        ],
    };

    return (
        <>
            <Seo
                title={pageTitle}
                description={pageDescription}
                path={`/${route.slug}`}
                image={route.heroImage || undefined}
                imageAlt={route.imageAlt || route.label}
            />

            <Helmet>
                <script type="application/ld+json">
                    {serializeJsonLd(breadcrumbSchema)}
                </script>
            </Helmet>

            <main className="bg-white">
                {/* Route introduction */}
                <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-24">
                    <div className="absolute inset-0">
                        {route.heroImage && (
                            <img
                                src={route.heroImage}
                                alt=""
                                aria-hidden="true"
                                fetchPriority="high"
                                className="h-full w-full object-cover opacity-30"
                            />
                        )}

                        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/60" />
                    </div>

                    <div className="container-page relative z-10">
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-6 text-xs font-semibold text-slate-300"
                        >
                            <ol className="flex flex-wrap items-center gap-2">
                                <li>
                                    <Link
                                        to="/"
                                        className="transition hover:text-brand-orange"
                                    >
                                        Home
                                    </Link>
                                </li>

                                <li aria-hidden="true">/</li>

                                <li
                                    aria-current="page"
                                    className="text-orange-200"
                                >
                                    {route.label}
                                </li>
                            </ol>
                        </nav>

                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
                            LimoCab route service
                        </p>

                        <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight sm:text-5xl">
                            {route.label}
                        </h1>

                        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
                            {route.intro}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button to={bookingUrl}>
                                Request a booking

                                <ArrowRight
                                    size={18}
                                    aria-hidden="true"
                                />
                            </Button>

                            <Button
                                to="/fleet"
                                variant="secondary"
                            >
                                View our fleet
                            </Button>
                        </div>

                        {(route.distance || route.duration) && (
                            <div className="mt-8">
                                <div className="flex flex-wrap gap-5 text-sm text-slate-200">
                                    {route.distance && (
                                        <span className="flex items-center gap-2">
                                            <MapPin
                                                size={17}
                                                aria-hidden="true"
                                                className="text-orange-300"
                                            />

                                            {route.distance}
                                        </span>
                                    )}

                                    {route.duration && (
                                        <span className="flex items-center gap-2">
                                            <Clock3
                                                size={17}
                                                aria-hidden="true"
                                                className="text-orange-300"
                                            />

                                            {route.duration}
                                        </span>
                                    )}
                                </div>

                                <p className="mt-3 text-xs leading-6 text-slate-400">
                                    Distance and travel time are estimates
                                    and can vary with pickup location,
                                    route, traffic, and stops.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Main route content */}
                <section className="section-space">
                    <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
                        <article className="min-w-0">
                            <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
                                Plan your {route.label} journey
                            </h2>

                            <div className="mt-5 space-y-5 text-base leading-8 text-slate-600">
                                {paragraphs.map((paragraph, index) => (
                                    <p
                                        key={`${route.slug}-paragraph-${index}`}
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>

                            {highlights.length > 0 && (
                                <section
                                    aria-labelledby="route-highlights-heading"
                                    className="mt-9"
                                >
                                    <h2
                                        id="route-highlights-heading"
                                        className="text-xl font-extrabold text-brand-navy"
                                    >
                                        Service highlights
                                    </h2>

                                    <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                                        {highlights.map(
                                            (highlight, index) => (
                                                <li
                                                    key={`${route.slug}-highlight-${index}`}
                                                    className="flex items-start gap-3 rounded-xl bg-orange-50 p-4 text-sm font-semibold leading-6 text-slate-700"
                                                >
                                                    <CheckCircle2
                                                        size={19}
                                                        aria-hidden="true"
                                                        className="mt-0.5 shrink-0 text-brand-orange"
                                                    />

                                                    <span>{highlight}</span>
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </section>
                            )}

                            <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                                <h2 className="text-xl font-extrabold text-brand-navy">
                                    What to include in your booking request
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    Share your pickup address, destination,
                                    travel date, preferred pickup time,
                                    passenger count, and luggage
                                    requirements so our team can review
                                    your request.
                                </p>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    Before confirming, ask for a fare
                                    breakdown covering vehicle charges
                                    and any applicable tolls, parking,
                                    taxes, waiting charges, or driver
                                    allowances.
                                </p>
                            </section>

                            <section className="mt-10 rounded-2xl bg-brand-navy p-6 text-white sm:p-8">
                                <h2 className="text-2xl font-extrabold">
                                    Ready to plan your trip?
                                </h2>

                                <p className="mt-3 text-sm leading-7 text-slate-300">
                                    Send your travel details to request
                                    vehicle availability and a fare
                                    estimate for this route.
                                </p>

                                <div className="mt-6 flex flex-wrap gap-3">
                                    <Button to={bookingUrl}>
                                        Request a quote

                                        <ArrowRight
                                            size={18}
                                            aria-hidden="true"
                                        />
                                    </Button>

                                    <Button
                                        to="/contact"
                                        variant="secondary"
                                    >
                                        Contact our team
                                    </Button>
                                </div>
                            </section>
                        </article>

                        {/* Related services */}
                        <aside className="min-w-0">
                            <div className="space-y-6 lg:sticky lg:top-28">
                                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                    <h2 className="text-lg font-extrabold text-brand-navy">
                                        Explore our services
                                    </h2>

                                    <ul className="mt-5 space-y-4 text-sm">
                                        <li>
                                            <Link
                                                to="/services"
                                                className="font-semibold text-slate-600 hover:text-brand-orange"
                                            >
                                                Cab services
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/fleet"
                                                className="font-semibold text-slate-600 hover:text-brand-orange"
                                            >
                                                Vehicle options
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/contact"
                                                className="font-semibold text-slate-600 hover:text-brand-orange"
                                            >
                                                Contact and booking enquiries
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                to="/sitemap"
                                                className="font-semibold text-slate-600 hover:text-brand-orange"
                                            >
                                                All routes and website pages
                                            </Link>
                                        </li>
                                    </ul>
                                </section>

                                {relatedRoutes.length > 0 && (
                                    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                                        <h2 className="text-lg font-extrabold text-brand-navy">
                                            Related routes
                                        </h2>

                                        <ul className="mt-5 space-y-4">
                                            {relatedRoutes.map((related) => (
                                                <li key={related.slug}>
                                                    <Link
                                                        to={`/${related.slug}`}
                                                        className="group flex items-center justify-between gap-3 border-b border-slate-100 pb-4 text-sm font-medium leading-6 text-slate-600 transition hover:text-brand-orange"
                                                    >
                                                        <span>
                                                            {related.label}
                                                        </span>

                                                        <ArrowRight
                                                            size={16}
                                                            aria-hidden="true"
                                                            className="shrink-0"
                                                        />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}