import { useMemo, useState } from 'react';
import { filters, products } from '../data/products';
import type { Product, ProductFilter } from '../data/products';
import { productHref } from '../lib/router';
import { ProductCard } from './ProductCard';

type ActiveFilter = 'all' | ProductFilter;

function countProducts(filterId: ActiveFilter): number {
  if (filterId === 'all') {
    return products.length;
  }
  return products.filter((product) => product.filters.includes(filterId)).length;
}

export function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('all');

  const visibleProducts = useMemo(
    () =>
      activeFilter === 'all'
        ? products
        : products.filter((product) => product.filters.includes(activeFilter)),
    [activeFilter],
  );

  const openProduct = (product: Product) => {
    window.location.hash = productHref(product.id);
  };

  return (
    <section
      className="section products-section page-section"
      aria-labelledby="products-title"
    >
      <div className="container">
        <div className="section-head" data-reveal>
          <div className="section-head-main">
            <p className="section-kicker">
              <span>01</span>
              The portfolio
            </p>
            <h1 id="products-title" className="page-title">
              Seven tools. <em>Zero filler.</em>
            </h1>
          </div>
          <p className="section-lead">
            Each one starts with a real irritation and ends as software you can actually
            live in. Pick a lane, or look through the whole shelf.
          </p>
        </div>

        <div className="filter-bar" data-reveal>
          <div className="filters" role="group" aria-label="Filter products">
            {filters.map((filter) => {
              const count = countProducts(filter.id);
              const isActive = activeFilter === filter.id;

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`filter-pill${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.label}
                  <span>{String(count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
          <span className="filter-result" aria-live="polite">
            Showing {String(visibleProducts.length).padStart(2, '0')} of 07
          </span>
        </div>

        <div className={`products-grid${activeFilter !== 'all' ? ' is-filtered' : ''}`}>
          {visibleProducts.map((product) => (
            <ProductCard
              key={`${activeFilter}-${product.id}`}
              product={product}
              onOpen={openProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
