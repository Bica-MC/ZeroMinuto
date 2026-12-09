import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// IMPORTANTE: Se o nome do seu repositório no GitHub for diferente de 'zerominuto-delivery-platform',
// altere a propriedade 'base' abaixo ou deixe './' para caminhos relativos universais.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    emptyOutDir: true
  }
});
