import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { catalogService } from '@/services';
import { ProductDetailCoastal } from '@/components/coastal/product-detail-coastal';
import { JsonLd } from '@/components/seo/json-ld';
import {
  SITE_URL,
  getBreadcrumbListJsonLd,
  getProductJsonLd,
  plainTextDescription,
} from '@/lib/json-ld';

interface PageProps {
  params: Promise<{ productId: string }> | { productId: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { productId } = await Promise.resolve(params);
  const { product } = await catalogService.getProductById(productId);
  if (!product) return { title: 'Product' };

  const description = plainTextDescription(
    product.description,
    `${product.title} — Soft Minimal organic clothing from I Wear Organic.`
  );
  const url = `${SITE_URL}/shopping/${product.id}`;
  const image = product.images[0]?.src;

  return {
    title: product.title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${product.title} | I Wear Organic`,
      description,
      url,
      type: 'website',
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: product.images[0]?.alt || product.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: product.title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

function relatedFor(
  product: Awaited<ReturnType<typeof catalogService.getProductById>>['product'],
  catalog: Awaited<ReturnType<typeof catalogService.listProducts>>['products']
) {
  if (!product) return [];
  const collections = new Set(product.collectionIds || []);
  const scored = catalog
    .filter((candidate) => candidate.id !== product.id)
    .map((candidate) => {
      const shared = (candidate.collectionIds || []).filter((id) =>
        collections.has(id)
      ).length;
      const tagOverlap = candidate.tags.filter((tag) =>
        product.tags.includes(tag)
      ).length;
      return { candidate, score: shared * 2 + tagOverlap };
    })
    .sort(
      (a, b) =>
        b.score - a.score || a.candidate.title.localeCompare(b.candidate.title)
    );

  const preferred = scored
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.candidate);
  if (preferred.length >= 4) return preferred.slice(0, 4);
  const rest = scored
    .filter((entry) => entry.score === 0)
    .map((entry) => entry.candidate);
  return [...preferred, ...rest].slice(0, 4);
}

export default async function ProductPage({ params }: PageProps) {
  const { productId } = await Promise.resolve(params);
  const [{ product, meta }, catalogResult] = await Promise.all([
    catalogService.getProductById(productId),
    catalogService.listProducts(),
  ]);

  if (!product) {
    notFound();
  }

  const relatedProducts = relatedFor(product, catalogResult.products);

  return (
    <main>
      <JsonLd data={getProductJsonLd(product)} />
      <JsonLd
        data={getBreadcrumbListJsonLd([
          { name: 'Home', href: '/' },
          { name: 'Shop', href: '/shopping' },
          { name: product.title },
        ])}
      />

      <div className="ca-container py-6">
        <nav
          className="font-body text-xs tracking-[0.01em] text-mineral-ink/50"
          aria-label="Breadcrumb"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link
                href="/shopping"
                className="hover:text-mineral-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
              >
                Shop
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-mineral-ink/70" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>
      </div>
      <ProductDetailCoastal
        product={product}
        relatedProducts={relatedProducts}
        usingFixtures={meta.usingFixtures}
      />
    </main>
  );
}
