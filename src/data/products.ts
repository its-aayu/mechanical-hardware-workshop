import type { Product } from '@/types';

/**
 * Hardware Workshop Product Catalogue
 *
 * Add verified workshop products here.
 * Do not add estimated prices or technical specifications.
 * Products without a price will display "Request a Quote".
 */

export const products: Product[] = [
  {
    id: 'HW-BR001',

    slug: 'deep-groove-ball-bearing-6205',

    name: 'Deep Groove Ball Bearing 6205',

    category: 'bearing',

    description:
      '6205 Deep Groove Ball Bearing. Contact our team for product availability, technical specifications, pricing, and suitability for your application.',

    currency: 'INR',

    images: [
      '/assets/brand/hw-6205-ball-bearing.png',
    ],

    sku: 'HW-BR001',

    technicalSpecifications: {
      'Bearing Type': 'Deep Groove Ball Bearing',
      Model: '6205',
    },

    available: true,

    featured: true,

    tags: [
      'Bearing',
      'Deep Groove',
      '6205',
      'Industrial Hardware',
    ],
  },
];

/**
 * Find a product using its URL slug.
 */
export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

/**
 * Get products belonging to a particular category.
 */
export function getProductsByCategory(category: string) {
  return products.filter((product) => product.category === category);
}

/**
 * Get featured products for the homepage.
 */
export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}