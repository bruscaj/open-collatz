// Check the generated reading pages without writing or fetching.
import {execFileSync} from "node:child_process";
import {readFileSync} from "node:fs";
import {createRequire} from "node:module";
import {join,resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {buildLiterature} from "./update-literature.mjs";
import {renderTopic} from "./update-stopping-reading.mjs";
import {buildComponent,componentPath} from "./update-component-reading.mjs";

const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
const siteRoot=fileURLToPath(new URL("../",import.meta.url));
const topicPath="library/topics/stopping-times-and-descent.md";
const fullSha=/^[0-9a-f]{40}$/;

function mainAttribute(html,name){
 const tags=[...html.matchAll(/<main\b[^>]*>/g)];
 if(tags.length!==1)throw Error("Expected exactly one main element");
 const matches=[...tags[0][0].matchAll(new RegExp('(?:^|\\s)'+name+'="([^"]*)"','g'))];
 if(matches.length!==1)throw Error("Expected exactly one "+name+" attribute");
 return matches[0][1];
}

function checkReadingPublication(checkout,directory=siteRoot){
 if(!checkout)throw Error("An accepted main source checkout is required");
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{encoding:"utf8",maxBuffer:2*1024*1024,stdio:["ignore","pipe","pipe"]});
 // Freeze the accepted baseline once. CI supplies canonical main; local callers
 // are responsible for supplying that checkout, not an unaccepted feature head.
 const accepted=git("rev-parse","--verify","HEAD^{commit}").trim();
 if(!fullSha.test(accepted))throw Error("Invalid accepted source revision");
 const results=[];
 for(const file of ["literature.html","stopping-descent.html","component-populations.html"]){
  const actual=readFileSync(join(directory,file)),html=actual.toString("utf8");
  const revision=mainAttribute(html,file==="literature.html"?"data-literature-revision":"data-source-revision");
  if(!fullSha.test(revision))throw Error(file+": full source commit SHA required");
  if(git("rev-parse","--verify",revision+"^{commit}").trim()!==revision)throw Error(file+": source commit mismatch");
  try{git("merge-base","--is-ancestor",revision,accepted);}
  catch{throw Error(file+": source revision is outside accepted main history");}
  let expected,blob;
  if(file==="literature.html")expected=buildLiterature(checkout,revision);
  else if(file==="component-populations.html"){
   if(mainAttribute(html,"data-source-path")!==componentPath)throw Error(file+": unexpected source path");
   blob=mainAttribute(html,"data-source-blob");
   if(!fullSha.test(blob)||git("rev-parse",revision+":"+componentPath).trim()!==blob)throw Error(file+": source blob mismatch");
   expected=buildComponent(checkout,revision);
  }
  else{
   if(mainAttribute(html,"data-source-path")!==topicPath)throw Error(file+": unexpected source path");
   blob=mainAttribute(html,"data-source-blob");
   if(!fullSha.test(blob)||git("rev-parse",revision+":"+topicPath).trim()!==blob)throw Error(file+": source blob mismatch");
   const rendered=renderTopic(git("show",revision+":"+topicPath),revision,blob,markdownit);
   for(const target of rendered.targets)git("cat-file","-e",revision+":"+target);
   expected=rendered.html;
  }
  // Compare bytes: decoding both sides as text could conceal malformed UTF-8.
  if(!actual.equals(Buffer.from(expected,"utf8")))throw Error(file+": generated content differs from its pinned source; regenerate and review the page");
  results.push({file,revision,...(blob?{blob}:{}),bytes:actual.length});
 }
 return {accepted_source:accepted,pages:results};
}

export {checkReadingPublication};
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [checkout,...extra]=process.argv.slice(2);
 if(!checkout||extra.length)throw Error("Usage: node tools/check-reading-publication.mjs ACCEPTED_MAIN_CHECKOUT");
 const result=checkReadingPublication(checkout);
 for(const page of result.pages)console.log("PASS "+page.file+" exactly matches source "+page.revision);
 console.log("Accepted source history: "+result.accepted_source);
}
