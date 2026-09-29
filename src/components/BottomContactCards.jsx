import { ArrowRight, Headphones, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";


const cards = [
    {
        icon: MapPin,
        title: "Browse taxis",
        text: "Explore local rides, airport transfers and outstation vehicles for every journey.",
        to: "/fleet",
        action: "View fleet",
    },
    {
        icon: Headphones,
        title: "Call back",
        text: "Share your journey requirement and our travel team will contact you shortly.",
        to: "/contact",
        action: "Request a call",
    },
    {
        icon: Phone,
        title: "Contact us",
        text: "Get help with cab bookings across Delhi NCR and nearby outstation routes.",
        to: "/contact",
        action: "Contact LimoCab",
    },
];


export default function BottomContactCards() {
    return (
        <section className="bg-slate-100 py-12 sm:py-16">
            <div className="container-page">
                <div className="grid gap-5 md:grid-cols-3">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Link
                                key={card.title}
                                to={card.to}
                                className="group rounded-2xl border border-transparent p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-orange-100 hover:bg-white hover:shadow-soft"
                            >
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-brand-orange transition duration-300 group-hover:scale-110 group-hover:rotate-3">
                                    <Icon size={27} />
                                </div>

                                <h2 className="mt-5 text-xl font-extrabold text-brand-navy">
                                    {card.title}
                                </h2>

                                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-slate-500">
                                    {card.text}
                                </p>

                                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-orange">
                                    {card.action}
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}