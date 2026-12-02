import type { Product } from '@/services/types';
import { materialBadgeFromProduct } from '@/lib/material-badge';

export const SITE_URL = 'https://iwearorganic.com';

function stripHtml(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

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

export type BreadcrumbItem = {
  name: string;
  href?: string;
};

export function getBreadcrumbListJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.href
        ? { item: absoluteUrl(item.href) }
        : {}),
    })),
  };
}

export type FaqEntry = {
  question: string;
  answer: string;
};

export function getFaqPageJsonLd(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** Product JSON-LD — Soft Minimal facts only; no certification overclaims. */
export function getProductJsonLd(product: Product) {
  const url = `${SITE_URL}/shopping/${product.id}`;
  const description = stripHtml(product.description || product.title).slice(0, 5000);
  const images = product.images
    .map((image) => image.src)
    .filter(Boolean)
    .map(absoluteUrl)
    .slice(0, 8);

  const sellable = product.variants.filter((v) => v.isEnabled);
  const prices = sellable
    .map((v) => v.priceCents)
    .filter((cents): cents is number => typeof cents === 'number' && cents > 0);
  const anyAvailable = sellable.some((v) => v.isAvailable);
  const material = materialBadgeFromProduct(product);
  const sku = sellable.find((v) => v.sku)?.sku;

  const offerBase = {
    '@type': 'Offer' as const,
    url,
    priceCurrency: 'USD',
    availability: anyAvailable
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    itemCondition: 'https://schema.org/NewCondition',
    seller: {
      '@type': 'Organization',
      name: 'I Wear Organic',
      url: SITE_URL,
    },
  };

  let offers:
    | typeof offerBase & { price: string }
    | {
        '@type': 'AggregateOffer';
        url: string;
        priceCurrency: string;
        lowPrice: string;
        highPrice: string;
        offerCount: number;
        availability: string;
        itemCondition: string;
        seller: { '@type': string; name: string; url: string };
      }
    | undefined;

  if (prices.length === 1) {
    offers = {
      ...offerBase,
      price: (prices[0] / 100).toFixed(2),
    };
  } else if (prices.length > 1) {
    const low = Math.min(...prices);
    const high = Math.max(...prices);
    offers = {
      '@type': 'AggregateOffer',
      url,
      priceCurrency: 'USD',
      lowPrice: (low / 100).toFixed(2),
      highPrice: (high / 100).toFixed(2),
      offerCount: sellable.length,
      availability: anyAvailable
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: {
        '@type': 'Organization',
        name: 'I Wear Organic',
        url: SITE_URL,
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description,
    url,
    image: images.length === 1 ? images[0] : images,
    brand: {
      '@type': 'Brand',
      name: 'I Wear Organic',
    },
    ...(sku ? { sku } : {}),
    ...(material ? { material } : {}),
    ...(offers ? { offers } : {}),
  };
}

export function plainTextDescription(
  value: string | undefined,
  fallback: string,
  max = 160
): string {
  const text = stripHtml(value || fallback);
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1).trimEnd()}…`;
}
