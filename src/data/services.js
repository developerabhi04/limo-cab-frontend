import {
    BriefcaseBusiness,
    CalendarHeart,
    CarFront,
    Clock3,
    Map,
    Plane,
} from "lucide-react";

export const services = [
    {
        id: "airport-railway-pickup",
        icon: Plane,
        title: "Airport & Railway Pickup",
        shortTitle: "Airport Transfer",
        text: "Pre-book your transfer and reach the airport or railway station on time with a professional driver.",
        description:
            "LimoCab provides dependable airport and railway station transfers across Delhi NCR. Whether you are arriving late at night, leaving for an early flight, travelling for work, or returning with your family, our team helps make your transfer simple and comfortable.",
        points: [
            "Flight and train pickup",
            "Meet-and-greet support",
            "Early morning availability",
        ],
        benefits: [
            {
                title: "On-time pickup",
                text: "Pre-scheduled pickup planning helps you leave for your terminal or station on time.",
            },
            {
                title: "Comfortable vehicles",
                text: "Choose a sedan, SUV, premium MUV or luxury vehicle based on passengers and luggage.",
            },
            {
                title: "Professional drivers",
                text: "Travel with experienced, verified drivers who know Delhi NCR routes.",
            },
        ],
        idealFor: [
            "Airport arrival and departure",
            "Railway station pickup and drop",
            "Business travellers",
            "Families with luggage",
            "Early-morning and late-night travel",
        ],
    },
    {
        id: "corporate-taxi-service",
        icon: BriefcaseBusiness,
        title: "Corporate Taxi Service",
        shortTitle: "Corporate Travel",
        text: "A dependable travel solution for employees, clients, executives and business guests.",
        description:
            "LimoCab helps businesses manage employee commuting, client pickups, executive transport and event travel with a professional vehicle-and-driver service. We can support regular requirements as well as one-time corporate bookings.",
        points: [
            "Monthly corporate plans",
            "Dedicated support",
            "GST invoices available",
        ],
        benefits: [
            {
                title: "Executive-ready service",
                text: "Professional vehicles and chauffeur-driven options for business guests and leadership teams.",
            },
            {
                title: "Flexible requirements",
                text: "Arrange one-time trips, daily office transport, airport pickups or monthly vehicle plans.",
            },
            {
                title: "Clear billing support",
                text: "Get organised booking details and GST invoice support for applicable corporate requirements.",
            },
        ],
        idealFor: [
            "Employee transportation",
            "Airport transfers for clients",
            "Executive meetings",
            "Corporate events",
            "Monthly travel requirements",
        ],
    },
    {
        id: "outstation-cab-rental",
        icon: Map,
        title: "Outstation Cab Rental",
        shortTitle: "Outstation Travel",
        text: "Travel to Jaipur, Agra, Manali, Shimla, Haridwar and other destinations comfortably.",
        description:
            "Plan a comfortable outstation journey with LimoCab. Select a suitable car for one-way trips, round trips, family holidays, business visits and long-distance road travel from Delhi NCR.",
        points: ["One-way trips", "Round trips", "Flexible vehicle choices"],
        benefits: [
            {
                title: "Flexible trip plans",
                text: "Choose one-way or round-trip travel based on your destination and return schedule.",
            },
            {
                title: "Cars for every group",
                text: "From economical sedans to SUVs and tempo travellers, choose capacity that suits your group.",
            },
            {
                title: "Comfort for long routes",
                text: "Our vehicles are selected to support a more relaxed travel experience over longer distances.",
            },
        ],
        idealFor: [
            "Jaipur and Agra trips",
            "Hill-station travel",
            "Family holidays",
            "Religious journeys",
            "Business visits outside Delhi NCR",
        ],
    },
    {
        id: "events-weddings",
        icon: CalendarHeart,
        title: "Events & Weddings",
        shortTitle: "Events & Weddings",
        text: "Make your special occasions easier with elegant cars and dependable event transportation.",
        description:
            "From wedding transportation to corporate events, family celebrations and guest movement, LimoCab can help arrange dependable cars with professional drivers. Choose premium sedans, luxury cars, SUVs or group vehicles according to your event plan.",
        points: ["Luxury vehicles", "Group transportation", "Event coordination"],
        benefits: [
            {
                title: "Premium arrival",
                text: "Choose executive and luxury cars for wedding couples, VIP guests and special occasions.",
            },
            {
                title: "Guest transportation",
                text: "Arrange SUVs, MPVs and tempo travellers for family members and larger groups.",
            },
            {
                title: "Planning support",
                text: "Share your event timings and travel requirements so the team can recommend a suitable setup.",
            },
        ],
        idealFor: [
            "Wedding car rental",
            "Guest pickup and drop",
            "Corporate events",
            "Family functions",
            "VIP and celebrity travel",
        ],
    },
    {
        id: "monthly-car-rental",
        icon: Clock3,
        title: "Monthly Car Rental",
        shortTitle: "Monthly Rental",
        text: "Get a vehicle and driver for business, family or long-term travel requirements.",
        description:
            "LimoCab monthly rental plans are suitable for organisations, executives, families and individuals who need a dependable car and driver arrangement for regular travel. Requirements can be discussed based on duration, route and vehicle category.",
        points: [
            "Flexible rental periods",
            "Dedicated driver options",
            "Custom packages",
        ],
        benefits: [
            {
                title: "Long-term convenience",
                text: "Avoid repeated booking by arranging a regular vehicle-and-driver service for planned travel.",
            },
            {
                title: "Custom packages",
                text: "Monthly requirements can be planned around your routes, travel hours and vehicle preference.",
            },
            {
                title: "Business and personal use",
                text: "Use the service for office travel, family needs, executive movement or recurring airport trips.",
            },
        ],
        idealFor: [
            "Corporate monthly transport",
            "Executive travel",
            "Daily office commute",
            "Family chauffeur requirement",
            "Long-term project travel",
        ],
    },
    {
        id: "luxury-car-rental",
        icon: CarFront,
        title: "Luxury Car Rental",
        shortTitle: "Luxury Cars",
        text: "Create a premium experience with executive sedans and chauffeur-driven luxury vehicles.",
        description:
            "Make every journey feel special with LimoCab luxury car rental. Our premium chauffeur-driven options are suitable for executives, VIP guests, weddings, airport transfers, business meetings and important celebrations.",
        points: [
            "Premium interiors",
            "Professional chauffeur",
            "Airport and event travel",
        ],
        benefits: [
            {
                title: "Executive comfort",
                text: "Travel in a premium sedan or SUV designed for comfort, privacy and a polished arrival.",
            },
            {
                title: "Professional chauffeur",
                text: "A trained chauffeur helps deliver a more relaxed and dependable premium travel experience.",
            },
            {
                title: "Special occasion ready",
                text: "Luxury vehicle options work well for weddings, events, VIP airport pickup and corporate use.",
            },
        ],
        idealFor: [
            "VIP airport transfers",
            "Corporate executives",
            "Weddings and receptions",
            "Celebrity and guest travel",
            "Luxury events",
        ],
    },
];