(() => {
  const repository = "https://github.com/bruscaj/open-collatz/discussions/";
  const status = document.querySelector("#forum-status");
  const threads = document.querySelector("#forum-threads");

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function body(text) {
    const paragraph = element("p", text, "forum-body");
    paragraph.tabIndex = 0;
    return paragraph;
  }

  function comment(entry, nested = false) {
    const block = element("blockquote", "", nested ? "forum-reply" : "");
    block.append(element("small", entry.author?.login || "Former contributor"),
      body(entry.bodyText || "(See attachment on GitHub.)"));
    return block;
  }

  function thread(item) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const count = item.comments.totalCount;
    summary.append(element("strong", item.title), element("small",
      item.category.name + " · " + count + (count === 1 ? " comment" : " comments")));
    details.append(summary, element("small", "Opened by " + (item.author?.login || "a former contributor")),
      body(item.bodyText || "(See full post on GitHub.)"));
    for (const entry of item.comments.nodes) {
      details.append(comment(entry));
      for (const reply of entry.replies.nodes) details.append(comment(reply, true));
    }
    const link = element("a", "Read the full thread or reply on GitHub ↗");
    link.href = repository + Number(item.number);
    details.append(link);
    return details;
  }

  async function loadForum() {
    try {
      let items;
      try {
        // Workflow commits are readable here without a separate Pages deployment.
        const response = await fetch("https://raw.githubusercontent.com/bruscaj/open-collatz/gh-pages/forum.json",
          {signal: AbortSignal.timeout(4000)});
        if (!response.ok) throw new Error("Latest snapshot unavailable");
        items = await response.json();
        if (!Array.isArray(items)) throw new Error("Invalid snapshot");
      } catch {
        const response = await fetch("forum.json", {signal: AbortSignal.timeout(5000)});
        if (!response.ok) throw new Error("Published snapshot unavailable");
        items = await response.json();
      }
      threads.replaceChildren(...items.map(thread));
      status.textContent = items.length
        ? "Saved discussions. Open a thread to read it; GitHub may have newer replies."
        : "No discussions are saved here yet. See GitHub for current threads or start a discussion.";
    } catch {
      status.textContent = "The latest threads couldn’t be loaded. You can browse the forum on GitHub.";
    }
  }
  loadForum();
})();
