import type { CartItem } from '@/types';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/utils/money';

export type OrderDraft = {
  requestId: string;
  items: CartItem[];
  subtotal: number;
};

function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.contact.whatsappNumber;
  const encoded = encodeURIComponent(message);

  return number
    ? `https://wa.me/${number}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

function formatItemBlock(item: CartItem): string {
  const lines = [
    `${item.productId} — ${item.name}`,
  ];

  if (item.specifications) {
    lines.push('Technical Specifications:');

    Object.entries(item.specifications).forEach(
      ([key, value]) => {
        lines.push(`${key}: ${value}`);
      },
    );
  }

  lines.push(`Quantity: ${item.quantity}`);

  lines.push(
    item.price !== undefined
      ? `Estimated Price: ${formatPrice(item.price * item.quantity)}`
      : 'Price: To be confirmed',
  );

  return lines.join('\n');
}

export function buildOrderMessage(order: OrderDraft): string {
  const itemBlocks = order.items
    .map(formatItemBlock)
    .join('\n\n');

  return [
    `Hello ${siteConfig.brand.name}!`,
    '',
    'I would like to enquire about the following mechanical components:',
    '',
    `Reference: ${order.requestId}`,
    '',
    itemBlocks,
    '',
    order.items.every((item) => item.price !== undefined)
      ? `Estimated Total: ${formatPrice(order.subtotal)}`
      : 'Final quotation: Please confirm the pricing.',
    '',
    'Please share availability, pricing and delivery details.',
  ].join('\n');
}

export function generateWhatsAppOrderUrl(order: OrderDraft) {
  return buildWhatsAppUrl(buildOrderMessage(order));
}

export function generateServiceInquiryUrl(serviceName?: string) {
  const message = serviceName
    ? `Hello ${siteConfig.brand.name}! I would like to enquire about ${serviceName}.`
    : `Hello ${siteConfig.brand.name}! I would like to enquire about your workshop services.`;

  return buildWhatsAppUrl(message);
}

export function generateGeneralContactUrl() {
  return buildWhatsAppUrl(
    `Hello ${siteConfig.brand.name}! I have a general enquiry.`,
  );
}

export function generateCustomDesignInterestUrl() {
  return buildWhatsAppUrl(
    `Hello ${siteConfig.brand.name}! I would like to enquire about custom-manufactured mechanical components.`,
  );
}