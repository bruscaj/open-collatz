#!/usr/bin/env python3
"""Exact public reconstruction of the NPR-01 common-digit calculation.

This is an independent finite physical replay, not a proof of capture or of a
long-time probability law. All checks remain active under python -O.
"""

import argparse
from fractions import Fraction
from itertools import product
import json
from pathlib import Path


SOURCE = "0780cf9a9cd01d9fe9e4f4f36a460a2a1ad93df7"
SCHEDULES = ((0, 0, 0, 1, 0, 0, 1), (0, 1, 1), (1,))


def require(condition, message):
    if not condition:
        raise ValueError(message)


def validate(schedule, phase, arms):
    require(bool(schedule) and all(h in (0, 1) for h in schedule), "binary schedule")
    require(0 <= phase < len(schedule), "valid phase")
    require(bool(arms), "nonempty arm family")
    require(all(isinstance(a, int) and a > 0 and a % 2 == 1
                and isinstance(b, int) for a, b in arms), "positive odd arm slopes")


def cutoff(arms):
    """Smallest nonnegative U for which a*u+b >= 1 for every u >= U."""
    return max(0, max(-((b - 1) // a) for a, b in arms))


def child(schedule, phase, arms, digit):
    validate(schedule, phase, arms)
    require(digit in (0, 1), "binary shared digit")
    result = []
    growth = []
    for a, b in arms:
        parity = (digit + b) % 2
        grow = int(parity == schedule[phase])
        multiplier = 1 + 2 * grow
        numerator = multiplier * (a * digit + b) + parity
        require(numerator % 2 == 0, "integral child")
        result.append((multiplier * a, numerator // 2))
        growth.append(grow)
    return (phase + 1) % len(schedule), tuple(result), tuple(growth)


def physical_replay(schedule, phase, arms, modulus, residue, ticks):
    """Replay each entire physical ray u=modulus*(v+shift)+residue, v>=0.

    Direct signed shortcuts and physical impulses are used here. This function
    never calls child() or the normalized branch formula.
    """
    shift = max(0, -((residue - cutoff(arms)) // modulus))
    result = []
    growth = []
    for a, b in arms:
        p = phase
        slope = a * modulus
        height = a * (residue + modulus * shift) + b - 1 + schedule[p]
        grow_count = 0
        for _ in range(ticks):
            require(slope > 0 and slope % 2 == 0, "constant physical parity on ray")
            require(height >= schedule[p], "physical safety before step")
            q = (p + 1) % len(schedule)
            impulse = schedule[q] - schedule[p]
            if height % 2:
                slope, height = 3 * slope // 2, (3 * height + 1) // 2 + impulse
                grow_count += 1
            else:
                slope, height = slope // 2, height // 2 + impulse
            p = q
            require(height >= schedule[p], "physical safety after step")
        result.append((slope, height + 1 - schedule[p]))
        growth.append(grow_count)
    return p, tuple(result), tuple(growth), shift


def check_child(schedule, phase, arms, digit, producer=child):
    q, result, growth = producer(schedule, phase, arms, digit)
    p, replay, physical_growth, shift = physical_replay(schedule, phase, arms, 2, digit, 1)
    expected = tuple((a, b + a * shift) for a, b in result)
    require((p, replay, physical_growth) == (q, expected, growth), "physical child disagreement")
    require(all(a > 0 and a % 2 for a, _ in result), "child slopes remain positive odd")
    return growth


def covariance(schedule, phase, arms):
    patterns = [child(schedule, phase, arms, e)[2] for e in (0, 1)]
    means = [sum(Fraction(pattern[i], 2) for pattern in patterns)
             for i in range(len(arms))]
    signs = [1 if (b + schedule[phase]) % 2 == 0 else -1 for _, b in arms]
    entries = 0
    for i, j in product(range(len(arms)), repeat=2):
        value = sum((Fraction(pattern[i]) - means[i]) *
                    (Fraction(pattern[j]) - means[j]) / 2 for pattern in patterns)
        require(means[i] == means[j] == Fraction(1, 2), "fair individual growth")
        require(value == Fraction(signs[i] * signs[j], 4), "rank-one covariance")
        entries += 1
    require(all(patterns[0][i] + patterns[1][i] == 1 for i in range(len(arms))),
            "complementary growth patterns")
    return entries


def transition_audit():
    states = children = covariance_entries = negative_intercept_states = 0
    for schedule in SCHEDULES:
        for phase in range(len(schedule)):
            for slopes in product((1, 3, 5), repeat=3):
                for offsets in product(range(-2, 3), repeat=3):
                    arms = tuple(zip(slopes, offsets))
                    states += 1
                    negative_intercept_states += int(any(b < 0 for b in offsets))
                    for digit in (0, 1):
                        check_child(schedule, phase, arms, digit)
                        children += 1
                    covariance_entries += covariance(schedule, phase, arms)
    return dict(states=states, vector_children=children,
                whole_affine_arm_replays=3 * children,
                covariance_entries=covariance_entries,
                states_with_a_negative_intercept=negative_intercept_states,
                slopes=[1, 3, 5], intercepts=list(range(-2, 3)))


def prefix_audit():
    starts = (((1, 0), (1, 1), (1, 2)),
              ((1, -3), (3, 2), (5, -4)),
              ((3, 2), (9, -1), (27, 4)))
    cylinders = arm_replays = partitions = accumulated_covariance_entries = 0
    spread_identities = 0
    for schedule in SCHEDULES:
        for phase in range(len(schedule)):
            for arms in starts:
                layer = [(0, phase, arms, (0, 0, 0), (0,) * 9)]
                for depth in range(1, 7):
                    next_layer = []
                    for residue, p, current, totals, bracket in layer:
                        signs = [1 if (b + schedule[p]) % 2 == 0 else -1 for _, b in current]
                        updated_bracket = tuple(bracket[3 * i + j] + signs[i] * signs[j]
                                                for i, j in product(range(3), repeat=2))
                        for digit in (0, 1):
                            q, new, growth = child(schedule, p, current, digit)
                            r = residue + (1 << (depth - 1)) * digit
                            counts = tuple(x + y for x, y in zip(totals, growth))
                            end_phase, replay, physical_counts, shift = physical_replay(
                                schedule, phase, arms, 1 << depth, r, depth)
                            expected = tuple((a, b + a * shift) for a, b in new)
                            require((end_phase, replay, physical_counts) ==
                                    (q, expected, counts), "whole-prefix physical disagreement")
                            next_layer.append((r, q, new, counts, updated_bracket))
                            cylinders += 1
                            arm_replays += 3
                    require(sorted(row[0] for row in next_layer) == list(range(1 << depth)),
                            "common cylinders partition source residues")
                    for i in range(3):
                        require(2 * sum(row[3][i] for row in next_layer) == depth * (1 << depth),
                                "accumulated mean growth")
                    for i, j in product(range(3), repeat=2):
                        centered = sum((2 * row[3][i] - depth) * (2 * row[3][j] - depth)
                                       for row in next_layer)
                        expected_bracket = sum(row[4][3 * i + j] for row in next_layer)
                        require(centered == expected_bracket, "accumulated covariance identity")
                        accumulated_covariance_entries += 1
                        if i < j:
                            spread = sum((row[3][i] - row[3][j]) ** 2 for row in next_layer)
                            active = sum(depth - row[4][3 * i + j] for row in next_layer)
                            require(2 * spread == active, "spread equals active parity count")
                            spread_identities += 1
                    partitions += 1
                    layer = next_layer
    return dict(max_depth=6, vector_cylinders=cylinders,
                whole_affine_arm_replays=arm_replays, residue_partitions=partitions,
                accumulated_covariance_entries=accumulated_covariance_entries,
                spread_identities=spread_identities,
                initial_arm_families=starts)


def expect_rejection(action, name):
    try:
        action()
    except ValueError:
        return name
    raise ValueError("hostile control was accepted: " + name)


def hostile_controls():
    schedule, arms = SCHEDULES[0], ((1, 0), (1, 1), (1, 2))

    def corrupt_child(h, p, family, digit):
        q, result, growth = child(h, p, family, digit)
        result = ((result[0][0], result[0][1] + 1),) + result[1:]
        return q, result, growth

    controls = [expect_rejection(lambda: check_child(schedule, 0, arms, 0, corrupt_child),
                                 "corrupted child intercept rejected by physical replay"),
                expect_rejection(lambda: child(schedule, 0, ((2, 0), (1, 1)), 0),
                                 "even source slope rejected")]
    actual = {child(schedule, 0, arms, digit)[2] for digit in (0, 1)}
    independent = set(product((0, 1), repeat=3))
    controls.append(expect_rejection(lambda: require(actual == independent, "wrong joint support"),
                                     "independent-arm product support rejected"))
    return controls


def run():
    example = ((1, 0), (1, 1), (1, 2))
    vectors = []
    for e in (0, 1):
        p, arms, first = child(SCHEDULES[0], 0, example, e)
        for f in (0, 1):
            _, _, second = child(SCHEDULES[0], p, arms, f)
            vectors.append(tuple(x + y for x, y in zip(first, second)))
    matrix = [[sum(Fraction((v[i] - 1) * (v[j] - 1), 4) for v in vectors)
               for j in range(3)] for i in range(3)]
    determinant = (
        matrix[0][0] * (matrix[1][1] * matrix[2][2] - matrix[1][2] * matrix[2][1])
        - matrix[0][1] * (matrix[1][0] * matrix[2][2] - matrix[1][2] * matrix[2][0])
        + matrix[0][2] * (matrix[1][0] * matrix[2][1] - matrix[1][1] * matrix[2][0])
    )
    require(determinant == Fraction(1, 16), "two-tick covariance has full rank")
    return dict(schema=1, source_commit=SOURCE,
                scope="NPR-01 public reconstruction; exact finite checks, no long-time or capture claim",
                arithmetic="Python standard-library integers and Fraction",
                schedules=SCHEDULES, transition_audit=transition_audit(),
                prefix_audit=prefix_audit(), hostile_controls=hostile_controls(),
                example=dict(schedule=SCHEDULES[0], phase=0, arms=example,
                             children=[child(SCHEDULES[0], 0, example, e) for e in (0, 1)],
                             all_grow_probability="0", independent_arm_prediction="1/8",
                             two_tick_growth_vectors=vectors,
                             two_tick_covariance=[[str(x) for x in row] for row in matrix],
                             two_tick_covariance_determinant=str(determinant)))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="Write the deterministic receipt to this path")
    parser.add_argument("--check", type=Path, help="Compare the complete result with this saved receipt")
    args = parser.parse_args()
    result = run()
    encoded = json.dumps(result, indent=2) + "\n"
    if args.check:
        require(json.loads(encoded) == json.loads(args.check.read_text()), "saved receipt mismatch")
    if args.output:
        args.output.write_text(encoded)
    print("PASS common-digit reconstruction: "
          f"{result['transition_audit']['vector_children']} vector children; "
          f"{result['prefix_audit']['vector_cylinders']} prefix cylinders; "
          f"{len(result['hostile_controls'])} hostile controls")


if __name__ == "__main__":
    main()
