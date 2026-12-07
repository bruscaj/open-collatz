// Progressive enhancement: all data already exist in static HTML.
const panel = document.getElementById("catalogue-filters");
const search = document.getElementById("target-search");
const axis = document.getElementById("target-axis");
const disposition = document.getElementById("target-disposition");
const count = document.getElementById("catalogue-count");
const tracks = [...document.querySelectorAll(".catalogue-track")].map(section => ({
  section, rows: [...section.querySelectorAll(".catalogue-target")].map(node => ({
    node, text: node.textContent.toLowerCase(), axis: node.dataset.axis, disposition: node.dataset.disposition
  }))
}));
const total = tracks.reduce((n, t) => n + t.rows.length, 0);
function apply() {
  const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const {section, rows} of tracks) {
    let shown = 0;
    for (const r of rows) {
      const match = (!axis.value || r.axis === axis.value) &&
        (!disposition.value || r.disposition === disposition.value) &&
        words.every(word => r.text.includes(word));
      r.node.hidden = !match;
      if (match) shown++;
    }
    section.hidden = shown === 0;
    visible += shown;
  }
  count.textContent = visible === 0 ? "No matching targets. Clear or change the filters." : visible + " of " + total + " target families.";
}
function clear() {
  search.value = axis.value = disposition.value = "";
  apply();
}
search.addEventListener("input", apply);
axis.addEventListener("change", apply);
disposition.addEventListener("change", apply);
document.getElementById("target-reset").addEventListener("click", () => { clear(); search.focus(); });
function reveal() {
  const destination = document.getElementById(location.hash.slice(1));
  if (destination && destination.matches(".catalogue-target, .catalogue-track") &&
      (destination.hidden || destination.closest(".catalogue-track")?.hidden)) {
    clear();
    destination.scrollIntoView();
  }
}
window.addEventListener("hashchange", reveal);
panel.hidden = false;
apply();
reveal();
