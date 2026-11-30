# Project-wide research overview

The canonical overview is [the root PDF](../../paper.pdf) and [editable source](../../paper.tex). It introduces the project and includes existing research updates and registers. Its summaries await independent human review.

From the repository root, install `latexmk` and `pdflatex` with the standard LaTeX packages, then run `make paper` (or `make overview`). The isolated build checks repository links, references, and overflow and writes the root PDF. It also refreshes `overview.pdf` and `overview.tex` here as compatibility copies for existing links. Use `python3 scripts/build_overview.py --output /tmp/open-collatz-overview.pdf` for a separate artifact. CI checks that both copies match and the PDF carries the combined source hash. The marker catches ordinary stale-source changes; it is not proof of PDF content identity. Different TeX distributions can produce different bytes.

After modifying the overview, inspect its pages and proof-status wording against the linked sources, run `python3 scripts/refresh_manifest.py`, and request independent human review. The separate [periodic-forcing manuscript](../periodic_forcing/paper.pdf) has its own build.
