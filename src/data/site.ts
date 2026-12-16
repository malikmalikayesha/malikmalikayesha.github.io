// Everything the home page says lives in this file.
// Edit the text here; the pages pick it up on the next build.

export const profile = {
  name: 'Ayesha Malik',
  handle: 'ayesha-malik',
  prompt: 'ayesha@remote',
  where: 'works remotely · open to travel',
  headline: 'Full-stack & AI engineer',
  intro:
    'I design, build and ship whole products, from the interface people click to the AI, APIs and billing behind it. Right now I\'m co-founder and AI engineer at aim2balance.ai, an AI platform that gives back to nature.',
  description:
    'Ayesha Malik is a full-stack and AI engineer who works remotely. She designs, builds and ships whole products, from the interface to the AI, APIs and billing behind it.',
  photo: '/ayesha.jpg',
  email: 'malikmalikayesha@gmail.com',
  github: 'https://github.com/malikmalikayesha',
  githubUser: 'malikmalikayesha',
  linkedin: 'https://www.linkedin.com/in/malikmalikayesha/',
};

// Broad areas first, then the specific things inside each.
export const skills = [
  { dir: 'full-stack/', title: 'Full-stack product engineering', items: ['React', 'TypeScript', 'Node.js', 'Python', 'MongoDB', 'REST APIs'] },
  { dir: 'ai-engineering/', title: 'AI engineering & LLM apps', items: ['LLM chat', 'RAG', 'multi-agent routing', 'model benchmarking', 'voice in & out'] },
  { dir: 'product-design/', title: 'Product & UI/UX design', items: ['Figma to code', 'design systems', 'dark mode', 'multilingual UI'] },
  { dir: 'platforms-and-payments/', title: 'APIs, platforms & payments', items: ['developer APIs', 'usage tracking', 'Stripe wallets', 'VAT invoices'] },
  { dir: 'cloud-and-delivery/', title: 'Cloud, CI/CD & releases', items: ['Docker', 'GitHub Actions', 'Cloudflare Workers', 'staging to production'] },
  { dir: 'open-source/', title: 'Open source & dev tooling', items: ['MCP servers', 'PyPI packages', 'upstream fixes'] },
  { dir: 'automation/', title: 'Workflow automation', items: ['n8n', 'Apps Script', 'Google Workspace', 'Outlook'] },
  { dir: 'product-ownership/', title: 'Product ownership', items: ['roadmaps', 'release scoping', 'QA', 'user feedback'] },
];

export const stats = [
  { value: '12', label: 'merged open source PRs', tone: 'orange' },
  { value: '4', label: 'open source orgs shipped into', tone: 'blue' },
  { value: '2', label: 'MCP servers published', tone: 'green' },
];

export type Job = {
  company: string;
  url?: string;
  role: string;
  dates: string;
  current?: boolean;
  summary?: string;
  points?: string[];
  caseStudy?: string; // slug of a page in src/pages/case-studies
  compact?: boolean;
};

export const experience: Job[] = [
  {
    company: 'aim2balance.ai',
    url: 'https://aim2balance.ai',
    role: 'Co-founder · AI Engineer & Product Owner',
    dates: 'Nov 2025 – now',
    current: true,
    summary:
      'An EU-hosted AI platform run by the forest non-profit Bergwaldprojekt, where every paid prompt funds ecosystem restoration. I work across the whole product: the interface, the AI features, the public API and the billing behind it.',
    points: [
      'Took the platform from prototype to public launch with a small team',
      'Built AI features: artifacts, code interpreter, MCP connections, image generation and voice',
      'Co-built the public API, its developer dashboards and logs',
      'Built prepaid wallets, top-ups, VAT invoices and billing on Stripe',
      'Led the full UI/UX redesign, from Figma tokens to code',
      'Helped with the A2B Orchestrator and model benchmarking',
      'Shipped environmental-impact dashboards and a multilingual app',
      'Product owner for the roadmap and releases',
    ],
    caseStudy: 'aim2balance',
  },
  {
    company: 'Nao Medical',
    role: 'Software Engineer, Generative AI',
    dates: 'Apr 2025 – Dec 2025',
    points: [
      'Built Quixoa, a white-label enterprise LLM platform with Gmail, Calendar, Drive and Outlook integrations.',
      'Automated HR and Finance work with n8n, Python and Apps Script, saving the teams 15+ hours a week, and trained HR to use it.',
    ],
  },
  {
    company: 'SadaPay',
    role: 'Experience Associate · kept CSAT above 95% and automated support workflows',
    dates: 'Apr 2024 – Nov 2024',
    compact: true,
  },
];

export type Project = {
  name: string;
  kind: string;
  badge?: string;
  badgeTone?: 'green';
  featured?: boolean;
  image?: { src: string; alt: string };
  text: string;
  tags: string[];
  links: { label: string; href: string; internal?: boolean }[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: 'aim2balance.ai',
    kind: 'work / live product',
    badge: '● live',
    badgeTone: 'green',
    featured: true,
    image: { src: '/case-studies/a2b-home.png', alt: 'The aim2balance.ai chat home' },
    text: 'EU-hosted AI chat platform and API that funds forest restoration. I built across it: API platform, Stripe billing, voice, artifacts, the redesign and more.',
    tags: ['React', 'TypeScript', 'Node.js', 'Stripe'],
    links: [
      { label: 'open the platform ↗', href: 'https://aim2balance.ai' },
      { label: 'case study →', href: '/case-studies/aim2balance/', internal: true },
    ],
    note: 'code: private',
  },
  {
    name: 'boaviztapi-mcp',
    kind: 'own project / python',
    badge: 'Glama A',
    featured: true,
    image: { src: '/case-studies/boaviztapi-claude-desktop.png', alt: 'Claude Desktop answering a carbon footprint question with boaviztapi-mcp' },
    text: 'MCP server that lets AI assistants estimate the carbon footprint of cloud instances, servers, GPUs and devices through BoaviztAPI.',
    tags: ['Python', 'MCP', 'PyPI'],
    links: [
      { label: 'github ↗', href: 'https://github.com/malikmalikayesha/boaviztapi-mcp' },
      { label: 'pypi ↗', href: 'https://pypi.org/project/boaviztapi-mcp/' },
      { label: 'glama ↗', href: 'https://glama.ai/mcp/servers/malikmalikayesha/boaviztapi-mcp' },
      { label: 'case study →', href: '/case-studies/boaviztapi-mcp/', internal: true },
    ],
  },
  {
    name: 'Azure-Image-Generation-MCP',
    kind: 'own project / mcp',
    badge: 'Glama listed',
    text: 'MCP server that lets AI assistants generate images with Azure OpenAI.',
    tags: ['Python', 'MCP', 'Azure OpenAI'],
    links: [
      { label: 'github ↗', href: 'https://github.com/malikmalikayesha/Azure-Image-Generation-MCP' },
      { label: 'glama ↗', href: 'https://glama.ai/mcp/servers/malikmalikayesha/Azure-Image-Generation-MCP' },
    ],
  },
  {
    name: 'hatable',
    kind: 'own project / ai saas',
    badge: 'open source',
    badgeTone: 'green',
    text: 'A roast engine for AI-built apps. Paste a URL and it renders the site in a real browser, spots vibe-coding tells and roasts it with Claude, with a paid full report and an agent that walks through the app.',
    tags: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'Claude', 'Stripe', 'Playwright'],
    links: [{ label: 'github ↗', href: 'https://github.com/malikmalikayesha/hatable' }],
  },
  {
    name: 'visual-tales-generator',
    kind: 'own project / gen ai',
    badge: '★ 5',
    text: 'Turns a written story into a Pixar-style 3D storyboard. An agent splits the text into scenes, keeps characters consistent, and renders with Flux and LoRA fine-tuning.',
    tags: ['Python', 'OpenAI', 'Flux', 'Replicate'],
    links: [{ label: 'github ↗', href: 'https://github.com/malikmalikayesha/visual-tales-generator' }],
  },
];

const prs = (repo: string) =>
  `https://github.com/${repo}/pulls?q=is%3Apr+author%3Amalikmalikayesha+is%3Amerged`;

export const openSource = {
  intro:
    'Mostly tools that measure the energy and carbon of computing and AI, plus MCP tooling. Building my own MCP server on BoaviztAPI turned up bugs, so I fixed them upstream. Each line opens my pull requests there.',
  merged: [
    { name: 'Boavizta/boaviztapi', count: '5 PRs', what: 'API for the environmental footprint of servers, cloud and devices', url: prs('Boavizta/boaviztapi') },
    { name: 'mlco2/ecologits', count: '3 PRs', what: 'Estimates the energy and carbon of LLM API calls', url: prs('mlco2/ecologits') },
    { name: 'cmudco/dare-frontend', count: '2 PRs', what: 'DARE, a multi-model AI panel app', url: prs('cmudco/dare-frontend') },
    { name: 'punkpeye/mcp-proxy', count: '1 PR', what: 'MCP proxy tooling', url: prs('punkpeye/mcp-proxy') },
    { name: 'punkpeye/mcp-remote', count: '1 PR', what: 'Remote MCP connection tooling', url: prs('punkpeye/mcp-remote') },
  ],
  inReview: 'Nextcloud context_chat_backend, Berget AI co2-calculator, DARE backend',
};

export const community = [
  { org: 'aim2balance.ai', text: 'Company spokesperson for responsible, sustainable AI.', tone: 'green' },
  { org: 'AI Community of Pakistan', text: 'Ambassador for the Inter Universities Programming Challenge 2023, and Master of Ceremonies at its March 2024 meetup.', tone: 'blue' },
  { org: 'Air University Data & AI Society', text: 'Hosted the E-Rozgar center inauguration with the Ministry of IT & Telecom, Feb 2024.', tone: 'orange' },
  { org: 'Google Developer Student Clubs, Air University', text: "AI/ML Lead on the core team. Ran DevFest AI '23 and Femini events and managed the volunteers.", tone: 'purple' },
];

export const stack: { key: string; value: string | string[] }[] = [
  { key: 'education', value: 'BS Computer Science, Air University' },
  { key: 'languages', value: ['Python', 'TypeScript', 'JavaScript'] },
  { key: 'frontend', value: ['React', 'Figma'] },
  { key: 'backend', value: ['Node.js', 'MongoDB', 'Docker'] },
  { key: 'ai', value: ['LangGraph', 'MCP', 'RAG', 'n8n'] },
  { key: 'payments', value: ['Stripe'] },
];
