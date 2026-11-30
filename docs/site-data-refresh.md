# Public website data snapshot

The website uses the public GitHub API for recent activity. Unauthenticated requests can hit an hourly limit, so it also keeps a dated snapshot. A separate `site-data` branch holds a second snapshot that can be refreshed without changing or redeploying `gh-pages`.

The [scheduled workflow](../.github/workflows/site-snapshot.yml) runs every four hours and can be run manually. It checks out trusted default-branch code, runs the publisher tests, reads public API data with the Actions token, and updates only `site-data.json` on the data branch. The publisher reads the existing file's blob SHA before fetching: a conflicting write fails rather than silently overwriting it. It never creates or resets the branch. A failed fetch or invalid response leaves the previous snapshot intact. The raw GitHub URL may be cached for several minutes.

The site must separately include support for choosing the newer valid snapshot; until that change is deployed, it uses only the bundled copy. Both sources retain their capture time. This is a fallback for API failures, not a live stream or proof that any research claim is verified. GitHub Actions can delay or skip scheduled runs, so the timestamp remains important.

Maintainer commands:

```sh
python3 -m unittest discover -s scripts -p test_refresh_site_snapshot.py
python3 scripts/refresh-site-snapshot.py             # preview; no write
python3 scripts/refresh-site-snapshot.py --execute   # explicit data-branch write
```

The final command requires `gh` authentication with repository write access. It does not refresh the `gh-pages` branch or trigger a Pages deployment. For the bundled fallback, use the existing website checkout's `tools/update-site-data.py` before publishing the site.
