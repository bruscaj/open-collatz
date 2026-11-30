"use strict";

const selectedTask = document.querySelector("#agent-task");
const copyBrief = document.querySelector("#copy-brief");
const readBrief = document.querySelector("#agent-link");
const copyStatus = document.querySelector("#copy-status");
const defaultBrief = readBrief.getAttribute("href");
let briefRequest;

function getBrief(task) {
  briefRequest ??= fetch(defaultBrief).then(response => {
    if (!response.ok) throw new Error("Brief unavailable");
    return response.text();
  }).catch(error => {
    briefRequest = undefined;
    throw error;
  });
  return briefRequest.then(brief => [
    brief.replace(`${repo}/issues/5`, `${repo}/issues/${task}`),
    "Baseline checkout: " + repo + "/tree/" + baselineRevision,
    ...starterTasks[task],
    "Check the issue for existing attempts. If a check fails, record the command, input, actual output and first unresolved step."
  ].join("\n\n"));
}

function updateBriefLink() {
  copyStatus.hidden = true;
  readBrief.href = defaultBrief;
  readBrief.removeAttribute("download");
  readBrief.textContent = "Read example brief";
  const task = selectedTask.value;
  getBrief(task).then(brief => {
    if (selectedTask.value === task) {
      readBrief.href = `data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`;
      readBrief.download = `open-collatz-issue-${task}.txt`;
      readBrief.textContent = "Download brief";
    }
  }).catch(() => {
    readBrief.removeAttribute("download");
    readBrief.textContent = "Read example brief";
  });
}

copyBrief.addEventListener("click", async () => {
  const task = selectedTask.value;
  let message;
  try {
    await navigator.clipboard.writeText(await getBrief(task));
    message = `Copied the brief for issue #${task}.`;
  } catch {
    message = "Clipboard access is unavailable. Use the brief link.";
  }
  if (selectedTask.value !== task) return;
  copyStatus.hidden = false;
  copyStatus.textContent = message;
});
selectedTask.addEventListener("change", updateBriefLink);
updateBriefLink();

let classicalValue = 7;
document.querySelector("#orbit-next").addEventListener("click", () => {
  classicalValue = classicalValue % 2 ? 3 * classicalValue + 1 : classicalValue / 2;
  document.querySelector("#classical-trace").append(" → " + classicalValue);
  document.querySelector("#orbit-next").disabled = classicalValue === 1;
});
document.querySelector("#orbit-reset").addEventListener("click", () => {
  classicalValue = 7;
  document.querySelector("#classical-trace").textContent = "7";
  document.querySelector("#orbit-next").disabled = false;
});
