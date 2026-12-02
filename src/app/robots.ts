import type { MetadataRoute } from 'next';

/**
 * Crawl rules for iwearorganic.com.
 * Private commerce + auth paths stay out of the index; Blend leftovers are
 * disallowed until those routes are removed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/api/',
        '/login',
        '/account',
        '/account/',
        '/cart',
        '/checkout',
        '/checkout/',
        '/onboarding',
        '/onboarding/',
        '/profile',
        '/profile/',
        '/search',
        '/feeds/',
        // Leftover Blend America routes — also noindex via page metadata
        '/america',
        '/blend-intelligence',
        '/politics',
        '/fashion-gear',
        '/business-builders',
        '/rescuing-pets',
        '/creator',
        '/creator/',
        '/discover',
      ],
    },
    sitemap: 'https://iwearorganic.com/sitemap.xml',
    host: 'https://iwearorganic.com',
  };
}
