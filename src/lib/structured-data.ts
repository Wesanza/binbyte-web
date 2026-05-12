/**
 * Story 7.2 — Structured Data
 * Typed JSON-LD schema helpers for every page type.
 * Usage: JSON.stringify(schemaFn()) inside <script type="application/ld+json">
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://binbyte.co.ke';

// ─────────────────────────────────────────────────────────────────────────────
// Organization — root layout
// ─────────────────────────────────────────────────────────────────────────────
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'BinByte Engineering',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/favicon.ico`,
      width: 32,
      height: 32,
    },
    description:
      'Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@binbyte.co.ke',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    sameAs: [
      // Add social profile URLs here when available
      // 'https://twitter.com/binbyte',
      // 'https://linkedin.com/company/binbyte',
    ],
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// LocalBusiness — /contact
// ─────────────────────────────────────────────────────────────────────────────
export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'BinByte Engineering',
    url: SITE_URL,
    email: 'hello@binbyte.co.ke',
    logo: `${SITE_URL}/favicon.ico`,
    description:
      'Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '-1.286389',
      longitude: '36.817223',
    },
    areaServed: {
      '@type': 'Place',
      name: 'Africa',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'hello@binbyte.co.ke',
      contactType: 'customer service',
      availableLanguage: 'English',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// SoftwareApplication — individual product pages
// ─────────────────────────────────────────────────────────────────────────────
export function softwareApplicationSchema({
  name,
  description,
  applicationCategory,
  operatingSystem = 'Web',
  url,
  offers,
}: {
  name: string;
  description: string;
  applicationCategory: string;
  operatingSystem?: string;
  url: string;
  offers?: { price: string; priceCurrency: string };
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name,
    description,
    applicationCategory,
    operatingSystem,
    url: `${SITE_URL}${url}`,
    ...(offers && {
      offers: {
        '@type': 'Offer',
        price: offers.price,
        priceCurrency: offers.priceCurrency,
      },
    }),
    publisher: {
      '@type': 'Organization',
      name: 'BinByte Engineering',
      url: SITE_URL,
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Service — service pages (/services, /services/*)
// ─────────────────────────────────────────────────────────────────────────────
export function serviceSchema({
  name = 'BinByte Engineering Services',
  description = 'Custom software development, fintech integrations, marketing & growth, and infrastructure services built for African businesses.',
  url = '/services',
  serviceType,
}: {
  name?: string;
  description?: string;
  url?: string;
  serviceType?: string | string[];
} = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: `${SITE_URL}${url}`,
    provider: {
      '@type': 'Organization',
      name: 'BinByte Engineering',
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'Place',
      name: 'Africa',
    },
    ...(serviceType && { serviceType }),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// WebPage — generic fallback for pages without a specific type
// ─────────────────────────────────────────────────────────────────────────────
export function webPageSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url: `${SITE_URL}${url}`,
    isPartOf: {
      '@type': 'WebSite',
      name: 'BinByte Engineering',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'BinByte Engineering',
      url: SITE_URL,
    },
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// BreadcrumbList — for deep pages
// ─────────────────────────────────────────────────────────────────────────────
export function breadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}
