import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  MessageSquareText,
  Pause,
  Play,
  Quote,
  Star,
  UserRound,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import { getReviews } from "../services/reviewService";

// Replace this with the Google Business Profile review-request link
// if this Maps link opens the business overview instead of the review form.
const GOOGLE_REVIEW_URL =
  "https://maps.app.goo.gl/3FFpxGJ33u4AttFx9";

function GoogleIcon({ className = "h-8 w-8" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 32 14.6l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.4-.4-3.5Z"
      />
      <path
        fill="#FF3D00"
        d="m6.3 14.7 6.6 4.8A12 12 0 0 1 32 14.6l5.7-5.7a20 20 0 0 0-31.4 5.8Z"
      />
      <path
        fill="#4CAF50"
        d="M24 44a19.9 19.9 0 0 0 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.6 5.1A20 20 0 0 0 24 44Z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2A19.9 19.9 0 0 0 44 24c0-1.2-.1-2.4-.4-3.5Z"
      />
    </svg>
  );
}

function normalizeRating(value) {
  const rating = Number(value);

  if (!Number.isFinite(rating)) {
    return 0;
  }

  return Math.min(5, Math.max(0, rating));
}

function RatingStars({ rating, size = 18 }) {
  const numericRating = normalizeRating(rating);

  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${numericRating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercentage =
          Math.min(1, Math.max(0, numericRating - (star - 1))) * 100;

        return (
          <span
            key={star}
            className="relative inline-flex shrink-0"
            style={{ width: size, height: size }}
            aria-hidden="true"
          >
            <Star
              size={size}
              strokeWidth={1.8}
              className="absolute inset-0 text-slate-300"
            />

            <span
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${fillPercentage}%` }}
            >
              <Star
                size={size}
                strokeWidth={1.8}
                className="fill-brand-gold text-brand-gold"
              />
            </span>
          </span>
        );
      })}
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

function getCustomerName(name) {
  return String(name ?? "").trim() || "LimoCab customer";
}

function getInitials(name) {
  return getCustomerName(name)
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function getReviewId(review, index) {
  return review.id || review.mongoId || review._id || `review-${index}`;
}

function GoogleReviewCard() {
  return (
    <a
      href={GOOGLE_REVIEW_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Write a review on Google, opens in a new tab"
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-gold/50 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-4 sm:p-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-brand-gold/10 blur-2xl"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-sm">
              <GoogleIcon />
            </div>

            <div>
              <p className="text-lg font-extrabold text-slate-900">
                Google
              </p>

              <p className="text-xs font-medium text-slate-500">
                Share your experience
              </p>
            </div>
          </div>

          <ExternalLink
            size={18}
            aria-hidden="true"
            className="shrink-0 text-slate-400 transition group-hover:text-brand-gold"
          />
        </div>

        {/* Decorative stars, not a Google rating or rating selector. */}
        <div
          className="mt-6 flex items-center gap-1"
          aria-hidden="true"
        >
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={22}
              className="fill-amber-400 text-amber-400"
            />
          ))}
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-brand-navy">
          How was your journey?
        </h3>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Share your honest rating and review on Google to help other
          passengers.
        </p>
      </div>

      {/* A visual button inside one clickable link; no nested button. */}
      <span className="relative mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-navy px-4 py-3 text-sm font-bold text-white transition group-hover:bg-slate-800">
        Write a Google review

        <ArrowRight
          size={17}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        />
      </span>

      <span className="relative mt-3 text-center text-xs text-slate-400">
        Opens Google in a new tab
      </span>
    </a>
  );
}

function ReviewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading customer reviews"
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      <span className="sr-only">Loading customer reviews...</span>

      <div
        aria-hidden="true"
        className="grid min-h-[350px] animate-pulse lg:grid-cols-[0.8fr_1.4fr]"
      >
        <div className="bg-slate-200 p-8 sm:p-10">
          <div className="h-12 w-12 rounded-2xl bg-slate-300" />
          <div className="mt-10 h-16 w-16 rounded-full bg-slate-300" />
          <div className="mt-5 h-6 w-40 rounded bg-slate-300" />
        </div>

        <div className="p-8 sm:p-10">
          <div className="h-5 w-32 rounded bg-slate-200" />
          <div className="mt-8 h-6 w-full rounded bg-slate-200" />
          <div className="mt-3 h-6 w-11/12 rounded bg-slate-200" />
          <div className="mt-3 h-6 w-8/12 rounded bg-slate-200" />
          <div className="mt-10 h-4 w-36 rounded bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const prefersReducedMotion = useReducedMotion();

  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);

  const isPaused =
    hovered || focused || manuallyPaused || Boolean(prefersReducedMotion);

  useEffect(() => {
    let ignore = false;

    async function loadReviews() {
      setIsLoading(true);
      setLoadError("");

      try {
        const data = await getReviews();

        if (!ignore) {
          setReviews(
            Array.isArray(data)
              ? data.filter(
                (review) => review && typeof review === "object"
              )
              : []
          );
          setActiveIndex(0);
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
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 5000);

    return () => {
      window.clearInterval(interval);
    };
  }, [reviews.length, isPaused]);

  const averageRating = useMemo(() => {
    const validRatings = reviews
      .map((review) => Number(review.rating))
      .filter(
        (rating) =>
          Number.isFinite(rating) && rating >= 1 && rating <= 5
      );

    if (!validRatings.length) {
      return null;
    }

    const total = validRatings.reduce((sum, rating) => sum + rating, 0);

    return (total / validRatings.length).toFixed(1);
  }, [reviews]);

  const activeReview = reviews[activeIndex];

  const hasReviews =
    !isLoading && !loadError && reviews.length > 0 && activeReview;

  function showPreviousReview() {
    setActiveIndex(
      (index) => (index - 1 + reviews.length) % reviews.length
    );
  }

  function showNextReview() {
    setActiveIndex((index) => (index + 1) % reviews.length);
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-brand-navy/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold">
            <MessageSquareText size={15} aria-hidden="true" />
            Customer feedback
          </div>

          <h2
            id="reviews-heading"
            className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl"
          >
            Every journey has a story
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Read passenger feedback and share your own LimoCab experience.
          </p>
        </motion.div>

        {/* Website statistics and separate Google review card */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-5 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl bg-brand-navy p-7 text-white sm:p-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-gold">
                LimoCab website reviews
              </p>

              <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
                Your feedback matters
              </h3>

              <p className="mt-3 max-w-md text-sm leading-7 text-slate-300">
                These ratings come from reviews submitted on our website.
                Google reviews are available separately through the Google
                link.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/10 pt-6">
              <div>
                <p className="text-4xl font-extrabold text-white">
                  {isLoading || loadError ? "—" : averageRating ?? "—"}

                  {averageRating && !isLoading && !loadError && (
                    <span className="ml-1 text-base text-slate-400">
                      / 5
                    </span>
                  )}
                </p>

                {averageRating && !isLoading && !loadError && (
                  <div className="mt-3">
                    <RatingStars rating={averageRating} size={17} />
                  </div>
                )}

                <p className="mt-2 text-xs text-slate-300">
                  Website average rating
                </p>
              </div>

              <div className="border-l border-white/10 pl-5">
                <p className="text-4xl font-extrabold text-brand-gold">
                  {isLoading || loadError ? "—" : reviews.length}
                </p>

                <p className="mt-3 text-sm font-semibold text-white">
                  Customer reviews
                </p>

                <p className="mt-1 text-xs text-slate-300">
                  Published on our website
                </p>
              </div>
            </div>
          </div>

          <GoogleReviewCard />
        </div>

        {/* Review slider */}
        <div className="mx-auto mt-8 max-w-6xl">
          {isLoading && <ReviewSkeleton />}

          {!isLoading && loadError && (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm font-semibold text-red-700"
            >
              {loadError}
            </div>
          )}

          {!isLoading && !loadError && reviews.length === 0 && (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <MessageSquareText
                size={36}
                aria-hidden="true"
                className="mx-auto text-slate-400"
              />

              <h3 className="mt-4 text-lg font-extrabold text-brand-navy">
                No website reviews yet
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Customer reviews submitted on our website will appear here.
                You can also share your experience using the Google card above.
              </p>
            </div>
          )}

          {hasReviews && (
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Passenger reviews"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocusCapture={() => setFocused(true)}
              onBlurCapture={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setFocused(false);
                }
              }}
            >
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={getReviewId(activeReview, activeIndex)}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Review ${activeIndex + 1} of ${reviews.length}`}
                    initial={{
                      opacity: 0,
                      x: prefersReducedMotion ? 0 : 25,
                    }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{
                      opacity: 0,
                      x: prefersReducedMotion ? 0 : -25,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.3,
                    }}
                    className="grid lg:min-h-[360px] lg:grid-cols-[0.8fr_1.4fr]"
                  >
                    {/* Customer */}
                    <div className="relative overflow-hidden bg-brand-navy p-7 text-white sm:p-9">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[28px] border-brand-gold/10"
                      />

                      <div className="relative flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gold text-brand-navy">
                            <Quote size={22} aria-hidden="true" />
                          </div>

                          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                            Website review
                          </span>
                        </div>

                        <div className="mt-8">
                          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brand-gold/30 bg-brand-gold/10 text-xl font-extrabold text-brand-gold">
                            {getInitials(activeReview.name)}
                          </div>

                          <h3 className="mt-4 break-words text-xl font-extrabold">
                            {getCustomerName(activeReview.name)}
                          </h3>

                          <p className="mt-2 text-sm text-slate-300">
                            LimoCab passenger feedback
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Comment */}
                    <div className="flex min-w-0 flex-col justify-between p-7 sm:p-9">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <RatingStars
                            rating={activeReview.rating}
                            size={20}
                          />

                          <time
                            className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500"
                          >
                            {formatReviewDate(activeReview.createdAt)}
                          </time>
                        </div>

                        <blockquote className="mt-7 break-words whitespace-pre-line text-lg font-medium leading-8 text-brand-navy sm:text-xl sm:leading-9">
                          {String(activeReview.comment ?? "").trim() ||
                            "No written comment provided."}
                        </blockquote>
                      </div>

                      <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                          <UserRound size={19} aria-hidden="true" />
                        </div>

                        <div className="min-w-0">
                          <p className="break-words text-sm font-bold text-brand-navy">
                            {getCustomerName(activeReview.name)}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            Shared on the LimoCab website
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {reviews.length > 1 && (
                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs font-medium text-slate-500">
                    Review {activeIndex + 1} of {reviews.length}
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPreviousReview}
                      aria-label="Previous review"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy transition hover:border-brand-gold hover:bg-brand-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    >
                      <ArrowLeft size={18} aria-hidden="true" />
                    </button>

                    {!prefersReducedMotion && (
                      <button
                        type="button"
                        onClick={() => setManuallyPaused((value) => !value)}
                        aria-label={
                          manuallyPaused
                            ? "Enable automatic review rotation"
                            : "Pause automatic review rotation"
                        }
                        aria-pressed={manuallyPaused}
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy transition hover:border-brand-gold hover:bg-brand-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                      >
                        {manuallyPaused ? (
                          <Play size={17} aria-hidden="true" />
                        ) : (
                          <Pause size={17} aria-hidden="true" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={showNextReview}
                      aria-label="Next review"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy transition hover:border-brand-gold hover:bg-brand-gold/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    >
                      <ArrowRight size={18} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}