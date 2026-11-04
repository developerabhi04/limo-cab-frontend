// src/data/seoLandingPages.js

export const seoLandingPages = [
  {
    slug: "delhi-to-agra-taxi",

    title:
      "Delhi to Agra Taxi | Limo Cab Service",

    description:
      "Enquire about a Delhi to Agra taxi with Limo Cab Service. Share your pickup location, travel date and vehicle preference for availability and fare confirmation.",

    keywords: [
      "Delhi to Agra taxi",
      "Delhi to Agra cab",
      "Delhi Agra outstation cab",
      "Limo Cab Service",
    ],

    h1: "Delhi to Agra Taxi Service",

    intro:
      "Planning a journey from Delhi to Agra? Share your pickup location, destination and travel schedule. Our team will confirm vehicle availability, pickup arrangements and the estimated fare.",

    pickup: "Delhi",
    drop: "Agra",

    image: "",
    imageAlt: "Delhi to Agra travel with Limo Cab Service",

    sections: [
      {
        heading: "Plan your Delhi to Agra journey",
        paragraphs: [
          "Submit your preferred pickup point in Delhi, destination in Agra, travel date and pickup time through our booking form.",

          "Include the number of passengers and any luggage requirements so our team can help you choose a suitable vehicle.",
        ],
      },
      {
        heading: "One-way and return-trip enquiries",
        paragraphs: [
          "Let us know whether you need a one-way journey or a return trip. For return journeys, provide your intended return date and time.",

          "Vehicle availability, route arrangements and fare details will be confirmed by our team before your booking is finalised.",
        ],
      },
      {
        heading: "Confirm the complete fare",
        paragraphs: [
          "Before confirming your booking, ask our team about the quoted fare and whether tolls, parking, state taxes or other applicable charges are included.",

          "If your itinerary includes additional stops, share them in the booking notes so they can be considered when preparing your quotation.",
        ],
      },
    ],

    benefits: [
      "Pickup and destination details prefilled in the enquiry form",
      "Vehicle selection based on your travel requirements",
      "Option to share return-trip details",
      "Availability and fare confirmation before booking",
    ],
  },

  {
    slug: "airport-taxi-delhi",

    title:
      "Delhi Airport Taxi | Limo Cab Service",

    description:
      "Enquire about Delhi airport pickup or drop-off with Limo Cab Service. Share your terminal, journey details and travel time for availability and fare confirmation.",

    keywords: [
      "Delhi airport taxi",
      "Delhi airport cab",
      "Delhi airport transfer",
      "airport pickup Delhi",
      "airport drop Delhi",
      "Limo Cab Service",
    ],

    h1: "Delhi Airport Taxi Service",

    intro:
      "Arrange your Delhi airport pickup or drop-off by sharing your journey details. Include your terminal, pickup location, travel time and passenger requirements so our team can confirm a suitable vehicle.",

    pickup: "",
    drop: "",

    image: "",
    imageAlt: "Delhi airport transfer with Limo Cab Service",

    sections: [
      {
        heading: "Airport pickup enquiries",
        paragraphs: [
          "For an airport pickup, provide your arrival terminal, flight number, arrival date and preferred pickup time.",

          "Add your destination, passenger count and luggage requirements. Our team will confirm availability and pickup instructions.",
        ],
      },
      {
        heading: "Airport drop-off enquiries",
        paragraphs: [
          "For an airport drop-off, enter your pickup address and departure terminal in the booking form.",

          "Share your flight departure time and discuss the pickup schedule with our team, allowing for traffic and airport check-in requirements.",
        ],
      },
      {
        heading: "Share your luggage and vehicle needs",
        paragraphs: [
          "Choose a vehicle suitable for your passenger count and luggage. Mention large suitcases or other special requirements in the booking notes.",

          "Ask our team to confirm the fare and any applicable parking, waiting or additional charges before finalising your booking.",
        ],
      },
    ],

    benefits: [
      "Airport pickup and drop-off enquiries",
      "Terminal and flight details captured in booking notes",
      "Vehicle selection based on passengers and luggage",
      "Pickup arrangements confirmed by our team",
    ],
  },
];

export function findSeoLandingPage(slug) {
  const normalizedSlug = String(slug || "")
    .trim()
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();

  return (
    seoLandingPages.find(
      (page) =>
        page.slug.toLowerCase() === normalizedSlug
    ) || null
  );
}