import type { ProductSpecificationField } from '@/types';

export type SpecificationValidationResult = {
  valid: boolean;
  errors: Record<string, string>;
};

export function validateSpecificationSelection(
  fields: ProductSpecificationField[] = [],
  values: Record<string, string> = {},
): SpecificationValidationResult {
  const errors: Record<string, string> = {};

  for (const field of fields) {
    const value = values[field.key]?.trim();

    if (field.required && !value) {
      errors[field.key] = `${field.label} is required.`;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}