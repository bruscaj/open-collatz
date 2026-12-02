import {test,expect} from '@playwright/test';
import {compareSeeds,sharedTail,pairCSV,localMerger} from '../orbit-intersections.mjs';

test('orbit explorer: intersections use exact bounded clocks and distinguish terminal meetings',()=>{
  const c=compareSeeds('27,97,31,41');
  expect(c.pairs).toHaveLength(6);
  expect(c.pairs[0].meeting).toEqual({i:6,j:13,value:94n,sharedSteps:105});
  expect(c.pairs[1].meeting).toEqual({i:5,j:0,value:31n,sharedSteps:106});
  expect(compareSeeds('1 2').pairs[0].meeting).toEqual({i:0,j:1,value:1n,sharedSteps:0});
  expect(compareSeeds('3 7',false,1).pairs[0].meeting).toBeNull();
  expect(sharedTail([8n,4n,2n,1n],[4n,2n,1n])).toEqual({i:1,j:0,value:4n,sharedSteps:2});
  for(const bad of ['1','1 01','0 2','-1 2','1 1234567890123456789','1 2 3 4 5 6 7 8 9']) expect(()=>compareSeeds(bad)).toThrow(RangeError);
  const csv=pairCSV(c.traces[0],c.traces[1],c.pairs[0].meeting,false,1000);
  expect(csv).toContain('map,maximum_ticks,seed_a,seed_b,clock_origin');
  expect(csv).toContain('0,6,94,13,94,ordinary,1000,27,97,meeting');
  const local=localMerger(c.traces[0],c.traces[1],c.pairs[0].meeting);
  expect(local.shared.map(n=>n.value)).toEqual([94n,47n,142n,71n]);
  expect(local.a.at(-1).value).toBe(31n);
  expect(local.b.at(-1).value).toBe(188n);
  expect(pairCSV(c.traces[0],c.traces[1],c.pairs[0].meeting)).toContain('-13,,,0,97');
});

test('orbit explorer: mobile multi-seed task and exact shared-tail inspection',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#orbit-explorer');
  await expect(page.locator('#intersect-summary')).toContainText('Shared value 94 at launch ticks 6 and 13');
  await expect(page.locator('#intersect-pairs tr')).toHaveCount(6);
  await expect(page.locator('#intersect-graph [data-relative="0"] text')).toHaveText('94');
  await expect(page.locator('#intersect-graph [data-relative="1"] text')).toHaveText('47');
  await page.locator('#intersect-clock').focus();
  await page.locator('#intersect-clock').press('ArrowRight');
  await expect(page.locator('#intersect-state')).toContainText('A: tick 7, height 47');
  await expect(page.locator('#intersect-state')).toContainText('B: tick 14, height 47');
  await page.getByRole('button',{name:'Inspect seeds 27 and 31'}).click();
  await expect(page.locator('#intersect-summary')).toContainText('Shared value 31 at launch ticks 5 and 0');
  await page.locator('[data-seed-set="1, 2, 3"]').click();
  await expect(page.locator('#intersect-summary')).toContainText('Only the terminal value 1');
  await page.locator('#intersect-seeds').fill('1, 01');
  await expect(page.locator('#intersect-results')).toBeHidden();
  await page.locator('#intersect-compute').click();
  await expect(page.locator('#intersect-status')).toContainText('must be distinct');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
