// Publish only the accepted component-population guide, from committed Git data.
import {execFileSync} from "node:child_process";
import {writeFileSync} from "node:fs";
import {createRequire} from "node:module";
import {resolve} from "node:path";
import {fileURLToPath,pathToFileURL} from "node:url";
import {renderTopic} from "./update-stopping-reading.mjs";
import {headingIds} from "./reading-markdown.mjs";

const markdownit=createRequire(import.meta.url)("../vendor/markdown-it/markdown-it.min.js");
const componentPath="library/topics/component-populations.md";
const fullSha=/^[0-9a-f]{40}$/;

function renderComponent(markdown,revision,blob){
 return renderTopic(markdown,revision,blob,markdownit,"components");
}

function buildComponent(checkout,revision){
 if(!checkout||!fullSha.test(revision||""))throw Error("Source checkout and full source commit SHA required");
 const git=(...args)=>execFileSync("git",["-C",checkout,...args],{maxBuffer:2*1024*1024,stdio:["ignore","pipe","pipe"]});
 const utf8=bytes=>new TextDecoder("utf-8",{fatal:true}).decode(bytes);
 if(utf8(git("rev-parse","--verify",revision+"^{commit}")).trim()!==revision)throw Error("Source commit mismatch");
 const sources=new Map();
 function readSource(path){
  if(!sources.has(path)){
   const entry=utf8(git("ls-tree","-z",revision,"--",path)).match(/^(100644|100755) blob ([0-9a-f]{40})\t([^\0]+)\0$/);
   if(!entry||entry[3]!==path)throw Error("Missing regular Markdown source at "+revision+": "+path);
   sources.set(path,{blob:entry[2],markdown:utf8(git("show",revision+":"+path))});
  }
  return sources.get(path);
 }
 const source=readSource(componentPath),rendered=renderComponent(source.markdown,revision,source.blob);
 for(const target of rendered.targets){
  const [path,fragment]=target.split("#"),linked=readSource(path);
  if(fragment!==undefined){
   linked.headings??=headingIds(linked.markdown,markdownit);
   if(!linked.headings.has(fragment))throw Error("Missing Markdown fragment at "+revision+": "+target);
  }
 }
 return rendered.html;
}

export {componentPath,renderComponent,buildComponent};
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [checkout,revision,...extra]=process.argv.slice(2);
 if(!checkout||!fullSha.test(revision||"")||extra.length)throw Error("Usage: node tools/update-component-reading.mjs SOURCE_CHECKOUT FULL_COMMIT_SHA");
 const html=buildComponent(checkout,revision);
 writeFileSync(fileURLToPath(new URL("../component-populations.html",import.meta.url)),html);
}
