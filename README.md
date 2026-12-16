# Ayesha Malik · Portfolio

[![Deploy](https://github.com/malikmalikayesha/malikmalikayesha.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/malikmalikayesha/malikmalikayesha.github.io/actions/workflows/deploy.yml)

My personal site: who I am, what I've built and the open source I contribute to.

**Live:** [malikmalikayesha.github.io](https://malikmalikayesha.github.io)

![Portfolio preview](public/og.png)

## What's inside

- **Home page** with my work at aim2balance.ai, projects, open source contributions and stack
- **Case studies** for the aim2balance platform and my BoaviztAPI MCP server
- **Live GitHub contribution graph**, rebuilt every day from my public profile
- **Light and dark themes** that follow your system setting, with a toggle
- A code editor look: JetBrains Mono, file-tab navigation and a terminal-style intro

## Built with

- [Astro](https://astro.build) (static site, no client framework)
- TypeScript
- Hand-written CSS, no UI library
- GitHub Actions and GitHub Pages for deploys

## Run it locally

Needs Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
npm run preview    # serves the built site
```

## Project structure

```
src/
  data/site.ts              all home page text: intro, skills, experience, projects, links
  content/case-studies/     one Markdown file per case study
  components/               header, icons, contribution graph
  layouts/Base.astro        page shell, meta tags, theme handling
  lib/contributions.ts      fetches the GitHub contribution calendar at build time
  styles/global.css         colours, fonts and layout
public/                     photo, screenshots, icons, link preview image
```

## How it deploys

Every push to `main` builds the site and publishes it to GitHub Pages
([deploy.yml](.github/workflows/deploy.yml)). The same workflow runs once a day so the
contribution graph stays current. If GitHub can't be reached during a build, the graph falls
back to the saved copy in `src/data/contributions-snapshot.json`.

## Contact

- GitHub: [@malikmalikayesha](https://github.com/malikmalikayesha)
- LinkedIn: [malikmalikayesha](https://www.linkedin.com/in/malikmalikayesha/)
- Email: malikmalikayesha@gmail.com
