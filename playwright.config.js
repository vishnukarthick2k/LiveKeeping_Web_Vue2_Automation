import { defineConfig, devices } from '@playwright/test';

export const serverURLs = {
    qa: 'https://qa.livekeeping.com/',
  //staging: 'https://www.livekeeping.com/',
    dev: 'https://devwebapp.livekeeping.com/',
 // live: 'https://www.livekeeping.com/',
};

// Ensure SERVER_ENV is valid, otherwise default to 'staging'
const serverEnv = process.env.SERVER_ENV in serverURLs ? process.env.SERVER_ENV : 'dev';

export default defineConfig({
  testDir: './tests',
  timeout: 70_000, // prev.60 seconds timeout for each test
  fullyParallel: false,
  forbidOnly: !!process.env.CI, 
  retries: process.env.CI ? 2 : 0, // 0-> 1
  workers: process.env.CI ? 1 : undefined,

  use: {
    baseURL: serverURLs[serverEnv], // ✅ Dynamically set baseURL
    trace: 'on',
    screenshot: 'only-on-failure',
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure', 
  },

  reporter: [['line'], ['allure-playwright',{outputFolder: 'allure-results'}]],

  projects: [
    {
      name: `chromium-${serverEnv}`,
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});

