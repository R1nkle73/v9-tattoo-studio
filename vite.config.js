import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Site estático servido na raiz do domínio (Vercel): base '/' mantém /images/... e /favicon.svg válidos.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false, // não publicar o código-fonte original
    target: 'es2020',
  },
});
