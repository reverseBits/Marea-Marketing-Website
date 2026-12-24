# Marea: Marketing Website

Marketing site for **Marea**, a menstrual cycle tracking app built for India. Live at [trackwithmarea.com](https://trackwithmarea.com).

Next.js 15 (App Router) with static export, deployed to Cloudflare Workers as static assets.

## Quick start

Requirements: Node 22 (developed on 22.23.5) and npm.

```bash
npm ci
cp .env.example .env.local   # or create it by hand, see "Environment variables"
npm run dev                  # http://localhost:3000
```

## Environment variables

Stored in `.env.local`, which is gitignored. Get the values from the project owner through a secure channel.

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_MIXPANEL_TOKEN` | No | Mixpanel project token. Without it the site builds and runs, but no analytics events are sent. |

`NEXT_PUBLIC_*` values are inlined at build time, so the variable must be set on the machine that runs `npm run build`.

## Project structure

```
app/                      Next.js App Router
├── page.tsx              Landing page (/)
├── articles/             Article index (/articles) and article pages (/articles/[slug])
├── privacy-policy/       /privacy-policy
├── data-deletion/        /data-deletion
├── components/           Client components (Mixpanel provider, filters, tracking)
├── sitemap.ts            Generates /sitemap.xml
├── robots.ts             Generates /robots.txt
└── manifest.ts           Web app manifest
content/articles/*.mdx    Article content (one file per article)
lib/articles.ts           Reads and parses MDX articles
lib/mixpanel.ts           Mixpanel init and track helper
public/                   Static assets (images, store badges, icons)
next.config.ts            Static export config
wrangler.jsonc            Cloudflare deploy config
```

The root `index.html`, `privacy-policy.html` and `data-deletion.html` are the legacy plain HTML version of the site. They are not part of the Next.js build and are not deployed.

## Adding an article

1. Add `content/articles/<slug>.mdx`. The file name becomes the URL: `/articles/<slug>/`.
2. Put the cover image in `public/images/` and reference it by file name only.
3. Start the file with this frontmatter:

```yaml
---
title: "Article title"
hook: "One line teaser shown on the card."
tags: ["Hormones", "Stress"]
category: "Hormones"
readTime: "7 min"
image: "journal.jpg"
tldr: "Short summary shown at the top of the article."
---
```

`title` and `hook` are required. The others are optional (`readTime` defaults to `8 min`).

The sitemap and article index pick up new files automatically on the next build.

## Build and deploy

```bash
npm run build          # static export to ./out
npx wrangler deploy    # uploads ./out to Cloudflare
```

`wrangler deploy` needs a logged in Cloudflare account with access to the `marea-landing` Worker (`npx wrangler login`).

## External services

| Service | Used for | Where in code |
|---------|----------|---------------|
| Cloudflare | Hosting (Workers static assets) and DNS for `trackwithmarea.com` | `wrangler.jsonc` |
| Mixpanel (EU data residency) | Page and click analytics | `lib/mixpanel.ts` |
| Google Tag Manager and Analytics | Visit statistics, loaded only after the visitor accepts the cookie banner | `lib/analytics.ts` |
| Google Forms | "Write to us" feedback form and iOS interest signup (embedded modals) | `app/page.tsx` |
| Google Play | Android download link | Landing page CTA |
| Google Fonts | Web fonts | `app/layout.tsx` |

Access to each of these accounts is managed outside this repo.
