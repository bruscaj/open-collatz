"use strict";
// All entries are present in static HTML, independent of network availability.
const controls=document.getElementById("literature-controls"),query=document.getElementById("literature-search"),topic=document.getElementById("literature-topic"),clear=document.getElementById("literature-clear"),status=document.getElementById("literature-status"),empty=document.getElementById("literature-empty");
const normalize=value=>value.normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase();
const groups=[...document.querySelectorAll(".lit-topic")].map(section=>({section,refs:[...section.querySelectorAll(".lit-ref")].map(element=>({element,text:normalize(element.textContent)}))}));
function update(){const tokens=normalize(query.value).trim().split(/\s+/).filter(Boolean);let count=0,visibleGroups=0;for(const {section,refs} of groups){let visible=0;for(const {element,text} of refs){const match=(!topic.value||topic.value===section.id)&&tokens.every(token=>text.includes(token));element.hidden=!match;if(match)visible++;}section.hidden=visible===0;count+=visible;if(visible)visibleGroups++;}status.textContent=count+" reference"+(count===1?"":"s")+" across "+visibleGroups+" topical group"+(visibleGroups===1?"":"s")+".";empty.hidden=count!==0;}
function reset(){query.value="";topic.value="";update();}
query.addEventListener("input",update);topic.addEventListener("change",update);clear.addEventListener("click",()=>{reset();query.focus()});
function revealTarget(){const target=document.getElementById(location.hash.slice(1));if(target&&target.closest(".lit-topic")&&target.closest("[hidden]")){reset();target.scrollIntoView();}}
window.addEventListener("hashchange",revealTarget);controls.hidden=false;update();revealTarget();
