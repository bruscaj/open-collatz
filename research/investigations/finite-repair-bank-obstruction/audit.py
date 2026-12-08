#!/usr/bin/env python3
"""Independent witness audit and exact carry-law checks.
Uses arithmetic equalities, not actual basin labels (which would make all
small positive examples uninformative)."""
import json,csv
from collections import Counter
from fractions import Fraction as F
from inverse_coverage import first_crossings

def shrink(a,b):
    while (a|b)&1==0:a//=2;b//=2
    return a,b

def strict(x,y):return x[0]<=y[0] and sum(x)<sum(y)

def verify_admission():
    rules=json.load(open('admission_witnesses.json'));N=1728
    seen=set()
    for rule in rules:
        r=rule['r'];assert r not in seen;seen.add(r);x=(6*N,6*r+1)
        for start,end,op in rule['path']:
            a,b=x;assert tuple(start)==x;assert a>0 and a+b>0
            if op[0]=='A':
                assert a%2==0 and b%2==1
                # Applying odd shortcut and then halving uniformly
                z=shrink((3*a)//2,(3*b+1)//2)
            elif op[0]=='G':
                e=op[1];assert e>=1
                y=(a*2**e,b*2**e-1);assert all(v%3==0 for v in y)
                z=(y[0]//3,y[1]//3);assert z[0]%2==0 and z[1]%2==1
                assert (3*z[0]//2,(3*z[1]+1)//2)==(a*2**(e-1),b*2**(e-1))
            elif op[0]=='B9to8':
                assert a%54==0 and (b+5)%54==0
                z=(48*(a//54),48*((b+5)//54)-5)
                # Two odd steps and one even step take z to x.
                z1=(3*z[0]//2,(3*z[1]+1)//2);assert z1[0]%2==0 and z1[1]%2
                z2=(3*z1[0]//2,(3*z1[1]+1)//2);assert z2[0]%2==z2[1]%2==0
                assert (z2[0]//2,z2[1]//2)==x
            elif op[0]=='A3to2':
                assert a%3==0 and (b+1)%3==0
                z=shrink(2*(a//3),2*((b+1)//3)-1)
                assert z[0]%2==0 and z[1]%2==1
                assert (3*z[0]//2,(3*z[1]+1)//2)==x
            else:raise AssertionError(op)
            assert tuple(end)==z and z[0]>0 and sum(z)>0;x=z
        assert x==tuple(rule['terminal'])
        a,b=x;k=(N,r)
        if rule['kind']=='small':assert strict((2*a,2*b),(3*N,3*r))
        elif rule['kind']=='smaller_endpoint':
            assert a%6==0 and b%6==1 and sum(x)>1 and strict(x,(6*N,6*r+1))
        elif rule['kind']=='unit1_below_3k':assert a%3==0 and b%3==1 and strict(x,(3*N,3*r))
        elif rule['kind']=='unit2_below_9k4':assert a%3==0 and b%3==2 and strict((4*a,4*b),(9*N,9*r+2))
        else:raise AssertionError(rule['kind'])
    print('Independent admission witnesses verified:',len(seen))

def T(n):return n//2 if n%2==0 else (3*n+1)//2

def v2(n):return (n&-n).bit_length()-1

def odd(n):return n>>v2(n)

class DSU:
    def __init__(self):self.d={}
    def root(self,x):
        self.d.setdefault(x,x)
        while self.d[x]!=x:
            self.d[x]=self.d[self.d[x]];x=self.d[x]
        return x
    def join(self,x,y):
        x=self.root(x);y=self.root(y)
        if x!=y:self.d[x]=y
    def collapse(self,n,j):
        for _ in range(j):v=T(n);self.join(n,v);n=v
        return n
    def strip(self,n):return self.collapse(n,v2(n))
    def join_a(self,m):
        # a(2m)=a(3m)
        assert self.collapse(2*m-1,1)==3*m-1
    def triple_a(self,m):
        n=m
        while n%2==0:
            self.join_a(n//2);n=n//2*3
        return n

def verify_carry():
    total=0;max_children=0
    for q in range(1,13):
        for r in range(3):
            for u in range(1,102,2):
                t=2**r*u;m=8**q*t;main=9**q*t
                ds=DSU();x=m
                for _ in range(q):
                    z=x//8*9
                    assert self_T3(ds,6*x-5)==6*z-5;x=z
                assert x==main
                high=ds.triple_a(m);low=ds.triple_a(main)
                assert high==3**(3*q+r)*u and low==3**(2*q+r)*u
                obligations=[m-1,main-1];carry=[]
                for j in range(2*q+r,3*q+r):
                    y=3**j*u
                    ds.join_a(y) # a(2y)=a(3y)
                    # q(y) = c((y-1)/2) XOR c(3(y-1)/2+1)
                    a=(y-1)//2
                    ds.collapse(y-1,1)
                    assert ds.collapse(3*y-1,1)==3*a+1
                    if a%2:
                        ds.collapse(3*a+1,1);assert ds.collapse(a,1)==(3*a+1)//2
                    else:
                        ds.collapse(a,1);k=a//2;assert 6*k+1==3*a+1
                        carry.append(k);obligations.append(k)
                        m1=k+1;assert m1%3==0 and m1%9!=0
                # XOR of all repair endpoint labels is zero using only constructed legal paths.
                c=Counter(ds.root(v) for k in obligations for v in (k,6*k+1))
                assert all(v%2==0 for v in c.values()),(q,r,u,c)
                for b in range(1,3*q+r+3):assert sum(v2(k+1)>=b for k in carry)<=(q+2**b-1)//2**b
                assert sum(v2(k+1)>=v2(m) for k in carry)<=1
                max_children=max(max_children,len(carry));total+=1
    print('Exact legal-path carry XOR checks:',total,'max carry children:',max_children)

def self_T3(ds,n):return ds.collapse(n,3)

def verify_negative_rows():
    count=0;total=F(0)
    for row in csv.DictReader(open('negative_anchor_witnesses.csv')):
        v=int(row['v']);h=int(row['h']);E=int(row['E']);status=row['status'];w=v;exps=0;seen=set()
        for _ in range(h):
            seen.add(w);x=3*w-1;e=0
            while x%2==0:x//=2;e+=1
            w=x;exps+=e
        assert w==int(row['endpoint']) and exps==E
        if status=='aligned':
            assert w==(5 if h%2==0 else 7)
            D=int(row['D']);assert D==E-(3*(h//2)+h%2);assert D>0 and 5*2**D>=v
            total+=F(3,4**D)
        elif status=='wrong_phase':assert w in (5,7) and w!=(5 if h%2==0 else 7)
        elif status=='one':assert w==1
        elif status=='other_cycle':assert w in seen and 5 not in seen and 7 not in seen
        elif status=='unknown':total+=F(75,v*v)
        else:raise AssertionError(status)
        count+=1
    print('Independent negative trajectory classifications:',count,'sum:',total)

def verify_inverse_small(K=8):
    # Independent brute force residue test at finite depth.
    limit=(3**K).bit_length()-1
    def covered(n,i=0,E=0):
        if i and 2**E<3**i:return True
        if i==K:return False
        for e in range(1,limit-E-(K-i-1)+1):
            z=2**e*n-1
            if z%3==0 and covered(z//3,i+1,E+e):return True
        return False
    brute=sum(covered(n) for n in range(1,3**K,3))
    _,_,f=first_crossings(K)
    assert F(brute,3**(K-1))==f
    print('Independent inverse cylinder union at depth',K,'=',brute,'/',3**(K-1))

if __name__=='__main__':
    verify_admission();verify_carry();verify_negative_rows();verify_inverse_small()
