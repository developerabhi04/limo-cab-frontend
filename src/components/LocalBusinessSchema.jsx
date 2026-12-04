import { Helmet } from "react-helmet-async";
import { BUSINESS } from "../data/business";

const SITE_URL = BUSINESS.url;

// Drop empty values so no placeholder ever reaches the JSON-LD.
function compact(obj) {
    return Object.fromEntries(
        Object.entries(obj).filter(
            ([, value]) =>
                value !== "" && value !== null && value !== undefined
        )
    );
}

const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: [`${SITE_URL}/logo.png`],
    description:
        "Limo Cab Service provides local taxi rides, airport transfers, corporate travel and outstation cab services across Delhi NCR.",

    telephone: BUSINESS.phonePrimary,
    email: BUSINESS.email,

    priceRange: "₹₹",

    address: compact({
        "@type": "PostalAddress",
        streetAddress: BUSINESS.streetAddress,
        addressLocality: BUSINESS.locality,
        addressRegion: BUSINESS.region,
        postalCode: BUSINESS.postalCode,
        addressCountry: BUSINESS.country,
    }),

    areaServed: [
        { "@type": "City", name: "Delhi" },
        { "@type": "City", name: "Gurugram" },
        { "@type": "City", name: "Noida" },
        { "@type": "City", name: "Faridabad" },
        { "@type": "AdministrativeArea", name: "Delhi NCR" },
    ],

    openingHoursSpecification: [
        {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
        },
    ],

    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "LimoCab transportation services",
        itemListElement: [
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Local taxi service",
                    description:
                        "Local cab bookings for travel within Delhi NCR.",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Airport transfer service",
                    description:
                        "Airport pickup and drop taxi service for Delhi NCR.",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Outstation taxi service",
                    description:
                        "One-way and round-trip cab service from Delhi NCR.",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Corporate transportation service",
                    description:
                        "Professional transport for employees, guests and executives.",
                },
            },
        ],
    },

    sameAs: [BUSINESS.googleProfile, ...BUSINESS.sameAs].filter(Boolean),
};

export default function LocalBusinessSchema() {
    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(businessSchema)}
            </script>
        </Helmet>
    );
}