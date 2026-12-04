import { Award, CheckCircle2, HeartHandshake, ShieldCheck, Target } from "lucide-react";
import { motion } from "framer-motion";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";


const values = [
  {
    icon: Target,
    title: "Our mission",
    text: "To make every journey comfortable, punctual and dependable.",
  },
  {
    icon: HeartHandshake,
    title: "Our promise",
    text: "To treat every passenger with care and provide honest service.",
  },
  {
    icon: Award,
    title: "Our standard",
    text: "Clean cars, trained drivers and responsive customer support.",
  },
];


// Only claims the owner can prove.
// If a real Google rating or registration year can be shown, add it here with its source.
const highlights = [
  { value: "24/7", label: "Bookings & support" },
  { value: "Delhi NCR", label: "Local & outstation" },
  { value: "6", label: "Vehicle types" },
];


const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};


const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};


export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Limo Cab"
        title="Travel experts you can trust"
        description="We provide reliable transportation for individuals, families, businesses and travellers across Delhi NCR and beyond."
      />


      <section className="section-space">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative"
          >
            <div className="overflow-hidden rounded-3xl border border-brand-gold/15 shadow-elevated">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                src="https://res.cloudinary.com/sg4ddlhz/image/upload/v1791821360/WhatsApp_Image_2026-10-11_at_10.44.32_AM_1.jpg"
                alt="Limo Cab vehicle"
                loading="lazy"
                decoding="async"
                className="h-[460px] w-full object-cover"
              />
            </div>


            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl border border-brand-gold/15 bg-white p-4 shadow-elevated sm:left-10 sm:right-10"
            >
              {highlights.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex-1 text-center ${index !== 0 ? "border-l border-slate-100" : ""
                    }`}
                >
                  <p className="text-lg font-extrabold text-brand-navy sm:text-xl">
                    {item.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-semibold text-slate-500">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>


          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:pt-6"
          >
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
              About our company
            </p>


            <h2 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Reliable rides across Delhi NCR
            </h2>


            <p className="mt-5 leading-8 text-slate-500">
              Limo Cab Service was created to make private transport simple,
              comfortable and dependable. We serve airport transfers, local city
              travel, corporate transportation, events and outstation journeys.
            </p>


            <p className="mt-4 leading-8 text-slate-500">
              Our team combines experienced drivers, well-maintained vehicles
              and responsive customer support so you can focus on your journey.
            </p>


            <div className="mt-7 space-y-3">
              {[
                "Serving Delhi NCR and major destinations",
                "Vehicles for personal and corporate travel",
                "Local, airport and outstation booking options",
              ].map((item) => (
                <p
                  key={item}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-brand-gold" />
                  {item}
                </p>
              ))}
            </div>


            <Button to="/booking" className="mt-8">
              Plan your journey
            </Button>
          </motion.div>
        </div>
      </section>


      <section className="section-space bg-brand-cream">
        <div className="container-page">
          <SectionTitle
            eyebrow="What guides us"
            title="Built around your comfort"
            description="Our service is designed around the needs of modern passengers and businesses."
          />


          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="mt-12 grid gap-5 md:grid-cols-3"
          >
            {values.map((item) => {
              const Icon = item.icon;


              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                  className="card-elevated group p-7"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-navy text-brand-gold transition-transform duration-300 group-hover:rotate-6">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-extrabold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-500">{item.text}</p>
                </motion.div>
              );
            })}
          </motion.div>


          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="mt-10 flex items-center gap-4 rounded-2xl border border-brand-gold/15 bg-white p-5 sm:p-6"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
              <ShieldCheck size={24} />
            </div>
            <p className="text-sm leading-6 text-slate-600">
              Our drivers are experienced professionals, and we aim to give
              every ride the same standard of safety and comfort.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}