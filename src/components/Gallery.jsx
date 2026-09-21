import { ArrowRight, Camera, Expand, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { getGallery } from "../services/galleryService";


const staggerContainer = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.06,
        },
    },
};


const fadeUp = {
    hidden: {
        opacity: 0,
        y: 24,
        scale: 0.96,
    },
    show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.45,
            ease: "easeOut",
        },
    },
};


export default function Gallery({ limit = null }) {
    const [images, setImages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [activeCategory, setActiveCategory] = useState("All");
    const [activeImage, setActiveImage] = useState(null);

    // Preview mode = homepage (limit is set).
    // Full mode = dedicated /gallery page (no limit).
    const isPreview = Boolean(limit);


    useEffect(() => {
        let ignore = false;

        async function loadGallery() {
            setIsLoading(true);
            setLoadError("");

            try {
                const data = await getGallery();

                if (!ignore) {
                    setImages(Array.isArray(data) ? data : []);
                }
            } catch (error) {
                if (!ignore) {
                    setImages([]);
                    setLoadError(
                        error.message ||
                        "Gallery photos could not be loaded right now."
                    );
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadGallery();

        return () => {
            ignore = true;
        };
    }, []);


    const categories = useMemo(() => {
        const unique = Array.from(
            new Set(images.map((image) => image.category).filter(Boolean))
        );

        return ["All", ...unique];
    }, [images]);


    const filteredImages = useMemo(() => {
        const byCategory =
            activeCategory === "All"
                ? images
                : images.filter((image) => image.category === activeCategory);

        // On the homepage preview, always cap the count at `limit`,
        // regardless of which category tab is active.
        if (isPreview) {
            return byCategory.slice(0, limit);
        }

        return byCategory;
    }, [images, activeCategory, isPreview, limit]);


    return (
        <section className="section-space relative overflow-hidden bg-white">
            <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
            <div className="pointer-events-none absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

            <div className="container-page relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-2xl text-center"
                >
                    <p className="mb-3 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                        <Camera size={15} />
                        Customers love us!
                    </p>

                    <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                        Our Gallery
                    </h2>

                    <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-brand-gold" />

                    <p className="mt-5 leading-7 text-slate-500">
                        Whether you need to hire a cab for the office or you are looking
                        for a car for your holidays, LimoCab prides itself on reliable
                        and friendly service across Delhi NCR.
                    </p>
                </motion.div>

                {loadError && (
                    <div
                        className="mx-auto mt-8 max-w-2xl rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-center text-sm font-semibold text-red-700"
                        role="alert"
                    >
                        {loadError}
                    </div>
                )}

                {/* Category filter tabs — shown on both homepage preview and full gallery page */}
                {!isLoading && !loadError && images.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="mt-9 flex flex-wrap items-center justify-center gap-3"
                    >
                        {categories.map((category) => {
                            const isActive = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() => setActiveCategory(category)}
                                    className={`relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors duration-200 ${isActive
                                        ? "text-white"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                        }`}
                                >
                                    {isActive && (
                                        <motion.span
                                            layoutId={
                                                isPreview
                                                    ? "gallery-category-pill-preview"
                                                    : "gallery-category-pill-full"
                                            }
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                            className="absolute inset-0 rounded-full bg-brand-navy shadow-md"
                                        />
                                    )}

                                    <span className="relative z-10">{category}</span>
                                </button>
                            );
                        })}
                    </motion.div>
                )}

                {isLoading && (
                    <div className="mt-10 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[240px] sm:grid-cols-3 lg:grid-cols-4">
                        {Array.from({ length: limit || 8 }).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse rounded-2xl bg-slate-200"
                            />
                        ))}
                    </div>
                )}

                {!isLoading && !loadError && images.length === 0 && (
                    <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
                        <Camera size={30} className="mx-auto text-slate-400" />

                        <p className="mt-4 font-bold text-slate-700">
                            No photos available yet
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            New LimoCab gallery photos will appear here soon.
                        </p>
                    </div>
                )}

                {!isLoading && !loadError && images.length > 0 && filteredImages.length === 0 && (
                    <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
                        <Camera size={30} className="mx-auto text-slate-400" />

                        <p className="mt-4 font-bold text-slate-700">
                            No photos in this category yet
                        </p>

                        <p className="mt-2 text-sm text-slate-500">
                            Please check back soon or explore another category.
                        </p>
                    </div>
                )}

                {!isLoading && !loadError && filteredImages.length > 0 && (
                    <motion.div
                        key={`${isPreview ? "preview" : "full"}-${activeCategory}`}
                        initial="hidden"
                        animate="show"
                        variants={staggerContainer}
                        className="mt-10 grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[240px] sm:grid-cols-3 lg:grid-cols-4"
                    >
                        <AnimatePresence mode="popLayout">
                            {filteredImages.map((image, index) => {
                                const isFeatured = index === 0 || index === 5;

                                return (
                                    <motion.button
                                        key={image.mongoId}
                                        type="button"
                                        layout
                                        variants={fadeUp}
                                        initial="hidden"
                                        animate="show"
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        onClick={() => setActiveImage(image)}
                                        className={`group relative overflow-hidden rounded-2xl border border-slate-100 shadow-soft ${isFeatured ? "col-span-2 row-span-2" : ""
                                            }`}
                                        aria-label={`View larger image: ${image.alt || image.category}`}
                                    >
                                        <img
                                            src={image.image}
                                            alt={image.alt || image.category}
                                            loading="lazy"
                                            decoding="async"
                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                            <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-navy">
                                                {image.category}
                                            </span>

                                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition group-hover:bg-brand-gold group-hover:text-brand-navy">
                                                <Expand size={16} />
                                            </span>
                                        </div>
                                    </motion.button>
                                );
                            })}
                        </AnimatePresence>
                    </motion.div>
                )}

                {/* "View full gallery" CTA only appears in preview mode on the homepage */}
                {isPreview && !isLoading && !loadError && images.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.5 }}
                        className="mt-10 flex justify-center"
                    >
                        <Link
                            to="/gallery"
                            className="group inline-flex items-center gap-2 rounded-xl bg-brand-navy px-6 py-3 text-sm font-bold text-brand-gold transition hover:bg-slate-800"
                        >
                            View full gallery
                            <ArrowRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </motion.div>
                )}
            </div>

            <AnimatePresence>
                {activeImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-8"
                        onClick={() => setActiveImage(null)}
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeImage.alt || activeImage.category}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-3xl"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => setActiveImage(null)}
                                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/25"
                                aria-label="Close image preview"
                            >
                                <X size={20} />
                            </button>

                            <img
                                src={activeImage.image}
                                alt={activeImage.alt || activeImage.category}
                                className="max-h-[85vh] w-full object-cover"
                            />

                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                                <span className="rounded-full bg-brand-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand-navy">
                                    {activeImage.category}
                                </span>

                                {activeImage.alt && (
                                    <p className="mt-2 text-sm font-semibold text-white">
                                        {activeImage.alt}
                                    </p>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}