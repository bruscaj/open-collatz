"use strict";

const selectedTask = document.querySelector("#agent-task");
const copyBrief = document.querySelector("#copy-brief");
const readBrief = document.querySelector("#agent-link");
const copyStatus = document.querySelector("#copy-status");
const budget = document.querySelector("#agent-budget");
const submission = document.querySelector("#agent-submission");
const preview = document.querySelector("#agent-preview");
const requestedTask = new URLSearchParams(location.search).get("task");
if ([...selectedTask.options].some(option => option.value === requestedTask)) selectedTask.value = requestedTask;

function updateBrief() {
  const brief = buildAgentBrief(selectedTask.value, budget.value, submission.value);
  preview.value = brief;
  copyBrief.disabled = false;
  readBrief.href = `data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`;
  readBrief.download = `open-collatz-${selectedTask.value}-brief.txt`;
  readBrief.textContent = "Download brief";
  copyStatus.hidden = true;
}
copyBrief.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preview.value);
    copyStatus.textContent = "Copied. Paste this into your coding agent.";
  } catch {
    document.querySelector("#brief-preview").open = true;
    preview.focus();
    preview.select();
    copyStatus.textContent = "Select and copy the brief below, or download it.";
  }
  copyStatus.hidden = false;
});
for (const control of [selectedTask, budget, submission]) control.addEventListener("change", updateBrief);
updateBrief();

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

/* Carry a stable claim identifier from the result catalogue; never interpret
   query-string content as markup or a destination URL. */
const contextParams = new URLSearchParams(location.search);
const requestedClaim = contextParams.get("claim");
const requestedRevision = contextParams.get("revision");
if (requestedClaim && /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/.test(requestedClaim)) {
  const claimLink = document.querySelector("#claim-context-link");
  claimLink.textContent = requestedClaim;
  claimLink.href = "claims.html?record=" + encodeURIComponent(requestedClaim) + "#workspace";
  document.querySelector("#claim-context").hidden = false;
  const draft = document.querySelector("#review-draft");
  const hasRevision = /^[0-9a-f]{40}$/.test(requestedRevision || "");
  draft.value = draft.value.replace("Review target: claim ID and exact statement or proof step",
    "Review target: " + requestedClaim + " — [exact statement or proof step]");
  if (hasRevision) {
    const revisionLink = document.querySelector("#claim-revision-link");
    revisionLink.textContent = requestedRevision;
    revisionLink.href = "https://github.com/bruscaj/open-collatz/blob/" + requestedRevision + "/claims.json";
    document.querySelector("#claim-context-revision").hidden = false;
    document.querySelector("#claim-context-unpinned").hidden = true;
    draft.value = draft.value.replace("Source revision: full commit SHA and file/declaration",
      "Source revision: " + requestedRevision + " — [file/declaration]");
  }
}
