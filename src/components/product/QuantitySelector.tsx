import { Minus, Plus } from 'lucide-react';
import { siteConfig } from '@/config/site';

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
};

export function QuantitySelector({
  value,
  onChange,
}: QuantitySelectorProps) {
  const { min, max } = siteConfig.quantity;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <span
        className="text-sm font-semibold text-ink"
        id="quantity-label"
      >
        Quantity
      </span>

      <div
        className="inline-flex h-12 items-center overflow-hidden rounded-xl border border-border bg-white"
        role="group"
        aria-labelledby="quantity-label"
      >
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label="Decrease quantity"
          className="flex h-full w-12 items-center justify-center text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>

        <span
          className="min-w-12 text-center text-sm font-semibold tabular-nums text-ink"
          aria-live="polite"
        >
          {value}
        </span>

        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label="Increase quantity"
          className="flex h-full w-12 items-center justify-center text-ink transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-30"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}