import { MessageSquareText, Send, Star, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const defaultReviews = [
  {
    id: 1,
    name: "Nageshwar Singh",
    rating: 5,
    comment:
      "Amazing experience. The driver was punctual, professional and very polite. I will definitely use Limo Cab again.",
    date: "Recent customer",
  },
  {
    id: 2,
    name: "Priya Sharma",
    rating: 5,
    comment:
      "The airport pickup was smooth and comfortable. The car was clean and arrived before time.",
    date: "Recent customer",
  },
  {
    id: 3,
    name: "Rahul Mehta",
    rating: 4,
    comment:
      "Good service and transparent pricing. The booking process was simple and convenient.",
    date: "Recent customer",
  },
];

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
            rating >= star
              ? "fill-brand-gold text-brand-gold"
              : "text-slate-300"
          }
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(defaultReviews);
  const [form, setForm] = useState({
    name: "",
    rating: 0,
    comment: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedReviews = localStorage.getItem("limoCabReviews");

    if (savedReviews) {
      try {
        setReviews(JSON.parse(savedReviews));
      } catch {
        localStorage.removeItem("limoCabReviews");
      }
    }
  }, []);

  const updateField = (event) => {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }));
  };

  const submitReview = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.comment.trim() || !form.rating) {
      setMessage("Please enter your name, rating and comment.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: form.name.trim(),
      rating: Number(form.rating),
      comment: form.comment.trim(),
      date: "Just now",
    };

    const updatedReviews = [newReview, ...reviews];

    setReviews(updatedReviews);
    localStorage.setItem("limoCabReviews", JSON.stringify(updatedReviews));

    setForm({
      name: "",
      rating: 0,
      comment: "",
    });

    setMessage("Thank you! Your review has been added.");
  };

  const averageRating =
    reviews.length > 0
      ? (
        reviews.reduce((total, review) => total + review.rating, 0) /
        reviews.length
      ).toFixed(1)
      : "0.0";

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
                            {review.date}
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
                  required
                />
              </label>

              <RatingStars
                interactive
                value={form.rating}
                onChange={(rating) =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    rating,
                  }))
                }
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
                  >
                    {message}
                  </motion.p>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="btn-primary w-full"
              >
                <Send size={17} />
                Submit review
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}