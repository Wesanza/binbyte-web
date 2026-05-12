/**
 * structured-data.ts additions for Epic 5
 * Add serviceSchema to your existing lib/structured-data.ts
 */

// ADD this function to your existing src/lib/structured-data.ts:

export function serviceSchema(opts?: {
  name?: string;
  description?: string;
  url?: string;
}) {
  const {
    name = "Software Development & Digital Services",
    description =
      "Custom SaaS development, fintech integrations, marketing & growth, and infrastructure services for African businesses.",
    url = "https://binbyte.co.ke/services",
  } = opts ?? {};

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "Organization",
      name: "BinByte Engineering",
      url: "https://binbyte.co.ke",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Nairobi",
        addressCountry: "KE",
      },
    },
    areaServed: {
      "@type": "Place",
      name: "East Africa",
    },
    serviceType: name,
  };
}
