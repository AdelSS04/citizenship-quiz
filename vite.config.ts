import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // The main chunk holds the 619 questions on purpose (about 140 kB gzipped).
  build: { chunkSizeWarningLimit: 600 },
  test: {
    environment: 'jsdom',
    // Forked workers fail to start in some Windows shells; threads work everywhere.
    pool: 'threads',
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
