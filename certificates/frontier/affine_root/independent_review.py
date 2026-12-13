#!/usr/bin/env python3
"""Independent scoped review of the affine-root capture criterion (issue #13).

Shares no code with certificates/frontier/affine_root/verify.py:
  * the signed physical map is re-implemented from its definition;
  * capture is decided by literal orbit iteration onto the fixed cycle;
  * the odd-pair bank is DERIVED here (not transcribed): a class r is a
    direct merger when the whole rays 128v+r and 128v+r+2 have equal images
    after seven updates;
  * the LINKS table is transcribed by hand from Proof A of PROOF.md and each
    row is replayed on whole affine rays (all parameters v >= 0 at once).

Convention (PROOF.md): class r denotes the pair (128v+r, 128v+r+2).  An odd
chain from B to E therefore needs every edge lower endpoint B, B+2, ..., E-2.

Scope: the seven-tick root identity, the conditional link bank (assuming class 17), and the
statement that every positive phase-2 seed has an odd antecedent.  The block
induction, the BRIDGES bank and the residual root are NOT re-checked here.

Usage: python3 independent_review.py [--samples N]
Standard library only; explicit raises survive python -O.
"""
import argparse
import sys

H = (0, 0, 0, 1, 0, 0, 1)
D = (0, 0, 1, -1, 0, 1, -1)
CYCLE = (0, 0, 0, 1, 1, 2, 2)
CAP = 20000

# Hand-transcribed from PROOF.md Proof A: r, A, B, E, L, K.
LINKS = [
    (9, 16384, 1297, 1299, 7, 14),
    (25, 16384, 3345, 3347, 7, 14),
    (41, 16384, 5393, 5395, 7, 14),
    (55, 16384, 7443, 7441, 7, 14),
    (57, 128, 57, 55, 7, 7),
    (73, 16384, 9489, 9491, 7, 14),
    (89, 16384, 11537, 11539, 7, 14),
    (97, 16384, 12561, 12563, 7, 14),
    (105, 16384, 13585, 13587, 7, 14),
    (119, 16384, 15635, 15633, 7, 14),
    (121, 128, 121, 119, 7, 7),
]


def fail(msg):
    raise ValueError(msg)


def step(n, p):
    """One signed physical update: shortcut Collatz on n, then add d[p]."""
    if n < H[p]:
        fail("unsafe height %d at phase %d" % (n, p))
    n = (3 * n + 1) // 2 if n % 2 else n // 2
    n += D[p]
    q = (p + 1) % 7
    if n < H[q]:
        fail("unsafe height %d at phase %d" % (n, q))
    return n, q


def ray(n, p, k):
    for _ in range(k):
        n, p = step(n, p)
    return n, p


CAPTURED, NOT_CAPTURED, UNRESOLVED = 'captured', 'not captured', 'unresolved'


def captures(n, p=2, cap=CAP):
    """Literal orbit iteration from PHYSICAL height n at phase p.

    Returns CAPTURED on a witnessed hit, or UNRESOLVED at the cap.
    NOT_CAPTURED is reserved for separately established noncapture; the
    present routine never infers it from a finite unsuccessful search.
    """
    for _ in range(cap + 1):
        if n == CYCLE[p]:
            return CAPTURED
        n, p = step(n, p)
    return UNRESOLVED


def aff_ray(a, b, p, k):
    """Image of the physical ray n = a*v + b (v >= 0) under k steps.

    The parity guard must hold for every v: a*v+b has constant parity only
    if a is even.
    """
    if a < 0 or b < H[p]:
        fail("unsafe affine launch a=%d b=%d p=%d" % (a, b, p))
    for _ in range(k):
        if a % 2:
            fail("parity of a*v+b depends on v (a odd)")
        if b % 2:
            a, b = 3 * a // 2, (3 * b + 1) // 2 + D[p]
        else:
            a, b = a // 2, b // 2 + D[p]
        p = (p + 1) % 7
        if a < 0 or b < H[p]:
            fail("unsafe affine endpoint")
    return a, b, p


def aff_norm(a, b, p, k):
    """Physical steps on the NORMALIZED ray z = a*v + b, returned normalized."""
    a2, b2, p2 = aff_ray(a, b - 1 + H[p], p, k)
    return a2, b2 + 1 - H[p2]


def check_root():
    """Seven-tick identity in normalized heights: (128v+17,128v+19) -> (27v+5, v+1)."""
    lo = aff_norm(128, 17, 2, 7)
    hi = aff_norm(128, 19, 2, 7)
    if lo != (27, 5) or hi != (1, 1):
        fail("root identity changed: %r %r" % (lo, hi))
    return lo, hi


def derive_direct():
    """Independently derive the direct odd merger classes after seven updates."""
    direct = set()
    for r in range(1, 128, 2):
        if aff_norm(128, r, 2, 7) == aff_norm(128, r + 2, 2, 7):
            direct.add(r)
    if 17 in direct:
        fail("root class 17 unexpectedly merges directly")
    return direct


def check_link_guards(r, A, B, E, L, K):
    if L < 0 or K < 0 or L % 7 or K % 7:
        fail("link %d invalid clocks" % r)
    if A <= 0 or A % 128 or min(B, E) <= 0 or B % 2 != 1 or E % 2 != 1:
        fail("link %d invalid slope or positive odd endpoints" % r)


def check_links(samples, links=None):
    """Replay LINKS on whole rays, then sample v for literal capture equality."""
    links = LINKS if links is None else links
    known = {17} | derive_direct()
    for r, A, B, E, L, K in links:
        if r in known:
            fail("link %d reuses its own conclusion" % r)
        check_link_guards(r, A, B, E, L, K)
        src_lo = aff_norm(128, r, 2, L)
        src_hi = aff_norm(128, r + 2, 2, L)
        alt_lo = aff_norm(A, B, 2, K)
        alt_hi = aff_norm(A, E, 2, K)
        if src_lo != alt_lo or src_hi != alt_hi:
            fail("link %d whole-ray identity failed: lower %r vs %r, upper %r vs %r"
                 % (r, src_lo, alt_lo, src_hi, alt_hi))
        # Each edge (y, y+2) of the odd chain needs class y mod 128 known.
        for y in range(min(B, E), max(B, E), 2):
            if y % 128 not in known:
                fail("link %d depends on unproved class %d" % (r, y % 128))
        known.add(r)
    if len(known) != 31:
        fail("expected 31 odd classes, got %d" % len(known))
    # Literal capture equality (the actual mathematical content of ~), on
    # PHYSICAL heights: at phase 2 the normalized height z is physical z-1.
    mismatches, unresolved, matched = [], [], 0
    for r in sorted(known):
        for v in range(samples):
            a = captures(128 * v + r - 1 + H[2])
            b = captures(128 * v + r + 2 - 1 + H[2])
            if UNRESOLVED in (a, b):
                unresolved.append((r, v, a, b))
            elif a != b:
                mismatches.append((r, v, a, b))
            else:
                matched += 1
    if mismatches:
        fail("capture mismatch on sampled pairs: %r" % (mismatches[:5],))
    if unresolved:
        fail("inconclusive: %d sampled pairs hit the cap (%r...)" % (len(unresolved), unresolved[:3]))
    return known, matched


def check_antecedent():
    """Every positive phase-2 z has odd antecedent 128z-109 (r=19 identity)."""
    if aff_norm(128, 19, 2, 7) != (1, 1):
        fail("r=19 seven-tick identity changed")
    for z in range(1, 512):
        w = 128 * z - 109
        if w < 1 or w % 2 != 1:
            fail("antecedent not odd/positive at z=%d" % z)
        n, p = ray(w - 1 + H[2], 2, 7)
        if n + 1 - H[p] != z:
            fail("antecedent identity failed at z=%d" % z)
    return True


def hostile_controls():
    """Corrupt tables the reviewer must reject (kept as a permanent selftest)."""
    good = LINKS
    cases = [
        ("wrong alternate constant",
         [row for row in good if row[0] != 9] + [(9, 16384, 1297, 1301, 7, 14)]),
        ("even alternate endpoint", good + [(5, 128, 5, 8, 7, 7)]),
        ("dependency on unknown class", good[:-1] + [(5, 128, 5, 7, 7, 7)] + [good[-1]]),
        ("duplicate conclusion", good + [(9, 16384, 1297, 1299, 7, 14)]),
    ]
    for label, table in cases:
        try:
            check_links(1, table)
        except ValueError:
            continue
        fail("corrupt case accepted: %s" % label)
    return len(cases)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--samples", type=int, default=64)
    args = ap.parse_args()
    root = check_root()
    direct = derive_direct()
    known, matched = check_links(args.samples)
    check_antecedent()
    controls = hostile_controls()
    print("PASS independent affine-root review")
    print("  root 7-tick identity   : normalized (128v+17,128v+19) -> %r, %r" % root)
    print("  derived direct mergers : %d classes (from whole-ray images)" % len(direct))
    print("  full odd bank          : %d classes (root 17 + %d direct + %d LINKS)"
          % (len(known), len(direct), len(LINKS)))
    print("  LINKS whole-ray rows   : 11 affine identities replayed")
    print("  literal capture        : %d sampled pairs agree, 0 mismatches, 0 unresolved"
          % matched)
    print("  odd antecedent r=19    : verified for z = 1..511")
    print("  hostile controls       : %d corrupt tables rejected" % controls)
    print("  NOT re-checked here    : block induction, BRIDGES bank, residual root")
    return 0


if __name__ == "__main__":
    sys.exit(main())
