import type { Metadata } from 'next';
import { NOINDEX_ROBOTS } from '@/lib/seo-noindex';

export const metadata: Metadata = {
  robots: NOINDEX_ROBOTS,
};

export default function CreatorLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
