import { loader } from 'fumadocs-core/source';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { defineDocs } from 'fumadocs-mdx/macro';

import { injectComingSoonSidebarItems } from '@/lib/sidebar-coming-soon';
import { getCanonicalUrl } from '@/lib/site';

const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: false,
    schema: pageSchema,
    postprocess: {
      // Lets getLLMText render DemoPreview / Callout with Markdown components.
      includeProcessedMarkdown: { output: 'function' }
    }
  },
  meta: {
    schema: metaSchema
  }
});

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: [
    {
      name: 'coming-soon-sidebar',
      transformPageTree: {
        root(node) {
          return {
            ...node,
            children: injectComingSoonSidebarItems(node.children)
          };
        }
      }
    }
  ]
});

export const getPageImageUrl = (page: (typeof source)['$inferPage']) => {
  const segments = [...page.slugs, 'image.webp'];
  const path = `/${['og', 'docs', ...segments].join('/')}`;

  return {
    segments,
    path,
    url: getCanonicalUrl(path)
  };
};
