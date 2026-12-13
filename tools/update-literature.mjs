// Generate static literature from a reviewed source checkout.
import {execFileSync} from "node:child_process";
import {writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import GithubSlugger from "github-slugger";
const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
const bibliographyPath="library/literature/bibliography.md";
const readerRoutes=[["Established results","results.md","What is proved about descent, inverse trees, cycles, dynamics and generalized maps."],["Classical theorem cards","classical-theorems.md","Precise statements, original authors, clocks and assumptions."],["Recent research and corrections","current-work.md","Preprints, errata, reported formalizations and review targets, distinguished from established results."],["Independent formalizations","cycle-formalization-review.md","Pinned external cycle proof packages, named hypotheses and limits."],["Related dynamical systems","other-systems.md","2-adic, symbolic, polynomial and generalized models; distinctions from integer convergence."],["Library coverage and curation","coverage.md","Remaining gaps, attribution and contribution standards."]];
const labs=[["Modular orbit hitting","modular-orbit-hitting.md","A nine-vertex graph and the valuation argument behind Monks and collaborators’ hitting theorem.","Number theory · by hand or code"],["Stopping-time distributions","stopping-time-lab.md","Count all finite parity words by dynamic programming; distinguish first descent from endpoint anomalies.","Probability · exact computation"],["Inverse-growth certificates","inverse-certificate-lab.md","Search for weights in classical Krasikov–Lagarias inequalities and verify them exactly.","Numerical analysis · proof review"],["Rational cycles","cycle-formalization-review.md","Enumerate primitive words, reconstruct rational cycles and distinguish integer cycles.","Discrete dynamics · enumeration"],["Polynomial Collatz","polynomial-and-generalized.md","Explore maps over finite fields and compare two iteration clocks.","Algebra · computation"],["Mixed-base rewriting","rewriting-certificate-lab.md","Reproduce published matrix certificates for modular restrictions; distinguish relative from full termination.","Computer science · verification"],["Current frontier reading","inverse-frontier-review.md","Compare reported inverse-growth and transport results against source statements and formal artifacts.","Research · source review"]];
function parseBibliography(md){
 const groups=[],seen=new Set;let group;
 for(const line of md.split(/\r?\n/)){
  if(line.startsWith("## ")){group={title:line.slice(3).trim(),id:"topic-"+(groups.length+1),refs:[]};groups.push(group);continue}
  if(!line.startsWith("| **"))continue;
  const cells=line.split("|"),m=cells[1]?.trim().match(/^\*\*([a-z0-9][a-z0-9-]*)\*\* — (.+)$/);
  if(!group||cells.length!==5||cells[0]!==""||cells[4].trim()!==""||!m||seen.has(m[1]))throw Error("Unexpected reference row: "+line);
  seen.add(m[1]);group.refs.push({id:m[1],citation:m[2],source:cells[2].trim(),scope:cells[3].trim()});
 }
 if(!groups.length||groups.some(g=>!g.refs.length))throw Error("Empty bibliography group");return groups;
}
function escapeHtml(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;")}
const readingPaths=new Set(["README.md","bibliography.md",...readerRoutes.map(([,path])=>path),...labs.map(([,path])=>path)]);
function sourceTarget(href){
 const [path,rawFragment,...extra]=href.split("#");
 if(extra.length||!/^(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+\.md$/.test(path))throw Error("Unsafe source URL: "+href);
 const parts=bibliographyPath.split("/").slice(0,-1);
 for(const part of path.split("/")){
  if(part===".."){if(!parts.length)throw Error("Source path outside repository: "+href);parts.pop();}
  else if(part!==".")parts.push(part);
 }
 let fragment;
 if(rawFragment!==undefined){
  try{fragment=decodeURIComponent(rawFragment);}catch{throw Error("Invalid source fragment: "+href);}
  if(!/^[\p{L}\p{M}\p{N}_-]+$/u.test(fragment))throw Error("Invalid source fragment: "+href);
 }
 return {path:parts.join("/"),fragment};
}
function headingIds(markdown){
 // Parse Markdown first: github-slugger expects plain heading text, not markup.
 // Its per-document state accounts for repeated headings, including Unicode.
 // Custom HTML id/name anchors are unsupported and fail closed when requested.
 const tokens=markdownit({html:true,linkify:false,typographer:false}).parse(markdown,{}),slugger=new GithubSlugger(),ids=new Set();
 const text=children=>(children??[]).map(t=>t.type==="text"||t.type==="code_inline"?t.content:t.type==="image"?text(t.children):t.type==="softbreak"||t.type==="hardbreak"?"\n":"").join("");
 for(let i=0;i<tokens.length;i++)if(tokens[i].type==="heading_open"&&tokens[i+1]?.type==="inline")ids.add(slugger.slug(text(tokens[i+1].children)));
 return ids;
}
function renderInline(s,revision,resolveSourceLink){
 // Only the curated table's text and Markdown links, not arbitrary HTML or Markdown.
 let out="",i=0;
 while(i<s.length){
  const start=s.indexOf("[",i);if(start<0){out+=escapeHtml(s.slice(i));break}
  out+=escapeHtml(s.slice(i,start));const marker=s.indexOf("](",start);
  if(marker<0){out+=escapeHtml(s.slice(start));break}
  if(/[\[\]]/.test(s.slice(start+1,marker))){out+="[";i=start+1;continue}
  let end=marker+2,depth=1;for(;end<s.length;end++){if(s[end]==="(")depth++;else if(s[end]===")"&&--depth===0)break}
  if(depth!==0)throw Error("Unclosed source link");
  let label=s.slice(start+1,marker),href=s.slice(marker+2,end);
  // The source-bound builder checks every relative target against Git blobs.
  // Keep the original isolated renderer's known reading-card links compatible.
  const local=href.match(/^([a-z0-9-]+\.md)(?:#[a-z0-9-]+)?$/);
  if(resolveSourceLink&&!href.startsWith("https://"))href=resolveSourceLink(href);
  else if(local&&/^[0-9a-f]{40}$/.test(revision||"")&&readingPaths.has(local[1]))href="https://github.com/bruscaj/open-collatz/blob/"+revision+"/library/literature/"+href;
  // Accept only absolute HTTPS URLs with an ASCII hostname and no user info or backslash.
  // Preserve original balanced-parentheses DOI paths instead of truncating at the first ')'.
  if(!/^https:\/\/[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]+)?(?:[/?#][^\s<>"\\]*)?$/.test(href)||/[\x00-\x1f\x7f]/.test(href))throw Error("Unsafe source URL: "+href);
  out+='<a href="'+escapeHtml(href)+'">'+escapeHtml(label)+'</a>';i=end+1;
 }
 return out;
}
function renderLiterature(md,revision,resolveSourceLink){
 if(!/^[0-9a-f]{40}$/.test(revision))throw Error("Full source commit SHA required");
 const groups=parseBibliography(md),total=groups.reduce((s,g)=>s+g.refs.length,0),E=escapeHtml,pinned="https://github.com/bruscaj/open-collatz/blob/"+revision+"/",doc=path=>pinned+"library/literature/"+path;
 const card=([title,path,desc,kind])=>`<article class="pathway">${kind?`<p class="kicker">${E(kind)}</p>`:""}<h3>${E(title)}</h3><p>${E(desc)}</p><a href="${doc(path)}">${kind?"Open "+E(title.toLowerCase())+" activity":"Read "+E(title.toLowerCase())} ↗</a></article>`;
 const menu=groups.map(g=>`<a href="#${g.id}">${E(g.title)} (${g.refs.length})</a>`).join("");
 const options=groups.map(g=>`<option value="${g.id}">${E(g.title)}</option>`).join("");
 const entries=groups.map(g=>`<section class="lit-topic" id="${g.id}" aria-labelledby="${g.id}-title"><h3 id="${g.id}-title">${E(g.title)} <span class="lit-count">(${g.refs.length})</span></h3><ol class="lit-references" role="list">${g.refs.map(r=>`<li class="lit-ref" id="ref-${r.id}" data-reference="${r.id}"><p class="lit-citation">${renderInline(r.citation,revision,resolveSourceLink)}</p><p class="lit-source"><span class="lit-label">Source and status:</span> ${renderInline(r.source,revision,resolveSourceLink)}</p><p class="lit-scope">${renderInline(r.scope,revision,resolveSourceLink)}</p><a class="lit-id" href="#ref-${r.id}">${E(r.id)}</a></li>`).join("\n")}</ol></section>`).join("\n");
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data: blob:; connect-src 'self' https://api.github.com https://raw.githubusercontent.com; worker-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#f7f7f5">
<meta name="description" content="Independent Collatz literature, source-linked theorem guides and mathematical activities.">
<title>Independent literature · Open Collatz</title>
<link rel="icon" href="favicon-v3.png" type="image/png">
<link rel="stylesheet" href="style.css?v=literature-1">
<link rel="stylesheet" href="literature.css?v=1">
<script src="literature.js?v=1" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="shell top">
<a class="brand" href="./"><span class="brand-mark" aria-hidden="true">↝</span>Open Collatz</a>
<nav aria-label="Main navigation"><a href="./">Home</a><a href="library.html" aria-current="location">Library</a><a href="research.html">Research</a><a href="papers.html">Papers</a><a href="forum.html">Forum</a><a href="contribute.html">Community</a></nav>
<a class="repo" href="https://github.com/bruscaj/open-collatz">GitHub ↗</a>
</header>
<main id="main" data-literature-revision="${revision}">
<section class="section shell" aria-labelledby="literature-title">
<p class="quickstart-note"><a href="library.html">Mathematical library</a> / Independent literature</p>
<div class="section-title"><h1 id="literature-title">Independent literature</h1><a href="https://github.com/bruscaj/open-collatz/blob/main/library/literature/bibliography.md">Current source bibliography ↗</a></div>
<p class="page-intro">The original Collatz conjecture and related systems have a substantial literature outside this project. Read established theorems, compare recent manuscripts, and choose an activity from your own mathematical interests.</p>
<nav class="library-jump" aria-label="Literature sections"><a href="#reading">Reading guides</a><a href="#activities">Mathematical activities</a><a href="#references">Bibliography (${total})</a><a href="#external">External resources</a><a href="formal.html">Formal mathematics</a></nav>
<p class="quickstart-note">This is a source-pinned editorial selection of ${total} references and research leads in ${groups.length} topical groups, not a catalogue of verified theorems. Published papers, preprints, computations and reported formal proofs have different evidence. The conjecture remains open. Original mathematical authors retain their credit. <a href="${doc("README.md")}">Pinned library overview ↗</a></p>
<h2 class="subheading" id="reading">Read the mathematics</h2>
<div class="pathway-grid">${readerRoutes.map(card).join("\n")}</div>
<h2 class="subheading" id="activities">Choose a mathematical activity</h2>
<p>Work by hand, reproduce a computation, inspect a proof or bring a new question. These are optional activities; no new theorem, Lean installation, AI agent or submission is required.</p>
<div class="pathway-grid">${labs.map(card).join("\n")}</div>
<p><a href="https://github.com/bruscaj/open-collatz/issues/26">Find a voluntary collaborator in the contributor pilot ↗</a> · <a href="${pinned}docs/research-priorities.md">Research priorities and review routes ↗</a> · <a href="contribute.html">Contribute independent work</a></p>
<h2 class="subheading" id="references">Browse the bibliography</h2>
<p>Each entry retains its author credit, citation, source status and review limitations. Search the local index or read by topic.</p>
<details class="lit-topics"><summary>Browse reference topics (${groups.length})</summary><nav class="library-jump" aria-label="Reference topics">${menu}</nav></details>
<div id="literature-controls" class="lit-controls" hidden><div class="lit-field"><label for="literature-search">Search references</label><input id="literature-search" type="search" placeholder="Author, title, theorem, or keyword" autocomplete="off"></div><div class="lit-field"><label for="literature-topic">Topic</label><select id="literature-topic"><option value="">All topics</option>${options}</select></div><button type="button" class="button" id="literature-clear">Clear filters</button></div>
<p id="literature-status" role="status" aria-live="polite">${total} references across ${groups.length} topical groups.</p>
<p id="literature-empty" hidden>No references match. Try a shorter search or another topic.</p>
<div id="literature-references">${entries}</div>
<h2 class="subheading" id="external">Existing external resources</h2>
<p>Use the larger independent collections as well. This index is not exhaustive and does not replace their databases.</p>
<ul><li><a href="https://websites.umich.edu/lagarias/3x%2B1.html">Jeffrey Lagarias's resource page</a> and annotated bibliographies.</li><li><a href="https://ccchallenge.org/">Collatz Conjecture Challenge</a> — literature, formalizations and audits; check its own review and contribution status.</li><li><a href="https://pcbarina.fit.vut.cz/">David Barina's convergence verification project</a> — dated ranges and reproducibility.</li></ul>
<p class="quickstart-note">Source revision <a href="https://github.com/bruscaj/open-collatz/commit/${revision}">${revision.slice(0,12)}</a>. <a href="${doc("bibliography.md")}">Pinned bibliography</a> · <a href="https://github.com/bruscaj/open-collatz/blob/main/library/literature/README.md">Current source library</a>. References are not new Open Collatz claim records or proof certifications.</p>
</section>
</main>
<footer class="shell footer"><span>Open-Collatz contributors</span><nav aria-label="Project links"><a href="contribute.html#about">About</a><a href="https://github.com/bruscaj/open-collatz/blob/main/.github/CONTRIBUTING.md">Contributor guide ↗</a><a href="https://github.com/bruscaj/open-collatz">GitHub</a></nav></footer>
</body>
</html>
`;
}
function buildLiterature(checkout,revision){
 if(!checkout||!/^[0-9a-f]{40}$/.test(revision||""))throw Error("Source checkout and full source commit SHA required");
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",maxBuffer:2*1024*1024,stdio:["ignore","pipe","pipe"]});
 if(git("rev-parse","--verify",revision+"^{commit}").trim()!==revision)throw Error("Source commit mismatch");
 const sources=new Map(),prefix="https://github.com/bruscaj/open-collatz/blob/"+revision+"/";
 function readSource(path){
  if(!sources.has(path)){
   const entry=git("ls-tree","-z",revision,"--",path).match(/^(100644|100755) blob [0-9a-f]{40}\t([^\0]+)\0$/);
   if(!entry||entry[2]!==path)throw Error("Missing regular Markdown source at "+revision+": "+path);
   sources.set(path,{markdown:git("show",revision+":"+path)});
  }
  return sources.get(path);
 }
 function resolveSourceLink(href){
  const target=sourceTarget(href),source=readSource(target.path);
  if(target.fragment!==undefined){
   source.headings??=headingIds(source.markdown);
   if(!source.headings.has(target.fragment))throw Error("Missing Markdown fragment at "+revision+": "+target.path+"#"+target.fragment);
  }
  return prefix+target.path+(target.fragment===undefined?"":"#"+encodeURIComponent(target.fragment));
 }
 for(const path of readingPaths)readSource("library/literature/"+path);
 readSource("docs/research-priorities.md");
 return renderLiterature(readSource(bibliographyPath).markdown,revision,resolveSourceLink);
}
export {parseBibliography,renderInline,renderLiterature,buildLiterature};
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [checkout,revision]=process.argv.slice(2);
 if(!checkout||!revision||!/^[0-9a-f]{40}$/.test(revision))throw Error("Usage: node tools/update-literature.mjs SOURCE_CHECKOUT FULL_COMMIT_SHA");
 writeFileSync(fileURLToPath(new URL("../literature.html",import.meta.url)),buildLiterature(checkout,revision));
}
