"""Exact common-residue mass bounds, with independent census comparison.

Run with a TSV-like text file emitted by joint_residue_check.cpp.
Uses only integer arithmetic; no numerical root finder or floating point.
"""
import argparse
import hashlib
import json
from pathlib import Path

S = 2**24
G = 10**9
MODULUS = 3**9
RECEIPT_SHA256 = "ad4c4f45d45d94f4f5ff08ace7f878bdf7c118cbe702ce7ec9c04b85f7fa00ed"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read_receipt():
    raw = Path(__file__).with_name("growth_certificate.json").read_bytes()
    require(hashlib.sha256(raw).hexdigest() == RECEIPT_SHA256, "receipt pin mismatch")
    receipt = json.loads(raw)
    require((receipt["forcing"], receipt["physical_length"], receipt["odd_limit"])
            == ([1, 0, -1], 24, 8), "wrong model")
    rows = {}
    groups = {}
    for o, group in enumerate(receipt["groups"]):
        d = 3**(o+1)
        residues = [r for r in range(d) if r%3]
        values = group["counts_at_unit_residues_in_ascending_order"]
        require(group["odd_count"] == o and group["parent_modulus"] == d
                and len(residues) == len(values), "bad group")
        groups[o] = (group["formulas"], group["min_offset"], group["max_offset"])
        rows.update({(o, r): n for r, n in zip(residues, values)})
    require(len(groups) == 9 and len(rows) == MODULUS-1, "incomplete receipt")
    return groups, rows


def read_census(path):
    groups, rows = {}, {}
    for line in path.read_text().splitlines():
        kind, *fields = line.split()
        if kind == "G":
            o, n, lo, hi = map(int, fields)
            require(o not in groups, "duplicate group")
            groups[o] = (n, lo, hi)
        elif kind == "R":
            o, r, n = map(int, fields)
            require((o, r) not in rows, "duplicate row")
            rows[o, r] = n
        else:
            raise ValueError("unknown census line")
    return groups, rows


def floor_weights(p, q):
    factor = S**p
    weights = []
    for o in range(9):
        target = G**q * 3**(o*p)
        lo, hi = 0, G+1
        while hi-lo > 1:
            mid = (lo+hi)//2
            if mid**q * factor <= target:
                lo = mid
            else:
                hi = mid
        require(lo**q * factor <= target < (lo+1)**q * factor, "bad power bracket")
        weights.append(lo)
    return weights


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("census", type=Path)
    args = parser.parse_args()
    groups, rows = read_receipt()
    require(read_census(args.census) == (groups, rows), "independent census mismatch")
    print(f"Matched {len(groups)} groups and {len(rows)} residue-count entries; "
          f"{sum(n for n, _, _ in groups.values())} formulas")
    # Common parent residues modulo 3^9, not a Cartesian product of residues.
    common = [(r, tuple(rows[o, r % 3**(o+1)] for o in range(9)))
              for r in range(MODULUS) if r%3]
    require(len(common) == 13122, "incomplete common residue grid")
    for p, q, upper in [(11, 20, False), (1377, 2500, False), (5509, 10000, True)]:
        weights = floor_weights(p, q)
        if upper:
            weights = [w+1 for w in weights]
        mass, residue, counts = min((sum(w*c for w,c in zip(weights, counts)), r, counts)
                                    for r, counts in common)
        require(mass < G if upper else mass > G, "requested bound not certified")
        print(f"s={p}/{q}: {'strict upper' if upper else 'lower'} weights={weights}")
        print(f"min mass numerator={mass}; denominator={G}; residue={residue}; counts={counts}")


if __name__ == "__main__":
    main()
