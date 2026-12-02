import type { Metadata } from 'next';
import { CollectionLanding } from '@/components/coastal/collection-landing';
import { collectionsService } from '@/services';

export const metadata: Metadata = {
  title: 'Women’s Organic Clothing',
  description:
    'Women’s organic clothing for everyday life — soft lines, lasting presence, clear materials.',
  alternates: {
    canonical: 'https://iwearorganic.com/women',
  },
  openGraph: {
    title: 'Women’s Organic Clothing | I Wear Organic',
    description:
      'Soft Minimal womenswear in organic materials — pieces meant for wherever the day takes you.',
    url: 'https://iwearorganic.com/women',
    type: 'website',
  },
};

export default async function WomenPage() {
  const { products, meta } = await collectionsService.getCollectionProducts('womenswear');

  return (
    <CollectionLanding
      eyebrow="Shop / Women"
      title="Womenswear."
      editorialTitle
      description="Soft lines, lasting presence — women’s organic clothing meant for wherever the day takes you."
      support="Organic cotton and carefully selected fibers, with clear composition on every product page."
      products={products}
      usingFixtures={meta.usingFixtures}
      catalogUnavailable={Boolean(meta.catalogUnavailable)}
      activeCollection="women"
      discoveryMode
      bannerImage="/editorial/collections/banner-women.webp"
      bannerAlt="I Wear Organic womenswear — Soft Minimal coastal portrait in organic loungewear."
      bannerObjectPositionClassName="object-[72%_42%] sm:object-[68%_40%]"
      bannerOverlay={{
        side: 'left',
        headline: 'Organic fibers. Easy layers.',
        support: 'Clothing made to feel as good as it looks.',
      }}
    />
  );
}
