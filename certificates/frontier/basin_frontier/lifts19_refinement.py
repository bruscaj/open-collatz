"""Refine the undecided residues from lifts19.py through source clock 32.

Run python3 certificates/frontier/basin_frontier/lifts19_refinement.py
or add --rows for exact certificates. Scope: conditional strict descent
of B1 parameters in the seven-step map, not global capture.

Starting with the 1790 residual residues modulo 2^21, split each
remaining residue t0 modulo M/2 into t0 and t0+M/2 modulo M at each
clock k=23,...,29, where M=2^(k-1). Search inverse affine rays of
depth at most k through clock 25. For clocks 26 through 29 use
initially the first two phase-compatible partner clocks (including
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
the first pass covers 799457 of 884736 classes. The indexed pass
adds 5790, leaving 79489. A further same-clock search at clock 29
and refinement through clocks 30--32 check only these survivors.

For partner depth L = 15 or 22 put S = 2^(L-1). A launch with
parameter S*q+r, 1 <= r <= S, has normalized endpoint s*q+y at
phase 2. The first multiplier is 3 and the initial slope is 6*S,
so s is 9 times a power of 3. For a source endpoint a*n+b, match
s dividing a and y congruent to b modulo s. Substituting
q=(a/s)*n+(b-y)/s gives partner parameter c*n+d. The check d>0
forces q>=0 throughout since r<=S. Direct forward replay verifies
each match. Only survivors enter the next pass.

At modulus 2^28 and source clock 29, use a reverse search for a
partner at the same clock. Since a = 3^e is the
source endpoint slope, a partner slope c must satisfy
6*c*3^j = 2^29*a. Thus c <= 2^28 iff j >= e-1; integrality
requires j <= e-1. Consequently c = 2^28 and exactly e-1 of
the 29 multipliers must be 3. Any such ray is determined by its
intercept. Because c = M, strict descent is exactly d < t.
The recursion keeps the exact number of remaining multiplier-3
ticks. Each accepted row is checked with the original affine
physical replay and separate normalized replay. The reverse
search need not be complete for the positive result.

For pruning, the recurrence in maximum_offsets bounds the affine
numerator offset for every prefix of length r with exactly j
multipliers 3 (disregarding parity feasibility). If at partner
clock r the coordinate y satisfies 2^r*y > 6*(t-1)*3^j +
max_offset[r][j], no start d<t can reach y in that prefix.
The new refinement again splits only survivors, testing the first
two phase-compatible partner clocks at 30, 31 and 32.
The total is 6609258 of 7077888 at modulus 2^31, with 468630
classes not certified by the bounded search.

Failure to find a certificate is not evidence for noncapture or nonexistence of a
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


def indexed_pass(res, source, depth):
    """Join exact affine endpoints at the source clock and a partner clock."""
    M = 2**28
    stride = 2**(depth-1)
    targets = {t: old.physical(M, t, source) for t in res}
    unique = {a for a, b, p in targets.values()}
    max_slope = max(unique)
    slopes = set()
    power = 9
    while power <= max_slope:
        if any(a % power == 0 and stride*(a//power) <= M for a in unique):
            slopes.add(power)
        power *= 3
    wanted = {(s, b % s) for a, b, p in targets.values()
              for s in slopes if a % s == 0 and stride*(a//s) <= M}
    index = {}
    for r in range(1, stride+1):
        s, y, _ = old.physical(stride, r, depth)
        key = (s, y % s)
        if key in wanted:
            index.setdefault(key, []).append((r, y))
    remaining = []
    for t, (a, b, p) in targets.items():
        found = False
        for s in sorted(slopes):
            if a % s or stride*(a//s) > M:
                continue
            for r, y in index.get((s, b % s), ()):
                c = stride*(a//s)
                d = r + stride*((b-y)//s)
                if 0 < d < t:
                    replay(t, M, source, c, d, depth, a, b, p)
                    if "--rows" in sys.argv:
                        print(source, t, c, d, depth, a, b, p)
                    found = True
                    break
            if found:
                break
        if not found:
            remaining.append(t)
    print("Source", source, "partner", depth, "new", len(res)-len(remaining),
          "remaining", len(remaining), flush=True)
    return remaining


def maximum_offsets(k):
    """Upper bound for the affine numerator offset, ignoring parity feasibility."""
    rows = [{0: 0}]
    for r in range(1, k+1):
        h = old.H[r%7]
        row = {}
        for j, offset in rows[-1].items():
            for m, bit, count in ((1,1-h,j),(3,h,j+1)):
                val = m*offset + bit*2**(r-1)
                row[count] = max(row.get(count,0),val)
        rows.append(row)
    return rows


MAX_OFFSETS = maximum_offsets(29)
POW3 = [3**i for i in range(30)]


def same_clock(t, M, k, a, b, p):
    j, x = 0, a
    while x % 3 == 0:
        j += 1
        x //= 3
    old.require(x == 1 and j >= 1 and k == 29 and M == 2**(k-1)
                and p == (1+k)%7)
    def visit(y, left, threes):
        if threes < 0 or threes > left or y <= 0:
            return None
        if (y << left) > 6*(t-1)*POW3[threes]+MAX_OFFSETS[left][threes]:
            return None
        if left == 0:
            if y % 6 == 0 and 0 < y//6 < t:
                return y//6
            return None
        h = old.H[left%7]
        # At this node y is the normalized coordinate at partner clock left.
        # Undo the update at phase (1 + left - 1) % 7.
        if threes:
            v = 2*y-h
            if v % 3 == 0:
                d = visit(v//3, left-1, threes-1)
                if d is not None:
                    return d
        if left > threes:
            return visit(2*y-(1-h), left-1, threes)
        return None
    d = visit(b, k, j-1)
    if d is None:
        return None
    return M, d, k


def continue_refinement(res):
    k = 29
    M = 2**28
    survivors = []
    for t in res:
        a,b,p = old.physical(M,t,k)
        hit = same_clock(t,M,k,a,b,p)
        if hit is None:
            survivors.append(t)
            continue
        c,d,l = hit
        replay(t,M,k,c,d,l,a,b,p)
        if "--rows" in sys.argv:
            print(k,t,c,d,l,a,b,p)
    old.require(len(survivors) == len(set(survivors)))
    print("Same clock 29 new",len(res)-len(survivors),"remaining",len(survivors),flush=True)
    old.require(len(survivors) == 79284)
    res = survivors
    expected = {30: {2: 1952, 9: 15825}, 31: {3: 710, 10: 4391},
                32: {4: 35736, 11: 48596}}
    for k in range(30,33):
        M = 2**(k-1)
        new = []
        counts = Counter()
        cap = 7 + k%7
        for t0 in res:
            for t in (t0,t0+M//2):
                a,b,p = old.physical(M,t,k)
                hit = partner(t,M,a,b,p,cap)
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
        print(k,"new",sum(counts.values()),"remaining",len(new),"by partner clock",sorted(counts.items()),flush=True)
        res = new
    old.require(len(res) == 468630)
    print("Total certified at modulus 2^31:",6912*1024-len(res),"of",6912*1024,flush=True)
    return res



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


    for depth, expected_remaining in ((15, 81048), (22, 79489)):
        res = indexed_pass(res, 29, depth)
        old.require(len(res) == len(set(res)) == expected_remaining)
    print("After indexed passes:", 6912*128-len(res), "of", 6912*128)
    continue_refinement(res)


if __name__ == "__main__":
    main()
