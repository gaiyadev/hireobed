# Obed Gaiya — personal site

The personal site of a senior software engineer (backend, distributed systems, fintech).
React 19, TypeScript (strict), Vite and Tailwind CSS v4. No UI or animation libraries.
No backend: it builds to static files.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + type-check + production build
npm run preview    # serve the production build locally
```

Requires Node 20+.

## Design system

Set like an engineering specification: white paper, black ink, numbered sections and one accent.

- **Colour:** tokens are CSS variables at the top of `src/index.css` (`--paper`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--accent`). The accent is ledger green, the colour of a balanced account and a passing check. Use it sparingly: section numbers, company names, availability, link hovers, the traced path in Fig. 1.
- **Type:** two families with strict roles. **IBM Plex Sans** for everything that is read: headings (semibold) and prose. **IBM Plex Mono** for data: dates, figures, tools, package names. Use the classes in `index.css` (`t-h1`–`t-h3`, `t-lead`, `t-body`, `t-small`, `label`, `meta`) rather than ad-hoc sizes. No italics as decoration.
- **Structure:** each homepage section opens with a *running head*: its number (§1, §2…, taken from the nav order) and name on a heavy rule. No background bands. Layout uses a shared frame and 12-column grid (`src/lib/layout.ts`), so edges line up down the page.
- **Avoided on purpose:** rounded corners, pills, gradients, glows, scroll-reveal animation, decorative icons. Case-study cards are the only boxed elements, and they are square. Rules, space and type do the work.
- **Theme:** light is the default; dark is an option (stored as `theme-v2`).
- **Brand images:** the social preview (`public/og-image.png`) and the icons are rendered from `design/og-image.html` and `design/icon.html`.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, §1 selected work, §2 writing, §3 about and experience, §4 expertise, §5 contact |
| `/work/<slug>` | One page per case study in `caseStudies.ts` |
| anything else | 404 (`404.html`, with `noindex`) |

Every route is prerendered to static HTML at build time (`src/entry-server.tsx`, `scripts/prerender.mjs`), so crawlers and link previews get the full page; the client then hydrates it.

**Navigation:** from 1024px up, the section links sit in the top bar. Below that, a fixed bottom bar (`BottomNav`) carries them within thumb reach: numbered like the running heads, the current section marked with the accent rule, clear of the iPhone home indicator, and hidden while a form field has the keyboard open. The page is padded by the bar's height (`--bottom-nav-h` in `index.css`) so nothing sits behind it.

Routing is a ~200-line module (`src/lib/router.tsx`) using the History API: client-side links, View Transitions where supported, and scroll restoration on Back/Forward.

## Where to edit content

All copy lives in `src/data/`. Components contain no portfolio content.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, hero copy and proof points, contact details, links, nav (which also sets the section numbers), career start year |
| `caseStudies.ts` | The long-form case studies (each gets a page and a homepage card), in display order. Each one lists its own sections, in its own order, under its own headings |
| `capabilities.ts` | Capabilities by discipline |
| `writing.ts` | The *Engineering Reliable Financial Systems* series (title, standfirst, upcoming topics, per-post overrides) and the hand-picked earlier articles |
| `series.generated.json` | The series posts, fetched from Hashnode. Generated; don't edit by hand (use the overrides in `writing.ts`) |
| `about.ts`, `experience.ts` | About copy; the record of roles, education and certifications. `experience.ts` also keeps fuller CV detail per role that the page doesn't show |
| `fintech.ts` | Data for Fig. 1, the payment-path diagram |
| `projects.ts` | Fuller write-ups for the index projects. Not rendered; promote one into `caseStudies.ts` to give it a page |

**Rules for content:** only publish what can be defended. No metric appears unless it is in the CV and you can say how it was measured. When a case study is added, add its URL to `public/sitemap.xml`.

**Years of experience** ("nine years") are counted from `CAREER_START` in `site.ts` against the build year, so they stay correct on each deploy.

**Writing series updates itself.** Every build runs `scripts/fetch-writing.mjs` (npm `prebuild`), which reads `https://gaiyaobed.hashnode.dev/rss.xml` and adds any post tagged `fintech` to `series.generated.json`. A new post appears on the next deploy; `npm run writing` refreshes it locally. If Hashnode is unreachable the build keeps the saved posts. The series title, standfirst and "Coming next" topics are still edited by hand in `writing.ts`, as is "Earlier writing". The series introduction is always listed first, as "Intro"; dates are hidden when every post has the same one.

**CV download:** the PDF lives at `public/obed-gaiya-cv.pdf` and downloads as `Obed-Gaiya-CV.pdf` from three places: the hero, beside "The record" in Experience, and the Contact list. The path, file name and label are in `site.cv` (`src/data/site.ts`). The file is public, so everything in it, phone numbers included, can be downloaded by anyone. The build fails if the file is missing or isn't a PDF, so the links can't break. To update the CV, replace the file and redeploy.

**Images:** case-study plates live in `public/projects/` as `name.jpg` (800px) plus an optional `name@2x.jpg` (1600px), referenced from `caseStudies.ts`.

## Configuration

Copy `.env.example` to `.env` if you want a hosted contact form.

| Variable | Purpose |
| --- | --- |
| `VITE_FORM_ENDPOINT` | Form endpoint, e.g. a [Formspree](https://formspree.io) URL. Receives a JSON POST with `name`, `email`, `subject`, `message`. |

Without it, the form validates, then opens the visitor's email app with the message prefilled.
The UI says plainly that nothing has been sent until they send it from their mail client.

**Domain:** canonical URLs use `https://www.gaiyaobed.com.ng`, because the bare domain redirects to `www`. If that changes, update `siteUrl` in `src/data/site.ts`, the tags in `index.html`, `public/sitemap.xml` and `public/robots.txt`.

## Performance notes

- Below-the-fold homepage sections use `content-visibility: auto` (`.defer-render`), which cuts the first layout on phones by about 6×. Their placeholder heights live in `src/lib/layout.ts` (`sectionHeights`): re-measure them if a section changes size a lot, or jump-links land less precisely.
- Fonts are self-hosted and the two critical files (Plex Sans variable, Plex Mono regular) are preloaded.
- No `text-rendering: optimizeLegibility`: on a long page it roughly doubles layout cost.

## Deployment

The output is the `dist/` folder.

### Vercel
1. Import the repository. Framework preset: **Vite**.
2. Build command `npm run build`, output directory `dist` (the defaults).
3. Add `VITE_FORM_ENDPOINT` under Environment Variables if you use a form service.
4. `vercel.json` sets security headers, long-term caching for `/assets`, and `cleanUrls`, so `/work/zuka` is served from the prerendered `work/zuka.html`. There is no catch-all rewrite: unknown paths get `404.html` with a 404 status.

### Netlify
1. New site from Git. Build command `npm run build`, publish directory `dist`.
2. `public/_redirects` serves anything unknown as `404.html` with status 404. Netlify's pretty URLs serve the prerendered `work/<slug>.html` pages.

## Project structure

```
src/
  components/layout/   Navbar, Footer, BottomNav
  components/ui/       Section, Button, BackToTop, BrandIcons
  features/<section>/  One folder per homepage section
  pages/               Home, CaseStudy, NotFound
  entry-server.tsx     Server render used by scripts/prerender.mjs
  data/                All content and types
  hooks/               useTheme, useActiveSection
  lib/                 router, page meta, layout grid
```

## Quality notes

- Lighthouse 13, production build served locally without compression (Dec 2026): Accessibility, Best Practices and SEO 100 on every page tested. Performance 100 on the homepage (mobile and desktop) and on case pages on desktop; case pages on mobile 92–93, the remainder being React's start-up under the simulated slow CPU. Scores vary a few points between runs.
- No third-party requests at runtime.
- Respects `prefers-reduced-motion`. Keyboard navigable, with visible focus states and a skip link.
- TypeScript is pinned to 6.0 because `typescript-eslint` does not yet support TypeScript 7.
