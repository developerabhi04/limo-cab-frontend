import { Helmet } from "react-helmet-async";


const SITE_URL = "https://www.limocabservices.com";

const DEFAULT_IMAGE =
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80";


export default function Seo({
    title = "Limo Cab Service",
    description = "Reliable cab services for airport transfers, local rides, corporate travel and outstation journeys across Delhi NCR.",
    keywords = "cab service Delhi NCR, airport transfer, corporate cab, outstation taxi",
    path = "/",
    image = DEFAULT_IMAGE,
    type = "website",
}) {
    const cleanPath = path.startsWith("/") ? path : `/${path}`;
    const fullUrl = `${SITE_URL}${cleanPath}`;

    const fullTitle =
        title.includes("Limo Cab")
            ? title
            : `${title} | Limo Cab Service`;

    const safeDescription = description.trim().slice(0, 160);

    return (
        <Helmet prioritizeSeoTags>
            <html lang="en" />

            <title>{fullTitle}</title>

            <meta
                name="description"
                content={safeDescription}
            />

            <meta
                name="keywords"
                content={keywords}
            />

            <meta
                name="author"
                content="Limo Cab Service"
            />

            <meta
                name="robots"
                content="index, follow, max-image-preview:large"
            />

            <link rel="canonical" href={fullUrl} />

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content="Limo Cab Service" />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={safeDescription} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:image" content={image} />
            <meta property="og:image:alt" content={fullTitle} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={safeDescription} />
            <meta name="twitter:image" content={image} />

            <meta
                name="theme-color"
                content="#0b1220"
            />
        </Helmet>
    );
}