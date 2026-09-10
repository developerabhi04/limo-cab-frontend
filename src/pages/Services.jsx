import {
  BriefcaseBusiness,
  CalendarHeart,
  CarFront,
  Clock3,
  Map,
  Plane,
} from "lucide-react";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";

const services = [
  {
    icon: Plane,
    title: "Airport & Railway Pickup",
    text: "Pre-book your transfer and reach the airport or railway station on time with a professional driver.",
    points: [
      "Flight and train pickup",
      "Meet-and-greet support",
      "Early morning availability",
    ],
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Taxi Service",
    text: "A dependable travel solution for employees, clients, executives and business guests.",
    points: [
      "Monthly corporate plans",
      "Dedicated support",
      "GST invoices available",
    ],
  },
  {
    icon: Map,
    title: "Outstation Cab Rental",
    text: "Travel to Jaipur, Agra, Manali, Shimla, Haridwar and other destinations comfortably.",
    points: ["One-way trips", "Round trips", "Flexible vehicle choices"],
  },
  {
    icon: CalendarHeart,
    title: "Events & Weddings",
    text: "Make your special occasions easier with elegant cars and dependable event transportation.",
    points: ["Luxury vehicles", "Group transportation", "Event coordination"],
  },
  {
    icon: Clock3,
    title: "Monthly Car Rental",
    text: "Get a vehicle and driver for business, family or long-term travel requirements.",
    points: [
      "Flexible rental periods",
      "Dedicated driver options",
      "Custom packages",
    ],
  },
  {
    icon: CarFront,
    title: "Luxury Car Rental",
    text: "Create a premium experience with executive sedans and chauffeur-driven luxury vehicles.",
    points: [
      "Premium interiors",
      "Professional chauffeur",
      "Airport and event travel",
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="A service for every journey"
        description="From everyday office travel to premium events and long-distance tours, choose the service that fits your plan."
      />

      <section className="section-space">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article key={service.title} className="card p-7">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-brand-orange">
                    <Icon size={27} />
                  </div>

                  <h2 className="text-xl font-extrabold">{service.title}</h2>

                  <p className="mt-3 leading-7 text-slate-500">
                    {service.text}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                    {service.points.map((point) => (
                      <p
                        key={point}
                        className="text-sm font-semibold text-slate-600"
                      >
                        ✓ {point}
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-brand-navy section-space text-center text-white">
        <div className="container-page">
          <SectionTitle
            center
            eyebrow="Need assistance?"
            title="Not sure which service you need?"
            description="Tell us about your journey and our team will suggest the best vehicle and booking option."
          />
          <Button to="/contact" className="mt-8">
            Talk to our team
          </Button>
        </div>
      </section>
    </>
  );
}
