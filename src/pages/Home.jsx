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
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

import Button from "../components/Button";
import ReviewsSection from "../components/ReviewsSection";
import SearchBox from "../components/SearchBox";
import SectionTitle from "../components/SectionTitle";
import Seo from "../components/Seo";
import TiltCard from "../components/TiltCard";
import BlogPreview from "../components/BlogPreview";
import Gallery from "../components/Gallery";
import { OurPartners } from "../components/OurPartners";
import PopularRoutes from "../components/PopularRoutes";
import RoadBanner from "../components/RoadBanner";
import BottomContactCards from "../components/BottomContactCards";

import { cars } from "../data/cars";

const HERO_BACKGROUND_IMAGE =
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2000&q=80";

const HERO_VEHICLE_IMAGE =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf1sazDwRMW4L_2T79rN52vz4gWrRsqOzKhkDBsLp94u6vX_gdhU0Fd0D4&s=10";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    text: "Share your flight schedule and pickup details to plan an airport transfer.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Travel",
    text: "Discuss transportation requirements for employees, guests and business journeys.",
  },
  {
    icon: Map,
    title: "Outstation Trips",
    text: "Request a quote for a one-way journey or a planned return itinerary.",
  },
  {
    icon: Users,
    title: "Events & Groups",
    text: "Share your group size, luggage needs and schedule for a suitable vehicle enquiry.",
  },
];

const reasons = [
  "Discuss vehicle options before booking",
  "Share passenger and luggage requirements",
  "Request a fare estimate before confirmation",
  "Plan pickup and return arrangements",
];

const serviceCategories = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Plan your airport pickup or drop.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Travel",
    description: "Discuss employee and business transport.",
  },
  {
    icon: Map,
    title: "Outstation Trips",
    description: "Request a quote for your journey.",
  },
  {
    icon: Users,
    title: "Group Travel",
    description: "Share passenger and luggage requirements.",
  },
];

const travelFeatures = [
  {
    icon: ShieldCheck,
    title: "Journey Planning",
    text: "Share your pickup, destination and timing requirements with our team.",
  },
  {
    icon: Clock3,
    title: "Scheduled Pickups",
    text: "Discuss your preferred pickup time and any required arrival time.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Fare Estimates",
    text: "Request a price breakdown before confirming your booking.",
  },
  {
    icon: Users,
    title: "Vehicle Options",
    text: "Tell us your passenger count and luggage needs to check suitable options.",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function HeroImage({ reducedMotion }) {
  const wrapperRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-50, 50], [8, -8]);
  const rotateY = useTransform(mouseX, [-50, 50], [-8, 8]);

  function handlePointerMove(event) {
    if (
      reducedMotion ||
      event.pointerType !== "mouse" ||
      !wrapperRef.current
    ) {
      return;
    }

    const rect = wrapperRef.current.getBoundingClientRect();

    if (!rect.width || !rect.height) {
      return;
    }

    mouseX.set(
      ((event.clientX - rect.left) / rect.width) * 100 - 50
    );

    mouseY.set(
      ((event.clientY - rect.top) / rect.height) * 100 - 50
    );
  }

  function resetTilt() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <div
      className="hidden lg:block"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={wrapperRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onPointerCancel={resetTilt}
        style={
          reducedMotion
            ? undefined
            : {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
        }
        initial={false}
        className="ml-auto max-w-md rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/40 backdrop-blur"
      >
        <img
          src={HERO_VEHICLE_IMAGE}
          alt="Toyota Innova vehicle"
          width={600}
          height={750}
          decoding="async"
          className="h-[450px] w-full rounded-[1.5rem] object-cover"
          style={
            reducedMotion
              ? undefined
              : { transform: "translateZ(24px)" }
          }
        />
      </motion.div>
    </div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const blobY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 120]
  );

  const revealProps = reducedMotion
    ? { initial: false }
    : {
      initial: "hidden",
      whileInView: "show",
      viewport: {
        once: true,
        amount: 0.15,
      },
      variants: staggerContainer,
    };

  return (
    <>
      <Seo
        title="Gurugram & Delhi NCR Taxi | Limo Cab Service"
        description="Book LimoCab for airport transfers, local rides, corporate travel and outstation taxi journeys in Gurugram and Delhi NCR. Request a fare estimate."
        path="/"
      />

      {/* Hero */}
      <section
        ref={heroRef}
        aria-labelledby="home-heading"
        className="relative overflow-visible bg-brand-navy"
      >
        {/* Decorative background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={HERO_BACKGROUND_IMAGE}
            alt=""
            className="h-full w-full object-cover"
            fetchPriority="high"
            decoding="async"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-brand-navy/50" />

          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            style={reducedMotion ? undefined : { y: blobY }}
            className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-brand-orange/30 blur-3xl"
          />

          <motion.div
            style={reducedMotion ? undefined : { y: blobY }}
            className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-orange-400/20 blur-3xl"
          />

          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="container-page relative z-10 grid min-h-[620px] items-center gap-10 py-16 sm:min-h-[680px] sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          {/* Main text is visible without an entrance animation */}
          <div className="max-w-2xl text-white">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-orange-200 backdrop-blur-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-brand-orange"
              />

              Cab bookings in Delhi NCR
            </div>

            <h1
              id="home-heading"
              className="max-w-2xl text-4xl font-extrabold leading-[1.12] sm:text-5xl md:text-6xl"
            >
              Cab Service in Gurugram

              <span className="block bg-gradient-to-r from-brand-orange via-orange-400 to-orange-300 bg-clip-text text-transparent">
                &amp; Delhi NCR
              </span>
            </h1>

            <p className="mt-4 text-lg font-semibold text-orange-200">
              Your journey, our responsibility.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-200 sm:text-lg">
              Request airport transfers, local rides, corporate travel
              and outstation cab bookings with LimoCab. Share your
              pickup location, destination and travel date to check
              vehicle availability and receive a fare estimate.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                to="/booking"
                className="shadow-xl shadow-orange-500/30"
              >
                Book a Cab
                <ArrowRight size={18} aria-hidden="true" />
              </Button>

              <Button to="/fleet" variant="secondary">
                Explore Fleet
              </Button>
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 text-sm text-slate-200 min-[420px]:grid-cols-3 min-[420px]:gap-3 sm:mt-10 sm:gap-6">
              <li className="flex items-center gap-2">
                <ShieldCheck
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-orange-300"
                />
                Journey planning
              </li>

              <li className="flex items-center gap-2">
                <Clock3
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-orange-300"
                />
                Scheduled rides
              </li>

              <li className="flex items-center gap-2">
                <BadgeIndianRupee
                  size={19}
                  aria-hidden="true"
                  className="shrink-0 text-orange-300"
                />
                Fare estimates
              </li>
            </ul>
          </div>

          <HeroImage reducedMotion={reducedMotion} />
        </div>

        <div className="container-page relative z-20 -mb-32 sm:-mb-24 lg:-mb-20">
          <SearchBox />
        </div>
      </section>

      {/* Service navigation and travel features */}
      <section className="section-space pt-48 sm:pt-40 lg:pt-36">
        <div className="container-page">
          {/* One grid only */}
          <nav
            aria-label="Cab service categories"
            className="mb-12 grid grid-cols-1 gap-5 rounded-3xl bg-brand-navy p-6 text-white min-[420px]:grid-cols-2 sm:p-10 lg:grid-cols-4"
          >
            {serviceCategories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.title}
                  to="/services"
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-brand-orange/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
                >
                  <Icon
                    size={25}
                    aria-hidden="true"
                    className="text-brand-orange"
                  />

                  <h2 className="mt-4 text-base font-extrabold">
                    {category.title}
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-orange-200">
                    Explore services

                    <ArrowRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </nav>

          <SectionTitle
            eyebrow="Plan your ride"
            title="Travel arrangements built around your journey"
            description="Share your destination, schedule and travel requirements so our team can review your booking request."
          />

          <motion.div
            {...revealProps}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {travelFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  variants={reducedMotion ? undefined : fadeUp}
                >
                  <TiltCard className="group h-full p-6">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-brand-orange">
                      <Icon size={24} aria-hidden="true" />
                    </div>

                    <h3 className="text-lg font-extrabold">
                      {item.title}
                    </h3>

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

      {/* Services */}
      <section className="section-space bg-brand-cream">
        <div className="container-page">
          <SectionTitle
            eyebrow="Our services"
            title="Local, airport and outstation cab bookings"
            description="Explore travel options for personal journeys, business requirements and group itineraries."
          />

          <motion.div
            {...revealProps}
            className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.div
                  key={service.title}
                  variants={reducedMotion ? undefined : fadeUp}
                >
                  <TiltCard className="group h-full shadow-sm">
                    <Link
                      to="/services"
                      className="block h-full p-6"
                    >
                      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-orange to-orange-500 text-white shadow-lg shadow-orange-200">
                        <Icon size={27} aria-hidden="true" />
                      </div>

                      <h3 className="text-lg font-extrabold">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {service.text}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">
                        Explore {service.title.toLowerCase()}

                        <ArrowRight
                          size={17}
                          aria-hidden="true"
                          className="shrink-0"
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

      {/* Fleet */}
      <section className="section-space">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              Explore our fleet
            </p>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Find a vehicle for your travel requirements
            </h2>

            <p className="mt-5 leading-8 text-slate-500">
              Browse the listed vehicles and tell us about your
              passenger count, luggage and journey. Our team can
              check availability for your preferred travel date.
            </p>

            <ul className="mt-7 space-y-3">
              {reasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-3 text-sm font-semibold leading-6 text-slate-700"
                >
                  <CheckCircle2
                    size={19}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-brand-orange"
                  />

                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            <Button to="/fleet" className="mt-8">
              View all vehicles
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </div>

          <motion.div
            {...revealProps}
            className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2"
          >
            {cars.slice(0, 4).map((car) => (
              <motion.div
                key={car.id}
                variants={reducedMotion ? undefined : fadeUp}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm"
              >
                <Link
                  to="/fleet"
                  aria-label={`Explore vehicle options including ${car.name}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-orange"
                >
                  <img
                    src={car.image}
                    alt={car.name}
                    loading="lazy"
                    decoding="async"
                    className="h-52 w-full object-cover min-[420px]:h-44 sm:h-56"
                  />

                  <div className="flex items-center justify-between gap-3 p-4">
                    <p className="text-sm font-bold text-brand-navy">
                      {car.name}
                    </p>

                    <ArrowRight
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-brand-orange"
                    />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Existing homepage components */}
      <Gallery limit={5} />

      <OurPartners />

      <ReviewsSection />

      <RoadBanner />

      <PopularRoutes />

      <BottomContactCards />

      <BlogPreview />

      {/* Final booking action */}
      <section className="section-space relative overflow-hidden bg-brand-navy text-white">
        <motion.div
          aria-hidden="true"
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 1.15, 1] }
          }
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-brand-orange/20 blur-3xl"
        />

        <div className="container-page relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-orange-300">
              Plan your next journey
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Need a cab?
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-slate-300">
              Send your pickup location, destination and travel date.
              Our team will review your request and discuss vehicle
              availability and the estimated fare.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              to="/booking"
              className="shadow-xl shadow-orange-500/30"
            >
              Start booking
              <ArrowRight size={18} aria-hidden="true" />
            </Button>

            <Button to="/contact" variant="secondary">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}