import { useEffect } from 'react';
import { products } from './data/products';
import { useRoute } from './lib/router';
import type { Route } from './lib/router';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { NotFoundPage } from './components/NotFoundPage';
import { ProductPage } from './components/ProductPage';
import { ProductsPage } from './components/ProductsPage';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';

function routeKey(route: Route): string {
  return route.name === 'product' ? `product:${route.id}` : route.name;
}

function routeTitle(route: Route): string {
  switch (route.name) {
    case 'home':
      return 'Dashti Technologies — Software that earns its place';
    case 'products':
      return 'Products — Dashti Technologies';
    case 'product': {
      const product = products.find((item) => item.id === route.id);
      return `${product ? product.name : 'Product'} — Dashti Technologies`;
    }
    case 'about':
      return 'About us — Dashti Technologies';
    case 'contact':
      return 'Contact us — Dashti Technologies';
    default:
      return 'Page not found — Dashti Technologies';
  }
}

function RouteView({ route }: { route: Route }) {
  switch (route.name) {
    case 'home':
      return <HomePage />;
    case 'products':
      return <ProductsPage />;
    case 'product': {
      const product = products.find((item) => item.id === route.id);
      return product ? <ProductPage product={product} /> : <NotFoundPage />;
    }
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const route = useRoute();
  const key = routeKey(route);
  const isHome = route.name === 'home';

  useEffect(() => {
    document.documentElement.classList.toggle('is-home', isHome);
  }, [isHome]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = routeTitle(route);
  }, [key, route]);

  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    root.classList.add('reveal-ready');

    if (!elements.length) {
      return;
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);

  return (
    <div className={`page${isHome ? ' page--home' : ''}`} id="top">
      {!isHome && (
        <a
          className="skip-link"
          href="#main"
          onClick={(event) => {
            event.preventDefault();
            document.getElementById('main')?.focus();
          }}
        >
          Skip to content
        </a>
      )}

      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-grid" />
        <div className="backdrop-glow backdrop-glow--one" />
        <div className="backdrop-glow backdrop-glow--two" />
        <div className="backdrop-noise" />
      </div>

      <SiteHeader route={route} />

      <main id="main" tabIndex={-1}>
        <RouteView route={route} />
      </main>

      {!isHome && <SiteFooter />}
    </div>
  );
}
