import {
    ArrowRight,
    CalendarDays,
    Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { blogs } from "../data/blogs";

export default function BlogPreview() {
    const previewPosts = blogs.slice(0, 3);

    return (
        <section className="section-space relative overflow-hidden bg-brand-cream">
            <div className="pointer-events-none absolute -right-20 top-16 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
            <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

            <div className="container-page relative z-10">
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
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
                    </div>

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

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {previewPosts.map((post, index) => {
                        const Icon = post.icon;

                        return (
                            <article
                                key={post.id}
                                className="group card-elevated animate-rise overflow-hidden"
                                style={{ animationDelay: `${index * 70}ms` }}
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
                                            className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-navy/90 text-brand-gold backdrop-blur-sm">
                                            <Icon size={19} />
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
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}