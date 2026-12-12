// import { defineConfig, devices } from '@playwright/test';

// /**
//  * Read environment variables from file.
//  * https://github.com/motdotla/dotenv
//  */
// // import dotenv from 'dotenv';
// // import path from 'path';
// // dotenv.config({ path: path.resolve(__dirname, '.env') });

// /**
//  * See https://playwright.dev/docs/test-configuration.
//  */
// export default defineConfig({
//   testDir: './tests',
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
// import { defineConfig } from '@playwright/test';

// const LT_USERNAME = 'shravanisanku4128';
// const LT_ACCESS_KEY = 'LT_NwPj47rwllWjvnukq0JQAGiIyaviTJaKdajj6VXxTUXjlbv';

// const getCapabilities = (browserName: string, platform: string, testName: string): string => {
//   return encodeURIComponent(JSON.stringify({
//     browserName: browserName,
//     browserVersion: 'latest',
//     'LT:Options': {
//       platform: platform,
//       build: 'Playwright 101 Certification Build',
//       name: testName,
//       user: LT_USERNAME,
//       accessKey: LT_ACCESS_KEY,
//       network: true,
//       video: true,
//       console: true,
//       visual: true
//     }
//   }));
// };

// export default defineConfig({
//   testDir: './tests',
//   timeout: 60000,
//   fullyParallel: true,
//   workers: 2,
//   projects: [
//     {
//       name: 'Windows-Chrome',
//       use: {
//         connectOptions: {
//           wsEndpoint:`wss://${LT_HOST}/playwright?capabilities=${getCapabilities('Chrome', 'Windows 10', 'Win10 Chrome Test')}`
//         }`
//         }
//       }
//     },
//     {
//       name: 'Mac-Firefox',
//       use: {
//         connectOptions: {
//           wsEndpoint: `wss:lambdatest.com${getCapabilities('pw-firefox', 'macOS Catalina', 'Mac Firefox Test')}`
//         }
//       }
//     }
//   ]
// });
import type { PlaywrightTestConfig } from "@playwright/test";
import { devices } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

const config: PlaywrightTestConfig = {
  testDir: "tests",
  timeout: 60_000,
  use: {},
  workers: 1,
  projects: [
    {
      name: "MicrosoftEdge:latest:MacOS Ventura@lambdatest",
      use: {
        ...devices["iPhone 12 Pro Max"],
      },
    },
    {
      name: "Chrome:latest:Windows 10@lambdatest",
      use: {
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: "local",
      use: {
        browserName: "chromium",
        viewport: { width: 1280, height: 720 },
        headless: true,
      },
    },
  ],
};

export default config;
