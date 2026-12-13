#!/usr/bin/env python3
"""Independent finite controls for the B1 fifth-shrink proof audit.

This implementation imports no project dynamics, selector, or author checker.
It writes no files. Its finite enumeration is a consistency control; the
arbitrary-clock conclusion rests on the separately audited written argument.
Checks remain active under python -O.
"""
from fractions import Fraction
from itertools import product
import json


def require(condition, description):
    if not condition:
        raise ValueError(description)


H = (0, 0, 0, 1, 0, 0, 1)
D = 2059
CENTERS = (280, 420, 630, 945, 388, 582, 873)
OFFSETS = tuple(2 * CENTERS[p] + D * (1 - 2 * H[p]) for p in range(7))
SHADOW = Fraction(-589213, 500337)


def valuation_two(integer):
    integer = abs(integer)
    require(integer != 0, "valuation requires a nonzero integer")
    return (integer & -integer).bit_length() - 1


def is_dyadic(rational):
    denominator = rational.denominator
    return denominator & (denominator - 1) == 0


def direct_branch_sequence(parameter, clock):
    height = Fraction(6 * parameter)
    phase = 1
    sequence = []
    for _ in range(clock):
        require(height.denominator % 2 == 1, "non-2-adic intermediate")
        parity = height.numerator % 2
        grows = parity == H[phase]
        height = ((3 if grows else 1) * height + parity) / 2
        phase = (phase + 1) % 7
        sequence.append(grows)
    return height, phase, sequence


def formal_word_polynomial(word):
    """Return the endpoint alpha*u+beta of a formal B1 branch word."""
    alpha, beta = Fraction(6), Fraction(0)
    for tick, grows in enumerate(word):
        phase = (1 + tick) % 7
        multiplier = 3 if grows else 1
        parity = H[phase] if grows else 1 - H[phase]
        alpha = multiplier * alpha / 2
        beta = (multiplier * beta + parity) / 2
    return alpha, beta


def whole_affine_replay(stride, intercept, clock):
    """Check one literal integer ray without sampling its free parameter."""
    stride *= 6
    intercept *= 6
    phase = 1
    growth_count = 0
    for tick in range(clock):
        require(stride % 2 == 0, f"nonuniform parity at tick {tick}")
        parity = intercept % 2
        grows = parity == H[phase]
        multiplier = 3 if grows else 1
        stride = multiplier * stride // 2
        intercept = (multiplier * intercept + parity) // 2
        phase = (phase + 1) % 7
        growth_count += grows
        require(stride > 0 and intercept > 0, "ray safety failed")
    return phase, stride, intercept, growth_count


def main():
    for phase in range(7):
        require(
            2 * CENTERS[(phase + 1) % 7]
            == 3 * CENTERS[phase] - D * H[phase],
            "center recurrence",
        )
        require(CENTERS[phase] % 2 == H[phase], "center parity")

    shadow_word = direct_branch_sequence(SHADOW, 70)[2]
    require(
        shadow_word[:8] == [True, False, False, False, True, True, True, False]
        and all(shadow_word[8:]),
        "shadow word",
    )
    largest_valuation = 0
    for index in range(10000):
        parameter = 128 * index + 19
        valuation = valuation_two(500337 * parameter + 589213)
        largest_valuation = max(largest_valuation, valuation)
        height, phase, word = direct_branch_sequence(parameter, valuation + 2)
        require(word[:valuation + 1] == shadow_word[:valuation + 1], "prefix")
        require(not word[valuation + 1], "fifth shrink tick")
        require(word[:valuation + 1].count(False) == 4, "prior shrink count")
        count = valuation - 7
        odd_part = (500337 * parameter + 589213) // 2**valuation
        previous_phase = (valuation - 5) % 7
        require(odd_part % 2 == 1 and phase == (previous_phase + 1) % 7,
                "successor phase or odd part")
        expected = Fraction(
            3**count * odd_part - CENTERS[previous_phase]
            + D * (1 - H[previous_phase]),
            2 * D,
        )
        require(height == expected, "successor height")

    bounds = []
    for first_positive in range(4):
        fixed = sum(
            2**index * OFFSETS[(2 + index) % 7]
            for index in range(first_positive)
        )
        bound = fixed + Fraction(2, 3) * max(OFFSETS) * sum(
            2**index for index in range(first_positive, 4)
        )
        require(bound < Fraction(1072540, 27), "four-shrink upper bound")
        bounds.append(str(bound))
    require(
        sum(2**index * OFFSETS[(2 + index) % 7] for index in range(4)) == 40105,
        "all-zero grow-gap sum",
    )

    words_checked = 0
    for source_clock in range(8, 15):
        shadow_endpoint = Fraction(-CENTERS[(1 + source_clock) % 7], D)
        source_slope = Fraction(6 * 3**(source_clock - 4), 2**source_clock)
        source_offset = shadow_endpoint - source_slope * SHADOW
        require(is_dyadic(source_offset), "source affine offset")
        for partner_clock in range(source_clock % 7, source_clock + 1, 7):
            words = [()] if partner_clock == 0 else (
                (True,) + tail
                for tail in product([False, True], repeat=partner_clock - 1)
            )
            for word in words:
                partner_slope, partner_offset = formal_word_polynomial(word)
                ratio = source_slope / partner_slope
                translation = (source_offset - partner_offset) / partner_slope
                # Every pure-dyadic integer-affine certificate would require
                # both coefficients dyadic. This necessary test overcounts
                # actual legal certificates, including their parity guards.
                candidate = (
                    0 < ratio <= 1 and is_dyadic(ratio)
                    and is_dyadic(translation)
                    and (ratio < 1 or translation < 0)
                )
                require(not candidate, f"formal candidate at {source_clock}")
                words_checked += 1

    source = whole_affine_replay(8589934592, 13331, 33)
    partner = whole_affine_replay(6530347008, 10127, 12)
    require(source[:3] == partner[:3] == (6, 2324522934, 3609),
            "later valid certificate")
    require(0 < 6530347008 < 8589934592 and 0 < 10127 < 13331,
            "later ray original-parameter descent")
    require(valuation_two(500337 * 13331 + 589213) == 16,
            "later ray valuation")
    require(words_checked == 16384, "exhaustion size")

    print(json.dumps({
        "status": "PASS",
        "independence": "No project/checker imports; no file writes.",
        "source_main": "18740962bd1271908032a4235423c2481181e234",
        "pr143_head": "569dc6a19aa805390220b23525d7336dcde2d5d8",
        "parameter_controls": 10000,
        "largest_valuation_in_parameter_controls": largest_valuation,
        "four_shrink_bounds": bounds,
        "formal_partner_words": words_checked,
        "source_clock_range": [8, 14],
        "later_certificate_endpoint": list(source[:3]),
        "later_certificate_growth_counts": [source[3], partner[3]],
        "scope": "Finite independent consistency controls, not an arbitrary-clock proof, Lean verification, or human review.",
    }, indent=2))


if __name__ == "__main__":
    main()
