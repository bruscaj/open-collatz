"use strict";
(async () => {
  const list = document.querySelector("#contributors-list");
  const status = document.querySelector("#contributors-status");
  const render = rows => {
    const people = rows.filter(row => row && row.type === "User" && typeof row.login === "string" && /^[a-zA-Z0-9-]{1,39}$/.test(row.login));
    list.replaceChildren();
    for (const person of people) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = "https://github.com/" + person.login;
      link.textContent = "@" + person.login;
      item.append(link);
      list.append(item);
    }
    if (!people.length) { const item = document.createElement("li"); item.textContent = "No contributors to show yet."; list.append(item); }
  };
  try {
    const response = await fetch("https://api.github.com/repos/bruscaj/open-collatz/contributors?per_page=100", {signal: AbortSignal.timeout(5000)});
    if (!response.ok) throw new Error("GitHub unavailable");
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Invalid response");
    render(rows);
    status.textContent = "From GitHub · up to 100 accounts";
  } catch {
    try {
      const response = await fetch("site-data.json", {signal: AbortSignal.timeout(5000)});
      if (!response.ok) throw new Error("Snapshot unavailable");
      const snapshot = await response.json();
      if (!Array.isArray(snapshot.contributors)) throw new Error("No contributor snapshot");
      render(snapshot.contributors);
      status.textContent = "Saved GitHub snapshot · may be out of date";
    } catch {
      list.replaceChildren();
      const item = document.createElement("li"); item.textContent = "Contributors could not be loaded. Use the GitHub link below."; list.append(item);
    }
  }
})();
