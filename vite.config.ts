import { defineConfig } from 'vite';

export default defineConfig({
  root: './',
  build: {
    outDir: 'dist',
  },
  server: {
    watch: {
       // Watch for changes in public/prompts/
       ignored: ['!**/public/prompts/**']
    }
  }
});
