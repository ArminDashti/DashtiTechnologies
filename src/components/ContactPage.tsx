import { ArrowRight } from 'lucide-react';

export function ContactPage() {
  return (
    <section className="section contact-section page-section" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-intro" data-reveal>
          <p className="section-kicker">
            <span>04</span>
            Contact us
          </p>
          <h1 id="contact-title" className="page-title">
            Let&apos;s talk about <em>your project.</em>
          </h1>
          <p className="section-lead">
            Questions about our products or a project in mind? Contact details are coming
            soon.
          </p>
        </div>

        <div className="contact-card" data-reveal>
          <span className="mini-label">Contact details</span>
          <h2>Coming soon</h2>
          <p>
            Phone, email, and address will be added here shortly. In the meantime, explore
            the product portfolio.
          </p>
          <a className="button button--primary" href="#/products">
            Browse products
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
