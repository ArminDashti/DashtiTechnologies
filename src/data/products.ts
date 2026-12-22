export type ProductId =
  | 'helix'
  | 'verso'
  | 'lexmora'
  | 'wegent'
  | 'alamut'
  | 'aipedia'
  | 'huginn';

export type ProductFilter = 'ai' | 'knowledge' | 'systems';

export interface Product {
  id: ProductId;
  index: string;
  name: string;
  category: string;
  filters: ProductFilter[];
  accent: string;
  accentRgb: string;
  logo: string;
  logoAlt: string;
  tagline: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  site: string;
  repo: string;
}

export const filters: { id: 'all' | ProductFilter; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'ai', label: 'AI & agents' },
  { id: 'knowledge', label: 'Language & knowledge' },
  { id: 'systems', label: 'Systems & web' },
];

export const products: Product[] = [
  {
    id: 'helix',
    index: '01',
    name: 'Helix',
    category: 'AI Research',
    filters: ['ai'],
    accent: '#63D8B4',
    accentRgb: '99, 216, 180',
    logo: '/brands/helix.png',
    logoAlt: 'Helix logo',
    tagline: 'Prompt in. A finished, source-backed report out.',
    summary:
      'A self-hosted research workspace that hands your question to OpenCode and returns a polished report, ready for PDF.',
    description:
      'Helix is a self-hosted research workspace that hands natural-language questions to OpenCode. It prepares every run with your knowledge documents and reusable skills, streams progress live, then stores the result as a polished report — ready to export as PDF or CSV.',
    highlights: [
      'Two-stage OpenCode pipeline: research first, then report formatting',
      'Knowledge library (RAG) and editable skills bundled into every run',
      'Live progress streaming with stop and cancel at any moment',
      'PDF in portrait or landscape, CSV table export, and full history',
      'English and Persian interface with admin-managed users and permissions',
    ],
    stack: ['Django', 'React', 'OpenCode', 'Server-Sent Events', 'Docker'],
    site: 'https://helix.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/Helix',
  },
  {
    id: 'verso',
    index: '02',
    name: 'Verso',
    category: 'AI Chat',
    filters: ['ai'],
    accent: '#8FA9FF',
    accentRgb: '143, 169, 255',
    logo: '/brands/verso.svg',
    logoAlt: 'Verso logo',
    tagline: 'Every model. One private, self-hosted chat.',
    summary:
      'A self-hosted AI workspace that brings every major provider, assistant, and agent tool into one calm interface.',
    description:
      'Verso is a self-hosted AI chat platform that brings all major providers into one privacy-focused interface. Organise work into projects, bring tools and agents into the conversation, and stay in control of where your data lives.',
    highlights: [
      'One interface for all major AI providers and models',
      'Chat Projects with shared instructions and reference files',
      'Agents, MCP tools, and a code interpreter in the conversation',
      'Self-hosted deployment with themes and right-to-left layouts',
      'Multi-user access with passkeys and account controls',
    ],
    stack: ['React', 'Node.js', 'MongoDB', 'Meilisearch', 'Docker'],
    site: 'https://verso.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/Verso',
  },
  {
    id: 'lexmora',
    index: '03',
    name: 'Lexmora',
    category: 'Language',
    filters: ['knowledge'],
    accent: '#F3C777',
    accentRgb: '243, 199, 119',
    logo: '/brands/lexmora.png',
    logoAlt: 'Lexmora logo',
    tagline: 'English and Persian, rewritten with intent.',
    summary:
      'A bilingual writing studio for translating, simplifying, and refining text — without losing your voice.',
    description:
      'Lexmora is a focused writing studio for transforming text between English and Persian. Translate, simplify, refine, compare, check grammar, and more — each operation steered by modes, styles, and reusable instructions tailored to your voice.',
    highlights: [
      'Bidirectional English ↔ Persian translation with specialist modes',
      'Simplify, Refine, Compare, Grammar, Term, and Symptoms operations',
      'Reusable per-operation instructions and selectable styles',
      'Searchable history, usage statistics, and quizzes built from past work',
      'OpenRouter model selection managed from a clean settings screen',
    ],
    stack: ['Go', 'Vue 3', 'SQLite', 'OpenRouter', 'PWA'],
    site: 'https://lexmora.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/Lexmora',
  },
  {
    id: 'wegent',
    index: '04',
    name: 'WeGent',
    category: 'Weather',
    filters: ['systems'],
    accent: '#6FC7FF',
    accentRgb: '111, 199, 255',
    logo: '/brands/wegent.svg',
    logoAlt: 'WeGent weather icon',
    tagline: "Iran's weather, cross-examined before it's shown.",
    summary:
      'An Iran-focused weather app that compares forecasts from many providers and gives you one transparent consensus.',
    description:
      'WeGent is an Iran-focused weather app that compares forecasts from multiple providers before giving you an answer. A transparent consensus smooths out outliers, city pages show the spread, and a live map makes the whole country scannable at a glance.',
    highlights: [
      'Multi-provider consensus using trimmed-mean aggregation',
      'Optional LLM final decision with strict evidence validation',
      'City pages, daily forecasts, and an interactive Iran map',
      'Live location lookups alongside a cached list of seeded cities',
      'Dark+ and light themes, with no login required',
    ],
    stack: ['FastAPI', 'React', 'Leaflet', 'SQLite', 'Open-Meteo'],
    site: 'https://wegent.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/WeGent',
  },
  {
    id: 'alamut',
    index: '05',
    name: 'Alamut',
    category: 'Systems',
    filters: ['systems'],
    accent: '#FF8360',
    accentRgb: '255, 131, 96',
    logo: '/brands/alamut.png',
    logoAlt: 'Alamut logo',
    tagline: 'Your Windows machine, finally legible.',
    summary:
      'Local-first system and network monitoring with a live dashboard, a terminal UI, and a scriptable API.',
    description:
      'Alamut is local-first system and network monitoring for Windows. One service collects hardware and traffic telemetry into SQLite and serves it to a web dashboard, a terminal UI, and an API — all bound to localhost.',
    highlights: [
      'CPU, memory, disk, thermal, and battery telemetry with history',
      'Per-app and per-host traffic, heatmaps, and IP drill-downs',
      'Ping, traceroute, nslookup, HTTP latency, and speedtest tools',
      'React PWA dashboard plus a full-screen TUI and JSON CLI',
      'One auto-restarting Windows service; all data stays local',
    ],
    stack: ['Rust', 'React', 'SQLite', 'Tauri', 'WebSocket'],
    site: 'https://alamut.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/Alamut',
  },
  {
    id: 'aipedia',
    index: '06',
    name: 'AIPedia',
    category: 'Knowledge',
    filters: ['knowledge'],
    accent: '#C9A4FF',
    accentRgb: '201, 164, 255',
    logo: '/brands/aipedia.svg',
    logoAlt: 'AIPedia logo',
    tagline: 'The AI landscape, mapped and searchable.',
    summary:
      'A public encyclopedia of the AI ecosystem — structured catalogs for models, tools, MCP servers, skills, and more.',
    description:
      'AIPedia is a public encyclopedia of the AI ecosystem. Browse structured catalogs of models, tools, MCP servers, skills, companies, code assistants, and chatbots — then jump straight to the source.',
    highlights: [
      'Seven curated catalogs: models, tools, MCP, skills, companies, code, and chatbots',
      'Instant global search across every catalog entry',
      'Model details including open weights, pricing, and context windows',
      'Dark and light themes with a clean, focused reading layout',
      'Go API and SQLite backend that are simple to self-host',
    ],
    stack: ['Go', 'Vue 3', 'SQLite', 'Tailwind CSS'],
    site: 'https://aipedia.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/AIPedia',
  },
  {
    id: 'huginn',
    index: '07',
    name: 'Huginn',
    category: 'Browser Agent',
    filters: ['ai'],
    accent: '#FF6464',
    accentRgb: '255, 100, 100',
    logo: '/brands/huginn.png',
    logoAlt: 'Huginn logo',
    tagline: "An AI agent that lives in your browser's side panel.",
    summary:
      'Describe a task in plain words. Huginn reads, clicks, and moves across tabs — asking before it changes anything.',
    description:
      'Huginn is a browser agent that reads pages, clicks, types, and moves between tabs to finish tasks you describe in plain words. It asks before submitting, sending, deleting, or uploading anything — and you choose whether it can make changes at all.',
    highlights: [
      'Plain-language tasks executed across pages and tabs',
      'Ask mode is read-only; Build mode makes changes with your permission',
      'Cloud or local models — your keys never leave the browser',
      'Parallel tasks, attachments, shortcuts, voice input, and memory',
      'English, Chinese, and Persian interface in Chrome and Edge',
    ],
    stack: ['WXT', 'React', 'TypeScript', 'Chrome MV3', 'Tailwind CSS'],
    site: 'https://huginn.dashtitech.ir',
    repo: 'https://github.com/ArminDashti/HuginnExtension',
  },
];
