"""Exact affine descent on the remaining lifts of B1(19 mod 128).

Partial result for #7, in the seven-step system of PROOF.md section 1.
Use the normalized coordinate z = height + 1 - H[p]. B(t) starts at
(6t, 1). The five guards miss every t = 19 mod 128 by
b1_residue_19_not_self_certified. Exclude all 74 parent classes from
PR #143 before lifting the other 54 classes another seven bits.

Claim: 5122 of those 6912 lifts admit the following sufficient rule.
For each emitted row and every integer n >= 0, B(M*n+t0) at tick 22
and B(c*n+d) at the printed partner clock meet at (a*n+b, 2).
The original parameter decreases since c <= M and 0 < d < t0.
In particular all 128 children work for each parent index
5, 6, 52, 71, 87, 101. Example: B(2097152*n+16403) at 22 meets
B(59049*n+462) at 1 at (531441*n+4158, 2).

Proof by exact finite certificates: in physical(), the even slope
before every tick fixes parity for the entire ray. The intercept
therefore determines the multiplier and the physical update is
affine, exactly as coded. The lower bound at n=0 suffices because
all slopes stay positive. Induction gives the stated endpoint for
every n. Each candidate is replayed forward on both sides, including
phase. The inverse search uses 2*z_next = m*z + (z mod 2), with
m=3 when z mod 2 equals H[p] and m=1 otherwise. Its completeness is
unnecessary. Each pair (i,j) gives a distinct residue modulo M by
uniqueness of base-128 digits. The checks below count these residues.

This gives conditional descent, not global capture. No failure of
descent is inferred for the other 1790 lifts. Disjointness is relative
to the 74 rows only. See selector.py for the prior coordinate replay.
AI-assisted written argument and executable check, no Lean claim.

Run with Python 3, no dependencies. The optional --rows prints
(t0, c, d, partner clock, normalized endpoint slope, intercept).
The source is 2^21 n + t0 and the partner is c n + d, n >= 0.
"""
import sys
from collections import Counter

# First coordinates of the 74 rows of PR #143, commit 569dc6a1.
PR143 = {
    2, 3, 7, 9, 10, 11, 13, 15, 18, 19, 21, 22, 23, 25, 26, 27,
    29, 31, 33, 34, 35, 36, 37, 38, 43, 46, 47, 49, 50, 51, 53, 54,
    55, 58, 59, 62, 63, 66, 67, 68, 69, 74, 75, 79, 82, 83, 84, 85,
    90, 91, 92, 93, 94, 95, 96, 98, 99, 103, 105, 106, 107, 108, 109, 110,
    111, 112, 114, 115, 117, 118, 122, 123, 125, 127
}
H = (0, 0, 0, 1, 0, 0, 1)
D = (0, 0, 1, -1, 0, 1, -1)
M = 2**21


def require(ok):
    if not ok:
        raise ValueError("invalid affine certificate")


def physical(a, b, ticks):
    """Replay in physical coordinates, starting at height 6(an+b)-1."""
    a, b, p = 6*a, 6*b-1, 1
    for _ in range(ticks):
        require(a % 2 == 0 and b >= H[p])
        m = 3 if b % 2 else 1
        a, b = m*a//2, (m*b + b % 2)//2 + D[p]
        p = (p+1) % 7
    require(b >= H[p])
    return a, b+1-H[p], p


def partner(t, a, b):
    """Pull the entire normalized endpoint ray back, one level at a time."""
    nodes = [(a, b)]
    for depth in range(1, 23):
        h = H[(2-depth) % 7]
        prev = []
        for x, y in nodes:
            for m, s in ((1, 1-h), (3, h)):
                u, v = 2*x, 2*y-s
                if u % m or v % m or v <= 0:
                    continue
                u, v = u//m, v//m
                if depth % 7 == 1 and u % 6 == v % 6 == 0:
                    c, d = u//6, v//6
                    if 0 < c <= M and 0 < d < t:
                        return c, d, depth
                prev.append((u, v))
        nodes = prev
    return None


def main():
    counts = Counter()
    parents = Counter()
    for i in range(128):
        if i in PR143:
            continue
        for j in range(128):
            t = 19 + 128*i + 16384*j
            a, b, p = physical(M, t, 22)
            require(p == 2)
            hit = partner(t, a, b)
            if hit is None:
                continue
            c, d, depth = hit
            require(0 < c <= M and 0 < d < t)
            require(physical(c, d, depth) == (a, b, p))
            counts[depth] += 1
            parents[i] += 1
            if "--rows" in sys.argv:
                print(t, c, d, depth, a, b)
    require(counts == {1: 2471, 8: 1502, 15: 1106, 22: 43})
    require({i for i in parents if parents[i] == 128} == {5, 6, 52, 71, 87, 101})
    print("By partner clock:", sorted(counts.items()))
    print("New lifts:", sum(counts.values()))
    print("Fully covered parents:", sorted(i for i in parents if parents[i] == 128))


if __name__ == "__main__":
    main()
