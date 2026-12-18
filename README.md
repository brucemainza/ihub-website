# IDA website

The public website for iHub Dynamic Analytics (IDA): an institutional analytics platform for universities covering research, students, staff and employment, learning and institutional reporting. It is a Next.js site exported as plain static files, so Netlify serves it from its CDN with no server. It uses a white (light) theme; every colour is a token in `src/app/globals.css`.

## Run it

Needs Node 20.9 or later. In Windows PowerShell, type `npm.cmd` instead of `npm` if scripts are blocked.

```
npm install
npm run dev      # http://localhost:3000, reloads as you edit
npm run build    # writes the static site to out/
npm start        # serves out/ on this computer and the local network, with a QR code
npm run present  # build, then serve for phones on the same Wi-Fi (scan the QR code)
npm run lint     # type-check
```

## Settings

Copy `.env.example` to `.env.local` and fill it in. On Netlify, set the same names under **Site configuration > Environment variables**.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | The site's own address, used in canonical links, the sitemap and social cards. Set it to the real Netlify or custom domain before going live. |
| `NEXT_PUBLIC_DEMO_URL` | Where **Request Demo** goes, for example a `mailto:` address or a booking page. Empty: the project's GitHub page. |

## Deploy to Netlify

`netlify.toml` holds the settings: build command `npm run build`, publish folder `out`, long-lived caching for hashed files, and security headers. Connect the folder's Git repository in Netlify, or drag the `out` folder onto Netlify's deploy page after a build.

## Pages

| Address | What it is |
|---|---|
| `/` | Home: hero, statement, data domains, pipeline, architecture and security, connected systems, questions |
| `/research-analytics`, `/student-analytics`, `/staff-analytics`, `/learning-analytics`, `/institutional-reporting` | One page per data domain, generated from `src/content/domains.ts` |
| `/present` | Presentation mode for judging and demos: 21 slides in three parts, one per presenter, with UML-style diagrams. Opened from the **Present** button, which shows only on desktop screens with a mouse; on phones the page shows a short note instead. Not indexed by search engines. Words in `src/content/presentation.ts`. Keys: ← → move, F full screen, N speaker notes, 1 2 3 jump to a part. |

Each domain carries a lifecycle label, **Live**, **Pilot** or **Roadmap**, so the public site never promises what is not built yet. Update the labels in `src/content/domains.ts` as work lands.

## How it is organised

```
src/
  app/              layout, home, [slug] domain pages, SEO files (sitemap, robots, manifest, social cards, icon), 404
  config/site.ts    names, addresses and SEO defaults
  content/          every word on the site, as typed data (home.ts, domains.ts, pipeline.ts, architecture.ts, navigation.ts)
  types/            the shapes of that content
  lib/              seo.ts (metadata, schema.org data), ogCard.tsx (social card drawing)
  hooks/            scroll progress, shared by the animated sections
  components/
    charts/         the chart kit (area, columns, bars, donut, heatmap, steps, sparkline) and the dashboard frame
    domain/         the domain page
    pipeline/       the detailed architecture diagram of each pipeline stage (Ingest, Refine, Match, Serve)
    layout/         header with the Domains menu, footer, site shell
    sections/       one component per home page section
    ui/             shared pieces: data icons, brand mark, labels, buttons, links
```

### Design rules

- **Colour by domain.** Research blue, students aqua, staff amber, learning violet, reporting magenta, defined once in `src/app/globals.css`. The set was checked for colour-blind separation, lightness and 3:1 contrast on the white surface. Keep the order fixed.
- **Charts.** 2px lines, 4px rounded data ends, 2px gaps, quiet grid, labels in text colours, a hover title on every mark, and an on-screen "Illustrative data" tag: the figures on the website are not university statistics.
- **Icons.** Every icon is an analytics glyph from `components/ui/DataIcon.tsx`, in the same thin line as the arrows.

### Engineering

- **Single responsibility:** content, configuration, SEO and presentation each live in their own place. Components only draw what they are given.
- **Open for extension:** a new domain is one entry in `domains.ts` (its page, card, menu item, sitemap entry and social card follow); a new chart kind is one spec type and one renderer.
- **Depend on interfaces:** components take typed props (`src/types/content.ts`), never the content files, so content could later come from a CMS.
- **Server first:** every page renders at build time and charts are plain SVG. Only the header, the rotating hero word, the manifesto, the pipeline diagram, the domain rail and the "Top" button run in the browser. Scroll effects write styles directly, without re-rendering React.
- **SEO:** one `h1` per page, a canonical link, Open Graph and Twitter cards with a generated image per page, schema.org data (organisation, website, application, domain list, breadcrumbs, FAQ), a sitemap, `robots.txt`, a web manifest, and all copy in the HTML.
- **Accessible:** a skip link, labelled sections, keyboard-usable menus, diagram, cards and questions, and reduced motion respected throughout.
