import {
  MessageSquareText,
  Send,
  Star,
  UserRound,
} from "lucide-react";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  createReview,
  getReviews,
} from "../services/reviewService";


function RatingStars({ rating, interactive = false, value, onChange }) {
  if (interactive) {
    return (
      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-600">
          Your rating
        </legend>

        <div
          role="radiogroup"
          aria-label="Choose a rating from one to five stars"
          className="flex gap-1"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const isSelected = Number(value) === star;
            const isFilled = Number(value) >= star;

            return (
              <label key={star} className="cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  value={star}
                  checked={isSelected}
                  onChange={() => onChange(star)}
                  className="sr-only"
                />

                <motion.span
                  whileHover={{ scale: 1.2, rotate: 8 }}
                  whileTap={{ scale: 0.9 }}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-200 ${isSelected
                    ? "border-brand-gold bg-brand-gold/10"
                    : "border-transparent hover:bg-brand-gold/5"
                    }`}
                  aria-label={`${star} star${star > 1 ? "s" : ""}`}
                >
                  <Star
                    size={24}
                    aria-hidden="true"
                    className={
                      isFilled
                        ? "fill-brand-gold text-brand-gold"
                        : "text-slate-300"
                    }
                  />
                </motion.span>
              </label>
            );
          })}
        </div>

        <p className="mt-2 text-xs text-slate-500">
          {value ? `${value} out of 5 stars selected` : "Select your rating"}
        </p>
      </fieldset>
    );
  }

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
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    comment: "",
  });

  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);


  async function loadReviews() {
    setIsLoading(true);

    try {
      const data = await getReviews();

      setReviews(Array.isArray(data) ? data : []);
    } catch (error) {
      setReviews([]);

      setMessage(
        error.message ||
        "Reviews could not be loaded. Please refresh the page."
      );
    } finally {
      setIsLoading(false);
    }
  }


  useEffect(() => {
    loadReviews();
  }, []);


  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setMessage("");
  };


  const submitReview = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.comment.trim() || !form.rating) {
      setMessage("Please enter your name, rating and comment.");
      return;
    }

    const reviewData = {
      name: form.name.trim(),
      rating: Number(form.rating),
      comment: form.comment.trim(),
    };

    try {
      setIsSubmitting(true);
      setMessage("");

      const savedReview = await createReview(reviewData);

      const reviewForUi = {
        ...savedReview,
        date: formatReviewDate(savedReview.createdAt),
      };

      setReviews((currentReviews) => [
        reviewForUi,
        ...currentReviews,
      ]);

      setForm({
        name: "",
        rating: 0,
        comment: "",
      });

      setMessage("Thank you! Your review has been added.");
    } catch (error) {
      setMessage(
        error.message ||
        "Your review could not be submitted. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };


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
    <section className="section-space relative overflow-hidden bg-slate-50">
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
            Your feedback helps us improve every journey.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
          <div>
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
                  Based on passenger experiences
                </p>
              </div>
            </motion.div>

            {isLoading && (
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="animate-pulse rounded-2xl border border-slate-100 bg-white p-6 shadow-soft"
                  >
                    <div className="h-5 w-40 rounded bg-slate-200" />
                    <div className="mt-4 h-4 w-full rounded bg-slate-200" />
                    <div className="mt-2 h-4 w-4/5 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            )}

            {!isLoading && reviews.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                <MessageSquareText
                  size={30}
                  className="mx-auto text-slate-400"
                />

                <p className="mt-4 font-bold text-slate-700">
                  No reviews yet
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  Be the first customer to share your LimoCab experience.
                </p>
              </div>
            )}

            {!isLoading && reviews.length > 0 && (
              <div className="space-y-4">
                <AnimatePresence initial={false}>
                  {reviews.map((review, index) => (
                    <motion.article
                      key={review.id}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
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
                </AnimatePresence>
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="h-fit card-elevated p-5 sm:p-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-navy text-brand-gold">
                <MessageSquareText size={22} />
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-brand-navy">
                  Share your experience
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Tell other customers about your ride.
                </p>
              </div>
            </div>

            <form onSubmit={submitReview} className="mt-6 space-y-5">
              <label>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
                  Your name
                </span>

                <input
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  placeholder="Enter your name"
                  className="input-control"
                  disabled={isSubmitting}
                  required
                />
              </label>

              <RatingStars
                interactive
                value={form.rating}
                onChange={(rating) => {
                  setForm((currentForm) => ({
                    ...currentForm,
                    rating,
                  }));

                  setMessage("");
                }}
              />

              <label>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
                  Your comment
                </span>

                <textarea
                  name="comment"
                  value={form.comment}
                  onChange={updateField}
                  placeholder="How was your experience?"
                  rows="5"
                  className="input-control resize-none"
                  disabled={isSubmitting}
                  required
                />
              </label>

              <AnimatePresence>
                {message && (
                  <motion.p
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`rounded-xl border px-3 py-2 text-sm font-medium ${message.startsWith("Thank")
                      ? "border-brand-gold/20 bg-brand-gold/10 text-brand-navy"
                      : "border-red-100 bg-red-50 text-red-600"
                      }`}
                    role="alert"
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send size={17} />
                    Submit review
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}