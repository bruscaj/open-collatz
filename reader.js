"use strict";

const reader = document.querySelector("#paper-reader");
let paperModule;
let readerSession = 0;
let paperOpener;
const mobilePaper = matchMedia("(max-width:850px)");
function syncReaderAccess() {
  const modal = !reader.hidden && mobilePaper.matches;
  if (modal) {
    reader.setAttribute("role", "dialog");
    reader.setAttribute("aria-modal", "true");
    reader.setAttribute("aria-labelledby", "paper-name");
  } else {
    reader.removeAttribute("role");
    reader.removeAttribute("aria-modal");
    reader.removeAttribute("aria-labelledby");
  }
  for (const node of document.querySelectorAll("body > header, body > main, body > footer, body > .skip")) {
    node.inert = modal;
  }
  if (modal && !reader.contains(document.activeElement)) {
    document.querySelector("#close-paper").focus();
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
  if (reader.hidden || document.querySelector("#record[open]")) return;
  if (event.key === "Escape") {
    event.preventDefault();
    closePaper();
  }
  if (event.key !== "Tab" || !mobilePaper.matches) return;
  const controls = [...reader.querySelectorAll("button, input, select, a[href], [tabindex]")]
    .filter(node => !node.disabled && node.tabIndex >= 0 && node.getClientRects().length);
  const first = controls[0];
  const last = controls.at(-1);
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !reader.contains(active))) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && (active === last || !reader.contains(active))) {
    event.preventDefault();
    first?.focus();
  }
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
  document.querySelector("#paper-edition").textContent = link.dataset.edition || "Manuscript";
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
