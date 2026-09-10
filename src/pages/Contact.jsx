import { Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const submitForm = (event) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Reach out and connect"
        title="Contact our team"
        description="Have a question, corporate requirement or special travel request? We are happy to help."
      />

      <section className="section-space">
        <div className="container-page grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <div className="rounded-3xl bg-brand-navy p-7 text-white sm:p-9">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Contact details
            </p>

            <h2 className="mt-4 text-3xl font-extrabold">
              Let’s plan your journey
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              Contact us for bookings, corporate travel, outstation trips,
              monthly rentals or any special requirement.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href="tel:+918383898994"
                className="flex gap-4 hover:text-orange-300"
              >
                <Phone className="text-orange-300" />
                <span>
                  <span className="block text-xs text-slate-400">Phone</span>
                  <span className="mt-1 block font-bold">+91 8383 8989 94</span>
                </span>
              </a>

              <a
                href="mailto:info@limocabservices.com"
                className="flex gap-4 hover:text-orange-300"
              >
                <Mail className="text-orange-300" />
                <span>
                  <span className="block text-xs text-slate-400">Email</span>
                  <span className="mt-1 block font-bold">
                    info@limocabservices.com
                  </span>
                </span>
              </a>

              <div className="flex gap-4">
                <MapPin className="text-orange-300" />
                <span>
                  <span className="block text-xs text-slate-400">Office</span>
                  <span className="mt-1 block font-bold">
                    Gurugram, Haryana, India
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-5 shadow-soft sm:p-9">
            {sent ? (
              <div className="py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                  ✓
                </div>
                <h2 className="mt-5 text-2xl font-extrabold">
                  Message received
                </h2>
                <p className="mt-3 text-slate-500">
                  Our team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={submitForm}>
                <h2 className="text-2xl font-extrabold">Send us a message</h2>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Your name
                    </span>
                    <input className="input-control" required />
                  </label>

                  <label>
                    <span className="mb-2 block text-sm font-bold">
                      Phone number
                    </span>
                    <input className="input-control" required />
                  </label>

                  <label className="sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold">
                      Email address
                    </span>
                    <input type="email" className="input-control" required />
                  </label>

                  <label className="sm:col-span-2">
                    <span className="mb-2 block text-sm font-bold">
                      How can we help?
                    </span>
                    <textarea
                      rows="5"
                      className="input-control resize-none"
                      required
                    />
                  </label>
                </div>

                <button type="submit" className="btn-primary mt-6">
                  <Send size={17} />
                  Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
