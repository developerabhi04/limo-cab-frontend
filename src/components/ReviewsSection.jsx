import {
  ArrowUpRight,
  ExternalLink,
  MessageSquareText,
  Star,
} from "lucide-react";

const GOOGLE_REVIEW_URL =
  "https://maps.app.goo.gl/4RPCzWjEMb5zh4iY8";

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

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-12 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-navy/5 blur-3xl"
      />

      <div className="container-page relative z-10">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-gold/20 bg-brand-gold/10 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-gold">
            <MessageSquareText size={15} aria-hidden="true" />
            Share your experience
          </div>

          <h2
            id="reviews-heading"
            className="mt-5 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl"
          >
            How was your LimoCab journey?
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-500">
            Your feedback matters. Share your honest experience on Google
            and help other passengers plan their next journey.
          </p>
        </div>

        {/* Google review card */}
        <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
          <div className="grid md:grid-cols-[0.85fr_1.15fr]">
            {/* Brand panel */}
            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-brand-navy px-7 py-10 text-center sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full border-[26px] border-brand-gold/10"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full border-[28px] border-white/5"
              />

              <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-white shadow-lg">
                <GoogleIcon className="h-12 w-12" />
              </div>

              <p className="relative mt-5 text-2xl font-extrabold text-white">
                Google Reviews
              </p>

              {/* Decorative stars, not a claimed business rating */}
              <div
                aria-hidden="true"
                className="relative mt-4 flex items-center gap-1.5"
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={23}
                    className="fill-brand-gold text-brand-gold"
                  />
                ))}
              </div>

              <p className="relative mt-4 max-w-xs text-sm leading-6 text-slate-300">
                Tell us about your ride.
                <br />
                Every honest review makes a difference.
              </p>
            </div>

            {/* Review action */}
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">
                <MessageSquareText size={16} aria-hidden="true" />
                We value your feedback
              </div>

              <h3 className="mt-4 text-2xl font-extrabold leading-tight text-brand-navy sm:text-3xl">
                A few words.
                <br />
                A meaningful difference.
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Let us know about your driver, vehicle, comfort, and overall
                journey. Use the button below to share your feedback on
                Google.
              </p>

              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Write a Google review, opens in a new tab"
                className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-brand-navy px-5 py-4 text-sm font-bold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-4 motion-reduce:transition-none"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white">
                  <GoogleIcon className="h-5 w-5" />
                </span>

                Write a Google review

                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none motion-reduce:transition-none"
                />
              </a>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-400">
                <ExternalLink size={12} aria-hidden="true" />
                Opens Google in a new tab
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}