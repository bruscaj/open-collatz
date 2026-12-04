#!/usr/bin/env python3
"""Symbolic proof of the high-level q relaxation and unit-tripling relaxation.
Every operation is checked on n=N*h+r for all h>=h0; exact integer arithmetic.
Q edges are hypothetical; they are not asserted as ordinary Collatz edges.
"""
from fractions import Fraction
import csv

def guard(a,b): return any(a%k==0 and b%k==0 for k in (4,6,9))

def transfer():
    return ['T','G3','Q+','G5','G2','G2','Q-']+['T']*10

def high_rule(r):
    if r%2==0:return 'even',['T']
    if r%4==1:return '1mod4',['T']*2
    if r%8==7:return '7mod8',['Q-','T']
    if r%16==3:return '3mod16',['T']*4
    if r%32==11:return '11mod32',['T']*5
    if r%64==27:return '27mod64',['T']*3+['Q-','T']
    assert r%64==59
    if r%3==2:return '59mod64_unit2',['Q-']
    if r%128==59:return 'shadow_v6',['T']*7
    assert r%128==123 and r%3==1
    return 'shadow_transfer',['T']*6+transfer()

def unit_rule(r):
    if r%2==0:return 'even',['T']
    if r%4==1:return '1mod4',['T']*2
    if r%8==7:return '7mod8',['P','T','T','T','G1']
    if r%16==3:return '3mod16',['T']*4
    if r%32==11:return '11mod32',['T']*5
    assert r%32==27
    return '27mod32',['P','T','T','T','T','T']

def run_path(N,r,h0,path,unit=True):
    a,b=N,r;qcount=0;pc=0;ops=0;maxratio=Fraction(1);records=[]
    def pos(a,b):assert a>0 and a*h0+b>0,(a,b,N,r,h0)
    def bounded(a,b,A,B):return a<=A and a*h0+b<=A*h0+B
    for op in path:
        aa,bb=a,b
        if op=='T':
            assert a%2==0
            if b%2:a,b=3*a//2,(3*b+1)//2
            else:a,b=a//2,b//2
            ops+=1
        elif op[0]=='G':
            e=int(op[1:]);assert (2**e*a)%3==0 and (2**e*b-1)%3==0
            a,b=2**e*a//3,(2**e*b-1)//3
            assert a%2==0 and b%2==1
            ops+=e
        elif op=='Q+':
            assert guard(a,b+1),(N,r,a,b,op)
            assert a*h0+b+1>=2
            qcount+=1;records.append((a,b+1));a,b=2*a,2*b+1
        elif op=='Q-':
            assert a%2==0 and b%2==1
            assert guard(a//2,(b+1)//2),(N,r,a,b,op)
            assert (a*h0+b+1)//2>=2
            qcount+=1;records.append((a//2,(b+1)//2));a,b=a//2,(b-1)//2
        elif op=='P':
            assert a%2==0 and b%2 and a%3==0 and b%3
            pc+=1;a,b=3*a,3*b
        else:raise ValueError(op)
        pos(a,b)
        assert bounded(a,b,200*N,200*r)
        maxratio=max(maxratio,Fraction(a,N),Fraction(a*h0+b,N*h0+r))
    if unit:
        assert a%3==0 and b%3
        assert bounded(11*a,11*b,10*N,10*r),(N,r,a,b,path)
    return a,b,qcount,pc,ops,maxratio,records

if __name__=='__main__':
    w=csv.writer(__import__('sys').stdout);w.writerow(['relaxation','modulus','residue','h_min','rule','out_a','out_b','q_edges','p_edges','legal_shortcut_edges','max_intermediate_ratio'])
    for name,N,rule in [('unit',96,unit_rule),('high_q',384,high_rule)]:
        for r in range(N):
            if r%3==0:continue
            h0=0 if r>1 else 1
            s,p=rule(r);a,b,q,pc,ops,mx,rec=run_path(N,r,h0,p)
            assert q<=2 and pc<=1
            w.writerow([name,N,r,h0,s,a,b,q,pc,ops,str(mx)])
    # Directly verify transfer path for M=486*h, h>=1, n=M-5.
    a,b,q,pc,ops,mx,rec=run_path(486,-5,1,transfer(),unit=False)
    assert (a,b)==(108,-1) and q==2
