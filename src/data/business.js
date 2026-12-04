// Single source of truth for business details.
// Name, address and phone must match the Google Business Profile
// and the Google Ads advertiser verification.
export const BUSINESS = {
    name: "Limo Cab Service",
    url: "https://limocabservice.com",
    phonePrimary: "+91-83838-98994",
    phoneSecondary: "+91-97114-11542",
    email: "limocabservice42@gmail.com",

    // OWNER TO CONFIRM: must match the Google Business Profile exactly
    streetAddress: "Plot No. 1622, DLF Phase IV, Opposite Galleria Market",
    locality: "Gurugram",
    region: "Haryana",
    postalCode: "122002",
    country: "IN",

    googleProfile: "https://g.page/r/CfIweiOmbJswEAI",
    // Real Facebook / Instagram / Justdial URLs only
    sameAs: [],
};

// "+91-83838-98994" -> "+918383898994" (for tel: links)
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// "+91-83838-98994" -> "+91 83838 98994" (for display)
export const displayPhone = (phone) =>
    phone.replace(/^\+91-?/, "+91 ").replace(/-/g, " ");

export const fullAddress = [
    BUSINESS.streetAddress,
    BUSINESS.locality,
    `${BUSINESS.region} ${BUSINESS.postalCode}`.trim(),
]
    .filter(Boolean)
    .join(", ");