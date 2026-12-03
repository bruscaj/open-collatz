#!/usr/bin/env python3
"""Exact growth summaries for the fixed H7 triple, through fourteen ticks.

Reuse the existing integer and quotient dynamics; compare separately calculated
observables, not independently implemented dynamics. No timing or asymptotic
verification is performed. Explicit checks remain active under python -O.
"""

import argparse
from collections import Counter
from fractions import Fraction as Q
import hashlib
import json
from math import comb
from pathlib import Path
import sys

sys.dont_write_bytecode = True
import quotient_benchmark as base


HERE = Path(__file__).resolve().parent
SOURCE = "30a925319f00395d84beb71c27bbcc62d0c3fb81"
DEPTH = 14
require = base.require


def power_three_exponent(value):
    """Exact integer exponent; no floating logarithm or rounding is used."""
    value = Q(value)
    require(value > 0, "positive power of three required")
    numerator, denominator = value.numerator, value.denominator
    exponent = 0
    while numerator % 3 == 0:
        numerator //= 3
        exponent += 1
    while denominator % 3 == 0:
        denominator //= 3
        exponent -= 1
    require(numerator == denominator == 1, "slope is not a power of three")
    return exponent


def advance_marked(layer, transitions):
    """Track growth indicators beside the reused complete integer transition."""
    work = 2 * len(layer)
    require(transitions + work <= base.TRANSITION_CAP, "marked transition cap")
    result = Counter()
    for (state, growth), mass in layer.items():
        phase, arms = state
        for digit in (0, 1):
            increments = tuple(int((digit + b) % 2 == base.SCHEDULE[phase])
                               for _, b in arms)
            child = base.integer_child(base.SCHEDULE, state, digit)
            counts = tuple(g + inc for g, inc in zip(growth, increments))
            result[(child, counts)] += mass
            require(len(result) <= base.ENTRY_CAP, "marked live-entry cap")
    return result, transitions + work


def as_strings(matrix):
    return [[str(value) for value in row] for row in matrix]


def receipt():
    require(base.SCHEDULE == (0, 0, 0, 1, 0, 0, 1), "fixed H7 schedule")
    require(base.ARMS == ((1, 0), (1, 1), (1, 2)), "fixed consecutive triple")
    root = (0, base.ARMS)
    full = Counter({(root, (0, 0, 0)): 1})
    quotient = base.initial_layer("quotient_states", root)
    work_full = work_quotient = 0
    occupation = [[Q(0) for _ in range(3)] for _ in range(3)]
    truncated_fusion_time = Q(0)
    records = []
    for depth in range(DEPTH + 1):
        total = 1 << depth
        require(sum(full.values()) == sum(quotient.values()) == total, "total cylinder mass")
        growth_law, unmarked = Counter(), Counter()
        for (state, growth), mass in full.items():
            require(state[0] == depth % len(base.SCHEDULE), "physical phase")
            require(all(0 <= g <= depth and a == 3**g
                        for (a, _), g in zip(state[1], growth)), "absolute slope/growth marks")
            growth_law[growth] += mass
            unmarked[state] += mass
        require(base.project(unmarked, "complete_states") == quotient,
                "marked complete and quotient laws disagree")
        binomial = Counter({k: comb(depth, k) for k in range(depth + 1)})
        for i in range(3):
            marginal = Counter()
            for growth, mass in growth_law.items():
                marginal[growth[i]] += mass
            require(marginal == binomial, "binomial growth marginal")
        direct_covariance = [[Q(sum(mass * (2 * g[i] - depth) * (2 * g[j] - depth)
                                        for g, mass in growth_law.items()), 4 * total)
                              for j in range(3)] for i in range(3)]
        diagonal = {(k, k, k): mass for k, mass in binomial.items()}
        l1_numerator = sum(abs(growth_law.get(g, 0) - diagonal.get(g, 0))
                           for g in set(growth_law) | set(diagonal))
        direct_tv = Q(l1_numerator, 2 * total)
        unequal_full = sum(mass for g, mass in growth_law.items() if len(set(g)) > 1)
        squares = [[0 for _ in range(3)] for _ in range(3)]
        unequal_quotient = 0
        next_occupation = [row.copy() for row in occupation]
        for state, mass in quotient.items():
            differences = tuple(power_three_exponent(alpha) for alpha, _ in state[1])
            unequal_quotient += mass if any(differences) else 0
            parities = tuple(base.rational_parity(beta) for _, beta in state[1])
            for i in range(3):
                for j in range(3):
                    squares[i][j] += mass * (differences[i] - differences[j])**2
                    next_occupation[i][j] += Q(mass * (parities[i] != parities[j]), total)
        second_moments = [[Q(value, total) for value in row] for row in squares]
        derived_covariance = [[Q(depth, 4) - value / 2 for value in row]
                              for row in second_moments]
        require(derived_covariance == direct_covariance, "quotient covariance recovery")
        require(second_moments == occupation, "occupation/spread identity")
        require(all(Q(0) <= value <= truncated_fusion_time for row in occupation for value in row),
                "occupation bounded by truncated fusion time")
        require(direct_tv == Q(unequal_full, total) == Q(unequal_quotient, total),
                "exact diagonal-binomial total variation")
        fused = sum(mass for state, mass in quotient.items() if base.fused_quotient(state))
        require(fused == sum(mass for (state, _), mass in full.items() if base.fused_full(state)),
                "fusion mass agrees")
        require(unequal_quotient <= total - fused, "growth mismatch is not more than nonfusion")
        encoded_law = json.dumps(sorted((list(g), mass) for g, mass in growth_law.items()),
                                 separators=(",", ":")).encode()
        records.append(dict(depth=depth, denominator=total, complete_states=len(unmarked),
                            quotient_states=len(quotient), growth_count_vectors=len(growth_law),
                            joint_growth_law_sha256=hashlib.sha256(encoded_law).hexdigest(),
                            covariance=as_strings(direct_covariance),
                            pairwise_growth_second_moments=as_strings(second_moments),
                            total_variation_to_diagonal_binomial=str(direct_tv),
                            fusion_probability=str(Q(fused, total)),
                            nonfusion_probability=str(Q(total - fused, total)),
                            equal_counts_but_unfused_probability=str(Q(total - unequal_quotient - fused, total)),
                            expected_truncated_fusion_time=str(truncated_fusion_time),
                            normalized_covariance_entry_error_bound=(
                                str(truncated_fusion_time / (2 * depth)) if depth else None)))
        if depth < DEPTH:
            occupation = next_occupation
            truncated_fusion_time += Q(total - fused, total)
            full, work_full = advance_marked(full, work_full)
            quotient, work_quotient = base.advance(base.SCHEDULE, quotient, "quotient_states",
                                                   work_quotient)

    root_q = base.canonical(root)
    require(all(alpha == 1 for alpha, _ in root_q[1]) and not base.fused_quotient(root_q),
            "equal counts do not imply fusion")
    require(all(any(alpha != 1 for alpha, _ in base.quotient_child(base.SCHEDULE, root_q, e)[1])
                for e in (0, 1)), "equal-count event is not persistent")
    require(records[1]["total_variation_to_diagonal_binomial"] == "1", "one-tick TV fixture")
    require(records[1]["covariance"][0][1] == "-1/4", "one-tick covariance fixture")
    controls = [
        base.expect_rejection(lambda: power_three_exponent(Q(5)), "non-power-three slope"),
        base.expect_rejection(lambda: require(base.fused_quotient(root_q), "false fusion"),
                              "equal-count pruning"),
        base.expect_rejection(lambda: require(Q(1, 4) - 1 == Q(records[1]["covariance"][0][1]),
                                               "missing covariance half"), "missing covariance factor 1/2"),
        base.expect_rejection(lambda: require(Q(2) == Q(records[1]["total_variation_to_diagonal_binomial"]),
                                               "L1 is not TV"), "missing total-variation factor 1/2"),
    ]
    return dict(schema=1, source_commit=SOURCE,
                source_module_sha256=hashlib.sha256((HERE / "quotient_benchmark.py").read_bytes()).hexdigest(),
                scope="Exact finite observables for the fixed H7 triple; reused dynamics, not an independent dynamics audit",
                schedule=list(base.SCHEDULE), initial_phase=0,
                initial_arms=[list(arm) for arm in base.ARMS], max_depth=DEPTH,
                arithmetic="Integer cylinder masses and exact rational moments; no floating logarithms",
                binomial_marginals_checked=3 * len(records),
                covariance_entries_checked=9 * len(records),
                occupation_entries_checked=9 * len(records),
                total_variation_laws_checked=len(records),
                child_transitions=dict(marked_complete=work_full, quotient=work_quotient),
                rejected_controls=controls, equal_count_nonpersistence="All counts equal at depth zero; neither one-tick child has equal counts",
                comparison=records)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--check", type=Path)
    args = parser.parse_args()
    result = receipt()
    if args.check:
        require(result == json.loads(args.check.read_text()), "growth summary receipt mismatch")
    if args.output:
        args.output.write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps(dict(status="passed", depths=DEPTH + 1,
                          binomial_marginals=result["binomial_marginals_checked"],
                          covariance_entries=result["covariance_entries_checked"],
                          total_variation_laws=result["total_variation_laws_checked"],
                          final=result["comparison"][-1]), sort_keys=True))


if __name__ == "__main__":
    main()
