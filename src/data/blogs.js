import { MapPin, Plane, ShieldCheck } from "lucide-react";

export const blogs = [
    {
        id: "airport-cab-booking-guide",
        category: "Airport Travel",
        title: "How to book a reliable airport cab in Delhi NCR",
        excerpt:
            "A practical checklist for planning your airport pickup or drop, selecting the right vehicle and travelling on time.",
        date: "Travel guide",
        readTime: "5 min read",
        icon: Plane,
        image:
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=85",
        intro:
            "Airport travel becomes much easier when your pickup is planned in advance. Whether you are travelling from Gurugram, Delhi, Noida, Faridabad or another nearby area, confirm your route, flight timing and vehicle requirement before you travel.",
        sections: [
            {
                heading: "Book in advance for airport travel",
                paragraphs: [
                    "Booking early gives you time to share your terminal, pickup location, passenger count and luggage requirement. It also helps the cab service recommend a sedan, SUV, MUV or traveller based on your group.",
                    "For an early-morning flight or a late-night arrival, confirm your pickup time well before the travel date. Leave extra time for traffic, terminal entry and airport security procedures.",
                ],
            },
            {
                heading: "Share accurate pickup and terminal details",
                paragraphs: [
                    "Provide a complete pickup address with a landmark where possible. For airport departures, share the airline and terminal if you know it. For arrivals, share the flight number and expected landing time.",
                    "Clear details reduce confusion and make it easier for the driver to reach the correct location at the right time.",
                ],
            },
            {
                heading: "Choose the vehicle based on people and luggage",
                paragraphs: [
                    "A sedan works well for one to three travellers with normal luggage. Families, business groups and passengers carrying multiple bags may need an SUV or premium MUV.",
                    "For a large group, a tempo traveller can be more comfortable than booking multiple smaller cars.",
                ],
            },
        ],
        checklist: [
            "Confirm your airport terminal and travel date",
            "Book early for morning, late-night or peak-hour travel",
            "Share a complete pickup address and landmark",
            "Choose a car based on passengers and luggage",
            "Keep your phone available near pickup time",
        ],
    },
    {
        id: "outstation-cab-guide",
        category: "Outstation Travel",
        title: "What to check before booking an outstation cab",
        excerpt:
            "From route planning and return dates to luggage space and vehicle selection, here is how to prepare for a comfortable road trip.",
        date: "Travel tips",
        readTime: "6 min read",
        icon: MapPin,
        image:
            "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=85",
        intro:
            "An outstation cab is a convenient option for family holidays, business visits, religious journeys and weekend trips. A little planning before booking helps ensure that the right vehicle, schedule and route are selected.",
        sections: [
            {
                heading: "Decide between one-way and round-trip travel",
                paragraphs: [
                    "For a one-way trip, share your destination and required pickup time. For a round trip, include your preferred return date, return time and any planned stops.",
                    "Providing the full itinerary at the beginning allows the team to suggest a more suitable vehicle and travel arrangement.",
                ],
            },
            {
                heading: "Select a vehicle for your group",
                paragraphs: [
                    "Sedans are suitable for smaller groups and light luggage. SUVs and MUVs give more seating and luggage flexibility, while tempo travellers are useful for larger families, tours and events.",
                    "Do not select a vehicle only on price. Comfort, luggage capacity and journey length are equally important for longer routes.",
                ],
            },
            {
                heading: "Plan rest stops and travel timing",
                paragraphs: [
                    "Long journeys are more comfortable when you plan breaks for meals, fuel and rest. Discuss any essential stops or time-sensitive commitments before the trip begins.",
                    "Starting early can reduce traffic exposure and helps you arrive at your destination with more flexibility.",
                ],
            },
        ],
        checklist: [
            "Confirm one-way or round-trip requirement",
            "Share destination, dates and expected return timing",
            "Choose the car based on group size and bags",
            "Discuss important stops before travel",
            "Keep your travel documents and phone charged",
        ],
    },
    {
        id: "corporate-cab-benefits",
        category: "Corporate Travel",
        title: "Why businesses choose dedicated corporate cab services",
        excerpt:
            "Learn how planned employee transport and executive cab services can make business travel more reliable and easier to manage.",
        date: "Business travel",
        readTime: "4 min read",
        icon: ShieldCheck,
        image:
            "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
        intro:
            "Business travel often involves tight schedules, employee safety, client expectations and regular transport requirements. A dedicated corporate cab service helps organisations coordinate these journeys more consistently.",
        sections: [
            {
                heading: "More reliable employee and guest travel",
                paragraphs: [
                    "Pre-planned cab arrangements can support office commutes, airport transfers, meetings and client pickups. Clear pickup details and a single point of contact make coordination easier.",
                    "For visiting executives or clients, a clean vehicle and professional driver help create a better travel experience from arrival onward.",
                ],
            },
            {
                heading: "Flexible options for different requirements",
                paragraphs: [
                    "Businesses may need a sedan for one executive, an SUV for a small team, a luxury vehicle for a VIP guest or a traveller for larger event groups.",
                    "Monthly arrangements can be useful when the requirement is regular rather than occasional.",
                ],
            },
            {
                heading: "Simpler travel coordination",
                paragraphs: [
                    "When travel is planned in advance, teams can share routes, schedules and contact details in one place. This reduces last-minute searching and gives travellers clearer pickup expectations.",
                    "For billing and compliance needs, confirm invoice and documentation requirements with the service provider before booking.",
                ],
            },
        ],
        checklist: [
            "Define employee, client or executive transport requirements",
            "Share pickup schedules and routes in advance",
            "Choose suitable vehicle categories for each group",
            "Confirm billing and GST invoice requirements",
            "Keep a central contact person for travel coordination",
        ],
    },
];