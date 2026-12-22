import type { CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github, Globe } from 'lucide-react';
import { products } from '../data/products';
import type { Product } from '../data/products';
import { asset } from '../lib/asset';
import { productHref } from '../lib/router';
import { ProductVisual } from './ProductVisual';

interface ProductPageProps {
  product: Product;
}

export function ProductPage({ product }: ProductPageProps) {
  const productIndex = products.findIndex((item) => item.id === product.id);
  const previous = products[(productIndex - 1 + products.length) % products.length];
  const next = products[(productIndex + 1) % products.length];

  const pageStyle = {
    '--accent': product.accent,
    '--accent-rgb': product.accentRgb,
  } as CSSProperties;

  const previousStyle = {
    '--pager-accent': previous.accent,
    '--pager-rgb': previous.accentRgb,
  } as CSSProperties;

  const nextStyle = {
    '--pager-accent': next.accent,
    '--pager-rgb': next.accentRgb,
  } as CSSProperties;

  return (
    <div className="product-page" style={pageStyle}>
      <div className="container">
        <a className="back-link" href="#/products">
          <ArrowLeft size={16} />
          All products
        </a>

        <article className="product-detail">
          <div className="product-detail-visual">
            <div className="detail-meta">
              <span className="detail-index">{product.index} / 07</span>
              <span>{product.category}</span>
            </div>
            <div className="product-detail-stage">
              <ProductVisual id={product.id} />
            </div>
            <div className="detail-stack">
              <span className="mini-label">Built with</span>
              <ul>
                {product.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="product-detail-content">
            <div className="detail-title-row">
              <span className={`product-logo product-logo--${product.id}`}>
                <img src={asset(product.logo)} alt={product.logoAlt} />
              </span>
              <div>
                <span className="mini-label">{product.category}</span>
                <h1>{product.name}</h1>
              </div>
            </div>

            <p className="detail-tagline">{product.tagline}</p>
            <p className="detail-description">{product.description}</p>

            <div className="detail-highlights">
              <span className="mini-label">What&apos;s inside</span>
              <ul>
                {product.highlights.map((highlight) => (
                  <li key={highlight}>
                    <span>
                      <Check size={13} strokeWidth={2.6} />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <a
                className="button button--primary"
                href={product.site}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Globe size={17} />
                Visit {product.name}
                <ArrowUpRight size={16} />
              </a>
              <a
                className="button button--ghost"
                href={product.repo}
                target="_blank"
                rel="noreferrer noopener"
              >
                <Github size={17} />
                View source
              </a>
            </div>
          </div>
        </article>

        <nav className="product-pager" aria-label="More products">
          <a className="pager-link" href={productHref(previous.id)} style={previousStyle}>
            <span className="mini-label">
              <ArrowLeft size={13} />
              Previous
            </span>
            <strong>{previous.name}</strong>
          </a>
          <a
            className="pager-link pager-link--next"
            href={productHref(next.id)}
            style={nextStyle}
          >
            <span className="mini-label">
              Next
              <ArrowRight size={13} />
            </span>
            <strong>{next.name}</strong>
          </a>
        </nav>
      </div>
    </div>
  );
}
