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

An editorial "engineering journal": warm paper, ink, and one accent.

- **Colour:** tokens are CSS variables at the top of `src/index.css` (`--paper`, `--ink`, `--ink-2`, `--ink-3`, `--rule`, `--accent`). The accent is the red of the dot in the "Obed." wordmark, and the colour of corrections in a ledger. Use it sparingly: the headline's full stop, active nav, traced diagram paths, form errors.
- **Type:** two families with strict roles. **Newsreader** (serif) is the voice: headlines, prose, quotes. **IBM Plex Mono** is the system: labels, metadata, figures. Use the classes in `index.css` (`t-display`, `t-h1`–`t-h3`, `t-lead`, `t-body`, `label`, `meta`) rather than ad-hoc sizes.
- **Structure:** sections open with a *running head* (a label on a full-width rule) instead of background changes. Layout uses a shared 12-column grid (`src/lib/layout.ts`), so edges line up down the page.
- **Avoided on purpose:** cards, pills, logo walls, gradients, glows, floating decoration. Rules, space and type do the work.
- **Theme:** paper is the default; dark is an option (stored as `theme-v2`).

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, engineering principles, selected work, capabilities, writing, about, contact |
| `/work/fracxn`, `/work/worknation`, `/work/gididash` | Case studies |
| anything else | 404 (with `noindex`) |

Routing is a ~200-line module (`src/lib/router.tsx`) using the History API: client-side links, View Transitions where supported, and scroll restoration on Back/Forward.

## Where to edit content

All copy lives in `src/data/`. Components contain no portfolio content.

| File | What it controls |
| --- | --- |
| `site.ts` | Name, positioning, hero copy and facts, contact details, links, nav |
| `philosophy.ts` | Engineering principles |
| `caseStudies.ts` | The long-form case studies (each gets a page and a homepage card), in display order |
| `capabilities.ts` | Capabilities by discipline |
| `writing.ts` | The *Engineering Reliable Financial Systems* series (title, standfirst, upcoming topics, per-post overrides) and the hand-picked earlier articles |
| `series.generated.json` | The series posts, fetched from Hashnode. Generated; don't edit by hand (use the overrides in `writing.ts`) |
| `about.ts`, `experience.ts` | About copy; the record of roles, education and certifications |
| `fintech.ts` | Data for Fig. 1, the payment-path diagram |
| `projects.ts` | Fuller write-ups for the index projects. Not rendered; promote one into `caseStudies.ts` to give it a page |

**Rules for content:** only publish what can be defended. No metric appears unless it is in the CV. When a case study is added, add its URL to `public/sitemap.xml`.

**Writing series updates itself.** Every build runs `scripts/fetch-writing.mjs` (npm `prebuild`), which reads `https://gaiyaobed.hashnode.dev/rss.xml` and adds any post tagged `fintech` to `series.generated.json`. A new post appears on the next deploy; `npm run writing` refreshes it locally. If Hashnode is unreachable the build keeps the saved posts. The series title, standfirst and "Coming next" topics are still edited by hand in `writing.ts`, as is "Earlier writing".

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
- Fonts are self-hosted and the three critical files are preloaded. Newsreader uses the weight-only variable font (58 KB), not the optical-size one (132 KB).
- No `text-rendering: optimizeLegibility`: on a long serif page it roughly doubles layout cost.

## Deployment

The output is the `dist/` folder.

### Vercel
1. Import the repository. Framework preset: **Vite**.
2. Build command `npm run build`, output directory `dist` (the defaults).
3. Add `VITE_FORM_ENDPOINT` under Environment Variables if you use a form service.
4. `vercel.json` sets security headers, long-term caching for `/assets`, and an `index.html` rewrite (which also serves `/work/*`).

### Netlify
1. New site from Git. Build command `npm run build`, publish directory `dist`.
2. `public/_redirects` serves `/work/*` with status 200 and everything else unknown as the 404 page with status 404.

## Project structure

```
src/
  components/layout/   Navbar, Footer
  components/ui/       Section, Reveal, Button
  features/<section>/  One folder per homepage section
  pages/               Home, CaseStudy, NotFound
  data/                All content and types
  hooks/               useTheme, useActiveSection
  lib/                 router, page meta, layout grid
```

## Quality notes

- Lighthouse, production build: Accessibility, Best Practices and SEO 100 on every page. Performance 100 on desktop and on case pages; homepage mobile 87–97, varying between runs.
- No third-party requests at runtime.
- Respects `prefers-reduced-motion`. Keyboard navigable, with visible focus states and a skip link. The record rows use native `<details>`.
- TypeScript is pinned to 6.0 because `typescript-eslint` does not yet support TypeScript 7.
