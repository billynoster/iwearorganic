const SITE_URL = 'https://iwearorganic.com';

/** Soft Minimal Organization + WebSite facts for crawlers and LLMs. */
export function getOrganizationAndWebSiteJsonLd() {
  const organization = {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'I Wear Organic',
    alternateName: 'i wear organic',
    url: SITE_URL,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}/brand/logos/iwo-wordmark-forest.png`,
    },
    description:
      'Contemporary apparel brand where organic materials are the entire store, not a collection.',
    sameAs: [
      'https://instagram.com/iwearorganic',
      'https://www.tiktok.com/@iwearorganic',
      'https://www.pinterest.com/iwearorganic',
      'https://x.com/iwearorganic',
    ],
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'I Wear Organic',
    url: SITE_URL,
    description:
      'Wear Better. Naturally. Organic clothing made for everyday life.',
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, website],
  };
}
