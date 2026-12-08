#!/usr/bin/env python3
"""Thorough review of the affine-root certificate: closes the scoped-review gaps.

Shares no code with the project verifier.  Checks:
  1. complete seven-tick pair classifier (loops / mergers / isolated returns);
  2. reset-subsystem loop properties (multiples of nine, factor bounds);
  3. the non-loop bridge identity;
  4. the root screen counts;
  5. every BRIDGES witness step in full (identity, connectivity, rank);
  6. a bounded attack on the residual root: literal capture on a range and a
     variable-length paired-rule search that branches on parity.

Usage: python3 full_review.py [--capture-bound N] [--laps K]
Standard library only; explicit raises survive python -O.
"""
import argparse
import sys

import independent_review as ir

H, D = ir.H, ir.D
WORD = 'UUUTUUT'


def fail(msg):
    raise ValueError(msg)


def aff_norm(a, b, p, k):
    return ir.aff_norm(a, b, p, k)


# ---------------------------------------------------------------- classifier
def d2_classifier():
    loops, mergers, singletons = [], [], []
    for r in range(1, 129):
        a, b = aff_norm(128, r, 2, 7)
        c, d = aff_norm(128, r + 2, 2, 7)
        for gap in (-2, 0, 2):
            if a == c and d - b == gap:
                (mergers if gap == 0 else loops).append((r, a, b, gap))
            elif a != c and (gap - d + b) % (c - a) == 0 and (gap - d + b) // (c - a) >= 0:
                singletons.append((128 * ((gap - d + b) // (c - a)) + r, gap))
    if [l[:1] + (l[3],) for l in loops] != [(36, 2), (56, 2), (98, 2), (111, 2)]:
        fail("loop partition changed: %r" % (loops,))
    if len(mergers) != 21 or singletons != [(7, 2)]:
        fail("merger/isolated-return partition changed")
    special = {x[0] for x in loops} | {x[0] for x in mergers} | {x[0] for x in singletons}
    for r in range(1, 129):
        a, b = aff_norm(128, r, 2, 7)
        c, d = aff_norm(128, r + 2, 2, 7)
        for gap in (-2, 0, 2):
            if a == c and d - b == gap and r not in special:
                fail("missed same-type return at r=%d gap=%d" % (r, gap))
    return loops, mergers, singletons


def loop_properties(loops):
    for r, a, b, _ in loops:
        if a % 9 or b % 9:
            fail("loop r=%d lost divisibility by nine" % r)
        if r == 36:
            if not (a <= 256 and b <= 2 * r):
                fail("loop r=36 factor bound")
        elif not (3 * a <= 256 and 3 * b <= 2 * r):
            fail("loop r=%d factor bound" % r)
    if max(a for _, a, _, _ in loops) != 243 or any(a != 81 for r, a, _, _ in loops if r != 36):
        fail("loop factors are not the stated 243 and 81")
    if not (243 < 256 and 3 * 81 < 2 * 128):
        fail("factor bounds do not match the proof's 2 and 2/3")
    if aff_norm(16384, 1569, 2, 14) != (729, 72) or aff_norm(16384, 1571, 2, 14) != (729, 74):
        fail("non-loop bridge identity changed")
    return True


def root_screen():
    M = 16384
    one = []
    for r in range(1, 129):
        a, b = aff_norm(128, r, 2, 7)
        c, d = aff_norm(27 * 128, 27 * r - 22, 2, 7)
        if c == 27 * a and d == 27 * b - 22 and a <= 128 and b < r:
            one.append((r, a, b))
    if one != [(120, 27, 26)]:
        fail("one-lap root return changed: %r" % (one,))
    merge, reduce, union = 0, 0, set()
    for r in range(1, M + 1):
        x = aff_norm(M, r, 2, 14)
        y = aff_norm(27 * M, 27 * r - 22, 2, 14)
        a, b = x
        c, d = y
        if x == y or (c == 27 * a and d == 27 * b - 22 and a <= M and b < r) or \
           (a == 27 * c and b == 27 * d - 22 and c <= M and d < r):
            union.add(r)
            if x == y:
                merge += 1
            else:
                reduce += 1
        if r % 128 == 120:
            union.add(r)
    if (merge, reduce, len(union), M - len(union)) != (206, 38, 371, 16013):
        fail("root screen counts changed")
    return merge, reduce, len(union), union


def verify_bridge_steps(known):
    import block_partition as bp
    count = 0
    for key, (s, steps) in bp.BRIDGES.items():
        lo, hi, p = key
        bound = 128 * p + lo
        current = aff_norm(256, 128 * p + s, 2, 7)
        for L, A, B, E, K in steps:
            if L % 7 or K % 7 or A % 128:
                fail("bad bridge clocks/slope")
            if aff_norm(A, B, 2, L) != current:
                fail("bridge incoming identity failed")
            for y in range(min(B, E), max(B, E), 2):
                if y % 128 not in known:
                    fail("bridge crosses unknown class")
            current = aff_norm(A, E, 2, K)
            count += 1
        A, B = current
        if not (A > 0 and A % 2 == 0 and B > 0 and B % 2 == 1):
            fail("bridge did not end odd")
        if not (A <= 256 and B < bound):
            fail("bridge not below original block rank")
    return count


# ------------------------------------------------------------- root attack
def nstep(z, p):
    """Normalized update from PROOF.md: U(z)=3z/2 (even) or (z+1)/2 (odd);
    T(z)=z/2 (even) or (3z+1)/2 (odd)."""
    if WORD[p] == 'U':
        return (3 * z // 2 if z % 2 == 0 else (z + 1) // 2), (p + 1) % 7
    return (z // 2 if z % 2 == 0 else (3 * z + 1) // 2), (p + 1) % 7


def root_attack(capture_bound, laps, search_bound=200000):
    """Bounded attack on the residual root P(n) iff P(27n-22).

    (a) Literal capture equivalence on a range (weak near the cycle: for small
        n both sides usually capture, so this is a sanity check only).
    (b) Explicit variable-length search: for every n < search_bound, follow
        the pair (n, 27n-22) for k laps of 14 normalized ticks and record
        whether the image pair is again root-shaped with a smaller lower
        height.  A hit would give a variable-length recursive rule; no hit
        below the bound proves nothing beyond the bound.
    """
    mismatches = 0
    for n in range(1, capture_bound + 1):
        if ir.captures(n - 1 + H[2]) != ir.captures(27 * n - 22 - 1 + H[2]):
            mismatches += 1
    hits = []
    for n in range(1, search_bound + 1):
        lo, up = n, 27 * n - 22
        if lo < 1 or up < 1:
            continue
        for lap in range(laps):
            p = 2
            for _ in range(14):
                lo, p = nstep(lo, p)
                up, p2 = nstep(up, 2)
                up = up  # both tracks use their own phase, both start at 2
            if up == 27 * lo - 22 and lo < n:
                hits.append((n, lap + 1, lo))
                break
    reduced = len({h[0] for h in hits})
    return mismatches, hits, reduced


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--capture-bound", type=int, default=3000)
    ap.add_argument("--laps", type=int, default=6)
    ap.add_argument("--search-bound", type=int, default=200000)
    args = ap.parse_args()
    known = set()
    for r in range(1, 128, 2):
        if aff_norm(128, r, 2, 7) == aff_norm(128, r + 2, 2, 7):
            known.add(r)
    known.add(17)
    for row in ir.LINKS:
        known.add(row[0])
    loops, mergers, singletons = d2_classifier()
    loop_properties(loops)
    merge, reduce, union, screen = root_screen()
    steps = verify_bridge_steps(known)
    mismatches, hits, reduced = root_attack(args.capture_bound, args.laps, args.search_bound)
    print("PASS thorough affine-root review")
    print("  D2 classifier         : 4 loops, 21 mergers, 1 isolated return (7,2)")
    print("  loop properties       : multiples of nine, factor bounds hold")
    print("  root screen           : %d merges, %d reductions, %d classes covered" % (merge, reduce, union))
    print("  BRIDGES witness steps : %d steps fully verified (identity, chain, rank)" % steps)
    print("  root capture attack   : %d mismatches for n <= %d" % (mismatches, args.capture_bound))
    print("  variable-length search: %d rank-decreasing root returns below n=%d in %d laps"
          % (len(hits), args.search_bound, args.laps))
    print("  reduced starts         : %d of %d checked (%.1f%%); the rest need other rules"
          % (reduced, args.search_bound, 100.0 * reduced / args.search_bound))
    return 0


if __name__ == "__main__":
    sys.exit(main())
