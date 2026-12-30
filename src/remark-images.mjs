import { existsSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'

// Keep original /images/ URLs available, but let Astro build responsive copies
// for Markdown by resolving local images relative to their source document.
export default function remarkImages() {
  return (tree, file) => {
    let hasHero = false

    function visit(node, nearTop) {
      if (node.type === 'image') {
        node.data ??= {}
        const props = node.data.hProperties ??= {}
        props.decoding = 'async'
        props.loading = 'lazy'

        if (/^\/images\/[\w.-]+\.(jpe?g|webp|png)$/i.test(node.url)) {
          const source = resolve('public', node.url.slice(1))
          if (!existsSync(source)) {
            file.fail(`Missing post image: ${node.url}`, node)
          }

          node.url = relative(dirname(file.path), source)
          const hero = nearTop && !hasHero
          hasHero ||= hero
          Object.assign(props, {
            widths: [360, 480, 680, 816, 1024, 1360],
            sizes: '(max-width: 720px) calc(100vw - 2.5rem), 680px',
            quality: 72,
            loading: hero ? 'eager' : 'lazy',
            fetchpriority: hero ? 'high' : 'low',
          })
        }
      }
      node.children?.forEach(child => visit(child, nearTop))
    }

    // A lead image can follow an introductory paragraph. Keep later images lazy.
    tree.children.forEach((block, index) => visit(block, index < 2))
  }
}
