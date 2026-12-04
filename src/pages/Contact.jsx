import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "../components/PageHeader";
import { createContactMessage } from "../services/contactService";
import {
  BUSINESS,
  telHref,
  displayPhone,
  fullAddress,
} from "../data/business";


const initialForm = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};


const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
  `${BUSINESS.name}, ${fullAddress}`
)}&output=embed`;


function FieldError({ id, message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1 text-xs text-red-500"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}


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
      nextErrors.subject = "Please select a subject.";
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
    setErrors({});


    const contactData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    };


    try {
      await createContactMessage(contactData);


      setSubmitted(true);
      setForm(initialForm);
    } catch (error) {
      setErrors({
        form: error.message || "Message could not be sent. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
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
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-6"
            >
              <div className="rounded-3xl border border-brand-gold/15 bg-brand-navy p-7 text-white sm:p-9">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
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
                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-gold">
                      <Phone size={19} />
                    </span>


                    <span>
                      <span className="block text-xs text-slate-400">
                        Call us
                      </span>
                      <a
                        href={telHref(BUSINESS.phonePrimary)}
                        className="mt-1 block font-bold transition hover:text-brand-gold"
                      >
                        {displayPhone(BUSINESS.phonePrimary)}
                      </a>
                      <a
                        href={telHref(BUSINESS.phoneSecondary)}
                        className="mt-1 block font-bold transition hover:text-brand-gold"
                      >
                        {displayPhone(BUSINESS.phoneSecondary)}
                      </a>
                    </span>
                  </div>


                  <motion.a
                    whileHover={{ x: 4 }}
                    href={`mailto:${BUSINESS.email}`}
                    className="group flex gap-4 transition hover:text-brand-gold"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-gold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Mail size={19} />
                    </span>


                    <span>
                      <span className="block text-xs text-slate-400">
                        Email us
                      </span>
                      <span className="mt-1 block break-all font-bold">
                        {BUSINESS.email}
                      </span>
                    </span>
                  </motion.a>


                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-gold">
                      <MapPin size={19} />
                    </span>


                    <span>
                      <span className="block text-xs text-slate-400">
                        Office address
                      </span>
                      <span className="mt-1 block font-bold leading-6">
                        {fullAddress}
                      </span>
                    </span>
                  </div>


                  <div className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-gold">
                      <Clock3 size={19} />
                    </span>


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
                  src={mapSrc}
                  className="h-[320px] w-full border-0 sm:h-[380px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </motion.div>


            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="card-elevated p-5 sm:p-9"
            >
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="flex min-h-[520px] flex-col items-center justify-center text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-brand-navy"
                    >
                      <CheckCircle2 size={34} />
                    </motion.div>


                    <h2 className="mt-6 text-2xl font-extrabold text-brand-navy">
                      Message received
                    </h2>


                    <p className="mt-3 max-w-sm leading-7 text-slate-500">
                      Thank you for contacting Limo Cab Service. Our team will
                      contact you shortly.
                    </p>


                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-primary mt-7"
                    >
                      Send another message
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
                        Send an enquiry
                      </p>


                      <h2 className="mt-3 text-3xl font-extrabold text-brand-navy">
                        How can we help?
                      </h2>


                      <p className="mt-3 leading-7 text-slate-500">
                        Fill out the form and our travel coordinator will get back
                        to you.
                      </p>
                    </div>


                    {errors.form && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700"
                        role="alert"
                      >
                        {errors.form}
                      </motion.div>
                    )}


                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="name"
                            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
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
                            className={`input-control ${errors.name ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={
                              errors.name ? "name-error" : undefined
                            }
                          />


                          <FieldError id="name-error" message={errors.name} />
                        </div>


                        <div>
                          <label
                            htmlFor="phone"
                            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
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
                            className={`input-control ${errors.phone ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={
                              errors.phone ? "phone-error" : undefined
                            }
                          />


                          <FieldError id="phone-error" message={errors.phone} />
                        </div>
                      </div>


                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="email"
                            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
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
                            className={`input-control ${errors.email ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? "email-error" : undefined
                            }
                          />


                          <FieldError id="email-error" message={errors.email} />
                        </div>


                        <div>
                          <label
                            htmlFor="subject"
                            className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
                          >
                            Subject
                          </label>


                          <select
                            id="subject"
                            name="subject"
                            value={form.subject}
                            onChange={updateField}
                            className={`input-control appearance-none ${errors.subject ? "border-red-400" : ""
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
                            <option value="corporate">Corporate travel</option>
                            <option value="monthly-rental">
                              Monthly car rental
                            </option>
                            <option value="other">Other enquiry</option>
                          </select>


                          <FieldError id="subject-error" message={errors.subject} />
                        </div>
                      </div>


                      <div>
                        <label
                          htmlFor="message"
                          className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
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
                          className={`input-control resize-none ${errors.message ? "border-red-400" : ""
                            }`}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? "message-error" : undefined
                          }
                        />


                        <FieldError id="message-error" message={errors.message} />
                      </div>


                      <motion.button
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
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
                      </motion.button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}