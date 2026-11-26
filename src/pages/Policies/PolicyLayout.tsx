import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';
import type { PolicyContent } from '@/data/policies';

export function PolicyLayout({
  policy,
}: {
  policy: PolicyContent;
}) {
  return (
    <>
      <SeoHead
        title={policy.title}
        description={policy.summary}
      />

      <section className="bg-ink py-12 text-white sm:py-16">
        <Container>
          <div className="mx-auto max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Information & Policies
            </p>

            <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
              {policy.title}
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {policy.summary}
            </p>
          </div>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-2xl">
          <div className="space-y-10">
            {policy.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-lg font-semibold text-ink">
                  {section.heading}
                </h2>

                <div className="mt-3 space-y-3">
                  {section.body.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-sm leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}