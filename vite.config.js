import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const inlineBuildCss = {
  name: 'inline-build-css',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const html = bundle['index.html'];
    if (!html || html.type !== 'asset') return;

    const cssAssets = Object.entries(bundle).filter(([fileName, asset]) => fileName.endsWith('.css') && asset.type === 'asset');
    if (!cssAssets.length) return;

    const css = cssAssets.map(([, asset]) => (typeof asset.source === 'string' ? asset.source : Buffer.from(asset.source).toString('utf8'))).join('\n');
    const styleTag = `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`;
    html.source = String(html.source).replace(/<link\b(?=[^>]*\brel=["']stylesheet["'])[^>]*>/gi, styleTag);

    cssAssets.forEach(([fileName]) => delete bundle[fileName]);
  },
};

export default defineConfig({
  plugins: [react(), inlineBuildCss],
  build: { target: 'es2020' },
});
