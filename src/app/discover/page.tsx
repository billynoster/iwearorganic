import type { Metadata } from 'next';
import { NOINDEX_ROBOTS } from '@/lib/seo-noindex';
import { Suspense } from 'react';
import HomePage from './home-page';

export const metadata: Metadata = {
  robots: NOINDEX_ROBOTS,
};

// Triggering a fresh state for Cloud Run deployment 3
// Adding a comment to push the latest commit
export default function Page() {
  return (
    <Suspense>
      <HomePage />
    </Suspense>
  );
}
