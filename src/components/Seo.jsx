import { Helmet } from "react-helmet-async";

export default function Seo({
    title,
    description,
    keywords,
    path = "",
}) {
    const siteUrl = "https://www.limocabservices.com";
    const fullUrl = `${siteUrl}${path}`;
    const fullTitle = `${title} | Limo Cab Service - Delhi NCR`;

    return (
        <Helmet prioritizeSeoTags>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <link rel="canonical" href={fullUrl} />

            <meta property="og:type" content="website" />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={fullUrl} />
            <meta
                property="og:image"
                content="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80"
            />
            <meta property="og:site_name" content="Limo Cab Service" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />

            <meta name="robots" content="index, follow" />
            <meta name="author" content="Limo Cab Service" />
        </Helmet>
    );
}