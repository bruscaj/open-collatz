# Ollama contribution validation — 29 November 2026

**Status: trial stopped; connection partially validated, contribution rejected.**
No mathematical result was accepted. No research source changed. No agent is
still running for this trial.

## Where and what

- Branch: `contribution/ollama-validation-20261129`; base public main `4546e26`.
- Task: [issue #5](https://github.com/bruscaj/open-collatz/issues/5), two independent
  phase-zero worked cases of the paired recurrence (e=1, b=-1, both parities).
- OpenCode 2.4.3 installed in a temporary directory; Ollama 0.20.5 already present.
- Cached `qwen3:1.7b`, Q4_K_M, digest
  `8f68893c685c3ddff2aa3fffce2aa60a30bb2da65ca488b61fff134a4d1730e7`.
- No cloud credentials, paid inference, or model download used.
- This small model's maximum context is 40,960, below Ollama's recommended 64k
  for OpenCode. This does **not** validate the quickstart's qwen3.5:9b model.

## Checkpoints

1. OpenCode's `read` tool read README.md. The initial run used CPU inference and
   4096 context tokens. It was stopped after roughly three minutes without a
   final summary. File access passed; completion did not.
2. The reviewer separately reproduced the existing baseline: **12166** cases.
3. Created `open-collatz-trial:latest` from the cached weights with `num_ctx=8192`,
   `num_predict=1200`, and temperature 0. `ollama ps` confirmed CPU/8192 context.
   The first launch omitted `:latest` and failed with `provider.no-route`; the
   exact tagged name reached inference. An explicit OpenCode output limit was
   also added during the run; an in-flight request retains its earlier settings.
4. The agent proposed incorrect v=2 inputs, outputs and next phase. It attempted
   three edits using invalid tool arguments, one targeting the proof source.
   Tool-schema validation rejected all three. A grep call completed, but there
   was no successful proof-source read in this task before those proposals.
5. The reviewer stopped the run. No candidate file or research edit was created.
   The configured policy also denied edits outside the candidate, but the failed
   calls do **not** independently demonstrate permission enforcement: schema
   validation rejected them first.
6. Initial bookkeeping under `contributions/` failed the release root allowlist.
   Receipts were moved here under the existing `verification/` root, without
   weakening that check. Archived prompts retain their original trial paths.

## Independent review

The rejected proposal said next phase 0 and gave `(x,y)=(5,7)` and `(6,10)` for
v=2. Neither satisfies the requested inputs for its parity. The correct two
cases follow directly from the normalized map, independently of the recurrence
implementation:

| s | Input pair | Direct outputs | Canonical next (phase,e,b) |
|---|---|---|---|
| 0 | (2v,6v-1) | (3v,3v) | (1,0,0) |
| 1 | (2v+1,6v+2) | (v+1,9v+3) | (1,2,-6) |

For v>=1 both inputs are positive. At phase 0, H[0]=0, so even z maps to 3z/2
and odd z maps to (z+1)/2. In the second row, 9v+3=9(v+1)-6. At v=2 the
outputs are (6,6) and (3,21), respectively.

These corrected calculations and `reviewer_check.py` are **reviewer-authored**,
not model output. Run from the repository root:

```sh
python3 verification/agent_trials/ollama-20261129/reviewer_check.py
```

It checks 512 concrete pairs against the signed physical map and normalization,
without importing the recurrence implementation. The result is finite evidence
for these examples, not global capture, a new theorem, a Lean proof or independent
human review.

## Receipts and next step

- `task.txt`: exact contribution assignment; original paths preserved.
- `smoke-config.json`, `task-config.json`: archived configurations, not active
  repository settings. The latter is the final configuration, including the
  output limit added during the task.
- `smoke-events.jsonl.gz`, `missing-tag-events.jsonl.gz`, `task-events.jsonl.gz`:
  original OpenCode events, including rejected tool inputs and errors.
- `reviewer-result.json`: independent finite-check result.

The practical next step is to repeat the same acceptance test with a larger
model and suitable context/hardware, or an explicitly configured OpenRouter
account. Require successful file reading, valid tool calls, correct worked
examples, and reviewer verification before expanding scope or allowing submission.
Do not present this small-model run as a successful autonomous math contribution.
