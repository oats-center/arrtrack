import { existsSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

// Preserve the legacy HTTPS development configuration and publication path.
const key = './localhost/privkey.pem';
const cert = './localhost/fullchain.pem';

export default defineConfig({
  base: '/track-patch/',
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^(node:)?buffer$/, replacement: require.resolve('buffer/') },
      { find: /^(node:)?events$/, replacement: require.resolve('events/') },
      { find: /^(node:)?process$/, replacement: require.resolve('process/browser') },
      { find: /^(node:)?stream$/, replacement: require.resolve('stream-browserify') },
      { find: /^(node:)?string_decoder$/, replacement: require.resolve('string_decoder/') },
    ],
  },
  server: {
    https: existsSync(key) && existsSync(cert)
      ? { key: readFileSync(key), cert: readFileSync(cert) }
      : undefined,
  },
  build: { outDir: 'build' },
});
