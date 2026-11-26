import { Link } from 'react-router-dom';

import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';

import { Container } from '@/components/common/Container';
import { Image } from '@/components/common/Image';

import {
  Button,
  buttonClasses,
} from '@/components/common/Button';

import { SeoHead } from '@/components/common/SeoHead';

import { WhatsAppFallbackModal } from '@/components/cart/WhatsAppFallbackModal';

import { useCart } from '@/context/CartContext';
import { useWhatsAppOrder } from '@/hooks/useWhatsAppOrder';

import { formatPrice } from '@/utils/money';
import { generateOrderRequestId } from '@/utils/id';

import { track } from '@/services/analytics/track';

export function CartPage() {
  const {
    items,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
  } = useCart();

  const {
    openOrder,
    fallback,
    closeFallback,
  } = useWhatsAppOrder();

  const hasUnpricedItems = items.some(
    (item) => item.price === undefined,
  );

  function handleContinueToWhatsApp() {
    openOrder({
      requestId: generateOrderRequestId(),
      items,
      subtotal,
    });
  }

  if (items.length === 0) {
    return (
      <>
        <SeoHead
          title="Your Enquiry Cart"
          description="Review your selected mechanical components."
          noIndex
        />

        <Container className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-24 text-center">
          <ShoppingBag
            className="h-10 w-10 text-ink/30"
            aria-hidden="true"
          />

          <h1 className="text-xl font-semibold">
            Your Enquiry Cart is Empty
          </h1>

          <p className="text-sm text-muted">
            You haven't added any mechanical components yet.
          </p>

          <Link
            to="/shop"
            className={buttonClasses('primary', 'md')}
          >
            Explore Products
          </Link>
        </Container>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title="Your Enquiry Cart"
        description="Review your selected mechanical components before submitting an enquiry."
        noIndex
      />

      <Container className="py-10 sm:py-14">
        <h1 className="text-2xl font-semibold sm:text-3xl">
          Your Enquiry Cart
        </h1>

        <p className="mt-2 text-sm text-muted">
          Review your selected components and submit your
          requirements to our team.
        </p>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
          {/* Cart Items */}

          <ul className="divide-y divide-border">
            {items.map((item) => (
              <li
                key={item.cartItemId}
                className="flex gap-4 py-5"
              >
                {item.image && (
                  <div className="w-20 shrink-0 sm:w-24">
                    <Image
                      src={item.image}
                      alt={item.name}
                      aspectRatio="4 / 5"
                      className="rounded-md"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-sm font-medium text-ink">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-muted">
                      Product ID: {item.productId}
                    </p>

                    {/* Technical Specifications */}

                    {item.specifications &&
                      Object.keys(item.specifications).length > 0 && (
                        <div className="mt-3 space-y-1">
                          {Object.entries(item.specifications).map(
                            ([key, value]) => (
                              <p
                                key={key}
                                className="text-xs text-muted"
                              >
                                <span className="font-medium text-ink">
                                  {key}:
                                </span>{' '}
                                {value}
                              </p>
                            ),
                          )}
                        </div>
                      )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    {/* Quantity */}

                    <div className="flex items-center rounded-button border border-ink/20">
                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(item.cartItemId)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center text-ink disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>

                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          increaseQuantity(item.cartItemId)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center text-ink"
                      >
                        <Plus
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Price and Remove */}

                    <div className="flex items-center gap-3">
                      <p className="text-sm font-semibold text-ink">
                        {item.price !== undefined
                          ? formatPrice(item.price * item.quantity)
                          : 'Request a Quote'}
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          track({
                            name: 'remove_from_cart',
                            productId: item.productId,
                          });

                          removeItem(item.cartItemId);
                        }}
                        aria-label={`Remove ${item.name} from enquiry cart`}
                        className="text-ink/40 hover:text-error"
                      >
                        <Trash2
                          className="h-4 w-4"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Enquiry Summary */}

          <div className="h-fit rounded-feature border border-border bg-white p-6">
            <h2 className="text-base font-semibold">
              Enquiry Summary
            </h2>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">
                  Total Items
                </dt>

                <dd className="font-medium text-ink">
                  {items.reduce(
                    (total, item) => total + item.quantity,
                    0,
                  )}
                </dd>
              </div>

              <div className="flex justify-between">
                <dt className="text-muted">
                  Estimated Subtotal
                </dt>

                <dd className="font-medium text-ink">
                  {formatPrice(subtotal)}
                </dd>
              </div>
            </dl>

            {hasUnpricedItems && (
              <p className="mt-4 rounded-button bg-brand-primary/10 p-3 text-xs text-ink">
                Some products require a custom quotation.
                Our team will confirm their pricing after
                reviewing your enquiry.
              </p>
            )}

            <p className="mt-4 text-xs text-muted">
              Final pricing, availability and delivery
              details will be confirmed by our team.
            </p>

            <Button
              variant="primary"
              size="lg"
              className="mt-6 w-full"
              onClick={handleContinueToWhatsApp}
            >
              Send Enquiry via WhatsApp
            </Button>

            <Link
              to="/shop"
              className="mt-4 block text-center text-sm font-medium text-brand-primary hover:underline"
            >
              Continue Exploring Products
            </Link>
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