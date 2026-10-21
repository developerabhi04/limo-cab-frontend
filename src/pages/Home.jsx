import {
  ArrowRight,
  BadgeIndianRupee,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  Map,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import { useRef } from "react";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";
import ReviewsSection from "../components/ReviewsSection";
import SearchBox from "../components/SearchBox";
import SectionTitle from "../components/SectionTitle";
import Seo from "../components/Seo";
import TiltCard from "../components/TiltCard";
import { cars } from "../data/cars";
import BlogPreview from "../components/BlogPreview";
import Gallery from "../components/Gallery";
import { OurPartners } from "../components/OurPartners";
import PopularRoutes from "../components/PopularRoutes";
import RoadBanner from "../components/RoadBanner";
import BottomContactCards from "../components/BottomContactCards";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    text: "On-time pickup and drop service for a stress-free airport journey.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Travel",
    text: "Professional transportation for employees, guests and executives.",
  },
  {
    icon: Map,
    title: "Outstation Trips",
    text: "Comfortable one-way and round-trip travel across North India.",
  },
  {
    icon: Users,
    title: "Events & Groups",
    text: "Reliable vehicles for weddings, events, tours and group travel.",
  },
];

const reasons = [
  "Professional and verified drivers",
  "Clean and well-maintained vehicles",
  "Transparent pricing with no surprises",
  "24/7 customer support",
];

const stats = [
  { value: 25000, suffix: "+", label: "Rides completed" },
  { value: 178, suffix: "", label: "Awards received" },
  { value: 76000, suffix: "+", label: "Social mentions" },
  { value: 4.9, suffix: "★", label: "Average rating", isDecimal: true },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

/* 3D floating hero image that tilts with the mouse */
function HeroImage() {
  const wrapperRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-50, 50], [12, -12]);
  const rotateY = useTransform(mx, [-50, 50], [-12, 12]);

  const handleMove = (e) => {
    const rect = wrapperRef.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 100 - 50);
    my.set(((e.clientY - rect.top) / rect.height) * 100 - 50);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div className="hidden lg:block" style={{ perspective: 1200 }}>
      <motion.div
        ref={wrapperRef}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="ml-auto max-w-md rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf1sazDwRMW4L_2T79rN52vz4gWrRsqOzKhkDBsLp94u6vX_gdhU0Fd0D4&s=10"
          alt="Premium Toyota Innova"
          className="h-[450px] w-full rounded-[1.5rem] object-cover"
          style={{ transform: "translateZ(30px)" }}
        />
      </motion.div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const blobY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <>
      <Seo
        title="Gurugram & Delhi NCR Taxi | Limo Cab Service"
        description="Book LimoCab for airport transfers, local rides, corporate travel and outstation taxi journeys in Gurugram and Delhi NCR. Request a fare estimate."
        path="/"
      />

      <section
        ref={heroRef}
        className="relative overflow-visible bg-brand-navy"
      >
        {/* Background photo */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2000&q=80"
            alt="Premium cab ready for a journey"
            className="h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />

          {/* Gradient overlay for readability + brand color */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
        </div>

        {/* Decorative glow blobs */}
        <motion.div
          style={{ y: blobY }}
          className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-orange/30 blur-3xl"
        />
        <motion.div
          style={{ y: blobY }}
          className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl"
        />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl animate-blob" />

        <div className="container-page relative z-10 grid min-h-[620px] items-center gap-10 py-16 sm:min-h-[680px] sm:py-20 lg:min-h-[680px] lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-2xl text-white"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-200 backdrop-blur-sm"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-brand-orange" />
              Premium cab service in Delhi NCR
            </motion.div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.12] sm:text-5xl md:text-6xl">
              Cab Service in Gurugram
              <span className="block bg-gradient-to-r from-brand-orange via-orange-400 to-orange-300 bg-clip-text text-transparent">
                & Delhi NCR
              </span>
            </h1>

            <p className="mt-4 text-lg font-semibold text-orange-200">
              Your journey, our responsibility.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Request airport transfers, local rides, corporate travel and
              outstation cab bookings with LimoCab. Share your pickup location,
              destination and travel date to check vehicle availability and
              receive a fare estimate.
            </p>



            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/booking" className="shadow-xl shadow-orange-500/30">
                Book a Cab
              </Button>
              <Button to="/fleet" variant="secondary">
                Explore Fleet
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 text-sm text-slate-200 min-[420px]:grid-cols-3 min-[420px]:gap-3 sm:mt-10 sm:gap-6">
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-orange-300" size={19} />
                Safe rides
              </span>
              <span className="flex items-center gap-2">
                <Clock3 className="text-orange-300" size={19} />
                Available 24/7
              </span>
              <span className="flex items-center gap-2">
                <BadgeIndianRupee className="text-orange-300" size={19} />
                Fair pricing
              </span>
            </div>
          </motion.div>

          <HeroImage />
        </div>

        <div className="container-page relative z-20 -mb-32 sm:-mb-24 lg:-mb-20">
          <SearchBox />
        </div>
      </section>

      <section className="section-space pt-48 sm:pt-40 lg:pt-36">
        <div className="container-page">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mb-12 grid grid-cols-2 gap-6 rounded-3xl bg-brand-navy p-6 text-white sm:grid-cols-4 sm:p-10"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <p className="text-3xl font-extrabold text-brand-orange sm:text-4xl">
                  {stat.isDecimal ? (
                    <>
                      {stat.value}
                      {stat.suffix}
                    </>
                  ) : (
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  )}
                </p>
                <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <SectionTitle
            eyebrow="Why choose us"
            title="Travel with comfort and confidence"
            description="From a quick airport transfer to a long outstation journey, we make every ride easy to book and comfortable to complete."
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: ShieldCheck,
                title: "Trusted Drivers",
                text: "Verified and professional drivers for every journey.",
              },
              {
                icon: Clock3,
                title: "Always On Time",
                text: "Punctual pickup with live customer assistance.",
              },
              {
                icon: BadgeIndianRupee,
                title: "Clear Pricing",
                text: "Know your estimated fare before confirming.",
              },
              {
                icon: Users,
                title: "Every Group",
                text: "Cars and travellers for personal or business trips.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <motion.div key={item.title} variants={fadeUp}>
                  <TiltCard className="group p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-brand-orange transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                      <Icon size={24} />
                    </div>

                    <h3 className="text-lg font-extrabold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-500">
                      {item.text}
                    </p>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="bg-brand-cream section-space">
        <div className="container-page">
          <SectionTitle
            eyebrow="Our services"
            title="Everything you need for a better journey"
            description="Choose a service designed around your destination, schedule and travel requirements."
          />

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div key={service.title} variants={fadeUp}>
                  <TiltCard className="group shadow-sm">
                    <Link to="/services" className="block p-6">
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange to-orange-500 text-white shadow-lg shadow-orange-200 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                        <Icon size={27} />
                      </div>

                      <h3 className="text-lg font-extrabold">{service.title}</h3>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {service.text}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">
                        Learn more
                        <ArrowRight
                          size={17}
                          className="transition group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </TiltCard>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-space">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Explore our fleet
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              The right car for every kind of trip
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Select an economical sedan, a spacious SUV, a group traveller or a
              premium executive car. Our fleet is maintained for a clean and
              comfortable experience.
            </p>

            <ul className="mt-7 space-y-3">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-700"
                >
                  <CheckCircle2 size={19} className="text-brand-orange" />
                  {reason}
                </li>
              ))}
            </ul>

            <Button to="/fleet" className="mt-8">
              View all vehicles
              <ArrowRight size={18} />
            </Button>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
            className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2"
          >
            {cars.slice(0, 4).map((car) => (
              <motion.div
                key={car.id}
                variants={fadeUp}
                whileHover={{ scale: 1.04, rotate: -1 }}
                transition={{ type: "spring", stiffness: 250, damping: 18 }}
                className="group overflow-hidden rounded-2xl shadow-sm hover:shadow-xl"
              >
                <img
                  src={car.image}
                  alt={car.name}
                  className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-110 min-[420px]:h-44 sm:h-56"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Gallery limit={5} />

      <OurPartners />

      <ReviewsSection />

      <BlogPreview />

      <RoadBanner />

      <PopularRoutes />

      <BottomContactCards />



      <section className="relative overflow-hidden bg-brand-navy section-space text-white">
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
        />

        <div className="container-page relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Ready when you are
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Need a cab today?
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-300">
              Schedule your ride in minutes and let our professional team take
              care of the rest.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Button to="/booking" className="shadow-xl shadow-orange-500/30">
              Start booking
              <ArrowRight size={18} />
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}