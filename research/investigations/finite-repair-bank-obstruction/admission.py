#!/usr/bin/env python3
"""Exact symbolic target-side induction admission. k=N*h+r, h>=1.
Legal operations only, with dyadic normalization; target rank test uses
all strictly smaller E obligations, not a finite path from k.
"""
from collections import deque,Counter
from itertools import product
import csv,json,sys

def norm(a,b):
    while a%2==0 and b%2==0:a//=2;b//=2
    return a,b

def less(a,b,c,d): # a*h+b < c*h+d for all integer h>=1
    return a<=c and a+b<c+d

def safe(v,N,r):
    a,b=v
    if a+b<=0:return None
    # y<3k/2; explicit relaxed descent, with all repair indices <k.
    if less(2*a,2*b,3*N,3*r):return 'small'
    # y=6m+1, 0<m<k; E(m) is a smaller obligation.
    if a%6==0 and b%6==1 and (a+b)>1 and less(a,b,6*N,6*r+1):return 'smaller_endpoint'
    # Even if y has unknown parity, can use one ordinary halving for even y
    # and the specified odd descent for odd y, without splitting cylinders.
    if a%3==0 and b%3==1 and less(a,b,3*N,3*r):return 'unit1_below_3k'
    if a%3==0 and b%3==2 and less(4*a,4*b,9*N,9*r+2):return 'unit2_below_9k4'
    return None

def neighbors(v,invcap=4,homogeneous=True):
    a,b=v
    if a%2==0 and b%2:
        yield norm(3*a,3*b+1),('A',)
    for e in range(1,invcap+1):
        if a%3==0 and ((1<<e)*b-1)%3==0:
            yield norm((1<<e)*a//3,((1<<e)*b-1)//3),('G',e)
    if homogeneous:
        # b(9m)=b(8m), both legal via three T steps. Only if v=6m-5.
        if a%54==0 and (b+5)%54==0:
            yield (a//54*48,(b+5)//54*48-5),('B9to8',)
        # a(2m)=a(3m): odd v with v+1 divisible 3. (smaller inverse)
        if a%3==0 and (b+1)%3==0 and a%2==0 and b%2:
            yield norm(2*a//3,2*(b+1)//3-1),('A3to2',)

def search(N,r,depth=5,invcap=4,homogeneous=True):
    st=(6*N,6*r+1);q=deque([(st,0)]);parents={st:None}
    while q:
        v,d=q.popleft();s=safe(v,N,r)
        if s:
            path=[];x=v
            while parents[x]:
                prev,op=parents[x];path.append([list(prev),list(x),list(op)]);x=prev
            return {'r':r,'kind':s,'terminal':list(v),'path':path[::-1]}
        if d==depth:continue
        for y,op in neighbors(v,invcap,homogeneous):
            if y[0]<=0 or y[0]>32*N or sum(y)<=0 or y in parents:continue
            parents[y]=(v,op);q.append((y,d+1))
    return None

def run():
    w=csv.writer(sys.stdout);w.writerow(['modulus','depth','homogeneous','admitted','small','smaller_endpoint','unit1_below_3k','unit2_below_9k4'])
    out=[]
    for N in [64,192,576,1728]:
        for depth,hom in [(0,False),(1,True),(3,False),(3,True),(5,False),(5,True)]:
            a=[p for r in range(N) if (p:=search(N,r,depth,4,hom)) is not None]
            c=Counter(p['kind'] for p in a)
            w.writerow([N,depth,hom,len(a)]+[c[k] for k in ('small','smaller_endpoint','unit1_below_3k','unit2_below_9k4')]);sys.stdout.flush()
            if N==1728 and depth==5 and hom:out=a
    with open('admission_witnesses.json','w') as f:json.dump(out,f,separators=(',',':'))

if __name__=='__main__':run()
