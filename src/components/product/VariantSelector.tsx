import type { ProductSpecificationField } from '@/types';

type SpecificationSelectorProps = {
  fields: ProductSpecificationField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  errors?: Record<string, string>;
};

export function SpecificationSelector({
  fields,
  values,
  onChange,
  errors = {},
}: SpecificationSelectorProps) {
  if (fields.length === 0) return null;

  return (
    <div className="space-y-5">
      <h2 className="text-sm font-semibold text-ink">
        Select Technical Specifications
      </h2>

      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={field.key}
            className="mb-2 block text-sm font-medium text-ink"
          >
            {field.label}
            {field.unit ? ` (${field.unit})` : ''}
            {field.required && (
              <span className="text-error"> *</span>
            )}
          </label>

          {field.options && field.options.length > 0 ? (
            <select
              id={field.key}
              value={values[field.key] ?? ''}
              onChange={(event) =>
                onChange(field.key, event.target.value)
              }
              className="w-full rounded-button border border-border bg-white px-3 py-3 text-sm"
            >
              <option value="">Select {field.label}</option>

              {field.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.key}
              type="text"
              value={values[field.key] ?? ''}
              placeholder={field.placeholder ?? `Enter ${field.label}`}
              onChange={(event) =>
                onChange(field.key, event.target.value)
              }
              className="w-full rounded-button border border-border bg-white px-3 py-3 text-sm"
            />
          )}

          {errors[field.key] && (
            <p className="mt-1 text-xs text-error" role="alert">
              {errors[field.key]}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}