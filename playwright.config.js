// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { defineBddProject, cucumberReporter } from 'playwright-bdd';
import fs from 'fs';


const envConfig = JSON.parse(fs.readFileSync('./config/config.json', 'utf-8'));

/**
 * @see https://playwright.dev/docs/test-configuration
 */

const envName = process.env.ENV ?? 'qa';
if (!envConfig[envName]) {
  throw new Error(`Unknown ENV "${envName}". Use one of: ${Object.keys(envConfig).join(', ')}`);
}
const retryCount = Number(process.env.RETRY_COUNT ?? 2);

export default defineConfig({
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? Number(retryCount) : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
  ['list'],
  ['html', { outputFolder: 'reports/playwright', open: 'never' }],
  cucumberReporter('html', { outputFile: 'reports/cucumber/index.html' }),
  ['junit', { outputFile: 'reports/junit/results.xml' }],
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    baseURL: envConfig[envName].baseURL
  },
  projects: [    
   {
     ...defineBddProject({
        name: 'ui',
        features: 'features/UI/**/*.feature',
        steps: ['steps/UI/**/*.js', 'fixtures/**/*.js'],
      }),
      use: { ...devices['Desktop Chrome'] },
   },
   {
      ...defineBddProject({
        name: 'api',
        features: 'features/API/**/*.feature',
        steps: ['steps/API/**/*.js', 'fixtures/**/*.js'],
      }),
      // API tests don't need a browser device; add an apiURL to config.json if the API has a different host
      use: { baseURL: envConfig[envName].apiURL ?? envConfig[envName].baseURL },
   }
 ]

});




// export default defineConfig({
//   testDir,
//   /* Run tests in files in parallel */
//   fullyParallel: true,
//   /* Fail the build on CI if you accidentally left test.only in the source code. */
//   forbidOnly: !!process.env.CI,
//   /* Retry on CI only */
//   retries: process.env.CI ? 2 : 0,
//   /* Opt out of parallel tests on CI. */
//   workers: process.env.CI ? 1 : undefined,
//   /* Reporter to use. See https://playwright.dev/docs/test-reporters */
//   reporter: 'html',
//   /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
//   use: {
//     /* Base URL to use in actions like `await page.goto('')`. */
//     // baseURL: 'http://localhost:3000',

//     /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
//     trace: 'on-first-retry',
//   },

//   /* Configure projects for major browsers */
//   projects: [
//     {
//       name: 'chromium',
//       use: { ...devices['Desktop Chrome'] },
//     },

//     {
//       name: 'firefox',
//       use: { ...devices['Desktop Firefox'] },
//     },

//     {
//       name: 'webkit',
//       use: { ...devices['Desktop Safari'] },
//     },

//     /* Test against mobile viewports. */
//     // {
//     //   name: 'Mobile Chrome',
//     //   use: { ...devices['Pixel 5'] },
//     // },
//     // {
//     //   name: 'Mobile Safari',
//     //   use: { ...devices['iPhone 12'] },
//     // },

//     /* Test against branded browsers. */
//     // {
//     //   name: 'Microsoft Edge',
//     //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
//     // },
//     // {
//     //   name: 'Google Chrome',
//     //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
//     // },
//   ],

//   /* Run your local dev server before starting the tests */
//   // webServer: {
//   //   command: 'npm run start',
//   //   url: 'http://localhost:3000',
//   //   reuseExistingServer: !process.env.CI,
//   // },
// });

