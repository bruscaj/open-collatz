#!/usr/bin/env python3
"""Exact finite part of the negative-5-cycle avoidance bound.
Every aligned v in the negative 5-basin corresponds to one germ
 y=2^D(n+5)-v; D=E_h-S_h, and 2^D>=v/5 by the extremality lemma.
The remaining contracting inverse certificates cost at most 3/4^D in
conditional ternary Haar measure. Multiples of 3 have no continuation.
All unresolved finite classifications are charged their full bound 75/v^2.
"""
from fractions import Fraction as F
from collections import Counter
import csv,sys
from inverse_coverage import first_crossings,tail_bound

def classify(v,cap=10000):
    w=v;h=E=0;seen=set()
    while w not in (1,5,7):
        if w in seen:return ('other_cycle',h,E,w)
        if h>=cap:return ('unknown',h,E,w)
        seen.add(w)
        x=3*w-1;e=(x&-x).bit_length()-1;w=x>>e;E+=e;h+=1
    if w==1:return ('one',h,E,w)
    if w!=(5 if h%2==0 else 7):return ('wrong_phase',h,E,w)
    return ('aligned',h,E,w)

def run(N=10000,K=14):
    c=Counter();s=F(0);unknown=F(0);counts=Counter()
    with open('negative_anchor_witnesses.csv','w') as f:
        wr=csv.writer(f);wr.writerow(['v','status','h','E','endpoint','D','bound'])
        for v in range(7,N+1,2):
            if v%3==0:
                c['divisible3']+=1;continue
            status,h,E,w=classify(v);c[status]+=1
            if status=='unknown':unknown+=F(75,v*v)
            if status=='aligned':
                D=E-(3*(h//2)+h%2)
                assert D>=1 and 5*(1<<D)>=v
                b=F(3,4**D);s+=b;counts[D]+=1
                wr.writerow([v,status,h,E,w,D,str(b)])
            else:wr.writerow([v,status,h,E,w,'',str(F(75,v*v)) if status=='unknown' else '0'])
    print('N',N,'counts',dict(c))
    print('germ counts by D',dict(sorted(counts.items())))
    print('finite_alternative_sum exact',s,'approx',float(s))
    print('unclassified_budget',float(unknown))
    tail=F(75,N)  # all integers v>N, integral bound sum 1/v^2 <= 1/N
    print('large_v_tail',float(tail))
    _,_,pure=first_crossings(K)
    pure_tail=tail_bound(K)
    pure_upper=min(F(3,5),pure+pure_tail)
    total=pure_upper+s+unknown+tail
    print('pure_inverse_coverage_upper',float(pure_upper))
    print('mixed_coverage_upper',float(total))
    print('mixed_avoidance_lower',float(1-total))
    # Decimal rational enclosures independently check stated rounded bounds.
    assert pure_upper<F(422517,1000000)
    assert s+unknown+tail<F(266179,1000000)
    assert total<F(689,1000)
    assert 1-total>F(311,1000)
    print('Certified avoidance > 0.311 of ternary class 1.')

if __name__=='__main__':run()
