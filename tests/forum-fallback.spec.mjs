import {test, expect} from '@playwright/test';

const current = 'https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/forum.json';
const legacy = 'https://raw.githubusercontent.com/bruscaj/open-collatz/gh-pages/forum.json';
const item = {number:42,title:'Recovered discussion',bodyText:'Saved post',author:null,
  category:{name:'General'},comments:{totalCount:0,nodes:[]}};

test('forum falls back when the current feed is an unreadable array', async ({page}) => {
  await page.route(current, route => route.fulfill({json:[{number:1,title:'Incomplete'}]}));
  await page.route(legacy, route => route.fulfill({json:[item]}));
  await page.goto('forum.html');
  const summary = page.locator('#forum-threads summary');
  await expect(summary).toContainText('Recovered discussion');
  await expect(page.locator('#forum-status')).toContainText('Saved discussions');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#forum-threads details')).toHaveAttribute('open', '');
  await expect(page.locator('#forum-threads a')).toHaveAttribute('href',
    'https://github.com/bruscaj/open-collatz/discussions/42');
});

test('forum falls back to bundled data after an unreadable legacy array', async ({page}) => {
  await page.route(current, route => route.fulfill({status:404}));
  await page.route(legacy, route => route.fulfill({json:[null]}));
  await page.route('http://127.0.0.1:8765/forum.json', route => route.fulfill({json:[item]}));
  await page.goto('forum.html');
  await expect(page.locator('#forum-threads summary')).toContainText('Recovered discussion');
});

test('forum falls back only on failure, not a valid empty current feed', async ({page}) => {
  await page.route(current, route => route.fulfill({json:[]}));
  await page.route(legacy, route => route.fulfill({json:[item]}));
  await page.goto('forum.html');
  await expect(page.locator('#forum-status')).toContainText('No discussions are saved here yet');
  await expect(page.locator('#forum-threads summary')).toHaveCount(0);
});

test('forum falls back to the GitHub link when every feed is unreadable', async ({page}) => {
  await page.route('**/forum.json', route => route.fulfill({json:[null]}));
  await page.goto('forum.html');
  await expect(page.locator('#forum-status')).toContainText('couldn’t be loaded');
  await expect(page.getByRole('link', {name:'Browse all discussions on GitHub'})).toBeVisible();
  await expect(page.locator('#forum-threads summary')).toHaveCount(0);
});
