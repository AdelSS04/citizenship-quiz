import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // Shown as "Mis à jour le …" in the footer and used as lastmod in the sitemap.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString().slice(0, 10)) },
  // The main chunk holds the 619 questions on purpose (about 140 kB gzipped).
  // The manifest tells scripts/prerender.mjs which CSS and JS each lazy page needs.
  build: { chunkSizeWarningLimit: 600, manifest: true },
  test: {
    environment: 'jsdom',
    // Forked workers fail to start in some Windows shells; threads work everywhere.
    pool: 'threads',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
