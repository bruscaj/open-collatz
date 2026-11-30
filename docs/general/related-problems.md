# Classical Syracuse and related problems

This program studies questions about classical Syracuse dynamics and admissible Collatz words. It is separate from the [periodic-forcing program](periodic-forcing.md); claims and Lean coverage do not transfer automatically between models.

The [external-problem research register](../../papers/external_problems/README.md)
now includes candidate answers to Polson–Sokolov **M4, R8, R9 and O3′**.
The M4/R8/R9 analytic claims remain draft candidates without complete headline
Lean proofs or human expert refereeing. The O3′ results below have source-pinned
independent machine-checker assurance. Exact finite source-model checks and five abstract integer
supporting lemmas are included. M4's unrestricted and rung formulations are
tracked separately; none is advertised here as a solved open problem.
The [depth-one Syracuse paper](../../papers/finite_information_lyapunov/README.md)
has complete h=1 proofs of density, exact infimum and nonattainment in a separate
Lean package with source-pinned full-checker receipts. At every finite depth, a total computable scheme determines the infimum by
certified rational brackets, and the infima tend to zero at order 1/h. These
answer the three stated O3′ requests in this algorithmic sense for the exact
run-length-only class; general-depth closed formulas and sharp constants are
separate questions.
The [near-extremal entropy draft](../../papers/arithmetic_bridge_pressure/README.md)
gives the proposed rung entropy argument behind R9; its main asymptotic argument remains without end-to-end formalization. The separate pressure helper package supplies the finite dictionaries and actual uniform-pressure foundations, subject to its own assurance gates; full M4/R8/R9 remain incomplete.

For exact assumptions, source statements and evidence, start with the [research papers](../../papers/README.md) and [open problems](../problems/README.md).
