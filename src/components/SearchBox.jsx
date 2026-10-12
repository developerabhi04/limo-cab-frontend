import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Clock3,
  Luggage,
  MapPin,
  Navigation,
  Plane,
  Search,
  Users,
} from "lucide-react";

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
  vehicle: "any",
};

const tabs = [
  { id: "local", label: "Local ride", icon: CarFront },
  { id: "airport", label: "Airport transfer", icon: Plane },
  { id: "outstation", label: "Outstation", icon: Navigation },
];

function FieldError({ message }) {
  if (!message) return null;

  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1 text-xs font-medium text-red-500"
      role="alert"
    >
      {message}
    </motion.p>
  );
}

function FieldLabel({ children, htmlFor, required = false }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500"
    >
      {children}
      {required && <span className="ml-1 text-brand-gold">*</span>}
    </label>
  );
}

export default function SearchBox() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showAdvanced, setShowAdvanced] = useState(false);

  const isRoundTrip = form.journeyType === "round-trip";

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

  const updateTab = (tripType) => {
    setForm((currentForm) => ({
      ...currentForm,
      tripType,
    }));

    setErrors({});
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.pickup.trim()) {
      nextErrors.pickup = "Enter your pickup location.";
    }

    if (!form.drop.trim()) {
      nextErrors.drop = "Enter your destination.";
    }

    if (!form.date) {
      nextErrors.date = "Select your travel date.";
    }

    if (!form.time) {
      nextErrors.time = "Select your pickup time.";
    }

    if (isRoundTrip && !form.returnDate) {
      nextErrors.returnDate = "Select your return date.";
    }

    if (isRoundTrip && !form.returnTime) {
      nextErrors.returnTime = "Select your return time.";
    }

    if (form.pickup.trim().toLowerCase() === form.drop.trim().toLowerCase()) {
      nextErrors.drop = "Pickup and drop locations must be different.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const formErrors = validateForm();

    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    const params = new URLSearchParams({
      tripType: form.tripType,
      journeyType: form.journeyType,
      pickup: form.pickup,
      drop: form.drop,
      date: form.date,
      time: form.time,
      passengers: form.passengers,
      luggage: form.luggage,
      vehicle: form.vehicle,
    });

    if (isRoundTrip) {
      params.set("returnDate", form.returnDate);
      params.set("returnTime", form.returnTime);
    }

    navigate(`/booking?${params.toString()}`);
  };

  const inputClass = (hasError) =>
    `w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-3 text-sm font-medium text-brand-navy outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-brand-gold focus:bg-white focus:ring-2 focus:ring-brand-gold/20 ${hasError ? "border-red-400" : "border-slate-200"
    }`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative z-20"
    >
      <div className="overflow-hidden rounded-[1.75rem] border border-brand-gold/20 bg-white/95 shadow-[0_25px_60px_-15px_rgba(11,18,32,0.35)] backdrop-blur-xl">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gold-gradient" />

        <div className="border-b border-slate-100 bg-brand-navy px-4 pt-4 sm:px-6 sm:pt-6">
          <div className="flex gap-1 overflow-x-auto pb-0">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = form.tripType === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => updateTab(tab.id)}
                  className={`relative flex min-w-max items-center gap-2 rounded-t-xl px-4 py-3.5 text-sm font-bold transition-all duration-300 sm:px-6 ${active
                    ? "bg-white text-brand-navy"
                    : "text-slate-300 hover:text-brand-gold"
                    }`}
                >
                  <Icon size={17} className={active ? "text-brand-gold" : ""} />
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="searchbox-tab-underline"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="pointer-events-none absolute bottom-0 left-1/2 h-[2px] w-10 -translate-x-1/2 rounded-full bg-gold-gradient sm:w-12"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-7">
          <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-brand-navy sm:text-2xl">
                Find your perfect ride
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Get a comfortable cab for your next journey.
              </p>
            </div>

            <div className="flex rounded-full border border-slate-200 bg-slate-50 p-1">
              <button
                type="button"
                onClick={() =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    journeyType: "one-way",
                    returnDate: "",
                    returnTime: "",
                  }))
                }
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 sm:px-5 ${form.journeyType === "one-way"
                  ? "bg-brand-navy text-white shadow-md"
                  : "text-slate-500 hover:text-brand-navy"
                  }`}
              >
                One way
              </button>

              <button
                type="button"
                onClick={() =>
                  setForm((currentForm) => ({
                    ...currentForm,
                    journeyType: "round-trip",
                  }))
                }
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 sm:px-5 ${form.journeyType === "round-trip"
                  ? "bg-brand-navy text-white shadow-md"
                  : "text-slate-500 hover:text-brand-navy"
                  }`}
              >
                Round trip
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <FieldLabel htmlFor="pickup" required>
                Pickup location
              </FieldLabel>

              <div className="relative">
                <MapPin
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                />

                <input
                  id="pickup"
                  name="pickup"
                  value={form.pickup}
                  onChange={updateField}
                  placeholder={
                    form.tripType === "airport"
                      ? "Airport or hotel"
                      : "Pickup location"
                  }
                  className={inputClass(errors.pickup)}
                  aria-invalid={Boolean(errors.pickup)}
                  aria-describedby={errors.pickup ? "pickup-error" : undefined}
                />
              </div>

              <AnimatePresence>
                <FieldError message={errors.pickup} />
              </AnimatePresence>
            </div>

            <div className="lg:col-span-3">
              <FieldLabel htmlFor="drop" required>
                Drop location
              </FieldLabel>

              <div className="relative">
                <Navigation
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                />

                <input
                  id="drop"
                  name="drop"
                  value={form.drop}
                  onChange={updateField}
                  placeholder={
                    form.tripType === "airport"
                      ? "Airport terminal or destination"
                      : "Drop location"
                  }
                  className={inputClass(errors.drop)}
                  aria-invalid={Boolean(errors.drop)}
                  aria-describedby={errors.drop ? "drop-error" : undefined}
                />
              </div>

              <AnimatePresence>
                <FieldError message={errors.drop} />
              </AnimatePresence>
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="date" required>
                Pickup date
              </FieldLabel>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                />

                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={updateField}
                  min={new Date().toISOString().split("T")[0]}
                  className={inputClass(errors.date)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={errors.date ? "date-error" : undefined}
                />
              </div>

              <AnimatePresence>
                <FieldError message={errors.date} />
              </AnimatePresence>
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="time" required>
                Pickup time
              </FieldLabel>

              <div className="relative">
                <Clock3
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                />

                <input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={updateField}
                  className={inputClass(errors.time)}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={errors.time ? "time-error" : undefined}
                />
              </div>

              <AnimatePresence>
                <FieldError message={errors.time} />
              </AnimatePresence>
            </div>

            <div className="lg:col-span-2">
              <FieldLabel htmlFor="passengers">Passengers</FieldLabel>

              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                />

                <select
                  id="passengers"
                  name="passengers"
                  value={form.passengers}
                  onChange={updateField}
                  className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-sm font-medium text-brand-navy outline-none transition-all duration-200 focus:border-brand-gold focus:bg-white focus:ring-2 focus:ring-brand-gold/20"
                >
                  <option value="1">1 passenger</option>
                  <option value="2">2 passengers</option>
                  <option value="3">3 passengers</option>
                  <option value="4">4 passengers</option>
                  <option value="5">5 passengers</option>
                  <option value="6">6 passengers</option>
                  <option value="7">7 passengers</option>
                  <option value="8">8 passengers</option>
                  <option value="9">9+ passengers</option>
                </select>
              </div>
            </div>

            <div className="md:col-span-2 lg:col-span-12">
              <button
                type="button"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="group inline-flex items-center gap-2 text-sm font-bold text-brand-navy transition hover:text-brand-gold"
                aria-expanded={showAdvanced}
              >
                {showAdvanced ? "Hide" : "Show"} advanced options
                <motion.span
                  animate={{ rotate: showAdvanced ? 90 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="inline-flex group-hover:translate-x-1"
                >
                  <ArrowRight size={17} />
                </motion.span>
              </button>
            </div>

            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  key="advanced"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="grid gap-4 overflow-hidden md:col-span-2 md:grid-cols-2 lg:col-span-12 lg:grid-cols-12"
                >
                  {isRoundTrip && (
                    <>
                      <div className="lg:col-span-3">
                        <FieldLabel htmlFor="returnDate" required>
                          Return date
                        </FieldLabel>

                        <div className="relative">
                          <CalendarDays
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                          />

                          <input
                            id="returnDate"
                            name="returnDate"
                            type="date"
                            value={form.returnDate}
                            onChange={updateField}
                            min={
                              form.date || new Date().toISOString().split("T")[0]
                            }
                            className={inputClass(errors.returnDate)}
                            aria-invalid={Boolean(errors.returnDate)}
                          />
                        </div>

                        <FieldError message={errors.returnDate} />
                      </div>

                      <div className="lg:col-span-3">
                        <FieldLabel htmlFor="returnTime" required>
                          Return time
                        </FieldLabel>

                        <div className="relative">
                          <Clock3
                            size={18}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                          />

                          <input
                            id="returnTime"
                            name="returnTime"
                            type="time"
                            value={form.returnTime}
                            onChange={updateField}
                            className={inputClass(errors.returnTime)}
                            aria-invalid={Boolean(errors.returnTime)}
                          />
                        </div>

                        <FieldError message={errors.returnTime} />
                      </div>
                    </>
                  )}

                  <div className="lg:col-span-3">
                    <FieldLabel htmlFor="luggage">Luggage</FieldLabel>

                    <div className="relative">
                      <Luggage
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                      />

                      <select
                        id="luggage"
                        name="luggage"
                        value={form.luggage}
                        onChange={updateField}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-sm font-medium text-brand-navy outline-none transition-all duration-200 focus:border-brand-gold focus:bg-white focus:ring-2 focus:ring-brand-gold/20"
                      >
                        <option value="0">No luggage</option>
                        <option value="1">1 bag</option>
                        <option value="2">2 bags</option>
                        <option value="3">3 bags</option>
                        <option value="4">4+ bags</option>
                      </select>
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <FieldLabel htmlFor="vehicle">Vehicle preference</FieldLabel>

                    <div className="relative">
                      <CarFront
                        size={18}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-gold"
                      />

                      <select
                        id="vehicle"
                        name="vehicle"
                        value={form.vehicle}
                        onChange={updateField}
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-3 text-sm font-medium text-brand-navy outline-none transition-all duration-200 focus:border-brand-gold focus:bg-white focus:ring-2 focus:ring-brand-gold/20"
                      >
                        <option value="any">Any vehicle</option>
                        <option value="sedan">Sedan</option>
                        <option value="suv">SUV</option>
                        <option value="luxury">Luxury car</option>
                        <option value="mpv">MPV</option>
                        <option value="traveller">Traveller</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="md:col-span-2 lg:col-span-12">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                type="submit"
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gold-gradient py-4 text-base font-extrabold text-brand-navy shadow-gold sm:w-auto sm:min-w-[220px]"
              >
                <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-500 group-hover:translate-x-0" />
                <Search size={19} />
                Book Your Ride
              </motion.button>
            </div>
          </div>
        </form>
      </div>
    </motion.div>
  );
}