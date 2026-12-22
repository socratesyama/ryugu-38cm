import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: { target: 'es2022', rollupOptions: { input: { main: 'index.html', experts: 'experts.html' }, output: { manualChunks: (id: string) => (id.includes('node_modules/three/build') ? 'three' : undefined) } } },
});
