// Everything the home page says lives in this file.
// Edit the text here; the pages pick it up on the next build.

export const profile = {
  name: 'Ayesha Malik',
  handle: 'ayesha-malik',
  prompt: 'ayesha@islamabad',
  headline: 'Full-stack & AI engineer',
  intro:
    'I design, build and ship whole products, from the interface people click to the AI and APIs behind it. Right now at aim2balance.ai, where I redesigned and built most of the platform.',
  description:
    'Ayesha Malik is a full-stack and AI engineer in Islamabad. She designs, builds and ships whole products, from the interface to the AI and APIs behind it.',
  photo: '/ayesha.jpg',
  email: 'malikmalikayesha@gmail.com',
  github: 'https://github.com/malikmalikayesha',
  githubUser: 'malikmalikayesha',
  linkedin: 'https://www.linkedin.com/in/malikmalikayesha/',
};

export const skills = [
  { dir: 'full-stack/', text: 'Web apps end to end with React, TypeScript, Node.js, Python and MongoDB' },
  { dir: 'ai-systems/', text: 'LLM chat, RAG, multi-agent routing, voice input and read-aloud' },
  { dir: 'product-ui/', text: 'Figma to code, design systems, dark mode and apps in 18 languages' },
  { dir: 'apis-and-billing/', text: 'Developer APIs, usage tracking, Stripe wallets, top-ups and invoices' },
  { dir: 'mcp-and-ai-tools/', text: 'MCP servers and AI tooling, published on PyPI and Glama' },
  { dir: 'automation/', text: 'n8n, Python and Apps Script workflows across Google Workspace and Outlook' },
];

// The first number on the strip is the live GitHub contribution total.
export const stats = [
  { value: '11', label: 'merged open source PRs', tone: 'orange' },
  { value: '18', label: 'languages shipped in one app', tone: 'blue' },
];

export type Job = {
  company: string;
  url?: string;
  role: string;
  dates: string;
  current?: boolean;
  summary?: string;
  points?: string[];
  caseStudy?: string; // slug of a file in src/content/case-studies
  compact?: boolean;
};

export const experience: Job[] = [
  {
    company: 'aim2balance.ai',
    url: 'https://aim2balance.ai',
    role: 'Co-initiator · AI Engineer & Product Owner',
    dates: 'Nov 2025 – now',
    current: true,
    summary:
      'A responsible-AI platform incubated by Bergwaldprojekt, where every paid prompt funds ecosystem restoration. I took it from prototype to production launch, redesigned the whole app and built most of its product features.',
    points: [
      'Took the platform from prototype to production launch',
      'Led the full redesign of the app, from Figma to code',
      'Built AI features: artifacts, code interpreter, MCP connections, image generation and voice',
      'Co-built the public API and its developer dashboards',
      'Built billing and payments on Stripe',
      'Supported the team on the A2B Orchestrator and model benchmarking',
      'Shipped environmental-impact dashboards and the app in 18 languages',
      'Product owner for the roadmap, and company spokesperson',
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
    text: 'Responsible-AI chat platform and API. I redesigned the whole app and built its billing, API dashboards, voice, artifacts and more.',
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
    'Mostly tools that measure the energy and carbon of computing and AI, plus MCP tooling. Each line opens my pull requests there.',
  merged: [
    { name: 'Boavizta/boaviztapi', count: '4 PRs', what: 'API for the environmental footprint of servers, cloud and devices', url: prs('Boavizta/boaviztapi') },
    { name: 'mlco2/ecologits', count: '3 PRs', what: 'Estimates the energy and carbon of LLM API calls', url: prs('mlco2/ecologits') },
    { name: 'cmudco/dare-frontend', count: '2 PRs', what: 'DARE frontend', url: prs('cmudco/dare-frontend') },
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
  { key: 'education', value: 'BS Computer Science, Air University, Islamabad' },
  { key: 'languages', value: ['Python', 'TypeScript', 'JavaScript'] },
  { key: 'frontend', value: ['React', 'Figma'] },
  { key: 'backend', value: ['Node.js', 'MongoDB', 'Docker'] },
  { key: 'ai', value: ['LangGraph', 'MCP', 'RAG', 'n8n'] },
  { key: 'payments', value: ['Stripe'] },
];
