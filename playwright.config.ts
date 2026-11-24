import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './e2e', fullyParallel: false, workers: 1,
  reporter: 'list', timeout: 45000, expect: { timeout: 15000 },
  use: { baseURL: 'http://127.0.0.1:8100', channel: 'chrome', viewport: { width: 1365, height: 1000 }, trace: 'retain-on-failure' },
  webServer: { command: 'npm start', url: 'http://127.0.0.1:8100', reuseExistingServer: !process.env['CI'], timeout: 180000 },
});
