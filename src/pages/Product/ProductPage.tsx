import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import {
  MessageCircle,
  FileDown,
} from 'lucide-react';

import { Container } from '@/components/common/Container';
import { Button } from '@/components/common/Button';
import { SeoHead } from '@/components/common/SeoHead';
import { StructuredData } from '@/components/common/StructuredData';
import { ImageGallery } from '@/components/product/ImageGallery';
import { ComingSoonOverlay } from '@/components/product/ComingSoonOverlay';
import { Image } from '@/components/common/Image';

import { SpecificationSelector } from '@/components/product/VariantSelector';
import { QuantitySelector } from '@/components/product/QuantitySelector';

import {
  ShippingInfo,
  ReturnInfo,
  QualityNote,
} from '@/components/trust/ProductTrustInfo';

import { WhatsAppFallbackModal } from '@/components/cart/WhatsAppFallbackModal';

import { getProductBySlug } from '@/data/products';

import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/utils/money';
import { siteConfig } from '@/config/site';

import { useWhatsAppOrder } from '@/hooks/useWhatsAppOrder';
import { generateOrderRequestId } from '@/utils/id';

import {
  validateSpecificationSelection,
} from '@/utils/variantValidation';

import { track } from '@/services/analytics/track';
import NotFoundPage from '@/pages/NotFound/NotFoundPage';

export function ProductPage() {
  const { slug } = useParams<{ slug: string }>();

  const { addItem } = useCart();

  const {
    openOrder,
    fallback,
    closeFallback,
  } = useWhatsAppOrder();

  const product = slug
    ? getProductBySlug(slug)
    : undefined;

  const [specifications, setSpecifications] =
    useState<Record<string, string>>({});

  const [specificationErrors, setSpecificationErrors] =
    useState<Record<string, string>>({});

  const [quantity, setQuantity] = useState(1);

  const [confirmation, setConfirmation] =
    useState<'idle' | 'added'>('idle');

  useEffect(() => {
    if (product) {
      track({
        name: 'product_view',
        productId: product.id,
      });
    }
  }, [product]);

  useEffect(() => {
    setSpecifications({});
    setSpecificationErrors({});
    setQuantity(1);
    setConfirmation('idle');
  }, [product?.id]);

  if (!product) {
    return <NotFoundPage />;
  }

  const selectedProduct = product;

  const specificationFields =
    product.specificationFields ?? [];

  const technicalSpecifications = {
    ...(product.technicalSpecifications ?? {}),
    ...specifications,
  };

  function validateSelection(): boolean {
    const result = validateSpecificationSelection(
      specificationFields,
      specifications,
    );

    setSpecificationErrors(result.errors);

    return result.valid;
  }

  function handleSpecificationChange(
    key: string,
    value: string,
  ) {
    setSpecifications((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSpecificationErrors((previous) => ({
      ...previous,
      [key]: '',
    }));
  }

  function handleAddToCart() {
    if (!validateSelection()) return;

    addItem({
      productId: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      specifications,
      image: selectedProduct.images[0],
      quantity,
    });

    track({
      name: 'add_to_cart',
      productId: selectedProduct.id,
      quantity,
    });

    setConfirmation('added');

    window.setTimeout(() => {
      setConfirmation('idle');
    }, 2500);
  }

  function handleOrderOnWhatsApp() {
    if (!validateSelection()) return;

    openOrder({
      requestId: generateOrderRequestId(),

      items: [
        {
          cartItemId: 'direct',
          productId: selectedProduct.id,
          name: selectedProduct.name,
          price: selectedProduct.price,
          quantity,
          specifications,
        },
      ],

      subtotal: (selectedProduct.price ?? 0) * quantity,
    });
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,

    image: product.images.map(
      (src) => `${siteConfig.siteUrl}${src}`,
    ),

    brand: {
      '@type': 'Brand',
      name: siteConfig.brand.name,
    },

    sku: product.sku,

    offers:
      product.price !== undefined
        ? {
            '@type': 'Offer',
            priceCurrency: product.currency,
            price: product.price,
            availability: product.available
              ? 'https://schema.org/InStock'
              : 'https://schema.org/OutOfStock',
            url: `${siteConfig.siteUrl}/product/${product.slug}`,
          }
        : undefined,
  };

  return (
    <>
      <SeoHead
        title={product.name}
        description={product.description}
        image={
          product.images[0]
            ? `${siteConfig.siteUrl}${product.images[0]}`
            : undefined
        }
      />

      <StructuredData
        id="product-schema"
        data={structuredData}
      />

      <Container className="max-w-[1440px] py-6 sm:py-10 lg:py-12">

        {/* Breadcrumb */}
        <nav
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted"
          aria-label="Breadcrumb"
        >
          <Link
            to="/shop"
            className="transition hover:text-brand-primary"
          >
            Products
          </Link>

          <span>/</span>

          <span className="font-medium text-ink">
            {product.name}
          </span>
        </nav>

        {/* Main Product Layout */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-16">

          {/* Product Image */}
          <div className="min-w-0 lg:sticky lg:top-24">

            {product.comingSoon ? (
              <div
                className="relative overflow-hidden rounded-2xl bg-surface"
                style={{ aspectRatio: '4 / 3' }}
              >
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  aspectRatio="4 / 3"
                  className="scale-110 blur-md"
                />

                <ComingSoonOverlay />
              </div>
            ) : (
              <ImageGallery
                images={product.images}
                name={product.name}
              />
            )}

          </div>

          {/* Product Information */}
          <div className="min-w-0">

            {/* Product Heading */}
            <div className="border-b border-border pb-5">

              {product.sku && (
                <span className="mb-3 inline-flex items-center rounded-md bg-surface px-3 py-1.5 text-xs font-semibold tracking-wide text-muted">
                  SKU: {product.sku}
                </span>
              )}

              <h1 className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl xl:text-4xl">
                {product.name}
              </h1>

              {product.comingSoon ? (
                <>
                  <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-brand-primary">
                    Coming Soon
                  </p>

                  <p className="mt-4 text-base leading-7 text-muted">
                    {product.description}
                  </p>
                </>
              ) : (
                <>
                  {/* Price */}
                  <div className="mt-5">

                    {product.price !== undefined ? (
                      <p className="text-2xl font-bold text-ink">
                        {formatPrice(product.price)}
                      </p>
                    ) : (
                      <div>
                        <p className="text-xl font-bold text-brand-primary">
                          Request a Quote
                        </p>

                        <p className="mt-1 text-sm text-muted">
                          Contact our team for current pricing.
                        </p>
                      </div>
                    )}

                  </div>

                  {/* Description */}
                  <p className="mt-5 text-base leading-7 text-muted">
                    {product.description}
                  </p>

                </>
              )}

            </div>

            {!product.comingSoon && (
              <>

                {/* Availability */}
                {!product.available && (
                  <div className="mt-5 rounded-xl border border-error/20 bg-error/5 p-4 text-sm text-error">
                    This product is currently unavailable.
                    Contact our team for assistance.
                  </div>
                )}

                {/* Technical Specifications */}
                {Object.keys(technicalSpecifications).length > 0 && (
                  <section className="mt-7">

                    <h2 className="mb-4 text-lg font-bold text-ink">
                      Technical Specifications
                    </h2>

                    <dl className="overflow-hidden rounded-xl border border-border bg-white">

                      {Object.entries(technicalSpecifications).map(
                        ([key, value]) => (
                          <div
                            key={key}
                            className="grid grid-cols-2 gap-4 border-b border-border px-4 py-4 text-sm last:border-b-0 sm:px-5"
                          >
                            <dt className="font-medium text-muted">
                              {key}
                            </dt>

                            <dd className="text-right font-semibold text-ink">
                              {value}
                            </dd>
                          </div>
                        ),
                      )}

                    </dl>

                  </section>
                )}

                {/* Customer Specification Inputs */}
                {specificationFields.length > 0 && (
                  <section className="mt-7 border-t border-border pt-6">

                    <h2 className="mb-4 text-lg font-bold text-ink">
                      Select Your Requirements
                    </h2>

                    <SpecificationSelector
                      fields={specificationFields}
                      values={specifications}
                      onChange={handleSpecificationChange}
                      errors={specificationErrors}
                    />

                  </section>
                )}

                {/* Quantity */}
                <div className="mt-7">
                  <QuantitySelector
                    value={quantity}
                    onChange={setQuantity}
                  />
                </div>

                {/* Action Buttons */}
                <div className="mt-7 grid gap-3 sm:grid-cols-2">

                  <Button
                    variant="primary"
                    size="lg"
                    className="h-12 w-full"
                    disabled={!product.available}
                    onClick={handleAddToCart}
                  >
                    {confirmation === 'added'
                      ? 'Added to Enquiry'
                      : 'Add to Enquiry'}
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    className="h-12 w-full"
                    disabled={!product.available}
                    onClick={handleOrderOnWhatsApp}
                  >
                    <MessageCircle
                      className="mr-2 h-4 w-4"
                      aria-hidden="true"
                    />

                    Enquire on WhatsApp
                  </Button>

                </div>

                <p className="mt-4 text-sm leading-6 text-muted">
                  Submit your requirements to our team. Product availability,
                  specifications, pricing, and delivery details will be
                  confirmed before your order is finalised.
                </p>

                {/* Manufacturer */}
                {product.manufacturer && (
                  <div className="mt-7 rounded-xl bg-surface p-4">

                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Manufacturer
                    </p>

                    <p className="mt-2 font-semibold text-ink">
                      {product.manufacturer}
                    </p>

                  </div>
                )}

                {/* Applications */}
                {product.applications &&
                  product.applications.length > 0 && (
                    <section className="mt-7">

                      <h2 className="mb-3 text-base font-bold text-ink">
                        Applications
                      </h2>

                      <div className="flex flex-wrap gap-2">

                        {product.applications.map((application) => (
                          <span
                            key={application}
                            className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink"
                          >
                            {application}
                          </span>
                        ))}

                      </div>

                    </section>
                  )}

                {/* Datasheet */}
                {product.datasheetUrl && (
                  <a
                    href={product.datasheetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-primary transition hover:underline"
                  >
                    <FileDown
                      className="h-5 w-5"
                      aria-hidden="true"
                    />

                    Download Product Datasheet
                  </a>
                )}

                {/* Trust Information */}
                <section className="mt-8 border-t border-border pt-6">

                  <h2 className="mb-5 text-base font-bold text-ink">
                    Why Enquire With Us?
                  </h2>

                  <div className="grid gap-4 sm:grid-cols-3">

                    <ShippingInfo
                      deliveryEstimate={product.deliveryEstimate}
                    />

                    <ReturnInfo />

                    <QualityNote />

                  </div>

                </section>

              </>
            )}

          </div>

        </div>

      </Container>

      <WhatsAppFallbackModal
        message={fallback?.message ?? null}
        onClose={closeFallback}
      />
    </>
  );
}