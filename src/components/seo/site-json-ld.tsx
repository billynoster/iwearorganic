import { getOrganizationAndWebSiteJsonLd } from '@/lib/json-ld';

/** Sitewide Organization + WebSite JSON-LD (Soft Minimal entity facts). */
export function SiteJsonLd() {
  const data = getOrganizationAndWebSiteJsonLd();

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
