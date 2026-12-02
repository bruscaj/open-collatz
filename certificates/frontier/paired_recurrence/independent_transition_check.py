#!/usr/bin/env python3
"""Independent one-step physical replay for paired-recurrence task #5.

The candidate transition is recovered from two physical orbit samples on a
fixed parity cylinder. The repository recurrence is used only as a comparator.
"""
from verify import SEVEN, tr

IMPULSES = (0, 0, 1, -1, 0, 1, -1)

def need(condition, message):
    if not condition:
        raise ValueError(message)

def signed_step(n, p):
    """One signed physical tick, including the phase impulse."""
    if n < SEVEN[p]:
        raise ValueError("physical input is outside the positive normalized domain")
    # Apply the signed shortcut map directly, then the fixed physical impulse.
    # Do not reuse tr()'s normalized parity/growth rule.
    shortcut = (3 * n + 1) // 2 if n % 2 else n // 2
    return shortcut + IMPULSES[p]

def direct_transition(state, base_parity):
    """Infer the next canonical affine type using two literal physical ticks."""
    p, e, b = state
    slope = 3 ** e
    x0 = 2 * (abs(b) + slope + 5) + base_parity
    while x0 <= 0 or slope * x0 + b <= 0:
        x0 += 2
    x1 = x0 + 2
    y0, y1 = slope * x0 + b, slope * x1 + b
    q = (p + 1) % len(SEVEN)

    # Convert normalized coordinates to signed heights, tick directly, then
    # return to normalized coordinates at the next phase.
    ax0 = signed_step(x0 - 1 + SEVEN[p], p) + 1 - SEVEN[q]
    ax1 = signed_step(x1 - 1 + SEVEN[p], p) + 1 - SEVEN[q]
    by0 = signed_step(y0 - 1 + SEVEN[p], p) + 1 - SEVEN[q]
    by1 = signed_step(y1 - 1 + SEVEN[p], p) + 1 - SEVEN[q]

    da, db = ax1 - ax0, by1 - by0
    if da <= 0 or db <= 0:
        raise ValueError("physical sample differences do not define positive slopes")
    # Along x=x0+2v, these differences are the affine slopes in v.
    ma, mb = da, db
    ca, cb = ax0, by0
    if ma <= mb:
        low_slope, high_slope = ma, mb
        low_intercept, high_intercept = ca, cb
        swapped = False
    else:
        low_slope, high_slope = mb, ma
        low_intercept, high_intercept = cb, ca
        swapped = True
    ratio, rem = divmod(high_slope, low_slope)
    if rem or ratio < 1:
        raise ValueError("canonical slope ratio is not integral")
    exponent = 0
    while ratio > 1 and ratio % 3 == 0:
        ratio //= 3
        exponent += 1
    if ratio != 1:
        raise ValueError("canonical slope ratio is not a power of three")
    offset = high_intercept - 3 ** exponent * low_intercept
    if exponent == 0 and offset < 0:
        offset = -offset
        swapped = not swapped
    return (q, exponent, offset), swapped

def main():
    checked = 0
    # Both base parities in every phase for the seven-step schedule.
    for p in range(len(SEVEN)):
        for parity in (0, 1):
            state = (p, 0, 0)
            got, swapped = direct_transition(state, parity)
            expected = tr(SEVEN, state, parity)[0]
            need(got == expected, f"transition mismatch: {(state, parity, got, expected)}")
            checked += 1

    # A negative offset at positive exponent, tested in every phase/parity.
    for p in range(len(SEVEN)):
        for parity in (0, 1):
            state = (p, 2, -1)
            got, swapped = direct_transition(state, parity)
            expected = tr(SEVEN, state, parity)[0]
            need(got == expected, f"transition mismatch: {(state, parity, got, expected)}")
            checked += 1

    # Search a small exact domain for a concrete canonical arm swap, then
    # replay that case using the same two-sample physical derivation.
    swap_case = None
    for p in range(len(SEVEN)):
        for e in range(5):
            for b in range(-16, 17):
                if e == 0 and b < 0:
                    continue
                for parity in (0, 1):
                    state = (p, e, b)
                    got, swapped = direct_transition(state, parity)
                    expected = tr(SEVEN, state, parity)[0]
                    need(got == expected, f"transition mismatch: {(state, parity, got, expected)}")
                    checked += 1
                    if swapped:
                        swap_case = (state, parity, got)
                        break
                if swap_case:
                    break
            if swap_case:
                break
        if swap_case:
            break
    if swap_case is None:
        raise AssertionError("small search found no canonical arm swap")
    print(f"PASS: {checked} exact direct physical transitions match tr()")
    print("negative-offset family: all phases, both parities, (e,b)=(2,-1)")
    print(f"arm-swap case: state={swap_case[0]}, parity={swap_case[1]}, result={swap_case[2]}")

if __name__ == "__main__":
    main()
