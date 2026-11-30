"use strict";

function revealSection() {
  const target = document.getElementById(location.hash.slice(1));
  const details = target?.closest("details.disclosure");
  if (details && !details.open) {
    details.open = true;
    target.scrollIntoView();
  }
}
window.addEventListener("hashchange", revealSection);
revealSection();
