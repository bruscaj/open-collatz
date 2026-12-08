"use strict";

const agentTaskDetails = {
  "17": {
    title: "Derive one three-arm recurrence on a common cylinder",
    sources: ["certificates/frontier/paired_recurrence/PROOF.md", "certificates/frontier/paired_recurrence/verify.py"],
    acceptance: "Choose and state one three-arm common binary cylinder for the fixed seven-step map. Derive BOTH vector children directly from the physical updates, state their legal parity and positivity conditions, and give a worked example showing why the arms cannot be treated independently. Label a derivation for one specified cylinder as such. Compare the two-arm restriction with the public pair baseline; do not present the pair checker as verification of three arms.",
    limit: "Do not claim a general multi-arm theorem, statistical independence, or global capture. A useful partial result can be one correct child formula plus the precise obstruction to the other."
  },
  "5": {
    title: "Independently check one perturbation recurrence case",
    sources: ["certificates/frontier/paired_recurrence/PROOF.md", "certificates/frontier/paired_recurrence/verify.py"],
    acceptance: "Derive one explicitly chosen transition from the two physical updates without calling or copying the baseline recurrence. Give phase, both input heights, parity, exponent, offset, any arm swap, predicted and observed outputs. A finite check supports only the cases checked. This is one contribution to issue #5, not completion of its whole requested coverage.",
    limit: "Do not infer all-seed capture or independence of trajectory arms. Do not submit only the unchanged baseline output as a new result."
  },
  "4": {
    title: "Check one two-clock basin reduction",
    sources: ["certificates/frontier/basin_frontier/PROOF.md", "certificates/frontier/basin_frontier/two_clock.py"],
    acceptance: "For t = 268435456v + 19 and u = 204073344v + 16, derive the 28-step and 7-step affine paths for integers v >= 0. Check every parity guard, positivity, common endpoint and phase, signed/normalized conversion, and u < t at the original launches. Either supply the whole-family derivation or identify the exact unresolved step. Checking v = 0 alone is only an example.",
    limit: "Label this an agent-assisted derivation or review. It does not satisfy the standing independent HUMAN review request, and does not settle global capture."
  },
  "3": {
    title: "Find or formalize the phase-two all-shrink identity",
    sources: ["certificates/frontier/basin_frontier/PROOF.md", "lean/frontier/lean-toolchain", "lean/frontier/Collatz/SevenStepCertificate"],
    acceptance: "First search for an existing declaration covering the phase-two cylinder z = 128q + 19, q >= 0, returning after seven shrink steps to q + 1 in phase two. If it exists, document the exact declaration and assumptions instead of duplicating it. Otherwise prove a small lemma in the pinned Lean 4.24.0 project. Report its file, exact statement, successful build and #print axioms output; disclose any extra shrink-step hypotheses.",
    limit: "No sorry, admitted statements, or new axioms. Do not weaken the target silently. Repeated laps and global capture are outside this task."
  }
};

function buildAgentBrief(task, minutes, submission) {
  const selected = agentTaskDetails[task];
  const program = task === "program";
  const target = program ? `Explore one Collatz-type question and prepare a small research-program proposal. Start with ${repo}/blob/main/docs/research-directions.md and ${repo}/blob/main/docs/propose-program.md. A new direction does not need to use the existing forcing or basin approaches.` : selected ? `${selected.title}\n${repo}/issues/${task}` :
    `Choose one useful open task from ${repo}/issues. For a first contribution, inspect the live good-first-issue filter and the contributor pilot #26. Prefer a small public-source task in literature, statement correspondence, proof review, reproduction, a missing Lean lemma, or software maintenance. Read comments and open PRs before choosing. Exclude tasks labeled "needs public baseline" until the required public inputs exist. A standing issue is an index: choose one concrete subtask, not its entire research program.`;
  const parts = [
    "OPEN COLLATZ — ONE AGENT CONTRIBUTION",
    "Target\n" + target,
    `Time budget: ${minutes} minutes, including setup, checks, and handoff. Work independently within this scope. Stop at the budget with useful evidence and a handoff even if the problem is unfinished.`,
    program ? "Before editing\nRead the current repository README, CONTRIBUTING and applicable AGENTS.md files. Search existing issues, PRs and sources for overlap. Use public sources and distinguish material actually inspected from search results or suggestions. Do not invent citations or claim novelty without evidence." : "Before editing\nRead the current repository README, CONTRIBUTING and applicable AGENTS.md files if present. Check that the issue is still open and inspect existing attempts and PRs. Do not duplicate completed work or claim an issue is available merely because it has no assignee. If someone is doing the same work, choose a genuinely non-overlapping subtask or report the overlap. Use public evidence only. If instructions or inputs are missing, report the gap rather than inventing them.",
    program ? "Workspace\nUse an isolated branch/worktree based on current upstream main and preserve existing user changes. Record the base commit and sources. A literature task does not need a fabricated executable baseline." : !selected ? "Workspace\nUse an isolated branch/worktree and preserve existing changes. Use current upstream main for research and repository documentation, or gh-pages for website work. Record the base commit. For historical evidence, reproduce its documented pinned revision in a separate checkout and check whether the statement or implementation changed on the chosen base branch." : "Workspace\nUse an isolated branch/worktree and preserve existing user changes. Use current upstream main for research and repository documentation, or gh-pages for website work. Record the chosen base branch and commit. If relevant and within budget, reproduce historical starter evidence in a separate checkout at the pinned baseline below. Otherwise inspect the exact source and report the checks not run. Check whether the statement or implementation changed on the chosen base branch. Do not reset the user's checkout to an old commit or overwrite another contributor's work.",
  ];
  if (selected) {
    const existing = {"3":"https://github.com/bruscaj/open-collatz/pull/33 and https://github.com/bruscaj/open-collatz/pull/30","4":"https://github.com/bruscaj/open-collatz/pull/31 and https://github.com/bruscaj/open-collatz/pull/30","5":"https://github.com/bruscaj/open-collatz/pull/32 and https://github.com/bruscaj/open-collatz/pull/30","17":"https://github.com/bruscaj/open-collatz/pull/90"};
    parts.push("Existing work\n" + existing[task] + "\n" + "This is a historical learning or review example, not an unclaimed implementation assignment. Inspect the current issue and existing PR evidence first. Return a scoped review, a genuine new discrepancy, or an already-covered/blocked report rather than duplicating a proof or checker. Do not execute code from a contributor branch merely because the historical example is listed.");
    parts.push("Historical reproduction baseline\n" + repo + "/tree/" + baselineRevision +
      "\nTool requirements and command:\n" + starterTasks[task].slice(0,3).join("\n"));
    parts.push("Starting files\n" + selected.sources.map(path => repo + (path === "lean/frontier/Collatz/SevenStepCertificate" ? "/tree/" : "/blob/") + baselineRevision + "/" + path).join("\n"));
    parts.push("Acceptance criterion\n" + selected.acceptance, "Scope boundary\n" + selected.limit);
  } else if (program) {
    parts.push("Acceptance criterion\nDefine one question, map and domain if applicable; link the relevant source and exact section; describe assumptions and what remains unknown. Suggest one small checkable task and report what you personally inspected. A proposal is not a proof, an accepted program, or an independent human review.");
  } else {
    parts.push("Selection checkpoint\nBefore editing, write down the chosen issue, one exact deliverable, public input files or source references, source revision, and the acceptance criterion. For executable work, record the base branch, baseline command and expected result. For literature or statement review, record the exact source section and scope; do not invent a command, require a checkout, or create a file change merely to submit a report. Select work that fits the budget. If no task is ready, return a short list of blockers and candidate subtasks instead of launching a broad proof search.");
  }
  parts.push("Evidence and checks\nReuse existing software and relevant checks. Distinguish a written argument, a finite exact check, a numerical observation, and a Lean-checked statement. Record the precise hypotheses and limits. For Lean changes, run the required clean build and axiom audit; never treat a skipped build as a pass. Do not weaken verification or modify historical evidence to make checks pass. Follow the repository manifest/update rules. An independent checker must not reuse the algorithm it is checking.");
  parts.push(submission === "draft" ?
    "Submission permission\nI authorize you to create or use MY fork, push this task's branch there, and open one DRAFT pull request to bruscaj/open-collatz against the chosen base branch after the scoped work and checks. Do this only if there is a substantive, in-scope repository change worth reviewing. Otherwise return a local report; do not manufacture an edit or open an empty or duplicate PR. Inspect existing PRs first and update the same draft if one already exists for this work. Do not push to upstream, merge, close issues, or post other messages. If GitHub authentication or fork access is unavailable, leave a local commit/diff and PR-ready text instead; never ask for tokens in chat." :
    program ? "Submission permission\nKeep the work local. Leave a proposal and sources for me to review; a file change is optional. Do not push, open a PR, comment, or close an issue. I will decide what to publish." :
    "Submission permission\nKeep the work local. Leave a review-ready report, or a focused diff and PR description if a meaningful change is justified. A file change is optional. Do not push, open a PR, comment, or close an issue. I will review the handoff and decide what to publish.");
  parts.push(program ? "Handoff\n1. Question, map and domain if applicable, and base commit.\n2. Sources, exact sections inspected, and any unverified leads.\n3. One useful next task, acceptance check, and known gaps.\n4. What was checked, including failed or skipped checks, and how AI was used.\n5. Local proposal and any diff, or the draft PR URL if authorized.\nAn agent's review is not independent human review. Do not present a proposal as an established result." : "Handoff\n1. Issue, subtask, and source commits.\n2. Outcome: already covered / reproduced / partial result / counterexample / implemented / blocked.\n3. Changed files and the exact claim supported.\n4. Commands and observed results, including failed or skipped checks.\n5. Assumptions, unresolved gaps, and one useful next step.\n6. Prior work and AI assistance; identify what a human should check.\n7. Local commit/diff, or the draft PR URL if authorized.\nAn agent's review is not independent human review. A useful handoff is preferable to an unsupported success claim. Do not mark a broad parent issue solved because one subtask is complete.");
  return parts.join("\n\n") + "\n";
}
