import {test,expect} from '@playwright/test';
import {buildAtlas,finiteDescent} from '../parity-atlas.mjs';
import {schedules,prefixFamily} from '../parity-family.mjs';

const contains=(d,q)=>d.intervals.some(({lo,hi})=>q>=lo&&(hi===null||q<=hi));
function direct(n,w,p,k){
  let x=n;
  for(let j=0;j<k;j++){
    x=(x%2n===0n?x/2n:(3n*x+1n)/2n)+w[(p+j)%w.length];
    if(x<n)return true;
  }
  return false;
}
test('finite parity reading: exact descent sets agree with direct signed iteration',()=>{
  for(const w of Object.values(schedules))for(let p=0;p<w.length;p++)for(let k=1;k<=7;k++){
    const atlas=buildAtlas(k,w,p);
    expect(atlas).toHaveLength(2**k);
    for(const {family:f,descent:d} of atlas){
      const probes=new Set([d.qMin,d.qMin+1n,10n,100n,10000n]);
      for(const {lo,hi} of d.intervals)for(const edge of [lo,hi])if(edge!==null){
        for(const q of [edge-1n,edge,edge+1n])if(q>=d.qMin)probes.add(q);
      }
      for(const q of probes)expect(contains(d,q)).toBe(direct(f.modulus*q+f.residue,w,p,k));
    }
  }
});
test('finite parity reading: slope and actual finite descent are different quantities',()=>{
  const atlas=buildAtlas(2,schedules.classical);
  expect(atlas.map(x=>x.descent.kind)).toEqual(['all','some','all','none']);
  expect(atlas[0].descent.qMin).toBe(1n);
  expect(atlas[1].descent.intervals).toEqual([{lo:1n,hi:null}]); // seed 1 never strictly descends
  const c=finiteDescent(prefixFamily('',schedules.classical));
  expect(c.kind).toBe('none');
  expect(()=>buildAtlas(9)).toThrow(RangeError);
});
test('finite parity reading: atlas reorders and selects exact families',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#parity-lab');
  await expect(page.locator('#atlas-grid button')).toHaveCount(32);
  await page.locator('#atlas-depth').selectOption('3');
  await expect(page.locator('#atlas-grid button')).toHaveCount(8);
  await page.locator('#atlas-order').selectOption('word');
  await expect(page.locator('#atlas-grid button').first()).toHaveAttribute('data-word','000');
  await page.locator('#atlas-grid [data-word="110"]').click();
  await expect(page.locator('#parity-result-class')).toHaveText('n = 8q + 5');
  await expect(page.locator('#atlas-grid [data-word="110"]')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#atlas-grid [data-word="111"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#parity-result-word')).toHaveText('111');
  await page.locator('#atlas-metric').selectOption('slope');
  await expect(page.locator('#atlas-counts')).toContainText('Slope');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
