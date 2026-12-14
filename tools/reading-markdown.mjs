// Source links and build-time mathematics for the two static topic readers.
import GithubSlugger from "github-slugger";
import katex from "katex";
import {tex} from "@mdit/plugin-tex";

function isSafeHttps(href){
 return /^https:\/\/[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]+)?(?:[/?#][^\s<>"\\]*)?$/.test(href)&&!/[\x00-\x1f\x7f]/.test(href);
}

function sourceTarget(href,sourcePath){
 const [path,rawFragment,...extra]=href.split("#");
 if(extra.length||(!path&&rawFragment===undefined)||(path&&!/^(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+\.md$/.test(path)))throw Error("Unsafe topic link: "+href);
 const parts=path?sourcePath.split("/").slice(0,-1):sourcePath.split("/");
 if(path)for(const part of path.split("/")){
  if(part===".."){if(!parts.length)throw Error("Source path outside repository: "+href);parts.pop();}
  else if(part!==".")parts.push(part);
 }
 let fragment;
 if(rawFragment!==undefined){
  try{fragment=decodeURIComponent(rawFragment);}catch{throw Error("Invalid source fragment: "+href);}
  if(!/^[\p{L}\p{M}\p{N}_-]+$/u.test(fragment))throw Error("Invalid source fragment: "+href);
 }
 return {path:parts.join("/"),fragment,local:!path};
}

function headingText(children){
 // These two guides use plain headings. Reject mathematical heading tokens
 // rather than dropping their content from the title, contents or anchor ID.
 if((children??[]).some(t=>t.type==="math_inline"||t.type==="math_block"))throw Error("Math in topic headings is unsupported; keep the expression in the body");
 return (children??[]).map(t=>t.type==="text"||t.type==="code_inline"?t.content:t.type==="image"?headingText(t.children):t.type==="softbreak"||t.type==="hardbreak"?"\n":"").join("");
}

function headingIds(markdown,markdownit){
 // Match the bibliography's heading policy: parsed plain text, one slugger
 // per document, and no claim to support arbitrary custom HTML id anchors.
 const tokens=markdownit({html:true,linkify:false,typographer:false}).parse(markdown,{}),slugger=new GithubSlugger(),ids=new Set();
 for(let i=0;i<tokens.length;i++)if(tokens[i].type==="heading_open"&&tokens[i+1]?.type==="inline")ids.add(slugger.slug(headingText(tokens[i+1].children)));
 return ids;
}

function addStaticMath(engine){
 let displayed=0;
 engine.use(tex,{
  delimiters:"dollars",allowInlineWithSpace:false,mathFence:false,
  render(content,displayMode){
   const strictIssues=[],errorColor="#cc0000";
   const math=katex.renderToString(content,{
    output:"mathml",displayMode,throwOnError:true,errorColor,
    strict(code,message){strictIssues.push(code+": "+message);return "error";},
    trust({command}){throw Error("Untrusted TeX command: "+command);},
    maxExpand:1000,maxSize:20,macros:{},globalGroup:false
   });
   // Some strict checks select behavior instead of throwing. KaTeX may also
   // reject an invalid URL before calling trust and return an error-color node.
   // Neither fallback is an acceptable published mathematical expression.
   if(strictIssues.length)throw Error("Invalid strict TeX: "+strictIssues.join("; "));
   if(math.includes('mathcolor="'+errorColor+'"'))throw Error("Rejected TeX command fallback");
   return displayMode?'<div class="topic-math" role="region" aria-label="Display equation '+(++displayed)+', scroll if needed" tabindex="0">'+math+"</div>\n":'<span class="topic-math-inline">'+math+"</span>";
  }
 });
 // Delimiter recognition belongs to the maintained parser. Before Markdown
 // merges escaped text with ordinary text, fail on unconsumed raw dollars.
 // A literal dollar in this mathematical guide must be escaped or in code.
 engine.core.ruler.before("text_join","complete_topic_math",state=>{
  const inspect=tokens=>{for(const token of tokens){
   if(token.type==="text"&&token.content.includes("$"))throw Error("Unparsed math delimiter: escape literal dollars or close the expression");
   if(token.children)inspect(token.children);
  }};
  inspect(state.tokens);
 });
}

export {isSafeHttps,sourceTarget,headingText,headingIds,addStaticMath};
