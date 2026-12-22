import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import { products } from '../data/products';
import { asset } from '../lib/asset';
import { productHref } from '../lib/router';
import type { Route } from '../lib/router';
import { BrandMark } from './BrandMark';

const GITHUB_PROFILE = 'https://github.com/armindashti';

const productsByName = [...products].sort((a, b) =>
  a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }),
);

interface SiteHeaderProps {
  route: Route;
}

export function SiteHeader({ route }: SiteHeaderProps) {
  const isProductsActive = route.name === 'products' || route.name === 'product';

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#/" aria-label="Dashti Technologies, home">
          <BrandMark size={34} />
          <span className="brand-name">
            <strong>Dashti</strong>
            <span>Technologies</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <div className="nav-item nav-item--products">
            <a
              href="#/products"
              className="nav-products-link"
              aria-current={isProductsActive ? 'page' : undefined}
              aria-haspopup="true"
            >
              Products
              <ChevronDown size={13} className="nav-caret" aria-hidden="true" />
            </a>

            <div className="nav-menu" role="menu" aria-label="Products">
              <div className="nav-menu-panel">
                {productsByName.map((product) => (
                  <a
                    key={product.id}
                    className="nav-menu-link"
                    href={productHref(product.id)}
                    role="menuitem"
                    aria-current={
                      route.name === 'product' && route.id === product.id ? 'page' : undefined
                    }
                  >
                    <span className={`nav-menu-icon nav-menu-icon--${product.id}`}>
                      <img src={asset(product.logo)} alt="" draggable={false} />
                    </span>
                    <span className="nav-menu-text">
                      <strong>{product.name}</strong>
                      <small>{product.category}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <a href="#/contact" aria-current={route.name === 'contact' ? 'page' : undefined}>
            Contact us
          </a>
          <a href="#/about" aria-current={route.name === 'about' ? 'page' : undefined}>
            About us
          </a>
        </nav>

        <a
          className="header-cta"
          href={GITHUB_PROFILE}
          target="_blank"
          rel="noreferrer noopener"
        >
          <Github size={16} />
          <span>GitHub</span>
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
