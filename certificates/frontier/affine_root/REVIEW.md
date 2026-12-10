# Independent affine-root review: contributor integration

Gabriel Lignelli contributed the independent checker implementations in
[PR #119](https://github.com/bruscaj/open-collatz/pull/119) and the corresponding
[issue #13](https://github.com/bruscaj/open-collatz/issues/13) review. His source
revision is `8830a48c395e9235a73bb07979f9e7a3cf941690`; his contribution discloses Claude/Freehand assistance
and that no independent human review has yet been performed. Reuse follows the
repository LICENSE. Maintainer-side guard, boundary and CI changes are
AI-assisted integration edits, not a new mathematical byline.

The three checkers concern the fixed seven-phase forced model in [PROOF.md](PROOF.md),
not ordinary Collatz. The 31-class link bank includes the assumed class 17.
The scripts check supporting identities, conditional dependencies, block
descents and bounded experiments. They do not establish the universal
residual `P(n) iff P(27n-22)`, or upgrade REL-23.

Run from this directory using normal Python and again with `python3 -O`:

```sh
python3 independent_review.py --samples 64
python3 block_partition.py
python3 full_review.py --capture-bound 300 --laps 8 --search-bound 100000
python3 test_review_controls.py
```

The release verifier runs these commands in full/all mode (both optimization
settings). The experiment is inclusive, `1 <= n <= 100000`; its first-return
classification must reproduce the reported counts 5894, 7770, 967, 732, 270.
These are pointwise finite observations, not additional certified whole-ray
coverage. Reaching the capture cap is unresolved and fails required sample
checks. The hostile controls exercise the guard checks and the parameter-zero
capture helper even though the submitted partition has no such exceptions.

The pinned contributor report and the independent maintainer table replay are
linked in the original PR. This record does not certify that the integrated
candidate has passed CI; refer to the exact candidate's verification receipt.
