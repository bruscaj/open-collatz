import {test, expect} from '@playwright/test';
import {forcedTrace, firstMeeting, compareForced, plotHeight} from '../forced-orbit.mjs';

test('orbit explorer: exact signed forced arithmetic and phased meetings', () => {
  const {a,b,meeting} = compareForced('113','95',1,1,28);
  expect(a[28]).toEqual({height:182n,phase:1});
  expect(b[7]).toEqual(a[28]);
  expect(meeting).toEqual({i:28,j:7,height:182n,phase:1});
  expect(firstMeeting([{height:5n,phase:0}],[{height:5n,phase:1}])).toBeNull();
  expect(firstMeeting([{height:5n,phase:0}],[{height:5n,phase:0}])).toEqual({i:0,j:0,height:5n,phase:0});
  expect(firstMeeting([{height:1n,phase:0},{height:2n,phase:1},{height:1n,phase:0}],
    [{height:2n,phase:1},{height:1n,phase:0}])).toEqual({i:0,j:1,height:1n,phase:0});
  expect(forcedTrace(2n,6,3)).toEqual([{height:2n,phase:6},{height:0n,phase:0},{height:0n,phase:1},{height:0n,phase:2}]);
  expect(forcedTrace(999999999999999999n,0,1)[1].height).toBe(1499999999999999999n);
  expect(() => compareForced('0','1',0,0,28)).toThrow();
  expect(() => forcedTrace(1n,7,28)).toThrow();
  expect(() => forcedTrace(1n,0,281)).toThrow();
  expect(plotHeight(-99n,'log')).toBe(-2);
  expect(plotHeight(0n,'log')).toBe(0);
});

test('orbit explorer: forced workbench aligns known common future on mobile', async ({page}) => {
  await page.setViewportSize({width:375,height:812});
  await page.goto('research.html#trajectory-comparison');
  await expect(page.locator('#forced-meeting')).toContainText('height 182, phase 1');
  await expect(page.locator('#forced-meeting')).toContainText('A reaches it after 28 ticks; B after 7 ticks');
  await page.locator('#forced-align').check();
  await expect(page.locator('#forced-a-tick')).toHaveText('28');
  await expect(page.locator('#forced-b-tick')).toHaveText('7');
  await expect(page.locator('#forced-a-height')).toHaveText('182');
  await expect(page.locator('#forced-b-height')).toHaveText('182');
  await expect(page.locator('#orbit-note')).toContainText('Height difference A − B: 0');
  await page.locator('#forced-scale').selectOption('linear');
  await expect(page.locator('#orbit')).toHaveAttribute('aria-label',/linear physical height/);
  await page.locator('#forced-a').fill('9999999999999999999');
  await expect(page.locator('#forced-results')).toBeHidden();
  await page.locator('#forced-compute').click();
  await expect(page.locator('#forced-status')).toContainText('at most 18 digits');
  await page.locator('#forced-example').click();
  await expect(page.locator('#forced-meeting')).toContainText('height 182, phase 1');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
});

test('orbit explorer: forced workbench retains a no-JavaScript mathematical example', async ({browser,baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto(new URL('research.html#trajectory-comparison',baseURL).href);
    await expect(page.locator('#forced-status')).toContainText('physical height 182');
    await expect(page.locator('#forced-results')).toBeHidden();
  } finally { await context.close(); }
});
