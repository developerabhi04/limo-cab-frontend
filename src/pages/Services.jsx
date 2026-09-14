import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageHeader from "../components/PageHeader";
import Seo from "../components/Seo";
import TiltCard from "../components/TiltCard";
import Button from "../components/Button";
import { services } from "../data/services";

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services - Airport, Corporate, Outstation & Luxury Cabs"
        description="Explore LimoCab services for airport transfers, corporate taxi requirements, outstation travel, events, weddings, monthly rentals and luxury car bookings in Delhi NCR."
        keywords="airport transfer Gurugram, corporate cab service, outstation cab rental, luxury car rental Delhi, monthly cab rental"
        path="/services"
      />

      <PageHeader
        eyebrow="Our services"
        title="A service for every journey"
        description="From everyday office travel to premium events and long-distance tours, choose the service that fits your plan."
      />

      <section className="section-space relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-brand-gold/10 blur-3xl animate-blob-slow" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-brand-navy/5 blur-3xl animate-blob" />

        <div className="container-page relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div key={service.id} variants={fadeUp}>
                  <TiltCard className="group flex h-full flex-col p-7">
                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-brand-gold shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={27} />
                    </div>

                    <h2 className="text-xl font-extrabold text-brand-navy">
                      {service.title}
                    </h2>

                    <p className="mt-3 leading-7 text-slate-500">
                      {service.text}
                    </p>

                    <div className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                      {service.points.map((point) => (
                        <p
                          key={point}
                          className="flex items-center gap-2 text-sm font-semibold text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-brand-gold"
                          />
                          {point}
                        </p>
                      ))}
                    </div>

                    <Link
                      to={`/services/${service.id}`}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-brand-navy transition hover:text-brand-gold"
                    >
                      Explore service
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-navy section-space text-center text-white">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-brand-gold/15 blur-3xl"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="container-page relative z-10"
        >
          <div className="mx-auto max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
              Need assistance?
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Not sure which service you need?
            </h2>

            <p className="mt-4 leading-7 text-slate-300">
              Tell us about your journey and our team will suggest the best
              vehicle and booking option.
            </p>
          </div>

          <Button to="/contact" className="mt-8">
            Talk to our team
          </Button>
        </motion.div>
      </section>
    </>
  );
}