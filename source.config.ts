import { remarkMdxFiles } from 'fumadocs-core/mdx-plugins/remark-mdx-files';
import { defineConfig } from 'fumadocs-mdx/config';

import { codeThemes } from './src/lib/code-themes';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkMdxFiles],
    rehypeCodeOptions: {
      themes: codeThemes,
      defaultColor: false
    }
  }
});
