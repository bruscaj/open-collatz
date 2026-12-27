"""Regenerate the previous residual, split it into three, and audit all rows.

Run from this directory with Python 3 and GCC + OpenMP.
The optional cache must exactly match the SHA-256 of the previously
audited residual file recorded in deepen_receipt.txt.
"""
import argparse
import hashlib
from pathlib import Path
import subprocess
import tempfile

import run_deepen
import lifts19

EXPECTED = "9b21b2889b450d615fc1d6913e431e4799a4e223b99a5f68e6a638f4a7f65055"
ROOT = Path(__file__).resolve().parent
BASE = 2**34

def run(*args):
    subprocess.run([str(x) for x in args], check=True)

def compile_cpp(name, exe, omp=False):
    cmd = ["g++","-O3","-std=c++17","-Wall","-Wextra","-Werror"]
    if omp:
        cmd.append("-fopenmp")
    run(*cmd, ROOT/name, "-o", exe)

def audit_python(rows):
    # Additional independent arbitrary-precision reference replay on a
    # deterministic sample, not the basis of the all-row C++ audit.
    count = 0
    with rows.open() as f:
        for i, line in enumerate(f):
            if i % 1000:
                continue
            t,c,d,l,a,b,p,q = map(int,line.split())
            run_deepen.require(0<c<=3*BASE and 0<d<t and q==0 and
                               0<l<=35 and (35-l)%7==0, "rank/phase")
            run_deepen.require(lifts19.physical(3*BASE,t,35)==(a,b,p)
                               and lifts19.physical(c,d,l)==(a,b,p),
                               "independent Python sample")
            count += 1
    print("PASS Python exact sample",count,flush=True)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--threads",type=int,choices=range(1,9),default=1)
    parser.add_argument("--previous-residual",type=Path)
    args=parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        work=Path(tmp)
        if args.previous_residual:
            prev = args.previous_residual.resolve()
            run_deepen.require(hashlib.sha256(prev.read_bytes()).hexdigest()==EXPECTED,
                               "cached residual hash")
        else:
            baseline=run_deepen.prior_residual()
            inp=work/"res32.txt"
            inp.write_text("".join(f"{t}\n" for t in sorted(baseline)))
            exe,rows=work/"deepen",work/"deepen.rows"
            compile_cpp("deepen.cpp",exe)
            run(exe,inp,rows,35)
            prev=Path(str(rows)+".remaining")
            run_deepen.audit(baseline,rows,prev,35)
        search,verify,rows=work/"ternary",work/"ternary_audit",work/"ternary.rows"
        compile_cpp("ternary.cpp",search,True)
        compile_cpp("ternary_audit.cpp",verify)
        run(search,prev,rows,args.threads)
        rem=Path(str(rows)+".remaining")
        run(verify,prev,rows,rem)
        audit_python(rows)
        for p in (rows,rem):
            print(hashlib.sha256(p.read_bytes()).hexdigest(),p.name,flush=True)

if __name__=="__main__":
    main()
