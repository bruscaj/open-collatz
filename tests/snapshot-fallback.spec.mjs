import {test, expect} from '@playwright/test';

const remote = 'https://raw.githubusercontent.com/bruscaj/open-collatz/site-data/site-data.json';
const bundled = 'http://127.0.0.1:8765/site-data.json';
const earlier = '2026-12-05T12:00:00Z', later = '2026-12-06T12:00:00Z';
const issue = {number:42,title:'Bundled assigned issue',labels:[],
  assignees:[{login:'reviewer'}],updated_at:earlier};
const pull = {number:43,title:'Fresh draft pull',state:'open',draft:true,updated_at:later};
const snapshot = (capturedAt, overrides) => ({
  capturedAt,revision:'a'.repeat(40),
  views:{issues:[],pulls:[],releases:[],claims:{claims:[]},...overrides},
  comments:[],contributors:[],
});

async function fixtures(page, newer, older) {
  await page.route('https://api.github.com/**', route => route.abort());
  await page.route(remote, route => route.fulfill({json:snapshot(later,newer)}));
  await page.route(bundled, route => route.fulfill({json:snapshot(earlier,older)}));
}

for (const [view, newer, older, title] of [
  ['issues',{issues:[null]},{issues:[issue]},issue.title],
  ['pulls',{pulls:[null]},{pulls:[{...pull,title:'Bundled pull'}]},'Bundled pull'],
  ['claims',{claims:{claims:[null]}},{claims:{claims:[{id:'REL-TEST',title:'Bundled claim'}]}},'Bundled claim'],
  ['releases',{releases:[null]},{releases:[{tag_name:'v1',name:'Bundled release'}]},'Bundled release'],
]) {
  test('GitHub failure cases: unreadable newer '+view+' view uses older saved copy', async ({page}) => {
    await fixtures(page,newer,older);
    await page.goto(view+'.html');
    await expect(page.locator('#board-results .row-title')).toHaveText(title);
    await expect(page.locator('#board-status')).toContainText('Saved copy from');
  });
}

test('GitHub failure cases: shared snapshot cache retains fresh unaffected views', async ({page}) => {
  await fixtures(page,{issues:[null],pulls:[pull]},{issues:[issue]});
  await page.goto('index.html');
  await expect(page.locator('#activity-feed')).toContainText(issue.title);
  await expect(page.locator('#activity-feed')).toContainText(pull.title);
  await expect(page.locator('#board-status')).toContainText('Saved copy from');
});

test('GitHub failure cases: valid empty newer view remains authoritative', async ({page}) => {
  await fixtures(page,{issues:[]},{issues:[issue]});
  await page.goto('issues.html');
  await expect(page.locator('#board-status')).toContainText('0 of 0 matches');
  await expect(page.locator('#board-results .row-title')).toHaveCount(0);
});

test('GitHub failure cases: no usable snapshot keeps source and retry accessible', async ({page}) => {
  await fixtures(page,{issues:[null]},{issues:[null]});
  await page.goto('issues.html');
  await expect(page.locator('#board-status')).toContainText('Couldn’t load this view');
  await expect(page.getByRole('button',{name:'Try again'})).toBeVisible();
  await expect(page.locator('#board-source')).toHaveAttribute('href','https://github.com/bruscaj/open-collatz/issues');
});
