#!/usr/bin/env python3
"""Audit shared staged rank on residual cross-core relations.
Each affine form denotes a normalized q parameter on the whole cylinder M=128t, t>=1.
"""
from fractions import Fraction as F
from multidebt_audit import expected,vp
import csv,sys

def scale(f,r):return (f[0]*r,f[1],f[2])
def xor(*families):
    s=set()
    for fam in families:
        for x in fam:
            if x in s:s.remove(x)
            else:s.add(x)
    return s

def verify_form(form):
    a,b,l=form;A=a*128
    assert A.denominator==1 and A+b>0
    assert int(A)%(2**(l+1))==0 and vp(b,2)==l
    assert int(A)%3==0 and b%3!=0

def weight(f):return (f[0]*2**(f[2]-2),f[1]*2**(f[2]-2))
def strictly_less(f,g):
    a,b=weight(f);A,B=weight(g)
    return a<=A and a*128+b<A*128+B

r6=expected[6];r7=expected[7]
# R6(M)=R7(M)=q(M/2).
nine=xor(r6,r7);assert len(nine)==9
# R6(3M/2)=q(3M/4)=q(M/2)=R7(M), with the first two debts canceling.
five=xor([scale(x,F(3,2)) for x in r6],r7);assert len(five)==5
rules=[('base_level2',(F(768),-140,2),nine),('base_level3',(F(576),-104,3),five)]
if __name__=='__main__':
    out=csv.writer(sys.stdout);out.writerow(['rule','role','slope','constant','level','rank_slope','rank_constant'])
    for name,target,eq in rules:
        assert target in eq
        for x in sorted(eq):
            verify_form(x)
            if x!=target:assert strictly_less(x,target),(name,x,target)
            out.writerow([name,'target' if x==target else 'smaller_debt',*x,*weight(x)])
    # Two independent reset lengths also imply a commuting square. It is a
    # separate height-decreasing level-2 rule on M divisible by 2^27.
    sq=[(F(96),-28,2),(F(1536),-4892,2),(F(24576),-4892,2),(F(3,4),-28,2)]
    target=sq[2]
    for x in sq:
        A=x[0]*2**27
        assert A.denominator==1 and int(A)%8==0 and vp(x[1],2)==2 and int(A)%3==0 and x[1]%3
        if x!=target:assert x[0]<target[0] and (target[0]-x[0])*2**27+target[1]-x[1]>0
        out.writerow(['commuting_square','target' if x==target else 'smaller_debt',*x,*weight(x)])
