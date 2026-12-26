"""Refine the undecided residues from lifts19.py through source clock 29.

Run python3 certificates/frontier/basin_frontier/lifts19_refinement.py
or add --rows for exact certificates. Scope: conditional strict descent
of B1 parameters in the seven-step map, not global capture.

Starting with the 1790 residual residues modulo 2^21, split each
remaining residue t0 modulo M/2 into t0 and t0+M/2 modulo M at each
clock k=23,...,29, where M=2^(k-1). Search inverse affine rays of
depth at most k through clock 25. For clocks 26 through 29 use
only the first two phase-compatible partner clocks (including
zero when applicable) to limit the cost of replay. Every successful certificate compares two entire
affine trajectories using the physical replay in lifts19.py and an
independent normalized-coordinate replay. If the partner is c*n+d
for source M*n+t, then 0<c<=M and 0<d<t give strict decrease for
every integer n>=0. The matched phase is also checked.

Disjointness follows by expanding only the remaining residues.
At modulus 2^24 the residual 9245 classes comprise all the missing
classes of this search among 6912*8 classes. Exactly 46051 classes
are certified by the two scripts together; the 74 parent classes
from PR #143 are excluded from both counts. At modulus 2^28,
799457 of 884736 classes are certified, leaving 85279. Failure to find a
certificate is not evidence for noncapture or nonexistence of a
partner. AI-assisted written argument with exact executable checks,
not a Lean formalization.
"""
import sys
from collections import Counter

import lifts19 as old


def normalized(c, d, ticks):
    """Separate replay, using z directly (not the physical height)."""
    a, b, phase = 6*c, 6*d, 1
    for _ in range(ticks):
        old.require(a > 0 and a % 2 == 0 and b > 0)
        bit = b % 2
        multiplier = 3 if bit == old.H[phase] else 1
        a, b = multiplier*a//2, (multiplier*b+bit)//2
        phase = (phase+1) % 7
    old.require(a > 0 and b > 0)
    return a, b, phase


def partner(t, M, a, b, p, K):
    """Search integer inverse affine rays up to the stated partner clock."""
    nodes = [(a, b)]
    for l in range(K+1):
        if (p-l) % 7 == 1:
            for u, v in nodes:
                if u % 6 == v % 6 == 0:
                    c, d = u//6, v//6
                    if 0 < c <= M and 0 < d < t:
                        return c, d, l
        if l == K:
            break
        h = old.H[(p-l-1) % 7]
        prev = []
        for x, y in nodes:
            for m, s in ((1, 1-h), (3, h)):
                u, v = 2*x, 2*y-s
                if u % m == v % m == 0 and v > 0:
                    prev.append((u//m, v//m))
        nodes = prev
    return None


def replay(t, M, k, c, d, l, a, b, p):
    old.require(0 < c <= M and 0 < d < t and (k-l) % 7 == 0)
    old.require(old.physical(c, d, l) == (a, b, p))
    old.require(normalized(M, t, k) == (a, b, p))
    old.require(normalized(c, d, l) == (a, b, p))


def main():
    res = []
    for i in range(128):
        if i in old.PR143:
            continue
        for j in range(128):
            t = 19+128*i+16384*j
            a,b,p = old.physical(old.M,t,22)
            hit = old.partner(t,a,b)
            if hit is None:
                res.append(t)
            else:
                c,d,l = hit
                replay(t,old.M,22,c,d,l,a,b,p)
    old.require(len(res) == len(set(res)) == 1790)
    expected = {
        23: {9:381,16:160,2:52,23:4},
        24: {10:92,17:72,3:22,24:8},
        25: {4:1020,11:945,18:313,25:21},
    }
    for k in range(23,26):
        M = 2**(k-1)
        new = []
        counts = Counter()
        for t0 in res:
            for t in (t0,t0+M//2):
                old.require(0 < t < M and t % 128 == 19
                            and ((t % 16384)-19)//128 not in old.PR143)
                a,b,p = old.physical(M,t,k)
                hit = partner(t,M,a,b,p,k)
                if hit is None:
                    new.append(t)
                    continue
                c,d,l = hit
                replay(t,M,k,c,d,l,a,b,p)
                counts[l] += 1
                if "--rows" in sys.argv:
                    print(k,t,c,d,l,a,b,p)
        old.require(len(new) == len(set(new)))
        old.require(len(new)+sum(counts.values()) == 2*len(res))
        old.require(counts == expected[k])
        print(k, "new", sum(counts.values()), "remaining", len(new),
              "by partner clock", sorted(counts.items()), flush=True)
        res = new
    old.require(len(res)==9245)
    print("Total certified at modulus 2^24:", 6912*8-len(res), "of",6912*8)


    short = {26: {5: 815, 12: 1020}, 27: {6: 804, 13: 280},
             28: {7: 8141}, 29: {1: 23472, 8: 3871}}
    for k in range(26, 30):
        M = 2**(k-1)
        new = []
        counts = Counter()
        cap = 7 + k % 7
        for parent in res:
            for t in (parent, parent + M//2):
                a, b, p = old.physical(M, t, k)
                hit = partner(t, M, a, b, p, cap)
                if hit is None:
                    new.append(t)
                    continue
                c, d, l = hit
                replay(t, M, k, c, d, l, a, b, p)
                counts[l] += 1
                if "--rows" in sys.argv:
                    print(k, t, c, d, l, a, b, p)
        old.require(len(new) == len(set(new)))
        old.require(len(new) + sum(counts.values()) == 2*len(res))
        old.require(counts == short[k])
        print(k, "new", sum(counts.values()), "remaining", len(new),
              "by partner clock", sorted(counts.items()), flush=True)
        res = new
    old.require(len(res) == 85279)
    print("Total certified at modulus 2^28:", 6912*128-len(res), "of", 6912*128)


if __name__ == "__main__":
    main()
