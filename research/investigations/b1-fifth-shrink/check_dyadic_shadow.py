#!/usr/bin/env python3
"""Exact checks for the localized B1 dyadic-certificate obstruction.

No imports from the project dynamics/checkers. This validates the arithmetic
lemmas and finite audit; the arbitrary-horizon conclusion uses the written proof.
"""
from fractions import Fraction as F
from pathlib import Path
import hashlib
import json

D = 2059
H = (0,0,0,1,0,0,1)
C = (280,420,630,945,388,582,873)
Q = (2619,2899,3319,-169,2835,3223,-313)
SHADOW = F(-589213,500337)

def need(ok, message):
    if not ok:
        raise ValueError(message)

def valuation(x, prime):
    x = F(x)
    need(x != 0, 'zero has no finite valuation')
    n,d = abs(x.numerator), x.denominator
    a=b=0
    while n%prime==0:
        n//=prime;a+=1
    while d%prime==0:
        d//=prime;b+=1
    return a-b

def tick(z,p):
    z=F(z)
    need(z.denominator%2==1,'not a 2-adic integer')
    parity=z.numerator%2
    grow=parity==H[p]
    out=((3 if grow else 1)*z+parity)/2
    need(out.denominator%2==1,'bad parity division')
    return out,(p+1)%7,int(grow)

def trajectory(t,k):
    z,p=6*F(t),1
    word=[]
    for _ in range(k):
        z,p,g=tick(z,p);word.append(g)
    return z,p,word

def affine_trajectory(stride,base,k):
    a,z,p=6*stride,6*base,1
    grows=0
    for _ in range(k):
        need(a%2==0 and a>0 and z>0,'affine branch is not uniform and positive')
        parity=z%2
        multiplier=3 if parity==H[p] else 1
        grows+=multiplier==3
        a,z,p=multiplier*a//2,(multiplier*z+parity)//2,(p+1)%7
    return a,z,p,grows

def partner_words(length):
    """All affine numerators after the mandatory first B1 grow."""
    words=[(0,0)]
    for j in range(length-1):
        phase=(2+j)%7
        bit_weight=2**j
        nxt=[]
        for grows,offset in words:
            # The parity bit is H on growth and 1-H on shrink.
            nxt.append((grows,offset+(1-H[phase])*bit_weight))
            nxt.append((grows+1,3*offset+H[phase]*bit_weight))
        words=nxt
    return words

def finite_certificate_audit(K):
    """Exhaust all partner words for the protected source ray at source K."""
    stride=2**(K-1)
    base=(-589213*pow(500337,-1,stride))%stride
    z,p,source_word=trajectory(base,K)
    need(z.denominator==1,'source endpoint not integral')
    need(source_word[:8]==[1,0,0,0,1,1,1,0],'source prefix mismatch')
    need(all(source_word[8:]),'protected tail is not all grow')
    source_grows=sum(source_word)
    slope=F(6*stride*3**source_grows,2**K)
    need(source_grows==K-4,'wrong grow count')
    candidates=0
    words_checked=0
    for length in range((K%7),K+1,7):
        if length==0:
            cs,ds=slope/6,z/6
            if cs.denominator==1 and ds.denominator==1 and 0<cs<=stride:
                candidates+=int(cs<stride or ds<base)
            continue
        for grows,offset in partner_words(length):
            words_checked+=1
            denominator=9*3**grows
            cs=slope*2**(length-1)/denominator
            ds=(z*2**(length-1)-offset)/denominator
            if cs.denominator!=1 or ds.denominator!=1 or not 0<cs<=stride:
                continue
            if cs<stride or ds<base:
                candidates+=1
    need(candidates==0,f'found a descending certificate at K={K}')
    return {'source_clock':K,'source_stride':stride,'source_base':base,
            'source_grows':source_grows,'partner_words_checked':words_checked,
            'descending_candidates':candidates}

def main():
    for p in range(7):
        need(2*C[(p+1)%7]==3*C[p]-D*H[p],'center recurrence')
        need(Q[p]==2*C[p]+D*(1-2*H[p]),'shrink offset')
        z,p2,g=tick(F(-C[p],D),p)
        need(g==1 and z==F(-C[p2],D),'all-grow rational cycle')
    need((SHADOW-19)/128==F(-78872,500337),'shadow cylinder')
    need(valuation(SHADOW,3)==-5,'shadow ternary valuation')
    z,p,word=trajectory(SHADOW,8)
    need((z,p)==(F(-630,D),2),'shadow joins rational cycle')
    need(word==[1,0,0,0,1,1,1,0],'eight-step shadow word')
    # The all-clock d>=2 elimination follows from this base inequality and
    # multiplication by 3^7/2^7 > 1 for each further lag lap.
    need(3**10>2**14 and 3**7>2**7,'lag exclusion induction base')
    need(3**4<=128<3**5,'one-lap e range')
    source_sum=-(9*D*SHADOW+C[2])
    target=source_sum+9*D
    need(source_sum==F(572203,27) and target==F(1072540,27),'source sum')
    bounds=[F(33190),F(102889,3),F(29533),F(96067,3)]
    need(all(b<target for b in bounds),'synchronous first-positive bounds')
    all_zero=sum(2**i*Q[(2+i)%7] for i in range(4))
    need(all_zero==40105 and source_sum.denominator==27,'translation exclusion')
    qvals=[valuation(q,3) for q in Q]
    need(max(qvals)==4,'offset valuation ceiling')
    near=[qvals[(1+j)%7] for j in range(1,5)]
    need(near==[0,0,4,0] and all(near[j-1]!=j for j in range(1,5)),
         'one-shrink valuation exclusion')
    need(valuation(F(-70,D),3)==0 and valuation(F(27,128)*SHADOW,3)==-2,
         'all-grow partner valuation exclusion')
    need(valuation(F(81,128)*SHADOW,3)==-1,'one-shrink required valuation')
    eventual_example={'source_stride':8589934592,'source_base':13331,
                      'partner_stride':6530347008,'partner_base':10127,
                      'source_clock':33,'partner_clock':12}
    source_endpoint=affine_trajectory(8589934592,13331,33)
    partner_endpoint=affine_trajectory(6530347008,10127,12)
    need(source_endpoint[:3]==partner_endpoint[:3]==(2324522934,3609,6),
         'protected input eventual affine meeting')
    need(source_endpoint[3]==18 and partner_endpoint[3]==5,'eventual example growth counts')
    need(0<6530347008<8589934592 and 0<10127<13331,'eventual example original-rank descent')
    need(valuation(500337*13331+589213,2)==16,'eventual example clock lower bound')
    eventual_example['endpoint']={'stride':source_endpoint[0],'base':source_endpoint[1],
                                  'phase':source_endpoint[2]}
    mixed_stride_example={'source_stride':384,'source_base':147,
                          'partner_stride':128,'partner_base':49,
                          'source_clock':7,'partner_clock':7}
    mixed_source_endpoint=affine_trajectory(384,147,7)
    mixed_partner_endpoint=affine_trajectory(128,49,7)
    need(mixed_source_endpoint[:3]==mixed_partner_endpoint[:3]==(1458,561,1),
         'mixed-stride full phased affine meeting')
    need(mixed_source_endpoint[3]==4 and mixed_partner_endpoint[3]==5,
         'mixed-stride growth counts')
    need(384%128==0 and 147%128==19,'mixed-stride source class')
    need(384==3*128 and 147==3*49 and 49>0,'mixed-stride original-rank descent')
    mixed_stride_example['endpoint']={'stride':1458,'base':561,'phase':1}
    mixed_stride_example['source_grows']=4
    mixed_stride_example['partner_grows']=5
    audits=[finite_certificate_audit(k) for k in range(8,18)]
    protected=[]
    for K in [8,9,15,16,22,29,50,100]:
        modulus=2**(K-1)
        residue=(-589213*pow(500337,-1,modulus))%modulus
        need(residue%128==19,'protected residue leaves B1 class')
        z,p,bits=trajectory(residue,K)
        need(bits[:8]==word and all(bits[8:]),'protected prefix check')
        protected.append({'source_cap':K,'modulus':str(modulus),'residue':str(residue)})
    fifth_shrink_checks=[]
    for lam in range(7,41):
        modulus=2**(lam+1)
        t=((2**lam-589213)*pow(500337,-1,modulus))%modulus
        need(t>0 and t%128==19,'exact-valuation input class')
        need(valuation(500337*t+589213,2)==lam,'exact-valuation input')
        odd=(500337*t+589213)//2**lam
        n=lam-7
        prior_phase=(lam-5)%7
        z,p,bits=trajectory(t,lam+2)
        need(bits.count(0)==5 and bits[-1]==0,'fifth-shrink clock')
        need(bits[:8]==word and all(bits[8:-1]),'fifth-shrink prefix')
        expected=F(3**n*odd-C[prior_phase]+D*(1-H[prior_phase]),2*D)
        need(p==(prior_phase+1)%7 and z==expected,'fifth-shrink normal form')
        need(D*z+C[p]==F(3**n*odd+Q[prior_phase],2),'fifth-shrink centered form')
        fifth_shrink_checks.append({'valuation':lam,'input':str(t),'clock':lam+2})
    receipt={
        'status':'PASS',
        'scope':'Exact lemma arithmetic plus finite exhaustive partner-word audit; arbitrary-horizon theorem is the accompanying written argument, not enumeration.',
        'model':'fixed seven-step normalized forcing; B(t)=(p1,6t); original B1 parameter rank',
        'source_main':'18740962bd1271908032a4235423c2481181e234',
        'pr143_head':'569dc6a19aa805390220b23525d7336dcde2d5d8',
        'shadow':str(SHADOW),
        'prefix_growth_bits':word,
        'offset_3adic_valuations':qvals,
        'source_shrink_sum':str(source_sum),
        'minimum_translated_sum':str(target),
        'first_positive_bounds':[str(b) for b in bounds],
        'all_zero_sum':all_zero,
        'finite_partner_audits':audits,
        'total_partner_words_checked':sum(a['partner_words_checked'] for a in audits),
        'protected_progressions':protected,
        'fifth_shrink_checks':fifth_shrink_checks,
        'protected_input_eventual_descent':eventual_example,
        'mixed_stride_scope_control':mixed_stride_example,
        'limitations':['No assertion of noncapture or failure of pointwise smaller-partner meetings.',
                       'No obstruction to mixed dyadic-ternary source strides.',
                       'No obstruction to unbounded variable clocks or countably infinite banks.',
                       'No Lean formalization or independent human review supplied.'],
        'checker_sha256':hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
    }
    output=Path(__file__).with_name('dyadic-shadow-verification.json')
    output.write_text(json.dumps(receipt,indent=2)+'\n')
    print(json.dumps({'status':receipt['status'],'partner_words_checked':receipt['total_partner_words_checked'],
                      'receipt':str(output),'protected_cap15':protected[2]},indent=2))

if __name__=='__main__':
    main()
