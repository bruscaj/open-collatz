#!/usr/bin/env python3
"""Exact first-arm quotient benchmark for shared-digit symbolic fusion.

Only fusion of all affine arms at the same clock is measured. Unmarked quotient
states do not record absolute growth counts. Standard library only; checks
remain active under python -O. Deterministic receipts and timing observations
have separate command-line modes and output files.
"""

import argparse
from collections import Counter
from fractions import Fraction
import gc
import hashlib
import importlib.util
from itertools import product
import json
from pathlib import Path
import platform
import statistics
import sys
import time
import tracemalloc


Q = Fraction
IDENTITY = (Q(1), Q(0))
HERE = Path(__file__).resolve().parent
SOURCE = "050e1f0f5955495035465395b6597954726ab73c"
SCHEDULE = (0, 0, 0, 1, 0, 0, 1)
ARMS = ((1, 0), (1, 1), (1, 2))
MAX_DEPTH = 14
ENTRY_CAP = 131072
TRANSITION_CAP = 1000000
METHODS = ("cylinders", "complete_states", "quotient_states")
TIMING_METHODS = (*METHODS, "streaming_fusion")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def reference_module():
    spec = importlib.util.spec_from_file_location("common_digit_reference", HERE / "verify.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def validate_full(schedule, state):
    p, arms = state
    require(bool(schedule) and all(h in (0, 1) for h in schedule), "binary schedule")
    require(isinstance(p, int) and 0 <= p < len(schedule), "valid phase")
    require(bool(arms), "nonempty family")
    require(all(isinstance(a, int) and a > 0 and a % 2 and isinstance(b, int)
                for a, b in arms), "positive odd integer slopes and integer offsets")


def validate_quotient(schedule, state):
    p, arms = state
    require(bool(schedule) and all(h in (0, 1) for h in schedule), "binary schedule")
    require(isinstance(p, int) and 0 <= p < len(schedule), "valid quotient phase")
    require(bool(arms) and arms[0] == IDENTITY, "first arm is identity")
    for alpha, beta in arms:
        require(isinstance(alpha, Q) and alpha > 0 and alpha.numerator % 2
                and alpha.denominator % 2, "positive odd-over-odd slope")
        require(isinstance(beta, Q) and beta.denominator % 2, "odd-denominator offset")


def rational_parity(value):
    require(value.denominator % 2 == 1, "parity needs an odd denominator")
    return value.numerator % 2


def canonical(state):
    """Use the first arm as coordinate; keep the order of all arms and phase."""
    p, arms = state
    a0, b0 = arms[0]
    rest = []
    for a, b in arms[1:]:
        alpha = Q(a, a0)
        rest.append((alpha, Q(b) - alpha * b0))
    return p, (IDENTITY, *rest)


def integer_child(schedule, state, digit):
    """Unmarked complete integer-affine transition; digit is the free input bit."""
    p, arms = state
    result = []
    for a, b in arms:
        parity = (digit + b) % 2
        multiplier = 3 if parity == schedule[p] else 1
        result.append((multiplier * a, (multiplier * (a * digit + b) + parity) // 2))
    return (p + 1) % len(schedule), tuple(result)


def quotient_child(schedule, state, first_parity):
    """Exact transition; the shared bit is parity of the current first arm."""
    p, arms = state
    m0 = 3 if first_parity == schedule[p] else 1
    result = [IDENTITY]
    for alpha, beta in arms[1:]:
        parity = (first_parity + rational_parity(beta)) % 2
        multiplier = 3 if parity == schedule[p] else 1
        next_alpha = Q(multiplier, m0) * alpha
        next_beta = (multiplier * beta + parity - next_alpha * first_parity) / 2
        require(next_beta.denominator % 2 == 1, "quotient transition stays 2-adically integral")
        result.append((next_alpha, next_beta))
    return (p + 1) % len(schedule), tuple(result)


def fused_full(state):
    return all(arm == state[1][0] for arm in state[1])


def fused_quotient(state):
    return all(arm == IDENTITY for arm in state[1])


def state_counts(layer, method):
    return Counter(layer) if method == "cylinders" else layer


def project(layer, method):
    if method == "quotient_states":
        return layer.copy()
    counts = Counter()
    if method == "cylinders":
        for state in layer:
            counts[canonical(state)] += 1
    else:
        for state, mass in layer.items():
            counts[canonical(state)] += mass
    return counts


def digest(distribution):
    rows = []
    for (p, arms), mass in distribution.items():
        coordinates = tuple((a.numerator, a.denominator, b.numerator, b.denominator)
                            for a, b in arms)
        rows.append((p, coordinates, mass))
    rows.sort()
    return hashlib.sha256(json.dumps(rows, separators=(",", ":")).encode()).hexdigest()


def initial_layer(method, state):
    if method == "cylinders":
        return [state]
    if method == "complete_states":
        return Counter({state: 1})
    if method == "quotient_states":
        return Counter({canonical(state): 1})
    raise ValueError("unknown method")


def advance(schedule, layer, method, transitions):
    require(len(layer) <= ENTRY_CAP, "live-entry cap exceeded")
    work = 2 * len(layer)
    require(transitions + work <= TRANSITION_CAP, "child-transition cap exceeded")
    if method == "cylinders":
        require(2 * len(layer) <= ENTRY_CAP, "next cylinder layer exceeds cap")
        result = [integer_child(schedule, state, e) for state in layer for e in (0, 1)]
    else:
        result = Counter()
        step = integer_child if method == "complete_states" else quotient_child
        for state, mass in layer.items():
            for e in (0, 1):
                # Both edges can have the same destination. Their masses add.
                result[step(schedule, state, e)] += mass
                require(len(result) <= ENTRY_CAP, "next aggregated layer exceeds cap")
    return result, transitions + work


def summary(layer, method, depth, transitions, distribution=None):
    counts = state_counts(layer, method)
    predicate = fused_quotient if method == "quotient_states" else fused_full
    fused = sum(mass for state, mass in counts.items() if predicate(state))
    total = sum(counts.values())
    require(total == 1 << depth, "probability mass is not conserved")
    result = dict(depth=depth, live_entries=len(layer), distinct_states=len(counts),
                  child_transitions_so_far=transitions, denominator=total,
                  fused_cylinders=fused, unresolved_cylinders=total - fused,
                  fusion_probability=str(Q(fused, total)),
                  unresolved_probability=str(Q(total - fused, total)))
    if distribution is not None:
        result.update(quotient_states=len(distribution), quotient_distribution_sha256=digest(distribution))
        require(sum(mass for state, mass in distribution.items() if fused_quotient(state)) == fused,
                "fusion observable changed under projection")
    return result


def compare_exact(schedule, state, max_depth):
    validate_full(schedule, state)
    validate_quotient(schedule, canonical(state))
    require(0 <= max_depth <= MAX_DEPTH, "benchmark depth exceeds declared limit")
    layers = {method: initial_layer(method, state) for method in METHODS}
    work = {method: 0 for method in METHODS}
    records = []
    for depth in range(max_depth + 1):
        projections = {method: project(layers[method], method) for method in METHODS}
        require(projections["cylinders"] == projections["complete_states"] == projections["quotient_states"],
                "full exact projected distributions disagree")
        records.append({method: summary(layers[method], method, depth, work[method], projections[method])
                        for method in METHODS})
        if depth < max_depth:
            for method in METHODS:
                layers[method], work[method] = advance(schedule, layers[method], method, work[method])
    return records


def streaming_fusion(schedule, state, max_depth):
    """Integer-affine depth-first traversal; stop each fused subtree exactly.

    This returns event probabilities and work counts, not a state distribution
    or a count of distinct states. Only a depth-first stack is retained.
    """
    validate_full(schedule, state)
    require(0 <= max_depth <= MAX_DEPTH, "streaming depth exceeds declared limit")
    stack = [(0, state)]
    peak_stack = 1
    visited = transitions = fused = unresolved = fused_subtrees = 0
    while stack:
        depth, current = stack.pop()
        visited += 1
        if fused_full(current):
            fused += 1 << (max_depth - depth)
            fused_subtrees += 1
        elif depth == max_depth:
            unresolved += 1
        else:
            require(transitions + 2 <= TRANSITION_CAP, "streaming transition cap exceeded")
            # LIFO order visits digit zero first; it does not change the mass.
            stack.append((depth + 1, integer_child(schedule, current, 1)))
            stack.append((depth + 1, integer_child(schedule, current, 0)))
            transitions += 2
            peak_stack = max(peak_stack, len(stack))
            require(peak_stack <= ENTRY_CAP, "streaming live-entry cap exceeded")
    total = 1 << max_depth
    require(fused + unresolved == total, "streaming subtree masses do not partition cylinders")
    require(peak_stack <= max_depth + 1, "depth-first stack bound")
    return dict(depth=max_depth, denominator=total, fused_cylinders=fused,
                unresolved_cylinders=unresolved, fusion_probability=str(Q(fused, total)),
                unresolved_probability=str(Q(unresolved, total)), visited_nodes=visited,
                expanded_nodes=transitions // 2, child_transitions=transitions,
                fused_subtrees=fused_subtrees, max_live_stack_entries=peak_stack,
                output_contract="Fusion probability and work counts only; no distinct states or full distribution")


def expect_rejection(action, name):
    try:
        action()
    except ValueError:
        return name
    raise ValueError("hostile control accepted: " + name)


def commutation_audit(reference):
    count = 0
    schedules = (SCHEDULE, (0, 1, 1), (1,))
    for schedule in schedules:
        for p in range(len(schedule)):
            for slopes in product((1, 3, 5), repeat=3):
                for offsets in product((-1, 0, 1), repeat=3):
                    state = p, tuple(zip(slopes, offsets))
                    qstate = canonical(state)
                    validate_quotient(schedule, qstate)
                    for digit in (0, 1):
                        child = integer_child(schedule, state, digit)
                        rp, ra, _ = reference.child(schedule, p, state[1], digit)
                        require(child == (rp, ra), "integer baseline differs from reference")
                        first_parity = (digit + offsets[0]) % 2
                        require(canonical(child) == quotient_child(schedule, qstate, first_parity),
                                "quotient does not commute with complete state")
                        count += 1
    return dict(vector_edges=count, slopes=[1, 3, 5], intercepts=[-1, 0, 1],
                schedules=schedules, note="Free-input digit and first-arm parity are explicitly related.")


def physical_prefix_audit(reference):
    families = (ARMS, ((1, -3), (3, 2), (5, -4)), ((3, 2), (1, 1), (5, -1)))
    count = 0
    for schedule in (SCHEDULE, (0, 1, 1), (1,)):
        for phase in range(len(schedule)):
            for arms in families:
                layer = [(0, (phase, arms), canonical((phase, arms)))]
                for depth in range(1, 7):
                    new = []
                    for residue, state, qstate in layer:
                        for digit in (0, 1):
                            child = integer_child(schedule, state, digit)
                            qchild = quotient_child(schedule, qstate, (digit + state[1][0][1]) % 2)
                            r = residue + (1 << (depth - 1)) * digit
                            p, physical, _, shift = reference.physical_replay(
                                schedule, phase, arms, 1 << depth, r, depth)
                            expected = tuple((a, b + a * shift) for a, b in child[1])
                            require((p, physical) == (child[0], expected), "whole-ray physical replay differs")
                            require(canonical((p, physical)) == qchild == canonical(child),
                                    "physical reference and quotient path differ")
                            new.append((r, child, qchild))
                            count += 1
                    require(sorted(row[0] for row in new) == list(range(1 << depth)), "prefix residue cover")
                    layer = new
    return dict(vector_cylinders=count, whole_affine_arm_replays=3 * count, max_depth=6,
                initial_arm_families=families)


def controls():
    state = (0, ((3, 2), (1, 1), (5, -1)))
    qstate = canonical(state)
    require(qstate[1][1] == (Q(1, 3), Q(1, 3)), "rational-offset fixture")
    require(rational_parity(Q(1, 3)) == 1 and rational_parity(Q(-2, 3)) == 0,
            "rational parity is numerator parity")
    good = quotient_child(SCHEDULE, qstate, 0)
    require(good == canonical(integer_child(SCHEDULE, state, 0)), "rational fixture replay")
    require(good[1][1] == (Q(1, 9), Q(2, 3)), "rational fixture endpoint")

    fused = canonical((0, ((1, 0),) * 3))
    left, right = (quotient_child(SCHEDULE, fused, e) for e in (0, 1))
    require(left == right, "fused destinations coincide")
    layer, _ = advance(SCHEDULE, Counter({fused: 1}), "quotient_states", 0)
    require(layer == Counter({left: 2}), "parallel edges must add mass")
    fused_path = []
    work = 0
    layer = Counter({fused: 1})
    for depth in range(9):
        row = summary(layer, "quotient_states", depth, work)
        require(row["fusion_probability"] == "1" and len(layer) == 1, "fused state stays fused")
        fused_path.append(row)
        if depth < 8:
            layer, work = advance(SCHEDULE, layer, "quotient_states", work)

    def bad_update():
        p, arms = good
        corrupted = (p, (arms[0], (arms[1][0], arms[1][1] + 1), *arms[2:]))
        require(corrupted == canonical(integer_child(SCHEDULE, state, 0)), "corrupted quotient update")

    def overwrite_edges():
        bad = {}
        for e in (0, 1):
            bad[quotient_child(SCHEDULE, fused, e)] = 1
        require(sum(bad.values()) == 2, "overwriting equal-destination edges loses mass")

    rejected = [expect_rejection(bad_update, "bad quotient offset rejected by complete-state reference"),
                expect_rejection(overwrite_edges, "overwritten parallel edges rejected by mass conservation"),
                expect_rejection(lambda: require(Q(1, 3).__floor__() % 2 == rational_parity(Q(1, 3)),
                                                  "floor is not rational parity"),
                                 "floor-based rational parity rejected"),
                expect_rejection(lambda: rational_parity(Q(1, 2)), "even denominator rejected")]
    streaming_fused = streaming_fusion(SCHEDULE, (0, ((1, 0),) * 3), 8)
    require(streaming_fused["visited_nodes"] == 1 and streaming_fused["child_transitions"] == 0
            and streaming_fused["fused_cylinders"] == 256, "streaming fused-subtree weight")
    return dict(rational_fixture=dict(full_state=state,
                                      quotient=[[str(a), str(b)] for a, b in qstate[1]],
                                      first_parity=0,
                                      child=[[str(a), str(b)] for a, b in good[1]]),
                already_fused=fused_path, streaming_already_fused=streaming_fused,
                rejected_controls=rejected)


def exact_receipt():
    reference = reference_module()
    comparison = compare_exact(SCHEDULE, (0, ARMS), MAX_DEPTH)
    streamed = [streaming_fusion(SCHEDULE, (0, ARMS), depth) for depth in range(MAX_DEPTH + 1)]
    for row, baseline in zip(streamed, comparison):
        for key in ("denominator", "fused_cylinders", "unresolved_cylinders"):
            require(row[key] == baseline["cylinders"][key], "streaming event probability differs")
    return dict(schema=1, source_commit=SOURCE,
                scope="Finite-horizon joint symbolic fusion under Haar source-cylinder measure",
                named_family="three consecutive normalized arms at phase zero",
                schedule=SCHEDULE, initial_state=(0, ARMS), max_depth=MAX_DEPTH,
                caps=dict(live_entries=ENTRY_CAP, child_transitions=TRANSITION_CAP),
                arithmetic="Python standard-library integer counts and exact Fraction states",
                methods=list(METHODS),
                commutation_audit=commutation_audit(reference),
                physical_prefix_audit=physical_prefix_audit(reference), controls=controls(),
                comparison=comparison, streaming_fusion_comparison=streamed)


def measured_run(method, max_depth):
    """Time the native fusion result, then the additional common-output audit."""
    start = time.perf_counter()
    state = (0, ARMS)
    if method == "streaming_fusion":
        result = streaming_fusion(SCHEDULE, state, max_depth)
        end = time.perf_counter()
        peak = tracemalloc.get_traced_memory()[1] if tracemalloc.is_tracing() else None
        return dict(fusion_result_seconds=end - start, total_seconds=end - start,
                    fusion_peak_traced_python_bytes=peak,
                    peak_live_entries=result["max_live_stack_entries"],
                    output_contract="Fusion probability and work counts only", result=result)
    validate_full(SCHEDULE, state)
    layer = initial_layer(method, state)
    setup_end = time.perf_counter()
    transitions = 0
    peak_entries = len(layer)
    for _ in range(max_depth):
        layer, transitions = advance(SCHEDULE, layer, method, transitions)
        peak_entries = max(peak_entries, len(layer))
    propagation_end = time.perf_counter()
    result = summary(layer, method, max_depth, transitions)
    summary_end = time.perf_counter()
    fusion_peak = tracemalloc.get_traced_memory()[1] if tracemalloc.is_tracing() else None
    projected = project(layer, method)
    require(sum(mass for state, mass in projected.items() if fused_quotient(state)) ==
            result["fused_cylinders"], "timed fusion result changed under projection")
    result.update(quotient_states=len(projected), quotient_distribution_sha256=digest(projected))
    end = time.perf_counter()
    return dict(preprocessing_seconds=setup_end - start,
                propagation_seconds=propagation_end - setup_end,
                native_summary_seconds=summary_end - propagation_end,
                fusion_result_seconds=summary_end - start,
                fusion_peak_traced_python_bytes=fusion_peak,
                additional_projection_and_digest_seconds=end - summary_end,
                total_seconds=end - start, peak_live_entries=peak_entries,
                output_contract="Native fusion/count summary followed by full projected-distribution audit",
                result=result)


def timing_observations(repeats):
    require(1 <= repeats <= 5, "timing repeats must be between one and five")
    observations = {method: [] for method in TIMING_METHODS}
    expected = None
    expected_event = None
    # Rotate order to avoid always favoring the same method in this one process.
    for repeat in range(repeats):
        order = TIMING_METHODS[repeat % len(TIMING_METHODS):] + TIMING_METHODS[:repeat % len(TIMING_METHODS)]
        for method in order:
            gc.collect()
            row = measured_run(method, MAX_DEPTH)
            event = row["result"]["fused_cylinders"], row["result"]["denominator"]
            if expected_event is None:
                expected_event = event
            require(event == expected_event, "timed event probability differs")
            if method != "streaming_fusion":
                if expected is None:
                    expected = row["result"]["quotient_distribution_sha256"]
                require(row["result"]["quotient_distribution_sha256"] == expected, "timing distribution differs")
            observations[method].append(row)
    allocations = {}
    for method in TIMING_METHODS:
        gc.collect()
        tracemalloc.start()
        try:
            row = measured_run(method, MAX_DEPTH)
            _, peak = tracemalloc.get_traced_memory()
        finally:
            tracemalloc.stop()
        require((row["result"]["fused_cylinders"], row["result"]["denominator"]) == expected_event,
                "memory event probability differs")
        if method != "streaming_fusion":
            require(row["result"]["quotient_distribution_sha256"] == expected, "memory distribution differs")
        allocations[method] = dict(peak_traced_python_bytes=peak,
                                   fusion_peak_traced_python_bytes=row["fusion_peak_traced_python_bytes"],
                                   instrumented_total_seconds=row["total_seconds"])
    summaries = {}
    for method, rows in observations.items():
        values = [row["total_seconds"] for row in rows]
        fusion_values = [row["fusion_result_seconds"] for row in rows]
        summaries[method] = dict(min_seconds=min(values), median_seconds=statistics.median(values),
                                 max_seconds=max(values),
                                 median_fusion_result_seconds=statistics.median(fusion_values),
                                 min_fusion_result_seconds=min(fusion_values),
                                 max_fusion_result_seconds=max(fusion_values),
                                 output_contract=rows[0]["output_contract"], **allocations[method])
    return dict(schema=2, source_commit=SOURCE,
                scope="Platform-specific observations, not portable speed or memory bounds",
                python=sys.version, platform=platform.platform(), max_depth=MAX_DEPTH,
                repeats=repeats, methods=list(TIMING_METHODS),
                methodology={
                    "timing": "perf_counter, rotated method order, GC collected before each run; no tracemalloc in timing runs",
                    "included": "initial validation and canonicalization where needed, child updates/count aggregation and native summary; retained-layer methods additionally project/hash their full distribution; streaming returns only event probability and work counts",
                    "excluded": "imports/interpreter startup, exact audit suite, serialization to disk, independent physical validation",
                    "memory": "separate tracemalloc pass per method; peak recorded both after native fusion/count summary and after additional canonical projection/digest; not process RSS",
                    "no_cache": "no transition memoization or retained cross-run layer cache",
                    "comparison": "all runs check the same exact event count and denominator; retained-layer methods also check the same full-distribution digest"},
                summaries=summaries, timing_runs=observations)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="write deterministic exact receipt")
    parser.add_argument("--check", type=Path, help="compare every exact receipt field")
    parser.add_argument("--timings", type=Path, help="write separate platform-specific timing and memory observations")
    parser.add_argument("--repeats", type=int, default=3)
    args = parser.parse_args()
    require(not args.timings or not (args.output or args.check), "timing and deterministic modes are separate")
    result = timing_observations(args.repeats) if args.timings else exact_receipt()
    encoded = json.dumps(result, indent=2) + "\n"
    if args.check:
        require(json.loads(encoded) == json.loads(args.check.read_text()), "deterministic receipt mismatch")
    target = args.timings or args.output
    if target:
        target.write_text(encoded)
    if args.timings:
        print(json.dumps(result["summaries"], indent=2))
    else:
        print("PASS first-arm quotient: exact distributions agree through depth", MAX_DEPTH)
        print(json.dumps(result["comparison"][-1], indent=2))
        print(json.dumps(result["streaming_fusion_comparison"][-1], indent=2))


if __name__ == "__main__":
    main()
