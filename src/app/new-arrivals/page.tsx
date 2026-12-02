import type { Metadata } from 'next';
import { CollectionLanding } from '@/components/coastal/collection-landing';
import { collectionsService } from '@/services';

export const metadata: Metadata = {
  title: 'New Organic Clothing Arrivals',
  description:
    'New arrivals in Soft Minimal organic clothing — fresh silhouettes, familiar ease.',
  alternates: {
    canonical: 'https://iwearorganic.com/new-arrivals',
  },
  openGraph: {
    title: 'New Organic Clothing Arrivals | I Wear Organic',
    description:
      'Fresh Soft Minimal pieces in organic materials — made to be worn.',
    url: 'https://iwearorganic.com/new-arrivals',
    type: 'website',
  },
};

export default async function NewArrivalsPage() {
  const { products, meta } =
    await collectionsService.getCollectionProducts('new-arrivals');

  return (
    <CollectionLanding
      eyebrow="Shop / New Arrivals"
      title="New Arrivals."
      editorialTitle
      description="Fresh silhouettes, familiar ease — new organic clothing made to be worn."
      support="Same Soft Minimal standard as the rest of the store: clear materials, everyday pieces."
      products={products}
      usingFixtures={meta.usingFixtures}
      catalogUnavailable={Boolean(meta.catalogUnavailable)}
      activeCollection="new-arrivals"
      discoveryMode
      bannerImage="/editorial/collections/banner-new-arrivals.webp"
      bannerAlt="I Wear Organic New Arrivals — Soft Minimal coastal couple in organic loungewear."
      bannerObjectPositionClassName="object-[70%_42%] sm:object-[66%_40%]"
      bannerOverlay={{
        side: 'left',
        headline: 'New pieces. Same standard.',
        support: 'Organic materials from the first stitch.',
      }}
    />
  );
}
