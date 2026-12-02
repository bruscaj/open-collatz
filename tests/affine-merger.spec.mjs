import {test,expect} from '@playwright/test';
import {affineMerger} from '../affine-merger.mjs';
import {schedules,residueFamily} from '../parity-family.mjs';

function trace(n,w,p,k){
  const values=[n];let bits="";
  for(let j=0;j<k;j++){
    const odd=n%2n!==0n;bits+=odd?"1":"0";
    n=(odd?(3n*n+1n)/2n:n/2n)+w[p];p=(p+1)%w.length;values.push(n);
  }
  return {values,bits,p};
}

test('affine merger: exact positive rays and smaller original launch',()=>{
  const m=affineMerger("01",0,"1",0);
  expect(m.kind).toBe("merger");
  expect([m.startA.slope,m.startA.offset,m.startB.slope,m.startB.offset]).toEqual([4n,2n,2n,1n]);
  expect([m.end.slope,m.end.offset]).toEqual([3n,2n]);
  expect(m.rank).toEqual({lo:0n,hi:null});
  expect(affineMerger("1",0,"01",0).rank).toBeNull();
  expect(affineMerger("1",0,"10",0).kind).toBe("disjoint");
  expect(affineMerger("01",0,"1",0,schedules.example).kind).toBe("phase-mismatch");
});

test('affine merger: independent direct replay and completeness on small parameters',()=>{
  for(const w of Object.values(schedules))for(let p=0;p<w.length;p++)for(let s=0;s<w.length;s++){
    const families=phase=>Array.from({length:7},(_,i)=>{
      const k=Math.floor(Math.log2(i+1));
      return residueFamily(k,BigInt(i+1-2**k),w,phase);
    });
    for(const a of families(p))for(const b of families(s)){
      const m=affineMerger(a.bits,p,b.bits,s,w);
      if(m.kind==="merger"){
        for(const t of [0n,1n,10n,10n**18n]){
          const x=trace(m.startA.slope*t+m.startA.offset,w,p,a.bits.length);
          const y=trace(m.startB.slope*t+m.startB.offset,w,s,b.bits.length);
          expect(x.bits).toBe(a.bits);expect(y.bits).toBe(b.bits);
          expect(x.p).toBe(y.p);expect(x.values.at(-1)).toBe(y.values.at(-1));
          expect(x.values.every(n=>n>0n)&&y.values.every(n=>n>0n)).toBe(true);
          expect(Boolean(m.rank&&t>=m.rank.lo&&(m.rank.hi===null||t<=m.rank.hi))).toBe(y.values[0]<x.values[0]);
        }
        expect([...m.traceA,...m.traceB].some(z=>z.offset-z.slope<=0n)).toBe(true);
      }
      for(let qa=0n;qa<=3n;qa++)for(let qb=0n;qb<=3n;qb++){
        const x=trace(a.modulus*qa+a.residue,w,p,a.bits.length);
        const y=trace(b.modulus*qb+b.residue,w,s,b.bits.length);
        if(x.p!==y.p||x.values.at(-1)!==y.values.at(-1)||![...x.values,...y.values].every(n=>n>0n))continue;
        expect(m.kind).toBe("merger");
        const da=qa-m.parameters.a.offset,db=qb-m.parameters.b.offset;
        expect(da>=0n&&da%m.parameters.a.slope===0n&&db===da/m.parameters.a.slope*m.parameters.b.slope).toBe(true);
      }
    }
  }
});

test('affine merger: inspect complete rays and different clocks in the parity lab',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#affine-merger-tool');
  await expect(page.locator('#merger-start-a')).toHaveText('24t + 13 · phase 0');
  await expect(page.locator('#merger-start-b')).toHaveText('16t + 9 · phase 2');
  await expect(page.locator('#merger-end')).toHaveText('27t + 15 · phase 0 · clocks 3 / 4');
  await expect(page.locator('#merger-rank')).toHaveText('Every t ≥ 0');
  await expect(page.locator('#merger-traces tr')).toHaveCount(9);
  await page.locator('#merger-phase').selectOption('0');
  await expect(page.locator('#merger-result')).toBeHidden();
  await page.locator('#merger-compute').click();
  await expect(page.locator('#merger-status')).toContainText('different phases');
  await page.locator('#parity-model').selectOption('classical');
  await page.locator('#parity-prefix').fill('01');
  await page.locator('#parity-resolve').click();
  await page.locator('#merger-prefix').fill('1');
  await page.locator('#merger-compute').click();
  await expect(page.locator('#merger-start-a')).toHaveText('4t + 2 · phase 0');
  await expect(page.locator('#merger-end')).toHaveText('3t + 2 · phase 0 · clocks 2 / 1');
  await page.locator('#merger-prefix').fill('2');
  await page.locator('#merger-compute').click();
  await expect(page.locator('#merger-prefix')).toHaveAttribute('aria-invalid','true');
  await expect(page.locator('#merger-result')).toBeHidden();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
