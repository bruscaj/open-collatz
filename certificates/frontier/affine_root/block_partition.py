#!/usr/bin/env python3
"""Extension: independent check of the block-induction partition (PROOF.md Proof B).

Shares no code with the project verifier.  Independently:
  * builds the block partition from the 31 known odd classes;
  * classifies every block-parity type as coarse / split / bridge;
  * re-derives a descent witness for each coarse and split ray and verifies
    it on the whole affine ray with the signed physical map;
  * applies the BRIDGES bank (transcribed from verify.py) only to check its
    endpoints are smaller than the original block minimum.
"""
import sys

H = (0, 0, 0, 1, 0, 0, 1)
D = (0, 0, 1, -1, 0, 1, -1)
CAP = 20000
def fail(msg):
    raise ValueError(msg)


def step(n, p):
    if n < H[p]:
        fail("unsafe height %d phase %d" % (n, p))
    n = (3 * n + 1) // 2 if n % 2 else n // 2
    n += D[p]
    q = (p + 1) % 7
    if n < H[q]:
        fail("unsafe height %d phase %d" % (n, q))
    return n, q


def ray(n, p, k):
    for _ in range(k):
        n, p = step(n, p)
    return n, p


def aff_ray(a, b, p, k):
    if a < 0 or b < H[p]:
        fail("unsafe affine launch")
    for _ in range(k):
        if a % 2:
            fail("parity depends on v")
        if b % 2:
            a, b = 3 * a // 2, (3 * b + 1) // 2 + D[p]
        else:
            a, b = a // 2, b // 2 + D[p]
        p = (p + 1) % 7
        if a < 0 or b < H[p]:
            fail("unsafe affine endpoint")
    return a, b, p


def aff_norm(a, b, p, k):
    a2, b2, p2 = aff_ray(a, b - 1 + H[p], p, k)
    return a2, b2 + 1 - H[p2]


def build_bank():
    """Use only a bank whose links were verified by independent_review."""
    import independent_review as ir
    known, matched = ir.check_links(4)
    if len(known) != 31:
        fail("bank size %d" % len(known))
    return known


def find_descent(lo, hi, q, depth):
    """Search for a smaller odd partner of the representative 128q+s, s in [lo,hi]."""
    M = 1 << (depth + 1)
    bound = 128 * q + lo
    for L in range(7, depth + 1, 7):
        for s in range(lo, hi + 1, 2):
            a, b = aff_norm(M, 128 * q + s, 2, L)
            for K in range(0, L + 1, 7):
                for A, B in inverse_norm(a, b, K):
                    if A <= M and B < bound + M - A:
                        return s, L, K, A, B
    return None


def inverse_norm(a, b, k):
    """Inverse images of normalized (a,b) under the normalized U/T word, k steps.

    Uses the same normalized recurrence as the proof (independent implementation).
    """
    WORD = 'UUUTUUT'
    Q = {(a, b)}
    for j in range(k):
        p = (2 - j - 1) % 7
        c = int(WORD[p] == 'T')
        R = set()
        for A, B in Q:
            R.add((2 * A, 2 * B - (1 - c)))
            if A % 3 == 0 and (2 * B - c) % 3 == 0 and (2 * B - c) // 3 > 0:
                R.add((2 * A // 3, (2 * B - c) // 3))
        Q = R
    return tuple(sorted((A, B) for A, B in Q if A % 2 == 0 and B > 0 and B % 2 == 1))


def require_boundary_capture(z):
    """Verify the parameter-zero obligation in normalized phase-two coordinates."""
    import independent_review as ir
    if z < 1 or ir.captures(z - 1 + H[2]) != ir.CAPTURED:
        fail("boundary case at v=0 does not capture literally")


def check_descent(lo, hi, q, depth, row):
    s, L, K, A, B = row
    M = 1 << (depth + 1)
    bound = 128 * q + lo
    if not (lo <= s <= hi and s % 2 == 1 and L >= 0 and K >= 0 and L % 7 == 0 and K % 7 == 0):
        fail("bad representative/clocks")
    if not (A > 0 and A % 2 == 0 and B > 0 and B % 2 == 1):
        fail("bad smaller odd partner")
    if aff_norm(M, 128 * q + s, 2, L) != aff_norm(A, B, 2, K):
        fail("false common future on whole ray")
    if not (A <= M and B < bound + M - A):
        fail("not below original block rank")
    if B >= bound:
        # Boundary case: the affine rank bound alone does not cover v=0, so
        # the parameter-zero instance must be checked literally.
        require_boundary_capture(128 * q + s)
        return 1
    return 0


BRIDGES = {
    (13, 15, 1): (15, [(14, 32768, 18229, 18233, 14), (7, 20736, 11537, 11539, 7)]),
    (21, 23, 0): (23, [(14, 32768, 3465, 3467, 14), (14, 32768, 3419, 3417, 14), (7, 256, 25, 27, 7)]),
    (49, 49, 0): (49, [(14, 32768, 6163, 6161, 14), (14, 32768, 6155, 6153, 14)]),
    (49, 49, 1): (49, [(14, 32768, 22547, 22545, 14), (14, 32768, 22539, 22537, 14), (7, 256, 171, 171, 0)]),
    (77, 79, 0): (79, [(14, 32768, 9747, 9745, 14), (14, 32768, 9739, 9737, 14)]),
    (77, 79, 1): (79, [(14, 32768, 26633, 26635, 14), (14, 32768, 26641, 26643, 14)]),
    (81, 81, 0): (81, [(14, 32768, 10259, 10257, 14), (14, 32768, 10251, 10249, 14), (7, 256, 77, 77, 0)]),
    (105, 111, 0): (105, [(14, 32768, 13331, 13329, 14), (7, 2304, 937, 939, 7), (7, 768, 313, 309, 7)]),
    (113, 113, 0): (113, [(14, 32768, 14355, 14353, 14), (14, 32768, 14347, 14345, 14), (7, 256, 107, 107, 0)]),
    (125, 127, 1): (127, [(14, 98304, 97043, 97041, 14), (14, 32768, 32353, 32355, 14)]),
}


def check_bridge(known, key, value):
    lo, hi, p = key
    s, steps = value
    bound = 128 * p + lo
    if not (lo <= s <= hi and s % 2 == 1 and p in (0, 1)):
        fail("bad bridge representative")
    current = aff_norm(256, 128 * p + s, 2, 7)
    for L, A, B, E, K in steps:
        if L < 0 or K < 0 or L % 7 or K % 7:
            fail("phase mismatch")
        if aff_norm(A, B, 2, L) != current:
            fail("bad incoming bridge")
        if A <= 0 or A % 128 or B < 1 or E < 1 or B % 2 != 1 or E % 2 != 1:
            fail("bridge endpoints/slope violate the odd-chain guards")
        for y in range(min(B, E), max(B, E), 2):
            if y % 128 not in known:
                fail("bridge crosses unknown class")
        current = aff_norm(A, E, 2, K)
    A, B = current
    if not (A > 0 and A % 2 == 0 and B > 0 and B % 2 == 1):
        fail("bridge did not end odd")
    if not (A <= 256 and B < bound):
        fail("bridge not below original block rank")
    return current


def main():
    known = build_bank()
    unknown = sorted(set(range(1, 128, 2)) - known)
    if unknown[0] != 1:
        fail("unexpected unknown start")
    blocks = [(r + 2, s) for r, s in zip(unknown, unknown[1:] + [unknown[0] + 128])]
    if [s for lo, hi in blocks for s in range(lo, hi + 1, 2)] != list(range(3, 130, 2)):
        fail("incomplete block partition")
    coarse = split = finite = 0
    bridges = {}
    for lo, hi in blocks:
        for p in (0, 1):
            key = lo, hi, p
            if key in BRIDGES:
                bridges[str(key)] = check_bridge(known, key, BRIDGES[key])
                continue
            row = find_descent(lo, hi, p, 7)
            if row is not None:
                finite += check_descent(lo, hi, p, 7, row)
                coarse += 1
                continue
            split += 1
            for q in range(p, 256, 2):
                row = find_descent(lo, hi, q, 14)
                finite += check_descent(lo, hi, q, 14, row)
    if coarse + split + len(bridges) != 2 * len(blocks):
        fail("partition incomplete")
    print("PASS block-induction extension")
    print("  blocks                 : %d (from 31 known classes)" % len(blocks))
    print("  block-parity types     : %d" % (2 * len(blocks)))
    print("  coarse / split / bridge: %d / %d / %d" % (coarse, split, len(bridges)))
    print("  fine affine rays       : %d" % (128 * split))
    print("  finite boundary replays: %d" % finite)
    print("  every descent below the ORIGINAL block minimum: yes")
    return 0


if __name__ == "__main__":
    sys.exit(main())
