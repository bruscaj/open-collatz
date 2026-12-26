"""Exact controls for sparse omissions in first-level mixing (issue #102).

Python 3.8+, no external packages. See the accompanying written proof.
These are exhaustive finite checks, not the proof of the general statements.
"""
import argparse
import json
from collections import Counter, defaultdict
from itertools import combinations
from math import comb
from pathlib import Path


def require(condition, label):
    if not condition:
        raise ValueError(label)


def predicted(q, k):
    """Number of parent triples by occupancy, only for k <= 3."""
    C = comb(q + k, k)
    if k <= 1 or q == 0:
        pairs = triples = 0
    elif k == 2:
        pairs, triples = q, 0
    else:
        pairs, triples = comb(q, 2) + 2, q - 1
    return Counter({1: C - 2 * pairs - 3 * triples, 2: pairs, 3: triples})


def check(n, k, direct):
    q = n - k
    M, C = 3**q, comb(n, k)
    mod = 3 * M
    w = 3 * pow(2, -1, mod) % mod
    wp = [pow(w, e, mod) for e in range(q + 1)]
    unit = pow(2, q, mod)
    offset = (2 * M - 2**(n + 1)) % mod
    transformed = defaultdict(lambda: [0, 0, 0])
    original = Counter()
    separated = set()
    for missing in combinations(range(1, n + 1), k):
        es = [q + i - r for i, r in enumerate(missing, 1)]
        require(all(0 <= e <= q for e in es), "exponent range")
        require(all(a >= b for a, b in zip(es, es[1:])), "exponent order")
        y = sum(2**i * wp[e] for i, e in enumerate(es, 1)) % mod
        c, d = y % M, y // M
        transformed[c][d] += 1
        if all(b-a > 1 for a, b in zip(missing, missing[1:])):
            require(c not in separated, "nonadjacent parent collision")
            separated.add(c)
        if direct:
            # Independently evaluate the source's parity-subset expression.
            absent = set(missing)
            x = 0
            for j in range(1, n + 1):
                if j not in absent:
                    x = 3 * x + 2**j
            require(x % mod == (offset + unit*y) % mod, "complement identity")
            original[x % mod] += 1
    G = comb(q+1, k) if k <= q+1 else 0
    require(len(separated) == G, "separated count")
    require(sum(map(sum, transformed.values())) == C, "mass")
    A = sum(max(v)-min(v) for v in transformed.values())
    require(A >= max(0, G-(C-G)//2), "triple occupancy lower bound")
    require(2*n*A >= (2*n-3*k*(k-1))*C, "union bound")
    top_sq = sum(x*x for v in transformed.values() for x in v)
    par_sq = sum(sum(v)**2 for v in transformed.values())
    if direct:
        support = set(original) | {(x+M) % mod for x in original}
        tv_num = sum(abs(original[x]-original[(x-M) % mod]) for x in support)
        require(tv_num == 2*A, "literal translated histogram")
        parents = Counter()
        for x, count in original.items():
            parents[x % M] += count
        require(top_sq == sum(x*x for x in original.values()), "top mass squared")
        require(par_sq == sum(x*x for x in parents.values()), "parent mass squared")
    if k <= 3:
        require(all(max(v) <= 1 for v in transformed.values()), "top-digit collision")
        observed = Counter(sum(v) for v in transformed.values())
        expected = predicted(q, k)
        require(dict(observed) == {j: c for j, c in expected.items() if c},
                "closed form parent occupancy")
        require(A == expected[1]+expected[2], "closed form spread")
    return {"n": n, "k": k, "C": C, "spread": A,
            "topSq": top_sq, "parSq": par_sq}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="check k <= 3 through n=60")
    args = parser.parse_args()
    # Verify every slice through n=14, then tail slices through n=30.
    # The full run extends the tail-only checks through n=60.
    receipt = json.loads(Path(__file__).with_name("receipt.json").read_text())
    prior = {(r["n"], r["n"]-s["q"]): s
             for r in receipt["results"] for s in r["slices"]}
    slices = words = direct_slices = matches = 0
    for n in range(1, (60 if args.full else 30)+1):
        for k in range(n+1 if n <= 14 else min(n, 3)+1):
            row = check(n, k, direct=(n <= 30))
            slices += 1
            direct_slices += n <= 30
            words += row["C"]
            p = prior.get((n,k))
            if p is not None:
                require(all(row[key] == p[key] for key in ("C","spread","topSq","parSq")),
                        "existing receipt mismatch")
                matches += 1
    print(json.dumps({"status": "PASS", "slices": slices, "words": words,
                      "independent_direct_slices": direct_slices,
                      "existing_receipt_slices_matched": matches,
                      "tail_horizon": 60 if args.full else 30}, sort_keys=True))


if __name__ == "__main__":
    main()
