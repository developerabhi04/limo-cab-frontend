import {
  MessageSquareText,
  Star,
  UserRound,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

import { getReviews } from "../services/reviewService";


function RatingStars({ rating }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={17}
          aria-hidden="true"
          className={
            Number(rating) >= star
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


export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");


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
            error.message ||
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


  const averageRating = useMemo(() => {
    if (reviews.length === 0) {
      return "0.0";
    }

    const total = reviews.reduce(
      (sum, review) => sum + Number(review.rating || 0),
      0
    );

    return (total / reviews.length).toFixed(1);
  }, [reviews]);


  return (
    <section
      id="reviews"
      className="section-space relative overflow-hidden bg-slate-50"
    >
      <div className="pointer-events-none absolute -left-20 top-20 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />

      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

      <div className="container-page relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
            Customer feedback
          </p>

          <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
            What our customers say
          </h2>

          <p className="mt-4 leading-7 text-slate-500">
            Feedback from customers who have completed their journeys with
            LimoCab.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex items-center gap-4 rounded-2xl border border-brand-gold/15 bg-brand-navy p-5 text-white"
          >
            <div className="min-w-[76px]">
              <p className="text-3xl font-extrabold text-brand-gold">
                {averageRating}
              </p>

              <RatingStars rating={Number(averageRating)} />
            </div>

            <div className="border-l border-white/15 pl-4">
              <p className="text-sm font-bold">
                {reviews.length} customer{" "}
                {reviews.length === 1 ? "review" : "reviews"}
              </p>

              <p className="mt-1 text-xs text-slate-300">
                Based on completed LimoCab journeys
              </p>
            </div>
          </motion.div>

          {loadError && (
            <div
              className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
              role="alert"
            >
              {loadError}
            </div>
          )}

          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl bg-white p-6 shadow-soft"
                >
                  <div className="h-5 w-40 rounded bg-slate-200" />
                  <div className="mt-4 h-4 w-full rounded bg-slate-200" />
                  <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />
                </div>
              ))}
            </div>
          )}

          {!isLoading && !loadError && reviews.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
              <MessageSquareText
                size={30}
                className="mx-auto text-slate-400"
              />

              <p className="mt-4 font-bold text-slate-700">
                No reviews yet
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Reviews from completed rides will appear here.
              </p>
            </div>
          )}

          {!isLoading && !loadError && reviews.length > 0 && (
            <div className="space-y-4">
              {reviews.map((review, index) => (
                <motion.article
                  key={review.id || review.mongoId || index}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05,
                  }}
                  whileHover={{ y: -4 }}
                  className="card-elevated p-5 sm:p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold">
                        <UserRound size={21} />
                      </div>

                      <div>
                        <h3 className="font-extrabold text-brand-navy">
                          {review.name}
                        </h3>

                        <p className="text-xs text-slate-400">
                          {formatReviewDate(review.createdAt)}
                        </p>
                      </div>
                    </div>

                    <RatingStars rating={review.rating} />
                  </div>

                  <p className="mt-5 leading-7 text-slate-600">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}