# Counterexample Structure catalogue

This static research-program view implements [#115](https://github.com/bruscaj/open-collatz/issues/115). Its source of truth is the ordinary-components target index and coverage matrix; it does not maintain a second registry.

## Canonical source and release gate

The catalogue is pinned to merged main revision `6d1e2554bc7b172d0342ccfd93704b8997675ad0`, which includes the source integration (#112), its follow-up (#114), and principal-program navigation (#117). The 139 target families and their two source blobs are byte-identical to the review preview. Source acceptance is for research material, not certification of its mathematical claims or independent review. For subsequent releases, check out the intended main revision in a separate local source worktree, then run from the Pages checkout:

```sh
node tools/build-counterexample-catalogue.mjs /path/to/reviewed-source --reviewed-source
python3 tools/update-site-data.py
npm test
```

Confirm the source revision is the accepted main snapshot, target fields and IDs agree, the preview marker is gone, the latest website base is reconciled, and current-head website checks pass. The reviewed-source flag is a maintainer assertion, not a mathematical review or branch-protection substitute. Do not use it to publish a draft source. To reproduce the historical review preview, check out `2fcfcf5cdd35802aaf7227224ab1546862397384` and use `--review-preview` instead.

The generator reads exact Git blobs, fails on incomplete/duplicate coverage joins or mismatched source revisions, escapes all data text, and produces a readable static list even without JavaScript. The browser only filters existing HTML; it makes no remote catalogue requests. Historical dispositions remain literal, not inferred proof rankings. Plain-text mathematical notation is preserved; no per-target evidence links are guessed from historical locators. Review program and contribution status separately.

## Bundled fallback refresh

The bundled `site-data.json` copies the latest complete scheduled snapshot available at preparation (2026-12-07T20:22:36.914750+00:00, source `ea1314f3f903a7905e9d50a9957c606fade1ff22`) byte-for-byte. The connector could not retrieve the contributors endpoint, so a new full CLI refresh was not possible. Do not mislabel this fallback as a post-integration snapshot; it is explicitly historical. The catalogue itself is generated from the merged main pin above and does not depend on the fallback. Live GitHub data and the scheduled newer snapshot remain preferred by the existing runtime.
