import { ArrowRight, CheckCircle2, Clock3, MapPin } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "../components/Button";
import Seo from "../components/Seo";

import {
    findRouteBySlug,
    popularRouteGroups,
} from "../data/popularRoutes";


export default function RouteLandingPage() {
    const { slug } = useParams();
    const route = findRouteBySlug(slug);

    if (!route) {
        return (
            <main className="section-space container-page">
                <h1 className="text-3xl font-extrabold text-brand-navy">
                    Route not found
                </h1>

                <p className="mt-4 text-slate-500">
                    The route you are looking for is not available. View all our
                    routes below.
                </p>

                <Button to="/" className="mt-6">
                    Back to home
                </Button>
            </main>
        );
    }

    const bookingParams = new URLSearchParams();

    if (route.pickup) {
        bookingParams.set("pickup", route.pickup);
    }

    if (route.drop) {
        bookingParams.set("drop", route.drop);
    }

    const relatedRoutes = popularRouteGroups
        .flatMap((group) => group.routes)
        .filter((item) => item.slug !== route.slug)
        .slice(0, 5);

    return (
        <>
            <Seo
                title={`${route.label} | LimoCab Service`}
                description={route.intro}
                keywords={`${route.label}, ${route.pickup} taxi, ${route.drop} taxi, cab service`}
                path={`/${route.slug}`}
            />

            <main className="bg-white">
                <section className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-28">
                    <div className="absolute inset-0">
                        <img
                            src={route.heroImage}
                            alt={route.label}
                            className="h-full w-full object-cover opacity-30"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/60" />
                    </div>

                    <div className="container-page relative z-10">
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-6 flex items-center gap-2 text-xs font-semibold text-slate-300"
                        >
                            <Link to="/" className="hover:text-brand-orange">
                                Home
                            </Link>

                            <span>/</span>

                            <span className="text-orange-200">{route.label}</span>
                        </nav>

                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
                            LimoCab route service
                        </p>

                        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">
                            {route.label}
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                            {route.intro}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button
                                to={`/booking?${bookingParams.toString()}`}
                                className="shadow-xl shadow-orange-500/30"
                            >
                                Book this route
                                <ArrowRight size={18} />
                            </Button>

                            <Button to="/fleet" variant="secondary">
                                View our fleet
                            </Button>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-200">
                            {route.distance && (
                                <span className="flex items-center gap-2">
                                    <MapPin size={17} className="text-orange-300" />
                                    {route.distance}
                                </span>
                            )}

                            {route.duration && (
                                <span className="flex items-center gap-2">
                                    <Clock3 size={17} className="text-orange-300" />
                                    {route.duration}
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                <section className="section-space">
                    <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_1fr]">
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 20,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            viewport={{
                                once: true,
                                amount: 0.2,
                            }}
                            transition={{
                                duration: 0.5,
                            }}
                        >
                            <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
                                About this route
                            </h2>

                            <div className="mt-5 space-y-5 text-base leading-8 text-slate-600">
                                {route.body.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>

                            <div className="mt-9 grid gap-4 sm:grid-cols-2">
                                {route.highlights.map((highlight) => (
                                    <div
                                        key={highlight}
                                        className="flex items-center gap-3 rounded-xl bg-orange-50 p-4 text-sm font-semibold text-slate-700"
                                    >
                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 text-brand-orange"
                                        />

                                        {highlight}
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 rounded-2xl bg-brand-navy p-6 text-white sm:p-8">
                                <h3 className="text-xl font-extrabold">
                                    Ready to book {route.label.toLowerCase()}?
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-slate-300">
                                    Share your travel details and our team will confirm the
                                    vehicle, driver and fare for your journey.
                                </p>

                                <Button
                                    to={`/booking?${bookingParams.toString()}`}
                                    className="mt-5 shadow-lg shadow-orange-500/20"
                                >
                                    Book now
                                    <ArrowRight size={18} />
                                </Button>
                            </div>
                        </motion.div>

                        <aside>
                            <div className="rounded-2xl border border-slate-100 p-6 shadow-soft">
                                <h3 className="text-lg font-extrabold text-brand-navy">
                                    Other popular routes
                                </h3>

                                <div className="mt-5 space-y-3">
                                    {relatedRoutes.map((related) => (
                                        <Link
                                            key={related.slug}
                                            to={`/${related.slug}`}
                                            className="group flex items-center justify-between gap-2 border-b border-slate-100 pb-3 text-sm font-medium text-slate-500 transition hover:text-brand-orange"
                                        >
                                            <span>{related.label}</span>

                                            <ArrowRight
                                                size={15}
                                                className="shrink-0 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                                            />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
            </main>
        </>
    );
}