import type { Metadata } from "next";
import { restaurant } from "@/data/restaurant";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || `https://${restaurant.domain}`;

interface PageSeoOptions {
  title: string;
  description: string;
  path?: string;
  image?: string;
}

/** Construit les métadonnées Next.js (title, description, OG, Twitter, canonical) pour une page. */
export function buildMetadata({
  title,
  description,
  path = "/",
  image = "/logo/logo-white-bg.png",
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title.includes(restaurant.name)
    ? title
    : `${title} | ${restaurant.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: restaurant.name,
      images: [{ url: image }],
      locale: "fr_FR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/**
 * Données structurées Schema.org (Restaurant / LocalBusiness).
 * Seules les informations réellement connues sont renseignées
 * (cf. Cahier des charges, section 18).
 */
export function getRestaurantJsonLd() {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    description: restaurant.shortDescription,
    url: SITE_URL,
    image: `${SITE_URL}/logo/logo-white-bg.png`,
    telephone: restaurant.phone,
    priceRange: "FCFA 500 - FCFA 7500",
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.line1,
      addressLocality: restaurant.address.city,
      addressCountry: restaurant.address.country,
    },
    servesCuisine: "Camerounaise",
  };

  if (restaurant.coordinates) {
    jsonLd.geo = {
      "@type": "GeoCoordinates",
      latitude: restaurant.coordinates.lat,
      longitude: restaurant.coordinates.lng,
    };
  }

  jsonLd.openingHoursSpecification = restaurant.openingHours.map((oh) => ({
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
    opens: oh.hours.split("–")[0]?.trim().replace("h", ":") || "10:00",
    closes: oh.hours.split("–")[1]?.trim().replace("h", ":") || "22:00",
  }));

  return jsonLd;
}
