import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact I Wear Organic — questions about Soft Minimal organic clothing, orders, or materials.',
  alternates: {
    canonical: 'https://iwearorganic.com/contact',
  },
  openGraph: {
    title: 'Contact | I Wear Organic',
    description:
      'Reach the I Wear Organic team about orders, materials, or everyday Soft Minimal pieces.',
    url: 'https://iwearorganic.com/contact',
    type: 'website',
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
