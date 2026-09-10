import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "../components/PageHeader";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s()]{8,}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please enter your message.";
    } else if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);

    // Temporary frontend-only submission.
    // Later, replace this with a POST request to Django.
    await new Promise((resolve) => setTimeout(resolve, 800));

    setIsSubmitting(false);
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <>
      <PageHeader
        eyebrow="Reach out and connect"
        title="Contact our team"
        description="Have a question, corporate requirement or special travel request? Our team is ready to help."
      />

      <section className="section-space">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-6">
              <div className="rounded-3xl bg-brand-navy p-7 text-white sm:p-9">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
                  Get in touch
                </p>

                <h2 className="mt-4 text-3xl font-extrabold">
                  Let&apos;s plan your journey
                </h2>

                <p className="mt-5 leading-7 text-slate-300">
                  Contact us for local rides, airport transfers, outstation
                  trips, corporate travel, monthly rentals or luxury cars.
                </p>

                <div className="mt-8 space-y-5">
                  <a
                    href="tel:+918383898994"
                    className="flex gap-4 transition hover:text-orange-300"
                  >
                    <Phone
                      size={21}
                      className="mt-1 shrink-0 text-orange-300"
                    />

                    <span>
                      <span className="block text-xs text-slate-400">
                        Call us
                      </span>
                      <span className="mt-1 block font-bold">
                        +91 8383 8989 94
                      </span>
                    </span>
                  </a>

                  <a
                    href="mailto:info@limocabservices.com"
                    className="flex gap-4 transition hover:text-orange-300"
                  >
                    <Mail
                      size={21}
                      className="mt-1 shrink-0 text-orange-300"
                    />

                    <span>
                      <span className="block text-xs text-slate-400">
                        Email us
                      </span>
                      <span className="mt-1 block break-all font-bold">
                        info@limocabservices.com
                      </span>
                    </span>
                  </a>

                  <div className="flex gap-4">
                    <MapPin
                      size={21}
                      className="mt-1 shrink-0 text-orange-300"
                    />

                    <span>
                      <span className="block text-xs text-slate-400">
                        Office address
                      </span>
                      <span className="mt-1 block font-bold leading-6">
                        Plot No. 1622, DLF Phase IV,
                        <br />
                        Opposite Galleria Market,
                        <br />
                        Gurugram, Haryana 122002
                      </span>
                    </span>
                  </div>

                  <div className="flex gap-4">
                    <Clock3
                      size={21}
                      className="mt-1 shrink-0 text-orange-300"
                    />

                    <span>
                      <span className="block text-xs text-slate-400">
                        Working hours
                      </span>
                      <span className="mt-1 block font-bold">
                        Available 24 hours, 7 days a week
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft">
                <iframe
                  title="Limo Cab Service office location"
                  src="https://www.google.com/maps?q=Galleria+Market+Gurugram&output=embed"
                  className="h-[320px] w-full border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft sm:p-9">
              {submitted ? (
                <div
                  className="flex min-h-[520px] flex-col items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 size={34} />
                  </div>

                  <h2 className="mt-6 text-2xl font-extrabold text-brand-dark">
                    Message received
                  </h2>

                  <p className="mt-3 max-w-sm leading-7 text-slate-500">
                    Thank you for contacting Limo Cab Service. Our team will
                    contact you shortly.
                  </p>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-primary mt-7"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
                      Send an enquiry
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-brand-dark">
                      How can we help?
                    </h2>

                    <p className="mt-3 leading-7 text-slate-500">
                      Fill out the form and our travel coordinator will get back
                      to you.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-2 block text-sm font-bold text-slate-700"
                        >
                          Full name
                        </label>

                        <input
                          id="name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={updateField}
                          placeholder="Enter your name"
                          className={`input-control ${errors.name ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                        />

                        {errors.name && (
                          <p
                            id="name-error"
                            className="mt-1 text-xs text-red-600"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-bold text-slate-700"
                        >
                          Phone number
                        </label>

                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={updateField}
                          placeholder="+91 98765 43210"
                          className={`input-control ${errors.phone ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? "phone-error" : undefined
                          }
                        />

                        {errors.phone && (
                          <p
                            id="phone-error"
                            className="mt-1 text-xs text-red-600"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-bold text-slate-700"
                        >
                          Email address
                        </label>

                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="you@example.com"
                          className={`input-control ${errors.email ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                        />

                        {errors.email && (
                          <p
                            id="email-error"
                            className="mt-1 text-xs text-red-600"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="subject"
                          className="mb-2 block text-sm font-bold text-slate-700"
                        >
                          Subject
                        </label>

                        <select
                          id="subject"
                          name="subject"
                          value={form.subject}
                          onChange={updateField}
                          className={`input-control ${errors.subject ? "border-red-500" : ""
                            }`}
                          aria-invalid={Boolean(errors.subject)}
                          aria-describedby={
                            errors.subject ? "subject-error" : undefined
                          }
                        >
                          <option value="">Select a subject</option>
                          <option value="local-ride">Local cab booking</option>
                          <option value="airport-transfer">
                            Airport transfer
                          </option>
                          <option value="outstation">
                            Outstation journey
                          </option>
                          <option value="corporate">
                            Corporate travel
                          </option>
                          <option value="monthly-rental">
                            Monthly car rental
                          </option>
                          <option value="other">Other enquiry</option>
                        </select>

                        {errors.subject && (
                          <p
                            id="subject-error"
                            className="mt-1 text-xs text-red-600"
                          >
                            {errors.subject}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-sm font-bold text-slate-700"
                      >
                        Your message
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        rows="6"
                        value={form.message}
                        onChange={updateField}
                        placeholder="Tell us about your journey or requirement..."
                        className={`input-control resize-none ${errors.message ? "border-red-500" : ""
                          }`}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                      />

                      {errors.message && (
                        <p
                          id="message-error"
                          className="mt-1 text-xs text-red-600"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      {isSubmitting ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send size={17} />
                          Send message
                        </>
                      )}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}