import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  srcDir: 'src',
  manifest: {
    name: 'Promptly',
    description: 'Capture brilliance. Reuse intelligence.',
    version: '0.1.0',
    permissions: ['sidePanel'],
  }
});
