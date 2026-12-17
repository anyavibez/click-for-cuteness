import { defineConfig } from 'vite';
export default defineConfig({
  base: '/click-for-cuteness/',
  build: { rollupOptions: { output: { manualChunks: { 'three-scene': ['three'] } } } },
});
