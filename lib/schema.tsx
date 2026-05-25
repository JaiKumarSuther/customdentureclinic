import { site, locations, services } from "@/lib/data";

const baseUrl = site.url;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": `${baseUrl}/#business`,
    name: site.name,
    description: site.longDescription,
    url: baseUrl,
    email: site.email,
    foundingDate: String(site.established),
    priceRange: "$$",
    sameAs: [site.social.facebook, site.social.instagram],
    medicalSpecialty: "Prosthodontics",
    location: locations.map((loc) => ({
      "@type": "DentalClinic",
      name: `${site.name} — ${loc.suburb}`,
      telephone: loc.phoneTel,
      address: {
        "@type": "PostalAddress",
        streetAddress: loc.addressShort,
        addressLocality: loc.suburb,
        addressRegion: loc.state,
        postalCode: loc.postcode,
        addressCountry: loc.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: loc.geo.lat,
        longitude: loc.geo.lng,
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "17:00",
      },
    })),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Sunshine Coast, Queensland",
    },
  };
}

export function serviceSchema(serviceSlug: string) {
  const service = services.find((s) => s.slug === serviceSlug);
  if (!service) return null;
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: service.name,
    description: service.description,
    url: `${baseUrl}/services/${service.slug}`,
    provider: {
      "@type": "Dentist",
      name: site.name,
      "@id": `${baseUrl}/#business`,
    },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${baseUrl}${c.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
