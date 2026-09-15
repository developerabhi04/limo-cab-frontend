import {
    ArrowRight,
    BookOpen,
    CalendarDays,
    Clock3,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import { getBlogs } from "../services/blogService";


const staggerContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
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
            duration: 0.6,
            ease: "easeOut",
        },
    },
};


export default function BlogPreview() {
    const [posts, setPosts] = useState([]);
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
                    setPosts(Array.isArray(data) ? data.slice(0, 3) : []);
                }
            } catch (error) {
                if (!ignore) {
                    setPosts([]);
                    setLoadError(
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
        <section className="section-space relative overflow-hidden bg-brand-cream">
            <div className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
            <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

            <div className="container-page relative z-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                            Travel journal
                        </p>

                        <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                            Helpful travel tips from LimoCab
                        </h2>

                        <p className="mt-4 leading-7 text-slate-500">
                            Practical guides to help you plan airport pickups, outstation
                            journeys, corporate travel and comfortable rides across Delhi NCR.
                        </p>
                    </motion.div>

                    <Link
                        to="/blogs"
                        className="group inline-flex w-fit items-center gap-2 text-sm font-extrabold text-brand-navy transition hover:text-brand-gold"
                    >
                        View all articles

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {loadError && (
                    <div
                        className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700"
                        role="alert"
                    >
                        {loadError}
                    </div>
                )}

                {isLoading && (
                    <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {[1, 2, 3].map((item) => (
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
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!isLoading && !loadError && posts.length === 0 && (
                    <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                        <BookOpen
                            size={30}
                            className="mx-auto text-slate-400"
                        />

                        <p className="mt-4 font-bold text-slate-700">
                            No articles available yet
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            New LimoCab travel guides will appear here soon.
                        </p>
                    </div>
                )}

                {!isLoading && !loadError && posts.length > 0 && (
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.15 }}
                        variants={staggerContainer}
                        className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {posts.map((post) => (
                            <motion.article
                                key={post.id}
                                variants={fadeUp}
                                whileHover={{ y: -8, rotate: -0.5 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 220,
                                    damping: 20,
                                }}
                                className="group card-elevated overflow-hidden"
                            >
                                <Link
                                    to={`/blogs/${post.id}`}
                                    className="block h-full"
                                    aria-label={`Read article: ${post.title}`}
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={post.image}
                                            alt={post.title}
                                            className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />

                                        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-navy/90 text-brand-gold backdrop-blur-sm">
                                            <BookOpen size={19} />
                                        </div>
                                    </div>

                                    <div className="flex min-h-[275px] flex-col p-6">
                                        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-gold">
                                            {post.category}
                                        </p>

                                        <h3 className="mt-3 text-xl font-extrabold leading-7 text-brand-navy transition-colors group-hover:text-brand-gold">
                                            {post.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-6 text-slate-500">
                                            {post.excerpt}
                                        </p>

                                        <div className="mt-auto">
                                            <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400">
                                                <span className="flex items-center gap-1.5">
                                                    <CalendarDays size={14} />
                                                    {post.date}
                                                </span>

                                                <span className="flex items-center gap-1.5">
                                                    <Clock3 size={14} />
                                                    {post.readTime}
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
    );
}