import tailwindcss from '@tailwindcss/vite';
import { defineConfig, WxtViteConfig } from 'wxt';
import { resolve } from 'path';

// See https://wxt.dev/api/config.html
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  srcDir: 'src',
  vite: () => ({
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': resolve(__dirname, 'src')
      }
    }
  } as WxtViteConfig),
  manifest: {
    name: 'Promptly',
    description: 'Capture brilliance. Reuse intelligence.',
    version: '0.1.0',
    permissions: ['sidePanel'],
  }
});
