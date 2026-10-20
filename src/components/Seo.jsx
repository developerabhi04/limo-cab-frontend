import { Helmet } from "react-helmet-async";

const SITE_URL = "https://www.limocabservice.com";

const DEFAULT_TITLE =
    "Cab Service in Gurugram & Delhi NCR | Limo Cab Service";

const DEFAULT_DESCRIPTION =
    "Book Limo Cab Service for airport transfers, local rides, corporate travel and outstation journeys in Gurugram and Delhi NCR.";

// Uses the logo URL already present in your notification template.
// You can override `image` with an actual vehicle or service photo.
const DEFAULT_IMAGE =
    "https://res.cloudinary.com/sg4ddlhz/image/upload/v1791929147/logo.png";

export default function Seo({
    title = DEFAULT_TITLE,
    description = DEFAULT_DESCRIPTION,
    path = "/",
    image = DEFAULT_IMAGE,
    imageAlt = "Limo Cab Service",
    type = "website",
    noindex = false,
}) {
    const rawPath = String(path || "/").split(/[?#]/)[0];

    const leadingSlashPath = rawPath.startsWith("/")
        ? rawPath
        : `/${rawPath}`;

    const normalizedPath =
        leadingSlashPath.replace(/\/+$/, "") || "/";

    const canonicalUrl = `${SITE_URL}${normalizedPath}`;

    const pageTitle = String(title || DEFAULT_TITLE).trim();

    const fullTitle = /limo\s*cab/i.test(pageTitle)
        ? pageTitle
        : `${pageTitle} | Limo Cab Service`;

    const pageDescription =
        String(description || DEFAULT_DESCRIPTION)
            .replace(/\s+/g, " ")
            .trim();

    return (
        <Helmet prioritizeSeoTags>
            <html lang="en" />

            <title>{fullTitle}</title>

            <meta
                name="description"
                content={pageDescription}
            />

            <meta
                name="robots"
                content={
                    noindex
                        ? "noindex, follow"
                        : "index, follow, max-image-preview:large"
                }
            />

            {!noindex && (
                <link rel="canonical" href={canonicalUrl} />
            )}

            <meta
                property="og:site_name"
                content="Limo Cab Service"
            />

            <meta property="og:type" content={type} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:title" content={fullTitle} />

            <meta
                property="og:description"
                content={pageDescription}
            />

            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:image" content={image} />
            <meta property="og:image:alt" content={imageAlt} />

            <meta
                name="twitter:card"
                content="summary_large_image"
            />

            <meta name="twitter:title" content={fullTitle} />

            <meta
                name="twitter:description"
                content={pageDescription}
            />

            <meta name="twitter:image" content={image} />

            <meta
                name="twitter:image:alt"
                content={imageAlt}
            />

            <meta name="theme-color" content="#0b1220" />
        </Helmet>
    );
}