import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './src/tests',

  use: {
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,

    ignoreHTTPSErrors: true,   // ⭐ fix SSL issue

    viewport: null,

    launchOptions: {
      args: ['--start-maximized']
    },

    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports' }]
  ]

});
