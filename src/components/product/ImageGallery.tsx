import { useState } from 'react';
import { cn } from '@/utils/cn';

type ImageGalleryProps = {
  images: string[];
  name: string;
};

export function ImageGallery({ images, name }: ImageGalleryProps) {
  const [active, setActive] = useState(0);

  const activeImage = images[active] || images[0];

  if (!activeImage) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-2xl bg-surface text-muted">
        Product image unavailable
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Main Product Image */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-border bg-[#f1f3f5] p-4 sm:aspect-[4/3] sm:p-6 lg:p-8">
        <img
          src={activeImage}
          alt={name}
          className="h-full w-full object-contain"
          loading="eager"
          fetchPriority="high"
        />

        {/* <span className="absolute bottom-4 left-4 rounded-md border border-border bg-white/90 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur">
          Product Image
        </span> */}
      </div>

      {/* Image Thumbnails */}
      {images.length > 1 && (
        <div
          className="mt-4 flex flex-wrap gap-3"
          role="group"
          aria-label="Product images"
        >
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              aria-label={`View image ${index + 1} of ${images.length}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={cn(
                'flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl border-2 bg-surface p-1 transition',
                active === index
                  ? 'border-brand-primary'
                  : 'border-border hover:border-brand-primary/50',
              )}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-contain"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}