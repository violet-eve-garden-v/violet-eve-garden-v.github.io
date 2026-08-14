// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // 部署到 GitHub Pages 的最终网址（仓库名 = violet-eve-garden-v.github.io）
  site: 'https://violet-eve-garden-v.github.io',
  integrations: [sitemap()],
  compressHTML: true,
});
