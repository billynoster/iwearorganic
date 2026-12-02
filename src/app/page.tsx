import type { Metadata } from 'next';
import { EditorialNav } from '@/components/coastal/editorial-nav';
import { CinematicHero } from '@/components/coastal/cinematic-hero';
import { FeaturedProducts } from '@/components/coastal/featured-products';
import { BrandProposition } from '@/components/coastal/brand-proposition';
import { EditorialLifestyle } from '@/components/coastal/editorial-lifestyle';
import { EditorialFooter } from '@/components/coastal/editorial-footer';
import { SkipLink } from '@/components/coastal/skip-link';
import { catalogService } from '@/services';
import { selectEverydayUniformProducts } from '@/lib/everyday-uniform';

export const metadata: Metadata = {
  title: {
    absolute: 'I Wear Organic | Organic Clothing — Wear Better. Naturally.',
  },
  description:
    'Wear Better. Naturally. Soft Minimal organic clothing for everyday life — where organic isn’t a collection, it’s the entire store.',
  alternates: {
    canonical: 'https://iwearorganic.com',
  },
  openGraph: {
    title: 'I Wear Organic | Organic Clothing',
    description:
      'Wear Better. Naturally. Soft Minimal organic clothing for everyday life.',
    url: 'https://iwearorganic.com',
    type: 'website',
  },
};

/**
 * Homepage flow:
 * Brand (Hero) → Shop (Featured) → Why Organic → Lifestyle → Footer
 * App Store strip deferred until the iOS app ships.
 */
export default async function CoastalHomePage() {
  const { products, meta: catalogMeta } = await catalogService.listProducts();
  const galleryProducts = selectEverydayUniformProducts(products, 4);

  return (
    <div className="bg-white text-mineral-ink">
      <SkipLink />
      <EditorialNav />
      <main id="main-content">
        <CinematicHero />
        <FeaturedProducts
          products={galleryProducts}
          usingFixtures={catalogMeta.usingFixtures}
        />
        <BrandProposition />
        <EditorialLifestyle />
      </main>
      <EditorialFooter />
    </div>
  );
}
