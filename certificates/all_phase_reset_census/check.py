"""Exact independent positive-coordinate census of primitive all-phase resets."""
import argparse
from collections import Counter

def necklaces(p):
    """Generate lexicographically minimal aperiodic binary necklaces."""
    a = [0]*(p+1)
    def gen(t, k):
        if t > p:
            if k == p:
                yield tuple(a[1:])
            return
        a[t] = a[t-k]
        yield from gen(t+1, k)
        for j in range(a[t-k]+1, 2):
            a[t] = j
            yield from gen(t+1, t)
    yield from gen(1, 1)

def proper_divisors(p):
    return [d for d in range(1, p) if p % d == 0]

def primitive_rooted_count(p):
    # Every rooted binary word has exactly one least period dividing p.
    return 2**p - sum(primitive_rooted_count(d) for d in proper_divisors(p))

def step(h, z):
    if h:
        return (3*z+1)//2 if z % 2 else z//2
    return (z+1)//2 if z % 2 else 3*z//2

def lap(w, z):
    for h in w:
        z = step(h, z)
    return z

def capacity(w):
    """0 means no qualifying interval even for N=1, not a claim for N=0."""
    p = len(w)
    rotations = []
    r = []
    for i in range(p):
        rot = w[i:] + w[:i]
        a = lap(rot, 1)
        if a-1+w[i] > 2:
            return 0
        # At a low height, physical seed 1 corresponds to z=2.
        if not w[i] and lap(rot, 2) != a:
            return 0
        r.append(a)
        rotations.append(rot)
    b = [a-1+h for a,h in zip(r,w)]
    if 0 not in b or any(step(w[i], r[i]) != r[(i+1)%p] for i in range(p)):
        return 0
    # At a height-zero phase the N+1 seeds 0,...,N must coalesce;
    # each step has at most two preimages, so N <= 2**p-1.
    for n in range(2, 2**p+1):
        if any(lap(rot, n+1-h) != a for rot,h,a in zip(rotations,w,r)):
            return n-1
    raise AssertionError("preimage bound violated")

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--max-period", type=int, default=24, choices=range(2,26))
    args = ap.parse_args()
    for p in range(2, args.max_period+1):
        hist = Counter()
        best = -1
        witness = None
        for w in necklaces(p):
            val = capacity(w)
            hist[val] += 1
            if val > best:
                best, witness = val, w
        count = sum(hist.values())
        assert count*p == primitive_rooted_count(p)
        print(p, count, best, hist[best], ''.join(map(str,witness)),
              ''.join(f"{k}:{v}," for k,v in sorted(hist.items())), flush=True)

if __name__ == "__main__":
    main()
