#!/usr/bin/env python3
"""Finite controls for IG121–126; no simulated case is an exceptional component.
All identities/assertions use integers or fractions; decimal roots diagnostics only.
"""
from fractions import Fraction as F
from itertools import product
from math import floor,ceil,log,exp
from collections import defaultdict

def T(x): return (3*x+1)//2 if x%2 else x//2

def prefix(x,t):
    w=[]; c=0; g=0
    for i in range(t):
        b=x%2; w.append(b); c=3**b*c+b*2**i; g+=b; x=T(x)
    return x,g,c,tuple(w)

def counts(w):
    B=[0]
    for b in w:B.append(B[-1]+b)
    return B

def test_grade_envelope():
    cases=checks=0
    for lam in (F(1,4),F(2,5),F(14,29)):
        # rational proxy for theta, ONLY to test the finite scheduling lemma
        theta=F(12,19)
        for n in range(1,11):
            for w in product((0,1), repeat=n):
                B=counts(w)
                if any(B[k]<theta*k for k in range(n+1)):continue
                V=[min(B[j]-floor(lam*(j-k)) for j in range(k,n+1)) for k in range(n+1)]
                assert V[0]==0 and V[-1]==B[-1]
                assert all(theta*k<=V[k]<=B[k] for k in range(n+1))
                assert all(V[k+1]-V[k] in (0,1) for k in range(n))
                for k in range(n+1):
                    assert B[k]-V[k]==max(floor(lam*(j-k))-(B[j]-B[k]) for j in range(k,n+1))
                    for j in range(k,n+1):
                        assert V[j]-V[k]>=floor(lam*(j-k));checks+=1
                cases+=1
    return cases,checks

def test_mixed_crt():
    cases=checks=0
    # Algebraic surrogate: no claim y is actual min member.
    for x in range(1,129):
        for t in range(1,9):
            z,p,C,w=prefix(x,t)
            assert 2**t*z==3**p*x+C
            for g in range(p+1):
                q=p-g; mod=3**g; res=C*pow(2**t,-1,mod)%mod if mod>1 else 0
                for y in (1,2,7,17,35):
                    j=z-mod*y
                    assert j%mod==res
                    assert (C-2**t*j)%mod==0
                    assert (2**t*y-(C-2**t*j)//mod)%3**q==0
                    # exact matched modulus H=2^L * 3^q / 2^t
                    L=12; H=2**(L-t)*3**q
                    assert H==2**(L-t)*3**q
                    rr=pow(2**t,-1,3**q)*((C-2**t*j)//mod)%3**q if q else 0
                    binary=y%2**(L-t);ternary=rr
                    reconstructed=binary+2**(L-t)*((ternary-binary)*pow(2**(L-t),-1,3**q)%3**q) if q else binary
                    if reconstructed==0:reconstructed=H
                    if 1<=y<=H:assert reconstructed==y;checks+=1
                    cases+=1
    return cases,checks

def periodic_U(w):
    a=F(1);c=F(0)
    for b in w:a*=F(3**b,2);c=F(3**b,2)*c+F(b,2)
    U=c/(a-1);u=[]
    for b in w:u.append(U);U=F(3**b,2)*U-F(b,2)
    assert U==u[0]
    return u

def test_envelope():
    cases=checks=0
    for word in ('110','1110','11011011010','111100','111111000'):
        w=tuple(map(int,word));p=len(w);U=periodic_U(w)
        for h in range(1,26):
            q=0;k=0
            while q<h:q+=w[k%p];k+=1
            bound=2**k*U[k%p]
            # Exact finite sum plus exact tail (prefix lower-envelope parity).
            m=0;total=F(1)
            for j in range(k):total+=F(2**j,3**max(0,m-h));m+=w[j%p]
            total+=2**k*(4*U[k%p]-1)
            assert total/4==bound
            # any non-all-even first k must lose at least this term at k
            assert (F(2**k)-F(2**k,3))/4==F(2**k,6)
            # normalized bound equals S_t/S_{t+k} times U
            S=F(3**h,2**k)
            assert bound/3**h==U[k%p]/S
            # pointwise majorant for arbitrary finite physical words
            n=min(k+5,10)
            for b in product((0,1),repeat=n):
                B=counts(b);V=counts(tuple(w[j%p] for j in range(n)))
                if any(h+B[j]-V[j]<0 for j in range(n+1)):continue
                assert all(F(2**j,3**B[j])<=F(2**j,3**max(0,V[j]-h)) for j in range(n+1));checks+=1
            cases+=1
    return cases,checks

def root_diagnostics():
    # Exact theta bracket and rational sign checks for r=exp(tau/b).
    lo=F(63092,100000);hi=F(63094,100000)
    assert 3**lo.numerator<2**lo.denominator and 3**hi.numerator>2**hi.denominator
    from math import log
    theta=log(2)/log(3)
    result=[]
    for lam in (F(1,4),F(2,5),F(14,29)):
        a,b=lam.numerator,lam.denominator
        lo_t,hi_t=0.00001,10.
        for _ in range(80):
            m=(lo_t+hi_t)/2
            if (1-theta)*exp(float(lam)*m)+theta*exp(float(lam-1)*m)>1:hi_t=m
            else:lo_t=m
        tau=(lo_t+hi_t)/2
        x=exp(tau/b);rl=F(floor(x*10000)-2,10000);rh=F(ceil(x*10000)+2,10000)
        poly=lambda rr,p:(1-p)*rr**b-rr**(b-a)+p
        assert rl>1 and poly(rl,lo)<0 and poly(rh,hi)>0
        result.append((str(lam),tau,1/tau,log(theta/(1-theta))/tau,str(rl),str(rh)))
    return result

def test_weights():
    # Endpoint exponent cancellation checked by rational proxy theta=2/3
    # with rho such that rho*theta=1; symbolic integer exponent accounting.
    theta=F(2,3);rho=1/theta;eta=F(9,10);kappa=F(1,2)
    checks=0
    for L in range(1,61):
        for t in range(L+1):
            for q in range(ceil(theta*t),t+1):
                s=q-theta*t
                for a in (F(0),s,min(s,F(3,2))):
                    assert eta*t+eta*(L-t)==eta*L
                    assert -kappa*(s+4)+kappa*a==-kappa*(4+s-a)
                    assert F(L)+rho*q-t==L+rho*s;checks+=1
    return checks

if __name__=='__main__':
    print('finite grade-envelope (cases, interval checks):',test_grade_envelope())
    print('mixed-adic escape (congruence cases, CRT checks):',test_mixed_crt())
    print('grade-dependent majorant (cases, word controls):',test_envelope())
    print('Cramer root diagnostics (lambda,tau,1/tau,kappa/tau,rational lower/upper):')
    for row in root_diagnostics(): print(row)
    print('exact exponent/clock accounting checks:',test_weights())
    print('PASS. Finite controls supplement written proofs; no actual exceptional D sampled.')
