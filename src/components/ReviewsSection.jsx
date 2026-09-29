import {
  ArrowLeft,
  ArrowRight,
  MessageSquareText,
  Quote,
  Star,
  UserRound,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { getReviews } from "../services/reviewService";

function RatingStars({ rating, size = 18 }) {
  const numericRating = Number(rating) || 0;

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${numericRating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          strokeWidth={1.8}
          aria-hidden="true"
          className={
            numericRating >= star
              ? "fill-brand-gold text-brand-gold"
              : "text-slate-300"
          }
        />
      ))}
    </div>
  );
}

function formatReviewDate(createdAt) {
  if (!createdAt) {
    return "Recent customer";
  }

  const date = new Date(createdAt);

  if (Number.isNaN(date.getTime())) {
    return "Recent customer";
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getInitials(name = "Customer") {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getReviewId(review, index) {
  return review.id || review.mongoId || review._id || `review-${index}`;
}

function ReviewSkeleton() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
      <div className="grid min-h-[360px] lg:grid-cols-[0.85fr_1.35fr]">
        <div className="animate-pulse bg-slate-200 p-8 lg:p-10">
          <div className="h-10 w-10 rounded-full bg-slate-300" />
          <div className="mt-10 h-4 w-32 rounded bg-slate-300" />
          <div className="mt-5 h-8 w-52 rounded bg-slate-300" />
          <div className="mt-3 h-4 w-40 rounded bg-slate-300" />
        </div>

        <div className="animate-pulse p-8 lg:p-10">
          <div className="h-8 w-8 rounded bg-slate-200" />
          <div className="mt-8 h-6 w-full rounded bg-slate-200" />
          <div className="mt-3 h-6 w-11/12 rounded bg-slate-200" />
          <div className="mt-3 h-6 w-8/12 rounded bg-slate-200" />

          <div className="mt-10 h-4 w-36 rounded bg-slate-200" />
          <div className="mt-3 h-4 w-28 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadReviews() {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await getReviews();

        if (!ignore) {
          setReviews(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!ignore) {
          setReviews([]);
          setLoadError(
            error?.message ||
            "Reviews could not be loaded. Please refresh the page."
          );
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadReviews();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    if (reviews.length <= 1 || isPaused) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) =>
        currentIndex === reviews.length - 1 ? 0 : currentIndex + 1
      );
    }, 5000);

    return () => {
      window.clearInterval(interval);
    };
  }, [reviews.length, isPaused]);

  useEffect(() => {
    if (activeIndex > reviews.length - 1) {
      setActiveIndex(0);
    }
  }, [activeIndex, reviews.length]);

  const averageRating = useMemo(() => {
    if (!reviews.length) {
      return "0.0";
    }

    const validRatings = reviews
      .map((review) => Number(review.rating))
      .filter((rating) => rating > 0);

    if (!validRatings.length) {
      return "0.0";
    }

    const total = validRatings.reduce((sum, rating) => sum + rating, 0);

    return (total / validRatings.length).toFixed(1);
  }, [reviews]);

  const activeReview = reviews[activeIndex];

  function showPreviousReview() {
    setActiveIndex((currentIndex) =>
      currentIndex === 0 ? reviews.length - 1 : currentIndex - 1
    );
  }

  function showNextReview() {
    setActiveIndex((currentIndex) =>
      currentIndex === reviews.length - 1 ? 0 : currentIndex + 1
    );
  }

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-navy/10 blur-3xl" />

      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
            <MessageSquareText size={15} />
            Customer feedback
          </div>

          <h2
            id="reviews-heading"
            className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl"
          >
            Trusted by passengers
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Real feedback from customers who have completed their journeys with
            LimoCab.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-12 max-w-6xl"
        >
          <div className="grid gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-brand-gold/20 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold text-brand-navy">
                {averageRating}
                <span className="ml-1 text-base font-bold text-slate-400">
                  / 5
                </span>
              </p>

              <div className="mt-3">
                <RatingStars rating={Number(averageRating)} size={17} />
              </div>

              <p className="mt-2 text-sm text-slate-500">Average rating</p>
            </div>

            <div className="rounded-2xl border border-brand-gold/20 bg-white p-5 shadow-sm">
              <p className="text-3xl font-extrabold text-brand-navy">
                {reviews.length}
              </p>

              <p className="mt-3 text-sm font-semibold text-slate-600">
                Customer reviews
              </p>

              <p className="mt-1 text-sm text-slate-500">
                From completed journeys
              </p>
            </div>

            <div className="rounded-2xl bg-brand-navy p-5 text-white shadow-lg shadow-brand-navy/20">
              <p className="text-3xl font-extrabold text-brand-gold">
                100%
              </p>

              <p className="mt-3 text-sm font-semibold text-white">
                Professional service
              </p>

              <p className="mt-1 text-sm text-slate-300">
                Comfort, safety and reliability
              </p>
            </div>
          </div>
        </motion.div>

        <div className="mx-auto mt-8 max-w-6xl">
          {loadError && (
            <div
              className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700"
              role="alert"
            >
              {loadError}
            </div>
          )}

          {isLoading && <ReviewSkeleton />}

          {!isLoading && !loadError && reviews.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">
              <MessageSquareText
                size={38}
                className="mx-auto text-slate-400"
              />

              <p className="mt-5 text-lg font-extrabold text-brand-navy">
                No reviews yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Reviews from completed rides will appear here.
              </p>
            </div>
          )}

          {!isLoading && !loadError && activeReview && (
            <div
              className="relative"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-300/40">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={getReviewId(activeReview, activeIndex)}
                    initial={{ opacity: 0, x: 35 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -35 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="grid min-h-[390px] lg:grid-cols-[0.85fr_1.35fr]"
                  >
                    <div className="relative overflow-hidden bg-brand-navy p-8 text-white sm:p-10 lg:p-12">
                      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-brand-gold/10" />
                      <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full border-[30px] border-white/5" />

                      <div className="relative z-10 flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gold text-brand-navy">
                            <Quote size={23} fill="currentColor" />
                          </div>

                          <span className="text-sm font-bold text-slate-300">
                            {String(activeIndex + 1).padStart(2, "0")} /{" "}
                            {String(reviews.length).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="mt-12 lg:mt-0">
                          <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-brand-gold/30 bg-brand-gold/10 text-2xl font-extrabold text-brand-gold">
                            {getInitials(activeReview.name)}
                          </div>

                          <h3 className="mt-6 text-2xl font-extrabold">
                            {activeReview.name || "LimoCab customer"}
                          </h3>

                          <p className="mt-2 text-sm text-slate-300">
                            Verified customer
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <RatingStars rating={activeReview.rating} size={20} />

                          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                            {formatReviewDate(activeReview.createdAt)}
                          </span>
                        </div>

                        <blockquote className="mt-8 text-xl font-semibold leading-9 text-brand-navy sm:text-2xl sm:leading-10">
                          “{activeReview.comment || "Excellent service."}”
                        </blockquote>
                      </div>

                      <div className="mt-10 flex items-center gap-3 border-t border-slate-200 pt-6">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                          <UserRound size={19} />
                        </div>

                        <div>
                          <p className="text-sm font-extrabold text-brand-navy">
                            {activeReview.name || "LimoCab customer"}
                          </p>

                          <p className="text-xs text-slate-400">
                            Journey completed with LimoCab
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {reviews.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPreviousReview}
                    className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-lg transition hover:bg-brand-gold hover:text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 sm:-left-5"
                    aria-label="Show previous review"
                  >
                    <ArrowLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={showNextReview}
                    className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy shadow-lg transition hover:bg-brand-gold hover:text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 sm:-right-5"
                    aria-label="Show next review"
                  >
                    <ArrowRight size={19} />
                  </button>
                </>
              )}
            </div>
          )}

          {!isLoading && !loadError && reviews.length > 1 && (
            <div className="mt-7 flex items-center justify-center gap-2">
              {reviews.map((review, index) => (
                <button
                  key={getReviewId(review, index)}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show review ${index + 1}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-gold focus:ring-offset-2 ${activeIndex === index
                    ? "w-8 bg-brand-gold"
                    : "w-2.5 bg-slate-300 hover:bg-brand-gold/60"
                    }`}
                />
              ))}
            </div>
          )}

          {!isLoading && !loadError && reviews.length > 1 && (
            <p className="mt-4 text-center text-xs text-slate-400">
              {isPaused ? "" : ""}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}