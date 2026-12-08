import {test, expect} from '@playwright/test';
import {compareOrbits, tracePoints} from '../orbit-math.mjs';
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
  for (const file of ['index', 'explore', 'library', 'literature', 'formal', 'basins', 'research', 'papers', 'forum', 'contribute', 'issues', 'claims', 'pulls', 'releases']) {
    await page.goto(file + '.html', {waitUntil:'networkidle'});
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => window.policyErrors)).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test('all manuscripts render and the reader closes', async ({page}) => {
  await page.goto('papers.html');
  for (let index = 0; index < await page.locator('.paper-open').count(); index++) {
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

test('branches loop forward and backward, pause, and respect reduced motion', async ({page}) => {
  await page.emulateMedia({reducedMotion: 'no-preference'});
  await page.addInitScript(() => {
    let callbacks = [], time = 0;
    window.requestAnimationFrame = callback => (callbacks.push(callback), callbacks.length);
    window.stepAnimation = milliseconds => {
      for (let elapsed = 0; elapsed < milliseconds; elapsed += 100) {
        time += 100;
        const current = callbacks;
        callbacks = [];
        current.forEach(callback => callback(time));
      }
    };
    window.wheelInk = () => {
      const canvas = document.querySelector('#wheel');
      const pixels = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      let alpha = 0;
      for (let i = 3; i < pixels.length; i += 4) alpha += pixels[i];
      return alpha;
    };
  });
  await page.goto('index.html');
  await page.locator('#wheel').click();
  const modulus = await page.locator('#wheel-modulus').textContent();
  expect(await page.evaluate(() => wheelInk())).toBe(0);
  await page.evaluate(() => stepAnimation(6100));
  const full = await page.evaluate(() => wheelInk());
  expect(full).toBeGreaterThan(0);
  await expect(page.locator('#wheel-pause')).toHaveText('Pause');
  await page.evaluate(() => stepAnimation(3000));
  const fading = await page.evaluate(() => wheelInk());
  expect(fading).toBeGreaterThan(0);
  expect(fading).toBeLessThan(full);
  await page.evaluate(() => stepAnimation(3000));
  expect(await page.evaluate(() => wheelInk())).toBe(0);
  await page.evaluate(() => stepAnimation(3000));
  expect(await page.evaluate(() => wheelInk())).toBeGreaterThan(0);
  await expect(page.locator('#wheel-modulus')).toHaveText(modulus);
  await page.locator('#wheel-pause').click();
  const paused = await page.locator('#wheel').evaluate(canvas => canvas.toDataURL());
  await page.evaluate(() => stepAnimation(3000));
  expect(await page.locator('#wheel').evaluate(canvas => canvas.toDataURL())).toBe(paused);
  await page.locator('#wheel-pause').click();
  await page.evaluate(() => stepAnimation(1000));
  expect(await page.locator('#wheel').evaluate(canvas => canvas.toDataURL())).not.toBe(paused);
  await page.locator('#wheel').click();
  await expect(page.locator('#wheel-modulus')).not.toHaveText(modulus);
  expect(await page.evaluate(() => wheelInk())).toBe(0);
  await page.emulateMedia({reducedMotion: 'reduce'});
  await expect(page.locator('#wheel-pause')).toHaveText('Play');
  const reduced = await page.locator('#wheel').evaluate(canvas => canvas.toDataURL());
  await page.evaluate(() => stepAnimation(12000));
  expect(await page.locator('#wheel').evaluate(canvas => canvas.toDataURL())).toBe(reduced);
});

test('agent briefs preserve the selected task, budget, and publication boundary', async ({page}) => {
  await page.goto('contribute.html#agent-briefs');
  const preview = page.locator('#agent-preview');
  await expect(preview).toHaveValue(/Keep the work local/);
  await expect(page.locator('#agent-task')).toHaveValue('choose');
  await expect(preview).toHaveValue(/Selection checkpoint/);
  await expect(preview).not.toHaveValue(/Historical reproduction baseline/);
  await page.selectOption('#agent-task', '5');
  await expect(preview).toHaveValue(/issues\/5/);
  await expect(preview).toHaveValue(/pull\/32/);
  await expect(preview).toHaveValue(/not an unclaimed implementation assignment/);
  await expect(preview).toHaveValue(/blob\/bc757b/);
  await page.selectOption('#agent-budget', '30');
  await page.selectOption('#agent-task', '3');
  await expect(preview).toHaveValue(/Time budget: 30 minutes/);
  await expect(preview).toHaveValue(/Lean 4.24.0/);
  await expect(preview).toHaveValue(/No sorry/);
  await expect(preview).toHaveValue(/source-only correspondence report/);
  await expect(preview).toHaveValue(/do not create a duplicate implementation/);
  await expect(preview).toHaveValue(/pull\/33/);
  await expect(preview).toHaveValue(/A file change is optional/);
  await page.selectOption('#agent-submission', 'draft');
  await expect(preview).toHaveValue(/one DRAFT pull request/);
  await expect(preview).toHaveValue(/Do not push to upstream, merge, close issues/);
  await expect(preview).toHaveValue(/only if there is a substantive, in-scope repository change/);
  await expect(preview).toHaveValue(/Otherwise return a local report/);
  await expect(preview).not.toHaveValue(/Keep the work local/);
  const downloaded = await page.locator('#agent-link').getAttribute('href');
  expect(decodeURIComponent(downloaded.split(',')[1])).toBe(await preview.inputValue());
  await page.selectOption('#agent-task', 'choose');
  await expect(preview).toHaveValue(/Selection checkpoint/);
  await expect(preview).toHaveValue(/For literature or statement review/);
  await expect(preview).toHaveValue(/do not invent a command/);
  await expect(preview).toHaveValue(/needs public baseline/);
  await expect(preview).not.toHaveValue(/Historical reproduction baseline/);
  await expect(preview).toHaveValue(/not independent human review/);
  await page.selectOption('#agent-task', 'program');
  await expect(preview).toHaveValue(/Explore one Collatz-type question/);
  await expect(preview).toHaveValue(/does not need a fabricated executable baseline/);
  await expect(preview).toHaveValue(/Do not invent citations/);
  await expect(preview).not.toHaveValue(/Historical reproduction baseline/);
  await expect(preview).toHaveValue(/one DRAFT pull request/);
  await page.selectOption('#agent-submission', 'local');
  await expect(preview).toHaveValue(/Do not push, open a PR, comment, or close an issue/);
});

test('historical issue links are explicitly review examples', async ({page}) => {
  await page.goto('issues.html');
  await page.evaluate(() => showRecord({
    id:'#3', title:'Existing shrink-lap review', href:'https://github.com/bruscaj/open-collatz/issues/3', searchText:'Review the existing proof.'
  }));
  const body = page.locator('#record-body');
  await expect(body.getByText(/Not an available implementation assignment/)).toBeVisible();
  const link = body.getByRole('link',{name:'Prepare a historical review brief'});
  await expect(link).toHaveAttribute('href','contribute.html?task=3#agent-briefs');
  await link.click();
  await expect(page.locator('#agent-task')).toHaveValue('3');
  await expect(page.locator('#agent-submission')).toHaveValue('local');
  await expect(page.locator('#agent-preview')).toHaveValue(/do not create a duplicate implementation/);
});

test('agent brief remains copyable when clipboard access fails', async ({page}) => {
  await page.goto('contribute.html#agent-briefs');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', {
    configurable:true, value:{writeText:async () => {throw new Error('denied');}}
  }));
  await page.locator('#copy-brief').click();
  await expect(page.locator('#copy-status')).toContainText('Select and copy');
  await expect(page.locator('#agent-preview')).toBeFocused();
  expect(await page.locator('#agent-preview').evaluate(input => input.selectionEnd - input.selectionStart)).toBeGreaterThan(1000);
});

test('agent brief fallback file matches the default builder', async ({page, request}) => {
  await page.goto('contribute.html#agent-briefs');
  const file = await request.get('agent-brief.txt');
  expect(await file.text()).toBe(await page.locator('#agent-preview').inputValue());
  await page.selectOption('#agent-task', '3');
  const leanFile = await request.get('agent-brief-lean.txt');
  expect(await leanFile.text()).toBe(await page.locator('#agent-preview').inputValue());
});


test('task links select the brief without granting publication permission', async ({page}) => {
  await page.goto('contribute.html?task=17&submission=draft#agent-briefs');
  await expect(page.locator('#agent-task')).toHaveValue('17');
  await expect(page.locator('#agent-submission')).toHaveValue('local');
  await expect(page.locator('#agent-preview')).toHaveValue(/BOTH vector children/);
  await expect(page.locator('#agent-preview')).toHaveValue(/pull\/90/);
  await expect(page.locator('#agent-preview')).toHaveValue(/not an unclaimed implementation assignment/);
  await expect(page.locator('#agent-preview')).toHaveValue(/not evidence for a three-arm extension/);
  await page.goto('contribute.html?task=not-a-task#agent-briefs');
  await expect(page.locator('#agent-task')).toHaveValue('choose');
});


test('broader research and program proposals are discoverable', async ({page}) => {
  await page.setViewportSize({width: 320, height: 800});
  await page.goto('/research.html');
  await expect(page.getByRole('heading', {name: 'Does every orbit reach 1?'})).toBeVisible();
  await expect(page.getByRole('link', {name: 'Propose a research program'})).toHaveAttribute('href', /docs\/propose-program\.md$/);
  await expect(page.getByRole('link', {name: 'browse program proposals on GitHub'})).toHaveAttribute('href', /issues\?q=/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.goto('/contribute.html');
  await expect(page.getByRole('link', {name: 'other Collatz questions'})).toHaveAttribute('href', /docs\/research-directions\.md$/);
  await expect(page.getByRole('link', {name: 'propose a research program'})).toBeVisible();
  await page.getByRole('link', {name: 'Make a program brief for an agent'}).click();
  await expect(page.locator('#agent-task')).toBeVisible();
  await expect(page.locator('#agent-task')).toHaveValue('program');
  await expect(page.locator('#agent-preview')).toHaveValue(/Explore one Collatz-type question/);
  await page.goto('/issues.html');
  await expect(page.getByText('Anyone can submit an issue', {exact: false})).toBeVisible();
});

test('quickstart routes are distinct and the existing-agent route works by keyboard', async ({page}) => {
  await page.goto('contribute.html');
  const routes = page.locator('.quickstart-paths a');
  await expect(routes).toHaveCount(5);
  await expect(page.getByRole('link', {name:/I am an agent/})).toHaveAttribute('href', /quickstarts\/agent\.md$/);
  await expect(page.getByRole('link', {name:/OpenRouter quickstart/})).toHaveAttribute('href', /quickstarts\/openrouter\.md$/);
  await expect(page.getByRole('link', {name:/Ollama quickstart/})).toHaveAttribute('href', /quickstarts\/ollama\.md$/);
  await expect(page.getByRole('link', {name:/Work without an agent/})).toHaveAttribute('href', /docs\/start\.md$/);
  const existing = page.getByRole('link', {name:/I already have an agent/});
  await existing.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#agent-briefs')).toHaveAttribute('open', '');
  await expect(page.locator('#agent-briefs > summary')).toBeFocused();
  await existing.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#agent-briefs > summary')).toBeFocused();
  await expect(page.locator('#agent-budget')).toHaveValue('30');
  await expect(page.locator('#agent-submission')).toHaveValue('local');
  await expect(page.locator('#copy-brief')).toBeEnabled();
  await page.setViewportSize({width:390, height:844});
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test('quickstarts and the plain brief remain usable without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  const page = await context.newPage();
  await page.goto(new URL('contribute.html', baseURL).href);
  await expect(page.getByRole('link', {name:/OpenRouter quickstart/})).toBeVisible();
  await expect(page.getByRole('link', {name:/Ollama quickstart/})).toBeVisible();
  await page.locator('#agent-briefs > summary').click();
  await expect(page.getByRole('link', {name:'read the 30-minute task-discovery brief'})).toBeVisible();
  await expect(page.locator('#copy-brief')).toBeDisabled();
  await page.getByRole('link', {name:'read the 30-minute task-discovery brief'}).click();
  await expect(page.locator('body')).toContainText('Time budget: 30 minutes');
  await expect(page.locator('body')).toContainText('Keep the work local');
  await context.close();
});

test('contributors show GitHub accounts and fall back to the saved snapshot', async ({page}) => {
  await page.route('https://api.github.com/repos/bruscaj/open-collatz/contributors?per_page=100', route => route.fulfill({json:[{login:'example-user',type:'User'},{login:'automation',type:'Bot'},{login:'bad/name',type:'User'}]}));
  await page.goto('index.html');
  await expect(page.locator('#contributors-list a')).toHaveCount(1);
  await expect(page.locator('#contributors-list a')).toHaveText('@example-user');
  await expect(page.locator('#contributors-list a')).toHaveAttribute('href','https://github.com/example-user');
  await page.unrouteAll({behavior:'wait'});
  await page.route('https://api.github.com/repos/bruscaj/open-collatz/contributors?per_page=100', route => route.abort());
  await page.reload();
  await expect(page.locator('#contributors-status')).toContainText('Saved GitHub snapshot');
  await expect(page.locator('#contributors-list a').first()).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)).toBe(false);
});

test('contributors retain a GitHub link without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  const page = await context.newPage();
  await page.goto(new URL('index.html', baseURL).href);
  await expect(page.locator('#contributors-list a')).toHaveAttribute('href', 'https://github.com/bruscaj/open-collatz/graphs/contributors');
  await context.close();
});

test('no-JavaScript catalogue pages expose source links without inactive controls', async ({browser, baseURL, page}) => {
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:320,height:800}});
  try {
    const staticPage = await context.newPage();
    for (const file of ['index', 'issues', 'claims', 'pulls', 'releases']) {
      await staticPage.goto(new URL(file + '.html', baseURL).href);
      await expect(staticPage.locator('#board-controls')).toBeHidden();
      await expect(staticPage.locator('#board-status')).toBeHidden();
      await expect(staticPage.locator('.saved-filter')).toBeHidden();
      const fallback = staticPage.locator('noscript .board-empty');
      await expect(fallback).toBeVisible();
      await expect(fallback.locator('a[href="https://github.com/bruscaj/open-collatz/blob/main/claims.json"]')).toBeVisible();
    }
    await page.goto('claims.html');
    await expect(page.locator('#board-controls')).toBeVisible();
    await expect(page.locator('#board-query')).toBeEditable();
  } finally { await context.close(); }
});


test('newest valid public snapshot wins and the bundled copy remains a fallback', async ({page}) => {
  const makeSnapshot = (capturedAt, login) => ({capturedAt, revision:'a'.repeat(40),
    views:{issues:[], pulls:[], releases:[], claims:{claims:[]}}, comments:[], contributors:[{login,type:'User'}]});
  const remote = 'https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/site-data.json';
  let candidate = makeSnapshot('2026-11-30T10:00:00Z', 'fresh-user');
  await page.route(remote, route => route.fulfill({json:candidate}));
  await page.route('**/site-data.json', route => route.request().url() === remote ? route.fallback() : route.fulfill({json:makeSnapshot('2026-11-30T09:00:00Z', 'bundled-user')}));
  await page.route('https://api.github.com/**', route => route.abort());
  await page.goto('index.html');
  await expect(page.locator('#contributors-list')).toContainText('@fresh-user');
  candidate = makeSnapshot('2026-11-30T08:00:00Z', 'stale-user');
  await page.reload();
  await expect(page.locator('#contributors-list')).toContainText('@bundled-user');
  candidate = {capturedAt:'2026-11-30T11:00:00Z', revision:'a'.repeat(40), views:{}};
  await page.reload();
  await expect(page.locator('#contributors-list')).toContainText('@bundled-user');
});


test('long record details can be scrolled using the keyboard', async ({page}) => {
  await page.goto('issues.html');
  await page.locator('.board-row').first().getByRole('button').click();
  const details = page.locator('#record-body');
  await expect(details).toBeVisible();
  await details.evaluate(element => {
    const spacer = document.createElement('div');
    spacer.style.height = '2000px';
    element.append(spacer);
  });
  await details.focus();
  await expect(details).toBeFocused();
  await page.keyboard.press('PageDown');
  await expect.poll(() => details.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
});


test('a stalled remote snapshot does not block the bundled fallback', async ({page}) => {
  const remote = 'https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/site-data.json';
  await page.route('https://api.github.com/**', route => route.abort());
  await page.route(remote, async route => {
    await new Promise(resolve => setTimeout(resolve, 5000));
    await route.abort().catch(() => {});
  });
  await page.goto('issues.html', {waitUntil:'domcontentloaded'});
  await expect(page.locator('#board-status')).toContainText('Saved copy from', {timeout:3500});
  await expect(page.locator('.board-row').first()).toBeVisible();
});


test('rendered code blocks can be scrolled by keyboard', async ({page}) => {
  await page.goto('issues.html');
  await page.locator('.board-row').first().getByRole('button').click();
  await expect(page.locator('#record-body')).toBeVisible();
  const code = page.locator('#record-body').locator('pre');
  await page.evaluate(() => {
    const rendered = renderRecordText('```\n' + 'x'.repeat(1000) + '\n```');
    document.querySelector('#record-body').replaceChildren(rendered);
  });
  await code.focus();
  await expect(code).toBeFocused();
  await expect(code).toHaveAttribute('aria-label', 'Code block');
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => code.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
});

test('local page and paper links resolve to existing files and anchors', async ({page, baseURL}) => {
  await page.route('https://api.github.com/**', route => route.abort());
  await page.route('https://raw.githubusercontent.com/**', route => route.abort());
  const files = ['index', 'explore', 'library', 'literature', 'formal', 'basins', 'research', 'papers', 'forum', 'contribute', 'issues', 'claims', 'pulls', 'releases'];
  const anchors = new Map(), links = [];
  for (const file of files) {
    await page.goto(file + '.html', {waitUntil:'networkidle'});
    anchors.set('/' + file + '.html', new Set(await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id))));
    links.push(...await page.locator('a[href]').evaluateAll(nodes => nodes.map(node => node.href)));
  }
  anchors.set('/', anchors.get('/index.html'));
  const local = [...new Set(links)].map(link => new URL(link)).filter(url => url.origin === new URL(baseURL).origin);
  const paths = [...new Set(local.map(url => url.pathname))];
  expect(local.length).toBeGreaterThan(0);
  expect(paths.length).toBeGreaterThan(5);
  for (const path of paths) expect((await page.request.head(path)).ok(), path).toBeTruthy();
  for (const url of local) {
    if (url.hash && anchors.has(url.pathname)) {
      expect(anchors.get(url.pathname).has(decodeURIComponent(url.hash.slice(1))), url.href).toBeTruthy();
    }
  }
});

test('clicking the body of a manuscript card opens its paper', async ({page}) => {
  await page.goto('papers.html');
  const card = page.locator('.manuscript-card').first();
  await card.click({position:{x:8,y:8}});
  await expect(page.locator('#paper-reader')).toBeVisible();
  await expect(page.locator('#paper-stack canvas').first()).toBeVisible();
});

test('long forum posts can be scrolled by keyboard', async ({page}) => {
  const item = {number:1,title:'Example discussion',bodyText:'A line of discussion.\n'.repeat(150),
    author:{login:'contributor'},category:{name:'General'},comments:{totalCount:1,nodes:[{author:{login:'reviewer'},bodyText:'A line of reply.\n'.repeat(150),replies:{nodes:[]}}]}};
  await page.route('https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/forum.json', route => route.fulfill({json:[item]}));
  await page.goto('forum.html');
  await page.locator('#forum-threads summary').click();
  const bodies = page.locator('#forum-threads .forum-body');
  await expect(bodies).toHaveCount(2);
  for (const body of await bodies.all()) {
    await body.focus();
    await expect(body).toBeFocused();
    await page.keyboard.press('PageDown');
    await expect.poll(() => body.evaluate(element => element.scrollTop)).toBeGreaterThan(0);
  }
});

test('forum falls back to the legacy feed when the new feed is unavailable', async ({page}) => {
  const item = {number:42,title:'Legacy discussion',bodyText:'Previous feed',author:null,
    category:{name:'General'},comments:{totalCount:0,nodes:[]}};
  await page.route('https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/forum.json', route => route.fulfill({status:404}));
  await page.route('https://raw.githubusercontent.com/bruscaj/open-collatz/gh-pages/forum.json', route => route.fulfill({json:[item]}));
  await page.goto('forum.html');
  await expect(page.locator('#forum-threads summary')).toContainText('Legacy discussion');
});

test('manuscript table of contents opens the selected page', async ({page}) => {
  await page.goto('papers.html');
  await page.locator('.paper-open[href*="periodic-forcing-contributors"]').click();
  const entry = page.locator('.paper-sheet[data-page="1"] button.pdf-link').first();
  await expect(entry).toHaveAttribute('aria-label', 'Go to page 3');
  await entry.click();
  await expect(page.locator('#paper-page')).toHaveValue('3');
  await expect(page.locator('.paper-sheet[data-page="3"] canvas')).toBeVisible();
});

test('project overview contents opens the selected page', async ({page}) => {
  await page.goto('papers.html');
  await page.locator('.paper-open[href*="open-collatz-overview"]').click();
  const entry = page.locator('.paper-sheet[data-page="1"] button.pdf-link').first();
  await expect(entry).toHaveAttribute('aria-label', 'Go to page 2');
  await entry.click();
  await expect(page.locator('#paper-page')).toHaveValue('2');
  await expect(page.locator('.paper-sheet[data-page="2"] canvas')).toBeVisible();
});

test('continuous paper scrolling and zoom retain the current page', async ({page}) => {
  await page.setViewportSize({width:390,height:844});
  await page.goto('papers.html');
  await page.locator('.paper-open').first().click();
  const second = page.locator('.paper-sheet[data-page="2"]');
  await second.waitFor();
  await page.locator('#paper-surface').evaluate((surface, target) => {
    const sheet = surface.querySelector(`.paper-sheet[data-page="${target}"]`);
    surface.scrollTop += sheet.getBoundingClientRect().top - surface.getBoundingClientRect().top - 16;
  }, 2);
  await expect(page.locator('#paper-page')).toHaveValue('2');
  await expect(second.locator('canvas')).toBeVisible();
  await page.locator('#paper-zoom').selectOption('2');
  await expect(page.locator('#paper-page')).toHaveValue('2');
  await expect.poll(() => page.locator('#paper-surface').evaluate(element => element.scrollWidth > element.clientWidth)).toBe(true);
});

test('library and community pathways remain usable on mobile and without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false, viewport:{width:320,height:800}});
  try {
    const page = await context.newPage();
    await page.goto(new URL('index.html', baseURL).href);
    await page.getByRole('navigation', {name:'Main navigation'}).getByRole('link', {name:'Library',exact:true}).click();
    await expect(page.getByRole('heading',{name:'Mathematical library',exact:true})).toBeVisible();
    await expect(page.getByRole('link',{name:'Read REL-03 ↗'})).toHaveAttribute('href','claims.html?record=REL-03#workspace');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('navigation', {name:'Main navigation'}).getByRole('link', {name:'Community',exact:true}).click();
    await expect(page.getByRole('heading',{name:'Community and contributions'})).toBeVisible();
    await page.getByRole('navigation',{name:'Contribution routes'}).getByRole('link',{name:'Submit',exact:true}).click();
    await expect(page.locator('#submissions')).toBeVisible();
    await expect(page.locator('#submissions a').first()).toHaveAttribute('href', /issues\/new\?template=research-question\.yml$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally {
    await context.close();
  }
});

test('claim contribution links preserve the claim ID without granting publication', async ({page}) => {
  const revision = 'a'.repeat(40);
  await page.route('https://api.github.com/repos/bruscaj/open-collatz/commits/main', route => route.fulfill({json:{sha:revision}}));
  await page.route('https://raw.githubusercontent.com/bruscaj/open-collatz/' + revision + '/claims.json', route => route.fulfill({json:{claims:[{id:'REL-03',title:'Finite parity words',evidence_status:'partial',artifacts:[]}]}}));
  await page.goto('claims.html?record=REL-03#workspace');
  await expect(page.locator('#record[open]')).toBeVisible();
  await page.getByRole('link',{name:'Review this claim',exact:true}).click();
  await expect(page.locator('#claim-context-link')).toHaveText('REL-03');
  await expect(page.locator('#claim-context-link')).toHaveAttribute('href','claims.html?record=REL-03#workspace');
  await expect(page.locator('#claim-revision-link')).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/blob/' + revision + '/claims.json');
  await expect(page.locator('#review-draft')).toHaveValue(/Review target: REL-03/);
  await expect(page.locator('#review-draft')).toHaveValue(new RegExp(revision));
  await expect(page.locator('#review')).toBeVisible();
  await expect(page.locator('#agent-submission')).toHaveValue('local');
  await page.goto('contribute.html?claim=%3Cscript%3E#review');
  await expect(page.locator('#claim-context')).toBeHidden();
});

test('orbit explorer arithmetic is exact and bounded', () => {
  const result = compareOrbits('27');
  expect(result.ordinary.steps).toBe(111);
  expect(result.shortcut.steps).toBe(70);
  expect(result.ordinary.peak).toBe(9232n);
  expect(result.shortcut.peak).toBe(4616n);
  expect(result.ordinary.firstDescent).toBe(96);
  expect(result.shortcut.firstDescent).toBe(59);
  const example = compareOrbits('3');
  expect(example.ordinary.values).toEqual([3n,10n,5n,16n,8n,4n,2n,1n]);
  expect(example.shortcut.values).toEqual([3n,5n,8n,4n,2n,1n]);
  expect(compareOrbits('1').ordinary.steps).toBe(0);
  expect(compareOrbits('27', 5).ordinary.reachedOne).toBe(false);
  expect(compareOrbits('27', 5).shortcut.steps).toBe(5);
  for (const bad of ['0','-1','2.5','1e6','<script>','1234567890123456789']) {
    expect(() => compareOrbits(bad)).toThrow(RangeError);
  }
  const large = compareOrbits('999999999999999999', 20);
  expect(large.ordinary.values[1]).toBe(2999999999999999998n);
  const max = large.ordinary.peak > large.shortcut.peak ? large.ordinary.peak : large.shortcut.peak;
  expect(tracePoints(large.ordinary.values,20,max)).not.toMatch(/NaN|Infinity/);
});

test('orbit explorer works at small viewport with exact traces and invalid input', async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#orbit-explorer');
  await page.locator('#clock-comparison > summary').click();
  await expect(page.locator('#explore-ordinary-steps')).toHaveText('111');
  await expect(page.locator('#explore-shortcut-steps')).toHaveText('70');
  await page.locator('[data-explore-seed="3"]').click();
  await expect(page.locator('#explore-ordinary-descent')).toHaveText('6');
  await expect(page.locator('#explore-shortcut-descent')).toHaveText('4');
  await page.locator('#explore-traces summary').click();
  await expect(page.locator('#explore-ordinary-trace')).toHaveText('3 → 10 → 5 → 16 → 8 → 4 → 2 → 1');
  await page.locator('#explore-seed').fill('0');
  await page.locator('#explore-seed').press('Enter');
  await expect(page.locator('#explore-results')).toBeHidden();
  await expect(page.locator('#explore-seed')).toHaveAttribute('aria-invalid','true');
  await page.locator('#explore-seed').fill('1');
  await page.locator('#explore-compute').click();
  await expect(page.locator('#explore-ordinary-end')).toHaveText('Reached 1');
  await expect(page.locator('#explore-ordinary-steps')).toHaveText('0');
  await expect(page.locator('#explore-figure')).toHaveCount(0);
  await expect(page.locator('#explore-shortcut-descent')).toHaveText('Not applicable');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('claim context rejects invalid source revision and keeps review template usable', async ({page}) => {
  await page.goto('contribute.html?claim=REL-03&revision=bad%2Fpath#review');
  await expect(page.locator('#claim-context-link')).toHaveText('REL-03');
  await expect(page.locator('#claim-context-revision')).toBeHidden();
  await expect(page.locator('#claim-context-unpinned')).toBeVisible();
  await expect(page.locator('#review-draft')).toHaveValue(/Source revision: full commit SHA/);
  await expect(page.locator('#agent-submission')).toHaveValue('local');
});

test('orbit explorer rejects excess digits instead of silently shortening the seed', async ({page}) => {
  await page.goto('library.html#orbit-explorer');
  await page.locator('#clock-comparison > summary').click();
  const seed = page.locator('#explore-seed');
  await seed.fill('9999999999999999999');
  await expect(seed).toHaveValue('9999999999999999999');
  await expect(page.locator('#explore-results')).toBeHidden();
  await seed.press('Enter');
  await expect(page.locator('#explore-status')).toContainText('at most 18 digits');
  await expect(seed).toHaveAttribute('aria-invalid','true');
  await seed.fill('999999999999999999');
  await page.locator('#explore-compute').click();
  await expect(page.locator('#explore-status')).toContainText('Starting value 999999999999999999');
  await expect(page.locator('#explore-results')).toBeVisible();
});

test('claim contribution routes respect the selected claim and copy an unsubmitted review', async ({page}) => {
  const revision = 'b'.repeat(40);
  await page.goto('contribute.html?claim=REL-21&revision=' + revision + '#review');
  for (const id of ['formalize-claim-link','review-claim-link','synthesis-claim-link']) {
    await expect(page.locator('#' + id)).toHaveAttribute('href','claims.html?record=REL-21#workspace');
  }
  await expect(page.locator('#review-template')).toHaveAttribute('open','');
  await expect(page.locator('#review-draft')).toHaveValue(/Actual reviewed revision and file/);
  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {configurable:true,value:{writeText:async () => {throw new Error('denied');}}});
  });
  await page.locator('#copy-review').click();
  await expect(page.locator('#review-copy-status')).toContainText('manually');
  await expect(page.locator('#review-draft')).toBeFocused();
  await expect(page.locator('#agent-submission')).toHaveValue('local');
});

test('research page distinguishes scoped O3 prime answer from unresolved conjectures', async ({page}) => {
  await page.goto('research.html');
  const article = page.locator('article').filter({hasText:'How often must a potential fail to decrease?'});
  await expect(article).toContainText('machine-checked algorithmic answer');
  await expect(article).toContainText('not independent human expert acceptance');
  await expect(article.getByRole('link',{name:'Read the result and limits ↗'})).toHaveAttribute('href','claims.html?record=REL-EXT-O3PRIME#workspace');
  await expect(page.getByRole('heading',{name:'Does every orbit reach 1?'})).toBeVisible();
});

test('claim catalogue offers a precise source fallback without standalone statements', async ({page}) => {
  const revision = 'c'.repeat(40);
  await page.route('https://api.github.com/repos/bruscaj/open-collatz/commits/main', route => route.fulfill({json:{sha:revision}}));
  await page.route('https://raw.githubusercontent.com/bruscaj/open-collatz/' + revision + '/claims.json', route => route.fulfill({json:{claims:[{id:'REL-03',title:'Finite parity words',evidence_status:'partial',artifacts:[]}]}}));
  await page.goto('claims.html?record=REL-03#workspace');
  await expect(page.locator('#record-body')).toContainText('No standalone statement is supplied in this record.');
  await page.goto('claims.html?record=UNKNOWN#workspace');
  await expect(page.locator('#board-status')).toContainText('outside the current list');
  await expect(page.locator('#board-status a')).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/blob/main/claims.json');
});

test('finite parity reading connects a worked example to scoped formalization', async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#parity-words');
  const reading = page.locator('#parity-words');
  await expect(reading.getByRole('heading',{name:'One parity word describes infinitely many starts'})).toBeVisible();
  await page.locator('#parity-table summary').click();
  await expect(page.locator('#parity-table tbody tr')).toHaveCount(8);
  await expect(page.locator('#parity-table tbody tr').nth(5)).toContainText('110');
  await expect(page.locator('#parity-table tbody tr').nth(5)).toContainText('9q + 6');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await reading.getByRole('link',{name:'See a bounded formalization candidate ↗'}).click();
  await expect(page.locator('#claim-context-link')).toHaveText('REL-03');
  await expect(page.locator('#claim-revision-link')).toHaveText('06e8d93207411941a134d4dbc3608b48d49e7f8a');
  await expect(page.locator('#parity-formalization-example')).toHaveAttribute('open','');
  await expect(page.locator('#parity-formalization-example')).toContainText('not a reserved or confirmed-ready task');
  await expect(page.locator('#agent-submission')).toHaveValue('local');
});

test('common futures reading preserves phase clocks and whole-ray limits without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try {
    const page = await context.newPage();
    await page.goto(new URL('library.html',baseURL).href);
    await page.getByRole('link',{name:'Read the worked two-clock example ↗'}).click();
    await expect(page.getByRole('heading',{name:'Common futures and basin algebra',exact:true})).toBeVisible();
    await expect(page.locator('#two-clocks')).toContainText('after 28 ticks');
    await expect(page.locator('#two-clocks')).toContainText('after 7');
    await page.locator('#basin-traces summary').click();
    await expect(page.getByLabel('Partner normalized trajectory')).toHaveText('96 → 144 → 216 → 108 → 162 → 243 → 365 → 183');
    await expect(page.locator('#global-capture')).toContainText('not all of it');
    await expect(page.locator('#global-capture a[href*="pull/31"]')).toBeVisible();
    await expect(page.locator('#whole-ray a[href*="/blob/06e8d93207411941a134d4dbc3608b48d49e7f8a/"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await context.close(); }
});

test('independent formalized-result route is distinct and readable without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try {
    const page = await context.newPage();
    await page.goto(new URL('index.html',baseURL).href);
    await page.getByRole('link',{name:'Submit a formalized result ↗',exact:true}).click();
    const section = page.locator('#formal-submission');
    await expect(section.getByRole('heading',{name:'Submit a formalized result',exact:true})).toBeVisible();
    await expect(section.getByRole('link',{name:'Open the formalized-result form on GitHub ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml');
    await expect(section).toContainText('do not need to move your project');
    await expect(section).toContainText('optional and separate');
    await expect(section).toContainText('none guarantees acceptance');
    await expect(page.locator('#submissions a').first()).toHaveAttribute('href', /issues\/new\?template=research-question\.yml$/);
    await expect(page.locator('#formalize')).toContainText('Formalize existing mathematics');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await context.close(); }
});


test('formal mathematics routes expose reusable projects and original research without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try {
    const page = await context.newPage();
    await page.goto(new URL('index.html',baseURL).href);
    await page.getByRole('link',{name:'Formal mathematics',exact:true}).click();
    await expect(page.getByRole('heading',{name:'Formal mathematics',exact:true})).toBeVisible();
    await expect(page.locator('[data-formal-project]')).toHaveCount(13);
    await expect(page.locator('#formal-signed [data-formal-project]')).toHaveCount(4);
    await expect(page.locator('#formal-potentials [data-formal-project]')).toHaveCount(4);
    await expect(page.locator('#formal-pressure [data-formal-project]')).toHaveCount(5);
    await expect(page.locator('#formal-potentials').getByRole('link',{name:'Receipts',exact:true})).toHaveCount(4);
    await expect(page.locator('#formal-pressure').getByRole('link',{name:'Declarations',exact:true})).toHaveCount(5);
    await expect(page.locator('#formal-signed').getByRole('link',{name:'Legacy declaration inventory ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/blob/main/lean/inventory.json');
    await expect(page.locator('#formal-projects + p')).toContainText('not one importable Lean package');
    await expect(page.locator('#formal-evidence + p')).toContainText('A formal conjecture is not a proof');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link',{name:'Start a formal research contribution ↗'}).click();
    await expect(page.locator('#formal-research')).toContainText('Record unresolved obligations as open statements, not proofs');
    await expect(page.locator('#formalize')).toContainText('Formalize existing mathematics');
    await expect(page.locator('#formal-foundations')).toContainText('downstream mathematical use');
    await expect(page.locator('#formal-submission')).toContainText('do not need to move your project');
    await expect(page.locator('#formal-submission a').first()).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues/new?template=formal-result.yml');
    await expect(page.locator('#submissions a').first()).toHaveAttribute('href',/issues\/new\?template=research-question\.yml$/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.goto(new URL('research.html',baseURL).href);
    await page.getByRole('link',{name:'Density, rate and optimization Lean projects ↗'}).click();
    await expect(page.locator('#formal-potentials')).toBeVisible();
    expect(page.url()).toContain('formal.html#formal-potentials');
  } finally { await context.close(); }
});


test('formalization discovery preserves original credit and distinguishes references without JavaScript', async ({browser, baseURL}) => {
  const context = await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try {
    const page = await context.newPage();
    await page.goto(new URL('formal.html#formal-coverage',baseURL).href);
    const preview = page.locator('#formalization-preview');
    await expect(preview).toHaveAttribute('data-source-sha256','7f4540c12a890fb4b269eadc69dc622540b5eb41eb7a577c0f0839404fb9bf29');
    await expect(preview.locator('[data-formal-result]')).toHaveCount(2);
    await expect(preview.locator('[data-formal-link]')).toHaveCount(3);
    const parity = preview.locator('[data-formal-result="REL-03"]');
    await expect(parity).toContainText('By Open-Collatz contributors');
    await expect(parity).toContainText('Individual attribution unrecorded');
    await expect(parity).toContainText('Supporting correspondence');
    await expect(parity).toContainText('not established by this declaration');
    await expect(parity.getByRole('link',{name:'Pinned Lean source ↗'})).toHaveAttribute('href', /\/blob\/06e8d93207411941a134d4dbc3608b48d49e7f8a\/lean\/inverse\/Collatz\/Admissibility\.lean$/);
    const capture = preview.locator('[data-formal-result="REL-21"]');
    await expect(capture.locator('[data-formal-link]')).toHaveCount(2);
    await expect(capture).toContainText('The universal complement proposition is open');
    await expect(capture).toContainText('not a confirmed-ready formalization task');
    await expect(page.locator('#formalization-preview + p')).toContainText('not reserved or confirmed-ready tasks');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.getByRole('link',{name:'Link an existing formalization',exact:true}).click();
    const intake = page.locator('#formalization-link');
    await expect(intake.getByRole('heading',{name:'Link an existing formalization'})).toBeVisible();
    await expect(intake).toContainText('No new proof or fresh Lean run is required');
    await expect(intake.getByRole('link',{name:'Open the formalization-link form on GitHub ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues/new?template=formalization-link.yml');
    await expect(page.locator('#submissions').getByRole('link',{name:'Submit an independent written or computational result ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues/new?template=independent-result.yml');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  } finally { await context.close(); }
});


test('formalization discovery uses published static guides and the existing claim catalogue', async ({page}) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto('formal.html#formal-frontier');
  await expect(page.locator('#formal-frontier')).toHaveText('Search the research catalogue');
  await expect(page.getByRole('link',{name:'Search claims and declarations',exact:true})).toHaveAttribute('href','claims.html');
  await expect(page.getByRole('link',{name:'source-linked examples ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/blob/main/library/formalization-links.md');
  await expect(page.locator('a[href*="formalization-links.json"]')).toHaveCount(0);
  await expect(page.locator('#formalization-preview [data-formal-result]')).toHaveCount(2);
  await expect(page.locator('#formalization-preview [data-formal-link]')).toHaveCount(3);
  expect(requests.some(url => /formalization-discovery|site-data\.json/.test(url))).toBe(false);
});

test('library and community pathways: exploration is one peer entry and its links work without JavaScript', async ({browser,baseURL}) => {
  for (const width of [320,1280]) {
    const context=await browser.newContext({javaScriptEnabled:false,viewport:{width,height:800}});
    try {
      const page=await context.newPage();
      await page.goto(new URL('index.html',baseURL).href);
      const paths=page.locator('.home-pathways');
      await expect(paths.locator('h3')).toHaveText(['Library','Research','Community','Exploration']);
      await expect(page.locator('.masthead a[href*="orbit-explorer"]')).toHaveCount(0);
      await expect(paths.locator('a[href*="#orbit-explorer"],a[href*="#parity-lab"],a[href*="#trajectory-comparison"]')).toHaveCount(0);
      await paths.getByRole('link',{name:'Exploration',exact:true}).click();
      await expect(page.getByRole('heading',{name:'Exploration',exact:true})).toBeVisible();
      for(const [name,path,fragment] of [
        ['Investigate classical trajectories ↗','library.html','#orbit-explorer'],
        ['Investigate forced trajectories ↗','research.html','#trajectory-comparison'],
        ['Investigate parity families ↗','library.html','#parity-lab']
      ]) {
        await expect(page.getByRole('link',{name,exact:true})).toHaveAttribute('href',path+fragment);
        await page.getByRole('link',{name,exact:true}).click();
        await expect(page.locator(fragment)).toBeAttached();
        await page.goBack();
      }
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    } finally { await context.close(); }
  }
});

test('library and community pathways: current first contributions are distinct from worked examples', async ({browser,baseURL}) => {
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
  try {
    const page=await context.newPage();
    await page.goto(new URL('index.html',baseURL).href);
    await page.getByRole('link',{name:'Find a first contribution ↗',exact:true}).click();
    const first=page.locator('#first-contribution');
    await expect(first.getByRole('heading',{name:'Find a first contribution'})).toBeVisible();
    const starter=first.getByRole('link',{name:'Browse current starter issues on GitHub ↗'});
    await expect(starter).toBeVisible();
    const dest=new URL(await starter.getAttribute('href'));
    expect(dest.origin).toBe('https://github.com');
    expect(dest.pathname).toBe('/bruscaj/open-collatz/issues');
    expect(dest.searchParams.get('q')).toBe('is:issue is:open label:"good first issue"');
    await expect(first.getByRole('link',{name:'Ask for a smaller task or share feedback ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues/26');
    await expect(first.getByRole('link',{name:'Choose the relevant local checks ↗'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/blob/main/docs/reproduce.md#choose-the-smallest-useful-check-for-your-contribution');
    await expect(first).toContainText('not an assignment');
    await expect(page.getByRole('heading',{name:'Worked examples and existing review candidates'})).toBeVisible();
    await expect(page.getByRole('link',{name:'starter batch #30'})).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/pull/30');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    await first.getByRole('link',{name:'mathematical activities',exact:true}).click();
    await expect(page.locator('#activities')).toBeVisible();
  } finally { await context.close(); }
});
