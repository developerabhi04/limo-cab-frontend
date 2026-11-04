// src/components/Seo.jsx

import { Helmet } from "react-helmet-async";

const SITE_URL = "https://limocabservice.com";
const SITE_NAME = "Limo Cab Service";

const DEFAULT_TITLE =
  "Cab Service in Gurugram & Delhi NCR | Limo Cab Service";

const DEFAULT_DESCRIPTION =
  "Book Limo Cab Service for airport transfers, local rides, corporate travel and outstation journeys in Gurugram and Delhi NCR.";

function getPageUrl(path) {
  try {
    const parsed = new URL(
      String(path || "/"),
      `${SITE_URL}/`
    );

    const pathname =
      parsed.pathname.replace(/\/+$/, "") || "/";

    return `${SITE_URL}${pathname}`;
  } catch {
    return `${SITE_URL}/`;
  }
}

function getImageUrl(image) {
  if (!image) {
    return "";
  }

  try {
    const parsed = new URL(
      String(image).trim(),
      `${SITE_URL}/`
    );

    if (!["https:", "http:"].includes(parsed.protocol)) {
      return "";
    }

    return parsed.href;
  } catch {
    return "";
  }
}

export default function Seo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  keywords = "",
  path = "/",
  image = "",
  imageAlt = SITE_NAME,
  type = "website",
  noindex = false,
}) {
  const pageTitle =
    String(title || DEFAULT_TITLE).trim() ||
    DEFAULT_TITLE;

  const fullTitle = /limo\s*cab/i.test(pageTitle)
    ? pageTitle
    : `${pageTitle} | ${SITE_NAME}`;

  const pageDescription =
    String(description || DEFAULT_DESCRIPTION)
      .replace(/\s+/g, " ")
      .trim() || DEFAULT_DESCRIPTION;

  const pageKeywords = Array.isArray(keywords)
    ? keywords.filter(Boolean).join(", ")
    : String(keywords || "").trim();

  const canonicalUrl = getPageUrl(path);
  const imageUrl = getImageUrl(image);

  return (
    <Helmet prioritizeSeoTags>
      <html lang="en-IN" />

      <title>{fullTitle}</title>

      <meta
        name="description"
        content={pageDescription}
      />

      {pageKeywords && (
        <meta
          name="keywords"
          content={pageKeywords}
        />
      )}

      <meta
        name="robots"
        content={
          noindex
            ? "noindex, follow"
            : "index, follow, max-image-preview:large"
        }
      />

      <link rel="canonical" href={canonicalUrl} />

      <meta
        property="og:site_name"
        content={SITE_NAME}
      />
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={fullTitle} />

      <meta
        property="og:description"
        content={pageDescription}
      />

      <meta
        property="og:url"
        content={canonicalUrl}
      />

      {imageUrl && (
        <meta
          property="og:image"
          content={imageUrl}
        />
      )}

      {imageUrl && (
        <meta
          property="og:image:alt"
          content={imageAlt}
        />
      )}

      <meta
        name="twitter:card"
        content={
          imageUrl
            ? "summary_large_image"
            : "summary"
        }
      />

      <meta
        name="twitter:title"
        content={fullTitle}
      />

      <meta
        name="twitter:description"
        content={pageDescription}
      />

      {imageUrl && (
        <meta
          name="twitter:image"
          content={imageUrl}
        />
      )}

      {imageUrl && (
        <meta
          name="twitter:image:alt"
          content={imageAlt}
        />
      )}

      <meta
        name="theme-color"
        content="#0b1220"
      />
    </Helmet>
  );
}