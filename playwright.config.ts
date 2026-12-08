import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.PORT || 3100);
const baseURL = process.env.PLAYWRIGHT_BASE_URL || `http://localhost:${PORT}`;

export default defineConfig({
  testDir: './tests',
  timeout: 45_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL, trace: 'retain-on-failure' },
  projects: [
    // Reduced motion: no preloader, no pins, no Lenis — stable for functional checks.
    { name: 'desktop-reduced', use: { ...devices['Desktop Chrome'], reducedMotion: 'reduce' }, testIgnore: /motion.spec/ },
    { name: 'mobile-reduced', use: { ...devices['Pixel 7'], reducedMotion: 'reduce' }, testIgnore: /motion.spec/ },
    // Full motion: the preloader must clear and the 3D scenes must not hide content.
    { name: 'desktop-motion', use: { ...devices['Desktop Chrome'], reducedMotion: 'no-preference' }, testMatch: /motion\.spec/ },
  ],
  webServer: process.env.PLAYWRIGHT_BASE_URL
    ? undefined
    : { command: `pnpm start -p ${PORT}`, url: baseURL, reuseExistingServer: !process.env.CI, timeout: 120_000 },
});
