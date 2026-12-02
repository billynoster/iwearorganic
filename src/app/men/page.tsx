import type { Metadata } from 'next';
import { CollectionLanding } from '@/components/coastal/collection-landing';
import { collectionsService } from '@/services';

export const metadata: Metadata = {
  title: 'Men’s Organic Clothing',
  description:
    'Men’s organic clothing for everyday life — clean silhouettes, quiet structure, clear materials.',
  alternates: {
    canonical: 'https://iwearorganic.com/men',
  },
  openGraph: {
    title: 'Men’s Organic Clothing | I Wear Organic',
    description:
      'Soft Minimal menswear in organic materials — considered essentials, easy to wear.',
    url: 'https://iwearorganic.com/men',
    type: 'website',
  },
};

export default async function MenPage() {
  const { products, meta } = await collectionsService.getCollectionProducts('menswear');

  return (
    <CollectionLanding
      eyebrow="Shop / Men"
      title="Menswear."
      editorialTitle
      description="Quiet structure for coastal days — men’s organic clothing that stays easy to wear."
      support="Clean silhouettes in organic materials, with composition listed on every product page."
      products={products}
      usingFixtures={meta.usingFixtures}
      catalogUnavailable={Boolean(meta.catalogUnavailable)}
      activeCollection="men"
      discoveryMode
      bannerImage="/editorial/collections/banner-men.webp"
      bannerAlt="I Wear Organic menswear — Soft Minimal coastal portrait in organic hoodie."
      bannerObjectPositionClassName="object-[28%_45%] sm:object-[24%_42%]"
      bannerOverlay={{
        side: 'right',
        headline: 'Clean silhouettes. Organic materials.',
        support: 'Essentials built for everyday life.',
      }}
    />
  );
}
