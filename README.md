# malikmalikayesha.github.io

Ayesha Malik's portfolio. A static site built with [Astro](https://astro.build), published on GitHub Pages.

## Run it on your computer

You need Node.js 22.12 or newer.

```sh
npm install
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # builds the site into dist/
npm run preview    # serves dist/ to check the build
```

## Put it online (GitHub Pages)

1. On GitHub, signed in as **malikmalikayesha**, create a new **public** repository named exactly
   `malikmalikayesha.github.io`, with no README, .gitignore or license (this folder has them).
2. In this folder:

   ```sh
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin git@github.com:malikmalikayesha/malikmalikayesha.github.io.git
   git push -u origin main
   ```

   (Use `https://github.com/malikmalikayesha/malikmalikayesha.github.io.git` as the remote if you don't use SSH keys.)
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The "Deploy to GitHub Pages" run builds and publishes the site.
   When it turns green, the site is at https://malikmalikayesha.github.io

After that, every push to `main` republishes the site. The workflow also runs once a day,
so the GitHub contribution graph stays current, and you can run it by hand from the Actions tab.

## Use a custom domain later (for example ayeshamalik.dev)

1. Buy the domain.
2. Add a file `public/CNAME` containing just the domain, for example `ayeshamalik.dev`.
3. In `astro.config.mjs`, change `site` to `https://ayeshamalik.dev`.
4. At your domain registrar, add DNS records for GitHub Pages:
   four `A` records for the bare domain pointing to `185.199.108.153`, `185.199.109.153`,
   `185.199.110.153` and `185.199.111.153`, and a `CNAME` record for `www` pointing to
   `malikmalikayesha.github.io`.
5. Push, then in **Settings > Pages** enter the domain under **Custom domain** and tick **Enforce HTTPS**
   once GitHub offers it. `.dev` domains only work over HTTPS, which GitHub sets up for you.

## Where to edit things

| What | File |
| --- | --- |
| All the home page text: intro, skills, experience, projects, open source, community, stack, links | `src/data/site.ts` |
| Case studies (one Markdown file each, becomes `/case-studies/<file-name>/`) | `src/content/case-studies/*.md` |
| Colours, fonts and layout | `src/styles/global.css` |
| Your photo | `public/ayesha.jpg` (keep it square) |
| Link preview image and icons | `public/og.png`, `public/favicon.svg`, `public/favicon-32.png`, `public/apple-touch-icon.png` |

### Add a case study

Copy `src/content/case-studies/boaviztapi-mcp.md`, rename it, and change the text.
The fields at the top (title, summary, meta, links, highlights, next) are described in `src/content.config.ts`.
Link to it from a project in `src/data/site.ts` with `href: '/case-studies/<file-name>/'` and `internal: true`.

### Add screenshots to the aim2balance case study

Put the images in `public/case-studies/` and uncomment the `screenshots:` lines at the top of
`src/content/case-studies/aim2balance.md`.

## How a few things work

- **Light and dark theme**: the site follows the visitor's system setting. The light/dark button in the
  top bar switches it, and the browser remembers that choice. To make dark the default for everyone,
  change the line in `src/layouts/Base.astro` that reads the system setting.
- **GitHub contribution graph**: drawn by the site itself in both themes. Each build reads your public
  contribution calendar from github.com; if GitHub can't be reached, it uses the last saved copy in
  `src/data/contributions-snapshot.json`. In the browser, a small script also asks a public mirror
  (github-contributions-api.jogruber.de) for newer days and redraws the graph if it gets them.
  Set `SKIP_GITHUB_FETCH=1` to build without calling GitHub.
