import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { CartProvider } from '@/context/cart-context';
import { WishlistProvider } from '@/context/wishlist-context';
import { CheckOnboarding } from '@/components/layout/check-onboarding';
import { SiteChrome } from '@/components/coastal/site-chrome';
import { SiteJsonLd } from '@/components/seo/site-json-ld';

export const dynamic = 'force-dynamic';

const SITE_URL = 'https://iwearorganic.com';
const SITE_DESCRIPTION =
  'Wear Better. Naturally. Organic clothing made for everyday life — where organic isn’t a collection, it’s the entire store.';
const OG_IMAGE = {
  url: '/brand/social/og-default.jpg',
  width: 1200,
  height: 630,
  alt: 'I Wear Organic — Wear Better. Naturally.',
  type: 'image/jpeg',
} as const;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | I Wear Organic',
    default: 'I Wear Organic | Organic Clothing',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'organic clothing',
    'organic apparel',
    'organic cotton',
    'i wear organic',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    title: 'I Wear Organic | Organic Clothing',
    description: SITE_DESCRIPTION,
    siteName: 'I Wear Organic',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'I Wear Organic | Organic Clothing',
    description: 'Wear Better. Naturally. Organic clothing for everyday life.',
    creator: '@iwearorganic',
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
    { media: '(prefers-color-scheme: dark)', color: '#294936' },
  ],
  width: 'device-width',
  initialScale: 1,
};

/**
 * Brand kit v1.4 typography — Manrope 400/500/600 (digital UI).
 * Logo uses approved Soft Minimal SVG artwork (not live text).
 * Prefer next/font/google when the build can fetch Google Fonts; this Cloud
 * Agent snapshot fails next/font Google downloads (null parse), so we keep
 * preconnect + stylesheet.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link
          rel="icon"
          href="/brand/icons/iwo-icon-forest-32.png"
          type="image/png"
          sizes="32x32"
        />
        <link
          rel="icon"
          href="/brand/icons/iwo-icon-forest-16.png"
          type="image/png"
          sizes="16x16"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="apple-touch-icon"
          href="/brand/icons/iwo-icon-forest-180.png"
          sizes="180x180"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('error', (event) => {
                if (event.message.includes('ChunkLoadError') || event.message.includes('Loading chunk')) {
                  window.location.reload();
                }
              });
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* Safari Smart App Banner — restore when the I Wear Organic iOS app ships:
            <meta name="apple-itunes-app" content="app-id=6811465301" /> */}
      </head>
      <body className="font-body antialiased">
        <SiteJsonLd />
        <FirebaseClientProvider>
          <WishlistProvider>
            <CartProvider>
              <CheckOnboarding>
                <SiteChrome>{children}</SiteChrome>
                <Toaster />
              </CheckOnboarding>
            </CartProvider>
          </WishlistProvider>
        </FirebaseClientProvider>
      </body>
    </html>
  );
}
