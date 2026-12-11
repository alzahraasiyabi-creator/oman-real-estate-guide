// @ts-check
import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import remarkInfoClass from './src/plugins/remark-info-class.mjs';

// الدليل العقاري العُماني: موقع ثابت (Static) يُبنى من ملفات المحتوى في src/content
export default defineConfig({
  site: 'https://example.om', // يُستبدل بالنطاق الفعلي عند حجزه
  trailingSlash: 'always',
  build: { format: 'directory', assets: 'assets' },
  markdown: {
    remarkPlugins: [remarkDirective, remarkInfoClass],
  },
});
