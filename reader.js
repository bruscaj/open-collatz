"use strict";

const reader = document.querySelector("#paper-reader");
let paperModule;
let readerSession = 0;
let paperOpener;
const mobilePaper = matchMedia("(max-width:850px)");
function syncReaderAccess() {
  for (const node of document.querySelectorAll("body > header, body > main, body > footer, body > .skip")) {
    node.inert = !reader.hidden && mobilePaper.matches;
  }
}
mobilePaper.addEventListener("change", syncReaderAccess);
function closePaper() {
  reader.hidden = true;
  document.body.classList.remove("reading");
  readerSession++;
  paperModule?.clear();
  syncReaderAccess();
  paperOpener?.focus();
}
document.querySelector("#close-paper").addEventListener("click", closePaper);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !reader.hidden && !document.querySelector("#record[open]")) closePaper();
});
document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || link.id === "paper-tab" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  const directory = new URL("./pdf/", location.href);
  if (url.origin !== directory.origin || !url.pathname.startsWith(directory.pathname) || !url.pathname.endsWith(".pdf")) return;
  event.preventDefault();
  const sourceDialog = link.closest("dialog[open]");
  if (sourceDialog) {
    sourceDialog.close();
    paperOpener = document.activeElement;
  } else {
    paperOpener = link;
  }
  reader.hidden = false;
  document.body.classList.add("reading");
  syncReaderAccess();
  const card = [...document.querySelectorAll(".manuscript-card")].find(card => [...card.querySelectorAll("a")].some(a => a.href === link.href));
  document.querySelector("#paper-name").textContent = card?.querySelector("h3").textContent || "Research paper";
  document.querySelector("#paper-edition").textContent = link.textContent.includes("Citable") ? "Citable release · November 2026" : "Working draft · November 2026";
  document.querySelector("#paper-tab").href = link.href;
  const session = ++readerSession;
  document.querySelector("#paper-status").textContent = "Loading manuscript…";
  import("./paper-reader.mjs?v=continuous-toc-2").then(module => {
    if (session !== readerSession) return;
    paperModule = module;
    module.openPaper(link.href);
  }).catch(() => {
    if (session === readerSession) document.querySelector("#paper-status").textContent = "The reader could not load. Use Open PDF above.";
  });
  document.querySelector("#close-paper").focus();
});
