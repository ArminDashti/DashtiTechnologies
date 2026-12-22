import type { CSSProperties } from 'react';
import type { Product } from '../data/products';
import { asset } from '../lib/asset';
import { productHref } from '../lib/router';
import { BrandMark } from './BrandMark';

const ORBIT_RADIUS = 43.5;

interface HeroOrbitProps {
  products: Product[];
}

export function HeroOrbit({ products }: HeroOrbitProps) {
  return (
    <div className="orbit" aria-label="Product constellation">
      <div className="orbit-glow" aria-hidden="true" />
      <div className="orbit-ring orbit-ring--outer" aria-hidden="true" />
      <div className="orbit-ring orbit-ring--middle" aria-hidden="true" />
      <div className="orbit-ring orbit-ring--inner" aria-hidden="true" />

      <div className="orbit-core">
        <BrandMark size={38} />
        <strong>7 products</strong>
        <span>one studio</span>
      </div>

      {products.map((product, index) => {
        const angle = -90 + index * (360 / products.length);
        const radians = (angle * Math.PI) / 180;
        const x = 50 + ORBIT_RADIUS * Math.cos(radians);
        const y = 50 + ORBIT_RADIUS * Math.sin(radians);

        const itemStyle = {
          left: `${x}%`,
          top: `${y}%`,
          '--accent': product.accent,
          '--accent-rgb': product.accentRgb,
        } as CSSProperties;

        return (
          <div
            className={`orbit-item orbit-item--${product.id}`}
            style={itemStyle}
            key={product.id}
          >
            <a
              className="orbit-button"
              href={productHref(product.id)}
              style={{ animationDelay: `${index * -0.7}s` }}
              aria-label={`Open ${product.name} page`}
            >
              <img src={asset(product.logo)} alt="" draggable={false} />
              <span className="orbit-tooltip">
                {product.name}
                <em>{product.category}</em>
              </span>
            </a>
          </div>
        );
      })}
    </div>
  );
}
