import { Helmet } from "react-helmet-async";


const SITE_URL = (
    import.meta.env.VITE_SITE_URL ||
    "http://localhost:5173"
).replace(/\/$/, "");


/*
  IMPORTANT:
  Replace phone, email, address and social URLs with your
  genuine business details before production deployment.
*/
const businessSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "@id": `${SITE_URL}/#business`,
    name: "Limo Cab Service",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: [
        `${SITE_URL}/og-image.jpg`,
    ],
    description:
        "Limo Cab Service provides local taxi rides, airport transfers, corporate travel and outstation cab services across Delhi NCR.",

    telephone: "+91XXXXXXXXXX",
    email: "your@email.com",

    priceRange: "₹₹",

    address: {
        "@type": "PostalAddress",
        addressLocality: "Delhi NCR",
        addressRegion: "Delhi and Haryana",
        addressCountry: "IN",
    },

    areaServed: [
        {
            "@type": "City",
            name: "Delhi",
        },
        {
            "@type": "City",
            name: "Gurugram",
        },
        {
            "@type": "City",
            name: "Noida",
        },
        {
            "@type": "City",
            name: "Faridabad",
        },
        {
            "@type": "AdministrativeArea",
            name: "Delhi NCR",
        },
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

    sameAs: [
        /*
          Add only real business profile URLs, for example:
          "https://www.facebook.com/your-real-page",
          "https://www.instagram.com/your-real-page",
          "https://www.linkedin.com/company/your-real-company",
        */
    ],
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