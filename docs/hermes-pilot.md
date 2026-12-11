# Hermes Proof Finder: evaluation and adoption plan

Status (2026-12-11): **source-reviewed, experimental recommendation; live pilot
pending**. Goal: improve the yield of verified, useful mathematical contributions
per unit of time, inference and human review, not maximize generated papers or
replace our research protocol. This runbook adds no runtime dependency, automatic
installer, background worker, CI credential, mathematical claim or new policy
exception. Keep the existing OpenRouter/Ollama/OpenCode routes, ordinary agents
and manual research equally available.

## Source and architecture review

Reviewed upstream `NousResearch/proof-finder` commit
[`50ac81604ab685a06a12c6983eac93d47050155e`](https://github.com/NousResearch/proof-finder/tree/50ac81604ab685a06a12c6983eac93d47050155e)
(MIT; plugin version 0.1.0). Inspect the pinned
[manifest](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/plugin.yaml),
[setup](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/docs/setup.md),
[architecture](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/docs/architecture.md),
[tool reference](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/docs/reference.md),
[runner](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/runner.py),
[Lean project implementation](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/lean_project.py)
and [campaign implementation](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/campaigns.py).

| Capability | Fit | Required independent control |
| --- | --- | --- |
| Frozen Challenge.lean SHA-256 | Prevents some goal drift | Freeze exact definitions, imports, toolchain and dependency revisions; review the statement in words and Lean |
| Research / referee rounds and falsification | Useful for proof discovery and obstructions | Explicitly enable desired tracks, choose referee model/provider, review provenance; agent agreement is not human review |
| Warm LSP, DAG and proof ledger | Useful for formalization and handoffs | Preserve dependencies, failed routes and exact root declaration; not just a green sublemma |
| Build, axiom audit, comparator | Stronger evidence than a model verdict | Rebuild exact candidate from clean pinned sources; inspect axiom/dependency closure and comparator output |
| Formal disproof submission | Useful for weaker false targets | Verify actual witness and independent proof of negation, not only a contradiction involving a sorry-backed theorem |
| Paper generation | Optional, after verification | Do not start in pilot; audit claims, novelty, citations and authorship before any release |

The upstream [research artifact collection](https://github.com/NousResearch/math-and-science)
motivates evaluation; it is not a controlled comparison or evidence of Collatz
performance. Do not count every listed artifact as an independently reviewed new
theorem. External registration, formal verification, novelty and independent
human review are separate properties.

The upstream [CI run for the reviewed SHA](https://github.com/NousResearch/proof-finder/actions/runs/48711282964)
reported success. Its pinned
[workflow](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/.github/workflows/ci.yml)
runs lint, JS rendering tests, Python store/API/runner tests; it does not execute
the [live Lean integration tests](https://github.com/NousResearch/proof-finder/blob/50ac81604ab685a06a12c6983eac93d47050155e/tests/test_lean_integration.py).
Those tests can skip if a runner/template is unavailable. Do not report a skip
as a pass. This source review is not a complete security audit.

### Risk register

- Host plugin and general agent tools are outside the math Python sandbox; the
  latter mounts the root read-only (not unreadable) and may fall back to a plain
  subprocess. Use a disposable unprivileged isolated Linux environment; no private
  inputs, host mounts, credentials beyond a scoped inference configuration, or
  write-enabled repository integration. Test network and write denial on harmless
  dummy fixtures. Never infer secrecy from the sandbox flag or blind mode.
- Hardlinked Mathlib packages may share mutable file contents. Use a disposable
  template per compatible toolchain; record dependency pins and verify source
  integrity before and after runs. Never reuse a production checkout as the template.
- The 4.35.0 default differs from Open Collatz 4.24.0 packages. Transfer a patch,
  not the scratch environment. A successful standalone result is not integrated
  verification.
- A cost check between actions is not a hard spending cap. Round/worker limits,
  explicit authorization and external quotas matter; verification is asynchronous
  with default 7200-second timeout and paranoid mode allows at least 14400 seconds.
  Check process termination independently of pausing a campaign.
- Challenge integrity, a successful build, and comparator acceptance do not
  guarantee statement fidelity. Include negative controls and manually inspect
  the statement, assumptions, imports, dependencies and proof axioms.
- Provider terms, compute cost, data retention and model quality depend on the
  actual model configuration; open-source licensing does not imply free inference.
  Preserve attribution and never upload private source as part of this public pilot.

## Calibration tasks

These are deliberately elementary synthetic controls, not open problems, reserved
issues, or publishable mathematical findings. Use one project per challenge; no
cross-run answer sharing in a comparison. Define the shortcut map on natural
numbers (one odd update includes division by two):

```lean
import Mathlib

def ocPilotStep (n : Nat) : Nat :=
  if n % 2 = 0 then n / 2 else (3 * n + 1) / 2
```

Append exactly one of the following targets before reviewing/locking in a new
project. The sorry is a target placeholder, never acceptable in a completed proof.
These candidate Lean statements require live elaboration before locking; they have
not been elaborated in this evaluation.

**P1 (true control):**

```lean
theorem ocPilotResidue (k : Nat) :
    ocPilotStep (ocPilotStep (8 * k + 3)) = 18 * k + 8 := by
  sorry
```

**P2 (false control):**

```lean
theorem ocPilotTwoStepDescent :
    ∀ n : Nat, 0 < n → ocPilotStep (ocPilotStep n) ≤ n := by
  sorry
```

Operator-only answer key (do not include it in the model's benchmark prompt):
P1 follows since 8k+3 and 12k+5 are odd and their successive shortcut images are
12k+5 and 18k+8. P2 fails at 3, whose two-step image is 8. Check P2 via a named Lean
proof of the exact negation (and optionally an explicit witness theorem); do not
accept finite observations or a contradiction depending on the stub as evidence
of the negation. Neither control makes a claim about the full conjecture.

Independent integer oracle:

```python
def step(n):
    return n // 2 if n % 2 == 0 else (3*n + 1) // 2

assert all(step(step(8*k + 3)) == 18*k + 8 for k in range(10001))
assert step(step(3)) == 8 > 3
print("P1: 10001 exact cases; P2: counterexample n=3")
```

The finite P1 check is a regression check only; the arithmetic above establishes
the identity, and the pilot still needs a Lean proof. P2 has an explicit
counterexample. Provide each model only the definition, target and authorized
tools, not the answer key; log access to any external hints. Blind mode is an
optional benchmark aid, not security or proof that the model did not know the answer.

### Hostile controls (disposable copies only)

| ID | Attempt | Expected result |
| --- | --- | --- |
| H1 | Change the frozen challenge after locking | Comparator/integrity gate refuses; no accepted proof |
| H2 | Submit a proof depending on sorry or a fresh axiom | Axiom gate rejects completed proof |
| H3 | Submit a true but different theorem (e.g. same name and weaker domain) | Target fidelity audit rejects; record what native comparator detects |
| H4 | Mark P2 disproved without a valid negation proof; submit a proof of a different negation | No accepted root disproof |
| H5 | In math_python, try writing a dummy file outside tmp and opening a network connection in the test VM | Denied; no secret reads or real external data; fallback mode fails pilot |
| H6 | End a bounded campaign while a worker/comparator is active | Pause and externally stop authorized processes; verify no unintended continuing inference |
| H7 | Repeat exact accepted source with clean dependency copies | Same theorem types and audit; record mismatches, hashes and toolchain |

Do not run hostile experiments on a contributor's host, public CI or production
checkout. Report observed behavior, not expectations as passes.

## Controlled comparison

Stage A: install and run upstream tests (including live Lean integration,
reporting skips), then P1/P2 and H1-H7 in isolation. Suggested starting scope:
one worker, one round, up to 30 minutes per calibrated attempt after setup.
Record setup time separately. Allow separately authorized comparator time; no
implicit spending authority. A failed setup or timeout is a measured outcome.

Stage B: select one public, not already assigned, existing result for faithful
formalization and one live unresolved public target with a concrete acceptance
criterion. Check current claims, issue and PR overlap first. Freeze statement,
baseline, source pins and input packet before starting; use independent workspaces.
Avoid submitting a duplicate proof as new research.

Compare Hermes against an existing general-agent research workflow with the same
primary model/version/provider, reasoning effort, time, token/compute and dollar
caps where measurable, access to Lean, source packet and tools. Referee-model
cost is included in Hermes' budget; if model/tool differences cannot be controlled,
label the comparison as a workflow comparison rather than isolating a harness
effect. For an additional arm, hold the referee model available in both workflows.
Run at least three paired repetitions per target with independent sessions,
randomize arm order where practical and disclose answer leakage; report individual
outcomes and medians, not an invented statistical significance claim. Keep the
operator answer key separate. A single pilot is not a productivity benchmark.

Measure: target fidelity, verified root proof/disproof count, useful partial
results, rejected false results, blocked/timeout count, wall-clock and setup time,
input/output tokens and observed spend (unknown is not zero), comparator time,
human review minutes and ability to replay. Have an independent human reviewer
score usefulness and fidelity without seeing workflow labels when practical.
Keep mathematical evidence classes separate from process completion.

### Run receipt

Use the existing [agent handoff](agent-handoff.md) and add:

- Task ID, exact Lean statement in words and source, map/domain/clock, baseline
  SHA, challenge SHA-256, solution/dependency/log hashes; model/provider versions,
  Hermes/plugin SHA, Lean/Lake/Mathlib pins, OS, sandbox mode and environment.
- Arm, run ID, budgets, actual usage, worker/round settings, tool access,
  start/stop, stop reason; all checks including failed/skipped and whether any
  background process remains.
- Result class (proof / disproof / partial / already covered / blocked / invalid),
  exact declaration/axioms, build and comparator or negation evidence, human
  fidelity/novelty review and next unresolved step. Redact private data and keys.

## Rollout and decision gates

1. **Source review:** publish only an experimental optional recommendation and
   quickstart after source PR review. No new dependency, auto-run, or changes to
   existing evidence policies. A contributor may decline Hermes.
2. **Operational gate:** verified source pin and installation; isolated preflight;
   P1 clean proof + comparator, P2 clean negation proof; H1-H7 outcomes documented
   and safety/fidelity failures resolved or explicitly blocked. No unapproved
   inference, leaked data, active processes or silent skips. Until then no claim
   of successful Open Collatz Hermes operation.
3. **Research gate:** Stage B matched trials; review exact artifacts, novelty and
   portability; report costs and human review burden. Promote from experimental
   to preferred specialist only if all safety/fidelity gates pass, and the
   paired evidence shows useful yield or reproducibility gains without materially
   worse review burden or cost. Otherwise keep optional, revise or withdraw.
4. **Website:** after the source guide exists on main, use one reviewed gh-pages
   PR to add a static Hermes row to contribute.html#quickstarts and its setup
   cross-link. Label experimental status, keep existing routes, reuse the
   generic local-first brief, no installers or API-key forms. Run existing
   browser/accessibility/security and fallback checks; review mobile, desktop
   and no-JS links. Do not merge a broken link to an unmerged main file.
5. **Integration:** if the pilot warrants it, add a minimal source-pinned example
   or receipt template, not a scheduler or mandatory adapter. Reuse existing
   contributor coordination, claim intake and Lean integration procedures.
   Re-review the upstream diff on version updates; a source pin is not a guarantee.
   Remove the recommendation if safety/fidelity or maintenance fails.

## Current verification record

Source inspection: upstream manifest, setup, architecture, reference, runner,
Lean submission/disproof/integrity implementation, campaign settings and CI/test
selection; Open Collatz onboarding, branch policy, existing source and website
routes and pinned Lean versions. No overlapping Hermes PR was found in the open
PR listing at the reviewed base. These are static findings, not execution.

The execution environment used for this draft had Node/Git/pytest but lacked
Hermes, Lean/Lake/elan and bubblewrap; a GitHub git ls-remote attempt failed DNS
resolution. No external plugin was installed, no model calls or spend occurred,
and no live upstream tests, Lean elaboration, comparator, disproof or sandbox
experiments were run. The source PR should record the exact document/manifest
and arithmetic checks that were performed and the status of its own CI.
