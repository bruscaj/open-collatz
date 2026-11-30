"use strict";

const movedSections = {
  "problems": "research.html",
  "problems-title": "research.html",
  "trajectory-comparison": "research.html",
  "plot-title": "research.html",
  "orbit": "research.html",
  "compare-orbit": "research.html",
  "orbit-step": "research.html",
  "orbit-note": "research.html",
  "papers": "papers.html",
  "papers-title": "papers.html",
  "forum": "forum.html",
  "forum-title": "forum.html",
  "forum-status": "forum.html",
  "forum-threads": "forum.html",
  "contribute": "contribute.html",
  "contribute-title": "contribute.html",
  "first-orbit": "contribute.html",
  "classical-trace": "contribute.html",
  "orbit-next": "contribute.html",
  "orbit-reset": "contribute.html",
  "paths": "contribute.html",
  "agent-briefs": "contribute.html",
  "agent-task": "contribute.html",
  "copy-brief": "contribute.html",
  "agent-link": "contribute.html",
  "copy-status": "contribute.html",
  "about": "contribute.html"
};
function followOldLink() {
  const id = location.hash.slice(1);
  if (Object.hasOwn(movedSections, id)) location.replace(movedSections[id] + location.search + location.hash);
}
window.addEventListener("hashchange", followOldLink);
followOldLink();

const oldAddress = new URL(location.href);
const view = oldAddress.searchParams.get("view");
if (["issues", "claims", "pulls", "releases", "activity"].includes(view) && !Object.hasOwn(movedSections, location.hash.slice(1))) {
  oldAddress.searchParams.delete("view");
  const destination = new URL(view === "activity" ? "./" : view + ".html", oldAddress);
  destination.search = oldAddress.search;
  destination.hash = oldAddress.hash;
  location.replace(destination);
}
