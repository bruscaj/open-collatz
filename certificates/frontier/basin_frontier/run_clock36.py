"""Reproduce source-clock-36 whole-ray certificates with GCC and Python."""
import argparse
import hashlib
from pathlib import Path
import subprocess
import tempfile
import lifts19 as old
import run_deepen
import run_ternary

ROOT=Path(__file__).resolve().parent
P=3*2**34
EXPECTED="6c89b7a2c8173a38101f745d7c18c6fb57916acf9637116bdac7a448d788f498"

def sha(path):
    h=hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda:stream.read(1024*1024),b""):
            h.update(block)
    return h.hexdigest()

def require(x,message):
    if not x: raise ValueError(message)

def run(*args):
    subprocess.run([str(x) for x in args],check=True)

def compile_cpp(name,exe,omp=False):
    cmd=["g++","-O3","-std=c++17","-Wall","-Wextra","-Werror"]
    if omp: cmd.append("-fopenmp")
    run(*cmd,ROOT/name,"-o",exe)

def regenerate(work,threads):
    start=run_deepen.prior_residual()
    inp=work/"res32.txt"
    inp.write_text("".join(f"{t}\n" for t in sorted(start)))
    deepen,rows=work/"deepen",work/"deepen.rows"
    compile_cpp("deepen.cpp",deepen)
    run(deepen,inp,rows,35)
    prev=Path(str(rows)+".remaining")
    run_deepen.audit(start,rows,prev,35)
    search,audit,rows=work/"ternary",work/"ternary_audit",work/"ternary.rows"
    compile_cpp("ternary.cpp",search,True)
    compile_cpp("ternary_audit.cpp",audit)
    run(search,prev,rows,threads)
    rem=Path(str(rows)+".remaining")
    run(audit,prev,rows,rem)
    run_ternary.audit_python(rows)
    return rem

def sample(rows):
    n=0
    with rows.open() as f:
        for i,line in enumerate(f):
            if i%1000: continue
            t,c,d,l,a,b,p=map(int,line.split())
            require(0<c<=2*P and 0<d<t and l in (1,8),"rank/clock")
            require(old.physical(2*P,t,36)==old.physical(c,d,l)==(a,b,p),
                    "Python replay")
            n+=1
    print("PASS Python arbitrary-precision affine sample",n,flush=True)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--previous-residual",type=Path)
    parser.add_argument("--threads",type=int,choices=range(1,9),default=1)
    args=parser.parse_args()
    with tempfile.TemporaryDirectory() as tmp:
        work=Path(tmp)
        prev=args.previous_residual.resolve() if args.previous_residual else regenerate(work,args.threads)
        # The earlier verified residual was generated in deterministic
        # order. Fail closed on a changed cache or regeneration.
        require(sha(prev)==EXPECTED,"previous residual hash mismatch")
        search,verify,rows=work/"clock36",work/"clock36_audit",work/"clock36.rows"
        compile_cpp("clock36.cpp",search,True)
        compile_cpp("clock36_audit.cpp",verify)
        run(search,prev,rows,args.threads)
        rem=Path(str(rows)+".remaining")
        run(verify,prev,rows,rem)
        sample(rows)
        for path in (rows,rem):
            print(sha(path),path.name,flush=True)

if __name__=="__main__":
    main()
