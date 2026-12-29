import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'build' },
  // react-switch and other CommonJS packages expect Babel-style default imports
  legacy: { inconsistentCjsInterop: true },
});
