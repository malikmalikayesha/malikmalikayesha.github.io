// "Unwrapped" numbers for the contributions section on the home page.
//
// Pull requests and commits come from GitHub search, read on the date below.
// Most of the work is in aim2balance.ai's private repositories, so those are
// shown only as one total, never by repository or by title.
// To refresh: search GitHub for `author:malikmalikayesha is:pr` and `author:malikmalikayesha`
// (commits), then update the counts here.

export const wrapped = {
  asOf: 'Dec 16, 2026',
  since: 'Nov 2025',
  mergedPRs: 280,
  commits: 2963,
  openPRs: 6, // open source PRs still in review
  // Where the merged pull requests went. Counts add up to mergedPRs.
  destinations: [
    {
      name: 'aim2balance.ai platform',
      detail: 'private · 2,798 commits',
      prs: 255,
      tone: 'green',
      href: '/case-studies/aim2balance/',
      internal: true,
    },
    {
      name: 'My own open source',
      detail: 'boaviztapi-mcp, Azure-Image-Generation-MCP',
      prs: 13,
      tone: 'purple',
      href: 'https://github.com/malikmalikayesha?tab=repositories',
    },
    {
      name: 'Other open source orgs',
      detail: 'Boavizta, EcoLogits, DARE, MCP tools',
      prs: 12,
      tone: 'orange',
      href: '#oss',
      internal: true,
    },
  ],
  // Open source organisations her pull requests were merged into.
  orgs: [
    { name: 'Boavizta', repo: 'Boavizta/boaviztapi', prs: 5, what: 'carbon of servers, cloud and devices' },
    { name: 'mlco2', repo: 'mlco2/ecologits', prs: 3, what: 'energy and carbon of LLM calls' },
    { name: 'cmudco', repo: 'cmudco/dare-frontend', prs: 2, what: 'multi-model AI panel app' },
    { name: 'punkpeye', repo: 'punkpeye/mcp-proxy, mcp-remote', prs: 2, what: 'MCP proxy and remote tooling' },
  ],
  // Merged pull requests per month, every repository.
  months: [
    { m: 'Nov', y: '25', n: 5 },
    { m: 'Dec', y: '25', n: 4 },
    { m: 'Jan', y: '26', n: 11 },
    { m: 'Feb', y: '26', n: 20 },
    { m: 'Mar', y: '26', n: 15 },
    { m: 'Apr', y: '26', n: 28 },
    { m: 'May', y: '26', n: 31 },
    { m: 'Jun', y: '26', n: 14 },
    { m: 'Jul', y: '26', n: 15 },
    { m: 'Aug', y: '26', n: 20 },
    { m: 'Sep', y: '26', n: 31 },
    { m: 'Oct', y: '26', n: 36 },
    { m: 'Nov', y: '26', n: 46 },
    { m: 'Dec', y: '26', n: 4, partial: true },
  ],
};
