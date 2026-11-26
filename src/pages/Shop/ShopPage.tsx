import { useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';

import { Container } from '@/components/common/Container';
import { ProductCard } from '@/components/product/ProductCard';
import { SeoHead } from '@/components/common/SeoHead';

import { products } from '@/data/products';
import { categories, getCategoryBySlug } from '@/data/categories';

import { cn } from '@/utils/cn';
import { track } from '@/services/analytics/track';

export function ShopPage() {
  const { category: categorySlug } = useParams<{
    category?: string;
  }>();

  const activeCategory = categorySlug
    ? getCategoryBySlug(categorySlug)
    : undefined;

  const visibleProducts = useMemo(() => {
    if (!activeCategory) return products;

    return products.filter(
      (product) => product.category === activeCategory.id,
    );
  }, [activeCategory]);

  useEffect(() => {
    if (activeCategory) {
      track({
        name: 'category_view',
        category: activeCategory.id,
      });
    }
  }, [activeCategory]);

  const pageTitle = activeCategory
    ? activeCategory.label
    : 'Mechanical Hardware';

  return (
    <>
      <SeoHead
        title={pageTitle}
        description={
          activeCategory
            ? activeCategory.description
            : 'Explore mechanical hardware, industrial components and custom-manufactured parts.'
        }
      />

      <Container className="py-10 sm:py-14">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold sm:text-4xl">
            {pageTitle}
          </h1>

          <p className="mt-2 max-w-xl text-sm text-muted">
            {activeCategory
              ? activeCategory.description
              : 'Explore our range of mechanical components and industrial hardware solutions.'}
          </p>
        </div>

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Product Categories"
        >
          <Link
            to="/shop"
            role="tab"
            aria-selected={!activeCategory}
            className={cn(
              'rounded-pill border px-4 py-2 text-sm font-medium',
              !activeCategory
                ? 'border-ink bg-ink text-white'
                : 'border-ink/20 text-ink hover:border-ink/40',
            )}
          >
            All Products
          </Link>

          {categories.map((category) => (
            <Link
              key={category.id}
              to={`/shop/${category.slug}`}
              role="tab"
              aria-selected={activeCategory?.id === category.id}
              className={cn(
                'rounded-pill border px-4 py-2 text-sm font-medium',
                activeCategory?.id === category.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-ink/20 text-ink hover:border-ink/40',
              )}
            >
              {category.label}
            </Link>
          ))}
        </div>

        {visibleProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-base font-medium text-ink">
              No products available yet.
            </p>

            <p className="mt-2 text-sm text-muted">
              Contact our team if you need a specific component.
            </p>

            <Link
              to="/contact"
              className="mt-4 inline-block text-sm font-semibold text-brand-primary hover:underline"
            >
              Contact Workshop
            </Link>
          </div>
        )}
      </Container>
    </>
  );
}