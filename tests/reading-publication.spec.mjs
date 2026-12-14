import {test,expect} from "@playwright/test";
import {execFileSync} from "node:child_process";
import {createRequire} from "node:module";
import {mkdtempSync,mkdirSync,readFileSync,rmSync,writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {dirname,join} from "node:path";
import {buildLiterature} from "../tools/update-literature.mjs";
import {renderTopic} from "../tools/update-stopping-reading.mjs";
import {buildComponent} from "../tools/update-component-reading.mjs";
import {checkReadingPublication} from "../tools/check-reading-publication.mjs";

const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
function publicationFixture(){
 const root=mkdtempSync(join(tmpdir(),"collatz-publication-")),source=join(root,"source"),site=join(root,"site");
 mkdirSync(source);mkdirSync(site);
 const git=(...args)=>execFileSync("git",["-C",source,...args],{encoding:"utf8",stdio:["ignore","pipe","pipe"]}).trim();
 const write=(path,text)=>{const target=join(source,path);mkdirSync(dirname(target),{recursive:true});writeFileSync(target,text);};
 git("init","--quiet","-b","main");
 for(const file of ["README.md","results.md","classical-theorems.md","current-work.md","cycle-formalization-review.md","other-systems.md","coverage.md","modular-orbit-hitting.md","stopping-time-lab.md","inverse-certificate-lab.md","polynomial-and-generalized.md","rewriting-certificate-lab.md","inverse-frontier-review.md"])write("library/literature/"+file,"# Source\n\n## Evidence\n");
 write("docs/research-priorities.md","# Priorities\n");
 write("library/literature/bibliography.md","## Sources\n| **one** — An author. | [Paper](https://example.org/paper) | Scope preserved. Replacement character: �. |\n");
 const topic="library/topics/stopping-times-and-descent.md";
 write(topic,"# Reading guide\n\n## Evidence\n\nA bounded result. [Source](../literature/results.md#evidence).\n");
 write("library/topics/component-populations.md","# Component guide\n\n## Evidence\n\nA conditional transfer with $m(A)\\le M(n)$. Replacement character: �. [Source](../literature/results.md#evidence).\n\n### Scope\n\nNo finiteness conclusion.\n");
 const commit=()=>{git("add","--all");git("-c","user.name=Publication test","-c","user.email=publication-test@example.invalid","commit","--quiet","-m","Source fixture");return git("rev-parse","HEAD");};
 const revision=commit();
 function publish(pin){
  writeFileSync(join(site,"literature.html"),buildLiterature(source,pin));
  const blob=git("rev-parse",pin+":"+topic);
  writeFileSync(join(site,"stopping-descent.html"),renderTopic(git("show",pin+":"+topic)+"\n",pin,blob,markdownit).html);
  writeFileSync(join(site,"component-populations.html"),buildComponent(source,pin));
 }
 publish(revision);
 write("README.md","# Later accepted maintenance\n");const accepted=commit();
 return {root,source,site,git,write,commit,publish,revision,accepted,close(){rmSync(root,{recursive:true,force:true});}};
}

test("publication check accepts old accepted pins and ignores dirty source files without writing",()=>{
 const f=publicationFixture();
 try{
  const files=["literature.html","stopping-descent.html","component-populations.html"];
  const before=new Map(files.map(file=>[file,readFileSync(join(f.site,file))]));
  f.write("library/literature/bibliography.md","Uncommitted replacement\n");
  f.write("library/topics/component-populations.md","Uncommitted replacement with malformed $math\n");
  const dirty=f.git("status","--porcelain");
  const result=checkReadingPublication(f.source,f.site);
  expect(result.accepted_source).toBe(f.accepted);
  expect(result.pages.map(p=>p.file)).toEqual(files);
  expect(result.pages.map(p=>p.revision)).toEqual([f.revision,f.revision,f.revision]);
  for(const file of files)expect(readFileSync(join(f.site,file)).equals(before.get(file))).toBe(true);
  expect(f.git("status","--porcelain")).toBe(dirty);
 }finally{f.close();}
});

test("publication check detects changed content and invalid bytes with unchanged provenance",()=>{
 const f=publicationFixture();
 try{
  for(const [file,from,to] of [["literature.html","Scope preserved.","Claim changed."],["component-populations.html","No finiteness conclusion.","An unrestricted finiteness conclusion."]]){
   const path=join(f.site,file),original=readFileSync(path);
   const altered=Buffer.from(original.toString("utf8").replace(from,to));
   expect(altered.equals(original)).toBe(false);
   writeFileSync(path,altered);
   expect(()=>checkReadingPublication(f.source,f.site)).toThrow(file+": generated content differs");
   expect(readFileSync(path).equals(altered)).toBe(true);
   const offset=original.indexOf(Buffer.from("�"));expect(offset).toBeGreaterThan(0);
   const invalid=Buffer.concat([original.subarray(0,offset),Buffer.from([255]),original.subarray(offset+3)]);
   expect(invalid.toString("utf8")).toBe(original.toString("utf8"));
   writeFileSync(path,invalid);
   expect(()=>checkReadingPublication(f.source,f.site)).toThrow(file+": generated content differs");
   writeFileSync(path,original);
  }
 }finally{f.close();}
});

test("publication check rejects malformed metadata and a real unaccepted source commit",()=>{
 const f=publicationFixture();
 try{
  const literature=join(f.site,"literature.html"),topic=join(f.site,"stopping-descent.html"),component=join(f.site,"component-populations.html");
  const originals=new Map([literature,topic,component].map(path=>[path,readFileSync(path,"utf8")]));
  const cases=[
   [literature,s=>s.replace(/ data-literature-revision="[^"]+"/,"")],
   [literature,s=>s.replace('<main id="main"','<main data-literature-revision="'+f.revision+'" id="main"')],
   [literature,s=>s.replace(f.revision,"main")],
   [topic,s=>s.replace(/data-source-blob="[^"]+"/,'data-source-blob="'+"0".repeat(40)+'"')],
   [topic,s=>s.replace('data-source-path="library/topics/stopping-times-and-descent.md"','data-source-path="library/topics/unrelated.md"')],
   [component,s=>s.replace(/ data-source-revision="[^"]+"/,"")],
   [component,s=>s.replace('<main id="main"','<main data-source-revision="'+f.revision+'" id="main"')],
   [component,s=>s.replace(/data-source-revision="[^"]+"/,'data-source-revision="main"')],
   [component,s=>s.replace(/data-source-blob="[^"]+"/,'data-source-blob="'+"0".repeat(40)+'"')],
   [component,s=>s.replace('data-source-path="library/topics/component-populations.md"','data-source-path="library/topics/stopping-times-and-descent.md"')]
  ];
  for(const [path,mutate] of cases){
   const altered=mutate(originals.get(path));expect(altered).not.toBe(originals.get(path));
   writeFileSync(path,altered);
   expect(()=>checkReadingPublication(f.source,f.site)).toThrow();
   writeFileSync(path,originals.get(path));
  }
  f.git("checkout","--quiet","-b","unaccepted");
  f.write("README.md","# Unaccepted source change\n");const unaccepted=f.commit();
  f.git("checkout","--quiet","main");
  // Keep the first two pages valid so only the new reader's ancestry can fail.
  writeFileSync(component,buildComponent(f.source,unaccepted));
  expect(()=>checkReadingPublication(f.source,f.site)).toThrow("component-populations.html: source revision is outside accepted main history");
 }finally{f.close();}
});
