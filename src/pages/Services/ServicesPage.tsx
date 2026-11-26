import {
  Cog,
  Settings,
  Package,
  Component,
  ClipboardCheck,
  MessageCircle,
} from 'lucide-react';

import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';
import { Button } from '@/components/common/Button';

import { generateServiceInquiryUrl } from '@/services/whatsapp/generateWhatsAppOrderUrl';
import { track } from '@/services/analytics/track';
import { siteConfig } from '@/config/site';

const services = [
  {
    icon: Package,
    title: 'Industrial Hardware Supply',
    body: 'Enquire about mechanical components, industrial hardware and spare parts for your requirements.',
  },
  {
    icon: Component,
    title: 'Custom Component Enquiries',
    body: 'Share your technical drawings, dimensions and material requirements for custom component quotations.',
  },
  {
    icon: Settings,
    title: 'Mechanical Component Requirements',
    body: 'Discuss your requirements for bearings, motors, gearboxes, pumps, shafts and other mechanical components.',
  },
  {
    icon: ClipboardCheck,
    title: 'Technical Specification Review',
    body: 'Share available product specifications and discuss whether a component matches your application requirements.',
  },
  {
    icon: Cog,
    title: 'Industrial Spare Parts',
    body: 'Send details of the mechanical replacement parts you are looking for and enquire about availability.',
  },
];

export function ServicesPage() {
  function handleInquiry(service?: string) {
    track({
      name: 'service_inquiry_clicked',
      service,
    });

    window.open(
      generateServiceInquiryUrl(service),
      '_blank',
      'noopener,noreferrer'
    );
  }

  return (
    <>
      <SeoHead
        title="Mechanical Hardware Services"
        description={`Explore mechanical hardware and custom component enquiry options from ${siteConfig.brand.name}.`}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <div className="absolute inset-0" aria-hidden="true">
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/95 to-ink/75" />
        </div>

        <Container className="relative flex min-h-[440px] flex-col items-center justify-center gap-5 py-20 text-center sm:min-h-[520px] sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            What We Offer
          </p>

          <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
            Mechanical Hardware & Component Enquiries
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Explore our hardware categories, discuss component
            requirements and request quotations for your needs.
          </p>
        </Container>
      </section>

      {/* Services */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Enquiry Categories
            </p>

            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              How Can We Help?
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted">
              Choose the area related to your requirement to start
              a conversation with our team.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <button
                key={service.title}
                type="button"
                onClick={() => handleInquiry(service.title)}
                className="group flex flex-col items-start rounded-feature border border-border bg-white p-6 text-left shadow-card transition-all hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-modal"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10 transition-colors group-hover:bg-brand-primary">
                  <service.icon
                    className="h-6 w-6 text-brand-primary group-hover:text-white"
                    aria-hidden="true"
                  />
                </span>

                <h2 className="mt-5 text-base font-semibold text-ink">
                  {service.title}
                </h2>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {service.body}
                </p>

                <span className="mt-5 text-xs font-semibold text-brand-primary group-hover:underline">
                  Make an Enquiry →
                </span>
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Custom Component CTA */}
      <section className="pb-16 sm:pb-20">
        <Container className="flex flex-col items-center gap-6 rounded-feature bg-brand-primary px-6 py-14 text-center text-white sm:py-16">
          <Component className="h-9 w-9" />

          <h2 className="max-w-xl font-display text-2xl font-semibold sm:text-3xl">
            Have a Unique Component Requirement?
          </h2>

          <p className="max-w-lg text-sm text-white/80">
            Share your technical drawing, dimensions and other
            specifications through our custom component enquiry page.
          </p>

          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-brand-primary hover:bg-white/90"
            onClick={() => handleInquiry('Custom Component Requirement')}
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Discuss Your Requirement
          </Button>
        </Container>
      </section>
    </>
  );
}