import { CarFront, CheckCircle2, Clock3, Search } from "lucide-react";
import { useState } from "react";
import PageHeader from "../components/PageHeader";

export default function TrackBooking() {
  const [bookingId, setBookingId] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (bookingId.trim()) {
      setSearched(true);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Booking support"
        title="Track your booking"
        description="Enter your booking reference to view its current status."
      />

      <section className="section-space">
        <div className="container-page max-w-2xl">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-5 shadow-soft sm:p-8"
          >
            <label className="mb-2 block text-sm font-bold">
              Booking reference
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                value={bookingId}
                onChange={(event) => setBookingId(event.target.value)}
                placeholder="e.g. LIM-2026-1048"
                className="input-control"
                required
              />
              <button type="submit" className="btn-primary shrink-0">
                <Search size={18} />
                Track
              </button>
            </div>
          </form>

          {searched && (
            <div className="mt-8 rounded-3xl border border-slate-100 bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Booking reference
                  </p>
                  <h2 className="mt-1 text-xl font-extrabold">{bookingId}</h2>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-extrabold text-green-600">
                  Confirmed
                </span>
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 size={21} />
                  </div>
                  <div>
                    <h3 className="font-extrabold">Booking confirmed</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Your booking request has been accepted.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-brand-orange">
                    <Clock3 size={21} />
                  </div>
                  <div>
                    <h3 className="font-extrabold">
                      Driver assignment pending
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Driver details will be shared before pickup.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500">
                    <CarFront size={21} />
                  </div>
                  <div>
                    <h3 className="font-extrabold">Ride upcoming</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Your cab will arrive at the pickup location on time.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
