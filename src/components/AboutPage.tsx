import type { CSSProperties } from 'react';
import { ArrowRight, ArrowUpRight, CheckCheck, GitBranch, Github, Languages, ShieldCheck, Sparkles } from 'lucide-react';

const GITHUB_PROFILE = 'https://github.com/armindashti';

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

export function AboutPage() {
  return (
    <>
      <section className="section studio-section page-section" aria-labelledby="about-title">
        <div className="container">
          <div className="studio-card studio-card--solo" data-reveal>
            <div className="studio-copy">
              <p className="section-kicker">
                <span>02</span>
                About us
              </p>
              <h1 id="about-title" className="page-title">
                Built by <em>Armin Dashti.</em>
              </h1>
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
                <a className="button button--ghost" href="#/products">
                  Browse all products
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section approach-section" aria-labelledby="approach-title">
        <div className="container approach-grid">
          <div className="approach-intro" data-reveal>
            <p className="section-kicker">
              <span>03</span>
              How we build
            </p>
            <h2 id="approach-title" className="page-title">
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
    </>
  );
}
