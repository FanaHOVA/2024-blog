# alessiofanelli.com

Personal blog at [alessiofanelli.com](https://alessiofanelli.com), built with [Astro](https://astro.build).

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # writes to ./dist
npm run preview   # serves ./dist locally
```

## Writing a post

Add a `.md` or `.mdx` file to `src/content/posts/`. The filename becomes the URL slug (`src/content/posts/my-post.md` → `/posts/my-post/`).

Frontmatter:

```yaml
---
title: Post title
date: 2026-04-22
description: Optional one-line description (used for meta + RSS)
---
```

For posts that embed math, use `$$ ... $$` for block equations and `$...$` for inline — `remark-math` + `rehype-katex` handle the rest.

## Images

- **Post images** go in `public/images/` and are referenced with `![](/images/foo.jpg)`. Served as-is.
- **Inspiration gallery images** go in `src/assets/inspiration/` and are imported into `src/pages/inspiration.astro`, where Astro generates responsive WebP variants automatically.

## Deployment

Cloudflare Workers Builds connects `main` to the `personal-blog` Worker. Use
Node 24 and UTC to keep the post dates and RSS feed consistent. The build command
is `npm run build` and the deploy command is `npx wrangler deploy`. Wrangler
publishes `dist/` as static assets. There is no server code or Astro adapter.

To test Cloudflare redirects, cache headers and error responses locally, run

```bash
TZ=UTC npm run build -- --force
npx wrangler@4 dev
```

Keep `dist/404.html` in the build for unknown paths. Only fingerprinted files
under `/_astro/` get immutable caching.

Manage custom domains and the HTTP 308 redirect from `alessiofanelli.com` to
`www.alessiofanelli.com` in the dashboard. Preserve the path and query string.
Keep the Vercel deployment available for rollback during DNS migration.
