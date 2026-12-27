"""Regenerate the prior residual, run the C++ search, and audit every new ray.

Run from this directory: python3 run_deepen.py
Python and g++ (C++17, __int128) required. Temporary certificates are not
committed. The older checker is used unchanged to regenerate the residual.
"""
import argparse
from collections import Counter
from pathlib import Path
import subprocess
import tempfile

import lifts19 as old
import lifts19_refinement as prior

def require(condition, message):
    if not condition:
        raise ValueError(message)

def prior_residual():
    original = prior.continue_refinement
    captured = []
    def intercept(res):
        result = original(res)
        captured.extend(result)
        return result
    try:
        prior.continue_refinement = intercept
        prior.main()
    finally:
        prior.continue_refinement = original
    require(len(captured) == len(set(captured)) == 468630, "wrong baseline")
    require(all(0<t<2**31 and t%128==19 and
                ((t%16384)-19)//128 not in old.PR143 for t in captured),
            "outside restricted domain")
    return set(captured)

def audit(residues, stream_path, remaining_path, limit):
    res = set(residues)
    with open(stream_path) as rows:
        current = next(rows, None)
        for k in range(32, limit+1):
            M = 2**(k-1)
            if k>32:
                res.update({x+M//2 for x in res})
            counts=Counter()
            while current is not None:
                kk,t,c,d,l,a,b,p=map(int,current.split())
                if kk>k: break
                require(kk==k and t in res, "duplicate or outside residual")
                require(0<c<=M and 0<d<t and 0<=l<=k and (k-l)%7==0,
                        "invalid rank or phase")
                # Independent literal signed physical affine replay from the
                # unmodified preceding checker (Python integers).
                require(old.physical(M,t,k)==(a,b,p), "wrong source endpoint")
                require(old.physical(c,d,l)==(a,b,p), "wrong partner endpoint")
                res.remove(t)
                counts[l]+=1
                current=next(rows,None)
            domain=6912*(M//old.M)
            print(f"AUDIT clock {k} new {sum(counts.values())} remaining {len(res)} "
                  f"by partner {sorted(counts.items())} total {domain-len(res)}/{domain}",
                  flush=True)
            if not res: break
        require(current is None, "trailing unverified certificate")
    recorded=list(map(int,Path(remaining_path).read_text().split()))
    require(len(recorded)==len(res) and set(recorded)==res, "residual mismatch")
    print("PASS all new rows independently replayed and disjoint",flush=True)
    return res

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--limit",type=int,default=35,choices=range(32,36))
    args=parser.parse_args()
    res=prior_residual()
    with tempfile.TemporaryDirectory() as tmp:
        root=Path(tmp)
        inp,rows,exe=root/"res32.txt",root/"rows.txt",root/"deepen"
        inp.write_text("".join(f"{t}\n" for t in sorted(res)))
        source=Path(__file__).resolve().with_name("deepen.cpp")
        subprocess.run(["g++","-O3","-std=c++17","-Wall","-Wextra","-Werror",
                        str(source),"-o",str(exe)],check=True)
        subprocess.run([str(exe),str(inp),str(rows),str(args.limit)],check=True)
        audit(res,rows,Path(str(rows)+".remaining"),args.limit)
if __name__=="__main__":
    main()
