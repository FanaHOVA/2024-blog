# alessiofanelli.com

Personal blog at [alessiofanelli.com](https://alessiofanelli.com), built with [Astro](https://astro.build).

## Local development

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # writes to ./dist
npm run preview   # serves ./dist locally
```

Use Node 24 as configured in `.node-version`. After dependency changes, run
`npm audit --omit=dev` and verify the production build. Astro 7 uses
`@astrojs/markdown-remark` here to run the image and math plugins. The KaTeX
override keeps the stylesheet and both math plugins on the same patched
version. The SVGO overrides select patched CSS parsing dependencies until
SVGO supports them directly.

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

Use MDX for posts with equations. Add `import 'katex/dist/katex.min.css'` after
the frontmatter so only that page loads math styles and fonts. Use `$$ ... $$`
for block equations and `$...$` for inline math. Escape currency as `\$`
when multiple prices appear in one paragraph.

## Images

- **Post images** go in `public/images/` and are referenced with `![](/images/foo.jpg)`. The original URLs stay available. For JPEG, PNG and WebP files directly in
  this folder, `src/remark-images.mjs` passes the source to Astro to generate
  responsive WebP files with intrinsic dimensions. Only the first image in
  the opening two blocks is prioritized. Missing files fail the build.
- **Inspiration gallery images** go in `src/assets/inspiration/` and are imported into `src/pages/inspiration.astro`, where Astro generates responsive WebP variants automatically.

Both paths produce fingerprinted files served by Cloudflare Workers static
assets. The build does the resizing, so a cold image request only needs to
fetch a file. Keep the `sizes` values aligned with the CSS layout.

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
