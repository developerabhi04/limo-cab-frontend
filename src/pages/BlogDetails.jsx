import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    Clock3,
    ShieldCheck,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import Button from "../components/Button";
import Seo from "../components/Seo";
import { getBlogById } from "../services/blogService";


export default function BlogDetails() {
    const { blogId } = useParams();

    const [blog, setBlog] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");


    useEffect(() => {
        let ignore = false;

        async function loadBlog() {
            setIsLoading(true);
            setLoadError("");

            try {
                const data = await getBlogById(blogId);

                if (!ignore) {
                    setBlog(data);
                }
            } catch (error) {
                if (!ignore) {
                    setBlog(null);
                    setLoadError(
                        error.message ||
                        "The article you requested does not exist or may have moved."
                    );
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        if (!blogId) {
            setBlog(null);
            setLoadError("The article you requested does not exist or may have moved.");
            setIsLoading(false);
            return;
        }

        loadBlog();

        return () => {
            ignore = true;
        };
    }, [blogId]);


    if (isLoading) {
        return (
            <section className="section-space">
                <div className="container-page">
                    <div className="mx-auto max-w-4xl animate-pulse">
                        <div className="h-5 w-36 rounded bg-slate-200" />
                        <div className="mt-5 h-14 w-4/5 rounded bg-slate-200" />
                        <div className="mt-5 h-5 w-2/3 rounded bg-slate-200" />
                        <div className="mt-8 h-[300px] rounded-3xl bg-slate-200 sm:h-[430px]" />
                    </div>
                </div>
            </section>
        );
    }


    if (loadError || !blog) {
        return (
            <section className="section-space">
                <div className="container-page text-center">
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                        Article unavailable
                    </p>

                    <h1 className="mt-3 text-3xl font-extrabold text-brand-navy">
                        Blog article not found
                    </h1>

                    <p className="mx-auto mt-4 max-w-md leading-7 text-slate-500">
                        {loadError ||
                            "The article you requested does not exist or may have moved."}
                    </p>

                    <Button to="/blogs" className="mt-7">
                        Back to travel journal
                    </Button>
                </div>
            </section>
        );
    }


    const sections = Array.isArray(blog.sections) ? blog.sections : [];
    const checklist = Array.isArray(blog.checklist) ? blog.checklist : [];


    return (
        <>
            <Seo
                title={blog.title}
                description={blog.excerpt}
                keywords={`${blog.category}, Delhi NCR cab service, airport cab, outstation cab, LimoCab`}
                path={`/blogs/${blog.id}`}
            />

            <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
                <motion.div
                    animate={{ y: [0, 20, 0], x: [0, 10, 0] }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -left-16 top-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl"
                />

                <motion.div
                    animate={{ y: [0, -20, 0], x: [0, -10, 0] }}
                    transition={{
                        duration: 9,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl"
                />

                <div className="container-page relative z-10">
                    <Link
                        to="/blogs"
                        className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 transition hover:text-brand-gold"
                    >
                        <ArrowLeft size={17} />
                        Back to all articles
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="mt-10 max-w-4xl"
                    >
                        <div className="inline-flex items-center gap-2 rounded-full border border-brand-gold/25 bg-white/5 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-brand-gold">
                            <BookOpen size={15} />
                            {blog.category || "Travel guide"}
                        </div>

                        <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                            {blog.title}
                        </h1>

                        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
                            {blog.excerpt}
                        </p>

                        <div className="mt-7 flex flex-wrap items-center gap-5 text-sm text-slate-300">
                            <span className="flex items-center gap-2">
                                <CalendarDays size={17} className="text-brand-gold" />
                                {blog.date || "Recent article"}
                            </span>

                            <span className="flex items-center gap-2">
                                <Clock3 size={17} className="text-brand-gold" />
                                {blog.readTime || "5 min read"}
                            </span>
                        </div>
                    </motion.div>
                </div>
            </section>

            <main className="section-space">
                <div className="container-page">
                    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
                        <motion.article
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="h-[260px] w-full rounded-3xl border border-brand-gold/15 object-cover shadow-elevated sm:h-[430px]"
                            />

                            {blog.intro && (
                                <p className="mt-10 text-lg leading-8 text-slate-600">
                                    {blog.intro}
                                </p>
                            )}

                            {sections.length > 0 && (
                                <div className="mt-10 space-y-10">
                                    {sections.map((section, sectionIndex) => (
                                        <section
                                            key={`${section.heading}-${sectionIndex}`}
                                        >
                                            <h2 className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
                                                {section.heading}
                                            </h2>

                                            <div className="mt-4 space-y-4">
                                                {(section.paragraphs || []).map(
                                                    (paragraph, paragraphIndex) => (
                                                        <p
                                                            key={paragraphIndex}
                                                            className="leading-8 text-slate-600"
                                                        >
                                                            {paragraph}
                                                        </p>
                                                    )
                                                )}
                                            </div>
                                        </section>
                                    ))}
                                </div>
                            )}

                            {sections.length === 0 && !blog.intro && (
                                <div className="mt-10 rounded-2xl bg-slate-50 p-6 text-slate-500">
                                    The full article content will be added soon.
                                </div>
                            )}
                        </motion.article>

                        <motion.aside
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="h-fit lg:sticky lg:top-28"
                        >
                            {checklist.length > 0 && (
                                <div className="card-elevated p-6">
                                    <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold">
                                        Quick checklist
                                    </p>

                                    <h2 className="mt-3 text-xl font-extrabold text-brand-navy">
                                        Before you book
                                    </h2>

                                    <div className="mt-6 space-y-4">
                                        {checklist.map((item, index) => (
                                            <p
                                                key={`${item}-${index}`}
                                                className="flex items-start gap-3 text-sm leading-6 text-slate-600"
                                            >
                                                <CheckCircle2
                                                    size={18}
                                                    className="mt-0.5 shrink-0 text-brand-gold"
                                                />
                                                {item}
                                            </p>
                                        ))}
                                    </div>

                                    <Button to="/booking" className="mt-7 w-full">
                                        Book a cab
                                        <ArrowRight size={17} />
                                    </Button>
                                </div>
                            )}

                            <div className="mt-5 flex gap-3 rounded-2xl border border-brand-gold/20 bg-brand-gold/5 p-5">
                                <ShieldCheck
                                    size={24}
                                    className="shrink-0 text-brand-gold"
                                />

                                <p className="text-sm leading-6 text-slate-600">
                                    Need help choosing a vehicle? Share your journey details and
                                    the LimoCab team can help you choose a suitable option.
                                </p>
                            </div>
                        </motion.aside>
                    </div>
                </div>
            </main>
        </>
    );
}