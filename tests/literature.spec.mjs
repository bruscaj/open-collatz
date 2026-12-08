import {test,expect} from "@playwright/test";
import {parseBibliography,renderInline,renderLiterature} from "../tools/update-literature.mjs";
import {readFileSync} from "node:fs";
test("literature generator preserves DOI links and rejects unsafe input",()=>{
 const md="## Sample\n| **one** — A. Author <tag> | [Source](https://doi.org/10.1016/0001-8708(77)90087-1) · preprint | Scope <script> |";
 expect(parseBibliography(md)[0].refs[0].id).toBe("one");
 expect(renderInline(parseBibliography(md)[0].refs[0].source)).toContain('href="https://doi.org/10.1016/0001-8708(77)90087-1"');
 const out=renderLiterature(md,"a".repeat(40));expect(out).toContain("&lt;script&gt;");expect(out).not.toContain("Scope <script>");
 expect(()=>renderInline("[bad](javascript:alert(1))")).toThrow();
 expect(()=>renderInline("[bad](https://user:pass@example.com/)")).toThrow();
 const pinned="a".repeat(40),cross="[card](other-systems.md#residue-graphs)";
 expect(renderInline(cross,pinned)).toContain('href="https://github.com/bruscaj/open-collatz/blob/'+pinned+'/library/literature/other-systems.md#residue-graphs"');
 for(const bad of ["../other-systems.md","unknown.md","other-systems.md?x=1","//example.com/","other-systems.md#%2f"])expect(()=>renderInline("[bad]("+bad+")",pinned)).toThrow();
 expect(()=>renderInline(cross)).toThrow();expect(()=>renderInline(cross,"main")).toThrow();
 const linked=renderLiterature(md.replace("Scope <script>","Scope "+cross),pinned);
 expect(linked).toContain(pinned+"/library/literature/other-systems.md#residue-graphs");
 expect(()=>parseBibliography(md+"\n"+md.split("\n")[1])).toThrow();
 expect(()=>renderLiterature(md,"main")).toThrow();
});
test("library and community pathways: independent literature works without JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
 try{const page=await context.newPage();
 await page.goto(new URL("index.html",baseURL).href);
 await page.getByRole("link",{name:"Independent literature and reading guides ↗",exact:true}).click();
 await expect(page.getByRole("heading",{name:"Independent literature",exact:true})).toBeVisible();
 await expect(page.locator("[data-reference]")).toHaveCount(76);
 await expect(page.locator(".lit-topic")).toHaveCount(14);
 await expect(page.locator("#literature-controls")).toBeHidden();
 await expect(page.locator("#ref-everett1977 a").first()).toHaveAttribute("href","https://doi.org/10.1016/0001-8708(77)90087-1");
 await expect(page.locator("#ref-laarhoven-deweger2013 .lit-scope a")).toHaveAttribute("href","https://github.com/bruscaj/open-collatz/blob/eff4ba249f793d2798b4f9395beb2c6b42ae7486/library/literature/other-systems.md#residue-graphs--thijs-laarhoven-and-benne-de-weger");
 await expect(page.locator("#ref-fourier-wren-linear2026")).toContainText("conditional");
 await expect(page.getByRole("link",{name:"Open stopping-time distributions activity ↗"})).toHaveAttribute("href",/stopping-time-lab\.md$/);
 await expect(page.locator("#main")).toHaveAttribute("data-literature-revision","eff4ba249f793d2798b4f9395beb2c6b42ae7486");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Community",exact:true}).click();
 await page.getByRole("link",{name:"Choose a mathematical activity ↗",exact:true}).click();
 await expect(page.locator("#activities")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }finally{await context.close()}
});
test("library and community pathways: literature filters and deep links work locally by keyboard",async({page})=>{
 await page.route("https://api.github.com/**",r=>r.abort());await page.route("https://raw.githubusercontent.com/**",r=>r.abort());
 await page.setViewportSize({width:390,height:844});await page.goto("literature.html#references");
 await expect(page.locator("#literature-status")).toHaveText("76 references across 14 topical groups.");
 const input=page.getByRole("searchbox",{name:"Search references"});
 await input.fill("Nashida");await expect(page.locator(".lit-ref:visible").first()).toBeVisible();expect(await page.locator(".lit-ref:visible").count()).toBeLessThan(76);
 await input.fill("no_such_reference_qxrz");await expect(page.locator("#literature-empty")).toBeVisible();await expect(page.locator(".lit-ref:visible")).toHaveCount(0);
 await page.getByRole("button",{name:"Clear filters"}).focus();await page.keyboard.press("Enter");await expect(input).toBeFocused();await expect(page.locator(".lit-ref:visible")).toHaveCount(76);
 await expect(page.getByRole("combobox",{name:"Topic",exact:true})).toBeVisible();
 await page.getByLabel("Topic",{exact:true}).selectOption("topic-1");await expect(page.locator(".lit-ref:visible")).toHaveCount(7);
 await page.evaluate(()=>location.hash="ref-everett1977");await expect(page.locator("#ref-everett1977")).toBeVisible();await expect(page.getByLabel("Topic",{exact:true})).toHaveValue("");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("literature source snapshot has unique IDs and evidence boundaries",()=>{
 const html=readFileSync(new URL("../literature.html",import.meta.url),"utf8");
 const ids=[...html.matchAll(/data-reference="([^"]+)"/g)].map(m=>m[1]);expect(ids).toHaveLength(76);expect(new Set(ids).size).toBe(76);
 expect(html).toContain("Current source bibliography");expect(html).toContain("not a catalogue of verified theorems");
});

test("library and community pathways: optional mathematical play and discussion without JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
 try{
  const page=await context.newPage();await page.goto(new URL("index.html",baseURL).href);
  await page.getByRole("link",{name:"Try a mathematical question ↗",exact:true}).click();
  await expect(page.getByRole("heading",{name:"Play with a mathematical question"})).toBeVisible();
  for(const [id,answer,link,target] of [
   ["play-meeting","They first share 10","Compare the two paths ↗","library.html#orbit-explorer"],
   ["play-backwards","10 has predecessors 20 and 3","Explore inverse growth and modular structure ↗","literature.html#activities"],
   ["play-parity","9k + 4","Investigate another parity pattern ↗","library.html#parity-lab"]
  ]){
   const card=page.locator("#"+id),detail=card.locator("details");
   await expect(detail).not.toHaveAttribute("open","");
   await card.getByText("Show one worked example",{exact:true}).focus();await page.keyboard.press("Enter");
   await expect(detail).toHaveAttribute("open","");
   await expect(detail.locator("p")).toContainText(answer);
   await expect(card.getByRole("link",{name:link,exact:true})).toHaveAttribute("href",target);
  }
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.getByRole("link",{name:"find ways to explore together ↗",exact:true}).click();
  await expect(page.locator("#explore-together")).toBeVisible();
  await expect(page.locator("#informal-discussion")).toContainText("A useful conversation need not become a task or pull request");
  await expect(page.locator("#formal-research")).toBeVisible();
  await expect(page.locator("#formal-submission")).toBeVisible();
  await page.locator("#informal-discussion").getByRole("link",{name:"Read and join the forum ↗"}).click();
  await expect(page.getByRole("heading",{name:"Community forum"})).toBeVisible();
  await expect(page.getByRole("link",{name:"Start a discussion ↗"})).toHaveAttribute("href","https://github.com/bruscaj/open-collatz/discussions/new/choose");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }finally{await context.close()}
});
