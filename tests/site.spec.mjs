import {test, expect} from '@playwright/test';
import {checkSecurity} from '../tools/check-security.mjs';
import {checkDataFallback} from '../tools/check-data-fallback.mjs';

test('hostile content and browser policy', async ({page, baseURL}) => {
  await checkSecurity(page, baseURL);
});

test('all 25 GitHub failure cases retain usable saved records', async ({page, baseURL}) => {
  const {report, errors} = await checkDataFallback(page, baseURL);
  expect(report).toHaveLength(25);
  expect(errors).toEqual([]);
});

test('all pages load without script or policy errors', async ({page}) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    window.policyErrors = [];
    document.addEventListener('securitypolicyviolation', event => window.policyErrors.push(event.effectiveDirective));
  });
  for (const file of ['index', 'research', 'papers', 'forum', 'contribute', 'issues', 'claims', 'pulls', 'releases']) {
    await page.goto(file + '.html');
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => window.policyErrors)).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('all manuscripts render and the reader closes', async ({page}) => {
  await page.goto('papers.html');
  for (let index = 0; index < 3; index++) {
    await page.locator('.paper-open').nth(index).click();
    await expect(page.locator('#paper-stack canvas').first()).toBeVisible();
    await expect(page.locator('#paper-status')).toContainText('Page 1 of');
    await page.locator('#close-paper').click();
    await expect(page.locator('#paper-reader')).toBeHidden();
  }
});

test('mobile reader restores focus and closes with Escape', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('papers.html');
  const opener = page.locator('.paper-open').first();
  await opener.click();
  await expect(page.locator('#paper-reader')).toHaveAttribute('aria-modal', 'true');
  await expect(page.locator('#paper-stack canvas').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#paper-reader')).toBeHidden();
  await expect(opener).toBeFocused();
});
