"use strict";

// No source HTML, remote images, or plugin-generated HTML. markdown-it escapes
// text and attributes; the site's CSP supplies a separate script/network boundary.
const recordMarkdown = window.markdownit({html:false, linkify:false, typographer:false})
  .disable("image");
const recordFileBase = "https://github.com/bruscaj/open-collatz/blob/main/";
function recordLink(href, sourceUrl) {
  try {
    const address = new URL(href, href.startsWith("#") ? sourceUrl : recordFileBase);
    return ["https:", "http:"].includes(address.protocol) && !address.username && !address.password
      ? address.href : null;
  } catch { return null; }
}
recordMarkdown.validateLink = href => recordLink(href, recordFileBase) !== null;
recordMarkdown.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  tokens[index].attrSet("href", recordLink(tokens[index].attrGet("href"), env.sourceUrl));
  return renderer.renderToken(tokens, index, options);
};
function renderRecordText(source, sourceUrl = recordFileBase) {
  const container = document.createElement("div");
  container.className = "record-description";
  container.innerHTML = recordMarkdown.render(source, {sourceUrl});
  // Code blocks and tables may scroll independently of their parent panel.
  // A keyboard user needs to be able to focus them to scroll their contents.
  for (const block of container.querySelectorAll("pre, table")) {
    block.tabIndex = 0;
    if (block.tagName === "PRE") {
      block.setAttribute("role", "region");
      block.setAttribute("aria-label", "Code block");
    }
    block.addEventListener("keydown", event => {
      if (event.target !== block || block.scrollWidth <= block.clientWidth) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      block.scrollLeft += event.key === "ArrowRight" ? 40 : -40;
    });
  }
  return container;
}
