import {test,expect} from "@playwright/test";
import {parseBibliography,renderInline,renderLiterature,buildLiterature} from "../tools/update-literature.mjs";
import {mkdtempSync,mkdirSync,readFileSync,rmSync,writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {tmpdir} from "node:os";
import {dirname,join} from "node:path";

function sourceFixture(){
 const checkout=mkdtempSync(join(tmpdir(),"collatz-literature-source-"));
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
 const write=(path,text)=>{mkdirSync(dirname(join(checkout,path)),{recursive:true});writeFileSync(join(checkout,path),text);};
 const bibliography=href=>"## Source statements\n| **one** — A. Author (1999), Exact source. | [Source](https://doi.org/10.1016/0001-8708(77)90087-1) · published; source statement inspected | Retain the theorem scope and limits. [Reading]("+href+"). |\n";
 git("init","--quiet");
 for(const path of ["README.md","results.md","classical-theorems.md","current-work.md","cycle-formalization-review.md","other-systems.md","coverage.md","modular-orbit-hitting.md","stopping-time-lab.md","inverse-certificate-lab.md","polynomial-and-generalized.md","rewriting-certificate-lab.md","inverse-frontier-review.md"])write("library/literature/"+path,"# Reading source\n\n## Source section\n");
 write("docs/research-priorities.md","# Research priorities\n");
 write("library/topics/component-populations.md",[
  "# Component guide","","### Uniform sparsity gives a real local consequence","",
  "## *Café* `déjà` [vu](https://example.org/ignored-url)","","## Café déjà vu","",
  "```markdown","## Not a heading","```","","<a id=\"custom-anchor\"></a>",""
 ].join("\n"));
 write("library/literature/bibliography.md",bibliography("../topics/component-populations.md#uniform-sparsity-gives-a-real-local-consequence"));
 git("add","--all");
 const commit=()=>{git("-c","user.name=Publication test","-c","user.email=publication-test@example.invalid","commit","--quiet","-m","Pinned source fixture");return git("rev-parse","HEAD");};
 const revision=commit();
 return {checkout,revision,write,withLink(href){write("library/literature/bibliography.md",bibliography(href));git("add","--","library/literature/bibliography.md");return commit();},close(){rmSync(checkout,{recursive:true,force:true});}};
}

test("literature builder checks accepted cross-directory links at the exact source revision",()=>{
 const source=sourceFixture();
 try{
  const html=buildLiterature(source.checkout,source.revision);
  expect(html).toContain(source.revision+"/library/topics/component-populations.md#uniform-sparsity-gives-a-real-local-consequence");
  expect(html).toContain("published; source statement inspected");
  expect(html).toContain("Retain the theorem scope and limits.");
  expect(html).toContain('href="https://doi.org/10.1016/0001-8708(77)90087-1"');
  source.write("library/topics/component-populations.md","# Changed only in the worktree\n");
  expect(buildLiterature(source.checkout,source.revision)).toBe(html);
  expect(()=>buildLiterature(source.checkout,"main")).toThrow("full source commit SHA");
  expect(()=>buildLiterature(source.checkout,source.revision.slice(0,12))).toThrow("full source commit SHA");
 }finally{source.close();}
});

test("literature builder resolves formatted Unicode headings and duplicate suffixes",()=>{
 const source=sourceFixture();
 try{
  for(const fragment of ["café-déjà-vu","café-déjà-vu-1"]){
   const revision=source.withLink("./../topics/./component-populations.md#"+encodeURIComponent(fragment));
   const html=buildLiterature(source.checkout,revision);
   expect(html).toContain(revision+"/library/topics/component-populations.md#"+encodeURIComponent(fragment));
   expect(html).not.toContain("/topics/./");
  }
 }finally{source.close();}
});

test("literature builder rejects missing source files and non-heading fragments",()=>{
 const source=sourceFixture();
 try{
  source.write("library/topics/uncommitted.md","# Only a worktree file\n");
  for(const [href,error] of [
   ["../topics/missing.md",/Missing regular Markdown source/],
   ["../topics/uncommitted.md",/Missing regular Markdown source/],
   ["../topics/component-populations.md#missing",/Missing Markdown fragment/],
   ["../topics/component-populations.md#café-déjà-vu-2",/Missing Markdown fragment/],
   ["../topics/component-populations.md#not-a-heading",/Missing Markdown fragment/],
   ["../topics/component-populations.md#custom-anchor",/Missing Markdown fragment/]
  ])expect(()=>buildLiterature(source.checkout,source.withLink(href))).toThrow(error);
 }finally{source.close();}
});

test("literature builder rejects repository escape and unsafe source URLs",()=>{
 const source=sourceFixture();
 try{
  for(const href of ["../../../escape.md","/absolute.md","../topics/%2e%2e/escape.md","../topics/component-populations.md?x=1","../topics/component-populations.md#%2f","../topics/component-populations.md#%zz","..\\topics\\component-populations.md","//example.org/file.md","javascript:alert(1)","https://user:pass@example.org/"]){
   expect(()=>buildLiterature(source.checkout,source.withLink(href))).toThrow(/Unsafe source URL|outside repository|Invalid source fragment/);
  }
 }finally{source.close();}
});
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
 await expect(page.locator("[data-reference]")).toHaveCount(87);
 await expect(page.locator(".lit-topic")).toHaveCount(15);
 await expect(page.locator("#literature-controls")).toBeHidden();
 await expect(page.locator("#ref-everett1977 a").first()).toHaveAttribute("href","https://doi.org/10.1016/0001-8708(77)90087-1");
 await expect(page.locator("#ref-laarhoven-deweger2013 .lit-scope a")).toHaveAttribute("href","https://github.com/bruscaj/open-collatz/blob/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5/library/literature/other-systems.md#residue-graphs--thijs-laarhoven-and-benne-de-weger");
 await expect(page.locator("#ref-garcia-tal1999 .lit-scope a")).toHaveAttribute("href","https://github.com/bruscaj/open-collatz/blob/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5/library/topics/component-populations.md#uniform-sparsity-gives-a-real-local-consequence");
 await expect(page.locator("#ref-manoharan2026-odd-window .lit-scope a")).toHaveAttribute("href","https://github.com/bruscaj/open-collatz/blob/de3d64a09fa3031ec3ce967fe72804fd4cf0cea5/library/literature/current-work.md#15-december-2026--public-submission-152-finite-odd-count-descent");
 await expect(page.locator("#ref-manoharan2026-odd-window")).toContainText("The universal qualifying-window hypothesis remains open.");
 await expect(page.locator("#ref-fourier-wren-linear2026")).toContainText("conditional");
 await expect(page.getByRole("link",{name:"Open stopping-time distributions activity ↗"})).toHaveAttribute("href",/stopping-time-lab\.md$/);
 await expect(page.locator("#main")).toHaveAttribute("data-literature-revision","de3d64a09fa3031ec3ce967fe72804fd4cf0cea5");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 for(const path of ["library.html","research.html"]){
  await page.goto(new URL(path,baseURL).href);
  const guides=page.getByRole("link",{name:"Read the component-population guide ↗",exact:true});
  await expect(guides).toHaveCount(path==="research.html"?2:1);
  for(const guide of await guides.all())await expect(guide).toHaveAttribute("href","component-populations.html");
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 await page.getByRole("navigation",{name:"Main navigation"}).getByRole("link",{name:"Community",exact:true}).click();
 await page.getByRole("link",{name:"Choose a mathematical activity ↗",exact:true}).click();
 await expect(page.locator("#activities")).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }finally{await context.close()}
});
test("library and community pathways: literature filters and deep links work locally by keyboard",async({page})=>{
 await page.route("https://api.github.com/**",r=>r.abort());await page.route("https://raw.githubusercontent.com/**",r=>r.abort());
 await page.setViewportSize({width:390,height:844});await page.goto("literature.html#references");
 await expect(page.locator("#literature-status")).toHaveText("87 references across 15 topical groups.");
 const input=page.getByRole("searchbox",{name:"Search references"});
 await input.fill("Nashida");await expect(page.locator(".lit-ref:visible").first()).toBeVisible();expect(await page.locator(".lit-ref:visible").count()).toBeLessThan(87);
 await input.fill("no_such_reference_qxrz");await expect(page.locator("#literature-empty")).toBeVisible();await expect(page.locator(".lit-ref:visible")).toHaveCount(0);
 await page.getByRole("button",{name:"Clear filters"}).focus();await page.keyboard.press("Enter");await expect(input).toBeFocused();await expect(page.locator(".lit-ref:visible")).toHaveCount(87);
 await expect(page.getByRole("combobox",{name:"Topic",exact:true})).toBeVisible();
 await page.getByLabel("Topic",{exact:true}).selectOption("topic-2");await expect(page.locator(".lit-ref:visible")).toHaveCount(9);
 await expect(page.locator("#ref-garcia-tal1999")).toBeVisible();
 await page.getByLabel("Topic",{exact:true}).selectOption("topic-1");await expect(page.locator(".lit-ref:visible")).toHaveCount(7);
 await page.evaluate(()=>location.hash="ref-everett1977");await expect(page.locator("#ref-everett1977")).toBeVisible();await expect(page.getByLabel("Topic",{exact:true})).toHaveValue("");
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test("literature source snapshot has unique IDs and evidence boundaries",()=>{
 const html=readFileSync(new URL("../literature.html",import.meta.url),"utf8");
 const ids=[...html.matchAll(/data-reference="([^"]+)"/g)].map(m=>m[1]);expect(ids).toHaveLength(87);expect(new Set(ids).size).toBe(87);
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
