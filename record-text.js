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
  return container;
}
