import {
  MessageCircle,
  Mail,
  Clock,
  Headset,
} from 'lucide-react';

import { InstagramIcon } from '@/components/common/icons';
import { Container } from '@/components/common/Container';
import { SeoHead } from '@/components/common/SeoHead';
import { buttonClasses } from '@/components/common/Button';

import { generateGeneralContactUrl } from '@/services/whatsapp/generateWhatsAppOrderUrl';
import { siteConfig } from '@/config/site';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title={`Contact ${siteConfig.brand.name}`}
        description={`Contact ${siteConfig.brand.name} for mechanical hardware, product availability and custom component enquiries.`}
      />

      {/* Hero */}
      <section className="bg-ink py-16 text-white sm:py-20">
        <Container className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
            Get In Touch
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
            Contact Our Team
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base">
            Have a question about a product, need a replacement part
            or want to discuss a custom component? Get in touch with us.
          </p>
        </Container>
      </section>

      <Container className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">

          {/* Contact Cards */}
          <div className="grid gap-5 sm:grid-cols-2">

            {/* WhatsApp */}
            <div className="rounded-feature border border-border bg-white p-6 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10">
                <MessageCircle className="h-6 w-6 text-brand-primary" />
              </span>

              <h2 className="mt-4 text-base font-semibold text-ink">
                WhatsApp Enquiries
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Discuss product requirements, pricing, availability
                and custom component enquiries.
              </p>

              <a
                href={generateGeneralContactUrl()}
                target="_blank"
                rel="noreferrer noopener"
                className={`${buttonClasses('primary', 'lg')} mt-5 w-full`}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Email */}
            {siteConfig.contact.supportEmail && (
              <div className="rounded-feature border border-border bg-white p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-primary/10">
                  <Mail className="h-6 w-6 text-brand-primary" />
                </span>

                <h2 className="mt-4 text-base font-semibold text-ink">
                  Email Support
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Send your product questions, drawings and detailed
                  technical requirements by email.
                </p>

                <a
                  href={`mailto:${siteConfig.contact.supportEmail}`}
                  className={`${buttonClasses('outline', 'lg')} mt-5 w-full`}
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.contact.supportEmail}
                </a>
              </div>
            )}

          </div>

          {/* Additional Information */}
          <div className="mt-10 rounded-feature bg-white p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                <Headset className="h-5 w-5 text-brand-primary" />
              </span>

              <div>
                <h2 className="text-base font-semibold text-ink">
                  Product & Technical Enquiries
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  When contacting us, include the product name,
                  required quantity, technical specifications and
                  any reference drawings available. This will help
                  us understand your requirements.
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-4 border-t border-border pt-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                <Clock className="h-5 w-5 text-brand-primary" />
              </span>

              <div>
                <h2 className="text-base font-semibold text-ink">
                  Response Time
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Our team will respond to your enquiry as soon as
                  possible. Response times may vary depending on
                  the nature of your request.
                </p>
              </div>
            </div>
          </div>

          {/* Instagram */}
          {siteConfig.contact.instagramUrl && (
            <div className="mt-8 text-center">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-brand-primary"
              >
                <InstagramIcon className="h-5 w-5" />
                Follow us on Instagram
              </a>
            </div>
          )}

        </div>
      </Container>
    </>
  );
}