export type ProductCategory =
  | 'bearing'
  | 'motor'
  | 'gearbox'
  | 'pump'
  | 'shaft'
  | 'coupling'
  | 'belt-pulley'
  | 'fastener'
  | 'spare-part'
  | 'custom-component';

export type ProductSpecificationField = {
  key: string;
  label: string;
  unit?: string;
  required?: boolean;
  placeholder?: string;
  options?: string[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;

  // Leave undefined when the product requires a quotation.
  price?: number;
  currency: 'INR';

  images: string[];

  sku?: string;
  manufacturer?: string;

  // Specifications already known about this product.
  technicalSpecifications?: Record<string, string>;

  // Specifications the customer can select or enter.
  specificationFields?: ProductSpecificationField[];

  applications?: string[];
  deliveryEstimate?: string;
  datasheetUrl?: string;

  available: boolean;
  comingSoon?: boolean;
  featured?: boolean;
  tags?: string[];
};