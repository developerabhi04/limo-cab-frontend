import {
    ArrowRight,
    BookOpen,
    CalendarDays,
    Clock3,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import PageHeader from "../components/PageHeader";
import { getBlogs } from "../services/blogService";


const staggerContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.1,
        },
    },
};


const fadeUp = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.55,
            ease: "easeOut",
        },
    },
};


export default function Blogs() {
    const [blogs, setBlogs] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");


    useEffect(() => {
        let ignore = false;

        async function loadBlogs() {
            setIsLoading(true);
            setLoadError("");

            try {
                const data = await getBlogs();

                if (!ignore) {
                    setBlogs(Array.isArray(data) ? data : []);
                }
            } catch (error) {
                if (!ignore) {
                    setBlogs([]);
                    setLoadError(
                        error.message ||
                        "Articles could not be loaded right now. Please try again later."
                    );
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadBlogs();

        return () => {
            ignore = true;
        };
    }, []);


    return (
        <>
            <PageHeader
                eyebrow="LimoCab travel journal"
                title="Travel tips and booking guides"
                description="Helpful information for airport transfers, corporate transport, outstation cab travel and choosing the right vehicle."
            />

            <section className="section-space relative overflow-hidden bg-slate-50">
                <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
                <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

                <div className="container-page relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto max-w-2xl text-center"
                    >
                        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                            Plan better journeys
                        </p>

                        <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                            Useful guides for every ride
                        </h2>

                        <p className="mt-4 leading-7 text-slate-500">
                            Explore practical advice for booking a cab, choosing a suitable
                            vehicle and preparing for comfortable travel.
                        </p>
                    </motion.div>

                    {loadError && (
                        <div
                            className="mx-auto mt-10 max-w-2xl rounded-2xl border border-red-200 bg-red-50 p-5 text-center"
                            role="alert"
                        >
                            <p className="font-bold text-red-700">{loadError}</p>

                            <button
                                type="button"
                                onClick={() => window.location.reload()}
                                className="mt-3 text-sm font-bold text-red-700 underline underline-offset-4"
                            >
                                Refresh page
                            </button>
                        </div>
                    )}

                    {isLoading && (
                        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div
                                    key={item}
                                    className="animate-pulse overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-soft"
                                >
                                    <div className="h-52 bg-slate-200" />

                                    <div className="space-y-4 p-6">
                                        <div className="h-3 w-24 rounded bg-slate-200" />
                                        <div className="h-6 w-4/5 rounded bg-slate-200" />
                                        <div className="h-4 w-full rounded bg-slate-200" />
                                        <div className="h-4 w-3/4 rounded bg-slate-200" />
                                        <div className="mt-5 h-4 w-full rounded bg-slate-200" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {!isLoading && !loadError && blogs.length === 0 && (
                        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                            <BookOpen size={32} className="mx-auto text-slate-400" />

                            <h2 className="mt-5 text-lg font-extrabold text-slate-800">
                                No articles available yet
                            </h2>

                            <p className="mt-2 text-sm text-slate-500">
                                New LimoCab travel guides will appear here soon.
                            </p>
                        </div>
                    )}

                    {!isLoading && !loadError && blogs.length > 0 && (
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.1 }}
                            variants={staggerContainer}
                            className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                        >
                            {blogs.map((blog) => (
                                <motion.article
                                    key={blog.id}
                                    variants={fadeUp}
                                    whileHover={{ y: -8 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 220,
                                        damping: 20,
                                    }}
                                    className="group card-elevated overflow-hidden"
                                >
                                    <Link
                                        to={`/blogs/${blog.id}`}
                                        className="block h-full"
                                        aria-label={`Read article: ${blog.title}`}
                                    >
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />

                                            <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-navy/90 text-brand-gold backdrop-blur-sm">
                                                <BookOpen size={19} />
                                            </div>
                                        </div>

                                        <div className="flex min-h-[275px] flex-col p-6">
                                            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-gold">
                                                {blog.category}
                                            </p>

                                            <h2 className="mt-3 text-xl font-extrabold leading-7 text-brand-navy transition-colors duration-200 group-hover:text-brand-gold">
                                                {blog.title}
                                            </h2>

                                            <p className="mt-3 text-sm leading-6 text-slate-500">
                                                {blog.excerpt}
                                            </p>

                                            <div className="mt-auto">
                                                <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400">
                                                    <span className="flex items-center gap-1.5">
                                                        <CalendarDays size={14} />
                                                        {blog.date || "Recent article"}
                                                    </span>

                                                    <span className="flex items-center gap-1.5">
                                                        <Clock3 size={14} />
                                                        {blog.readTime || "5 min read"}
                                                    </span>
                                                </div>

                                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-brand-navy transition-colors group-hover:text-brand-gold">
                                                    Read article

                                                    <ArrowRight
                                                        size={17}
                                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                                    />
                                                </span>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </motion.div>
                    )}
                </div>
            </section>
        </>
    );
}