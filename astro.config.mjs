import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Tiny zero-dependency rehype plugin that converts standalone Markdown images
 * with alt text (`![Caption text](/images/photo.jpg)`) into semantic
 * <figure><img ... /><figcaption>Caption text</figcaption></figure> elements.
 */
function rehypeImageFigures() {
  return (tree) => {
    const visit = (node) => {
      if (!node || !Array.isArray(node.children)) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (
          child.type === 'element' &&
          child.tagName === 'p' &&
          child.children &&
          child.children.length === 1 &&
          child.children[0].type === 'element' &&
          child.children[0].tagName === 'img'
        ) {
          const img = child.children[0];
          const alt = img.properties?.alt;
          if (typeof alt === 'string' && alt.trim().length > 0) {
            node.children[i] = {
              type: 'element',
              tagName: 'figure',
              properties: { className: ['post-figure'] },
              children: [
                img,
                {
                  type: 'element',
                  tagName: 'figcaption',
                  properties: {},
                  children: [{ type: 'text', value: alt.trim() }],
                },
              ],
            };
            continue;
          }
        }
        visit(child);
      }
    };
    visit(tree);
  };
}

// Update `site` to your GitHub Pages URL before deploying:
// - User site (<username>.github.io): site: 'https://<username>.github.io'
// - Project site (<username>.github.io/<repo>): add base: '/<repo>'
export default defineConfig({
  site: 'https://kenkichi-ryotsu.github.io',
  integrations: [sitemap()],
  markdown: {
    rehypePlugins: [rehypeImageFigures],
    shikiConfig: {
      theme: 'github-light',
    },
  },
});
