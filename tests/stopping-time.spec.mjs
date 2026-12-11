import {test, expect} from '@playwright/test';
import {stoppingCounts} from '../stopping-time.mjs';

test('stopping-time exact counts match exhaustive words', () => {
  const rows = stoppingCounts(12);
  for (const row of rows) {
    let live = 0n, endpoint = 0n, crossing = 0n;
    for (let word = 0; word < 2 ** row.k; word++) {
      let a = 1n, d = 1n, first = 0;
      for (let j = 1; j <= row.k; j++) {
        if ((word >> (j - 1)) & 1) a *= 3n;
        d *= 2n;
        if (!first && a < d) first = j;
      }
      if (!first) live++;
      if (a >= d) endpoint++;
      if (first === row.k) crossing++;
    }
    expect([row.survivors, row.endpoint, row.recovered, row.firstCrossing]).toEqual([live, endpoint, endpoint - live, crossing]);
  }
  const last = stoppingCounts(256).at(-1);
  expect(last.denominator).toBe(2n ** 256n);
  expect(last.survivors > 0n && last.endpoint >= last.survivors).toBe(true);
  for (const invalid of [0, 257, 1.5, NaN]) expect(() => stoppingCounts(invalid)).toThrow(RangeError);
});

test('stopping-time explorer supports keyboard, small screens and stale-result rejection', async ({page}) => {
  await page.setViewportSize({width: 320, height: 720});
  await page.goto('/explore.html');
  await page.getByRole('link', {name: 'Compare first passage and endpoint counts ↗'}).click();
  const horizon = page.getByRole('textbox', {name: 'Horizon (1–256 ticks)'});
  const result = page.locator('#stopping-result');
  await expect(result).toBeVisible();
  await horizon.fill('4');
  await expect(result).toBeHidden();
  await horizon.press('Enter');
  await expect(page.locator('#stopping-summary')).toContainText('Never crossed below one: 3 / 16');
  await expect(page.locator('#stopping-summary')).toContainText('Crossed earlier, recovered by the endpoint: 2 / 16');
  await expect(page.locator('#stopping-rows tr').last().locator('td')).toHaveText(['4', '16', '3', '5', '2', '1']);
  await horizon.fill('256');
  await horizon.press('Enter');
  await expect(page.locator('#stopping-rows tr')).toHaveCount(256);
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole('region', {name: 'Exact parity-word counts by horizon'}).focus();
  await expect(page.getByRole('region', {name: 'Exact parity-word counts by horizon'})).toBeFocused();
  await horizon.fill('257');
  await horizon.press('Enter');
  await expect(result).toBeHidden();
  await expect(horizon).toHaveAttribute('aria-invalid', 'true');
});

test('stopping-time worked example survives disabled JavaScript', async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:320,height:720}});
  const page = await context.newPage();
  await page.goto('/stopping-time.html');
  await expect(page.getByRole('heading', {name:'Worked example (no JavaScript needed)'})).toBeVisible();
  await expect(page.getByText('At four ticks there are 16 words:', {exact:false})).toBeVisible();
  await expect(page.locator('#stopping-controls')).toBeHidden();
  await context.close();
});
