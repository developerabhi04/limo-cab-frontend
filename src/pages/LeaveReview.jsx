import {
    CheckCircle2,
    Send,
    ShieldAlert,
    Star,
} from "lucide-react";

import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";

import Seo from "../components/Seo";
import {
    createReview,
    verifyReviewToken,
} from "../services/reviewService";


function RatingStars({ value, onChange }) {
    return (
        <div
            className="flex gap-1"
            role="radiogroup"
            aria-label="Choose a rating from one to five stars"
        >
            {[1, 2, 3, 4, 5].map((star) => (
                <button
                    key={star}
                    type="button"
                    onClick={() => onChange(star)}
                    aria-label={`${star} star${star > 1 ? "s" : ""}`}
                    className="rounded-lg p-1 transition hover:bg-brand-gold/10"
                >
                    <Star
                        size={30}
                        className={
                            value >= star
                                ? "fill-brand-gold text-brand-gold"
                                : "text-slate-300"
                        }
                    />
                </button>
            ))}
        </div>
    );
}


export default function LeaveReview() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token") || "";

    const [booking, setBooking] = useState(null);
    const [isVerifying, setIsVerifying] = useState(true);
    const [verifyError, setVerifyError] = useState("");

    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [submitted, setSubmitted] = useState(false);


    useEffect(() => {
        let ignore = false;

        async function verifyToken() {
            if (!token) {
                setVerifyError("This review link is missing or invalid.");
                setIsVerifying(false);
                return;
            }

            try {
                const data = await verifyReviewToken(token);

                if (!ignore) {
                    setBooking(data);
                }
            } catch (error) {
                if (!ignore) {
                    setVerifyError(
                        error.message ||
                        "This review link is invalid, expired, or already used."
                    );
                }
            } finally {
                if (!ignore) {
                    setIsVerifying(false);
                }
            }
        }

        verifyToken();

        return () => {
            ignore = true;
        };
    }, [token]);


    async function handleSubmit(event) {
        event.preventDefault();

        if (!rating) {
            setSubmitError("Please select a rating.");
            return;
        }

        if (comment.trim().length < 3) {
            setSubmitError(
                "Please write at least a few words about your ride."
            );
            return;
        }

        if (!booking?.name) {
            setSubmitError("Booking information is missing.");
            return;
        }

        try {
            setIsSubmitting(true);
            setSubmitError("");

            await createReview({
                token,
                name: booking.name,
                rating,
                comment: comment.trim(),
            });

            setSubmitted(true);
        } catch (error) {
            setSubmitError(
                error.message ||
                "Your review could not be submitted. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <>
            <Seo
                title="Leave a Review"
                description="Share your completed LimoCab ride experience."
                path="/leave-review"
            />

            <section className="section-space min-h-[70vh] bg-slate-50">
                <div className="container-page">
                    <div className="mx-auto max-w-lg">

                        {isVerifying && (
                            <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
                                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-brand-gold" />

                                <p className="mt-4 text-sm text-slate-500">
                                    Verifying your completed booking...
                                </p>
                            </div>
                        )}

                        {!isVerifying && verifyError && (
                            <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
                                <ShieldAlert
                                    size={42}
                                    className="mx-auto text-red-400"
                                />

                                <h1 className="mt-5 text-2xl font-extrabold text-brand-navy">
                                    Review link unavailable
                                </h1>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    {verifyError}
                                </p>

                                <Link
                                    to="/"
                                    className="mt-7 inline-flex rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-brand-gold"
                                >
                                    Back to homepage
                                </Link>
                            </div>
                        )}

                        {!isVerifying && !verifyError && submitted && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="rounded-3xl bg-white p-10 text-center shadow-soft"
                            >
                                <CheckCircle2
                                    size={44}
                                    className="mx-auto text-brand-gold"
                                />

                                <h1 className="mt-5 text-2xl font-extrabold text-brand-navy">
                                    Thank you for your feedback!
                                </h1>

                                <p className="mt-3 text-sm leading-7 text-slate-500">
                                    Your review has been submitted successfully. This review
                                    link cannot be used again.
                                </p>

                                <Link
                                    to="/"
                                    className="mt-7 inline-flex rounded-xl bg-brand-navy px-5 py-3 text-sm font-bold text-brand-gold"
                                >
                                    Back to homepage
                                </Link>
                            </motion.div>
                        )}

                        {!isVerifying && !verifyError && !submitted && booking && (
                            <div className="rounded-3xl bg-white p-8 shadow-soft sm:p-10">
                                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold">
                                    Verified completed ride
                                </p>

                                <h1 className="mt-3 text-2xl font-extrabold text-brand-navy">
                                    Hi {booking.name}, how was your ride?
                                </h1>

                                <p className="mt-3 text-sm leading-6 text-slate-500">
                                    {booking.pickup} → {booking.drop}
                                    {booking.vehicleName && ` · ${booking.vehicleName}`}
                                </p>

                                <form
                                    onSubmit={handleSubmit}
                                    className="mt-8 space-y-6"
                                >
                                    <div>
                                        <label className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600">
                                            Your rating
                                        </label>

                                        <RatingStars
                                            value={rating}
                                            onChange={(value) => {
                                                setRating(value);
                                                setSubmitError("");
                                            }}
                                        />

                                        <p className="mt-2 text-xs text-slate-500">
                                            {rating
                                                ? `${rating} out of 5 stars selected`
                                                : "Select your rating"}
                                        </p>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="review-comment"
                                            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
                                        >
                                            Your comment
                                        </label>

                                        <textarea
                                            id="review-comment"
                                            value={comment}
                                            onChange={(event) => {
                                                setComment(event.target.value);
                                                setSubmitError("");
                                            }}
                                            rows={5}
                                            maxLength={1000}
                                            placeholder="Tell us about your completed ride..."
                                            className="input-control resize-none"
                                            disabled={isSubmitting}
                                            required
                                        />

                                        <p className="mt-1 text-right text-xs text-slate-400">
                                            {comment.length}/1000
                                        </p>
                                    </div>

                                    {submitError && (
                                        <p
                                            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600"
                                            role="alert"
                                        >
                                            {submitError}
                                        </p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="btn-primary flex w-full items-center justify-center gap-2 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        <Send size={17} />

                                        {isSubmitting
                                            ? "Submitting..."
                                            : "Submit verified review"}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </>
    );
}