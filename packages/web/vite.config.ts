import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  optimizeDeps: {
    exclude: ['@anthropic-ai/bedrock-sdk'],
  },
  resolve: {
    alias: {
      '@anthropic-ai/bedrock-sdk': '/src/polyfills/bedrock-stub.ts',
    },
  },
});
