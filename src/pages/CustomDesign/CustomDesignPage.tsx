import { useState } from 'react';
import {
  Upload,
  Settings,
  MessageCircle,
  ShoppingBag,
  FileText,
} from 'lucide-react';

import { Container } from '@/components/common/Container';
import { Button } from '@/components/common/Button';
import { SeoHead } from '@/components/common/SeoHead';
import { FileUploader } from '@/components/custom-design/FileUploader';
import { QuantitySelector } from '@/components/product/QuantitySelector';
import { WhatsAppFallbackModal } from '@/components/cart/WhatsAppFallbackModal';

import { useFileUpload } from '@/hooks/useFileUpload';
import { useCart } from '@/context/CartContext';
import { useWhatsAppOrder } from '@/hooks/useWhatsAppOrder';

import { generateOrderRequestId } from '@/utils/id';

const HOW_IT_WORKS = [
  {
    icon: Upload,
    title: 'Upload Drawing',
    body: 'Upload your component drawing, reference image or technical document.',
  },
  {
    icon: Settings,
    title: 'Share Requirements',
    body: 'Tell us about the material, dimensions and technical requirements.',
  },
  {
    icon: FileText,
    title: 'Technical Review',
    body: 'Our team reviews your requirements and checks manufacturing feasibility.',
  },
  {
    icon: MessageCircle,
    title: 'Get a Quote',
    body: 'We contact you to discuss pricing, production and delivery.',
  },
];

export function CustomDesignPage() {
  const upload = useFileUpload();

  const { addItem } = useCart();

  const {
    openOrder,
    fallback,
    closeFallback,
  } = useWhatsAppOrder();

  const [componentName, setComponentName] = useState('');
  const [material, setMaterial] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [tolerance, setTolerance] = useState('');
  const [application, setApplication] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const [quantity, setQuantity] = useState(1);

  const [rightsAccepted, setRightsAccepted] = useState(false);
  const [rightsError, setRightsError] = useState('');
  const [formError, setFormError] = useState('');

  const [confirmation, setConfirmation] = useState(false);

  function validateForm(): boolean {
    let valid = true;

    setFormError('');
    setRightsError('');

    if (!componentName.trim()) {
      setFormError('Please enter the component name or type.');
      valid = false;
    }

    if (!dimensions.trim()) {
      setFormError('Please enter the component dimensions or approximate measurements.');
      valid = false;
    }

    if (upload.state !== 'success' || !upload.design) {
      setFormError('Please upload a component drawing or reference file.');
      valid = false;
    }

    if (!rightsAccepted) {
      setRightsError(
        'Please confirm that you have permission to share this drawing or reference.'
      );
      valid = false;
    }

    return valid;
  }

  function getSpecifications() {
    return {
      componentName: componentName.trim(),
      material: material.trim() || 'Not specified',
      dimensions: dimensions.trim(),
      tolerance: tolerance.trim() || 'Not specified',
      application: application.trim() || 'Not specified',
      additionalRequirements:
        additionalRequirements.trim() || 'None',
      drawingReference: upload.design?.id ?? 'Not provided',
    };
  }

  function handleAddToCart() {
    if (!validateForm() || !upload.design) return;

    const requestId = generateOrderRequestId();

    addItem({
      productId: 'custom-component-request',
      name: componentName.trim(),
      quantity,
      specifications: {
        ...getSpecifications(),
        requestId,
      },
      image: upload.design.previewUrl ?? undefined,
    });

    setConfirmation(true);

    window.setTimeout(() => {
      setConfirmation(false);
    }, 3000);
  }

  function handleOrderOnWhatsApp() {
    if (!validateForm() || !upload.design) return;

    const requestId = generateOrderRequestId();

    openOrder({
      requestId,
      items: [
        {
          cartItemId: requestId,
          productId: 'custom-component-request',
          name: componentName.trim(),
          quantity,
          specifications: getSpecifications(),
        },
      ],
      subtotal: 0,
    });
  }

  return (
    <>
      <SeoHead
        title="Custom Hardware Components"
        description="Request custom-manufactured mechanical components. Share your technical drawings and specifications to receive a manufacturing quotation."
      />

      {/* Hero Section */}
      <section className="bg-ink py-16 text-white sm:py-24">
        <Container className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
            Custom Manufacturing
          </p>

          <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Custom Hardware Components
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Have a specific mechanical component requirement?
            Share your technical drawings and specifications.
            Our team will review your requirements and help you
            with a suitable manufacturing solution.
          </p>
        </Container>
      </section>

      {/* How It Works */}
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((step) => (
              <div key={step.title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                  <step.icon
                    className="h-5 w-5 text-brand-primary"
                    aria-hidden="true"
                  />
                </span>

                <div>
                  <h2 className="text-sm font-semibold text-ink">
                    {step.title}
                  </h2>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Custom Component Request Form */}
      <Container className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">

          {/* Left Side: Form */}
          <div className="space-y-7">

            {/* Component Details */}
            <section>
              <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-ink">
                1. Component Details
              </h2>

              <div className="space-y-4">

                <div>
                  <label
                    htmlFor="componentName"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Component Name / Type *
                  </label>

                  <input
                    id="componentName"
                    type="text"
                    value={componentName}
                    onChange={(e) => setComponentName(e.target.value)}
                    placeholder="e.g. Custom Industrial Shaft"
                    className="w-full rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="material"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Required Material
                  </label>

                  <input
                    id="material"
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    placeholder="e.g. Stainless Steel, Aluminium, Cast Iron"
                    className="w-full rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="dimensions"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Dimensions / Measurements *
                  </label>

                  <textarea
                    id="dimensions"
                    rows={3}
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Enter length, width, diameter, thickness or other measurements."
                    className="w-full resize-y rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tolerance"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Required Tolerance
                  </label>

                  <input
                    id="tolerance"
                    type="text"
                    value={tolerance}
                    onChange={(e) => setTolerance(e.target.value)}
                    placeholder="e.g. ±0.05 mm"
                    className="w-full rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="application"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Application / Intended Use
                  </label>

                  <textarea
                    id="application"
                    rows={2}
                    value={application}
                    onChange={(e) => setApplication(e.target.value)}
                    placeholder="Describe where and how the component will be used."
                    className="w-full resize-y rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="additionalRequirements"
                    className="mb-1.5 block text-sm font-medium text-ink"
                  >
                    Additional Requirements
                  </label>

                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    value={additionalRequirements}
                    onChange={(e) =>
                      setAdditionalRequirements(e.target.value)
                    }
                    placeholder="Any finishing, coating, operating conditions or other requirements?"
                    className="w-full resize-y rounded-button border border-border bg-white px-3 py-3 text-sm outline-none focus:border-brand-primary"
                  />
                </div>

              </div>
            </section>

            {/* Drawing Upload */}
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink">
                2. Upload Technical Drawing
              </h2>

              <FileUploader
                state={upload.state}
                progress={upload.progress}
                error={upload.error}
                onSelectFile={upload.selectFile}
                onRetry={upload.retry}
                previewUrl={upload.design?.previewUrl}
              />

              <p className="mt-3 text-xs leading-relaxed text-muted">
                Upload your component drawing, CAD reference image,
                technical document or existing component photograph.
                Please use the highest-quality file available.
              </p>
            </section>

            {/* Quantity */}
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink">
                3. Required Quantity
              </h2>

              <QuantitySelector
                value={quantity}
                onChange={setQuantity}
              />
            </section>

            {/* Rights Confirmation */}
            <section>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-ink">
                4. Drawing Confirmation
              </h2>

              <label className="flex cursor-pointer items-start gap-3 text-sm text-muted">
                <input
                  type="checkbox"
                  checked={rightsAccepted}
                  onChange={(e) => setRightsAccepted(e.target.checked)}
                  className="mt-1"
                />

                <span>
                  I confirm that I have permission to share this
                  drawing, design or reference material for quotation
                  and manufacturing evaluation.
                </span>
              </label>

              {rightsError && (
                <p className="mt-2 text-xs text-error">
                  {rightsError}
                </p>
              )}
            </section>

            {formError && (
              <p className="text-sm font-medium text-error">
                {formError}
              </p>
            )}

          </div>

          {/* Right Side: Summary */}
          <div>
            <div className="rounded-feature border border-border bg-white p-5 sm:p-6">

              <h2 className="text-sm font-semibold uppercase tracking-wide text-ink">
                Request Summary
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Review your component requirements before submitting
                your manufacturing enquiry.
              </p>

              <dl className="mt-6 space-y-4 text-sm">

                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Component</dt>
                  <dd className="text-right font-medium text-ink">
                    {componentName || 'Not specified'}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Material</dt>
                  <dd className="text-right font-medium text-ink">
                    {material || 'Not specified'}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Quantity</dt>
                  <dd className="font-medium text-ink">
                    {quantity}
                  </dd>
                </div>

                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Drawing</dt>
                  <dd className="font-medium text-ink">
                    {upload.state === 'success'
                      ? 'Uploaded'
                      : 'Not uploaded'}
                  </dd>
                </div>

              </dl>

              <div className="mt-6 border-t border-border pt-5">
                <div className="flex justify-between gap-4">
                  <span className="text-sm text-muted">
                    Estimated Price
                  </span>

                  <span className="text-sm font-semibold text-ink">
                    Request a Quote
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-muted">
                  Pricing depends on material, dimensions,
                  manufacturing complexity and quantity.
                  Our team will confirm the quotation after reviewing
                  your requirements.
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3">

                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleAddToCart}
                  disabled={upload.state !== 'success'}
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />

                  {confirmation
                    ? 'Request Added'
                    : 'Add Request to Cart'}
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleOrderOnWhatsApp}
                  disabled={upload.state !== 'success'}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Submit Enquiry on WhatsApp
                </Button>

              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                This is a quotation request, not a confirmed purchase.
                Our team will review your requirements and contact
                you to discuss pricing and delivery.
              </p>

            </div>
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