# Official LEVER Appendix D replay — 2 December 2026

## Result

The unchanged author-provided `code/Lemma1.lean` from **LEVER: Adaptive Cost-Aware Proof Search Over AND/OR Graphs**, arXiv **2610.11862v1**, compiled successfully with the already installed Lean **4.33.1**. A separate import inspection succeeded and reported that `Lever.lemma1_exact_values`, `Lever.backup_sound`, and `Lever.backup_le` depend on exactly **`propext` and `Quot.sound`**. The main theorem has no `sorryAx` dependency.

This is an executed check of the paper's theoretical appendix lemma. It does not reproduce the adaptive search implementation, LLM expansions, cost predictions, PutnamBench experiments, or claimed comparative results.

## Primary provenance and licence

- [Exact v1 abstract](https://arxiv.org/abs/2610.11862v1)
- [Exact v1 HTML, Listing 6](https://arxiv.org/html/2610.11862v1#LST6)
- [Exact v1 official source archive](https://arxiv.org/src/2610.11862v1)
- Authors: Nihal Jain, Shuangjie Yao, Begum Cicekdag, Zhuo Zhang, Suman Jana.
- The abstract page identifies the paper's licence as [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). There is no separate software `LICENSE` file in this v1 archive; no independently released software licence has been confirmed. This receipt does not infer one.
- Archive: 111,807 bytes; SHA-256 `8b5d825217ddce70decbb30bf1cc910929938b925b5fa83840fb2326072a7c09`.
- Extracted member: `code/Lemma1.lean`; 8,991 bytes, 220 lines; SHA-256 `5f8beaa575288f206ead422d9528f24570c6d8354882c85dda8e41349b931a18`.
- The source archive member is byte-identical to the downloadable base64 code in the HTML Listing 6. No source bytes were edited before or after execution.

The complete file was inspected before execution. It consists of core Lean definitions and proofs, with no imports of Mathlib, no external process or file IO commands, and no added axiom declarations. The unchanged source and inspection are preserved here as `Lemma1.lean.txt` and `Inspect.lean.txt`, respectively. `Inspect.lean` is a separate local inspection file that imports the compiled author module and prints its type, axioms and hypothesis structures.

## Toolchain and commands

Observed version:

```text
Lean (version 4.33.1, x86_64-unknown-linux-gnu, commit 819816b2e0a3bf405af45ae5c7af2491d8f5bee6, Release)
```

Lean binary SHA-256: `e8baaa71855a616dc351028f3ad2200051b0671f423a1696a100e809302d5550`.

The `.lean.txt` extensions keep the archival evidence outside the maintained Lean projects. Copy these unchanged bytes into a separate scratch directory and select a reviewed, already installed 4.33.1 binary:

```sh
# From the repository root; set LEAN_BIN to an absolute Lean 4.33.1 executable.
scratch="$(mktemp -d)"
cp research/state/lever/rehearsal-20261202/Lemma1.lean.txt "$scratch/Lemma1.lean"
cp research/state/lever/rehearsal-20261202/Inspect.lean.txt "$scratch/Inspect.lean"
cd "$scratch"
"$LEAN_BIN" --version
printf '5f8beaa575288f206ead422d9528f24570c6d8354882c85dda8e41349b931a18  Lemma1.lean\n' | sha256sum -c -
"$LEAN_BIN" -o Lemma1.olean Lemma1.lean
LEAN_PATH="$PWD" "$LEAN_BIN" Inspect.lean
```

The exact source compilation exited 0 in approximately 1.93 seconds with empty stdout/stderr. Inspection exited 0 in approximately 0.29 seconds with empty stderr. Exact argv, timestamps, durations and captured output are in `compile.json` and `inspect.json`; `receipt.json` links the evidence. No dependencies were installed for this replay.

The paper's experimental setup describes Lean 4.31.0 for PutnamBench. It gives no separate version pin for this standalone appendix file. This receipt records compatibility of the untouched appendix file with our existing 4.33.1 runtime, not the paper's benchmark environment.

## Checked statement and assumptions

```lean
@Lever.lemma1_exact_values :
  ∀ {N : Type} {G : Lever.Graph N} {V : N → Option Nat},
    Lever.IsBackup G V → ∀ (n : N),
      (∀ (k : Nat), V n = some k ↔
        Lever.Sol G n k ∧ ∀ (k' : Nat), Lever.Sol G n k' → k ≤ k') ∧
      (V n = none ↔ ∀ (k : Nat), ¬ Lever.Sol G n k)
```

The display above suppresses printer universe annotations only; `inspect.stdout.txt` preserves the exact Lean output. `G` has finitely listed children and a natural-number rank strictly decreasing on every edge, so it is acyclic. Edge costs are natural numbers. `V` is assumed to satisfy the AND-sum and OR-min backup equations. The result says that a finite backed-up value is precisely a realized minimum solution cost, and `none` means no solution exists. Shared nodes contribute once per occurrence in the solution's tree unfolding. These hypotheses and definitions are part of the original author file, not additions for this replay.

## Search implementation availability

A bounded primary-source check of the exact v1 paper, [the first author's research page](https://nihaljn.github.io/research/), [homepage](https://nihaljn.github.io/) and linked [GitHub account](https://github.com/nihaljn) did not confirm an official public runnable LEVER search/reproduction repository. The author research entry links the paper only. The source archive contains the paper, figures and the appendix Lean proof, not the search implementation. GitHub links in the paper reference a NearAI baseline and a separate Leanstral report. A complete owner-repository listing and a GitHub title search likewise yielded no author-confirmed implementation; this is a bounded availability finding, not proof that no release exists elsewhere.

The next step toward algorithm reproduction is an official author-linked implementation and licence, followed by inspection of its pinned environment and a bounded native entrypoint. This receipt supplies no substitute search code, and no author outreach, hosted execution, paid API, remote task, identity or token was used.

## Credit and review

The mathematical statement, definitions and proof are the paper authors' work. No source edit or independent proof discovery is attributed to Open Collatz. GPT-6 Astra Pro performed the local extraction, source comparison, inspection, compilation, axiom inspection and evidence recording; it authored only the separate inspection commands and notes. No independent human review is recorded. This optional experiment does not add a new result to the Collatz claim catalogue or the maintained Lean theorem inventory.
