import type { ProductCategory } from '@/types';

export type CategoryDefinition = {
  id: ProductCategory;
  slug: string;
  label: string;
  description: string;
};

export const categories: CategoryDefinition[] = [
  {
    id: 'bearing',
    slug: 'bearings',
    label: 'Bearings',
    description: 'Industrial bearings and mechanical rotation components.',
  },
  {
    id: 'motor',
    slug: 'motors',
    label: 'Electric Motors',
    description: 'Electric motors for industrial and mechanical applications.',
  },
  {
    id: 'gearbox',
    slug: 'gearboxes',
    label: 'Gearboxes',
    description: 'Mechanical power transmission and speed reduction systems.',
  },
  {
    id: 'pump',
    slug: 'pumps',
    label: 'Pumps',
    description: 'Industrial pumps and fluid handling equipment.',
  },
  {
    id: 'shaft',
    slug: 'shafts',
    label: 'Shafts',
    description: 'Precision mechanical shafts and rotating components.',
  },
  {
    id: 'coupling',
    slug: 'couplings',
    label: 'Couplings',
    description: 'Mechanical couplings for power transmission.',
  },
  {
    id: 'belt-pulley',
    slug: 'belts-pulleys',
    label: 'Belts & Pulleys',
    description: 'Industrial belts, pulleys and drive components.',
  },
  {
    id: 'fastener',
    slug: 'fasteners',
    label: 'Fasteners',
    description: 'Bolts, nuts, screws and industrial fastening solutions.',
  },
  {
    id: 'spare-part',
    slug: 'industrial-spare-parts',
    label: 'Industrial Spare Parts',
    description: 'Mechanical replacement parts and industrial components.',
  },
  {
    id: 'custom-component',
    slug: 'custom-components',
    label: 'Custom Components',
    description: 'Custom-manufactured mechanical components built to requirements.',
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}