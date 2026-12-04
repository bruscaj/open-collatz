# KL continuation: a repaired critical profile and a short comparison proof

**Draft, 3 December 2026.** Written mathematical candidates; no independent human/Lean verification or priority claim. Material AI assistance used. This continues the [finite KL spectrum investigation](classical-kl-spectrum.md). The asymptotic conclusion below is conditional on an external critical atom-floor assertion, not an unconditional resolution of the original conjecture. The finite algebra and comparison argument do not depend on that premise.

**Later dependency update:** [Marginal atom-floor reconstruction](classical-kl-atom-floor.md) gives a complete written selected-block argument from Tao's published Proposition 1.14, using El Jaouhari's mechanism as credited in the later joint-law manuscript. The primary atom-floor paper and formal artifact remain inaccessible. The implication in this note is conditional on the floor; the combined drafts now propose a proof using a published external theorem rather than an unresolved modern mixing premise. Independent review and source-credit comparison remain required.

## 1. Corrected literature and objective

The previous checkpoint did not locate an important later strand. The versioned paper by the public handle fourier_wren, [*The Krasikov–Lagarias programs have no ceiling below x^1*, v3, 22 October 2026](https://rstation.ai/problems/collatz/papers/14/v3), already reports the conditional rate 2-lambda_k=O(1/k). Its Proposition 7.2' identifies the critical stationary law as the conditioned Syracuse law, and Proposition 7.4 uses sums of normalized ball masses as primal test functions. Theorem D uses a tilted gap law and an additional selected-block change-of-measure argument. Read those original results and preserve their credit. The same paper cites Müller (Zenodo 21643795), Ni–Yang (22160968), Allikvere (21728793) and El Jaouhari (23377671). These records could not be retrieved directly in the present lookup; the stated priority and higher numerical exponents remain secondary source reports, not independently verified results. In particular the paper reports Müller's level-25 0.93756 bound, and reports that even linear predecessor counts have been obtained by other routes. Do not treat the earlier 0.895 or 0.914947 reports as current records. The separate [uniform linear-count manuscript](https://rstation.ai/problems/collatz/papers/10/v3) explicitly relies on a joint mixing input. Neither it nor the limiting-rate paper is claimed verified here.

**Question of this note:** can the critical profile in the independent work yield the same conditional rate by an elementary power transform, without using a tilted law? We derive a candidate affirmative answer. Our target is the method's finite spectral ceiling, not a stronger predecessor count or all-seed convergence result. Compare with other recent work before assigning priority. The primary uniform atom-floor proof and formal artifact were not available in this session.

## 2. Short proof of the feasibility-to-growth comparison

Here is a general comparison lemma for the actual finite-valued difference inequalities, with no elimination tree. Let i range over a finite set of types, and let each function phi_i(y) be finite and at least one for real y>=0. For y>=2 suppose

    phi_i(y) >= phi_f(i)(y-2) + min_(j in J_i) phi_j(y+a_i)

when an auxiliary term is present, and omit that term otherwise. Assume a_i>=-2 is fixed and finite; each present J_i is finite nonempty. Assume positive weights c_i and lambda>=1 satisfy

    c_i >= 0,   c_i <= lambda^(-2)c_f(i) + lambda^(a_i) min_(j in J_i)c_j

with the same omission convention. Put Delta=1/(lambda^2 max_i c_i). Then phi_i(y)>=Delta c_i lambda^y at every y>=0.

Proof. The bound holds for 0<=y<=2 since phi>=1. If some state violates it, choose a minimizing actual auxiliary child (if present). The weight inequality remains valid for that chosen index. If both actual children obeyed the desired comparison, their sum would give the desired bound at the parent; in a one-term row the same argument uses its sole child. Therefore there is a violating child. Along a principal edge phi cannot increase; along a chosen auxiliary edge it drops by at least one because the principal child has value >=1. Starting from a finite value, a sequence of violating states can take only finitely many auxiliary edges. Once those are exhausted, successive principal steps subtract two from time and reach the already verified base region. This is a contradiction. Equivalently, the pair (ceil(phi_i(y)), floor(y/2)) decreases lexicographically along the chosen violating path. This argument does not require monotonicity of phi, irrationality of shifts, or an a priori uniform bound on the number of expansion-tree nodes.

For the KL system use the source's actual capped inverse counting functions and inequalities with auxiliary shifts alpha-2 and alpha-1, alpha=log_2 3. These hypotheses, including finiteness/nonemptiness of the infimum, are the source counting-interface obligations; this note does not reprove those arithmetic inequalities. The comparison recovers the prefactor of fourier_wren v3 Theorem A. It also makes an all-dominated-node issue in the older elimination proof irrelevant to this implication. This is a shorter alternative argument to review, not a claim that the theorem's conclusion is new. The same lexicographic proof can be formalized separately from any real logarithm or number-theoretic input.

## 3. Critical stationary ball masses

Keep the notation S_k, F_(k,gamma) from the parent draft, with gamma=log_2 lambda. At gamma=1 the averaged Markov law is defined by the three affine pushforwards with probabilities 1/4,1/4,1/2. Let mu_j be its consistent stationary probabilities and V_j=3^(j-1) mu_j the Haar-normalized mass of a level-j residue in 2 mod 3. Thus V_1=1 and V_j>0. From the actual pushforward recursion,

    V_j(m) = (1/4)V_j(4m) + w(m) V_(j-1)(u(m)),

where w=3/4 in residue 2 mod 9, w=3/2 in residue 8 mod 9, and w=0 in residue 5 mod 9; u is the appropriate divided target. Interpret the second term as absent when w=0. This is the critical recursion in fourier_wren Proposition 7.4, not an original identification of the law.

Define c_k(m)=sum_(j=1)^k V_j(m reduced mod 3^j). The exact relation for the finite minimum operator is

    F_(k,1)(c_k)_m = c_k(m) - 3/4 + w(m) min_(t in lifts of u(m)) V_k(t).

Indeed the first k-1 terms of c_k agree across the three lifts. Substituting the stationary recurrence for j=2,...,k telescopes the remaining terms. In particular the defect c_k-F_(k,1)c_k is bounded above by 3/4, and equals 3/4 at every one-term row.

### Critical Syracuse identification (rederived, not a new result)

For completeness, verify the identification in fourier_wren v3 Proposition 7.2' directly. Let S be the 3-adic series sum_(i>=1) 3^(i-1) 2^(-A_1-...-A_i), with iid gaps P(A_i=a)=2^(-a) for a>=1. It satisfies S in distribution = (1+3S')/2^A. Here S' is independent with the same law. Reduction modulo 3 shows P(S=2 mod 3)=2/3. Conditional on odd or even A, write A=2m+1 or 2m+2: m has the same geometric law with P(m=t)=(3/4)4^(-t) in either case. Hence the conditional law on residue 1 is the conditional law on residue 2 divided by two.

Write mu for the law conditional on 2 mod 3 and use pushforwards under f_0(x)=x/4, f_1(x)=(3x+2)/4 and f_2(x)=(3x+1)/2. Conditioning first on odd A and then on the residue of S' gives
`mu = sum_(t>=0) 4^(-t) (f_0^t)_* [(1/4)(f_1)_*mu+(1/2)(f_2)_*mu]`.
Peeling off the first term yields precisely the critical stationary equation. The coupling in the parent note gives uniqueness at each finite precision. Thus V_j(m)=(3^j/2)P(S=m mod 3^j) on residue 2. If the reported atom theorem states 3^j P(S=r mod 3^j)>=ell>0 for all units, it gives eta=ell/2 in section 5. The identification is elementary; only the uniform floor remains an external analytic premise for the conditional rate.

A separate exact finite calculation evaluates S modulo 3^j using the distributional equation, summing over the gap residues modulo 2*3^(j-1) (the order of 2 modulo 3^j). For that period L, the probability of the representative a in 1,...,L is 2^(L-a)/(2^L-1). This finite geometric summation handles the entire infinite gap law, not a truncated gap sample. The recursion from precision j-1 is exact because of the factor 3. The separate cyclic resolvent for V_j then matches all 364 conditional rows for j=1,...,6, as well as the odd/even conditioning identities. The check made 88,574 weighted pushforward additions. No uniform bound is inferred from this finite range.

```js
function crosscheck(){
 const mod=(x,m)=>((x%m)+m)%m;
 let prev=[1n],den=1n,v=[1n],d=1n,rows=0,pairs=0,terms=0,levels=[];
 for(let j=1;j<=6;j++){
   const P=3**j,H=P/3,L=2*H,inv2=(P+1)/2;
   let arr=Array(P).fill(0n),p=1;
   for(let a=1;a<=L;a++){p=mod(p*inv2,P);let weight=2n**BigInt(L-a);for(let x=0;x<H;x++){if(prev[x]===0n)continue;let y=mod(p*(3*x+1),P);arr[y]+=weight*prev[x];terms++;}}
   den*=2n**BigInt(L)-1n;prev=arr;
   if(arr.reduce((a,b)=>a+b,0n)!==den)throw Error("mass");
   let M=0n;for(let i=2;i<P;i+=3)M+=arr[i];if(M*3n!==2n*den)throw Error("conditioning mass");
   if(j>=2){
     let N=H,R=N/3,idx=m=>(mod(m,P)-2)/3,oldIdx=m=>(mod(m,N)-2)/3;
     let b=Array.from({length:N},(_,i)=>{let m=3*i+2,r=m%9;return r===5?0n:BigInt(r===2?3:6)*v[oldIdx(r===2?(4*m-2)/3:(2*m-1)/3)]});
     let cycle=[],i=0;do{cycle.push(i);i=idx(4*(3*i+2));}while(i!==0);
     if(cycle.length!==N)throw Error("cycle");
     let h=4n**BigInt(N)-1n,s=0n;for(let i of cycle)s=4n*s+b[i];
     let next=Array(N);for(let i of cycle){next[i]=s;s=4n*s-b[i]*h;}
     if(s!==next[0])throw Error("close");v=next;d*=h;
   }
   for(let i=0;i<H;i++){let m=3*i+2;if(2n*den*v[i]!==BigInt(P)*d*arr[m])throw Error("law mismatch");rows++;}
   for(let i=1;i<P;i+=3){if(2n*arr[i]!==arr[(2*i)%P])throw Error("even conditional relation");pairs++;}
   levels.push({j,classes:H,gap_period:L,syra_denominator_bits:den.toString(2).length});
 }
 return {status:"PASS",levels,conditioning_mass_checks:6,exact_conditioned_stationary_rows:rows,odd_even_mass_relations:pairs,weighted_gap_pushforwards:terms,scope:"Exact finite law correspondence; no uniform atom floor or asymptotic counting result verified."};
}
console.log(JSON.stringify(crosscheck(), null, 2));
```

## 4. Repair before the fractional power

Let d_k(m)=c_k(m)-3/4 on residue 5 mod 9 and c_k(m) elsewhere. It is positive since c_k>=1. Write M_k=min_m d_k(m)>0. In a one-term row m=5 mod 9, 4m=2 mod 9, so

    d_k(m) = (1/4)d_k(4m).

In every other row, monotonicity of the minimum and the bound 0<=c_k-d_k<=3/4 show

    d_k(m) <= a+b+B,
    a=(1/4)d_k(4m),  b=w(m) min_(t in lifts of u(m)) d_k(t),
    B=33/16.

The worst bound uses the original defect 3/4 and the maximum row coefficient sum 1/4+3/2=7/4, giving B=3/4+(3/4)(7/4). Both a and b are at least M_k/4.

For 0<theta<1, the elementary function

    G_theta(a,b)=(a^theta+b^theta)^(1/theta)-a-b

increases in each positive variable (differentiate, or apply concavity). Hence G_theta(a,b)>=(2^(1/theta)-2)M_k/4. If

    2^(1/theta) >= 2+33/(4 M_k),

then G_theta>=B and (a+b+B)^theta<=a^theta+b^theta. Since every coefficient of F_(k,theta) is the corresponding critical coefficient raised to theta and powers commute with the minimum, the positive vector d_k^theta satisfies

    d_k^theta <= F_(k,theta)(d_k^theta).

The one-term rows hold exactly after the repair. This proves the finite sufficient criterion and in particular

    gamma_k >= ln 2 / ln(2+33/(4M_k)).

An alternative sufficient condition at a specific row is to substitute t=min(a,b) for M_k/4 and its actual positive deficit delta=max(d_k(m)-a-b,0) for B. For rational theta=p/q this is checked with integers as 2^q t^p >= (2t+delta)^p after scaling both sides to a common denominator. The power transform is exact on the mathematical real vector; do not require a rounded integer weight to satisfy the repaired equality without a separate rounding argument.

## 5. Conditional limit and rate

If min c_k tends to infinity, then M_k does too. The preceding lower bound implies gamma_k→1 and therefore lambda_k→2, with no assumption on tilted laws. If the critical stationary densities have a uniform positive floor eta (that is, V_j(m)>=eta for every j and every m), then M_k>=eta k-3/4. Consequently for all sufficiently large k,

    1-gamma_k <= [33/(8 ln 2)] / (eta k-3/4),
    2-lambda_k <= (33/4) / (eta k-3/4).

Here use ln(1+t)<=t and 1-exp(-t)<=t. The premise is exactly the type of critical atom-floor assertion identified in El Jaouhari's work and used in fourier_wren v3 Corollary 7.6. One does not need to construct the tilted law for this implication. The critical stationary-law identification was rederived above; the uniform atom floor itself is the external premise for this implication. We have not established either an unconditional uniform atom floor from first principles or novelty of this simplification.

The general divergent-profile premise is weaker than a uniform floor: if sum_j V_j(m)=infinity at every point of the compact residue space, continuity and monotonicity of the partial sums give uniform divergence by a finite subcover. This is enough for the limit, though not necessarily the O(1/k) rate. Compare with the critical-potential discussion in the independent paper. No claim that divergence holds unconditionally.

If the comparison from section 2 is applied to the source's capped count functions, these feasible certificates also yield the familiar lower bound with square-root-log loss uniformly over its nonperiodic admissible roots: max c_k<=sum_(j<=k)3^(j-1)<3^k, so the normalized weight contrast grows at most exponentially in k once M_k>=1. Choosing k of order sqrt(log(X/a)) balances the exponential contrast against the exponent defect of order 1/k. This is the same order already reported in Theorem D, not a new count record. Do not extend the source's arithmetic-root hypotheses without a separate proof.

## 6. Exact finite controls and their limits

Instead of approximating a stationary law by iteration, compute V_j exactly: on the single cyclic permutation m->4m, the equation 4V_j(m)=V_j(4m)+B_m has a geometric-sum solution with denominator 4^(3^(j-1))-1 times the previous common denominator. Construct the first numerator by Horner summation and rotate using the original recurrence. The following code tests all stationary rows, projection and normalization, the telescoping identity, the exact repaired one-term equations, the stated uniform deficit bound, and the rational power test. The profile lower certificates are intentionally weak at these levels compared with the optimized spectrum in the parent draft. They test the construction, not the asymptotic premise.

| k | Principal rows | min c_k (approx.) | M_k (approx.) | Global sufficient theta (grid 1/20) | Rowwise sufficient theta (grid 1/20) |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 2 | 3 | 1.285714 | 0.535714 | 0.20 | 0.25 |
| 3 | 9 | 1.450304 | 0.700304 | 0.25 | 0.30 |
| 4 | 27 | 1.595552 | 0.845552 | 0.25 | 0.30 |
| 5 | 81 | 1.705674 | 0.955674 | 0.25 | 0.35 |
| 6 | 243 | 1.796066 | 1.046066 | 0.30 | 0.35 |
| 7 | 729 | 1.873167 | 1.123167 | 0.30 | 0.35 |
| 8 | 2187 | 1.948234 | 1.198234 | 0.30 | 0.40 |

Exact replay: 3279 stationary rows, 1093 projection checks, 3279 repaired rows, 1516 positive-deficit fractional-power checks, 7 negative controls at exponent one. All passed. Values displayed for the profile minima are rounded for explanation; the scalar checks use exact integer numerators.

```js
function replay(){
 const mod=(a,m)=>((a%m)+m)%m;
 let den=1n,v=[1n],c=[1n],summaries=[],massRows=0,recRows=0,repairRows=0,projectionRows=0,powerRows=0,hostile=0;
 for(let k=2;k<=8;k++){
   const P=3**k,N=P/3,H=N/3,idx=m=>{let t=mod(m,P);if(t%3!==2)throw Error("class");return (t-2)/3},oldIdx=m=>(mod(m,N)-2)/3;
   const oldV=v,oldC=c,oldDen=den;
   let B=Array.from({length:N},(_,i)=>{let m=3*i+2,r=m%9;return r===5?0n:BigInt(r===2?3:6)*oldV[oldIdx(r===2?(4*m-2)/3:(2*m-1)/3)]});
   // Exact cyclic resolvent for 4 V(m)=V(4m)+B(m)/oldDen.
   let cycle=[],i=0;do{cycle.push(i);i=idx(4*(3*i+2));}while(i!==0);
   if(cycle.length!==N)throw Error("permutation");
   let L=4n**BigInt(N)-1n,s=0n;for(let t=0;t<N;t++)s=4n*s+B[cycle[t]];
   v=Array(N);for(let i of cycle){v[i]=s;s=4n*s-B[i]*L;}if(s!==v[0])throw Error("cyclic close");
   den=oldDen*L;
   c=v.map((z,i)=>z+L*oldC[i%H]);
   if(v.some(x=>x<=0n)||v.reduce((a,b)=>a+b,0n)!==BigInt(N)*den)throw Error("mass");
   for(let t=0;t<H;t++){if(v[t]+v[t+H]+v[t+2*H]!==3n*L*oldV[t])throw Error("projection");projectionRows++;}
   let minC=c.reduce((a,b)=>a<b?a:b),d=c.map((z,i)=>4n*z-((3*i+2)%9===5?3n*den:0n)),dmin=d.reduce((a,b)=>a<b?a:b);
   if(dmin<=0n||dmin<4n*minC-3n*den)throw Error("repair positivity");
   // All row numerators below have common denominator 16*den.
   let data=[];
   for(let i=0;i<N;i++){let m=3*i+2,r=m%9,j=idx(4*m),w=r===2?3n:r===8?6n:0n;
     let lower=r===5?[]:[0,1,2].map(t=>idx((r===2?(4*m-2)/3:(2*m-1)/3)+t*N));
     let grow=lower.length?lower.map(t=>v[t]).reduce((a,b)=>a<b?a:b):0n;
     if(4n*v[i]!==v[j]+B[i]*L)throw Error("stationary recursion");recRows++;
     let minOld=lower.length?lower.map(t=>c[t]).reduce((a,b)=>a<b?a:b):0n;
     if(c[j]+w*minOld!==4n*c[i]-3n*den+w*grow)throw Error("telescoping");
     let a=d[j],b=w*(lower.length?lower.map(t=>d[t]).reduce((x,y)=>x<y?x:y):0n),target=4n*d[i],delta=target-a-b;
     if(r===5){if(delta!==0n)throw Error("one-term exact");}else if(delta>33n*den)throw Error("repair deficit");
     repairRows++;
     if(w>0n&&delta>0n){let x=a<b?a:b;if(x<dmin)throw Error("min input");data.push({x,delta})}
   }
   function scalar(x,delta,p,q){return 2n**BigInt(q)*x**BigInt(p)>=(2n*x+delta)**BigInt(p);}
   let q=20,p=0;for(let n=1;n<q;n++)if(scalar(dmin,33n*den,n,q))p=n;
   let pLocal=0;for(let n=q-1;n>=1;n--){if(data.every(({x,delta})=>scalar(x,delta,n,q))){pLocal=n;break;}}
   if(pLocal<p||pLocal===0||p===0)throw Error("power search");
   for(let {x,delta} of data){if(!scalar(x,delta,pLocal,q))throw Error("power inequality");powerRows++;}
   if(!data.length||data.every(({x,delta})=>scalar(x,delta,q,q)))throw Error("negative control");hostile++;
   let approx=x=>{const bits=BigInt(40);return Number((x<<bits)/den)/2**40;};
   summaries.push({k,N,min_c:approx(minC),min_d:approx(dmin)/4,global_gamma:p/q,rowwise_gamma:pLocal/q,deficit_rows:data.length,den_bits:den.toString(2).length});massRows+=N;
 }
 return {status:"PASS",levels:summaries,stationary_rows:recRows,projection_rows:projectionRows,repair_rows:repairRows,positive_deficit_power_rows:powerRows,mass_entries:massRows,exponent_one_negative_controls:hostile,scope:"Exact finite stationary densities, repaired row inequalities, sufficient fractional power certificates. No uniform atom-floor theorem or limiting rate established computationally."};
}
console.log(JSON.stringify(replay(), null, 2));
```

## 7. Review and collaboration

Highest-value next step: ask for a mathematical review of sections 2 and 4 and a source-level check of the critical uniform atom theorem and its actual formal artifact. Do not duplicate the tilted-law research if the repaired critical argument withstands scrutiny. The primary external sources and historical credit must be resolved before describing the method as novel or accepting the asymptotic statement. The comparison lemma and power-transform implication have short, independent formalization targets; any Lean contribution must use the established intake and dependency conventions. No external contributors have been contacted or assigned. Keep this in the existing research PR until these questions are resolved.
