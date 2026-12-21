import {
  ArrowLeftRight,
  ArrowRight,
  ArrowUp,
  Bot,
  Building2,
  Check,
  ChevronRight,
  Code2,
  FileText,
  Languages,
  MapPin,
  Plug,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { ProductId } from '../data/products';

export function ProductVisual({ id }: { id: ProductId }) {
  if (id === 'helix') {
    return (
      <div className="viz viz-helix" aria-hidden="true">
        <div className="hx-node hx-prompt">
          <span className="mini-label">Prompt</span>
          <p>Map Iran&apos;s solar outlook for 2027</p>
          <div className="hx-context">
            <FileText size={12} />
            3 docs · 2 skills
          </div>
        </div>

        <div className="hx-link">
          <span />
          <ChevronRight size={14} />
        </div>

        <div className="hx-node hx-engine">
          <div className="hx-engine-head">
            <i className="pulse-dot" />
            OpenCode
          </div>
          <div className="hx-step">
            <Check size={12} /> Research
          </div>
          <div className="hx-step">
            <Check size={12} /> Format report
          </div>
          <div className="hx-progress">
            <i />
          </div>
        </div>

        <div className="hx-link hx-link--second">
          <span />
          <ChevronRight size={14} />
        </div>

        <div className="hx-pdf">
          <div className="hx-pdf-head">
            <span>report.pdf</span>
            <FileText size={13} />
          </div>
          <div className="hx-pdf-title" />
          <div className="hx-pdf-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="hx-pdf-chart">
            <b style={{ height: '34%' }} />
            <b style={{ height: '58%' }} />
            <b style={{ height: '46%' }} />
            <b style={{ height: '82%' }} />
            <b style={{ height: '68%' }} />
            <b style={{ height: '96%' }} />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'verso') {
    return (
      <div className="viz viz-verso" aria-hidden="true">
        <div className="vs-window">
          <div className="vs-top">
            <div className="vs-models">
              <span className="vs-model-dot vs-model-dot--a" />
              <span className="vs-model-dot vs-model-dot--b" />
              <span className="vs-model-dot vs-model-dot--c" />
              <span>Models</span>
            </div>
            <span className="vs-mode">
              <Sparkles size={11} /> Agent on
            </span>
          </div>

          <div className="vs-msg vs-user">Turn our Q3 notes into a launch brief.</div>

          <div className="vs-msg vs-ai">
            <img src={`${import.meta.env.BASE_URL}brands/verso.svg`} alt="" />
            <div>
              <p>Here&apos;s the brief, structured for launch.</p>
              <div className="vs-chips">
                <span>Projects</span>
                <span>MCP tools</span>
                <span>Code interpreter</span>
              </div>
            </div>
          </div>

          <div className="vs-composer">
            <span>Message Verso…</span>
            <i>
              <ArrowUp size={12} />
            </i>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'lexmora') {
    return (
      <div className="viz viz-lexmora" aria-hidden="true">
        <div className="lx-window">
          <div className="lx-top">
            <span className="lx-op">
              <Languages size={13} /> Translate
            </span>
            <span className="lx-dir">
              EN <ArrowLeftRight size={11} /> FA
            </span>
          </div>

          <div className="lx-panels">
            <div className="lx-panel">
              <span className="mini-label">English</span>
              <p>
                Make it simple,
                <br />
                not simplistic.
              </p>
            </div>
            <div className="lx-swap">
              <ArrowRight size={13} />
            </div>
            <div className="lx-panel lx-panel--fa" dir="rtl" lang="fa">
              <span className="mini-label">فارسی</span>
              <p>
                ساده‌اش کن،
                <br />
                نه ساده‌انگارانه.
              </p>
            </div>
          </div>

          <div className="lx-ops">
            <span className="is-active">Translate</span>
            <span>Simplify</span>
            <span>Refine</span>
            <span>Grammar</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'wegent') {
    return (
      <div className="viz viz-wegent" aria-hidden="true">
        <div className="wg-window">
          <div className="wg-top">
            <span className="wg-place">
              <MapPin size={12} /> Tehran, Iran
            </span>
            <span className="wg-live">
              <i /> Live
            </span>
          </div>

          <div className="wg-main">
            <div className="wg-glyph">
              <svg viewBox="0 0 96 96" role="presentation">
                <circle cx="61" cy="31" r="19" fill="#FFD76A" />
                <g fill="#F4F8FF">
                  <circle cx="33" cy="56" r="18" />
                  <circle cx="52" cy="46" r="22" />
                  <circle cx="69" cy="58" r="15" />
                  <rect x="29" y="50" width="43" height="23" rx="11.5" />
                </g>
              </svg>
            </div>
            <div className="wg-reading">
              <strong>
                24<span>°</span>
              </strong>
              <span>Partly cloudy</span>
            </div>
          </div>

          <div className="wg-week">
            {[
              ['Sat', '26°', '14°', 72],
              ['Sun', '23°', '13°', 58],
              ['Mon', '21°', '12°', 46],
              ['Tue', '27°', '16°', 80],
            ].map(([day, high, low, width]) => (
              <div className="wg-day" key={day}>
                <span>{day}</span>
                <div className="wg-bar">
                  <i style={{ width: `${width}%` }} />
                </div>
                <b>{high}</b>
                <em>{low}</em>
              </div>
            ))}
          </div>

          <div className="wg-foot">
            <span>9 sources</span>
            <i />
            <span>1 consensus forecast</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'alamut') {
    return (
      <div className="viz viz-alamut" aria-hidden="true">
        <div className="am-window">
          <div className="am-top">
            <span>Alamut / Overview</span>
            <span className="am-local">127.0.0.1:28437</span>
          </div>

          <div className="am-body">
            <div className="am-gauges">
              <div className="am-gauge">
                <div className="am-ring">
                  <span>
                    37<small>%</small>
                  </span>
                </div>
                <em>CPU load</em>
              </div>
              <div className="am-gauge">
                <div className="am-ring am-ring--memory">
                  <span>
                    62<small>%</small>
                  </span>
                </div>
                <em>Memory</em>
              </div>
            </div>

            <div className="am-chart">
              <div className="am-chart-head">
                <span>Network throughput</span>
                <span className="am-rate">↓ 1.2 MB/s</span>
              </div>
              <svg viewBox="0 0 220 86" preserveAspectRatio="none" role="presentation">
                <defs>
                  <linearGradient id="alamut-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FF8360" stopOpacity="0.42" />
                    <stop offset="1" stopColor="#FF8360" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 67 L12 61 L24 64 L36 46 L48 52 L60 38 L72 43 L84 30 L96 36 L108 24 L120 40 L132 33 L144 48 L156 39 L168 22 L180 29 L192 15 L204 24 L220 13 L220 86 L0 86 Z"
                  fill="url(#alamut-fill)"
                />
                <path
                  d="M0 67 L12 61 L24 64 L36 46 L48 52 L60 38 L72 43 L84 30 L96 36 L108 24 L120 40 L132 33 L144 48 L156 39 L168 22 L180 29 L192 15 L204 24 L220 13"
                  fill="none"
                  stroke="#FF8360"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="am-axis">
                <span>60s</span>
                <span>now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'aipedia') {
    return (
      <div className="viz viz-aipedia" aria-hidden="true">
        <div className="ap-search">
          <Search size={14} />
          <span>Search the AI ecosystem…</span>
          <kbd>⌘ K</kbd>
        </div>

        <div className="ap-grid">
          <div className="ap-tile ap-tile--model">
            <Sparkles size={15} />
            <b>Models</b>
            <span>Pricing · context · weights</span>
          </div>
          <div className="ap-tile">
            <Wrench size={15} />
            <b>Tools</b>
          </div>
          <div className="ap-tile">
            <Plug size={15} />
            <b>MCP</b>
          </div>
          <div className="ap-tile">
            <Bot size={15} />
            <b>Chatbots</b>
          </div>
          <div className="ap-tile">
            <Code2 size={15} />
            <b>Code</b>
          </div>
          <div className="ap-tile">
            <Users size={15} />
            <b>Skills</b>
          </div>
          <div className="ap-tile">
            <Building2 size={15} />
            <b>Companies</b>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="viz viz-huginn" aria-hidden="true">
      <div className="hg-browser">
        <div className="hg-bar">
          <div className="hg-dots">
            <i />
            <i />
            <i />
          </div>
          <div className="hg-url">google.com/search?q=best+laptop+under+900</div>
          <div className="hg-ext">
            <img src={`${import.meta.env.BASE_URL}brands/huginn.png`} alt="" />
          </div>
        </div>

        <div className="hg-page">
          <div className="hg-results">
            <div className="hg-skeleton hg-skeleton--title" />
            <div className="hg-skeleton" />
            <div className="hg-skeleton hg-skeleton--short" />
            <div className="hg-skeleton hg-skeleton--title" />
            <div className="hg-skeleton" />
            <div className="hg-skeleton hg-skeleton--short" />
            <div className="hg-skeleton hg-skeleton--title" />
            <div className="hg-skeleton" />
          </div>

          <div className="hg-panel">
            <div className="hg-panel-head">
              <img src={`${import.meta.env.BASE_URL}brands/huginn.png`} alt="" />
              <b>Huginn</b>
              <span className="hg-working">
                <i /> Working
              </span>
            </div>

            <div className="hg-user">Find three laptops under $900 and compare them.</div>

            <div className="hg-step">
              <Check size={11} /> Read 4 review pages
            </div>
            <div className="hg-step">
              <Check size={11} /> Compare specs
            </div>
            <div className="hg-step hg-step--active">
              <span className="hg-spinner" /> Opening the top pick
            </div>

            <div className="hg-approve">
              <ShieldCheck size={15} />
              <div>
                <b>Approve adding to cart?</b>
                <span>Build mode asks before changes</span>
              </div>
            </div>

            <div className="hg-actions">
              <span className="hg-btn">Allow</span>
              <span className="hg-btn hg-btn--ghost">
                <X size={11} /> Not now
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
