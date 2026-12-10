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
        if not (lo <= s <= hi and s % 2 == 1 and p in (0, 1)):
            fail("bad bridge representative")
        bound = 128 * p + lo
        current = aff_norm(256, 128 * p + s, 2, 7)
        for L, A, B, E, K in steps:
            ir.check_link_guards(s, A, B, E, L, K)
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

    (a) Literal capture equivalence on a range, reporting captured /
        not-captured / unresolved separately.
    (b) Explicit search over n <= search_bound, k <= laps blocks of 14
        normalized updates.  Both arms start at phase 2 each lap; since
        14 = 0 (mod 7) this is the same as one shared advancing phase.
        Definitions, matching an independent reconstruction exactly:
          same    - n with at least one same-orientation return in k laps
                    (counted once per n; the search continues past
                    swapped-only returns);
          either  - n with at least one return in either orientation;
          nontrivial - from the first return, parameter m > 1 and m < n;
          outside - nontrivial reductions whose n is outside the 371-class screen;
          short   - outside cases found within 28 updates.
        Finite observations only: no whole-ray coverage and no proof.
    """
    cap_counts = {ir.CAPTURED: 0, ir.NOT_CAPTURED: 0, ir.UNRESOLVED: 0}
    mismatches = 0
    for n in range(1, capture_bound + 1):
        a = ir.captures(n - 1 + H[2])
        b = ir.captures(27 * n - 22 - 1 + H[2])
        cap_counts[a] += 1
        cap_counts[b] += 1
        if a != b and ir.UNRESOLVED not in (a, b):
            mismatches += 1
    same = either_n = nontrivial = short = 0
    outside = set()
    _, _, _, screen = root_screen()
    for n in range(1, search_bound + 1):
        lo, up = n, 27 * n - 22
        found_either = got_same = False
        for lap in range(laps):
            p1 = p2 = 2
            for _ in range(14):
                lo, p1 = nstep(lo, p1)
                up, p2 = nstep(up, p2)
            same_hit = up == 27 * lo - 22 and lo > 0
            other_hit = lo == 27 * up - 22 and up > 0
            if same_hit and not got_same:
                got_same = True
                same += 1
            if not found_either and (same_hit or other_hit):
                found_either = True
                either_n += 1
                m = lo if same_hit else up
                if m > 1 and m < n:
                    nontrivial += 1
                    if ((n - 1) % 16384) + 1 not in screen:
                        outside.add(n)
                        if (lap + 1) * 14 <= 28:
                            short += 1
    return mismatches, cap_counts, same, either_n, nontrivial, len(outside), short


def phase_control(laps=8):
    """Negative control: the original frozen-phase bug must be detectable.

    The first version advanced the lower arm's phase but called
    nstep(up, 2) for the upper arm on every lap.  Under that bug n=13
    falsely reduces after five laps; with equal advancing phases it must not.
    """
    def reduces(n, buggy):
        lo, up = n, 27 * n - 22
        p1 = p2 = 2
        for lap in range(laps):
            for _ in range(14):
                lo, p1 = nstep(lo, p1)
                if buggy:
                    up, _ = nstep(up, 2)
                else:
                    up, p2 = nstep(up, p2)
            if up == 27 * lo - 22 and lo < n:
                return lap + 1
        return None
    buggy = reduces(13, True)
    if buggy != 5:
        fail("phase control did not reproduce the frozen-phase false hit")
    if reduces(13, False) is not None:
        fail("phase control: n=13 still reduces with correct phases")
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--capture-bound", type=int, default=3000)
    ap.add_argument("--laps", type=int, default=6)
    ap.add_argument("--search-bound", type=int, default=200000)
    args = ap.parse_args()
    known, _ = ir.check_links(4)
    loops, mergers, singletons = d2_classifier()
    loop_properties(loops)
    merge, reduce, union, screen = root_screen()
    steps = verify_bridge_steps(known)
    mismatches, cap_counts, same, either, nontrivial, outside, short = root_attack(
        args.capture_bound, args.laps, args.search_bound)
    phase_control()
    if (args.search_bound, args.laps) == (100000, 8):
        if (same, either, nontrivial, outside, short) != (5894, 7770, 967, 732, 270):
            fail("pinned bounded root-search counts changed")
    if mismatches or cap_counts.get(ir.UNRESOLVED, 0):
        fail("capture check did not conclusively pass")
    print("PASS thorough affine-root review")
    print("  D2 classifier         : 4 loops, 21 mergers, 1 isolated return (7,2)")
    print("  loop properties       : multiples of nine, factor bounds hold")
    print("  root screen           : %d merges, %d reductions, %d classes covered" % (merge, reduce, union))
    print("  BRIDGES witness steps : %d steps fully verified (identity, chain, rank)" % steps)
    print("  root capture attack   : %d mismatches for n <= %d; outcomes %r"
          % (mismatches, args.capture_bound, cap_counts))
    print("  phase negative control: frozen-phase false hit reproduced, correct phases reject it")
    print("  bounded root search   : n <= %d, %d laps, equal advancing phases" % (args.search_bound, args.laps))
    print("    same-orientation return  : %d" % same)
    print("    either orientation       : %d" % either)
    print("    nontrivial (>1, strictly smaller): %d" % nontrivial)
    print("    outside the 371-class screen   : %d" % outside)
    print("    found within 28 updates        : %d" % short)
    return 0


if __name__ == "__main__":
    sys.exit(main())
