import {test,expect} from "@playwright/test";
import {createRequire} from "node:module";
import {readFileSync} from "node:fs";
import {renderTopic} from "../tools/update-stopping-reading.mjs";
const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
const revision="817b2d13a170527ebb2b451e9994eb6e2522457b",blob="7f0038c3ad82d6c1ee0653cc0d0724c92e869498";
test("library and community pathways: source-pinned topic renderer",()=>{
 const sample="# Topic\n\n## Evidence\n\n| Result | Scope |\n| --- | --- |\n| One | Finite |\n\n[relative](../literature/results.md#descent-density-and-orbit-minima)\n\n[safe](https://doi.org/10.1016/0001-8708(77)90087-1)\n\n<script>alert(1)</script>\n\n[bad](javascript:alert(1))\n\n![image](https://example.org/a.png)";
 const out=renderTopic(sample,revision,blob,markdownit);
 expect(out.targets).toEqual(["library/literature/results.md"]);
 expect(out.html).toContain(revision+"/library/literature/results.md#descent-density-and-orbit-minima");
 expect(out.html).toContain("https://doi.org/10.1016/0001-8708(77)90087-1");
 expect(out.html).toContain('scope="col"');
 expect(out.html).not.toMatch(/<script|<img|href="javascript:/i);
 for(const bad of ["[bad](../../../../escape.md)","[bad](//example.com/)","[bad](https://user:pass@example.com/)"])expect(()=>renderTopic("# Topic\n\n## Evidence\n\n"+bad,revision,blob,markdownit)).toThrow();
 expect(()=>renderTopic(sample,"main",blob,markdownit)).toThrow();
 const html=readFileSync(new URL("../stopping-descent.html",import.meta.url),"utf8");
 expect(html).toContain('data-source-revision="'+revision+'"');
 expect(html).toContain('data-source-blob="'+blob+'"');
 expect(html).not.toMatch(/<script\b/);
});
for(const width of [320,1280]){
 test("library and community pathways: stopping-time reading without JavaScript at "+width,async({browser,baseURL})=>{
  const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width,height:850}});
  try{
   const page=await ctx.newPage();await page.goto(new URL("library.html",baseURL).href);
   await page.getByRole("link",{name:"Read stopping times and descent ↗",exact:true}).click();
   await expect(page.getByRole("heading",{name:"Stopping times, descent and orbit minima",exact:true})).toBeVisible();
   await expect(page.locator("#main")).toHaveAttribute("data-source-revision",revision);
   await expect(page.getByRole("table")).toHaveCount(3);
   await expect(page.getByRole("table").first()).toContainText("Coefficient stopping time");
   await expect(page.getByRole("table").first()).toContainText("Total stopping time");
   await expect(page.getByRole("link",{name:"Tao, Theorem 1.3 (2022)",exact:true})).toHaveAttribute("href","https://doi.org/10.1017/fmp.2022.8");
   const jump=page.getByRole("navigation",{name:"Reading guide sections"}).getByRole("link",{name:"What remains open and where to investigate",exact:true});
   await jump.focus();await page.keyboard.press("Enter");
   await expect(page).toHaveURL(/#what-remains-open-and-where-to-investigate$/);
   await expect(page.locator("#what-remains-open-and-where-to-investigate")).toBeVisible();
   await expect(page.getByRole("link",{name:"local draft and exact checker"})).toHaveAttribute("href",new RegExp(revision+"/certificates/research_migration/classical_first_descent/README\\.md$"));
   const region=page.getByRole("region",{name:"What remains open and where to investigate table, scroll if needed"});
   await region.focus();await expect(region).toBeFocused();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   const anchors=await page.locator('nav[aria-label="Reading guide sections"] a').evaluateAll(links=>links.every(a=>document.getElementById(a.hash.slice(1))));
   expect(anchors).toBe(true);
   await page.getByRole("navigation",{name:"Related research and reading"}).getByRole("link",{name:"Open questions",exact:true}).click();
   await expect(page.locator("#open-questions")).toBeVisible();
   await page.getByRole("link",{name:"Compare descent and density results ↗",exact:true}).click();
   await expect(page).toHaveURL(/stopping-descent\.html#density-and-orbit-minima$/);
  }finally{await ctx.close()}
 });
}
