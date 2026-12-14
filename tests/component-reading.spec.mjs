import {test,expect} from "@playwright/test";
import {execFileSync} from "node:child_process";
import {mkdtempSync,mkdirSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname,join} from "node:path";
import {renderComponent,buildComponent} from "../tools/update-component-reading.mjs";

const revision="ce745da445e0d4adc62039e0aa9477c1e8cae749";
const blob="ea37a91fa70e4a756bd44371ac515d0b065a1538";
const sourcePath="library/topics/component-populations.md";
const sourcePrefix="https://github.com/bruscaj/open-collatz/blob/"+revision+"/";
const sample=String.raw`# Component guide

## Evidence

Inline $m(A)\le M(n)$. A literal \$5.00 and code \`$$not math$$\` remain text.

$$
\sum_{j\ge1}2^{-(j+1)}=\frac12
$$

### *Uniform* \`bound\`

| Result | Scope |
| --- | --- |
| $AH^q$ | Conditional transfer |

### Uniform bound

[Source](../literature/results.md#evidence), [local section](#uniform-bound-1), and [DOI](https://doi.org/10.1016/0001-8708(77)90087-1).
`.replaceAll("\\`","`");

function sourceFixture(){
 const checkout=mkdtempSync(join(tmpdir(),"collatz-component-source-"));
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
 const write=(path,text)=>{mkdirSync(dirname(join(checkout,path)),{recursive:true});writeFileSync(join(checkout,path),text);};
 const commit=()=>{git("-c","user.name=Publication test","-c","user.email=publication-test@example.invalid","commit","--quiet","-m","Component source fixture");return git("rev-parse","HEAD");};
 git("init","--quiet","-b","main");
 write(sourcePath,sample);
 write("library/literature/results.md","# Results\n\n## Evidence\n\nPublished scope.\n\n```markdown\n## Not a heading\n```\n\n<a id=\"custom-anchor\"></a>\n");
 git("add","--all");const pin=commit();
 return {checkout,pin,git,write,withMarkdown(markdown){write(sourcePath,markdown);git("add","--",sourcePath);return commit();},close(){rmSync(checkout,{recursive:true,force:true});}};
}

test("component renderer preserves TeX, heading anchors and inert Markdown as static MathML",()=>{
 const out=renderComponent(sample+"\n<script>alert(1)</script>\n\n![image](https://example.org/image.png)\n",revision,blob);
 const annotations=[...out.html.matchAll(/<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>/g)].map(m=>m[1].trim());
 expect(annotations).toEqual([String.raw`m(A)\le M(n)`,String.raw`\sum_{j\ge1}2^{-(j+1)}=\frac12`,"AH^q"]);
 expect(out.html).toContain('<math xmlns="http://www.w3.org/1998/Math/MathML"');
 expect(out.html).toContain("$5.00");
 expect(out.html).toContain("<code>$$not math$$</code>");
 expect(out.html).toContain('<h3 id="uniform-bound">');
 expect(out.html).toContain('<h3 id="uniform-bound-1">');
 expect(out.headings).toEqual([{id:"evidence",label:"Evidence"}]);
 expect(out.html).toContain('href="#uniform-bound-1"');
 expect(out.targets).toContain("library/literature/results.md#evidence");
 expect(out.html).toContain(sourcePrefix+"library/literature/results.md#evidence");
 expect(out.html).toContain('href="https://doi.org/10.1016/0001-8708(77)90087-1"');
 expect(out.html).toContain('scope="col"');
 expect(out.html).not.toMatch(/<script\b|<img\b|class="katex-html|katex\.min\.css|mathjax/i);
 for(const [pin,id] of [["main",blob],[revision,"0"],[revision.slice(0,12),blob]])expect(()=>renderComponent(sample,pin,id)).toThrow();
});

test("component renderer rejects broken mathematics and commands that could load or inject content",()=>{
 const invalid=[
  "$unterminated",
  "$$\nunterminated display",
  "$\\frac{1}{2$",
  "$\\commandThatDoesNotExist{x}$",
  "$\\href{https://example.org/}{external}$",
  "$\\href{javascript:alert(1)}{unsafe}$",
  "$\\includegraphics{https://example.org/image.png}$",
  "$\\htmlClass{injected}{x}$",
  "$\\htmlStyle{background:url(https://example.org/a)}{x}$",
  "$\\def\\loop{\\loop}\\loop$"
 ];
 for(const math of invalid)expect(()=>renderComponent("# Guide\n\n## Evidence\n\n"+math+"\n",revision,blob),math).toThrow();
 for(const href of ["../../../../escape.md","//example.org/file.md","https://user:pass@example.org/","../literature/results.md?query=1","../literature/results.md#%zz","#absent"]){
  expect(()=>renderComponent("# Guide\n\n## Evidence\n\n[Source]("+href+")\n",revision,blob),href).toThrow();
 }
 for(const markdown of [
  "# Title $x$\n\n## Evidence\n\nScope.\n",
  "# Title\n\n## Section $x$\n\nScope.\n",
  "# Title\n\n## Evidence\n\n### Subsection $x$\n\nScope.\n"
 ])expect(()=>renderComponent(markdown,revision,blob),markdown).toThrow(/math.*heading|heading.*math/i);
});

test("component builder reads committed source and validates linked files and heading fragments at that pin",()=>{
 const f=sourceFixture();
 try{
  const html=buildComponent(f.checkout,f.pin);
  const sourceBlob=f.git("rev-parse",f.pin+":"+sourcePath);
  expect(html).toContain('data-source-revision="'+f.pin+'"');
  expect(html).toContain('data-source-blob="'+sourceBlob+'"');
  expect(html).toContain('data-source-path="'+sourcePath+'"');
  f.write(sourcePath,"# Dirty source\n\n## Changed\n\n$unterminated\n");
  f.write("library/literature/results.md","# Dirty target without the accepted heading\n");
  const dirty=f.git("status","--porcelain");
  expect(buildComponent(f.checkout,f.pin)).toBe(html);
  expect(f.git("status","--porcelain")).toBe(dirty);
  expect(()=>buildComponent(f.checkout,"main")).toThrow();
  expect(()=>buildComponent(f.checkout,f.pin.slice(0,12))).toThrow();
  f.write("library/literature/uncommitted.md","# Uncommitted\n");
  for(const href of ["../literature/missing.md","../literature/uncommitted.md","../literature/results.md#missing","../literature/results.md#not-a-heading","../literature/results.md#custom-anchor"]){
   const pin=f.withMarkdown("# Guide\n\n## Evidence\n\n[Source]("+href+")\n");
   expect(()=>buildComponent(f.checkout,pin),href).toThrow();
  }
  // Record a symlink in Git without relying on host permission to create one.
  f.write("library/literature/alias.md","results.md");
  const linkBlob=f.git("hash-object","-w","library/literature/alias.md");
  f.git("update-index","--add","--cacheinfo","120000",linkBlob,"library/literature/alias.md");
  const linked=f.withMarkdown("# Guide\n\n## Evidence\n\n[Source](../literature/alias.md)\n");
  expect(()=>buildComponent(f.checkout,linked)).toThrow("Missing regular Markdown source");
  const invalid=f.withMarkdown(Buffer.concat([Buffer.from("# Guide\n\n## Evidence\n\nInvalid source: "),Buffer.from([255]),Buffer.from("\n")]));
  expect(()=>buildComponent(f.checkout,invalid)).toThrow(/encoded data|encoding|UTF-8/i);
 }finally{f.close();}
});

for(const width of [320,1280]){
 test("counterexample catalogue reader: component guide without JavaScript at "+width,async({browser,baseURL})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width,height:850}});
  try{
   const page=await context.newPage(),mathResources=[];
   page.on("request",request=>{if(/katex|mathjax|cdnjs|jsdelivr/i.test(request.url()))mathResources.push(request.url());});
   await page.goto(new URL("library.html",baseURL).href);
   await page.getByRole("link",{name:"Read the component-population guide ↗",exact:true}).click();
   await expect(page).toHaveURL(/\/component-populations\.html$/);
   await expect(page.getByRole("heading",{name:"From orbit theorems to component populations",exact:true})).toBeVisible();
   await expect(page.locator("#main")).toHaveAttribute("data-source-revision",revision);
   await expect(page.locator("#main")).toHaveAttribute("data-source-blob",blob);
   await expect(page.locator("#main")).toHaveAttribute("data-source-path",sourcePath);
   const prose=page.locator(".topic-prose");
   await expect(prose.locator("h2")).toHaveCount(7);
   await expect(prose.locator("h3")).toHaveCount(6);
   await expect(prose.getByRole("table")).toHaveCount(4);
   await expect(prose.locator(".topic-math-inline math")).toHaveCount(149);
   await expect(prose.locator('.topic-math math[display="block"]')).toHaveCount(21);
   await expect(prose.locator('math annotation[encoding="application/x-tex"]')).toHaveCount(170);
   await expect(page.locator("script,.katex-html,.katex-error")).toHaveCount(0);
   expect(mathResources).toEqual([]);
   const tex=await prose.locator('math annotation[encoding="application/x-tex"]').allTextContents();
   expect(tex.every(text=>text.trim().length>0)).toBe(true);
   expect(tex.some(text=>text.includes(String.raw`\begin{cases}`)&&text.includes(String.raw`(3n+1)/2`))).toBe(true);
   expect(tex.some(text=>text.includes(String.raw`r\le A(rh)^q`)&&text.includes(String.raw`A^{1/(1-q)}`))).toBe(true);
   expect(tex.some(text=>text.includes(String.raw`\overline d_{\log}(E_M)=0`))).toBe(true);
   await expect(prose).toContainText("They are not Collatz components, candidate cycles, or counterexamples to Collatz.");
   await expect(prose).toContainText("no independent human review or new Lean verification is asserted");
   const toc=page.getByRole("navigation",{name:"Reading guide sections"});
   await expect(toc.getByRole("link")).toHaveCount(7);
   expect(await toc.locator("a").evaluateAll(links=>links.every(a=>document.getElementById(a.hash.slice(1))?.tagName==="H2"))).toBe(true);
   const ids=await prose.locator("h2,h3").evaluateAll(headings=>headings.map(h=>h.id));
   expect(ids.every(Boolean)).toBe(true);expect(new Set(ids).size).toBe(13);
   const jump=toc.getByRole("link",{name:"6. Where a useful new argument would enter",exact:true});
   await jump.focus();await page.keyboard.press("Enter");
   await expect(page).toHaveURL(/#6-where-a-useful-new-argument-would-enter$/);
   await expect(page.getByRole("heading",{name:"6. Where a useful new argument would enter",exact:true})).toBeVisible();
   await page.goto(new URL("component-populations.html#uniform-sparsity-gives-a-real-local-consequence",baseURL).href);
   await expect(page.getByRole("heading",{name:"Uniform sparsity gives a real local consequence",exact:true})).toBeVisible();
   await expect(prose.getByRole("link",{name:"SP02–SP03",exact:true})).toHaveAttribute("href",sourcePrefix+"research/programs/ordinary-components/LEADERBOARD.md#sp--representative-counts-and-summability-same-classes-for-each-type-total-minority");
   await expect(page.getByRole("link",{name:"Exact source revision "+revision.slice(0,12)+" ↗",exact:true})).toHaveAttribute("href",sourcePrefix+sourcePath);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   if(width===320){
    const table=prose.locator(".topic-table").first();
    expect(await table.evaluate(element=>element.scrollWidth>element.clientWidth)).toBe(true);
    const equations=prose.locator(".topic-math");
    const wideEquation=await equations.evaluateAll(elements=>elements.findIndex(element=>element.scrollWidth>element.clientWidth+1));
    expect(wideEquation).toBeGreaterThanOrEqual(0);
    for(const region of [table,equations.nth(wideEquation)]){
     await expect(region).toHaveAttribute("role","region");
     await expect(region).toHaveAttribute("aria-label",/scroll if needed/);
     await region.focus();await page.keyboard.press("Shift+Tab");await page.keyboard.press("Tab");
     await expect(region).toBeFocused();
     await page.keyboard.press("ArrowRight");
     await expect.poll(()=>region.evaluate(element=>element.scrollLeft)).toBeGreaterThan(0);
     expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    }
   }
   await page.getByRole("navigation",{name:"Related research and reading"}).locator('a[href="counterexamples.html"]').click();
   await expect(page.locator(".catalogue-target")).toHaveCount(139);
   await page.locator('main a[href="component-populations.html"]').click();
   await expect(page.getByRole("heading",{name:"From orbit theorems to component populations",exact:true})).toBeVisible();
   await page.locator(".topic-prose h2").first().evaluate(element=>element.scrollIntoView({block:"start"}));
   await test.info().attach("component-reader-"+width+"-"+test.info().project.name,{body:await page.screenshot(),contentType:"image/png"});
  }finally{await context.close();}
 });
}
