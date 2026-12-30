import remarkImages from './src/remark-images.mjs'
import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'

export default defineConfig({
  site: 'https://alessiofanelli.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath, remarkImages],
    rehypePlugins: [rehypeKatex],
    shikiConfig: { theme: 'github-dark-dimmed', wrap: true }
  },
  build: { format: 'directory', inlineStylesheets: 'always' }
})
