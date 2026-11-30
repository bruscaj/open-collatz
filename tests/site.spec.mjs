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

test('Markdown structures and links render without executable content', async ({page}) => {
  await page.goto('issues.html');
  const result = await page.evaluate(() => {
    const source = '**Strong** and *emphasis*\n\n- outer\n  - inner\n\n| A | B |\n|---|---|\n| 1 | 2 |\n\n[reference][ref]\n\n[ref]: docs/start.md\n\n[comment](#issuecomment-1)\n\n[script](javascript:alert(1))\n[encoded](jav&#x61;script:alert(1))\n[data](data:text/html,bad)\n[credentials](https://user:pass@example.com/)\n\n![remote](https://example.com/pixel.png)\n<img src=x onerror=alert(1)>\n<script>alert(1)</script>\n\n```html\n<b>literal code</b>\n```';
    const node = renderRecordText(source, 'https://github.com/bruscaj/open-collatz/issues/5');
    document.querySelector('#record-body').replaceChildren(node);
    return {
      strong: node.querySelector('strong')?.textContent,
      emphasis: node.querySelector('em')?.textContent,
      nested: node.querySelector('ul ul li')?.textContent,
      cells: node.querySelectorAll('td').length,
      code: node.querySelector('pre code')?.textContent,
      active: node.querySelectorAll('script,img,iframe,object').length,
      links: [...node.querySelectorAll('a')].map(a => a.href),
    };
  });
  expect(result.strong).toBe('Strong');
  expect(result.emphasis).toBe('emphasis');
  expect(result.nested).toBe('inner');
  expect(result.cells).toBe(2);
  expect(result.code).toBe('<b>literal code</b>\n');
  expect(result.active).toBe(0);
  expect(result.links).toEqual([
    'https://github.com/bruscaj/open-collatz/blob/main/docs/start.md',
    'https://github.com/bruscaj/open-collatz/issues/5#issuecomment-1',
    'https://example.com/pixel.png', // Disabled images remain ordinary links, with no fetch.
  ]);
});

test('branch drawing starts empty, holds its modulus, and respects reduced motion', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await page.goto('index.html');
  const reset = await page.evaluate(() => {
    document.querySelector('#wheel').click();
    const canvas = document.querySelector('#wheel');
    const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    return {modulus: document.querySelector('#wheel-modulus').textContent, empty: pixels.every(value => value === 0)};
  });
  expect(reset.empty).toBe(true);
  await expect(page.locator('#wheel-pause')).toHaveText('Replay');
  await expect(page.locator('#wheel-modulus')).toHaveText(reset.modulus);
  const finished = await page.locator('#wheel').evaluate(canvas => canvas.toDataURL());
  await page.waitForTimeout(250);
  expect(await page.locator('#wheel').evaluate(canvas => canvas.toDataURL())).toBe(finished);
  await page.locator('#wheel').click();
  await expect(page.locator('#wheel-modulus')).not.toHaveText(reset.modulus);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect(page.locator('#wheel-pause')).toHaveText('Replay');
});
