import type { FaqEntry } from '@/lib/json-ld';
import { getFaqPageJsonLd } from '@/lib/json-ld';
import { JsonLd } from '@/components/seo/json-ld';

/**
 * Visible Soft Minimal FAQ + matching FAQPage JSON-LD.
 * Only use with real Q&A already grounded in Materials / Standards copy.
 */
export function SoftFaq({
  heading = 'Common questions',
  faqs,
}: {
  heading?: string;
  faqs: FaqEntry[];
}) {
  if (faqs.length === 0) return null;

  return (
    <section
      aria-labelledby="soft-faq-heading"
      className="border-b border-oat/70"
    >
      <JsonLd data={getFaqPageJsonLd(faqs)} />
      <div className="ca-container py-14 sm:py-16 md:py-20">
        <div className="mx-auto max-w-2xl">
          <h2
            id="soft-faq-heading"
            className="ca-editorial-display text-editorial-section text-mineral-ink"
          >
            {heading}
          </h2>
          <dl className="mt-8 space-y-8 sm:mt-10">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-body text-base font-medium text-mineral-ink sm:text-lg">
                  {faq.question}
                </dt>
                <dd className="ca-lede mt-2">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
