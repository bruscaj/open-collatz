# Counterexample Structure catalogue

This static research-program view implements [#115](https://github.com/bruscaj/open-collatz/issues/115). Its source of truth is the ordinary-components target index and coverage matrix; it does not maintain a second registry.

## Review preview and release gate

The initial draft HTML is generated from public integration candidate `2fcfcf5cdd35802aaf7227224ab1546862397384`, not released main. **Do not merge/deploy this preview.** Once #112 clears the source acceptance gates, check out the actual reviewed main revision in a separate local source worktree, then run from the Pages checkout:

```sh
node tools/build-counterexample-catalogue.mjs /path/to/reviewed-source --reviewed-source
python3 tools/update-site-data.py
npm test
```

Confirm the source revision is the accepted main snapshot, target fields and IDs agree, the preview marker is gone, the latest website base is reconciled, and current-head website checks pass. The reviewed-source flag is a maintainer assertion, not a mathematical review or branch-protection substitute. Do not use it to publish a draft source. To reproduce the current preview, check out its exact source pin and use `--review-preview` instead.

The generator reads exact Git blobs, fails on incomplete/duplicate coverage joins or mismatched source revisions, escapes all data text, and produces a readable static list even without JavaScript. The browser only filters existing HTML; it makes no remote catalogue requests. Historical dispositions remain literal, not inferred proof rankings. Plain-text mathematical notation is preserved; no per-target evidence links are guessed from historical locators. Review program and contribution status separately.
