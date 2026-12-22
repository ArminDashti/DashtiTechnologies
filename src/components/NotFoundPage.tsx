export function NotFoundPage() {
  return (
    <section className="section page-section not-found" aria-labelledby="not-found-title">
      <div className="container">
        <p className="section-kicker">
          <span>404</span>
          Not found
        </p>
        <h1 id="not-found-title" className="page-title">
          This page <em>isn&apos;t here.</em>
        </h1>
        <p className="not-found-lead">
          The address might be mistyped, or the page may have moved. Head back home or pick a
          product from the portfolio.
        </p>
        <div className="not-found-actions">
          <a className="button button--primary" href="#/">
            Back home
          </a>
          <a className="button button--ghost" href="#/products">
            Browse products
          </a>
        </div>
      </div>
    </section>
  );
}
