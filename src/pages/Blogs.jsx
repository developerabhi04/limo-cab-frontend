import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { blogs } from "../data/blogs";

const staggerContainer = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Blogs() {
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

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        variants={staggerContainer}
                        className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                    >
                        {blogs.map((blog) => {
                            const Icon = blog.icon;

                            return (
                                <motion.article
                                    key={blog.id}
                                    variants={fadeUp}
                                    whileHover={{ y: -8 }}
                                    transition={{ type: "spring", stiffness: 220, damping: 20 }}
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
                                                <Icon size={19} />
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
                                                        {blog.date}
                                                    </span>

                                                    <span className="flex items-center gap-1.5">
                                                        <Clock3 size={14} />
                                                        {blog.readTime}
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
                            );
                        })}
                    </motion.div>
                </div>
            </section>
        </>
    );
}