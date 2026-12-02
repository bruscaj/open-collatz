import {test,expect} from '@playwright/test';

test('wheel describes representatives and modulus changes respect explicit pause', async ({page}) => {
  await page.setViewportSize({width:1280,height:900});
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('index.html');
  await expect(page.locator('#step-map figcaption')).toContainText('not a quotient map');
  await expect(page.locator('#wheel')).toHaveAttribute('aria-label',/Representative transitions modulo/);
  await page.locator('#wheel-pause').click();
  const before = await page.locator('#wheel-modulus').textContent();
  await page.locator('#wheel').click();
  await expect(page.locator('#wheel-modulus')).not.toHaveText(before);
  await expect(page.locator('#wheel-pause')).toHaveText('Play');
});

test('orbit explorer is canonical; community legacy fragment still works without JavaScript', async ({browser,baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto(new URL('contribute.html#first-orbit',baseURL).href);
    await expect(page.locator('#first-orbit a')).toHaveAttribute('href','library.html#orbit-explorer');
    await expect(page.locator('#orbit-next')).toHaveCount(0);
    await page.locator('#first-orbit a').click();
    await expect(page.locator('#orbit-explorer')).toBeVisible();
    await expect(page.locator('#explore-ordinary-steps')).toHaveText('111');
  } finally { await context.close(); }
});

test('orbit explorer: basin example links directly to the correct physical-state experiment', async ({page}) => {
  await page.goto('basins.html#two-clocks');
  await page.getByRole('link',{name:/Inspect both clocks and the shared future/}).click();
  await expect(page.locator('#forced-meeting')).toContainText('height 182, phase 1');
  await expect(page.locator('#forced-meeting')).toContainText('28 ticks; B after 7 ticks');
  await page.locator('#forced-align').check();
  await page.locator('#orbit-step').focus();
  await page.locator('#orbit-step').press('ArrowRight');
  await expect(page.locator('#forced-a-tick')).toHaveText('29');
  await expect(page.locator('#forced-b-tick')).toHaveText('8');
  await expect(page.locator('#orbit-note')).toContainText('Height difference A − B: 0');
});
