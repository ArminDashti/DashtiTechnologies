import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCheck,
  GitBranch,
  Github,
  Languages,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { HeroOrbit } from './components/HeroOrbit';
import { ProductCard } from './components/ProductCard';
import { ProductDialog } from './components/ProductDialog';
import { filters, products } from './data/products';
import type { Product, ProductFilter } from './data/products';
import { asset } from './lib/asset';

type ActiveFilter = 'all' | ProductFilter;

const principles = [
  {
    number: '01',
    title: 'Local-first when it matters',
    body: 'Monitoring, browsing, and research run close to the metal — and your data, keys, and history stay where they belong.',
    icon: ShieldCheck,
  },
  {
    number: '02',
    title: 'Bilingual from day one',
    body: 'English and Persian are first-class citizens, with right-to-left layouts and typography treated as core engineering.',
    icon: Languages,
  },
  {
    number: '03',
    title: 'The last mile matters',
    body: "A feature isn't done at the API response. It's done when the PDF is exported, the dashboard is readable, and the edge case is handled.",
    icon: CheckCheck,
  },
  {
    number: '04',
    title: 'Built in the open',
    body: 'Every product lives on GitHub. Read the code, follow the commits, open an issue, or make it yours.',
    icon: GitBranch,
  },
];

const GITHUB_PROFILE = 'https://github.com/armindashti';

function countProducts(filterId: ActiveFilter): number {
  if (filterId === 'all') {
    return products.length;
  }
  return products.filter((product) => product.filters.includes(filterId)).length;
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('all');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const visibleProducts = useMemo(
    () =>
      activeFilter === 'all'
        ? products
        : products.filter((product) => product.filters.includes(activeFilter)),
    [activeFilter],
  );

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    root.classList.add('reveal-ready');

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
  }, []);

  const tickerItems = [...products, ...products];

  return (
    <div className={`page${isScrolled ? ' is-scrolled' : ''}`} id="top">
      <a className="skip-link" href="#products">
        Skip to products
      </a>

      <div className="backdrop" aria-hidden="true">
        <div className="backdrop-grid" />
        <div className="backdrop-glow backdrop-glow--one" />
        <div className="backdrop-glow backdrop-glow--two" />
        <div className="backdrop-noise" />
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Dashti Technologies, back to top">
            <BrandMark size={34} />
            <span className="brand-name">
              <strong>Dashti</strong>
              <span>Technologies</span>
            </span>
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a href="#products">Products</a>
            <a href="#approach">Approach</a>
            <a href="#studio">Studio</a>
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

      <main>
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
                <a className="button button--primary button--large" href="#products">
                  Explore the products
                  <ArrowDown size={17} />
                </a>
                <a className="button button--ghost button--large" href="#studio">
                  Meet the studio
                  <ArrowRight size={17} />
                </a>
              </div>

              <dl className="hero-stats hero-enter hero-enter--five">
                <div>
                  <dt>Products</dt>
                  <dd>07</dd>
                </div>
                <div>
                  <dt>Languages</dt>
                  <dd>EN · FA</dd>
                </div>
                <div>
                  <dt>Built</dt>
                  <dd>In the open</dd>
                </div>
              </dl>
            </div>

            <div className="hero-art hero-enter hero-enter--art">
              <HeroOrbit products={products} onSelect={setActiveProduct} />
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

        <section id="products" className="section products-section" aria-labelledby="products-title">
          <div className="container">
            <div className="section-head" data-reveal>
              <div className="section-head-main">
                <p className="section-kicker">
                  <span>01</span>
                  The portfolio
                </p>
                <h2 id="products-title">
                  Seven tools. <em>Zero filler.</em>
                </h2>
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
                  onOpen={setActiveProduct}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="section approach-section" aria-labelledby="approach-title">
          <div className="container approach-grid">
            <div className="approach-intro" data-reveal>
              <p className="section-kicker">
                <span>02</span>
                How we build
              </p>
              <h2 id="approach-title">
                Small studio.
                <br />
                <em>Long horizons.</em>
              </h2>
              <p className="section-lead">
                No growth hacks, no dark patterns, and no features that only look good in a
                demo. These are the four habits behind everything here.
              </p>
              <div className="approach-note">
                <Sparkles size={17} />
                <span>Useful on day one. Still a pleasure on day one thousand.</span>
              </div>
            </div>

            <ol className="principles">
              {principles.map((principle, index) => {
                const Icon = principle.icon;
                return (
                  <li
                    key={principle.number}
                    className="principle"
                    data-reveal
                    style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
                  >
                    <span className="principle-number">{principle.number}</span>
                    <div className="principle-copy">
                      <h3>{principle.title}</h3>
                      <p>{principle.body}</p>
                    </div>
                    <span className="principle-icon" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section id="studio" className="section studio-section" aria-labelledby="studio-title">
          <div className="container">
            <div className="studio-card" data-reveal>
              <div className="studio-portrait">
                <img
                  src={asset('armin.jpg')}
                  alt="Armin Dashti, the developer behind Dashti Technologies"
                  loading="lazy"
                />
                <span className="portrait-chip">
                  <BrandMark size={22} />
                  Armin Dashti · Dashti Technologies
                </span>
              </div>

              <div className="studio-copy">
                <p className="section-kicker">
                  <span>03</span>
                  The studio
                </p>
                <h2 id="studio-title">
                  Built by <em>Armin Dashti.</em>
                </h2>
                <p className="studio-lead">
                  Dashti Technologies is an independent studio for AI, developer, and everyday
                  software. The aim is simple: make tools that are useful on day one — and still
                  a pleasure to use years later.
                </p>
                <p className="studio-body">
                  From research pipelines and browser agents to weather maps and system
                  monitors, every product here shares the same bias: fewer gimmicks, more craft,
                  and respect for the people using it.
                </p>
                <div className="studio-actions">
                  <a
                    className="button button--primary"
                    href={GITHUB_PROFILE}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <Github size={17} />
                    Follow on GitHub
                    <ArrowUpRight size={15} />
                  </a>
                  <a className="button button--ghost" href="#products">
                    Browse all products
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="Dashti Technologies, back to top">
                <BrandMark size={32} />
                <span className="brand-name">
                  <strong>Dashti</strong>
                  <span>Technologies</span>
                </span>
              </a>
              <p>Independent software studio. Tools for thinking, building, and staying in control.</p>
            </div>

            <nav className="footer-nav" aria-label="Footer">
              <a href="#products">Products</a>
              <a href="#approach">Approach</a>
              <a href="#studio">Studio</a>
            </nav>

            <a
              className="footer-github"
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Github size={17} />
              github.com/armindashti
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="footer-bottom">
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer noopener">
              GitHub
              <ArrowUpRight size={13} />
            </a>
            <span>Created by Armin Dashti</span>
            <span>© {new Date().getFullYear()} Dashti Technologies</span>
          </div>
        </div>
      </footer>

      <ProductDialog product={activeProduct} onClose={() => setActiveProduct(null)} />
    </div>
  );
}
