import { ArrowDown, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { HeroOrbit } from './HeroOrbit';

const tickerItems = [...products, ...products];

export function HomePage() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-enter hero-enter--one">
            <span className="status-dot" />
            Independent software studio
          </p>

          <h1 id="hero-title" className="hero-title hero-enter hero-enter--two">
            Software that
            <br />
            <em>earns</em> its place.
          </h1>

          <p className="hero-lead hero-enter hero-enter--three">
            Seven products. One conviction: tools should feel fast, respect your data, and
            work beautifully in any language.
          </p>

          <div className="hero-actions hero-enter hero-enter--four">
            <a className="button button--primary button--large" href="#/products">
              Explore the products
              <ArrowDown size={17} />
            </a>
            <a className="button button--ghost button--large" href="#/about">
              About us
              <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-art hero-enter hero-enter--art">
          <HeroOrbit products={products} />
        </div>
      </div>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {tickerItems.map((product, index) => (
            <span className="ticker-item" key={`${product.id}-${index}`}>
              {product.name}
              <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
