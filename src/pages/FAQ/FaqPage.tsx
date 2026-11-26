import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';
import { StructuredData } from '@/components/common/StructuredData';
import { FAQAccordion } from '@/components/trust/FAQAccordion';

import { faqs } from '@/data/faq';
import { siteConfig } from '@/config/site';

export function FaqPage() {
  return (
    <>
      <SeoHead
        title="Frequently Asked Questions"
        description={`Find answers to common questions about mechanical hardware, product enquiries, custom components and ordering at ${siteConfig.brand.name}.`}
      />

      <StructuredData
        id="faq-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />

      <section className="bg-ink py-14 text-white sm:py-16">
        <Container className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Help & Support
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70">
            Find answers to common questions about our products,
            technical requirements, quotations and ordering process.
          </p>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">
          {faqs.length > 0 ? (
            <FAQAccordion items={faqs} />
          ) : (
            <p className="text-center text-sm text-muted">
              FAQ information will be available soon.
            </p>
          )}
        </div>
      </Container>
    </>
  );
}