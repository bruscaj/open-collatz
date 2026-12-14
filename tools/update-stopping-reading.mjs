// Render one maintained, source-pinned Library topic as static HTML. No network or runtime JS.
import {execFileSync} from "node:child_process";
import {writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import GithubSlugger from "github-slugger";
import {addStaticMath,headingText,isSafeHttps,sourceTarget} from "./reading-markdown.mjs";
const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
function renderTopic(markdown,revision,blob,markdownit,topic="stopping") {
 if(topic!=="stopping"&&topic!=="components")throw Error("Unsupported reading topic");
 const components=topic==="components";
 const sourcePath=components?"library/topics/component-populations.md":"library/topics/stopping-times-and-descent.md",prefix="https://github.com/bruscaj/open-collatz/blob/"+revision+"/";
 if(!/^[0-9a-f]{40}$/.test(revision)||!/^[0-9a-f]{40}$/.test(blob))throw Error("Expected full source revision and blob SHA");
 const E=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
 const engine=markdownit({html:false,linkify:false,typographer:false}).disable("image");
 const targets=new Set(),headings=[],seen=new Set(),localFragments=new Set();
 if(components){
  addStaticMath(engine);
  engine.validateLink=href=>{if(!isSafeHttps(href))sourceTarget(href,sourcePath);return true;};
 }
 const tokens=engine.parse(markdown,{});
 if(tokens[0]?.type!=="heading_open"||tokens[0].tag!=="h1"||tokens[1]?.type!=="inline"||tokens[2]?.type!=="heading_close")throw Error("Topic must start with a title");
 const title=components?headingText(tokens[1].children):tokens[1].content,body=tokens.slice(3);
 const slugger=components?new GithubSlugger():null,titleId=slugger?.slug(title);
 if(components){if(!titleId)throw Error("Empty topic title");seen.add(titleId);}
 function pinnedLink(href){
  if(components){
   if(isSafeHttps(href))return href;
   const target=sourceTarget(href,sourcePath),fragment=target.fragment===undefined?"":"#"+target.fragment;
   targets.add(target.path+fragment);
   if(target.local){localFragments.add(target.fragment);return "#"+encodeURIComponent(target.fragment);}
   return prefix+target.path+(target.fragment===undefined?"":"#"+encodeURIComponent(target.fragment));
  }
  if(/^https:\/\/[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]+)?(?:[/?#][^\s<>"\\]*)?$/.test(href)&&!/[\x00-\x1f\x7f]/.test(href))return href;
  if(!/^(?:\.\.\/)*(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+\.md(?:#[a-z0-9-]+)?$/.test(href))throw Error("Unsupported topic link: "+href);
  const [path,fragment]=href.split("#"),resolved=sourcePath.split("/").slice(0,-1);
  for(const part of path.split("/")){
   if(part===".."){if(!resolved.length)throw Error("Path outside repository");resolved.pop();}
   else if(part===".")throw Error("Unexpected dot path");else resolved.push(part);
  }
  const canonical=resolved.join("/");targets.add(canonical);return prefix+canonical+(fragment?"#"+fragment:"");
 }
 let tableHeading="";
 for(let i=0;i<body.length;i++){
  const t=body[i];
  if(t.type==="heading_open"){
   if((t.tag!=="h2"&&!(components&&t.tag==="h3"))||body[i+1]?.type!=="inline")throw Error("Expected level-two"+(components?" or level-three":"")+" topic sections");
   if(t.tag==="h3"&&!headings.length)throw Error("Topic subsection must follow a level-two section");
   const label=components?headingText(body[i+1].children):body[i+1].content,id=components?slugger.slug(label):label.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
   if(!id||seen.has(id))throw Error("Duplicate or empty heading ID");
   seen.add(id);if(t.tag==="h2")headings.push({id,label});t.attrSet("id",id);tableHeading=label;
  }
  if(t.type==="table_open"){t.attrSet("aria-label",tableHeading);}
  if(t.type==="th_open")t.attrSet("scope","col");
  for(const child of t.children??[])if(child.type==="link_open")child.attrSet("href",pinnedLink(child.attrGet("href")));
 }
 if(!headings.length)throw Error("Missing topic sections");
 for(const fragment of localFragments)if(!seen.has(fragment))throw Error("Missing Markdown fragment in topic: #"+fragment);
 engine.renderer.rules.table_open=(ts,i,opts,env,self)=>'<div class="topic-table" role="region" aria-label="'+E(ts[i].attrGet("aria-label"))+' table, scroll if needed" tabindex="0">'+self.renderToken(ts,i,opts);
 engine.renderer.rules.table_close=(ts,i,opts,env,self)=>self.renderToken(ts,i,opts)+"</div>\n";
 const rendered=engine.renderer.render(body,engine.options,{});
 const jump=headings.map(h=>'<a href="#'+h.id+'">'+E(h.label)+'</a>').join("");
 const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; connect-src 'self' https://api.github.com https://raw.githubusercontent.com; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f7f7f5">
<meta name="description" content="${components?"A source-linked reading guide from classical Collatz orbit theorems to component populations, their limits and open research questions.":"A source-linked reading guide to classical Collatz stopping times, descent, orbit minima and open questions."}">
<title>${E(title)} · Open Collatz</title>
<link rel="icon" href="favicon-v3.png" type="image/png">
<link rel="stylesheet" href="style.css?v=parity-atlas-1">
<link rel="stylesheet" href="topic-reading.css?v=${components?"2":"1"}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="shell top">
<a class="brand" href="./"><span class="brand-mark" aria-hidden="true">↝</span>Open Collatz</a>
<nav aria-label="Main navigation"><a href="./">Home</a><a href="library.html" aria-current="location">Library</a><a href="research.html">Research</a><a href="papers.html">Papers</a><a href="forum.html">Forum</a><a href="contribute.html">Community</a></nav>
<a class="repo" href="https://github.com/bruscaj/open-collatz">GitHub ↗</a>
</header>
<main id="main" class="section shell topic-reading${components?" component-reading":""}" data-source-revision="${revision}" data-source-blob="${blob}" data-source-path="${sourcePath}">
<p class="quickstart-note"><a href="library.html#topics">Mathematical library</a> / Classical dynamics</p>
<div class="section-title"><h1${components?' id="'+E(titleId)+'"':""}>${E(title)}</h1></div>
<nav class="library-jump" aria-label="Reading guide sections">${jump}</nav>
<article class="topic-prose" aria-label="${E(title)}">
${rendered}</article>
<nav class="library-jump" aria-label="Related research and reading"><a href="research.html#open-questions">Open questions</a><a href="counterexamples.html">Counterexample structure</a><a href="literature.html#reading">Independent literature</a><a href="contribute.html#review">Review a result</a><a href="library.html#topics">Return to topics</a></nav>
<p class="quickstart-note topic-provenance">Generated from the maintained Markdown guide. <a href="${prefix+sourcePath}">Exact source revision ${revision.slice(0,12)} ↗</a> · <a href="https://github.com/bruscaj/open-collatz/blob/main/${sourcePath}">Current source on main ↗</a>. A source revision identifies the editorial text, not an independent proof certification.</p>
</main>
<footer class="shell footer"><span>Open-Collatz contributors</span><nav aria-label="Project links"><a href="contribute.html#about">About</a><a href="https://github.com/bruscaj/open-collatz/blob/main/.github/CONTRIBUTING.md">Contributor guide ↗</a><a href="https://github.com/bruscaj/open-collatz">GitHub</a></nav></footer>
</body>
</html>
`;
 return {html,targets:[...targets].sort(),headings};
}
export {renderTopic};
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [checkout,revision]=process.argv.slice(2);
 if(!checkout||!/^[0-9a-f]{40}$/.test(revision||""))throw Error("Usage: node tools/update-stopping-reading.mjs SOURCE_CHECKOUT FULL_COMMIT_SHA");
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",maxBuffer:2*1024*1024});
 if(git("rev-parse",revision+"^{commit}").trim()!==revision)throw Error("Source commit mismatch");
 const path="library/topics/stopping-times-and-descent.md";
 const blob=git("rev-parse",revision+":"+path).trim();
 const result=renderTopic(git("show",revision+":"+path),revision,blob,markdownit);
 for(const target of result.targets)git("cat-file","-e",revision+":"+target);
 writeFileSync(fileURLToPath(new URL("../stopping-descent.html",import.meta.url)),result.html);
}
