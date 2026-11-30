# Research papers

Start with the [project-wide research overview](overview/overview.pdf) ([source](overview/overview.tex), [build instructions](overview/README.md)). It organizes the programs and selected results and links to the complete records; its summaries await independent human review.

These manuscripts have different scopes and evidence. See each paper for authorship and disclosures. The M4, R8, and R9 candidates remain open for independent human review. The run-length-only O3′ package has source-pinned machine verification in its stated scope, with human review still open. The [periodic-forcing paper](../paper.pdf) covers periodic forcing and basin structure; see its [program guide](../docs/general/periodic-forcing.md). It is one paper within Open Collatz, not a survey of the entire project.

| Draft | Mathematical development | Limit |
| --- | --- | --- |
| [Finite-information Syracuse potentials](finite_information_lyapunov/README.md) | Literal odd-seed density at every fixed finite depth, inverse-depth rate, and exact depth-one infimum/nonattainment | Source-pinned checks cover the depth-one results, finite-depth density, inverse-depth rate, and certified finite-depth brackets. Closed formulas at higher depths and sharp constants remain open. |
| [Near-extremal word entropy](arithmetic_bridge_pressure/README.md) | Source/depth correspondence, large-tilt pressure, matching entropy lower bound and proposed R9 expansion | Near-one rung M4 and large-tilt convergence only; not full M4 or R8 |

The [four-problem source/status register](external_problems/README.md) gives the
exact interpretation of M4, R8, R9 and O3′, evidence tiers and unresolved gates.
Both drafts have TeX sources and visually reviewed PDFs: [potentials](finite_information_lyapunov/paper.pdf) and [entropy](arithmetic_bridge_pressure/paper.pdf). Rebuild with `python3 papers/build.py`; `--check` additionally checks byte identity on the recorded toolchain. The full release remains unfinished.

The common finite foundation is
[`lean/external_problems`](../lean/external_problems/README.md): abstract integer
prefix/depth equivalence and final-endpoint adjustment. The [finite source bridge](../lean/external_bridge/README.md) now instantiates the
actual logarithmic slope and proves the finite dictionary and counts. Its [source-pinned receipts](../verification/external_bridge/README.md) include independent replay and statement comparison. The M4, R8, and R9 analytic conclusions still require full proofs. The [exact finite consumers](../certificates/external_problems/verify.py)
use literal source words and Syracuse strides independently of the Lean model.

No public build depends on a private clone. Review in separate AI contexts is
disclosed assistance, not human expert validation, author acknowledgment or a
priority claim. The owner's final merge and release decisions remain pending.

The separate [depth-one analytic package](../lean/external_analysis/README.md) proves the literal Syracuse model for h=1. Its dedicated `external-analysis-h1` CI job passed full replay, comparison and hostile fixtures at8524770; source-pinned receipts are in `verification/external_analysis/`. Later final-head regressions remain required.

A [complete finite-depth density reconstruction](../lean/external_population/GENERAL_DENSITY_PROOF.md) now accompanies the depth-one paper. Its separate formal library proves all22frozen source/density targets with ordinary clean-build/axiom checks; independent full checker CI passed at8746e08 ([receipts](../verification/external_population/README.md)). All eleven required rate statements passed the separate full assurance job at1406f1a ([receipts](../verification/external_rate/README.md)); Certified finite-depth brackets have their own [source-pinned optimization receipts](../verification/external_optimization/README.md).
