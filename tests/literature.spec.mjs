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
 expect(()=>parseBibliography(md+"\n"+md.split("\n")[1])).toThrow();
 expect(()=>renderLiterature(md,"main")).toThrow();
});
test("library and community pathways: independent literature works without JavaScript",async({browser,baseURL})=>{
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:800}});
 try{const page=await context.newPage();
 await page.goto(new URL("index.html",baseURL).href);
 await page.getByRole("link",{name:"Independent literature and reading guides ↗",exact:true}).click();
 await expect(page.getByRole("heading",{name:"Independent literature",exact:true})).toBeVisible();
 await expect(page.locator("[data-reference]")).toHaveCount(70);
 await expect(page.locator(".lit-topic")).toHaveCount(12);
 await expect(page.locator("#literature-controls")).toBeHidden();
 await expect(page.locator("#ref-everett1977 a").first()).toHaveAttribute("href","https://doi.org/10.1016/0001-8708(77)90087-1");
 await expect(page.getByRole("link",{name:"Open stopping-time distributions activity ↗"})).toHaveAttribute("href",/stopping-time-lab\.md$/);
 await expect(page.locator("#main")).toHaveAttribute("data-literature-revision","ea1314f3f903a7905e9d50a9957c606fade1ff22");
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
 await expect(page.locator("#literature-status")).toHaveText("70 references across 12 topical groups.");
 const input=page.getByRole("searchbox",{name:"Search references"});
 await input.fill("Nashida");await expect(page.locator(".lit-ref:visible").first()).toBeVisible();expect(await page.locator(".lit-ref:visible").count()).toBeLessThan(70);
 await input.fill("no_such_reference_qxrz");await expect(page.locator("#literature-empty")).toBeVisible();await expect(page.locator(".lit-ref:visible")).toHaveCount(0);
 await page.getByRole("button",{name:"Clear filters"}).focus();await page.keyboard.press("Enter");await expect(input).toBeFocused();await expect(page.locator(".lit-ref:visible")).toHaveCount(70);
 await expect(page.getByRole("combobox",{name:"Topic",exact:true})).toBeVisible();
 await page.getByLabel("Topic",{exact:true}).selectOption("topic-1");await expect(page.locator(".lit-ref:visible")).toHaveCount(7);
 await page.evaluate(()=>location.hash="ref-everett1977");await expect(page.locator("#ref-everett1977")).toBeVisible();await expect(page.getByLabel("Topic",{exact:true})).toHaveValue("");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("literature source snapshot has unique IDs and evidence boundaries",()=>{
 const html=readFileSync(new URL("../literature.html",import.meta.url),"utf8");
 const ids=[...html.matchAll(/data-reference="([^"]+)"/g)].map(m=>m[1]);expect(ids).toHaveLength(70);expect(new Set(ids).size).toBe(70);
 expect(html).toContain("Current source bibliography");expect(html).toContain("not a catalogue of verified theorems");
});
