#!/usr/bin/env python3
"""First homogeneous contraction cylinders for odd inverse G_e(y)=(2^e*y-1)/3.
Condition on y=1 mod 3. Count the union up to K, and bound the
remaining conditional Haar mass by 3*Q(survival K), Q(e)=3/4^e.
Only standard-library exact integer arithmetic.
"""
from fractions import Fraction as F
from collections import Counter
import csv,sys

def first_crossings(K):
    p3=[3**i for i in range(K+1)]
    # For a crossing by K, 2^E < 3^K and every future exponent >=1.
    limit=p3[K].bit_length()-1
    residues=[set() for _ in range(K+1)]
    words=Counter()
    def rec(i,E,B):
        if i and (1<<E)<p3[i]:
            r=B*pow(pow(2,E,p3[i]),-1,p3[i])%p3[i]
            assert r%3==1
            residues[i].add(r);words[i]+=1;return
        if i==K:return
        emax=limit-E-(K-(i+1)) # if crossing by k<K, can extend by ones and still be below at K
        for e in range(2 if i==0 else 1,emax+1,2 if i==0 else 1):
            rec(i+1,E+e,(B<<e)+p3[i])
    rec(0,0,0)
    kept=[set() for _ in range(K+1)]
    for i in range(1,K+1):
        for r in residues[i]:
            if not any(r%p3[j] in kept[j] for j in range(1,i)):
                kept[i].add(r)
    covered=sum((F(len(kept[i]),p3[i-1]) for i in range(1,K+1)),F(0))
    return words,kept,covered

def tail_bound(K,cap=200):
    # Under Q, probability of each word with exponent total E is 3^K / 4^E.
    # DP counts words with first exponent even and no crossing through K.
    counts={0:1}
    for k in range(1,K+1):
        new=Counter();threshold=(3**k).bit_length() # ceil(log2(3^k)), exact since 3^k not power of 2
        for E,c in counts.items():
            for e in range(2 if k==1 else 1,cap-E+1,2 if k==1 else 1):
                if E+e>=threshold:new[E+e]+=c
        counts=new
    mass=F(sum(c*4**(cap-E) for E,c in counts.items())*3**K,4**cap)
    # P_Q(total exponent > cap) <= 3^K/2^(cap+1), since E_Q[2^e]=3.
    return 3*(mass+F(3**K,2**(cap+1)))

if __name__=='__main__':
    K=int(sys.argv[1]) if len(sys.argv)>1 else 14
    words,kept,covered=first_crossings(K)
    print('depth,first_crossing_words,new_disjoint_cylinders,conditional_covered')
    c=F(0)
    for i in range(1,K+1):
        c+=F(len(kept[i]),3**(i-1));print(i,words[i],len(kept[i]),float(c),sep=',')
    tail=tail_bound(K)
    print('covered exact',covered,'approx',float(covered))
    print('tail_upper',float(tail))
    print('all_depth_coverage_upper',float(min(F(3,5),covered+tail)))
    print('avoidance_lower',float(1-min(F(3,5),covered+tail)))
    for k in [8,12,16,24,32,48,64]:print('tail',k,float(tail_bound(k)))
