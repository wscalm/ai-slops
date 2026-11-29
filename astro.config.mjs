// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages (https://<user>.github.io/ai-slops/) で配信する前提。
// 独自ドメインにする場合は site を変え、base を '/' にする。
export default defineConfig({
  site: 'https://wscalm.github.io',
  base: '/ai-slops',
  trailingSlash: 'always',
});
