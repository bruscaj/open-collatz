#!/usr/bin/env python3
"""Independent direct replay for the baseline and the four short witnesses."""
D = (0, 0, 1, -1, 0, 1, -1)
H = (0, 0, 0, 1, 0, 0, 1)

def require(ok, msg):
    if not ok:
        raise ValueError(msg)

def replay(a, b, ticks):
    # normalized phase 2 -> signed physical coordinate; keep full slopes.
    b -= 1
    for i in range(ticks):
        p = (2+i) % 7
        require(a % 2 == 0 and b >= H[p], "parity/safety guard")
        if b % 2:
            a, b = 3*a//2, (3*b+1)//2+D[p]
        else:
            a, b = a//2, b//2+D[p]
    require(b >= H[2], "endpoint safety")
    return a, b+1

def endpoints(r, t):
    M = 2**t
    return replay(M,r,t), replay(27*M,27*r-22,t)

def kind(r,t,strict=False):
    (a,b),(c,d)=endpoints(r,t)
    if (a,b)==(c,d):
        return 1
    if c==27*a and d==27*b-22 and a<=2**t and r>b>=(2 if strict else 1):
        return 2
    if a==27*c and b==27*d-22 and c<=2**t and r>d>=(2 if strict else 1):
        return 3
    return 0

def main():
    one=[r for r in range(1,129) if kind(r,7)]
    require(one==[120], "old one lap")
    raw=[kind(r,14) for r in range(1,16385)]
    require(raw.count(1)==206 and raw.count(2)==35 and raw.count(3)==3, "old raw")
    require(sum(k!=0 or r%128==120 for r,k in enumerate(raw,1))==371,"old union")
    for t,r,k,x,y in (
        (21,679,2,(6561,3),(177147,59)),
        (21,681,3,(177147,59),(6561,3)),
        (28,1577,2,(531441,4),(14348907,86)),
        (28,358,3,(43046721,59),(1594323,3)),
    ):
        require(endpoints(r,t)==(x,y) and kind(r,t,True)==k, "wrong witness")
        for earlier in range(7,t,7):
            rr=(r-1)%(2**earlier)+1
            require(kind(rr,earlier,earlier>14)==0, "not new")
        print(t,r,k,x,y)
    print("PASS direct replay of old screen and four new short witnesses")

if __name__=="__main__":
    main()
