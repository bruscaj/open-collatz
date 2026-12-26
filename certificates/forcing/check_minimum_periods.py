"""Independent signed-affine parity check for primitive clocks of length 2..8.

Enumerates all physical parity words without any height bound, then replays
the exact candidate at every phase. No third-party dependencies.
"""
from itertools import product
from collections import Counter


def require(test, message):
    if not test:
        raise ValueError(message)


def census(p):
    hs = list(product(range(2), repeat=p))
    hist, strict_hist = Counter(), Counter()
    witnesses = {}
    for h in hs:
        rotations = [h[j:] + h[:j] for j in range(1, p)]
        # Match the C++ convention: phase zero is the least low-bit-first mask.
        if any(h[::-1] >= r[::-1] for r in rotations):
            continue
        d = [h[(j+1) % p]-h[j] for j in range(p)]
        roots = {}
        for parity in hs:
            a, b, scale = 1, 0, 1
            for e, impulse in zip(parity, d):
                a *= 3**e
                b = 3**e * b + scale*(e+2*impulse)
                scale *= 2
            denom = scale-a
            require(denom != 0, "zero denominator")
            if b % denom:
                continue
            start = b//denom
            n = start
            pos = n > 0
            for j, (e, impulse) in enumerate(zip(parity, d)):
                if n < h[j] or n % 2 != e:
                    break
                n = ((3*n+1)//2 if e else n//2)+impulse
                pos = pos and n > 0
            else:
                if n == start:
                    z = start+1-h[0]
                    require(z not in roots, "duplicate parity word")
                    roots[z] = pos
        hist[len(roots)] += 1
        strict_hist[sum(roots.values())] += 1
        witnesses["".join(map(str,h))] = roots
    return hist, strict_hist, witnesses


def main():
    # This checker proves the short-period minima without the bound used
    # in the two length-20 computations.
    expected = [(1,1),(1,0),(2,1),(6,5),(2,1),(2,2),(8,8)]
    for p, (mx, strict) in enumerate(expected, 2):
        hist, strict_hist, roots = census(p)
        require((max(hist),max(strict_hist)) == (mx,strict), "extremum mismatch")
        print(f"p={p} necklaces={sum(hist.values())} max={mx} strict={strict}")
        if p == 8:
            w = "11010100"
            require(roots[w] == dict.fromkeys([2,27,29,39,45,54,65,72],True),
                    "eight-positive-cycle witness mismatch")
    print("All signed-affine parity checks passed.")


if __name__ == "__main__":
    main()
