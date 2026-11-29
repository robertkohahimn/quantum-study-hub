import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Relative base ensures assets resolve cleanly on GitHub Pages (/quantum-study-hub/) and locally
export default defineConfig({
  base: './',
  plugins: [react()],
});
