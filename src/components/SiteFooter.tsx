import { ArrowUpRight, Github } from 'lucide-react';
import { BrandMark } from './BrandMark';

const GITHUB_PROFILE = 'https://github.com/armindashti';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand" href="#/" aria-label="Dashti Technologies, home">
              <BrandMark size={32} />
              <span className="brand-name">
                <strong>Dashti</strong>
                <span>Technologies</span>
              </span>
            </a>
            <p>Independent software studio. Tools for thinking, building, and staying in control.</p>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <a href="#/products">Products</a>
            <a href="#/contact">Contact us</a>
            <a href="#/about">About us</a>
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
          <span>© 2026 Dashti Technologies LLC</span>
        </div>
      </div>
    </footer>
  );
}
