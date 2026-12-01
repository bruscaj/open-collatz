import {test,expect} from '@playwright/test';
import {prefixFamily,residueFamily,schedules,affine} from '../parity-family.mjs';

function independentTrace(n,word,p,k){
  const values=[n];let bits="";
  for(let j=0;j<k;j++){
    const odd=n%2n!==0n;bits+=odd?'1':'0';
    n=(odd?(3n*n+1n)/2n:n/2n)+word[(p+j)%word.length];values.push(n);
  }
  return {values,bits};
}

test('finite parity reading: all small signed cylinders match independent trajectories and form a bijection',()=>{
  for(const word of Object.values(schedules))for(let p=0;p<word.length;p++)for(let k=0;k<=7;k++){
    const modulus=1n<<BigInt(k),seen=new Set();
    for(let r=0n;r<modulus;r++){
      const independent=independentTrace(r,word,p,k);
      const family=prefixFamily(independent.bits,word,p);
      expect(family.residue).toBe(r);
      expect(residueFamily(k,r,word,p)).toEqual(family);
      seen.add(family.bits);
      for(const q of [-3n,0n,5n]){
        const actual=independentTrace(modulus*q+r,word,p,k);
        expect(actual.bits).toBe(family.bits);
        expect(family.states.map(s=>s.A*q+s.B)).toEqual(actual.values);
      }
      if(k<7){
        const even=prefixFamily(family.bits+'0',word,p),odd=prefixFamily(family.bits+'1',word,p);
        expect([even.residue,odd.residue].sort((a,b)=>a<b?-1:a>b?1:0)).toEqual([r,r+modulus]);
      }
    }
    expect(seen.size).toBe(Number(modulus));
  }
});

test('finite parity reading: exact known example and validation',()=>{
  const c=prefixFamily('110',schedules.example,0);
  expect(c.residue).toBe(5n);expect(c.a).toBe(9n);expect(c.b).toBe(6n);
  expect(c.states.map(s=>affine(s.A,s.B))).toEqual(['8q + 5','12q + 9','18q + 14','9q + 6']);
  expect(c.deltaA).toBe(1n);expect(c.deltaB).toBe(1n);
  const even=prefixFamily('1100',schedules.example,0),odd=prefixFamily('1101',schedules.example,0);
  expect([affine(even.modulus,even.residue),affine(even.a,even.b)]).toEqual(['16q + 5','9q + 4']);
  expect([affine(odd.modulus,odd.residue),affine(odd.a,odd.b)]).toEqual(['16q + 13','27q + 24']);
  expect(prefixFamily('1'.repeat(24)).a).toBe(3n**24n);
  for(const bad of ['2','101x','1'.repeat(25)])expect(()=>prefixFamily(bad)).toThrow(RangeError);
  expect(()=>residueFamily(3,8n)).toThrow(RangeError);
  expect(()=>prefixFamily('0',schedules.example,3)).toThrow(RangeError);
});

test('finite parity reading: refine and reverse a family at narrow viewport',async({page})=>{
  await page.setViewportSize({width:320,height:800});
  await page.goto('library.html#parity-lab');
  await expect(page.locator('#parity-result-class')).toHaveText('n = 8q + 5');
  await expect(page.locator('#parity-result-image')).toHaveText('n′ = 9q + 6');
  await expect(page.locator('#parity-result-delta')).toHaveText('q + 1');
  await expect(page.locator('#parity-state-rows tr')).toHaveCount(4);
  await page.locator('#parity-append-0').click();
  await expect(page.locator('#parity-result-word')).toHaveText('1100');
  await expect(page.locator('#parity-result-class')).toHaveText('n = 16q + 5');
  await page.locator('#parity-back').click();
  await expect(page.locator('#parity-result-word')).toHaveText('110');
  await page.locator('#parity-mode').selectOption('residue');
  await page.locator('#parity-residue').fill('13');
  await page.locator('#parity-depth').fill('4');
  await page.locator('#parity-resolve').click();
  await expect(page.locator('#parity-result-word')).toHaveText('1101');
  await page.locator('#parity-residue').fill('16');
  await expect(page.locator('#parity-lab-results')).toBeHidden();
  await page.locator('#parity-resolve').click();
  await expect(page.locator('#parity-lab-status')).toContainText('Residue must satisfy');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
