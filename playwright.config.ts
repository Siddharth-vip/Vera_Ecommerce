import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  // Test directory
  testDir: './tests',

  // General execution settings
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // HTML report
  reporter: [
    ['html', { open: 'never' }]
  ],

  // Shared settings

use: {
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
},

  // Separate API and UI projects
  projects: [

    // Backend API Testing
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://apiecommerce.inim-ai.com',
      },
    },

    // Frontend UI Testing - Chromium
    {
      name: 'ui-chromium',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://veraecommerceadmin.inim-ai.com',
      },
    },

    // Frontend UI Testing - Firefox
    {
      name: 'ui-firefox',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: 'https://veraecommerceadmin.inim-ai.com',
      },
    },

    // Frontend UI Testing - WebKit
    {
      name: 'ui-webkit',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Safari'],
        baseURL: 'https://veraecommerceadmin.inim-ai.com',
      },
    },

  ],

});
