import type { Metadata } from 'next';
import { CollectionLanding } from '@/components/coastal/collection-landing';
import { catalogService } from '@/services';

export const metadata: Metadata = {
  title: 'Shop Organic Clothing',
  description:
    'Shop The Everyday Collection — Soft Minimal organic clothing made for wherever the day takes you.',
  alternates: {
    canonical: 'https://iwearorganic.com/shopping',
  },
  openGraph: {
    title: 'Shop Organic Clothing | I Wear Organic',
    description:
      'The Everyday Collection — Soft Minimal organic clothing for everyday life.',
    url: 'https://iwearorganic.com/shopping',
    type: 'website',
  },
};

export default async function ShoppingPage() {
  const { products, meta } = await catalogService.listProducts();

  return (
    <CollectionLanding
      eyebrow="Shop"
      title="The Everyday Collection."
      editorialTitle
      description="Considered Soft Minimal essentials — organic clothing for wherever the day takes you."
      support="Women’s and men’s pieces share one standard: organic materials are the entire store, not a side collection."
      products={products}
      usingFixtures={meta.usingFixtures}
      catalogUnavailable={Boolean(meta.catalogUnavailable)}
      activeCollection="all"
      discoveryMode
      bannerImage="/editorial/collections/banner-shopping.webp"
      bannerAlt="I Wear Organic Everyday Collection — Soft Minimal coastal group on driftwood in organic loungewear."
      bannerObjectPositionClassName="object-[50%_42%] sm:object-[50%_40%]"
    />
  );
}
