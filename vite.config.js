import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    minify: 'terser',
    cssMinify: true,
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        rooms: 'habitaciones.html'
      }
    }
  }
});
