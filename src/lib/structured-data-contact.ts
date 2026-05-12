const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://binbyte.co.ke';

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
  };
}
