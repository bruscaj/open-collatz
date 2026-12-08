#!/usr/bin/env python3
"""Exact affine and formal-XOR checks for staged q-debt transfers.
No assumption that tested positive integers converge is used.
"""
from fractions import Fraction as F
from collections import Counter
import csv,sys

def v(n,p):
    assert n>0
    k=0
    while n%p==0:n//=p;k+=1
    return k

def norm(n):return (n//3**v(n,3))*2**v(n,3)

def T(n):return n//2 if not n%2 else (3*n+1)//2

# Input M=A*h+B for all h>=hmin. Q is explicitly hypothetical.
def audit(A,B,hmin,ops):
    a,b=A,B-1
    def positive():assert a>0 and a*hmin+b>0,(a,b,hmin)
    positive();qs=[];mx=F(1);ts=0;ds=0;gs=0
    for op in ops:
        if op=='T':
            assert a%2==0,(a,b)
            if b%2:a,b=3*a//2,(3*b+1)//2
            else:a,b=a//2,b//2
            ts+=1
        elif op=='D':a,b=2*a,2*b;ds+=1
        elif op=='G1':
            assert 2*a%3==0 and (2*b-1)%3==0
            a,b=2*a//3,(2*b-1)//3
            assert a%2==0 and b%2==1
            gs+=1
        elif op=='Q+':
            qa,qb=a,b+1
            # valuations fixed on infinite cylinder by coefficient divisibility
            u2,u3=v(abs(qb),2),v(abs(qb),3) if qb else 0
            assert qa%(2**(u2+1))==0 and qa%(3**(u3+1))==0,(qa,qb)
            assert u2+u3==2,(qa,qb,u2,u3)
            qs.append((qa//3**u3*2**u3,qb//3**u3*2**u3))
            a,b=2*a,2*b+1
        else:raise ValueError(op)
        positive()
        mx=max(mx,F(a,A),F(a*hmin+b,A*hmin+B-1))
    assert len(qs)==1
    return (a,b),qs[0],ts,ds,gs,mx

def ops4(t=3):return ['T']*t+['D']*6+['Q+']+['T']*18

def ops7(t=4):return ['T']*t+['D']*6+['G1']+['D']*8+['Q+']+['T']*35

# Each row verifies one infinite cylinder. Normalization of the last index uses
# the exact identity a(2m)=a(3m), once per factor of 3 in its coefficient.
checks=[('reset4',2**14,0,1,ops4(),4,10,96,-28),
        ('reset7',2**23,0,1,ops7(),7,16,24576,-4892),
        # t=2: q has level2 if M=2 mod3. At S=13, M=8192*(3h+1).
        ('reset4_short',3*2**13,2**13,0,ops4(2),4,9,64,-28),
        # t=3: q has level2 if M=1 mod3. At S=22, M=2**22*(3h+1).
        ('reset7_short',3*2**22,2**22,0,ops7(3),7,15,16384,-4892)]

def toggle(st,x):
    if x in st:st.remove(x)
    else:st.add(x)

def da(M,short=False):return (64 if short else 96)*M-28

def db(M,short=False):return (16384 if short else 24576)*M-4892

def debt(s,u,step,short=False):
    M=(1<<s)*u
    if step==4:
        assert s>=14 or (short and s>=13 and M%3==2)
        if short:assert M%3==2 and s>=13
        q=da(M,short)
    elif step==7:
        assert s>=23 or (short and s>=22 and M%3==1)
        if short:assert M%3==1 and s>=22
        q=db(M,short)
    else:raise ValueError(step)
    assert v(q,2)==2 and q%3!=0
    return q

def compiler(s,u):
    assert u%2 and u%3 and s>=9
    if s==9:
        assert u%3==1
        # 9->13->17->21->25->18->14->10
        return [9,13,17,21,25,18,14,10]
    # 2*4-7=1, lift just enough to enable the 7-reset.
    k=max(0,(15-s+3)//4)
    seq=[s+4*i for i in range(k+3)]
    seq.append(seq[-1]-7)
    for _ in range(k):seq.append(seq[-1]-4)
    return seq

def compile_check(s,u):
    seq=compiler(s,u);a=set();q=set()
    for x,y in zip(seq,seq[1:]):
        hi=max(x,y);delta=abs(x-y)
        short=(delta==4 and hi==13)
        toggle(a,x);toggle(a,y);toggle(q,debt(hi,u,delta,short))
    assert a=={s,s+1} and len(q)<=7
    return q

def control():
    # Positive 3x-1 control: shifted q_- uses m+1 and 2m+1.
    def tm(n):return n//2 if not n%2 else (3*n-1)//2
    res=[]
    for n in (125,249):
        p=[];x=n
        while x not in p:
            p.append(x);x=tm(x)
        res.append((n,p[p.index(x):],p))
    assert set(res[0][1]).isdisjoint(res[1][1])
    return res

if __name__=='__main__':
    w=csv.writer(sys.stdout)
    w.writerow(['identity','input_M_A','input_M_B','h_min','decrement','q_A','q_B','end_A','end_B','shortcut_steps','inverse_shortcut_edges','doublings','max_intermediate_ratio'])
    for name,A,B,hmin,ops,r,g,alpha,beta in checks:
        end,q,ts,ds,gs,mx=audit(A,B,hmin,ops)
        assert end==(A*3**g//2**(g+r),B*3**g//2**(g+r)-1), (name,end)
        assert q==(alpha*A,alpha*B+beta),(name,q)
        # exact homogeneous normalization of the end: 3^g copies of the
        # binary/ternary exchange remove g factors of 3, giving M/2^r.
        assert A%2**(g+r)==0 and B%2**(g+r)==0
        w.writerow([name,A,B,hmin,r,*q,*end,ts,gs,ds,str(mx)])
    count=0
    for s in range(10,513):
        for u in (1,5,7,11,13,17,19,23):
            compile_check(s,u);count+=1
    for u in range(1,1000,6):compile_check(9,u);count+=1
    # Commuting square is exact endpoint cancellation: two routes s->s-11.
    for s in range(27,513):
        for u in (1,5,7,11):
            M=2**s*u
            vals=[debt(s,u,4),debt(s-4,u,7),debt(s,u,7),debt(s-7,u,4)]
            assert max(vals)==db(M) and all(x<db(M) for i,x in enumerate(vals) if i!=2)
            st=set()
            for x,y in [(s,s-4),(s-4,s-11),(s,s-7),(s-7,s-11)]:toggle(st,x);toggle(st,y)
            assert not st
    print('compiler cases checked',count,file=sys.stderr)
    print('negative-control trajectories',control(),file=sys.stderr)
