import { Link } from 'react-router-dom';

import {
  Cog,
  CircleDot,
  Gauge,
  Droplet,
  Wrench,
  Link2,
  Settings,
  Package,
  Component,
  Ruler,
  MessageCircle,
  ShieldCheck,
  Truck,
  ClipboardCheck,
  ArrowUpRight,
} from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

import { Container } from '@/components/common/Container';
import { buttonClasses } from '@/components/common/Button';
import { SeoHead } from '@/components/common/SeoHead';
import { StructuredData } from '@/components/common/StructuredData';
import { ProductCard } from '@/components/product/ProductCard';
import { TrustBadge } from '@/components/trust/TrustBadge';
import { FAQAccordion } from '@/components/trust/FAQAccordion';

import { getFeaturedProducts } from '@/data/products';
import { categories } from '@/data/categories';
import { faqs } from '@/data/faq';
import { siteConfig } from '@/config/site';

const categoryIcons: Record<string, LucideIcon> = {
  bearing: CircleDot,
  motor: Gauge,
  gearbox: Settings,
  pump: Droplet,
  shaft: Ruler,
  coupling: Link2,
  'belt-pulley': Cog,
  fastener: Wrench,
  'spare-part': Package,
  'custom-component': Component,
};

const WORKFLOW = [
  {
    icon: Cog,
    title: 'Explore Components',
    description:
      'Browse mechanical and industrial hardware across our product categories.',
  },
  {
    icon: ClipboardCheck,
    title: 'Share Requirements',
    description:
      'Select the components you need or share your custom technical requirements.',
  },
  {
    icon: MessageCircle,
    title: 'Request a Quote',
    description:
      'Contact our team to discuss specifications, availability and pricing.',
  },
  {
    icon: Truck,
    title: 'Confirm Your Order',
    description:
      'Finalize your order and delivery details after confirmation.',
  },
];

export function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <SeoHead
        title="Mechanical Hardware & Industrial Components"
        description={siteConfig.brand.description}
      />

      <StructuredData
        id="organization-schema"
        data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: siteConfig.brand.name,
          url: siteConfig.siteUrl,
          description: siteConfig.brand.description,
        }}
      />

      {/* MINIMAL INDUSTRIAL HERO */}
      <section className="relative isolate min-h-[650px] overflow-hidden bg-[#17212b] text-white lg:min-h-[720px]">

        {/* Background */}
        <div
          className="absolute inset-0"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#17212b] via-[#17212b]/95 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111a22]/60 to-transparent z-10" />
        </div>

        {/* Bearing Image */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[65%]">

          <img
            src="/assets/brand/hw-6205-ball-bearing.png"
            alt="6205 Deep Groove Ball Bearing"
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-70 lg:opacity-95"
          />

          {/* Blend image into background */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#17212b] via-[#17212b]/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17212b]/40 via-transparent to-[#17212b]/10" />

        </div>

        <Container className="relative z-20 flex min-h-[650px] items-center py-24 lg:min-h-[720px]">

          <div className="max-w-2xl">

            {/* Brand Label */}
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-white/60">
              <Cog className="h-4 w-4 text-brand-primary" />
              Mechanical Hardware Workshop
            </p>

            {/* Heading */}
            <h1 className="mt-10 max-w-2xl font-display text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">

              Mechanical Hardware for{' '}

              <span className="text-brand-primary">
                Every Industrial Need.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-7 max-w-lg text-base leading-8 text-white/65 sm:text-lg">
              Quality mechanical components, industrial spare parts
              and custom-manufactured solutions for your business
              and engineering requirements.
            </p>

            {/* Buttons */}
            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                to="/shop"
                className={buttonClasses('primary', 'lg')}
              >
                Explore Products
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>

              <Link
                to="/custom"
                className="inline-flex h-13 items-center justify-center rounded-button border border-white/30 px-8 text-base font-medium text-white transition hover:border-white hover:bg-white/5"
              >
                Custom Components
              </Link>

            </div>

            {/* Bottom Highlights */}
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-4 text-xs text-white/60 sm:text-sm">

              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-brand-primary" />
                Quality-focused selection
              </span>

              <span className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-brand-primary" />
                Technical support
              </span>

              <span className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-brand-primary" />
                Direct enquiries
              </span>

            </div>

          </div>

        </Container>

      </section>

      {/* PRODUCT CATEGORIES */}
      <section className="bg-white py-16 sm:py-20">
        <Container>

          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
              Our Product Range
            </p>

            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Explore Hardware Categories
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Find mechanical components and industrial hardware
              for different applications.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {categories.map((category) => {
              const Icon = categoryIcons[category.id] ?? Cog;

              return (
                <Link
                  key={category.id}
                  to={`/shop/${category.slug}`}
                  className="group rounded-card border border-border bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-brand-primary/50 hover:shadow-md"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary transition-colors group-hover:bg-brand-primary group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>

                  <h3 className="mt-4 text-sm font-semibold text-ink">
                    {category.label}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                    {category.description}
                  </p>

                  <span className="mt-4 inline-block text-xs font-semibold text-brand-primary">
                    Explore →
                  </span>
                </Link>
              );
            })}
          </div>

        </Container>
      </section>

      {/* FEATURED PRODUCTS */}
      {featured.length > 0 && (
        <section className="bg-surface py-16 sm:py-20">
          <Container>

            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
                  Product Selection
                </p>

                <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
                  Featured Components
                </h2>

                <p className="mt-1 text-sm text-muted">
                  Explore selected mechanical and industrial products.
                </p>
              </div>

              <Link
                to="/shop"
                className="text-sm font-medium text-brand-primary hover:underline"
              >
                View all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

          </Container>
        </section>
      )}

      {/* CUSTOM MANUFACTURING CTA */}
      <section className="py-16 sm:py-20">
        <Container>

          <div className="flex flex-col items-center gap-6 rounded-feature bg-brand-primary px-6 py-14 text-center text-white sm:py-20">

            <Component className="h-10 w-10" aria-hidden="true" />

            <h2 className="max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
              Need a Custom Mechanical Component?
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-white/80">
              Have a specific component requirement? Share your
              technical drawing, dimensions and material preferences
              to request a manufacturing quotation.
            </p>

            <Link
              to="/custom"
              className="inline-flex h-13 items-center justify-center rounded-button bg-white px-8 text-base font-medium text-brand-primary transition-colors hover:bg-white/90"
            >
              Submit Custom Enquiry
            </Link>

          </div>

        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white py-16 sm:py-20">
        <Container>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Simple Process
          </p>

          <h2 className="mb-10 mt-2 text-2xl font-semibold sm:text-3xl">
            How It Works
          </h2>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((step) => (
              <div key={step.title}>

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <step.icon className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="mt-4 text-base font-semibold text-ink">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.description}
                </p>

              </div>
            ))}
          </div>

        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-20">
        <Container>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-primary">
            Our Commitment
          </p>

          <h2 className="mb-10 mt-2 text-2xl font-semibold sm:text-3xl">
            Why Choose Us
          </h2>

          <div className="grid gap-6 sm:grid-cols-3">

            <TrustBadge
              icon={ShieldCheck}
              label="Quality Focus"
              description="Attention to product specifications and quality requirements."
            />

            <TrustBadge
              icon={Settings}
              label="Technical Support"
              description="Discuss your component requirements with our team."
            />

            <TrustBadge
              icon={MessageCircle}
              label="Direct Communication"
              description="Connect with us directly to discuss your enquiry."
            />

          </div>

        </Container>
      </section>

      {/* WORKSHOP SERVICES */}
      <section className="bg-ink py-16 text-white sm:py-20">
        <Container className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Beyond Products
            </p>

            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Workshop & Technical Services
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
              Learn more about our workshop capabilities and
              available technical services.
            </p>
          </div>

          <Link
            to="/services"
            className={buttonClasses(
              'secondary',
              'md',
              'bg-white text-ink hover:bg-white/90',
            )}
          >
            Explore Services
          </Link>

        </Container>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <Container className="max-w-2xl">

          <h2 className="mb-6 text-2xl font-semibold sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <FAQAccordion items={faqs.slice(0, 3)} />

          <Link
            to="/faq"
            className="mt-6 inline-block text-sm font-medium text-brand-primary hover:underline"
          >
            View all FAQs
          </Link>

        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 sm:py-20">
        <Container className="flex flex-col items-center gap-5 text-center">

          <h2 className="max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
            Looking for the Right Mechanical Component?
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-muted">
            Browse our hardware categories or send us your
            requirements to start an enquiry.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">

            <Link
              to="/shop"
              className={buttonClasses('primary', 'lg')}
            >
              Explore Products
            </Link>

            <Link
              to="/custom"
              className={buttonClasses('outline', 'lg')}
            >
              Request a Quote
            </Link>

          </div>

        </Container>
      </section>

    </>
  );
}