import type { Metadata } from 'next';
import { NOINDEX_ROBOTS } from '@/lib/seo-noindex';
import { articles as allArticles } from '@/lib/data';
import { NewsPageClient } from '@/components/news/news-page-client';

export const metadata: Metadata = {
  robots: NOINDEX_ROBOTS,
};

export default function PoliticsPage() {
  const politicsArticles = allArticles.filter(a => a.category === 'Politics');

  return (
    <div className="bg-background min-h-screen">
      <NewsPageClient 
        articles={politicsArticles} 
        hideHero={false}
        title="Politics"
        description="Thoughtful perspectives on the governance and policy shaping our future."
      />
    </div>
  );
}
