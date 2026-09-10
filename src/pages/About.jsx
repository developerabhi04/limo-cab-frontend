import { Award, CheckCircle2, HeartHandshake, Target } from "lucide-react";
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
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85"
              alt="Limo Cab vehicle"
              className="h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.2em] text-brand-orange">
              About our company
            </p>

            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Reliable rides since 2005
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
                  <CheckCircle2 size={18} className="text-brand-orange" />
                  {item}
                </p>
              ))}
            </div>

            <Button to="/booking" className="mt-8">
              Plan your journey
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space bg-brand-cream">
        <div className="container-page">
          <SectionTitle
            eyebrow="What guides us"
            title="Built around your comfort"
            description="Our service is designed around the needs of modern passengers and businesses."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="card p-7">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-orange text-white">
                    <Icon size={26} />
                  </div>
                  <h3 className="text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-500">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
