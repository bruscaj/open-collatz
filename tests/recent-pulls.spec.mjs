import {test, expect} from '@playwright/test';

test('GitHub failure cases: recent pull listing explicitly requests newest updates before the cap', async ({page}) => {
  const older = {number:1,title:'Older pull',state:'closed',updated_at:'2026-11-28T12:00:00Z'};
  const recent = {number:119,title:'Recently updated review',state:'open',updated_at:'2026-12-08T12:00:00Z'};
  const directions = [];
  await page.route(/https:\/\/api\.github\.com\/repos\/bruscaj\/open-collatz\/pulls\?/, route => {
    const params = new URL(route.request().url()).searchParams;
    directions.push(params.get('direction'));
    return route.fulfill({json:params.get('direction') === 'desc' ? [recent, older] : [older]});
  });
  await page.goto('pulls.html');
  await expect(page.locator('#board-results .row-title')).toContainText(['Recently updated review', 'Older pull']);
  expect(directions).toEqual(['desc']);
  await expect(page.getByText('Up to 100 recently updated pull requests', {exact:false})).toBeVisible();
});
