import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 60000,
  use: {
    screenshot: 'on',
    video: 'retain-on-failure',
  },
  reporter: [['html', { open: 'never' }]],
});
