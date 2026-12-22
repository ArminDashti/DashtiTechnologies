import type { CSSProperties, MouseEvent, PointerEvent } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Product } from '../data/products';
import { asset } from '../lib/asset';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onOpen: (product: Product) => void;
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const cardStyle = {
    '--accent': product.accent,
    '--accent-rgb': product.accentRgb,
  } as CSSProperties;

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - bounds.top}px`);
  };

  const handleOpen = () => onOpen(product);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.stopPropagation();
  };

  return (
    <article
      className={`product-card card--${product.id}`}
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onClick={handleOpen}
    >
      <header className="card-head">
        <span className="card-index">{product.index}</span>
        <span className="card-rule" aria-hidden="true" />
        <span className="card-category">{product.category}</span>
        <button
          type="button"
          className="card-arrow"
          aria-label={`Open ${product.name} details`}
          onClick={(event) => {
            event.stopPropagation();
            handleOpen();
          }}
        >
          <ArrowUpRight size={18} />
        </button>
      </header>

      <ProductVisual id={product.id} />

      <div className="card-copy">
        <span className={`product-logo product-logo--${product.id}`}>
          <img src={asset(product.logo)} alt={product.logoAlt} draggable={false} />
        </span>
        <div className="card-copy-text">
          <h3>
            <button
              type="button"
              className="card-title-button"
              onClick={(event) => {
                event.stopPropagation();
                handleOpen();
              }}
            >
              {product.name}
            </button>
          </h3>
          <p>{product.summary}</p>
        </div>
      </div>

      <footer className="card-foot">
        <span className="card-tagline">{product.tagline}</span>
        <div className="card-actions">
          <a
            className="card-explore"
            href={product.site}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`Visit ${product.name} at ${product.site}`}
            onClick={handleLinkClick}
          >
            Visit
            <ArrowUpRight size={14} />
          </a>
          <a
            className="card-github"
            href={product.repo}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={`${product.name} on GitHub`}
            onClick={handleLinkClick}
          >
            <Github size={16} />
          </a>
        </div>
      </footer>
    </article>
  );
}
