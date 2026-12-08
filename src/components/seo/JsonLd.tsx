import type { Project } from "@/types/project";
import { siteConfig } from "@/lib/projects";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://bricksplaydevelopers.com";

export function RealEstateAgentJsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteConfig.company.displayName,
    alternateName: siteConfig.company.name,
    slogan: siteConfig.company.tagline,
    url: BASE_URL,
    logo: `${BASE_URL}/brand/logo-transparent.png`,
    image: `${BASE_URL}/brand/og-default.png`,
    telephone: siteConfig.contact.phones.map((p) => `+91-${p}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jatharpeth Road, Rautwadi",
      addressLocality: "Akola",
      addressRegion: "Maharashtra",
      postalCode: "444005",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Akola",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Sales & Booking",
      name: siteConfig.contact.person,
      telephone: `+91-${siteConfig.contact.phones[0]}`,
      availableLanguage: ["English", "Marathi", "Hindi"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

export function ResidenceJsonLd({ project }: { project: Project }) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Residence",
    name: project.name,
    description: project.shortHighlight,
    url: `${BASE_URL}/projects/${project.slug}`,
    image: project.heroImage.src
      ? `${BASE_URL}${project.heroImage.src}`
      : `${BASE_URL}/brand/og-default.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: project.location,
      addressLocality: "Akola",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    amenityFeature: project.amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity,
      value: true,
    })),
    numberOfRooms: project.units.map((u) => `${u.label} (${u.carpetAreaSqFt})`).join(", "),
    provider: {
      "@type": "RealEstateAgent",
      name: siteConfig.company.displayName,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
