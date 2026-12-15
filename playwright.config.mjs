import {defineConfig, devices} from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  timeout: 120000,
  expect: {timeout: 15000},
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list'], ['html', {open: 'never'}]],
  use: {baseURL: 'http://127.0.0.1:8765/', trace: 'retain-on-failure'},
  projects: [
    {name: 'chromium', use: {...devices['Desktop Chrome']}},
    {name: 'webkit', use: {...devices['Desktop Safari']},
     grep: /GitHub failure cases|all pages load|all manuscripts render|mobile reader|quickstart routes|broader research|agent briefs preserve|long record details|stalled remote|rendered code blocks|body of a manuscript card|long forum posts|forum falls back|manuscript table of contents|continuous paper scrolling|library and community pathways|claim contribution links|claim context rejects|orbit explorer|claim contribution routes|research page distinguishes|claim catalogue offers|finite parity reading|common futures reading|independent formalized-result route|formal mathematics routes|formalization discovery|no-JavaScript catalogue|counterexample catalogue|stopping-time/},
  ],
  webServer: {
    command: 'python3 -m http.server 8765 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8765/',
    reuseExistingServer: false,
  },
});
