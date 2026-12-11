# Hermes Agent + Proof Finder (experimental)

A recommended **optional specialist** for a precisely stated theorem, an existing
proof to formalize, or a conjecture to disprove. It is not the default for all
contributions and is not an Open Collatz dependency. General agents, direct Lean
work, computation and human review remain welcome. No live Open Collatz Hermes
campaign has been completed as of 2026-12-11. See the
[pilot and adoption criteria](../hermes-pilot.md).

## 1. Decide whether this fits your task

Read [AGENTS.md](../../AGENTS.md), the [contributor guide](../../.github/CONTRIBUTING.md)
and the [task checklist](../agent-task-checklist.md). Choose one public target and
check current issues, declarations, attempts and PRs for overlap. Specify the map,
domain, clock, phase, hypotheses and exact claim where relevant. A successful Lean
proof of a different statement is not a successful task.

Proof Finder coordinates statement drafting and locking, proof discovery,
counterexample attempts, Lean decomposition, and verification. It does not establish
novelty, guarantee discovery or provide independent human review. A second model
referee and falsification track must be configured/checked explicitly. Source-based
literature work and paper review still require our normal attribution and evidence
standards.

## 2. Prepare an isolated environment

Use an unprivileged disposable Linux VM or isolated WSL distribution with no
private repository, personal files, SSH/GitHub keys, mounted host directories,
unrelated connectors or production credentials. The plugin executes in its host
environment. Bubblewrap protects writes and network access for the mathematical
Python subprocess, but its read-only root mount can expose readable files; it is
not a confidentiality boundary for the host. Other agent tools and model calls
are not covered by that subprocess sandbox. On macOS the math subprocess can
fall back to weaker isolation; do not use that path for the initial verification
pilot. A local model avoids sending prompts to a hosted inference provider only
if all configured agents, referees and tools actually remain local.

Use only official [Hermes installation instructions](https://hermesagent.com/docs/)
and the [official marketplace listing](https://hermesagent.com/marketplace/proof-finder).
The reviewed upstream plugin manifest is version 0.1.0 and requires Hermes >=1.0.0,
Desktop and Gateway. The
[pinned upstream setup](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/docs/setup.md)
describes elan (Lean/Lake), ripgrep, bubblewrap and optional math/PDF tooling.

On Debian/Ubuntu/WSL, install the prerequisite tools in the disposable environment
after reviewing the upstream instructions. Set a separate Hermes home/workspaces
root and use a dedicated low-privilege model configuration with an explicit provider
budget. Do not enable publication permissions. Installation/downloads, setup,
paid inference, and any long-running campaign require your authorization.

For ordinary installation the upstream marketplace documents:

```sh
hermes plugins install proof-finder
```

For a reproducible pilot, prefer the reviewed commit rather than a moving install:
clone https://github.com/NousResearch/proof-finder, check out
`50ac81604ab685a06a12c6983eac93d47050155e`, inspect it, and follow the upstream documented local checkout
copy/symlink method in the dedicated Hermes home. Enable only this reviewed plugin.
Record the actual installed source SHA and Hermes version. Follow the upstream
validation and Gateway restart steps, using the actual plugin directory for
`hermes plugins validate "<hermes home>/plugins/proof-finder"`.
A successful validation is not a sandbox or proof test.

## 3. Initialize and check Lean

Open Proofs (/proofs) in Hermes Desktop, select Setup Mathlib, and inspect the
environment/runner readiness. The reviewed plugin defaults to
`leanprover/lean4:v4.35.0`. Open Collatz has both 4.24.0 and 4.35.0 workspaces.
Use a separate scratch Mathlib template for the pilot; record its resolved
`lean-toolchain`, `lake-manifest.json` and Mathlib revision. Do not point the
plugin at the maintained Open Collatz checkout: its workspaces hardlink dependency
files. Do not silently upgrade an existing package. Recheck any useful proof in
the exact destination package with its own pinned dependencies.

A minimal local preflight is:

```sh
hermes --version
elan --version
lean --version
lake --version
rg --version
bwrap --version
```

Run the Lean/Lake commands from the initialized scratch workspace. Record actual
versions and errors. Check that bubblewrap is functional, not merely installed;
a missing or unusable sandbox blocks this pilot. Use dummy files and no secrets
when testing isolation. Setup can be resource-intensive; do not assume a
30-minute first-task budget covers an initial toolchain/cache download.

## 4. Run one local attempt

Start with the [calibration tasks](../hermes-pilot.md#calibration-tasks), not the
full Collatz conjecture. In Proofs use Draft to review the exact statement, or New
Project with the agreed Challenge.lean. Confirm its meaning and non-vacuity before
locking; record its SHA-256, declaration names and dependencies. Placeholders in
the locked challenge are not proof evidence. Never change the target to manufacture
a success.

Choose one small local campaign with one worker and one round initially; enable
the disproof track for a falsification task if using research mode. Use the
operator's time, token and spending limits. The plugin supports round, parallelism
and cost settings, but its spend check is not a hard external cap. Use a provider
quota or an independently enforced budget and record actual costs; no paid calls
without explicit permission. Pause the campaign on exhaustion and check for
remaining worker or detached comparator processes; do not leave autonomous work
running. Comparator defaults can run for hours, so get a separate verification
budget or mark the verification pending. Do not start paper generation,
publishing or a second round by default.

## 5. Review evidence and hand off

Keep the result local. Report the frozen challenge, complete relevant Lean source,
dependencies, solution and log digests, declaration types, observed clean build,
axiom audit, comparator/disproof receipt and failures/skips. Require proof of the
original statement (or its negation), not just proof of an auxiliary lemma.
For a claimed completed proof, inspect transitive axioms and reject sorryAx,
unapproved axioms and compiler-trusting shortcuts; re-run the relevant checks in
a clean isolated environment. For a counterexample, record its concrete witness
and verify the exact negation, independently of a stubbed target.

Transfer only the scoped patch and source-linked evidence to the integration
owner; follow [branch policy](../branch-policy.md#final-integrated-verification)
and [the handoff template](../agent-handoff.md). Do not push worker branches,
publish manuscripts or register new claims automatically. A human must still
review the mathematical statement, provenance and scope. No unchanged calibration
exercise needs a public PR.
