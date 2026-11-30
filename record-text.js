"use strict";

// Render common GitHub text structures using DOM nodes. HTML stays literal text.
function appendRecordInline(parent, source) {
  const pattern = /`([^`\n]+)`|\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g;
  let offset = 0;
  for (const match of source.matchAll(pattern)) {
    parent.append(source.slice(offset, match.index));
    const node = document.createElement(match[1] ? "code" : "a");
    node.textContent = match[1] || match[2];
    if (match[3]) node.href = match[3];
    parent.append(node);
    offset = match.index + match[0].length;
  }
  parent.append(source.slice(offset));
}

function renderRecordText(source) {
  const container = document.createElement("div");
  container.className = "record-description";
  const lines = source.split(/\r?\n/);
  let paragraph = [];
  let list;
  function flushParagraph() {
    if (!paragraph.length) return;
    const node = document.createElement("p");
    appendRecordInline(node, paragraph.join("\n"));
    container.append(node);
    paragraph = [];
  }
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (/^\s*```/.test(line)) {
      flushParagraph();
      list = null;
      const code = [];
      for (index++; index < lines.length && !/^\s*```/.test(lines[index]); index++) code.push(lines[index]);
      const pre = document.createElement("pre");
      const content = document.createElement("code");
      content.textContent = code.join("\n");
      pre.append(content);
      container.append(pre);
      continue;
    }
    const heading = /^#{1,6}\s+(.+)$/.exec(line);
    const item = /^\s*(?:([-*+])|\d+[.)])\s+(.+)$/.exec(line);
    if (!line.trim() || heading || item) flushParagraph();
    if (heading) {
      list = null;
      const node = document.createElement("h3");
      appendRecordInline(node, heading[1]);
      container.append(node);
    } else if (item) {
      const tag = item[1] ? "UL" : "OL";
      if (!list || list.tagName !== tag) {
        list = document.createElement(tag);
        const start = /^\s*(\d+)/.exec(line);
        if (tag === "OL" && start) list.start = Number(start[1]);
        container.append(list);
      }
      const node = document.createElement("li");
      appendRecordInline(node, item[2]);
      list.append(node);
    } else {
      list = null;
      if (line.trim()) paragraph.push(line);
    }
  }
  flushParagraph();
  return container;
}
