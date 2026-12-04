#!/usr/bin/env python3
"""Symbolic verification of the two stronger multidebt stage resets.
A state is A*M+B on every M divisible by 2^S, M>0. Q edges are obligations.
No basin classifications of positive integers are used.
"""
from fractions import Fraction as F
from collections import Counter
import csv,sys

def vp(x,p):
    assert x!=0
    x=abs(x);k=0
    while x%p==0:x//=p;k+=1
    return k

def check(S,ops):
    # Parameter M=2^S h, h>=1. Integer affine coefficient in h.
    a,b=2**S,-1
    debts=[];counts=Counter();peak=F(1)
    for op in ops:
        counts[op]+=1
        if op=='T':
            assert a%2==0
            if b%2:a,b=3*a//2,(3*b+1)//2
            else:a,b=a//2,b//2
        elif op.startswith('G'):
            e=int(op[1:]);p=(1<<e)
            assert (p*a)%3==0 and (p*b-1)%3==0
            a,b=p*a//3,(p*b-1)//3
            assert a%2==0 and b%2==1
        elif op.startswith('Q'):
            if op=='Q+':
                qa,qb=a,b+1
                a,b=2*a,2*b+1
            else:
                assert a%2==0 and b%2==1
                qa,qb=a//2,(b+1)//2
                a,b=a//2,(b-1)//2
            v2,v3=vp(qb,2),vp(qb,3)
            assert qa%(2**(v2+1))==0 and qa%(3**(v3+1))==0,(op,qa,qb)
            assert qa+qb>0
            A,B=qa//3**v3*2**v3,qb//3**v3*2**v3
            assert vp(B,2)==v2+v3 and B%3!=0
            assert A%(2**(v2+v3+1))==0 and A%3==0
            debts.append((F(A,2**S),B,v2+v3))
        else:raise ValueError(op)
        assert a>0 and a+b>0,(S,op,a,b)
        peak=max(peak,F(a,2**S),F(a+b,2**S-1))
    # End = 3^(S-1)*h-1, so replacing 3 by 2 in shifted index gives 2^(S-1)*h-1=M/2-1.
    assert (a,b)==(3**(S-1),-1),(S,a,b)
    return debts,counts,peak

ops7=['T']*4+['G7','T','Q+']+['T']*7+['Q+','G3','G2','Q-']+['T']*8+['G7','G1','G2','G1','G1','G2','Q-']+['T']*13
ops6=['T']*3+['G7','T','Q+']+['T']*7+['Q+','Q+','G3','G1','G2','G2','Q-']+['T']*10+['G5','G2','G2','Q-']+['T']*10
expected={7:[(F(144),-28,2),(F(2187,8),-52,2),(F(648),-124,2),(F(768),-140,2)],6:[(F(96),-28,2),(F(729,4),-52,2),(F(729,2),-104,3),(F(768),-220,2),(F(384),-104,3)]}
if __name__=='__main__':
    w=csv.writer(sys.stdout);w.writerow(['S','operations','ordinary_shortcut_edges','q_debts','peak_ratio','normalized_debt_slope','normalized_debt_constant','debt_level'])
    for S,ops in [(7,ops7),(6,ops6)]:
        debts,counts,peak=check(S,ops)
        assert debts==expected[S],(S,debts)
        for a,b,l in debts:
            w.writerow([S,len(ops),counts['T']+sum(int(o[1:])*n for o,n in counts.items() if o.startswith('G')),len(debts),str(peak),str(a),b,l])
