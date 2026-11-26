import { Link } from 'react-router-dom';
import {
  Settings,
  ShieldCheck,
  MessageCircle,
  Package,
  Cog,
  ClipboardCheck,
} from 'lucide-react';

import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';
import { buttonClasses } from '@/components/common/Button';
import { siteConfig } from '@/config/site';

const sections = [
  {
    icon: Settings,
    title: 'Mechanical Hardware',
    body: 'Explore mechanical components and industrial hardware across categories such as bearings, motors, gearboxes, pumps and spare parts.',
  },
  {
    icon: Cog,
    title: 'Custom Component Requirements',
    body: 'Have a specific component requirement? Share your technical drawings, dimensions and material preferences for a quotation.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality-Focused Approach',
    body: 'We encourage customers to review product specifications and discuss their requirements before confirming an order.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Communication',
    body: 'Connect with our team to discuss product availability, technical requirements, pricing and delivery.',
  },
];

const process = [
  {
    icon: Package,
    title: 'Explore',
    caption: 'Browse available mechanical and industrial components.',
  },
  {
    icon: ClipboardCheck,
    title: 'Enquire',
    caption: 'Share your product requirements and specifications.',
  },
  {
    icon: MessageCircle,
    title: 'Confirm',
    caption: 'Discuss pricing, availability and delivery details.',
  },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title={`About ${siteConfig.brand.name}`}
        description={siteConfig.brand.description}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -right-12 -top-12 h-72 w-72 rounded-full border border-white/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/75" />
        </div>

        <Container className="relative flex min-h-[440px] flex-col items-center justify-center gap-5 py-20 text-center sm:min-h-[520px] sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            About Us
          </p>

          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Mechanical Hardware for Industrial Needs.
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            {siteConfig.brand.description}
          </p>

          <p className="text-sm font-medium text-white/60">
            {siteConfig.brand.subTagline}
          </p>
        </Container>
      </section>

      {/* Introduction */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Who We Are
            </p>

            <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
              Your Mechanical Hardware Enquiry Partner
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              {siteConfig.brand.name} is focused on mechanical hardware,
              industrial components and custom component requirements.
              Our website helps customers explore product categories,
              review available specifications and submit enquiries
              for their requirements.
            </p>
          </div>
        </Container>
      </section>

      {/* Principles */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-x-10 gap-y-10 sm:grid-cols-2">
            {sections.map((section) => (
              <div key={section.title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                  <section.icon
                    className="h-5 w-5 text-brand-primary"
                    aria-hidden="true"
                  />
                </span>

                <div>
                  <h2 className="text-base font-semibold text-ink">
                    {section.title}
                  </h2>

                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {section.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Our Process
            </p>

            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              From Requirement to Enquiry
            </h2>
          </div>

          <div className="mx-auto grid max-w-4xl gap-8 sm:grid-cols-3">
            {process.map((step, index) => (
              <div key={step.title} className="text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10">
                  <step.icon
                    className="h-6 w-6 text-brand-primary"
                    aria-hidden="true"
                  />
                </span>

                <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-brand-primary">
                  Step {index + 1}
                </p>

                <h3 className="mt-2 text-base font-semibold text-ink">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.caption}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="pb-16 sm:pb-20">
        <Container className="flex flex-col items-center gap-6 rounded-feature bg-brand-primary px-6 py-14 text-center text-white sm:py-16">
          <h2 className="max-w-xl font-display text-2xl font-semibold sm:text-3xl">
            Looking for Mechanical Hardware?
          </h2>

          <p className="max-w-lg text-sm text-white/80">
            Explore our product categories or share your custom
            component requirements with us.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/shop"
              className={buttonClasses(
                'secondary',
                'md',
                'bg-white text-brand-primary hover:bg-white/90'
              )}
            >
              Explore Products
            </Link>

            <Link
              to="/custom"
              className="inline-flex h-11 items-center justify-center rounded-button border border-white/40 px-6 text-sm font-medium text-white hover:border-white/70"
            >
              Custom Components
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}