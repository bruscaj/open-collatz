"use strict";

function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  let parent = target;
  let opened = false;
  while (parent) {
    if (parent.matches("details.disclosure") && !parent.open) {
      parent.open = true;
      opened = true;
    }
    parent = parent.parentElement;
  }
  if (opened) target.scrollIntoView();
}
window.addEventListener("hashchange", revealSection);
document.addEventListener("click", event => {
  const link = event.target.closest("a[href]");
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const target = new URL(link.href);
  if (target.origin !== location.origin || target.pathname !== location.pathname ||
      target.search !== location.search || !target.hash) return;
  const destination = document.getElementById(target.hash.slice(1));
  // Safari may leave focus on the document after following a fragment to an
  // opened disclosure. Move keyboard users to its summary explicitly.
  if (event.detail === 0 && destination?.matches("details.disclosure")) {
    event.preventDefault();
    if (location.hash !== target.hash) location.hash = target.hash;
    revealSection();
    destination.scrollIntoView({block:"start"});
    destination.querySelector(":scope > summary")?.focus({preventScroll:true});
  } else if (target.hash === location.hash) {
    revealSection();
  }
});
revealSection();
