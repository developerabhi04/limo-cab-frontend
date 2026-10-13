import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CarFront,
  Check,
  Clock3,
  Luggage,
  MapPin,
  Navigation,
  Plane,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import { getCars } from "../services/carService";
import { createBooking } from "../services/bookingService";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

const steps = [
  { number: 1, label: "Journey" },
  { number: 2, label: "Vehicle" },
  { number: 3, label: "Passenger" },
];

const initialForm = {
  tripType: "local",
  journeyType: "one-way",
  pickup: "",
  drop: "",
  date: "",
  time: "",
  returnDate: "",
  returnTime: "",
  passengers: "1",
  luggage: "0",
  car: "",
  name: "",
  phone: "",
  email: "",
  notes: "",
};

function FieldError({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1 text-xs font-semibold text-red-500"
          role="alert"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function FormLabel({ children, htmlFor, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-xs font-bold uppercase tracking-wide text-slate-600"
    >
      {children}
      {required && <span className="ml-1 text-brand-gold">*</span>}
    </label>
  );
}

function getToday() {
  return new Date().toISOString().split("T")[0];
}

const stepVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 40 : -40 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -40 : 40 }),
};

export default function Booking() {
  const [searchParams] = useSearchParams();
  const formHeadingRef = useRef(null);

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCars, setIsLoadingCars] = useState(true);
  const [cars, setCars] = useState([]);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState(initialForm);

  const isRoundTrip = form.journeyType === "round-trip";

  const selectedCar = useMemo(
    () => cars.find((car) => car.id === form.car),
    [cars, form.car]
  );

  useEffect(() => {
    const initialCar = searchParams.get("car") || "";
    const pickup = searchParams.get("pickup") || "";
    const drop = searchParams.get("drop") || "";
    const date = searchParams.get("date") || "";
    const time = searchParams.get("time") || "";
    const returnDate = searchParams.get("returnDate") || "";
    const returnTime = searchParams.get("returnTime") || "";
    const passengers = searchParams.get("passengers") || "1";
    const luggage = searchParams.get("luggage") || "0";
    const journeyType = searchParams.get("journeyType") || "one-way";
    const tripType = searchParams.get("tripType") || "local";

    setForm((currentForm) => ({
      ...currentForm,
      car: initialCar,
      pickup,
      drop,
      date,
      time,
      returnDate,
      returnTime,
      passengers,
      luggage,
      journeyType,
      tripType,
    }));
  }, [searchParams]);

  useEffect(() => {
    let ignore = false;

    async function loadCars() {
      setIsLoadingCars(true);

      try {
        const data = await getCars();

        if (!ignore) {
          setCars(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        if (!ignore) {
          setCars([]);
          setErrors((currentErrors) => ({
            ...currentErrors,
            form: "Vehicles could not be loaded. Please try again.",
          }));
        }
      } finally {
        if (!ignore) {
          setIsLoadingCars(false);
        }
      }
    }

    loadCars();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    formHeadingRef.current?.focus();
  }, [step]);

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: "",
      form: "",
    }));
  };

  const selectTripType = (tripType) => {
    setForm((currentForm) => ({
      ...currentForm,
      tripType,
    }));
  };

  const selectJourneyType = (journeyType) => {
    setForm((currentForm) => ({
      ...currentForm,
      journeyType,
      ...(journeyType === "one-way"
        ? { returnDate: "", returnTime: "" }
        : {}),
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      returnDate: "",
      returnTime: "",
    }));
  };

  const validateStep = (stepNumber) => {
    const nextErrors = {};

    if (stepNumber === 1) {
      if (!form.pickup.trim()) {
        nextErrors.pickup = "Please enter the pickup location.";
      }

      if (!form.drop.trim()) {
        nextErrors.drop = "Please enter the drop location.";
      }

      if (
        form.pickup.trim() &&
        form.drop.trim() &&
        form.pickup.trim().toLowerCase() === form.drop.trim().toLowerCase()
      ) {
        nextErrors.drop = "Pickup and drop locations must be different.";
      }

      if (!form.date) {
        nextErrors.date = "Please select your pickup date.";
      }

      if (!form.time) {
        nextErrors.time = "Please select your pickup time.";
      }

      if (form.date && form.date < getToday()) {
        nextErrors.date = "Pickup date cannot be in the past.";
      }

      if (isRoundTrip && !form.returnDate) {
        nextErrors.returnDate = "Please select your return date.";
      }

      if (
        isRoundTrip &&
        form.date &&
        form.returnDate &&
        form.returnDate < form.date
      ) {
        nextErrors.returnDate =
          "Return date must be the same day or after pickup date.";
      }

      if (isRoundTrip && !form.returnTime) {
        nextErrors.returnTime = "Please select your return time.";
      }
    }

    if (stepNumber === 2 && !form.car) {
      nextErrors.car = "Please select a vehicle.";
    }

    if (stepNumber === 3) {
      if (!form.name.trim()) {
        nextErrors.name = "Please enter your full name.";
      }

      if (!form.phone.trim()) {
        nextErrors.phone = "Please enter your phone number.";
      } else if (!/^[0-9+\-\s()]{8,15}$/.test(form.phone.trim())) {
        nextErrors.phone = "Please enter a valid phone number.";
      }

      if (!form.email.trim()) {
        nextErrors.email = "Please enter your email address.";
      } else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
        nextErrors.email = "Please enter a valid email address.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep(step)) return;

    if (step < 3) {
      setDirection(1);
      setStep((currentStep) => currentStep + 1);
    }
  };

  const previousStep = () => {
    if (step > 1) {
      setErrors({});
      setDirection(-1);
      setStep((currentStep) => currentStep - 1);
    }
  };

  async function handleSubmit(event) {
    event.preventDefault();

    const isValid = validateStep(3);

    if (!isValid) {
      return;
    }

    if (!selectedCar) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        car: "Please select a vehicle before submitting.",
      }));

      setStep(2);
      return;
    }

    setIsSubmitting(true);

    setErrors({});

    const bookingData = {
      tripType: form.tripType,
      journeyType: form.journeyType,

      pickup: form.pickup.trim(),
      drop: form.drop.trim(),

      date: form.date,
      time: form.time,

      returnDate: form.returnDate,
      returnTime: form.returnTime,

      passengers: Number(form.passengers),
      luggage: Number(form.luggage),

      car: form.car,
      vehicleName: selectedCar.name,
      vehiclePrice: Number(selectedCar.price),

      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      notes: form.notes.trim(),
    };

    try {
      const data = await createBooking(bookingData);

      const savedBooking = {
        ...bookingData,
        id: data?.id,
        status: data?.status || "pending",
        createdAt: data?.createdAt || new Date().toISOString(),
      };

      localStorage.setItem(
        "limoCabLatestBooking",
        JSON.stringify(savedBooking)
      );

      setSubmitted(true);
    } catch (error) {
      setErrors({
        form:
          error.message ||
          "Booking could not be submitted. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const resetBooking = () => {
    setForm(initialForm);
    setErrors({});
    setStep(1);
    setDirection(-1);
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section className="section-space bg-slate-50">
        <div className="container-page max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="rounded-3xl border border-brand-gold/15 bg-brand-navy px-5 py-12 text-center text-white shadow-elevated sm:px-12 sm:py-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-gradient text-brand-navy"
            >
              <Check size={32} />
            </motion.div>

            <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
              Request received
            </p>

            <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Your booking request is submitted
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              Our travel coordinator will contact you shortly to confirm the
              vehicle, fare and driver details.
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-white/10 bg-white/5 p-5 text-left text-sm">
              <p className="break-words">
                <span className="text-slate-400">Passenger: </span>
                {form.name}
              </p>
              <p className="mt-3 break-words">
                <span className="text-slate-400">Journey: </span>
                {form.pickup} → {form.drop}
              </p>
              <p className="mt-3">
                <span className="text-slate-400">Pickup: </span>
                {form.date} at {form.time}
              </p>
              {isRoundTrip && (
                <p className="mt-3">
                  <span className="text-slate-400">Return: </span>
                  {form.returnDate} at {form.returnTime}
                </p>
              )}
              <p className="mt-3">
                <span className="text-slate-400">Vehicle: </span>
                {selectedCar?.name || "Vehicle not selected"}
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={resetBooking}
              className="mt-8 inline-flex items-center justify-center rounded-xl border border-brand-gold/40 px-5 py-3 text-sm font-bold text-brand-gold transition hover:bg-white/10"
            >
              Create another booking
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-space bg-slate-50">
      <div className="container-page">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center sm:mb-10"
          >
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-gold">
              Reserve your ride
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Book a cab
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Complete the details below and our team will confirm your
              journey.
            </p>
          </motion.div>

          <nav aria-label="Booking progress" className="mb-8 overflow-x-auto pb-1">
            <ol className="mx-auto flex min-w-[340px] items-center justify-center gap-2 sm:gap-8">
              {steps.map((item, index) => {
                const isActive = step === item.number;
                const isComplete = step > item.number;

                return (
                  <li
                    key={item.number}
                    className="flex flex-1 items-center gap-2 sm:gap-8"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (item.number < step) {
                          setDirection(-1);
                          setErrors({});
                          setStep(item.number);
                        }
                      }}
                      disabled={item.number >= step}
                      className={`flex min-w-max items-center gap-2 ${item.number < step ? "cursor-pointer" : "cursor-default"
                        }`}
                      aria-current={isActive ? "step" : undefined}
                    >
                      <motion.span
                        animate={{
                          scale: isActive ? 1.1 : 1,
                          backgroundColor:
                            isActive || isComplete ? "#0b1220" : "#ffffff",
                        }}
                        transition={{ duration: 0.3 }}
                        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${isActive || isComplete
                          ? "text-brand-gold"
                          : "text-slate-400"
                          }`}
                      >
                        {isComplete ? <Check size={17} /> : item.number}
                      </motion.span>
                      <span
                        className={`hidden text-sm font-bold sm:block ${isActive || isComplete
                          ? "text-brand-navy"
                          : "text-slate-400"
                          }`}
                      >
                        {item.label}
                      </span>
                    </button>

                    {index !== steps.length - 1 && (
                      <span className="relative h-px min-w-[20px] flex-1 overflow-hidden bg-slate-200 sm:min-w-[32px]">
                        <motion.span
                          initial={false}
                          animate={{ scaleX: step > item.number ? 1 : 0 }}
                          transition={{ duration: 0.4, ease: "easeOut" }}
                          style={{ originX: 0 }}
                          className="absolute inset-0 bg-brand-gold"
                        />
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <p className="sr-only" aria-live="polite">
            Step {step} of 3: {steps[step - 1].label}
          </p>

          {errors.form && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5 rounded-xl bg-red-50 p-4 text-sm font-medium text-red-700"
              role="alert"
            >
              {errors.form}
            </motion.div>
          )}

          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-4 shadow-soft sm:p-8"
          >
            <div
              ref={formHeadingRef}
              tabIndex={-1}
              className="outline-none"
              aria-live="polite"
            >
              <AnimatePresence mode="wait" custom={direction}>
                {step === 1 && (
                  <motion.div
                    key="step1"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="mb-7 flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                        <MapPin size={22} />
                      </div>
                      <div>
                        <h2 className="text-xl font-extrabold text-brand-navy">
                          Plan your journey
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          Tell us where and when you want to travel.
                        </p>
                      </div>
                    </div>

                    <fieldset>
                      <legend className="mb-3 text-sm font-bold text-slate-700">
                        What type of journey do you need?
                      </legend>

                      <div className="grid gap-3 sm:grid-cols-3">
                        {[
                          {
                            value: "local",
                            label: "Local ride",
                            description: "City travel",
                            icon: CarFront,
                          },
                          {
                            value: "airport",
                            label: "Airport transfer",
                            description: "Pickup or drop",
                            icon: Plane,
                          },
                          {
                            value: "outstation",
                            label: "Outstation",
                            description: "Long-distance trip",
                            icon: Navigation,
                          },
                        ].map((type) => {
                          const Icon = type.icon;
                          const selected = form.tripType === type.value;

                          return (
                            <motion.label
                              key={type.value}
                              whileHover={{ y: -2 }}
                              className={`cursor-pointer rounded-2xl border-2 p-4 transition-colors duration-200 ${selected
                                ? "border-brand-gold bg-brand-gold/5"
                                : "border-slate-100 hover:border-brand-gold/40"
                                }`}
                            >
                              <input
                                type="radio"
                                name="tripType"
                                value={type.value}
                                checked={selected}
                                onChange={() => selectTripType(type.value)}
                                className="sr-only"
                              />
                              <span className="flex items-start gap-3">
                                <Icon
                                  size={22}
                                  className={
                                    selected ? "text-brand-gold" : "text-slate-400"
                                  }
                                />
                                <span>
                                  <span className="block text-sm font-extrabold text-brand-navy">
                                    {type.label}
                                  </span>
                                  <span className="mt-1 block text-xs text-slate-500">
                                    {type.description}
                                  </span>
                                </span>
                              </span>
                            </motion.label>
                          );
                        })}
                      </div>
                    </fieldset>

                    <fieldset className="mt-6">
                      <legend className="mb-3 text-sm font-bold text-slate-700">
                        Journey type
                      </legend>

                      <div className="flex flex-wrap gap-3">
                        <label
                          className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-sm font-bold transition-all duration-200 ${form.journeyType === "one-way"
                            ? "border-brand-gold bg-brand-gold/5 text-brand-navy"
                            : "border-slate-100 text-slate-600"
                            }`}
                        >
                          <input
                            type="radio"
                            name="journeyType"
                            value="one-way"
                            checked={form.journeyType === "one-way"}
                            onChange={() => selectJourneyType("one-way")}
                            className="sr-only"
                          />
                          One-way trip
                        </label>

                        <label
                          className={`cursor-pointer rounded-xl border-2 px-4 py-3 text-sm font-bold transition-all duration-200 ${form.journeyType === "round-trip"
                            ? "border-brand-gold bg-brand-gold/5 text-brand-navy"
                            : "border-slate-100 text-slate-600"
                            }`}
                        >
                          <input
                            type="radio"
                            name="journeyType"
                            value="round-trip"
                            checked={form.journeyType === "round-trip"}
                            onChange={() => selectJourneyType("round-trip")}
                            className="sr-only"
                          />
                          Round trip
                        </label>
                      </div>
                    </fieldset>

                    <div className="mt-7 grid gap-5 md:grid-cols-2">
                      <div>
                        <FormLabel htmlFor="pickup" required>
                          Pickup location
                        </FormLabel>
                        <div className="relative">
                          <MapPin
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <input
                            id="pickup"
                            name="pickup"
                            value={form.pickup}
                            onChange={updateField}
                            placeholder="e.g. Gurgaon, Sector 17"
                            className={`input-control pl-10 ${errors.pickup ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.pickup)}
                          />
                        </div>
                        <FieldError message={errors.pickup} />
                      </div>

                      <div>
                        <FormLabel htmlFor="drop" required>
                          Drop location
                        </FormLabel>
                        <div className="relative">
                          <Navigation
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <input
                            id="drop"
                            name="drop"
                            value={form.drop}
                            onChange={updateField}
                            placeholder="e.g. Delhi Airport"
                            className={`input-control pl-10 ${errors.drop ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.drop)}
                          />
                        </div>
                        <FieldError message={errors.drop} />
                      </div>

                      <div>
                        <FormLabel htmlFor="date" required>
                          Pickup date
                        </FormLabel>
                        <div className="relative">
                          <CalendarDays
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <input
                            id="date"
                            name="date"
                            type="date"
                            min={getToday()}
                            value={form.date}
                            onChange={updateField}
                            className={`input-control pl-10 ${errors.date ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.date)}
                          />
                        </div>
                        <FieldError message={errors.date} />
                      </div>

                      <div>
                        <FormLabel htmlFor="time" required>
                          Pickup time
                        </FormLabel>
                        <div className="relative">
                          <Clock3
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <input
                            id="time"
                            name="time"
                            type="time"
                            value={form.time}
                            onChange={updateField}
                            className={`input-control pl-10 ${errors.time ? "border-red-400" : ""
                              }`}
                            aria-invalid={Boolean(errors.time)}
                          />
                        </div>
                        <FieldError message={errors.time} />
                      </div>

                      {isRoundTrip && (
                        <>
                          <div>
                            <FormLabel htmlFor="returnDate" required>
                              Return date
                            </FormLabel>
                            <div className="relative">
                              <CalendarDays
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                              />
                              <input
                                id="returnDate"
                                name="returnDate"
                                type="date"
                                min={form.date || getToday()}
                                value={form.returnDate}
                                onChange={updateField}
                                className={`input-control pl-10 ${errors.returnDate ? "border-red-400" : ""
                                  }`}
                                aria-invalid={Boolean(errors.returnDate)}
                              />
                            </div>
                            <FieldError message={errors.returnDate} />
                          </div>

                          <div>
                            <FormLabel htmlFor="returnTime" required>
                              Return time
                            </FormLabel>
                            <div className="relative">
                              <Clock3
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                              />
                              <input
                                id="returnTime"
                                name="returnTime"
                                type="time"
                                value={form.returnTime}
                                onChange={updateField}
                                className={`input-control pl-10 ${errors.returnTime ? "border-red-400" : ""
                                  }`}
                                aria-invalid={Boolean(errors.returnTime)}
                              />
                            </div>
                            <FieldError message={errors.returnTime} />
                          </div>
                        </>
                      )}

                      <div>
                        <FormLabel htmlFor="passengers">Passengers</FormLabel>
                        <div className="relative">
                          <Users
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <select
                            id="passengers"
                            name="passengers"
                            value={form.passengers}
                            onChange={updateField}
                            className="input-control appearance-none pl-10"
                          >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                              <option key={n} value={n}>
                                {n}
                                {n === 9 ? "+" : ""} passenger{n > 1 ? "s" : ""}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <FormLabel htmlFor="luggage">Luggage</FormLabel>
                        <div className="relative">
                          <Luggage
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-gold"
                          />
                          <select
                            id="luggage"
                            name="luggage"
                            value={form.luggage}
                            onChange={updateField}
                            className="input-control appearance-none pl-10"
                          >
                            <option value="0">No luggage</option>
                            <option value="1">1 bag</option>
                            <option value="2">2 bags</option>
                            <option value="3">3 bags</option>
                            <option value="4">4+ bags</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="mb-7 flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                        <CarFront size={22} />
                      </div>
                      <div>
                        <h2 className="text-xl font-extrabold text-brand-navy">
                          Choose your vehicle
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          Select the vehicle that suits your journey.
                        </p>
                      </div>
                    </div>

                    {errors.car && (
                      <div
                        className="mb-5 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700"
                        role="alert"
                      >
                        {errors.car}
                      </div>
                    )}

                    {isLoadingCars ? (
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                          <div
                            key={index}
                            className="animate-pulse overflow-hidden rounded-2xl border border-slate-100"
                          >
                            <div className="h-36 bg-slate-200" />
                            <div className="space-y-3 p-4">
                              <div className="h-4 rounded bg-slate-200" />
                              <div className="h-3 rounded bg-slate-200" />
                              <div className="h-3 w-2/3 rounded bg-slate-200" />
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : cars.length === 0 ? (
                      <div className="rounded-2xl bg-red-50 p-6 text-center text-sm font-medium text-red-700">
                        No vehicles are available right now.
                      </div>
                    ) : (
                      <fieldset>
                        <legend className="sr-only">Available vehicles</legend>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                          {cars.map((car) => {
                            const selected = form.car === car.id;

                            return (
                              <motion.label
                                key={car.id}
                                whileHover={{ y: -4 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 260,
                                  damping: 20,
                                }}
                                className={`group cursor-pointer overflow-hidden rounded-2xl border-2 transition-colors duration-300 ${selected
                                  ? "border-brand-gold shadow-elevated"
                                  : "border-slate-100 hover:border-brand-gold/40 hover:shadow-md"
                                  }`}
                              >
                                <input
                                  type="radio"
                                  name="car"
                                  value={car.id}
                                  checked={selected}
                                  onChange={updateField}
                                  className="sr-only"
                                />

                                <div className="relative">
                                  <img
                                    src={car.image}
                                    alt={car.name}
                                    className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-36"
                                  />

                                  {selected && (
                                    <motion.span
                                      initial={{ scale: 0 }}
                                      animate={{ scale: 1 }}
                                      transition={{
                                        type: "spring",
                                        stiffness: 300,
                                        damping: 15,
                                      }}
                                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-navy text-brand-gold shadow"
                                    >
                                      <Check size={17} />
                                    </motion.span>
                                  )}
                                </div>

                                <div className="p-4">
                                  <div className="flex items-start justify-between gap-3">
                                    <div>
                                      <h3 className="font-extrabold text-brand-navy">
                                        {car.name}
                                      </h3>
                                      <p className="mt-1 text-xs text-slate-500">
                                        {car.category}
                                      </p>
                                    </div>

                                    {/* <p className="whitespace-nowrap font-extrabold text-brand-gold">
                                      ₹{car.price}/km
                                    </p> */}
                                  </div>

                                  <div className="mt-4 flex gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                                    <span>{car.seats} seats</span>
                                    <span>{car.bags} bags</span>
                                    <span>★ {car.rating}</span>
                                  </div>
                                </div>
                              </motion.label>
                            );
                          })}
                        </div>
                      </fieldset>
                    )}
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="mb-7 flex items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gold/10 text-brand-gold">
                        <UserRound size={22} />
                      </div>
                      <div>
                        <h2 className="text-xl font-extrabold text-brand-navy">
                          Passenger details
                        </h2>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          We need these details to confirm your booking.
                        </p>
                      </div>
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">
                      <div>
                        <FormLabel htmlFor="name" required>
                          Full name
                        </FormLabel>
                        <input
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={updateField}
                          placeholder="Your full name"
                          autoComplete="name"
                          className={`input-control ${errors.name ? "border-red-400" : ""
                            }`}
                          aria-invalid={Boolean(errors.name)}
                        />
                        <FieldError message={errors.name} />
                      </div>

                      <div>
                        <FormLabel htmlFor="phone" required>
                          Phone number
                        </FormLabel>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={form.phone}
                          onChange={updateField}
                          placeholder="+91 98765 43210"
                          autoComplete="tel"
                          className={`input-control ${errors.phone ? "border-red-400" : ""
                            }`}
                          aria-invalid={Boolean(errors.phone)}
                        />
                        <FieldError message={errors.phone} />
                      </div>

                      <div>
                        <FormLabel htmlFor="email" required>
                          Email address
                        </FormLabel>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={updateField}
                          placeholder="you@example.com"
                          autoComplete="email"
                          className={`input-control ${errors.email ? "border-red-400" : ""
                            }`}
                          aria-invalid={Boolean(errors.email)}
                        />
                        <FieldError message={errors.email} />
                      </div>

                      <div>
                        <FormLabel htmlFor="notes">Special request</FormLabel>
                        <input
                          id="notes"
                          name="notes"
                          value={form.notes}
                          onChange={updateField}
                          placeholder="Optional"
                          className="input-control"
                        />
                      </div>
                    </div>

                    <div className="mt-7 rounded-2xl bg-slate-50 p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-extrabold text-brand-navy">
                          Booking summary
                        </h3>
                        <ShieldCheck size={20} className="text-brand-gold" />
                      </div>

                      <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                        <p className="break-words">
                          <span className="font-bold text-slate-800">From: </span>
                          {form.pickup || "Not selected"}
                        </p>
                        <p className="break-words">
                          <span className="font-bold text-slate-800">To: </span>
                          {form.drop || "Not selected"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-800">Date: </span>
                          {form.date || "Not selected"}
                        </p>
                        <p>
                          <span className="font-bold text-slate-800">Time: </span>
                          {form.time || "Not selected"}
                        </p>
                        {isRoundTrip && (
                          <p>
                            <span className="font-bold text-slate-800">Return: </span>
                            {form.returnDate || "Not selected"} at {form.returnTime || "Not selected"}
                          </p>
                        )}
                        <p>
                          <span className="font-bold text-slate-800">Passengers: </span>
                          {form.passengers}
                        </p>
                        <p>
                          <span className="font-bold text-slate-800">Luggage: </span>
                          {form.luggage}
                        </p>
                        <p className="break-words sm:col-span-2">
                          <span className="font-bold text-slate-800">Vehicle: </span>
                          {selectedCar?.name || "Not selected"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <motion.button
                whileHover={{ scale: step === 1 ? 1 : 1.03 }}
                whileTap={{ scale: step === 1 ? 1 : 0.97 }}
                type="button"
                onClick={previousStep}
                disabled={step === 1}
                className="btn-secondary w-full disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                <ArrowLeft size={17} />
                Back
              </motion.button>

              {step < 3 ? (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={nextStep}
                  className="btn-primary w-full sm:w-auto"
                >
                  Continue
                  <ArrowRight size={17} />
                </motion.button>
              ) : (
                <motion.button
                  whileHover={{ scale: isSubmitting ? 1 : 1.03 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.97 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Submitting..." : "Submit booking"}
                  <Check size={17} />
                </motion.button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}