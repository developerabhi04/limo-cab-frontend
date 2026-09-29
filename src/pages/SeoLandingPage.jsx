import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    MapPin,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "../components/Button";
import Seo from "../components/Seo";
import { findSeoLandingPage } from "../data/seoLandingPages";


function buildBookingQuery(page) {
    const params = new URLSearchParams();

    if (page.pickup) {
        params.set("pickup", page.pickup);
    }

    if (page.drop) {
        params.set("drop", page.drop);
    }

    return params.toString();
}


function PageNotFound() {
    return (
        <main className="section-space">
            <div className="container-page text-center">
                <h1 className="text-3xl font-extrabold text-brand-navy">
                    Page not found
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-slate-500">
                    This service page is not available. Explore our main services or
                    start a new booking.
                </p>

                <div className="mt-7 flex justify-center gap-3">
                    <Button to="/">
                        Back to home
                    </Button>

                    <Button
                        to="/booking"
                        variant="secondary"
                    >
                        Book a cab
                    </Button>
                </div>
            </div>
        </main>
    );
}


export default function SeoLandingPage() {
    const { slug } = useParams();
    const page = findSeoLandingPage(slug);

    if (!page) {
        return <PageNotFound />;
    }

    const bookingQuery = buildBookingQuery(page);

    return (
        <>
            <Seo
                title={page.title}
                description={page.description}
                keywords={page.keywords.join(", ")}
                path={`/${page.slug}`}
            />

            <main className="bg-white">
                <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-24">
                    <div className="absolute inset-0">
                        <img
                            src={page.image}
                            alt={page.imageAlt}
                            className="h-full w-full object-cover opacity-25"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/60" />
                    </div>

                    <div className="container-page relative z-10">
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-300"
                        >
                            <Link
                                to="/"
                                className="transition hover:text-brand-orange"
                            >
                                Home
                            </Link>

                            <span>/</span>

                            <span className="text-orange-200">
                                {page.h1}
                            </span>
                        </nav>

                        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
                            LimoCab service
                        </p>

                        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight sm:text-6xl">
                            {page.h1}
                        </h1>

                        <p className="mt-6 max-w-3xl text-base leading-8 text-slate-200 sm:text-lg">
                            {page.intro}
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button
                                to={`/booking?${bookingQuery}`}
                                className="shadow-xl shadow-orange-500/20"
                            >
                                Book this service
                                <ArrowRight size={18} />
                            </Button>

                            <Button
                                to="/contact"
                                variant="secondary"
                            >
                                Contact our team
                            </Button>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-200">
                            {page.distance && (
                                <span className="flex items-center gap-2">
                                    <MapPin
                                        size={17}
                                        className="text-orange-300"
                                    />
                                    {page.distance}
                                </span>
                            )}

                            {page.duration && (
                                <span className="flex items-center gap-2">
                                    <Clock3
                                        size={17}
                                        className="text-orange-300"
                                    />
                                    {page.duration}
                                </span>
                            )}
                        </div>
                    </div>
                </section>

                <section className="section-space">
                    <div className="container-page">
                        <div className="grid gap-12 lg:grid-cols-[1.3fr_.7fr]">
                            <motion.article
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
                                    {page.h1}
                                </h2>

                                <div className="mt-6 space-y-6 text-base leading-8 text-slate-600">
                                    {page.sections.map((section) => (
                                        <section key={section.heading}>
                                            <h3 className="text-xl font-extrabold text-brand-navy">
                                                {section.heading}
                                            </h3>

                                            <div className="mt-3 space-y-4">
                                                {section.paragraphs.map((paragraph) => (
                                                    <p key={paragraph}>{paragraph}</p>
                                                ))}
                                            </div>
                                        </section>
                                    ))}
                                </div>

                                <div className="mt-10 rounded-2xl bg-brand-navy p-6 text-white sm:p-8">
                                    <h2 className="text-2xl font-extrabold">
                                        Plan your journey with LimoCab
                                    </h2>

                                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                                        Submit your travel details and our team will confirm the
                                        suitable vehicle, pickup time and estimated fare.
                                    </p>

                                    <Button
                                        to={`/booking?${bookingQuery}`}
                                        className="mt-6"
                                    >
                                        Start booking
                                        <ArrowRight size={18} />
                                    </Button>
                                </div>
                            </motion.article>

                            <aside>
                                <div className="sticky top-24 rounded-2xl border border-slate-100 bg-white p-6 shadow-soft">
                                    <h2 className="text-xl font-extrabold text-brand-navy">
                                        Why choose LimoCab?
                                    </h2>

                                    <ul className="mt-5 space-y-4">
                                        {page.benefits.map((benefit) => (
                                            <li
                                                key={benefit}
                                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <CheckCircle2
                                                    size={19}
                                                    className="mt-0.5 shrink-0 text-brand-orange"
                                                />

                                                <span>{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Button
                                        to={`/booking?${bookingQuery}`}
                                        className="mt-7 w-full"
                                    >
                                        Get a booking quote
                                    </Button>
                                </div>
                            </aside>
                        </div>
                    </div>
                </section>

                <section className="border-t border-slate-100 bg-slate-50 py-14 sm:py-20">
                    <div className="container-page">
                        <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
                            Related LimoCab services
                        </h2>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                to="/"
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-orange hover:text-brand-orange"
                            >
                                Cab service Delhi NCR
                            </Link>

                            <Link
                                to="/delhi-to-agra-taxi"
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-orange hover:text-brand-orange"
                            >
                                Delhi to Agra taxi
                            </Link>

                            <Link
                                to="/airport-taxi-delhi"
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-orange hover:text-brand-orange"
                            >
                                Delhi airport taxi
                            </Link>

                            <Link
                                to="/fleet"
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-orange hover:text-brand-orange"
                            >
                                View fleet
                            </Link>

                            <Link
                                to="/contact"
                                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-orange hover:text-brand-orange"
                            >
                                Contact LimoCab
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}